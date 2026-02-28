"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  FileText,
  Building,
  Package,
  Calculator,
  Plus,
  Trash2,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { FormField } from "@/components/ui/FormField";
import type { CreateInvoiceRequest, InvoiceBill } from "@/services/factus/factus.types";

// ─── Line item state ─────────────────────────────────────────────────────────

interface LineItem {
  id: number;
  code_reference: string;
  name: string;
  quantity: number;
  unit_measure_id: string;
  price: number;
  discount_rate: number;
  tax_rate: string;
}

const emptyItem = (): LineItem => ({
  id: Date.now(),
  code_reference: "",
  name: "",
  quantity: 1,
  unit_measure_id: "70",
  price: 0,
  discount_rate: 0,
  tax_rate: "19.00",
});

function calcBase(item: LineItem) {
  const gross = item.quantity * item.price;
  return gross - gross * (item.discount_rate / 100);
}

function formatCOP(n: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(n);
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function NuevaFacturaPage() {
  const router = useRouter();

  // Form fields
  const [document, setDocument] = useState("01");
  const [referenceCode, setReferenceCode] = useState("");
  const [observation, setObservation] = useState("");
  const [paymentForm, setPaymentForm] = useState("1");
  const [paymentMethodCode, setPaymentMethodCode] = useState("10");
  const [paymentDueDate, setPaymentDueDate] = useState("");
  const [sendEmail, setSendEmail] = useState(true);

  // Customer fields — IDs según tabla de referencia Factus (NO son códigos DIAN)
  const [custDocType, setCustDocType] = useState("6"); // 6 = NIT por defecto
  const [custId, setCustId] = useState("");
  const [custDv, setCustDv] = useState("");
  const [custNames, setCustNames] = useState("");
  const [custCompany, setCustCompany] = useState("");
  const [custAddress, setCustAddress] = useState("");
  const [custEmail, setCustEmail] = useState("");
  const [custPhone, setCustPhone] = useState("");
  const [custLegalOrg, setCustLegalOrg] = useState("1");
  const [custTribute, setCustTribute] = useState("18");
  const [custMunicipality, setCustMunicipality] = useState("980");

  // Items
  const [items, setItems] = useState<LineItem[]>([emptyItem()]);

  // UI state
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [apiErrors, setApiErrors] = useState<Record<string, unknown> | null>(null);
  const [successBill, setSuccessBill] = useState<InvoiceBill | null>(null);

  // ── Item helpers ──────────────────────────────────────────────────────────

  const addItem = () => setItems((p) => [...p, emptyItem()]);
  const removeItem = (id: number) => setItems((p) => p.filter((i) => i.id !== id));

  function updateItem<K extends keyof LineItem>(id: number, field: K, value: LineItem[K]) {
    setItems((p) => p.map((i) => (i.id === id ? { ...i, [field]: value } : i)));
  }

  const subtotalSinIVA = items.reduce((acc, i) => acc + calcBase(i), 0);
  const totalIVA = items.reduce((acc, i) => acc + calcBase(i) * (parseFloat(i.tax_rate) / 100), 0);
  const total = subtotalSinIVA + totalIVA;

  // ── Build payload ─────────────────────────────────────────────────────────

  function buildPayload(): CreateInvoiceRequest {
    return {
      document,
      reference_code: referenceCode,
      observation,
      payment_form: paymentForm,
      payment_method_code: paymentMethodCode,
      ...(paymentForm === "2" && paymentDueDate ? { payment_due_date: paymentDueDate } : {}),
      send_email: sendEmail,
      customer: {
        identification_document_id: parseInt(custDocType),
        identification: custId,
        ...(custDv ? { dv: custDv } : {}),
        names: custNames,
        ...(custCompany ? { company: custCompany } : {}),
        address: custAddress,
        email: custEmail,
        phone: custPhone,
        legal_organization_id: custLegalOrg,
        tribute_id: custTribute,
        municipality_id: custMunicipality,
      },
      items: items.map((i) => ({
        code_reference: i.code_reference,
        name: i.name,
        quantity: i.quantity,
        price: i.price,
        discount_rate: i.discount_rate,
        tax_rate: i.tax_rate,
        unit_measure_id: parseInt(i.unit_measure_id),
        standard_code_id: 1,
        is_excluded: 0,
        tribute_id: 1,
        withholding_taxes: [],
      })),
    };
  }

  // ── Client-side validation ────────────────────────────────────────────────

  function validate(): string | null {
    if (!referenceCode.trim())
      return "El código de referencia es obligatorio.";
    if (paymentForm === "2" && !paymentDueDate)
      return "La fecha de vencimiento es obligatoria para pago a crédito.";
    if (!custId.trim())
      return "El número de identificación del cliente es obligatorio.";
    if (!custNames.trim())
      return "El nombre / razón social del cliente es obligatorio.";
    if (!custAddress.trim())
      return "La dirección del cliente es obligatoria.";
    if (!custEmail.trim())
      return "El correo electrónico del cliente es obligatorio.";
    for (let idx = 0; idx < items.length; idx++) {
      const it = items[idx];
      if (!it.name.trim())
        return `El ítem #${idx + 1} debe tener un nombre.`;
      if (it.price <= 0)
        return `El precio del ítem #${idx + 1} debe ser mayor a 0.`;
      if (it.quantity <= 0)
        return `La cantidad del ítem #${idx + 1} debe ser mayor a 0.`;
    }
    return null;
  }

  // ── Submit ────────────────────────────────────────────────────────────────

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setApiError(null);
    setApiErrors(null);

    const validationError = validate();
    if (validationError) {
      setApiError(validationError);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/factus/invoices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildPayload()),
      });

      const data = await res.json();

      if (res.status === 401) {
        router.push("/login?redirect=/facturas/nueva");
        return;
      }

      if (!res.ok) {
        setApiError(data.message ?? "Error al crear la factura");
        setApiErrors(data.errors ?? null);
        return;
      }

      setSuccessBill(data.data?.bill ?? null);
    } finally {
      setSubmitting(false);
    }
  }

  // ── Success screen ────────────────────────────────────────────────────────

  if (successBill) {
    return (
      <div className="max-w-lg mx-auto mt-16 text-center space-y-5">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8 text-emerald-500" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">¡Factura enviada a la DIAN!</h2>
          <p className="text-sm text-slate-500 mt-1">La factura fue validada exitosamente.</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 text-left space-y-3">
          {[
            ["Número", successBill.number],
            ["Referencia", successBill.reference_code],
            ["Estado", successBill.status],
            ["Total", formatCOP(successBill.total)],
            ["CUFE", successBill.cufe],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4">
              <span className="text-sm text-slate-500">{label}</span>
              <span className={`text-sm font-medium text-slate-800 ${label === "CUFE" ? "font-mono text-xs break-all text-right max-w-xs" : ""}`}>
                {value}
              </span>
            </div>
          ))}
        </div>
        <div className="flex gap-3 justify-center">
          <Link
            href="/facturas"
            className="px-4 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors"
          >
            Ver facturas
          </Link>
          <button
            onClick={() => setSuccessBill(null)}
            className="px-4 py-2.5 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-xl hover:bg-slate-50 transition-colors"
          >
            Nueva factura
          </button>
        </div>
      </div>
    );
  }

  // ── Main form ─────────────────────────────────────────────────────────────

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/facturas"
          className="p-2 text-slate-500 hover:text-slate-700 hover:bg-white rounded-xl border border-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-0.5">
            <Link href="/facturas" className="hover:text-blue-500">Facturas</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Nueva factura electrónica</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Factura electrónica</h1>
        </div>
        <div className="ml-auto flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl">
          <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
          <span className="text-xs font-semibold text-amber-700">Sandbox DIAN</span>
        </div>
      </div>

      {/* API error banner */}
      {apiError && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
          <p className="text-sm font-semibold text-red-700">{apiError}</p>
          {apiErrors && (
            <ul className="mt-2 space-y-1">
              {Object.entries(apiErrors).map(([field, msgs]) => (
                <li key={field} className="text-xs text-red-600">
                  <strong>{field}:</strong>{" "}
                  {Array.isArray(msgs) ? msgs.join(", ") : String(msgs)}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* ── Encabezado ─────────────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <FileText className="w-4 h-4 text-blue-500" />
            <h2 className="text-sm font-semibold text-slate-800">Encabezado de la factura</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <FormField label="Tipo de factura" required>
              <Select value={document} onChange={(e) => setDocument(e.target.value)}>
                <option value="01">01 — Factura de venta nacional</option>
                <option value="02">02 — Factura de exportación</option>
              </Select>
            </FormField>

            <FormField label="Código de referencia" required hint="Identificador único de la factura">
              <Input
                type="text"
                placeholder="fact0012026"
                value={referenceCode}
                onChange={(e) => setReferenceCode(e.target.value)}
                required
              />
            </FormField>

            <FormField label="Forma de pago" required>
              <Select value={paymentForm} onChange={(e) => setPaymentForm(e.target.value)}>
                <option value="1">Contado</option>
                <option value="2">Crédito</option>
              </Select>
            </FormField>

            {paymentForm === "2" && (
              <FormField label="Fecha de vencimiento" required>
                <Input
                  type="date"
                  value={paymentDueDate}
                  onChange={(e) => setPaymentDueDate(e.target.value)}
                  required
                />
              </FormField>
            )}

            <FormField label="Medio de pago" required>
              <Select value={paymentMethodCode} onChange={(e) => setPaymentMethodCode(e.target.value)}>
                <option value="10">10 — Efectivo</option>
                <option value="42">42 — Consignación bancaria</option>
                <option value="47">47 — Transferencia electrónica</option>
                <option value="48">48 — Tarjeta de crédito</option>
                <option value="49">49 — Tarjeta débito</option>
                <option value="ZZZ">ZZZ — Otro</option>
              </Select>
            </FormField>

            <FormField label="Observaciones" hint="Hasta 250 caracteres">
              <Input
                type="text"
                placeholder="Observaciones de la factura"
                value={observation}
                onChange={(e) => setObservation(e.target.value)}
                maxLength={250}
              />
            </FormField>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setSendEmail(!sendEmail)}
                className={`relative w-10 h-5 rounded-full transition-colors flex-shrink-0 ${sendEmail ? "bg-blue-500" : "bg-slate-300"}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${sendEmail ? "translate-x-5" : "translate-x-0"}`} />
              </button>
              <span className="text-sm text-slate-600">Enviar factura por correo al cliente</span>
            </div>
          </div>
        </div>

        {/* ── Adquirente ─────────────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <Building className="w-4 h-4 text-blue-500" />
            <h2 className="text-sm font-semibold text-slate-800">Datos del adquirente</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <FormField label="Tipo de documento" required hint="ID según tabla Factus">
              <Select value={custDocType} onChange={(e) => setCustDocType(e.target.value)}>
                <option value="6">NIT</option>
                <option value="3">Cédula de ciudadanía</option>
                <option value="5">Cédula de extranjería</option>
                <option value="4">Tarjeta de extranjería</option>
                <option value="2">Tarjeta de identidad</option>
                <option value="1">Registro civil</option>
                <option value="7">Pasaporte</option>
                <option value="8">Doc. identificación extranjero</option>
                <option value="9">PEP</option>
                <option value="10">NIT otro país</option>
                <option value="11">NUIP</option>
              </Select>
            </FormField>

            <FormField label="Identificación" required>
              <Input
                type="text"
                placeholder="123456789"
                value={custId}
                onChange={(e) => setCustId(e.target.value)}
                required
              />
            </FormField>

            {custDocType === "6" && (
              <FormField label="Dígito de verificación" hint="Solo para NIT">
                <Input
                  type="text"
                  placeholder="3"
                  maxLength={1}
                  value={custDv}
                  onChange={(e) => setCustDv(e.target.value)}
                />
              </FormField>
            )}

            <FormField label="Nombre / Razón social" required>
              <Input
                type="text"
                placeholder="Alan Turing"
                value={custNames}
                onChange={(e) => setCustNames(e.target.value)}
                required
              />
            </FormField>

            <FormField label="Nombre empresa (opcional)">
              <Input
                type="text"
                placeholder="Nombre de la empresa"
                value={custCompany}
                onChange={(e) => setCustCompany(e.target.value)}
              />
            </FormField>

            <FormField label="Organización jurídica" required>
              <Select value={custLegalOrg} onChange={(e) => setCustLegalOrg(e.target.value)}>
                <option value="1">Persona jurídica</option>
                <option value="2">Persona natural</option>
              </Select>
            </FormField>

            <FormField label="Régimen tributario" required>
              <Select value={custTribute} onChange={(e) => setCustTribute(e.target.value)}>
                <option value="18">Responsable de IVA</option>
                <option value="21">No responsable de IVA</option>
              </Select>
            </FormField>

            <FormField label="Municipio (ID DIAN)" required>
              <Select value={custMunicipality} onChange={(e) => setCustMunicipality(e.target.value)}>
                <option value="980">Bogotá D.C.</option>
                <option value="63">Medellín</option>
                <option value="76001">Cali</option>
                <option value="8001">Barranquilla</option>
                <option value="68001">Bucaramanga</option>
              </Select>
            </FormField>

            <FormField label="Dirección" required>
              <Input
                type="text"
                placeholder="Cra 7 # 32-16"
                value={custAddress}
                onChange={(e) => setCustAddress(e.target.value)}
                required
              />
            </FormField>

            <FormField label="Correo electrónico" required>
              <Input
                type="email"
                placeholder="cliente@empresa.co"
                value={custEmail}
                onChange={(e) => setCustEmail(e.target.value)}
                required
              />
            </FormField>

            <FormField label="Teléfono">
              <Input
                type="tel"
                placeholder="3001234567"
                value={custPhone}
                onChange={(e) => setCustPhone(e.target.value)}
              />
            </FormField>
          </div>
        </div>

        {/* ── Ítems ──────────────────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <Package className="w-4 h-4 text-blue-500" />
            <h2 className="text-sm font-semibold text-slate-800">Ítems de la factura</h2>
          </div>

          <div className="space-y-4">
            <div className="hidden lg:grid grid-cols-12 gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wide px-2">
              <div className="col-span-2">Código ref.</div>
              <div className="col-span-3">Nombre</div>
              <div>Cant.</div>
              <div>Unidad</div>
              <div className="col-span-2">Precio</div>
              <div>Dto %</div>
              <div>IVA %</div>
              <div className="text-right">Subtotal</div>
            </div>

            {items.map((item, idx) => (
              <div key={item.id} className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-4 bg-slate-50/70 rounded-xl border border-slate-200">
                <div className="lg:col-span-2">
                  <p className="text-xs text-slate-400 mb-1 lg:hidden">Código referencia</p>
                  <Input
                    type="text"
                    placeholder="REF-001"
                    value={item.code_reference}
                    onChange={(e) => updateItem(item.id, "code_reference", e.target.value)}
                  />
                </div>

                <div className="lg:col-span-3">
                  <p className="text-xs text-slate-400 mb-1 lg:hidden">Nombre del producto</p>
                  <Input
                    type="text"
                    placeholder="Descripción del ítem"
                    value={item.name}
                    onChange={(e) => updateItem(item.id, "name", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <p className="text-xs text-slate-400 mb-1 lg:hidden">Cantidad</p>
                  <Input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => updateItem(item.id, "quantity", parseFloat(e.target.value) || 1)}
                  />
                </div>

                <div>
                  <p className="text-xs text-slate-400 mb-1 lg:hidden">Unidad</p>
                  <Select
                    value={item.unit_measure_id}
                    onChange={(e) => updateItem(item.id, "unit_measure_id", e.target.value)}
                  >
                    <option value="70">UN</option>
                    <option value="1">HUR</option>
                    <option value="2">DAY</option>
                    <option value="3">MON</option>
                    <option value="4">KGM</option>
                    <option value="5">MTR</option>
                  </Select>
                </div>

                <div className="lg:col-span-2">
                  <p className="text-xs text-slate-400 mb-1 lg:hidden">Precio unitario</p>
                  <Input
                    type="number"
                    min={0}
                    prefix="$"
                    value={item.price}
                    onChange={(e) => updateItem(item.id, "price", parseFloat(e.target.value) || 0)}
                  />
                </div>

                <div>
                  <p className="text-xs text-slate-400 mb-1 lg:hidden">Descuento %</p>
                  <Input
                    type="number"
                    min={0}
                    max={100}
                    suffix="%"
                    value={item.discount_rate}
                    onChange={(e) => updateItem(item.id, "discount_rate", parseFloat(e.target.value) || 0)}
                  />
                </div>

                <div>
                  <p className="text-xs text-slate-400 mb-1 lg:hidden">IVA %</p>
                  <Select
                    value={item.tax_rate}
                    onChange={(e) => updateItem(item.id, "tax_rate", e.target.value)}
                  >
                    <option value="0.00">0%</option>
                    <option value="5.00">5%</option>
                    <option value="19.00">19%</option>
                  </Select>
                </div>

                <div className="flex items-center justify-between lg:justify-end gap-3">
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-800">{formatCOP(calcBase(item))}</p>
                    {parseFloat(item.tax_rate) > 0 && (
                      <p className="text-xs text-slate-400">
                        +{formatCOP(calcBase(item) * (parseFloat(item.tax_rate) / 100))} IVA
                      </p>
                    )}
                  </div>
                  {idx > 0 && (
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}

            <Button type="button" variant="secondary" onClick={addItem} className="w-full border-dashed">
              <Plus className="w-4 h-4" />
              Agregar ítem
            </Button>
          </div>
        </div>

        {/* ── Totales ─────────────────────────────────────────────────────── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <Calculator className="w-4 h-4 text-blue-500" />
            <h2 className="text-sm font-semibold text-slate-800">Resumen de totales</h2>
          </div>
          <div className="max-w-xs ml-auto space-y-2.5">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Subtotal (sin IVA)</span>
              <span className="text-slate-700">{formatCOP(subtotalSinIVA)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Total IVA</span>
              <span className="text-slate-700">{formatCOP(totalIVA)}</span>
            </div>
            <div className="border-t border-slate-200 pt-3 flex justify-between">
              <span className="text-base font-bold text-slate-800">TOTAL</span>
              <span className="text-xl font-bold text-blue-600">{formatCOP(total)}</span>
            </div>
          </div>
        </div>

        {/* ── Actions ─────────────────────────────────────────────────────── */}
        <div className="flex items-center justify-end gap-3 pb-6">
          <Button variant="secondary" type="button">
            Vista previa
          </Button>
          <Button type="submit" loading={submitting}>
            <FileText className="w-4 h-4" />
            {submitting ? "Enviando a DIAN..." : "Enviar a DIAN"}
          </Button>
        </div>
      </form>
    </div>
  );
}
