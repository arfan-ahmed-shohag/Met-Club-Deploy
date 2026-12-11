import type { CurrentUser } from "../types/auth";

// The access token lives only in memory, so an XSS bug can't read it from
// storage. On page load the session is restored from the HTTP-only refresh
// cookie (lib/sessionRestore.ts). localStorage holds only non-secret flags:
// - SIGNED_IN_KEY: this browser had a session, so a page load should try to
//   restore it (guests never trigger a refresh request);
// - AUTH_EVENT_KEY: login/logout notices for other open tabs.
const SIGNED_IN_KEY = "met-club-signed-in";
const AUTH_EVENT_KEY = "met-club-auth-event";
// Where older builds stored the access token. Removed on load; its presence
// still means "this browser was signed in".
const LEGACY_TOKEN_KEY = "token";

interface AuthSnapshot {
  accessToken: string | null;
  user: CurrentUser | null;
  isLoading: boolean;
  error: string | null;
  /** True while the session is being restored from the refresh cookie. */
  isRestoring: boolean;
}

const storage = () =>
  typeof window === "undefined" ? null : window.localStorage;

function readSignedInFlag() {
  const store = storage();
  if (!store) return false;
  const legacyToken = store.getItem(LEGACY_TOKEN_KEY);
  if (legacyToken !== null) {
    store.removeItem(LEGACY_TOKEN_KEY);
    store.setItem(SIGNED_IN_KEY, "1");
  }
  return store.getItem(SIGNED_IN_KEY) === "1";
}

function broadcast(type: "login" | "logout") {
  storage()?.setItem(AUTH_EVENT_KEY, JSON.stringify({ type, at: Date.now() }));
}

const listeners = new Set<() => void>();
let sessionVersion = 0;
let restorer: (() => void) | null = null;
const restoring = readSignedInFlag();
let snapshot: AuthSnapshot = {
  accessToken: null,
  user: null,
  isLoading: restoring,
  error: null,
  isRestoring: restoring,
};

function publish(next: AuthSnapshot) {
  snapshot = next;
  listeners.forEach((listener) => listener());
}

const signedOut: AuthSnapshot = {
  accessToken: null,
  user: null,
  isLoading: false,
  error: null,
  isRestoring: false,
};

export const getAuthSnapshot = () => snapshot;
export const getAccessToken = () => snapshot.accessToken;
export const getSessionVersion = () => sessionVersion;
export function subscribeAuth(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Restores the session when another tab signs in (set by sessionRestore). */
export function setSessionRestorer(restore: () => void) {
  restorer = restore;
}

/** A new login or registration in this tab. */
export function setSessionToken(token: string) {
  storage()?.setItem(SIGNED_IN_KEY, "1");
  broadcast("login");
  sessionVersion += 1;
  publish({
    accessToken: token,
    user: null,
    isLoading: true,
    error: null,
    isRestoring: false,
  });
}

/** Signs this tab out and tells the other tabs. */
export function clearSession(expectedVersion = sessionVersion) {
  if (expectedVersion !== sessionVersion) return;
  storage()?.removeItem(SIGNED_IN_KEY);
  broadcast("logout");
  sessionVersion += 1;
  publish(signedOut);
}

export function updateSessionToken(token: string, expectedVersion: number) {
  if (expectedVersion !== sessionVersion || !snapshot.accessToken) return false;
  // Refresh belongs to this same session; keep an open profile editor mounted.
  publish({ ...snapshot, accessToken: token, error: null });
  return true;
}

/** Starts restoring from the refresh cookie; returns the restore's version. */
export function beginRestore() {
  sessionVersion += 1;
  publish({
    accessToken: null,
    user: null,
    isLoading: true,
    error: null,
    isRestoring: true,
  });
  return sessionVersion;
}

export function completeRestore(token: string, expectedVersion: number) {
  if (expectedVersion !== sessionVersion) return false;
  publish({
    accessToken: token,
    user: null,
    isLoading: true,
    error: null,
    isRestoring: false,
  });
  return true;
}

/**
 * The restore found no session. `sessionEnded` (the cookie was rejected)
 * also forgets that this browser was signed in; after a network error the
 * next page load tries again.
 */
export function failRestore(expectedVersion: number, sessionEnded: boolean) {
  if (expectedVersion !== sessionVersion) return;
  if (sessionEnded) storage()?.removeItem(SIGNED_IN_KEY);
  publish(signedOut);
}

export function setCurrentUser(user: CurrentUser, expectedVersion: number) {
  if (expectedVersion !== sessionVersion || !snapshot.accessToken) return;
  publish({ ...snapshot, user, isLoading: false, error: null });
}

export function setProfileLoading(expectedVersion: number) {
  if (expectedVersion === sessionVersion)
    publish({ ...snapshot, isLoading: true, error: null });
}

export function setProfileError(message: string, expectedVersion: number) {
  if (expectedVersion === sessionVersion)
    publish({ ...snapshot, isLoading: false, error: message });
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    // key null: another tab cleared all of localStorage.
    if (event.key === null) {
      sessionVersion += 1;
      publish(signedOut);
      return;
    }
    if (event.key !== AUTH_EVENT_KEY || !event.newValue) return;
    let type: unknown;
    try {
      type = (JSON.parse(event.newValue) as { type?: unknown }).type;
    } catch {
      return;
    }
    if (type === "logout") {
      sessionVersion += 1;
      publish(signedOut);
    } else if (type === "login") {
      // Another tab signed in (maybe as someone else): pick up its cookie.
      restorer?.();
    }
  });
}
