"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Tag,
  FileText,
  BarChart3,
  Settings,
  ChevronDown,
  Building2,
  LogOut,
} from "lucide-react";
import { useState } from "react";

const navGroups = [
  {
    label: "GESTIÓN",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/clientes", label: "Clientes", icon: Users },
      { href: "/categorias", label: "Categorías", icon: Tag },
      { href: "/facturas", label: "Facturas", icon: FileText },
    ],
  },
  {
    label: "ANÁLISIS",
    items: [
      { href: "/reportes", label: "Reportes", icon: BarChart3 },
      { href: "/configuracion", label: "Configuración", icon: Settings },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  async function handleLogout() {
    await fetch("/api/factus/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    router.push("/login");
    router.refresh();
  }

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <aside
      className={`flex flex-col h-screen bg-slate-900 text-white transition-all duration-300 ${
        collapsed ? "w-16" : "w-64"
      } fixed left-0 top-0 z-40 shadow-2xl`}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-slate-700/60">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <span className="font-bold text-white text-base tracking-tight">
                Factus
              </span>
              <p className="text-xs text-slate-400 font-medium">DIAN e-Billing</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-9 h-9 bg-blue-500 rounded-xl flex items-center justify-center mx-auto">
            <Building2 className="w-5 h-5 text-white" />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`text-slate-400 hover:text-white transition-colors p-1 rounded ${
            collapsed ? "hidden" : "block"
          }`}
        >
          <ChevronDown className="w-4 h-4 -rotate-90" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        {navGroups.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2 px-2">
                {group.label}
              </p>
            )}
            <ul className="space-y-1">
              {group.items.map(({ href, label, icon: Icon }) => {
                const active = isActive(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      title={collapsed ? label : undefined}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group relative ${
                        active
                          ? "bg-blue-600 text-white shadow-md shadow-blue-900/40"
                          : "text-slate-400 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 flex-shrink-0 ${
                          active ? "text-white" : "text-slate-500 group-hover:text-white"
                        }`}
                      />
                      {!collapsed && <span>{label}</span>}
                      {active && !collapsed && (
                        <span className="ml-auto w-1.5 h-1.5 bg-blue-300 rounded-full" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* User profile + logout at bottom */}
      <div className="border-t border-slate-700/60 p-3">
        {!collapsed ? (
          <div className="space-y-1">
            <div className="flex items-center gap-3 px-2 py-2 rounded-xl">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                AC
              </div>
              <div className="flex-1 min-w-0 leading-tight">
                <p className="text-sm font-medium text-white truncate">Mi Empresa S.A.S</p>
                <p className="text-xs text-slate-400 truncate">NIT 900.123.456-7</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors group"
            >
              <LogOut className="w-4 h-4 flex-shrink-0" />
              <span>Cerrar sesión</span>
            </button>
          </div>
        ) : (
          <button
            onClick={handleLogout}
            title="Cerrar sesión"
            className="flex justify-center w-full p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
    </aside>
  );
}
