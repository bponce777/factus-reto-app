import { Plus, Search, Users, Phone, Mail, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

const clientes = [
  { id: 1, nombre: "Tech Solutions S.A.S", nit: "900.123.456-7", tipo: "Jurídica", regimen: "Responsable IVA", ciudad: "Bogotá", telefono: "601 234 5678", email: "contacto@tech.co", activo: true },
  { id: 2, nombre: "Juan Carlos Pérez", nit: "79.456.789", tipo: "Natural", regimen: "No responsable IVA", ciudad: "Medellín", telefono: "300 456 7890", email: "jperez@email.com", activo: true },
  { id: 3, nombre: "Comercializadora ABC Ltda", nit: "800.654.321-2", tipo: "Jurídica", regimen: "Responsable IVA", ciudad: "Cali", telefono: "602 876 5432", email: "info@abc.co", activo: true },
  { id: 4, nombre: "María López García", nit: "52.987.123", tipo: "Natural", regimen: "No responsable IVA", ciudad: "Barranquilla", telefono: "310 321 6547", email: "mlopez@gmail.com", activo: false },
];

export default function ClientesPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Clientes</h1>
          <p className="text-sm text-slate-500 mt-0.5">Gestiona tus clientes para facturación electrónica</p>
        </div>
        <Link
          href="/clientes/nuevo"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200"
        >
          <Plus className="w-4 h-4" />
          Nuevo cliente
        </Link>
      </div>

      {/* Search bar */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por nombre o NIT..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center gap-2 px-6 py-4 border-b border-slate-100">
          <Users className="w-4 h-4 text-slate-400" />
          <h2 className="text-sm font-semibold text-slate-800">{clientes.length} clientes registrados</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                <th className="px-6 py-3 text-left">Cliente</th>
                <th className="px-6 py-3 text-left">Identificación</th>
                <th className="px-6 py-3 text-left hidden md:table-cell">Régimen</th>
                <th className="px-6 py-3 text-left hidden lg:table-cell">Contacto</th>
                <th className="px-6 py-3 text-left">Estado</th>
                <th className="px-6 py-3 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {clientes.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center text-sm font-bold text-blue-600 flex-shrink-0">
                        {c.nombre.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{c.nombre}</p>
                        <p className="text-xs text-slate-400">{c.tipo} · {c.ciudad}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-mono text-slate-700">{c.nit}</p>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <p className="text-xs text-slate-600">{c.regimen}</p>
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Phone className="w-3 h-3" /> {c.telefono}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Mail className="w-3 h-3" /> {c.email}
                      </div>
                    </div>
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
