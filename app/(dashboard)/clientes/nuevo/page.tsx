"use client";

import { useState } from "react";
import { ArrowLeft, User, Building, MapPin, Phone, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { FormField } from "@/components/ui/FormField";

type TipoPersona = "natural" | "juridica";

export default function NuevoClientePage() {
  const [tipoPersona, setTipoPersona] = useState<TipoPersona>("juridica");
  const [tipoDoc, setTipoDoc] = useState("6"); // 6 = NIT en tabla Factus

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/clientes"
          className="p-2 text-slate-500 hover:text-slate-700 hover:bg-white rounded-xl border border-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-0.5">
            <Link href="/clientes" className="hover:text-blue-500">Clientes</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Nuevo cliente</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Crear nuevo cliente</h1>
        </div>
      </div>

      <form className="space-y-5">
        {/* Tipo de persona */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <User className="w-4 h-4 text-blue-500" />
            <h2 className="text-sm font-semibold text-slate-800">Tipo de cliente</h2>
          </div>
          <div className="grid grid-cols-2 gap-3 max-w-sm">
            {(["juridica", "natural"] as TipoPersona[]).map((tipo) => (
              <button
                key={tipo}
                type="button"
                onClick={() => setTipoPersona(tipo)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                  tipoPersona === tipo
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-slate-200 text-slate-500 hover:border-slate-300"
                }`}
              >
                <Building className="w-5 h-5" />
                <span className="text-xs font-semibold capitalize">
                  {tipo === "juridica" ? "Persona Jurídica" : "Persona Natural"}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Identificación */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <Building className="w-4 h-4 text-blue-500" />
            <h2 className="text-sm font-semibold text-slate-800">Datos de identificación</h2>
            <span className="ml-auto text-xs text-slate-400">Según DIAN</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField label="Tipo de documento" required hint="ID según tabla de referencia Factus">
              <Select value={tipoDoc} onChange={(e) => setTipoDoc(e.target.value)}>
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

            <div className="grid grid-cols-3 gap-3">
              <FormField label="Número de documento" required className="col-span-2">
                <Input
                  type="text"
                  placeholder="900.123.456"
                  maxLength={15}
                />
              </FormField>
              {tipoDoc === "6" && (
                <FormField label="Dígito verif." hint="DV">
                  <Input type="text" placeholder="7" maxLength={1} />
                </FormField>
              )}
            </div>

            {tipoPersona === "juridica" ? (
              <FormField label="Razón social" required className="md:col-span-2">
                <Input type="text" placeholder="Mi Empresa S.A.S" />
              </FormField>
            ) : (
              <>
                <FormField label="Primer nombre" required>
                  <Input type="text" placeholder="Juan" />
                </FormField>
                <FormField label="Segundo nombre">
                  <Input type="text" placeholder="Carlos" />
                </FormField>
                <FormField label="Primer apellido" required>
                  <Input type="text" placeholder="Pérez" />
                </FormField>
                <FormField label="Segundo apellido">
                  <Input type="text" placeholder="García" />
                </FormField>
              </>
            )}

            <FormField
              label="Régimen tributario"
              required
              hint="Según registro ante la DIAN"
            >
              <Select placeholder="Seleccionar régimen">
                <option value="48">Responsable del IVA</option>
                <option value="49">No responsable del IVA (Antes simplificado)</option>
                <option value="simple">Régimen SIMPLE de tributación</option>
                <option value="gran_contribuyente">Gran contribuyente</option>
              </Select>
            </FormField>

            <FormField
              label="Responsabilidades tributarias"
              hint="Puede seleccionar varias (DIAN RUT)"
            >
              <Select placeholder="Seleccionar responsabilidades">
                <option value="O-13">O-13 Gran contribuyente</option>
                <option value="O-15">O-15 Autorretenedor</option>
                <option value="O-23">O-23 Agente de retención IVA</option>
                <option value="O-47">O-47 Régimen simple</option>
                <option value="R-99-PN">R-99-PN No aplica - otros</option>
              </Select>
            </FormField>

            <FormField
              label="Actividad económica (CIIU)"
              hint="Código CIIU registrado en la DIAN"
            >
              <Input type="text" placeholder="Ej: 6201 - Actividades de desarrollo" />
            </FormField>

            <FormField label="Nombre comercial">
              <Input type="text" placeholder="Nombre por el que se conoce el negocio" />
            </FormField>
          </div>
        </div>

        {/* Dirección */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <MapPin className="w-4 h-4 text-blue-500" />
            <h2 className="text-sm font-semibold text-slate-800">Dirección de residencia / sede principal</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField label="País" required>
              <Select defaultValue="CO">
                <option value="CO">Colombia</option>
                <option value="US">Estados Unidos</option>
                <option value="MX">México</option>
                <option value="VE">Venezuela</option>
                <option value="EC">Ecuador</option>
              </Select>
            </FormField>

            <FormField label="Departamento" required>
              <Select placeholder="Seleccionar departamento">
                <option value="11">Bogotá D.C.</option>
                <option value="05">Antioquia</option>
                <option value="76">Valle del Cauca</option>
                <option value="08">Atlántico</option>
                <option value="17">Caldas</option>
                <option value="63">Quindío</option>
                <option value="66">Risaralda</option>
                <option value="68">Santander</option>
              </Select>
            </FormField>

            <FormField label="Municipio" required>
              <Select placeholder="Seleccionar municipio">
                <option value="11001">Bogotá</option>
                <option value="05001">Medellín</option>
                <option value="76001">Cali</option>
                <option value="08001">Barranquilla</option>
                <option value="68001">Bucaramanga</option>
              </Select>
            </FormField>

            <FormField label="Dirección" required hint="Ej: Cra 7 # 32-16 Piso 3">
              <Input type="text" placeholder="Cra 7 # 32-16 Piso 3" />
            </FormField>

            <FormField label="Código postal">
              <Input type="text" placeholder="110010" maxLength={6} />
            </FormField>
          </div>
        </div>

        {/* Contacto */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <Phone className="w-4 h-4 text-blue-500" />
            <h2 className="text-sm font-semibold text-slate-800">Información de contacto</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <FormField
              label="Correo electrónico"
              required
              hint="Se usará para enviar facturas electrónicas"
            >
              <Input type="email" placeholder="contacto@empresa.co" />
            </FormField>

            <FormField label="Teléfono / Celular">
              <Input type="tel" placeholder="601 234 5678" prefix="+57" />
            </FormField>

            <FormField label="Sitio web">
              <Input type="url" placeholder="www.empresa.co" prefix="https://" />
            </FormField>

            <FormField label="Persona de contacto">
              <Input type="text" placeholder="Nombre del contacto principal" />
            </FormField>

            <FormField label="Notas" className="md:col-span-2">
              <textarea
                rows={3}
                placeholder="Información adicional del cliente..."
                className="w-full px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 bg-white border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
              />
            </FormField>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pb-4">
          <Button variant="secondary" type="button">
            <Link href="/clientes">Cancelar</Link>
          </Button>
          <Button type="submit">
            Guardar cliente
          </Button>
        </div>
      </form>
    </div>
  );
}
