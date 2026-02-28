import { Plus, Tag, Search, Box, Wrench, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

const categorias = [
  { id: 1, codigo: "SOFT-001", nombre: "Desarrollo de software", tipo: "Servicio", iva: "19%", unidad: "Hora", precio: "$150.000", activo: true },
  { id: 2, codigo: "CONS-001", nombre: "Consultoría tecnológica", tipo: "Servicio", iva: "19%", unidad: "Hora", precio: "$200.000", activo: true },
  { id: 3, codigo: "LIC-001", nombre: "Licencias de software", tipo: "Producto", iva: "19%", unidad: "Unidad", precio: "$1.500.000", activo: true },
  { id: 4, codigo: "CAP-001", nombre: "Capacitación empresarial", tipo: "Servicio", iva: "0%", unidad: "Hora", precio: "$250.000", activo: false },
  { id: 5, codigo: "HW-001", nombre: "Equipos de cómputo", tipo: "Producto", iva: "19%", unidad: "Unidad", precio: "$2.800.000", activo: true },
];

export default function CategoriasPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Categorías de productos y servicios</h1>
          <p className="text-sm text-slate-500 mt-0.5">Gestiona los ítems que incluyes en tus facturas</p>
        </div>
        <Link
          href="/categorias/nueva"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200"
        >
          <Plus className="w-4 h-4" />
          Nueva categoría
        </Link>
      </div>

      {/* Stats mini */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total categorías", value: "5", color: "text-blue-600 bg-blue-50" },
          { label: "Productos", value: "2", color: "text-violet-600 bg-violet-50" },
          { label: "Servicios", value: "3", color: "text-emerald-600 bg-emerald-50" },
          { label: "Inactivas", value: "1", color: "text-amber-600 bg-amber-50" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <p className="text-xs text-slate-500">{s.label}</p>
            <p className={`text-2xl font-bold mt-1 ${s.color.split(" ")[0]}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filter + Search */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex items-center gap-4 flex-wrap">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar categoría..."
            className="pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all w-56"
          />
        </div>
        <div className="flex items-center gap-2">
          {["Todos", "Producto", "Servicio"].map((f) => (
            <button
              key={f}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                f === "Todos"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-100">
          <Tag className="w-4 h-4 text-slate-400" />
          <h2 className="text-sm font-semibold text-slate-800">{categorias.length} categorías</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                <th className="px-6 py-3 text-left">Código</th>
                <th className="px-6 py-3 text-left">Nombre</th>
                <th className="px-6 py-3 text-left">Tipo</th>
                <th className="px-6 py-3 text-left">IVA</th>
                <th className="px-6 py-3 text-left hidden md:table-cell">Unidad</th>
                <th className="px-6 py-3 text-left hidden lg:table-cell">Precio base</th>
                <th className="px-6 py-3 text-left">Estado</th>
                <th className="px-6 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {categorias.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-1 rounded">
                      {c.codigo}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        c.tipo === "Servicio" ? "bg-blue-50 text-blue-500" : "bg-violet-50 text-violet-500"
                      }`}>
                        {c.tipo === "Servicio" ? <Wrench className="w-3.5 h-3.5" /> : <Box className="w-3.5 h-3.5" />}
                      </div>
                      <span className="text-sm font-medium text-slate-800">{c.nombre}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={c.tipo === "Servicio" ? "info" : "default"}>{c.tipo}</Badge>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-slate-700">{c.iva}</span>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <span className="text-xs text-slate-500">{c.unidad}</span>
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell">
                    <span className="text-sm font-medium text-slate-700">{c.precio}</span>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={c.activo ? "success" : "default"}>
                      {c.activo ? "Activo" : "Inactivo"}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
