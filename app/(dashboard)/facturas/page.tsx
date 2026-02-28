"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Plus,
  FileText,
  Search,
  Download,
  Eye,
  Trash2,
  RefreshCw,
  AlertCircle,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { InvoiceDetailModal } from "@/components/factus/InvoiceDetailModal";
import type { BillListItem, BillsListMeta } from "@/services/factus/factus.types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatCOP(n: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(n);
}

/**
 * Parses Factus date format: "27-02-2026 07:48:05 PM"
 */
function formatFactusDate(dateStr: string): string {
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
    return date.toLocaleDateString("es-CO", {
      day: "2-digit", month: "2-digit", year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

type BadgeVariant = "success" | "warning" | "danger" | "info" | "default";

function statusBadge(status: number): { label: string; variant: BadgeVariant } {
  switch (status) {
    case 1:  return { label: "Aprobada DIAN", variant: "success" };
    case 0:  return { label: "Pendiente",     variant: "warning" };
    default: return { label: `Estado ${status}`, variant: "default" };
  }
}

// ─── Delete confirmation cell ─────────────────────────────────────────────────

function DeleteCell({
  bill,
  onDeleted,
}: {
  bill: BillListItem;
  onDeleted: () => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/factus/invoices/${bill.number}?reference_code=${encodeURIComponent(bill.reference_code)}`,
        { method: "DELETE" }
      );
      const json = await res.json();
      if (!res.ok) {
        setError(json.message ?? "No se pudo eliminar la factura");
        setConfirming(false);
        return;
      }
      onDeleted();
    } catch {
      setError("Error de conexión");
      setConfirming(false);
    } finally {
      setLoading(false);
    }
  }

  if (error) {
    return (
      <span className="text-xs text-red-500 max-w-[140px] text-right block" title={error}>
        {error.length > 40 ? error.slice(0, 40) + "…" : error}
      </span>
    );
  }

  if (confirming) {
    return (
      <div className="flex items-center justify-end gap-1.5">
        <span className="text-xs text-slate-500 mr-1">¿Eliminar?</span>
        <button
          onClick={handleDelete}
          disabled={loading}
          className="px-2 py-1 text-xs bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-60 transition-colors"
        >
          {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : "Sí"}
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="px-2 py-1 text-xs bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
        >
          No
        </button>
      </div>
    );
  }

  // Only allow delete for unvalidated invoices (status !== 1)
  if (bill.status === 1) return null;

  return (
    <button
      onClick={() => setConfirming(true)}
      className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
      title="Eliminar factura"
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const STATUS_FILTERS = [
  { label: "Todas",      value: "" },
  { label: "Aprobadas",  value: "1" },
  { label: "Pendientes", value: "0" },
];

export default function FacturasPage() {
  const [bills, setBills]   = useState<BillListItem[]>([]);
  const [meta, setMeta]     = useState<BillsListMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState<string | null>(null);

  // Filters
  const [search, setSearch]           = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage]               = useState(1);

  // Modal
  const [viewingNumber, setViewingNumber] = useState<string | null>(null);

  const fetchInvoices = useCallback(async () => {
    setLoading(true);
    setError(null);

    const params = new URLSearchParams();
    params.set("page", String(page));
    if (search.trim()) {
      if (/^\d+$/.test(search.trim())) {
        params.set("filter[number]", search.trim());
      } else {
        params.set("filter[names]", search.trim());
      }
    }
    if (statusFilter !== "") params.set("filter[status]", statusFilter);

    try {
      const res = await fetch(`/api/factus/invoices?${params.toString()}`);
      const json = await res.json();

      if (!res.ok) {
        setError(json.message ?? "Error al cargar las facturas");
        return;
      }

      const payload = json?.data ?? json;
      setBills(payload?.data ?? []);
      setMeta({
        current_page: payload?.current_page ?? 1,
        last_page:    payload?.last_page    ?? 1,
        per_page:     payload?.per_page     ?? 10,
        total:        payload?.total        ?? 0,
      });
    } catch {
      setError("No se pudo conectar con el servidor.");
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter]);

  useEffect(() => { fetchInvoices(); }, [fetchInvoices]);
  useEffect(() => { setPage(1); }, [search, statusFilter]);

  const skeletonRows = Array.from({ length: 8 });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Detail modal */}
      {viewingNumber && (
        <InvoiceDetailModal
          invoiceNumber={viewingNumber}
          onClose={() => setViewingNumber(null)}
        />
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Facturas electrónicas</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Gestión de facturación electrónica ante la DIAN
          </p>
        </div>
        <Link
          href="/facturas/nueva"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200"
        >
          <Plus className="w-4 h-4" />
          Nueva factura
        </Link>
      </div>

      {/* Filter bar */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex items-center gap-3 flex-wrap">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar cliente o N° factura..."
            className="pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all w-64"
          />
        </div>

        <div className="flex items-center gap-2">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setStatusFilter(f.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                statusFilter === f.value
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <button
          onClick={fetchInvoices}
          className="ml-auto p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          title="Recargar"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-2xl px-5 py-4">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {error}
          <button onClick={fetchInvoices} className="ml-auto text-xs font-semibold underline hover:no-underline">
            Reintentar
          </button>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-100">
          <FileText className="w-4 h-4 text-slate-400" />
          <h2 className="text-sm font-semibold text-slate-800">
            {loading
              ? "Cargando facturas..."
              : `${meta?.total ?? 0} factura${(meta?.total ?? 0) !== 1 ? "s" : ""} en total`}
          </h2>
          <div className="ml-auto">
            <button className="text-xs text-slate-500 hover:text-slate-700 flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors">
              <Download className="w-3.5 h-3.5" />
              Exportar
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                <th className="px-6 py-3 text-left">Factura</th>
                <th className="px-6 py-3 text-left">Cliente</th>
                <th className="px-6 py-3 text-left hidden md:table-cell">Fecha</th>
                <th className="px-6 py-3 text-right">Total</th>
                <th className="px-6 py-3 text-left">Estado</th>
                <th className="px-6 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                skeletonRows.map((_, i) => (
                  <tr key={i}>
                    {[140, 160, 80, 80, 90, 60].map((w, j) => (
                      <td key={j} className="px-6 py-4">
                        <div
                          className="h-4 bg-slate-100 rounded animate-pulse"
                          style={{ width: `${w}px` }}
                        />
                      </td>
                    ))}
                  </tr>
                ))
              ) : bills.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center">
                    <FileText className="w-8 h-8 text-slate-200 mx-auto mb-3" />
                    <p className="text-sm text-slate-400">No se encontraron facturas</p>
                    <Link href="/facturas/nueva" className="text-xs text-blue-500 hover:underline mt-1 inline-block">
                      Crear primera factura →
                    </Link>
                  </td>
                </tr>
              ) : (
                bills.map((f) => {
                  const { label, variant } = statusBadge(f.status);
                  return (
                    <tr key={f.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                            <FileText className="w-4 h-4 text-blue-500" />
                          </div>
                          <div>
                            <span className="text-sm font-semibold font-mono text-slate-800">
                              {f.prefix}{f.number}
                            </span>
                            <p className="text-xs text-slate-400">{f.reference_code}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-slate-800">{f.names}</p>
                        <p className="text-xs text-slate-400 font-mono">{f.identification}</p>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <span className="text-xs text-slate-500">
                          {formatFactusDate(f.created_at)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-sm font-bold text-slate-800">
                          {formatCOP(f.total)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={variant}>{label}</Badge>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1 min-h-[32px]">
                          <button
                            onClick={() => setViewingNumber(f.number)}
                            className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Ver factura"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <DeleteCell bill={f} onDeleted={fetchInvoices} />
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {meta && meta.last_page > 1 && (
          <div className="px-6 py-3 border-t border-slate-100 flex items-center justify-between">
            <p className="text-xs text-slate-400">
              Página {meta.current_page} de {meta.last_page} · {meta.total} registros
            </p>
            <div className="flex items-center gap-1">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                ← Anterior
              </button>
              {Array.from({ length: Math.min(meta.last_page, 5) }, (_, i) => {
                const p = i + 1;
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-8 h-8 text-xs rounded-lg transition-colors ${
                      p === meta.current_page
                        ? "bg-blue-600 text-white"
                        : "text-slate-500 hover:bg-slate-100"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
              <button
                disabled={page >= meta.last_page}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Siguiente →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
