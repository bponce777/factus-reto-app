import { cookies } from "next/headers";
import { AuthTokens } from "@/services/factus/factus.types";

const ACCESS_TOKEN_KEY = "factus_access_token";
const REFRESH_TOKEN_KEY = "factus_refresh_token";

/**
 * Stores both tokens as HTTP-only cookies so they are never
 * accessible from client-side JavaScript.
 */
export async function setAuthCookies(tokens: AuthTokens) {
  const cookieStore = await cookies();

  cookieStore.set(ACCESS_TOKEN_KEY, tokens.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: tokens.expires_in, // seconds
    path: "/",
  });

  cookieStore.set(REFRESH_TOKEN_KEY, tokens.refresh_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    // Refresh tokens usually last longer; give 30 days
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });
}

/**
 * Returns the stored access token or null if not found.
 */
export async function getAccessToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(ACCESS_TOKEN_KEY)?.value ?? null;
}

/**
 * Returns the stored refresh token or null if not found.
 */
export async function getRefreshToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(REFRESH_TOKEN_KEY)?.value ?? null;
}

/**
 * Clears both auth cookies (logout).
 */
export async function clearAuthCookies() {
  const cookieStore = await cookies();
  cookieStore.delete(ACCESS_TOKEN_KEY);
  cookieStore.delete(REFRESH_TOKEN_KEY);
}
