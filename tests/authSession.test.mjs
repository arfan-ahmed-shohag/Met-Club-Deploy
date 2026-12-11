import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const storage = new Map(), events = new Map();
globalThis.window = {
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value), removeItem: key => storage.delete(key) },
    addEventListener: (type, listener) => events.set(type, listener),
};
const source = readFileSync(new URL("../src/lib/authSession.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
// Each call evaluates a fresh copy of the module (its state is read from storage on load).
let copies = 0;
const loadSession = () => import("data:text/javascript;base64," + Buffer.from(`${compiled}\n// copy ${++copies}`).toString("base64"));
const session = await loadSession();
const firstUser = { id: "first", fullName: "প্রথম ব্যবহারকারী", email: "first@example.com", role: "student" };
const secondUser = { id: "second", fullName: "দ্বিতীয় ব্যবহারকারী", email: "second@example.com", role: "admin" };
const lastEvent = () => JSON.parse(storage.get("met-club-auth-event")).type;
const otherTab = (type) => events.get("storage")({ key: "met-club-auth-event", newValue: JSON.stringify({ type, at: Date.now() }) });
beforeEach(() => { session.clearSession(); storage.clear(); });

test("the access token is never written to localStorage", () => {
    session.setSessionToken("secret-token");
    assert.equal(session.getAccessToken(), "secret-token");
    assert.ok(![...storage.values()].some((value) => String(value).includes("secret-token")));
    assert.equal(session.updateSessionToken("refreshed-secret", session.getSessionVersion()), true);
    assert.ok(![...storage.values()].some((value) => String(value).includes("refreshed-secret")));
});

test("login and logout publish the matching state and notify other tabs", () => {
    let updates = 0;
    const unsubscribe = session.subscribeAuth(() => updates++);
    session.setSessionToken("first-token");
    assert.equal(session.getAuthSnapshot().isLoading, true);
    assert.equal(session.getAuthSnapshot().user, null);
    assert.equal(storage.get("met-club-signed-in"), "1");
    assert.equal(lastEvent(), "login");
    session.setCurrentUser(firstUser, session.getSessionVersion());
    assert.equal(session.getAuthSnapshot().user, firstUser);
    session.clearSession();
    assert.equal(session.getAuthSnapshot().accessToken, null);
    assert.equal(session.getAuthSnapshot().user, null);
    assert.equal(storage.has("met-club-signed-in"), false);
    assert.equal(lastEvent(), "logout");
    assert.equal(updates, 3);
    unsubscribe();
});

test("responses from an older account cannot overwrite or log out the newer account", () => {
    session.setSessionToken("first-token");
    const firstVersion = session.getSessionVersion();
    session.setSessionToken("second-token");
    session.setCurrentUser(secondUser, session.getSessionVersion());
    session.setCurrentUser(firstUser, firstVersion);
    session.setProfileError("old error", firstVersion);
    session.clearSession(firstVersion);
    assert.equal(session.updateSessionToken("old-refresh", firstVersion), false);
    assert.equal(session.getAuthSnapshot().user, secondUser);
    assert.equal(session.getAccessToken(), "second-token");
});

test("refresh keeps the current user; another tab's logout signs this tab out", () => {
    session.setSessionToken("first-token");
    const version = session.getSessionVersion();
    session.setCurrentUser(firstUser, version);
    assert.equal(session.updateSessionToken("refreshed-token", version), true);
    assert.equal(session.getAuthSnapshot().user, firstUser);
    assert.equal(session.getAuthSnapshot().isLoading, false);
    otherTab("logout");
    assert.equal(session.getAccessToken(), null);
    assert.equal(session.getAuthSnapshot().user, null);
    session.setCurrentUser(firstUser, version);
    assert.equal(session.getAuthSnapshot().user, null, "late responses from the old session are ignored");
});

test("another tab's login restores this tab's session from the cookie", () => {
    let restores = 0;
    session.setSessionRestorer(() => restores++);
    otherTab("login");
    assert.equal(restores, 1);
    events.get("storage")({ key: "met-club-auth-event", newValue: "not json" });
    events.get("storage")({ key: "unrelated", newValue: "{}" });
    assert.equal(restores, 1);
});

test("restoring: success yields a token, a rejected cookie forgets the sign-in, a stale restore is ignored", () => {
    storage.set("met-club-signed-in", "1");
    const version = session.beginRestore();
    assert.deepEqual(
        { token: session.getAccessToken(), restoring: session.getAuthSnapshot().isRestoring, loading: session.getAuthSnapshot().isLoading },
        { token: null, restoring: true, loading: true },
    );
    assert.equal(session.completeRestore("restored-token", version), true);
    assert.equal(session.getAccessToken(), "restored-token");
    assert.equal(session.getAuthSnapshot().isRestoring, false);

    const second = session.beginRestore();
    session.failRestore(second, false);
    assert.equal(storage.get("met-club-signed-in"), "1", "a network error keeps the flag for the next load");
    const third = session.beginRestore();
    session.setSessionToken("newer-login");
    assert.equal(session.completeRestore("stale", third), false);
    session.failRestore(third, true);
    assert.equal(session.getAccessToken(), "newer-login");
    const fourth = session.beginRestore();
    session.failRestore(fourth, true);
    assert.equal(session.getAuthSnapshot().isRestoring, false);
    assert.equal(storage.has("met-club-signed-in"), false);
});

test("on load, a signed-in flag or an old stored token starts restoring, and the old token is deleted", async () => {
    storage.clear();
    assert.equal((await loadSession()).getAuthSnapshot().isRestoring, false, "guests never restore");

    storage.set("met-club-signed-in", "1");
    const flagged = await loadSession();
    assert.equal(flagged.getAuthSnapshot().isRestoring, true);
    assert.equal(flagged.getAccessToken(), null);

    storage.clear();
    storage.set("token", "old-stored-token");
    const legacy = await loadSession();
    assert.equal(legacy.getAuthSnapshot().isRestoring, true);
    assert.equal(storage.has("token"), false);
    assert.equal(storage.get("met-club-signed-in"), "1");
});
