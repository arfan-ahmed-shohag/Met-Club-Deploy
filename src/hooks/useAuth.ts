import { useEffect, useSyncExternalStore } from "react";
import { getAuthSnapshot, subscribeAuth } from "../lib/authSession";
import { loadCurrentUser } from "../lib/currentUser";

export default function useAuth() {
  const state = useSyncExternalStore(
    subscribeAuth,
    getAuthSnapshot,
    getAuthSnapshot,
  );
  useEffect(() => {
    if (state.accessToken && !state.user && !state.error)
      void loadCurrentUser();
  }, [state.accessToken, state.user, state.error]);
  return {
    ...state,
    // While the session is being restored, pages show their loading state
    // rather than the signed-out one.
    isAuthenticated: Boolean(state.accessToken) || state.isRestoring,
    reloadUser: loadCurrentUser,
  };
}
