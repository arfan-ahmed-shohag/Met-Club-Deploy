import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import useAuth from "../../hooks/useAuth";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const { accessToken, isRestoring } = useAuth();

  // Wait for the session to come back from the refresh cookie.
  if (isRestoring)
    return (
      <div
        className="grid min-h-[50vh] place-items-center"
        role="status"
        aria-live="polite"
      >
        <span className="h-10 w-10 animate-spin rounded-full border-4 border-red-200 border-t-red-600 motion-reduce:animate-none" />
        <span className="sr-only">লোড হচ্ছে…</span>
      </div>
    );

  if (!accessToken) {
    const loginPath = location.pathname.startsWith("/en/")
      ? "/en/login"
      : "/login";
    return <Navigate to={loginPath} state={{ from: location }} replace />;
  }
  return children;
};

export default ProtectedRoute;
