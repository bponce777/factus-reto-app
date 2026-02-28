import { NextRequest, NextResponse } from "next/server";
import { login, refreshToken } from "@/services/factus/auth.service";
import {
  setAuthCookies,
  getRefreshToken,
  clearAuthCookies,
} from "@/lib/auth-cookies";
import { isAxiosError } from "axios";

/**
 * POST /api/factus/auth
 *
 * Supported actions (sent in request body as JSON):
 *
 *   { action: "login",   username: string, password: string }
 *   { action: "refresh" }   ← uses the refresh_token cookie automatically
 *   { action: "logout"  }   ← clears auth cookies
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action } = body as { action: "login" | "refresh" | "logout" };

    // ── LOGIN ────────────────────────────────────────────────────────────────
    if (action === "login") {
      const { username, password } = body as {
        username: string;
        password: string;
      };

      if (!username || !password) {
        return NextResponse.json(
          { message: "username y password son requeridos" },
          { status: 400 }
        );
      }

      const tokens = await login({ username, password });
      await setAuthCookies(tokens);

      return NextResponse.json(
        { message: "Autenticación exitosa", expires_in: tokens.expires_in },
        { status: 200 }
      );
    }

    // ── REFRESH ──────────────────────────────────────────────────────────────
    if (action === "refresh") {
      const storedRefreshToken = await getRefreshToken();

      if (!storedRefreshToken) {
        return NextResponse.json(
          { message: "No hay sesión activa. Inicia sesión nuevamente." },
          { status: 401 }
        );
      }

      const tokens = await refreshToken({
        refresh_token: storedRefreshToken,
      });
      await setAuthCookies(tokens);

      return NextResponse.json(
        { message: "Token renovado exitosamente", expires_in: tokens.expires_in },
        { status: 200 }
      );
    }

    // ── LOGOUT ───────────────────────────────────────────────────────────────
    if (action === "logout") {
      await clearAuthCookies();
      return NextResponse.json({ message: "Sesión cerrada" }, { status: 200 });
    }

    return NextResponse.json(
      { message: `Acción desconocida: ${action}` },
      { status: 400 }
    );
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status ?? 500;
      const message =
        error.response?.data?.message ??
        error.response?.data?.error_description ??
        error.message;

      return NextResponse.json({ message, errors: error.response?.data }, { status });
    }

    console.error("[/api/factus/auth] Error inesperado:", error);
    return NextResponse.json(
      { message: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
