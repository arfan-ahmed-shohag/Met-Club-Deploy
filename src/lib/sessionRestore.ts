import axios from "axios";
import { publicApi } from "./api";
import {
  beginRestore,
  completeRestore,
  failRestore,
  setSessionRestorer,
} from "./authSession";

let restoreRequest: Promise<void> | null = null;

/**
 * Gets a fresh access token from the HTTP-only refresh cookie, so a reload
 * or a new tab stays signed in although the token is kept only in memory.
 */
export function restoreSession(): Promise<void> {
  if (restoreRequest) return restoreRequest;
  const version = beginRestore();
  const promise = publicApi
    .get("/auth/refresh-token")
    .then(({ data }) => {
      const token = data?.data?.accessToken;
      if (!data?.success || typeof token !== "string" || !token)
        throw new Error("Invalid refresh response");
      completeRestore(token, version);
    })
    .catch((error: unknown) => {
      const status = axios.isAxiosError(error)
        ? error.response?.status
        : undefined;
      // A rejected cookie ends the session; a network failure doesn't.
      failRestore(
        version,
        !axios.isAxiosError(error) || [401, 403, 404].includes(status ?? 0),
      );
    })
    .finally(() => {
      if (restoreRequest === promise) restoreRequest = null;
    });
  restoreRequest = promise;
  return promise;
}

setSessionRestorer(() => void restoreSession());
