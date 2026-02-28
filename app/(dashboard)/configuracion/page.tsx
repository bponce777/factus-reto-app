import { Building, FileText, Shield } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { FormField } from "@/components/ui/FormField";
import { Button } from "@/components/ui/Button";

export default function ConfiguracionPage() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Configuración</h1>
        <p className="text-sm text-slate-500 mt-0.5">Datos de tu empresa para la facturación electrónica</p>
      </div>

      {/* Datos empresa */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-5">
          <Building className="w-4 h-4 text-blue-500" />
          <h2 className="text-sm font-semibold text-slate-800">Datos de la empresa emisora</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField label="Razón social" required>
            <Input type="text" defaultValue="Mi Empresa S.A.S" />
          </FormField>
          <FormField label="NIT" required>
            <Input type="text" defaultValue="900.123.456" suffix="7" />
          </FormField>
          <FormField label="Régimen tributario" required>
            <Select defaultValue="48">
              <option value="48">Responsable del IVA</option>
              <option value="49">No responsable del IVA</option>
            </Select>
          </FormField>
          <FormField label="Actividad económica (CIIU)">
            <Input type="text" placeholder="6201" />
          </FormField>
          <FormField label="Correo electrónico" required>
            <Input type="email" defaultValue="facturacion@empresa.co" />
          </FormField>
          <FormField label="Teléfono">
            <Input type="tel" prefix="+57" defaultValue="601 234 5678" />
          </FormField>
          <FormField label="Dirección" className="md:col-span-2">
            <Input type="text" defaultValue="Cra 7 # 32-16 Piso 3, Bogotá D.C." />
          </FormField>
        </div>
      </div>

      {/* Resolución DIAN */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-5">
          <FileText className="w-4 h-4 text-blue-500" />
          <h2 className="text-sm font-semibold text-slate-800">Resolución de facturación DIAN</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField label="Número de resolución" required>
            <Input type="text" placeholder="18764000001234" />
          </FormField>
          <FormField label="Prefijo autorizado">
            <Input type="text" defaultValue="FE" />
          </FormField>
          <FormField label="Rango inicial">
            <Input type="number" placeholder="1" />
          </FormField>
          <FormField label="Rango final">
            <Input type="number" placeholder="100000" />
          </FormField>
          <FormField label="Fecha de vigencia inicial">
            <Input type="date" />
          </FormField>
          <FormField label="Fecha de vigencia final">
            <Input type="date" />
          </FormField>
        </div>
      </div>

      {/* Ambiente DIAN */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-5">
          <Shield className="w-4 h-4 text-blue-500" />
          <h2 className="text-sm font-semibold text-slate-800">Ambiente de facturación</h2>
        </div>
        <FormField label="Ambiente DIAN" hint="Pruebas para desarrollo, producción para facturas reales">
          <Select defaultValue="pruebas">
            <option value="pruebas">Habilitación / Pruebas</option>
            <option value="produccion">Producción</option>
          </Select>
        </FormField>
      </div>

      <div className="flex justify-end pb-4">
        <Button>Guardar configuración</Button>
      </div>
    </div>
  );
}
