"use client";

import { useState } from "react";
import { ArrowLeft, Tag, ChevronRight, Box, Wrench } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { FormField } from "@/components/ui/FormField";

type TipoItem = "producto" | "servicio";

export default function NuevaCategoriaPage() {
  const [tipo, setTipo] = useState<TipoItem>("servicio");
  const [aplicaINC, setAplicaINC] = useState(false);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/categorias"
          className="p-2 text-slate-500 hover:text-slate-700 hover:bg-white rounded-xl border border-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-0.5">
            <Link href="/categorias" className="hover:text-blue-500">Categorías</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Nueva categoría</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Crear categoría</h1>
        </div>
      </div>

      <form className="space-y-5">
        {/* Tipo de ítem */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <Tag className="w-4 h-4 text-blue-500" />
            <h2 className="text-sm font-semibold text-slate-800">Tipo de ítem</h2>
          </div>
          <div className="grid grid-cols-2 gap-3 max-w-xs">
            {([
              { value: "servicio", label: "Servicio", Icon: Wrench },
              { value: "producto", label: "Producto", Icon: Box },
            ] as { value: TipoItem; label: string; Icon: typeof Box }[]).map(
              ({ value, label, Icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setTipo(value)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                    tipo === value
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-slate-200 text-slate-500 hover:border-slate-300"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-semibold">{label}</span>
                </button>
              )
            )}
          </div>
        </div>

        {/* Información básica */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <Tag className="w-4 h-4 text-blue-500" />
            <h2 className="text-sm font-semibold text-slate-800">Información del ítem</h2>
            <span className="ml-auto text-xs text-slate-400">Para facturación DIAN</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField
              label="Código interno"
              hint="Código único que identifica el producto o servicio"
            >
              <Input type="text" placeholder="Ej: SOFT-001" />
            </FormField>

            <FormField
              label="Código estándar (UNSPSC / EAN)"
              hint="Código internacional de producto — requerido por DIAN"
            >
              <Input type="text" placeholder="Ej: 43232202" />
            </FormField>

            <FormField label="Nombre del ítem" required className="md:col-span-2">
              <Input type="text" placeholder="Ej: Desarrollo de software a medida" />
            </FormField>

            <FormField label="Descripción" className="md:col-span-2">
              <textarea
                rows={3}
                placeholder="Descripción detallada del producto o servicio..."
                className="w-full px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 bg-white border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
              />
            </FormField>

            <FormField
              label="Unidad de medida"
              required
              hint="Código DIAN para unidad de medida"
            >
              <Select placeholder="Seleccionar unidad">
                <option value="94">94 - Unidad</option>
                <option value="HUR">HUR - Hora</option>
                <option value="DAY">DAY - Día</option>
                <option value="MON">MON - Mes</option>
                <option value="KGM">KGM - Kilogramo</option>
                <option value="MTR">MTR - Metro</option>
                <option value="LTR">LTR - Litro</option>
                <option value="SET">SET - Conjunto</option>
                <option value="ZZ">ZZ - Servicio (mutualmente definido)</option>
              </Select>
            </FormField>

            <FormField label="Precio base (sin IVA)" hint="En pesos colombianos (COP)">
              <Input type="number" placeholder="0" prefix="$" suffix="COP" />
            </FormField>
          </div>
        </div>

        {/* Impuestos */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <Tag className="w-4 h-4 text-blue-500" />
            <h2 className="text-sm font-semibold text-slate-800">Configuración de impuestos</h2>
            <span className="ml-auto text-xs text-slate-400">DIAN</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField
              label="Tarifa de IVA"
              required
              hint="Impuesto al Valor Agregado — Ley 1943 de 2018"
            >
              <Select defaultValue="19">
                <option value="0">0% — Excluido / Exento de IVA</option>
                <option value="5">5% — Tarifa reducida</option>
                <option value="19">19% — Tarifa general</option>
              </Select>
            </FormField>

            <FormField
              label="Tarifa de retención en la fuente"
              hint="Aplica cuando el comprador es agente retenedor"
            >
              <Select placeholder="No aplica">
                <option value="0">No aplica</option>
                <option value="3.5">3.5% — Servicios generales</option>
                <option value="4">4% — Servicios de transporte</option>
                <option value="6">6% — Servicios de construcción</option>
                <option value="10">10% — Honorarios y comisiones</option>
                <option value="11">11% — Honorarios persona natural</option>
              </Select>
            </FormField>

            {/* INC toggle */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setAplicaINC(!aplicaINC)}
                  className={`relative w-10 h-5 rounded-full transition-colors ${
                    aplicaINC ? "bg-blue-500" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                      aplicaINC ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
                <div>
                  <p className="text-sm font-medium text-slate-700">
                    Aplica INC (Impuesto Nacional al Consumo)
                  </p>
                  <p className="text-xs text-slate-400">
                    Para ciertos bienes y servicios según el Estatuto Tributario
                  </p>
                </div>
              </div>

              {aplicaINC && (
                <div className="mt-3">
                  <FormField label="Tarifa INC">
                    <Select placeholder="Seleccionar tarifa">
                      <option value="4">4% — Servicio de restaurante y similares</option>
                      <option value="8">8% — Vehículos y aerodinos</option>
                      <option value="16">16% — Servicios de telefonía móvil</option>
                    </Select>
                  </FormField>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Estado */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-800">Estado de la categoría</p>
              <p className="text-xs text-slate-400 mt-0.5">Las categorías inactivas no aparecen en el formulario de factura</p>
            </div>
            <Select defaultValue="activo" className="w-36">
              <option value="activo">Activo</option>
              <option value="inactivo">Inactivo</option>
            </Select>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pb-4">
          <Button variant="secondary" type="button">
            <Link href="/categorias">Cancelar</Link>
          </Button>
          <Button type="submit">
            Guardar categoría
          </Button>
        </div>
      </form>
    </div>
  );
}
