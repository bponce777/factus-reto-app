import axios, { AxiosInstance } from "axios";

/**
 * Creates a plain axios instance pointing at the Factus API.
 * Interceptors for auth injection and token refresh are added
 * at the API-route layer, not here, to keep services pure.
 */
export function createFactusClient(accessToken?: string): AxiosInstance {
  const instance = axios.create({
    baseURL: process.env.FACTUS_API_URL,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    timeout: 30_000,
  });

  return instance;
}

/** OAuth endpoint — same for login and refresh */
export const FACTUS_OAUTH_URL = `${process.env.FACTUS_API_URL}/oauth/token`;
