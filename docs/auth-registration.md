# Authentication and registration

Accounts are stored in three tables. `User` holds only login data: email (unique), password hash, role and status. Student profiles (student ID, name, school, class, phone, location, photo) live in `Student`, and admin profiles (name, photo) live in `Admin`; each links to its account by a unique `userId`. Registration creates a `User` with a `Student` profile. The API flattens the account and its profile into one user object, so student-only fields are `null` for admins.

The navbar fetches the authenticated user's public profile from `GET /auth/me`. It shows Login for guests and the returned name, role, email and optional profile image for an authenticated user. Logout is `POST /auth/logout`, which clears the refresh cookie; the API does not accept `GET`, so a link or image on another site can't sign a visitor out. Profile data and the access token are kept in memory only (`src/lib/authSession.ts`); the token is never written to localStorage, so an XSS bug can't read it from storage. On page load, `src/lib/sessionRestore.ts` gets a new access token from the HTTP-only refresh cookie (`GET /auth/refresh-token`). This happens only when the non-secret localStorage flag `met-club-signed-in` is set by a login, so guests never send that request. While it runs, `useAuth` reports `isAuthenticated` with `isLoading`, and `ProtectedRoute` waits instead of redirecting. Login, registration, logout, token refresh and cross-tab account changes update the same session store; other tabs learn about login and logout through the `met-club-auth-event` localStorage key, and a login elsewhere restores from the shared cookie. An access token left in localStorage (`token`) by an older build is deleted on load. Public routes remain accessible.

Set `VITE_API_URL` to change the backend URL. `src/lib/api.ts` otherwise uses the existing development URL, `https://api.meteorologyclub.com/api/v1`.

The login and registration pages accept `?redirect=<url>` for the Unity game (`src/utils/gameRedirect.ts`). Only `https://game.meteorologyclub.com` URLs are allowed; anything else is ignored. After a successful login or registration the browser goes to that URL, and the login ↔ registration links keep the parameter. If the login page opens with an allowed `redirect` and `GET /auth/refresh-token` succeeds (the sign-in cookie is still valid), it sends the player back without showing the form. It checks the cookie rather than the stored token, so a stale token can't bounce the player between the game and the login page.

Registration validates the following in both clients and API requests:

- Name: 2–100 characters, letters/combining marks and ordinary name punctuation.
- Email: valid format, normalized to lowercase; duplicate email returns a field error.
- Phone: an 11-digit Bangladeshi mobile number. Local, `+880`, `880` and Bangla-digit input normalize to `01…`.
- New password: at least 8 characters, at most 72 UTF-8 bytes. Confirmation must match. Existing shorter passwords remain usable for login.
- Institution/class and the selected division → district → thana/upazila hierarchy.

The API only persists allowed registration fields. Confirmation is checked and discarded, and password hashes/refresh tokens are excluded from profile responses. Registration and login both issue the HTTP-only refresh cookie.

The API rate-limits auth requests in memory (`Met-Club-Server/src/utils/rateLimit.ts`). Login allows 60 attempts per IP and 10 per account email in 15 minutes. Registration allows 30 requests per IP per hour. Password change allows 10 attempts per signed-in account in 15 minutes. Over a limit the API answers `429` with a `Retry-After` header and the Bangla `errorMessage` "অনেকবার চেষ্টা করা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।", which the login and registration forms show like any other server error. The profile and admin password forms show their generic "আপডেট করা যায়নি" error instead, because they only read field `errors`. Per-IP limits apply only when nginx sends `X-Forwarded-For`, because without it every request looks like it comes from loopback.

The first admin account is created on API startup from `ADMIN_EMAIL` / `ADMIN_PASSWORD` (at least 12 characters; optional `ADMIN_NAME`) when no account with that email exists. Without those variables no admin is seeded, and an existing account is never changed.

Run `npm test` and `npm run build` in each repository. Backend HTTP tests use a fake database and an ephemeral localhost server. The location columns are defined by `Met-Club-Server/prisma/migrations/20261105000000_add_user_location_fields/migration.sql`.
