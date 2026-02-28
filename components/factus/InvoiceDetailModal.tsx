"use client";

import { useEffect, useState } from "react";
import {
  X,
  FileText,
  Building,
  User,
  Package,
  Calculator,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Clock,
  Copy,
  Check,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { InvoiceDetail } from "@/services/factus/factus.types";

interface Props {
  invoiceNumber: string;
  onClose: () => void;
}

function formatCOP(n: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(n);
}

/** Parses Factus date format: "27-02-2026 07:48:05 PM" */
function parseFactusDate(dateStr: string): string {
  try {
    const parts = dateStr.trim().split(" ");
    if (parts.length < 2) return dateStr;
    const [datePart, timePart, ampm] = parts;
    const [day, month, year] = datePart.split("-");
    const [hStr, mStr, sStr] = timePart.split(":");
    let h = parseInt(hStr, 10);
    if (ampm === "PM" && h !== 12) h += 12;
    if (ampm === "AM" && h === 12) h = 0;
    const date = new Date(
      parseInt(year), parseInt(month) - 1, parseInt(day),
      h, parseInt(mStr), parseInt(sStr ?? "0")
    );
    return date.toLocaleString("es-CO", {
      day: "2-digit", month: "2-digit", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    });
  } catch {
    return dateStr;
  }
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  function handleCopy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }
  return (
    <button onClick={handleCopy} className="ml-1 text-slate-400 hover:text-blue-500 transition-colors">
      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
    </button>
  );
}

export function InvoiceDetailModal({ invoiceNumber, onClose }: Props) {
  const [data, setData] = useState<InvoiceDetail["data"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDetail() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/factus/invoices/${invoiceNumber}`);
        const json = await res.json();
        if (!res.ok) {
          setError(json.message ?? "Error al cargar la factura");
          return;
        }
        setData(json.data ?? json);
      } catch {
        setError("No se pudo conectar con el servidor.");
      } finally {
        setLoading(false);
      }
    }
    fetchDetail();
  }, [invoiceNumber]);

  const statusInfo =
    data?.bill.status === 1
      ? { label: "Aprobada DIAN", variant: "success" as const, icon: CheckCircle2, color: "text-emerald-500" }
      : { label: "Pendiente", variant: "warning" as const, icon: Clock, color: "text-amber-500" };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">
              <FileText className="w-4 h-4 text-blue-500" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">
                {data
                  ? `${data.numbering_range?.prefix ?? ""}${data.bill.number}`
                  : `Factura #${invoiceNumber}`}
              </p>
              {data && (
                <p className="text-xs text-slate-400">{data.bill.reference_code}</p>
              )}
            </div>
            {data && (
              <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 p-6 space-y-6">
          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
              <p className="text-sm text-slate-400">Cargando factura...</p>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </div>
          )}

          {data && (
            <>
              {/* Dates + CUFE */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-50 rounded-xl p-4 space-y-2">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Fecha de expedición</p>
                  <p className="text-sm font-medium text-slate-800">{parseFactusDate(data.bill.created_at)}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 space-y-2">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Resolución DIAN</p>
                  <p className="text-sm font-medium text-slate-800">{data.numbering_range?.resolution ?? "—"}</p>
                </div>
              </div>

              {/* CUFE */}
              {data.bill.cufe && (
                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                  <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1.5">CUFE</p>
                  <div className="flex items-start gap-2">
                    <p className="text-xs font-mono text-slate-700 break-all leading-relaxed">{data.bill.cufe}</p>
                    <CopyButton text={data.bill.cufe} />
                  </div>
                </div>
              )}

              {/* Emisor + Cliente */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Building className="w-3.5 h-3.5 text-blue-500" />
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Emisor</p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-sm font-semibold text-slate-800">{data.company.business_name}</p>
                    <p className="text-xs text-slate-500">NIT: {data.company.identification}-{data.company.dv}</p>
                    <p className="text-xs text-slate-500">{data.company.address}</p>
                    <p className="text-xs text-slate-500">{data.company.email}</p>
                  </div>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <User className="w-3.5 h-3.5 text-blue-500" />
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Adquirente</p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-sm font-semibold text-slate-800">{data.customer.names}</p>
                    <p className="text-xs text-slate-500">ID: {data.customer.identification}</p>
                    <p className="text-xs text-slate-500">{data.customer.address}</p>
                    <p className="text-xs text-slate-500">{data.customer.email}</p>
                  </div>
                </div>
              </div>

              {/* Items */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 border-b border-slate-200">
                  <Package className="w-3.5 h-3.5 text-slate-400" />
                  <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                    Ítems ({data.items.length})
                  </p>
                </div>
                <table className="w-full">
                  <thead>
                    <tr className="text-xs font-semibold text-slate-500 uppercase tracking-wide bg-slate-50/50">
                      <th className="px-4 py-2 text-left">Producto / Servicio</th>
                      <th className="px-4 py-2 text-right">Cant.</th>
                      <th className="px-4 py-2 text-right">Precio unit.</th>
                      <th className="px-4 py-2 text-right">Dto.</th>
                      <th className="px-4 py-2 text-right">IVA</th>
                      <th className="px-4 py-2 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {data.items.map((item, i) => {
                      const base = item.quantity * item.price * (1 - item.discount_rate / 100);
                      const iva = base * (parseFloat(item.tax_rate) / 100);
                      return (
                        <tr key={i} className="hover:bg-slate-50/50">
                          <td className="px-4 py-3">
                            <p className="text-sm font-medium text-slate-800">{item.name}</p>
                            {item.code_reference && (
                              <p className="text-xs text-slate-400">{item.code_reference}</p>
                            )}
                          </td>
                          <td className="px-4 py-3 text-right text-sm text-slate-600">{item.quantity}</td>
                          <td className="px-4 py-3 text-right text-sm text-slate-600">{formatCOP(item.price)}</td>
                          <td className="px-4 py-3 text-right text-sm text-slate-500">{item.discount_rate}%</td>
                          <td className="px-4 py-3 text-right text-sm text-slate-500">{item.tax_rate}%</td>
                          <td className="px-4 py-3 text-right text-sm font-semibold text-slate-800">
                            {formatCOP(base + iva)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Totals */}
              <div className="flex justify-end">
                <div className="bg-slate-50 rounded-xl p-5 w-full max-w-xs space-y-2.5">
                  <div className="flex items-center gap-2 mb-3">
                    <Calculator className="w-3.5 h-3.5 text-blue-500" />
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Resumen</p>
                  </div>
                  {[
                    ["Subtotal", formatCOP(data.bill.subtotal ?? 0)],
                    ["Descuentos", `- ${formatCOP(data.bill.discount_amount ?? 0)}`],
                    ["IVA", formatCOP(data.bill.tax_amount ?? 0)],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between text-sm">
                      <span className="text-slate-500">{label}</span>
                      <span className="text-slate-700">{value}</span>
                    </div>
                  ))}
                  <div className="border-t border-slate-300 pt-2.5 flex justify-between">
                    <span className="font-bold text-slate-800">TOTAL</span>
                    <span className="font-bold text-blue-600 text-base">{formatCOP(data.bill.total)}</span>
                  </div>
                </div>
              </div>

              {/* Observation */}
              {data.bill.observation && (
                <div className="bg-slate-50 rounded-xl p-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">Observaciones</p>
                  <p className="text-sm text-slate-600">{data.bill.observation}</p>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 flex justify-end flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-100 text-slate-600 text-sm font-medium rounded-xl hover:bg-slate-200 transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
