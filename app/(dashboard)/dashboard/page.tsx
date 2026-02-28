import { FileText, Users, TrendingUp, AlertCircle, ArrowUpRight, ArrowDownRight, Clock } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

const stats = [
  {
    label: "Facturas del mes",
    value: "142",
    change: "+12%",
    up: true,
    icon: FileText,
    color: "bg-blue-50 text-blue-600",
  },
  {
    label: "Clientes activos",
    value: "38",
    change: "+3 nuevos",
    up: true,
    icon: Users,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Total facturado",
    value: "$24.6M",
    change: "+8.2%",
    up: true,
    icon: TrendingUp,
    color: "bg-violet-50 text-violet-600",
  },
  {
    label: "Facturas pendientes",
    value: "7",
    change: "-2 esta semana",
    up: false,
    icon: AlertCircle,
    color: "bg-amber-50 text-amber-600",
  },
];

const recentInvoices = [
  { id: "FE-001245", cliente: "Tech Solutions S.A.S", fecha: "27/02/2026", total: "$3.450.000", estado: "success" as const, estadoLabel: "Aprobada" },
  { id: "FE-001244", cliente: "Comercializadora ABC Ltda", fecha: "26/02/2026", total: "$1.200.000", estado: "warning" as const, estadoLabel: "Pendiente" },
  { id: "FE-001243", cliente: "Inversiones XYZ S.A.", fecha: "26/02/2026", total: "$8.750.000", estado: "success" as const, estadoLabel: "Aprobada" },
  { id: "FE-001242", cliente: "Distribuciones Norte", fecha: "25/02/2026", total: "$560.000", estado: "danger" as const, estadoLabel: "Rechazada" },
  { id: "FE-001241", cliente: "Grupo Empresarial Sur", fecha: "25/02/2026", total: "$2.100.000", estado: "info" as const, estadoLabel: "En proceso" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-0.5">Bienvenido, aquí está el resumen de tu facturación</p>
        </div>
        <Link
          href="/facturas/nueva"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200"
        >
          <FileText className="w-4 h-4" />
          Nueva Factura
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-800 mt-1.5">{stat.value}</p>
                <div className="flex items-center gap-1 mt-1.5">
                  {stat.up ? (
                    <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5 text-red-400" />
                  )}
                  <span className={`text-xs font-medium ${stat.up ? "text-emerald-600" : "text-red-500"}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent invoices */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-400" />
            <h2 className="text-sm font-semibold text-slate-800">Facturas recientes</h2>
          </div>
          <Link href="/facturas" className="text-xs text-blue-600 hover:underline font-medium">
            Ver todas →
          </Link>
        </div>
        <div className="divide-y divide-slate-50">
          {recentInvoices.map((inv) => (
            <div key={inv.id} className="flex items-center justify-between px-6 py-3.5 hover:bg-slate-50/70 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">
                  <FileText className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{inv.id}</p>
                  <p className="text-xs text-slate-500">{inv.cliente}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-xs text-slate-400 hidden md:block">{inv.fecha}</span>
                <span className="text-sm font-semibold text-slate-700">{inv.total}</span>
                <Badge variant={inv.estado}>{inv.estadoLabel}</Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
