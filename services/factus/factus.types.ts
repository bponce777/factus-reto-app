// ─── Authentication ──────────────────────────────────────────────────────────

export interface LoginPayload {
  username: string;
  password: string;
}

export interface RefreshPayload {
  refresh_token: string;
}

export interface AuthTokens {
  token_type: "Bearer";
  expires_in: number;
  access_token: string;
  refresh_token: string;
}

// ─── Invoice request ─────────────────────────────────────────────────────────

export interface WithholdingTax {
  /** Tax code: "01" Retención renta, "04" Ret IVA, "05" Ret ICA, "06" Ret fuente */
  code: string;
  withholding_tax_rate: number;
}

export interface InvoiceItem {
  code_reference: string;
  name: string;
  quantity: number;
  price: number;
  discount_rate: number;
  /** e.g. "19.00" | "5.00" | "0.00" */
  tax_rate: string;
  /** DIAN unit measure ID */
  unit_measure_id: number;
  /** UNSPSC/GS1 standard code ID */
  standard_code_id: number;
  /** 0 = taxed, 1 = excluded */
  is_excluded: 0 | 1;
  /** Tribute ID from DIAN reference table */
  tribute_id: number;
  withholding_taxes: WithholdingTax[];
}

export interface InvoiceCustomer {
  /** Identification document type ID (DIAN ref table) */
  identification_document_id: number;
  identification: string;
  /** Verification digit — only for NIT */
  dv?: string;
  company?: string;
  trade_name?: string;
  names: string;
  address: string;
  email: string;
  phone: string;
  /** "1" = Persona jurídica, "2" = Persona natural */
  legal_organization_id: string;
  /** Tribute ID: "21" = No responsable IVA, "18" = Responsable IVA */
  tribute_id: string;
  /** DIAN municipality ID */
  municipality_id: string;
}

export interface AllowanceCharge {
  /** "01" descuento global, "03" cargo (recargo) */
  concept_type: string;
  is_surcharge: boolean;
  reason: string;
  base_amount: string;
  amount: string;
}

export interface CreateInvoiceRequest {
  /** DIAN document type: "01" = Venta nacional, "02" = Exportación */
  document: string;
  numbering_range_id?: number;
  reference_code: string;
  observation?: string;
  /** "1" = Contado, "2" = Crédito */
  payment_form: string;
  payment_due_date?: string;
  /** DIAN code: 10=Efectivo, 42=Consignación, 47=Transferencia, 48=TC, 49=TD */
  payment_method_code: string;
  /** "10" = Estándar (default) */
  operation_type?: string;
  send_email?: boolean;
  customer: InvoiceCustomer;
  items: InvoiceItem[];
  allowance_charges?: AllowanceCharge[];
}

// ─── Invoice response ─────────────────────────────────────────────────────────

export interface InvoiceBill {
  id: number;
  document: string;
  number: string;
  reference_code: string;
  status: string;
  cufe: string;
  qr: string;
  validated: string;
  total: number;
  tax_amount: number;
}

export interface CreateInvoiceResponse {
  status: string;
  message: string;
  data: {
    bill: InvoiceBill;
    items: InvoiceItem[];
    customer: InvoiceCustomer;
    withholding_taxes: WithholdingTax[];
  };
}

// ─── Invoice list ─────────────────────────────────────────────────────────────

export interface BillListItem {
  id: number;
  prefix: string;
  number: string;
  reference_code: string;
  /** Customer identification number */
  identification: string;
  /** Customer name or company */
  names: string;
  email: string;
  total: number;
  /** 1 = validated/approved, 0 = pending */
  status: number;
  payment_form: string;
  created_at: string;
  credit_notes: unknown[];
  debit_notes: unknown[];
  errors: unknown[];
}

export interface BillsListMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface BillsListResponse {
  data: {
    data: BillListItem[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: {
      first: string | null;
      last: string | null;
      prev: string | null;
      next: string | null;
    };
  };
}

export interface ListInvoicesParams {
  page?: number;
  "filter[identification]"?: string;
  "filter[names]"?: string;
  "filter[number]"?: string;
  "filter[prefix]"?: string;
  "filter[reference_code]"?: string;
  "filter[status]"?: string;
}

// ─── Invoice detail (single) ──────────────────────────────────────────────────

export interface InvoiceDetailItem {
  code_reference: string;
  name: string;
  quantity: number;
  price: number;
  discount_rate: number;
  tax_rate: string;
  total: number;
  unit_measure_id: number;
}

export interface InvoiceDetail {
  data: {
    company: {
      business_name: string;
      identification: string;
      dv: string;
      address: string;
      email: string;
      phone: string;
      logo: string | null;
    };
    establishment: {
      name: string;
      address: string;
      phone_number: string;
      email: string;
    } | null;
    customer: {
      identification: string;
      names: string;
      email: string;
      address: string;
      phone: string;
    };
    numbering_range: {
      prefix: string;
      resolution: string;
    };
    bill: {
      id: number;
      number: string;
      reference_code: string;
      status: number;
      cufe: string;
      qr: string;
      total: number;
      subtotal: number;
      tax_amount: number;
      discount_amount: number;
      payment_form: string;
      observation: string;
      created_at: string;
    };
    items: InvoiceDetailItem[];
    withholding_taxes: { code: string; rate: number; amount: number }[];
  };
}

export interface DeleteInvoiceResponse {
  status: string;
  message: string;
}

// ─── API Error ────────────────────────────────────────────────────────────────

export interface FactusApiError {
  message: string;
  errors?: Record<string, string[]>;
  status?: number;
}
