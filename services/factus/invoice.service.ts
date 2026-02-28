import { createFactusClient } from "./factus.config";
import {
  BillsListResponse,
  CreateInvoiceRequest,
  CreateInvoiceResponse,
  DeleteInvoiceResponse,
  InvoiceDetail,
  ListInvoicesParams,
} from "./factus.types";

/**
 * Returns a paginated list of invoices from Factus.
 *
 * @param accessToken - Bearer token from the auth service
 * @param params      - Optional filters and page number
 */
export async function listInvoices(
  accessToken: string,
  params: ListInvoicesParams = {}
): Promise<BillsListResponse> {
  const client = createFactusClient(accessToken);

  const response = await client.get<BillsListResponse>("/v1/bills", {
    params,
  });

  return response.data;
}

/**
 * Retrieves full details of a single invoice by its number.
 *
 * @param accessToken - Bearer token
 * @param number      - Invoice number (e.g. "001245")
 */
export async function getInvoice(
  accessToken: string,
  number: string
): Promise<InvoiceDetail> {
  const client = createFactusClient(accessToken);
  const response = await client.get<InvoiceDetail>(`/v1/bills/show/${number}`);
  return response.data;
}

/**
 * Deletes an unvalidated invoice by its reference_code.
 * Only works for invoices NOT yet validated by the DIAN.
 *
 * @param accessToken   - Bearer token
 * @param referenceCode - The reference_code of the invoice
 */
export async function deleteInvoice(
  accessToken: string,
  referenceCode: string
): Promise<DeleteInvoiceResponse> {
  const client = createFactusClient(accessToken);
  const response = await client.delete<DeleteInvoiceResponse>(
    `/v1/bills/destroy/reference/${referenceCode}`
  );
  return response.data;
}

/**
 * Sends a validated electronic invoice to the DIAN via Factus.
 *
 * @param accessToken - Bearer token from the auth service
 * @param data        - Full invoice payload (see CreateInvoiceRequest)
 */
export async function createInvoice(
  accessToken: string,
  data: CreateInvoiceRequest
): Promise<CreateInvoiceResponse> {
  const client = createFactusClient(accessToken);

  const response = await client.post<CreateInvoiceResponse>(
    "/v1/bills/validate",
    data
  );

  return response.data;
}
