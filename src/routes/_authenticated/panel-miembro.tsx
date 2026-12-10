import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  GraduationCap,
  UserCog,
  HeartHandshake,
  HandCoins,
  ArrowLeft,
  PlayCircle,
  CheckCircle2,
  ImagePlus,
} from "lucide-react";
import { BrandMark } from "@/components/meg/BrandMark";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/panel-miembro")({
  component: PanelMiembroPage,
});

function PanelMiembroPage() {
  const [tab, setTab] = useState<"cursos" | "perfil" | "solicitudes" | "donaciones">("cursos");
  const [guardado, setGuardado] = useState(false);

  const confirmar = (e: React.FormEvent) => {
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
          <Link to="/" className="text-xs text-amber-300 flex items-center gap-1 hover:underline">
            <ArrowLeft className="size-4" /> Volver al catálogo
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-lg mx-auto w-full px-4 py-6 space-y-6">
        <div>
          <span className="text-[11px] font-bold uppercase text-amber-600">
            Portal del Estudiante y Miembro
          </span>
          <h1 className="text-xl font-bold text-[#0B2249]">
            Bienvenido a tu Panel Personal
          </h1>
        </div>

        {/* MENÚ DEL MIEMBRO EN 4 CUADRITOS */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { id: "cursos", label: "Mis Clases", icon: GraduationCap },
            { id: "perfil", label: "Mi Perfil", icon: UserCog },
            { id: "solicitudes", label: "Consejería", icon: HeartHandshake },
            { id: "donaciones", label: "Ofrendas", icon: HandCoins },
          ].map((item) => {
            const Icono = item.icon;
            const activo = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as typeof tab)}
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
            <span>¡Listo! Tus datos han sido registrados correctamente.</span>
          </div>
        )}
        {/* 1. MIS CURSOS Y CLASES */}
        {tab === "cursos" && (
          <div className="space-y-3">
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                  EN CURSO · ECE
                </span>
                <span className="text-xs font-bold text-emerald-700">3 meses</span>
              </div>
              <h2 className="font-bold text-sm text-[#0B2249]">1. Escuela de Vida Cristiana</h2>
              <p className="text-xs text-slate-600">
                Accede a tus clases en video y material de estudio semanal.
              </p>
              <Button size="sm" className="w-full bg-[#0B2249] hover:bg-[#14356e] text-white text-xs gap-1.5">
                <PlayCircle className="size-4" /> Ver Clases / Videos
              </Button>
            </div>

            <Link to="/" className="block">
              <Button variant="outline" className="w-full border-amber-500 text-[#0B2249] font-bold text-xs">
                + Inscribirme a otro programa (ITEM o Diplomados)
              </Button>
            </Link>
          </div>
        )}

        {/* 2. EDITAR MI PERFIL (RF03) */}
        {tab === "perfil" && (
          <form onSubmit={confirmar} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h2 className="font-bold text-sm text-[#0B2249]">Editar Mi Perfil</h2>
            <label className="h-20 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center gap-2 text-xs text-slate-500 cursor-pointer">
              <ImagePlus className="size-5 text-[#0B2249]" />
              <span>Cambiar mi foto de perfil</span>
              <input type="file" accept="image/*" className="hidden" />
            </label>
            <input required type="text" placeholder="Nombres y Apellidos" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <div className="grid grid-cols-2 gap-2">
              <input required type="tel" placeholder="Celular / WhatsApp" className="w-full px-3 py-2 rounded-lg border text-xs" />
              <input required type="date" title="Fecha de nacimiento" className="w-full px-3 py-2 rounded-lg border text-xs" />
            </div>
            <input type="text" placeholder="Dirección de residencia" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <div className="grid grid-cols-2 gap-2">
              <input type="text" placeholder="Estado civil" className="w-full px-3 py-2 rounded-lg border text-xs" />
              <input type="text" placeholder="Profesión u oficio" className="w-full px-3 py-2 rounded-lg border text-xs" />
            </div>
            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
              Guardar Cambios de Perfil
            </Button>
          </form>
        )}

        {/* 3. CONSEJERÍA, PETICIONES Y PQRS */}
        {tab === "solicitudes" && (
          <form onSubmit={confirmar} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h2 className="font-bold text-sm text-[#0B2249]">Solicitar Consejería, Oración o PQRS</h2>
            <select className="w-full px-3 py-2 rounded-lg border text-xs bg-white">
              <option value="consejeria">Cita de Consejería Espiritual</option>
              <option value="peticion">Motivo de Oración / Petición</option>
              <option value="pqrs">PQRS</option>
            </select>
            <input required type="text" placeholder="Tema principal (ej: Familiar, Espiritual, Laboral)" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <textarea required rows={3} placeholder="Describe tu solicitud o motivo de oración..." className="w-full px-3 py-2 rounded-lg border text-xs" />
            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
              Enviar Solicitud
            </Button>
          </form>
        )}

        {/* 4. DONACIONES Y OFRENDAS */}
        {tab === "donaciones" && (
          <form onSubmit={confirmar} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h2 className="font-bold text-sm text-[#0B2249]">Registrar Ofrenda o Donación</h2>
            <select className="w-full px-3 py-2 rounded-lg border text-xs bg-white">
              <option value="transferencia">Ya realicé transferencia / consignación</option>
              <option value="visita">Solicito que pasen a recoger mi ofrenda</option>
            </select>
            <input required type="number" min={1000} placeholder="Valor de la ofrenda ($ COP)" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <input type="text" placeholder="Dirección o comprobante de referencia" className="w-full px-3 py-2 rounded-lg border text-xs" />
            <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs">
              Registrar Ofrenda
            </Button>
          </form>
        )}
      </main>
    </div>
  );
}
