import { NextRequest, NextResponse } from "next/server";
import { getInvoice, deleteInvoice } from "@/services/factus/invoice.service";
import { refreshToken } from "@/services/factus/auth.service";
import {
  getAccessToken,
  getRefreshToken,
  setAuthCookies,
} from "@/lib/auth-cookies";
import { isAxiosError } from "axios";

// ─── Shared: get a valid token (with silent refresh) ─────────────────────────

async function getValidToken(): Promise<string | null> {
  const token = await getAccessToken();
  if (token) return token;

  const storedRefresh = await getRefreshToken();
  if (!storedRefresh) return null;

  try {
    const newTokens = await refreshToken({ refresh_token: storedRefresh });
    await setAuthCookies(newTokens);
    return newTokens.access_token;
  } catch {
    return null;
  }
}

function unauthorized() {
  return NextResponse.json(
    { message: "No autenticado. Por favor inicia sesión." },
    { status: 401 }
  );
}

// ─── GET /api/factus/invoices/[number] ───────────────────────────────────────

/**
 * Returns full details of an invoice.
 * Path param :number is the invoice consecutive number (e.g. "1", "001245").
 */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ number: string }> }
) {
  try {
    const { number } = await params;
    const accessToken = await getValidToken();
    if (!accessToken) return unauthorized();

    const result = await getInvoice(accessToken, number);
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status ?? 500;
      if (status === 401) return unauthorized();
      return NextResponse.json(
        { message: error.response?.data?.message ?? error.message },
        { status }
      );
    }
    console.error("[GET /api/factus/invoices/:number]", error);
    return NextResponse.json({ message: "Error interno del servidor" }, { status: 500 });
  }
}

// ─── DELETE /api/factus/invoices/[number]?reference_code=xxx ────────────────

/**
 * Deletes an unvalidated invoice.
 * Requires query param: ?reference_code=<reference_code>
 * (Only invoices NOT yet validated by DIAN can be deleted)
 */
export async function DELETE(
  req: NextRequest
) {
  try {
    const referenceCode = req.nextUrl.searchParams.get("reference_code");

    if (!referenceCode) {
      return NextResponse.json(
        { message: "Se requiere el parámetro reference_code." },
        { status: 400 }
      );
    }

    const accessToken = await getValidToken();
    if (!accessToken) return unauthorized();

    const result = await deleteInvoice(accessToken, referenceCode);
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status ?? 500;
      if (status === 401) return unauthorized();

      const message = error.response?.data?.message ?? error.message;

      // 422 usually means the invoice is already validated and can't be deleted
      if (status === 422 || status === 409) {
        return NextResponse.json(
          { message: message || "La factura no puede eliminarse (puede estar validada por la DIAN)." },
          { status }
        );
      }

      return NextResponse.json({ message }, { status });
    }
    console.error("[DELETE /api/factus/invoices/:number]", error);
    return NextResponse.json({ message: "Error interno del servidor" }, { status: 500 });
  }
}
