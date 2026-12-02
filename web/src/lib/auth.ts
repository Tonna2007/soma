// The auth client — the ONE place the web talks to the auth API (§6, §7).
//
// Sign-up and sign-in are email + password, straight in. Identity
// verification is DORMANT per Tonna (2 Dec 2026): no email confirmation,
// no verification link, no OTP, no proving who you are — this client never
// asks for a code and never shows a "check your email" step for sign-up.
// Password reset by email is the one flow that still needs an email sender,
// which does not exist yet: /forgot-password and /reset-password call the
// API and surface its honest "not wired yet" answer until it lands.
//
// Tokens live in sessionStorage only (access + refresh) and are cleared on
// sign-out. A token is NEVER stored after a failed sign-in or sign-up, and
// no fake session is ever created: if the API answers 501 not_wired (or is
// unreachable), the caller gets an ApiError with code "not_wired" /
// "api_unreachable" and the page says plainly that accounts are being wired
// up. Nothing here invents an account.

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

const ACCESS_KEY = "soma.access_token.v1";
const REFRESH_KEY = "soma.refresh_token.v1";

/** True when the web knows where the API lives. False in a static preview. */
export function isApiConfigured(): boolean {
  return API_URL !== "";
}

export class ApiError extends Error {
  status: number;
  code: string;
  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export interface AuthUser {
  id: string;
  name: string;
  username: string;
  email: string;
  programmeSlug: string;
  level: number;
  xp: number;
  /** ISO date of the last username change, or null if never changed. */
  usernameChangedAt: string | null;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface SignUpInput {
  name: string;
  programmeSlug: string;
  level: number;
  email: string;
  username: string;
  password: string;
}

export interface UpdateMeInput {
  name?: string;
  username?: string;
  programmeSlug?: string;
  level?: number;
  currentPassword?: string;
  newPassword?: string;
}

function storeTokens(tokens: AuthTokens): void {
  try {
    window.sessionStorage.setItem(ACCESS_KEY, tokens.accessToken);
    window.sessionStorage.setItem(REFRESH_KEY, tokens.refreshToken);
  } catch {
    // Storage unavailable — the session cannot be kept; the caller treats
    // this as signed-out rather than pretending a session exists.
  }
}

export function clearTokens(): void {
  try {
    window.sessionStorage.removeItem(ACCESS_KEY);
    window.sessionStorage.removeItem(REFRESH_KEY);
  } catch {
    // Nothing stored, nothing to clear.
  }
}

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage.getItem(ACCESS_KEY);
  } catch {
    return null;
  }
}

function getRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage.getItem(REFRESH_KEY);
  } catch {
    return null;
  }
}

export function isSignedIn(): boolean {
  return getAccessToken() !== null;
}

/**
 * One fetch against the API. 60s timeout: the server wakes from sleep on
 * first load and can take up to ~40s (§9 #14), so a slow first call is
 * waited out, not failed fast. A timeout or a refused connection is
 * reported as "api_unreachable" — never as a wrong password or a fake
 * success. A 501 is reported as "not_wired" so pages can say plainly that
 * accounts are being wired up.
 */
async function request<T>(
  path: string,
  init: RequestInit & { timeoutMs?: number } = {},
): Promise<T> {
  if (!isApiConfigured()) {
    throw new ApiError(0, "not_wired", "Accounts are being wired up — the API address is not set yet.");
  }
  const { timeoutMs = 60_000, ...fetchInit } = init;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...fetchInit,
      signal: controller.signal,
      headers: { "Content-Type": "application/json", ...(fetchInit.headers ?? {}) },
    });
  } catch {
    clearTimeout(timer);
    throw new ApiError(
      0,
      "api_unreachable",
      "The server is waking up or unreachable — please wait a moment and try again. Do not tap twice.",
    );
  } finally {
    clearTimeout(timer);
  }

  let body: { error?: string; code?: string } & Record<string, unknown> = {};
  try {
    body = (await res.json()) as typeof body;
  } catch {
    body = {};
  }
  if (!res.ok) {
    const code =
      body.code ??
      (res.status === 501 ? "not_wired" : res.status === 0 ? "api_unreachable" : "request_failed");
    const message =
      body.error ??
      (code === "not_wired"
        ? "Accounts are being wired up — this is not ready yet."
        : "Something went wrong — please try again.");
    throw new ApiError(res.status, code, message);
  }
  return body as T;
}

function authHeaders(): Record<string, string> {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function parseUser(raw: unknown): AuthUser {
  const u = raw as Record<string, unknown>;
  return {
    id: String(u.id ?? ""),
    name: String(u.name ?? ""),
    username: String(u.username ?? ""),
    email: String(u.email ?? ""),
    programmeSlug: String(u.programmeSlug ?? u.programme_slug ?? ""),
    level: Number(u.level ?? 0),
    xp: Number(u.xp ?? 0),
    usernameChangedAt: (u.usernameChangedAt as string | null) ?? null,
  };
}

/** Sign-up (§6.1): five fields, straight in — no confirmation step. */
export async function signUp(input: SignUpInput): Promise<AuthUser> {
  const body = await request<{
    user: unknown;
    accessToken: string;
    refreshToken: string;
  }>("/auth/signup", { method: "POST", body: JSON.stringify(input) });
  storeTokens({ accessToken: body.accessToken, refreshToken: body.refreshToken });
  return parseUser(body.user);
}

/**
 * Sign-in (§6.1): email + password. Retried once on a timeout or a
 * refused connection — the first load wakes a sleeping server (§9 #14).
 * A wrong password is never retried.
 */
export async function signIn(email: string, password: string): Promise<AuthUser> {
  const attempt = () =>
    request<{ user: unknown; accessToken: string; refreshToken: string }>(
      "/auth/login",
      { method: "POST", body: JSON.stringify({ email, password }) },
    );
  let body: Awaited<ReturnType<typeof attempt>>;
  try {
    body = await attempt();
  } catch (err) {
    if (err instanceof ApiError && err.code === "api_unreachable") {
      body = await attempt();
    } else {
      throw err;
    }
  }
  storeTokens({ accessToken: body.accessToken, refreshToken: body.refreshToken });
  return parseUser(body.user);
}

/** Sign-out: tell the API to revoke the refresh token, then clear storage. */
export async function signOut(): Promise<void> {
  const refreshToken = getRefreshToken();
  try {
    await request("/auth/logout", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ refreshToken }),
    });
  } catch {
    // Logout is best-effort: the local session is cleared either way, and
    // the refresh token expires on its own. Never leave a token behind
    // because the server did not answer.
  } finally {
    clearTokens();
  }
}

/** The signed-in student's own record (§7 GET /me). Name is returned only here, to the owner. */
export async function getMe(): Promise<AuthUser> {
  const body = await request<{ user: unknown }>("/me", {
    method: "GET",
    headers: authHeaders(),
  });
  return parseUser(body.user);
}

/** Update profile fields (§6.3): name, username, programme, level, password. */
export async function updateMe(input: UpdateMeInput): Promise<AuthUser> {
  const body = await request<{ user: unknown }>("/me", {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify(input),
  });
  return parseUser(body.user);
}

/**
 * Delete the account (§6.2): password + the username typed out. The API
 * soft-deletes; the page never pretends a deletion happened before the API
 * answers.
 */
export async function deleteMe(password: string, username: string): Promise<void> {
  await request("/me", {
    method: "DELETE",
    headers: authHeaders(),
    body: JSON.stringify({ password, username }),
  });
  clearTokens();
}

/** Ask for a password-reset email (§6.5). Not wired until the email sender lands — the API says so honestly. */
export async function forgotPassword(email: string): Promise<void> {
  await request("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

/** Complete a password reset with the token from the reset email (§6.5). Not wired until the email sender lands. */
export async function resetPassword(token: string, newPassword: string): Promise<void> {
  await request("/auth/reset-password", {
    method: "POST",
    body: JSON.stringify({ token, newPassword }),
  });
}
