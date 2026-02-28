import axios from "axios";
import { AuthTokens, LoginPayload, RefreshPayload } from "./factus.types";

const OAUTH_URL = `${process.env.FACTUS_API_URL}/oauth/token`;

/**
 * Authenticates with Factus using the OAuth2 password grant.
 * Reads CLIENT_ID and CLIENT_SECRET from environment variables so
 * they never reach the browser.
 *
 * @param payload - username + password of the Factus account
 */
export async function login(payload: LoginPayload): Promise<AuthTokens> {
  const form = new URLSearchParams({
    grant_type: "password",
    client_id: process.env.FACTUS_CLIENT_ID!,
    client_secret: process.env.FACTUS_CLIENT_SECRET!,
    username: payload.username,
    password: payload.password,
  });

  const response = await axios.post<AuthTokens>(OAUTH_URL, form.toString(), {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
  });

  return response.data;
}

/**
 * Renews an expired access_token using the stored refresh_token.
 * Also reads CLIENT_ID and CLIENT_SECRET from env.
 *
 * @param payload - the current refresh_token
 */
export async function refreshToken(
  payload: RefreshPayload
): Promise<AuthTokens> {
  const form = new URLSearchParams({
    grant_type: "refresh_token",
    client_id: process.env.FACTUS_CLIENT_ID!,
    client_secret: process.env.FACTUS_CLIENT_SECRET!,
    refresh_token: payload.refresh_token,
  });

  const response = await axios.post<AuthTokens>(OAUTH_URL, form.toString(), {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
  });

  return response.data;
}
