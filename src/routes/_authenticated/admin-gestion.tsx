import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Baby,
  Calendar,
  MapPin,
  Users,
  FolderKanban,
  Receipt,
  Truck,
  FileText,
  ArrowLeft,
  ImagePlus,
  CheckCircle2,
} from "lucide-react";
import { BrandMark } from "@/components/meg/BrandMark";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/admin-gestion")({
  component: AdminGestionPage,
});

type SeccionAdmin =
  | "ninos"
  | "eventos"
  | "encuentros"
  | "personas"
  | "proyectos"
  | "facturacion"
  | "proveedores"
  | "informes";

function AdminGestionPage() {
  const [seccion, setSeccion] = useState<SeccionAdmin>("ninos");
  const [guardado, setGuardado] = useState(false);

  const notificarGuardado = (e: React.FormEvent) => {
    e.preventDefault();
    setGuardado(true);
    setTimeout(() => setGuardado(false), 3000);
  };
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 bg-[#0B2249] text-white shadow-md">
        <div className="max-w-lg mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold">
            <BrandMark />
          </Link>
          <div className="flex items-center gap-3 text-xs">
            <Link to="/reportes-consejero" className="text-amber-300 hover:underline">
              Reportes
            </Link>
            <Link to="/" className="text-slate-200 flex items-center gap-1 hover:underline">
              <ArrowLeft className="size-3.5" /> Inicio
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-lg mx-auto w-full px-4 py-6 space-y-6">
        <div>
          <span className="text-[11px] font-bold uppercase text-amber-600">
            Panel de Administración Global
          </span>
          <h1 className="text-xl font-bold text-[#0B2249]">
            Gestión Integral MEG
          </h1>
        </div>

        {/* MENÚ DE 8 MÓDULOS EN CUADRITOS */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { id: "ninos", label: "Niños", icon: Baby },
            { id: "eventos", label: "Eventos", icon: Calendar },
            { id: "encuentros", label: "Encuentros", icon: MapPin },
            { id: "personas", label: "Miembros", icon: Users },
            { id: "proyectos", label: "Proyectos", icon: FolderKanban },
            { id: "facturacion", label: "Facturas", icon: Receipt },
            { id: "proveedores", label: "Proveedor", icon: Truck },
            { id: "informes", label: "Informes", icon: FileText },
          ].map((item) => {
            const Icono = item.icon;
            const activo = seccion === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSeccion(item.id as SeccionAdmin)}
                className={`aspect-square p-1.5 rounded-xl border flex flex-col items-center justify-between text-center transition ${
                  activo
                    ? "bg-[#0B2249] text-white border-[#0B2249] shadow"
                    : "bg-white text-[#0B2249] border-slate-200 hover:border-amber-500"
                }`}
              >
                <div className="flex-1 flex items-center justify-center">
                  <Icono className={`size-6 ${activo ? "text-amber-400" : "text-[#0B2249]"}`} />
                </div>
                <span className="w-full py-0.5 rounded bg-amber-500 text-slate-950 font-bold text-[9px] uppercase truncate">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {guardado && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 font-medium">
            <CheckCircle2 className="size-4 shrink-0" />
            <span>Registro guardado correctamente en administración.</span>
          </div>
        )}

        {/* 1. MÓDULO NIÑOS */}
        {seccion === "ninos" && (
          <form onSubmit={notificarGuardado} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h2 className="font-bold text-sm text-[#0B2249]">Seguimiento de Niños y Asistencia de Padres</h2>
            <input required type="text" placeholder="Nombre completo del niño/a" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <div className="grid grid-cols-2 gap-2">
              <input required type="number" min={0} max={17} placeholder="Edad" className="w-full px-3 py-2 rounded-lg border text-xs" />
              <input required type="text" placeholder="Punto de encuentro" className="w-full px-3 py-2 rounded-lg border text-xs" />
            </div>
            <input required type="text" placeholder="Nombre de los padres / acudientes" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <select className="w-full px-3 py-2 rounded-lg border text-xs bg-white">
              <option value="si">¿Sus padres asisten a los eventos? — SÍ</option>
              <option value="no">¿Sus padres asisten a los eventos? — NO</option>
              <option value="aveces">¿Sus padres asisten a los eventos? — OCASIONALMENTE</option>
            </select>
            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
              Registrar Niño/a
            </Button>
          </form>
        )}

        {/* 2. MÓDULO EVENTOS (FOTO, LUGAR, HORA, DÍA, PRECIO) */}
        {seccion === "eventos" && (
          <form onSubmit={notificarGuardado} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h2 className="font-bold text-sm text-[#0B2249]">Crear Nuevo Evento</h2>
            <label className="h-28 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center text-xs text-slate-500 cursor-pointer hover:border-amber-500">
              <ImagePlus className="size-6 text-[#0B2249] mb-1" />
              <span>Subir foto del evento</span>
              <input type="file" accept="image/*" className="hidden" />
            </label>
            <input required type="text" placeholder="Nombre del evento" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <input required type="text" placeholder="Lugar / Dirección" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <div className="grid grid-cols-2 gap-2">
              <input required type="date" className="w-full px-3 py-2 rounded-lg border text-xs" />
              <input required type="time" className="w-full px-3 py-2 rounded-lg border text-xs" />
            </div>
            <input required type="text" placeholder="Precio (ej: Gratuito o $30.000 COP)" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
              Publicar Evento
            </Button>
          </form>
        )}

        {/* 3. MÓDULO PUNTOS DE ENCUENTRO */}
        {seccion === "encuentros" && (
          <form onSubmit={notificarGuardado} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h2 className="font-bold text-sm text-[#0B2249]">Registrar Punto de Encuentro</h2>
            <div className="grid grid-cols-2 gap-2">
              <input required type="text" placeholder="Número (ej: #02)" className="w-full px-3 py-2 rounded-lg border text-xs" />
              <input required type="text" placeholder="Día y Hora (ej: Jueves 7 PM)" className="w-full px-3 py-2 rounded-lg border text-xs" />
            </div>
            <input required type="text" placeholder="Dirección exacta" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <input required type="text" placeholder="Nombre del Líder" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <input required type="text" placeholder="Nombre de la Anfitriona" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <input required type="text" placeholder="Nombre del Maestr@ de Niños" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
              Guardar Punto de Encuentro
            </Button>
          </form>
        )}

        {/* 4. MÓDULO MIEMBROS Y CONSEJEROS */}
        {seccion === "personas" && (
          <form onSubmit={notificarGuardado} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h2 className="font-bold text-sm text-[#0B2249]">Ficha de Miembros y Consejeros</h2>
            <label className="h-20 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center gap-2 text-xs text-slate-500 cursor-pointer">
              <ImagePlus className="size-5 text-[#0B2249]" />
              <span>Subir foto de perfil</span>
              <input type="file" accept="image/*" className="hidden" />
            </label>
            <select className="w-full px-3 py-2 rounded-lg border text-xs bg-white">
              <option value="miembro">Rol: Miembro</option>
              <option value="consejero">Rol: Consejero Espiritual</option>
            </select>
            <input required type="text" placeholder="Nombre completo" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <div className="grid grid-cols-2 gap-2">
              <input required type="tel" placeholder="Celular / WhatsApp" className="w-full px-3 py-2 rounded-lg border text-xs" />
              <input required type="date" title="Fecha de nacimiento" className="w-full px-3 py-2 rounded-lg border text-xs" />
            </div>
            <input required type="text" placeholder="Nivel de estudio espiritual (ej: ECE Líderes / ITEM)" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <textarea rows={2} placeholder="Seguimiento de ofrendas, diezmos y observaciones pastorales..." className="w-full px-3 py-2 rounded-lg border text-xs" />
            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
              Guardar Ficha
            </Button>
          </form>
        )}
        {/* 5. PROYECTOS (EXCLUSIVO ADMINISTRADOR) */}
        {seccion === "proyectos" && (
          <form onSubmit={notificarGuardado} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h2 className="font-bold text-sm text-[#0B2249]">Proyectos en Organización (Admin)</h2>
            <input required type="text" placeholder="Nombre del proyecto ministerial" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <input required type="text" placeholder="Presupuesto estimado ($ COP)" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <textarea required rows={3} placeholder="Descripción, metas, responsables y cronograma..." className="w-full px-3 py-2 rounded-lg border text-xs" />
            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
              Guardar Proyecto
            </Button>
          </form>
        )}

        {/* 6. FACTURACIÓN */}
        {seccion === "facturacion" && (
          <form onSubmit={notificarGuardado} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h2 className="font-bold text-sm text-[#0B2249]">Control de Facturación e Ingresos</h2>
            <input required type="text" placeholder="Concepto (ej: Matrícula Escuela Vida Cristiana)" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <div className="grid grid-cols-2 gap-2">
              <input required type="number" placeholder="Valor ($ COP)" className="w-full px-3 py-2 rounded-lg border text-xs" />
              <input required type="date" className="w-full px-3 py-2 rounded-lg border text-xs" />
            </div>
            <input required type="text" placeholder="Nombre del pagador / estudiante" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
              Registrar Factura
            </Button>
          </form>
        )}

        {/* 7. PROVEEDORES */}
        {seccion === "proveedores" && (
          <form onSubmit={notificarGuardado} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h2 className="font-bold text-sm text-[#0B2249]">Directorio de Proveedores</h2>
            <input required type="text" placeholder="Empresa o nombre del proveedor" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <input required type="text" placeholder="Servicio o producto que suministra" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <input required type="tel" placeholder="Teléfono / Contacto directo" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
              Guardar Proveedor
            </Button>
          </form>
        )}

        {/* 8. INFORMES O NOTAS */}
        {seccion === "informes" && (
          <form onSubmit={notificarGuardado} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h2 className="font-bold text-sm text-[#0B2249]">Informes y Notas Administrativas</h2>
            <input required type="text" placeholder="Título del informe o nota" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <textarea required rows={4} placeholder="Escribe las notas ejecutivas, balances o decisiones..." className="w-full px-3 py-2 rounded-lg border text-xs" />
            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
              Guardar Nota / Informe
            </Button>
          </form>
        )}
      </main>
    </div>
  );
}
