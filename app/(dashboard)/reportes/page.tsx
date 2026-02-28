import { BarChart3, TrendingUp, FileText, DollarSign, Download } from "lucide-react";

export default function ReportesPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Reportes</h1>
          <p className="text-sm text-slate-500 mt-0.5">Análisis de tu facturación electrónica</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
          <Download className="w-4 h-4" />
          Exportar reporte
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Facturado total", value: "$124.6M", sub: "Año 2026", icon: DollarSign, color: "bg-blue-50 text-blue-600" },
          { label: "Facturas emitidas", value: "842", sub: "Año 2026", icon: FileText, color: "bg-emerald-50 text-emerald-600" },
          { label: "Crecimiento mensual", value: "+12%", sub: "vs mes anterior", icon: TrendingUp, color: "bg-violet-50 text-violet-600" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${s.color}`}>
              <s.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-slate-400">{s.label}</p>
              <p className="text-2xl font-bold text-slate-800">{s.value}</p>
              <p className="text-xs text-slate-400">{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 className="w-4 h-4 text-blue-500" />
          <h2 className="text-sm font-semibold text-slate-800">Facturación mensual 2026</h2>
        </div>
        {/* Placeholder chart */}
        <div className="flex items-end gap-3 h-40">
          {[
            { mes: "Ene", pct: 65 },
            { mes: "Feb", pct: 82 },
            { mes: "Mar", pct: 0 },
          ].map(({ mes, pct }) => (
            <div key={mes} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full rounded-t-lg bg-blue-100 relative" style={{ height: `${Math.max(pct, 4)}%` }}>
                {pct > 0 && (
                  <div
                    className="absolute bottom-0 left-0 right-0 bg-blue-500 rounded-t-lg"
                    style={{ height: "100%" }}
                  />
                )}
              </div>
              <span className="text-xs text-slate-400">{mes}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-400 text-center mt-2">Los meses restantes se irán completando</p>
      </div>
    </div>
  );
}
