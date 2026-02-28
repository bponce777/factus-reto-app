import { NextRequest, NextResponse } from "next/server";
import { createInvoice, listInvoices } from "@/services/factus/invoice.service";
import { refreshToken } from "@/services/factus/auth.service";
import {
  getAccessToken,
  getRefreshToken,
  setAuthCookies,
} from "@/lib/auth-cookies";
import { isAxiosError } from "axios";
import { CreateInvoiceRequest, ListInvoicesParams } from "@/services/factus/factus.types";

// ─── Shared helpers ───────────────────────────────────────────────────────────

async function getValidToken(): Promise<string | null> {
  const token = await getAccessToken();
  if (token) return token;

  // Try a silent refresh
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

function unauthorizedResponse() {
  return NextResponse.json(
    { message: "No autenticado. Por favor inicia sesión." },
    { status: 401 }
  );
}

// ─── GET /api/factus/invoices ─────────────────────────────────────────────────

/**
 * Returns a paginated list of invoices from Factus.
 *
 * Query params (all optional):
 *   page, filter[identification], filter[names], filter[number],
 *   filter[prefix], filter[reference_code], filter[status]
 */
export async function GET(req: NextRequest) {
  try {
    const accessToken = await getValidToken();
    if (!accessToken) return unauthorizedResponse();

    // Forward any query params from the client to the Factus API
    const { searchParams } = req.nextUrl;
    const params: ListInvoicesParams = {};

    const page = searchParams.get("page");
    if (page) params.page = parseInt(page);

    const filterFields = [
      "filter[identification]",
      "filter[names]",
      "filter[number]",
      "filter[prefix]",
      "filter[reference_code]",
      "filter[status]",
    ] as const;

    for (const key of filterFields) {
      const val = searchParams.get(key);
      if (val) params[key] = val;
    }

    const result = await listInvoices(accessToken, params);
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status ?? 500;
      if (status === 401) return unauthorizedResponse();
      return NextResponse.json(
        { message: error.response?.data?.message ?? error.message },
        { status }
      );
    }
    console.error("[GET /api/factus/invoices]", error);
    return NextResponse.json({ message: "Error interno del servidor" }, { status: 500 });
  }
}

// ─── POST /api/factus/invoices ────────────────────────────────────────────────

/**
 * Creates and validates an electronic invoice through Factus → DIAN.
 * Automatically retries once with a refreshed token if the access token expired.
 */
export async function POST(req: NextRequest) {
  try {
    const data: CreateInvoiceRequest = await req.json();
    const accessToken = await getAccessToken();

    if (!accessToken) return unauthorizedResponse();

    try {
      const result = await createInvoice(accessToken, data);
      return NextResponse.json(result, { status: 201 });
    } catch (firstError) {
      // Auto-refresh on expired token
      if (isAxiosError(firstError) && firstError.response?.status === 401) {
        const storedRefreshToken = await getRefreshToken();
        if (!storedRefreshToken) return unauthorizedResponse();

        const newTokens = await refreshToken({ refresh_token: storedRefreshToken });
        await setAuthCookies(newTokens);

        const result = await createInvoice(newTokens.access_token, data);
        return NextResponse.json(result, { status: 201 });
      }
      throw firstError;
    }
  } catch (error) {
    if (isAxiosError(error)) {
      const status = error.response?.status ?? 500;
      const body = error.response?.data;

      if (status === 422) {
        return NextResponse.json(
          { message: "Error de validación en la factura", errors: body?.errors ?? body },
          { status: 422 }
        );
      }
      if (status === 409) {
        return NextResponse.json(
          { message: "Hay una factura pendiente de envío a la DIAN", errors: body },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { message: body?.message ?? error.message, errors: body },
        { status }
      );
    }
    console.error("[POST /api/factus/invoices]", error);
    return NextResponse.json({ message: "Error interno del servidor" }, { status: 500 });
  }
}
