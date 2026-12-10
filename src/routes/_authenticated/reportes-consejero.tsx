import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  HeartHandshake,
  Users,
  ClipboardCheck,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { BrandMark } from "@/components/meg/BrandMark";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/reportes-consejero")({
  component: ReportesConsejeroPage,
});

function ReportesConsejeroPage() {
  const [tab, setTab] = useState<"consejeria" | "encuentro" | "coordinacion">("consejeria");
  const [guardado, setGuardado] = useState(false);

  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault();
    setGuardado(true);
    setTimeout(() => setGuardado(false), 3500);
  };
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 bg-[#0B2249] text-white shadow-md">
        <div className="max-w-lg mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold">
            <BrandMark />
          </Link>
          <Link to="/" className="text-xs text-amber-300 flex items-center gap-1 hover:underline">
            <ArrowLeft className="size-4" /> Inicio
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-lg mx-auto w-full px-4 py-6 space-y-5">
        <div>
          <span className="text-[11px] font-bold uppercase text-amber-600">
            Módulo de Consejeros y Líderes
          </span>
          <h1 className="text-xl font-bold text-[#0B2249]">
            Gestión de Consejerías y Reportes
          </h1>
        </div>

        {/* PESTAÑAS DE LOS 3 REPORTES */}
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => setTab("consejeria")}
            className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
              tab === "consejeria"
                ? "bg-[#0B2249] text-white border-[#0B2249]"
                : "bg-white text-[#0B2249] border-slate-200"
            }`}
          >
            <HeartHandshake className="size-5" />
            <span>Consejería</span>
          </button>

          <button
            type="button"
            onClick={() => setTab("encuentro")}
            className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
              tab === "encuentro"
                ? "bg-[#0B2249] text-white border-[#0B2249]"
                : "bg-white text-[#0B2249] border-slate-200"
            }`}
          >
            <Users className="size-5" />
            <span>P. Encuentro</span>
          </button>

          <button
            type="button"
            onClick={() => setTab("coordinacion")}
            className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
              tab === "coordinacion"
                ? "bg-[#0B2249] text-white border-[#0B2249]"
                : "bg-white text-[#0B2249] border-slate-200"
            }`}
          >
            <ClipboardCheck className="size-5" />
            <span>Coordinación</span>
          </button>
        </div>

        {guardado && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 font-medium">
            <CheckCircle2 className="size-4 shrink-0" />
            <span>Reporte guardado correctamente en el sistema.</span>
          </div>
        )}

        {/* REPORTE 1: CONSEJERÍAS */}
        {tab === "consejeria" && (
          <form
            onSubmit={manejarEnvio}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3"
          >
            <h2 className="font-bold text-sm text-[#0B2249]">
              Plantilla de Reporte de Consejería
            </h2>
            <input
              required
              type="text"
              placeholder="Tema de la consejería (ej: Familiar, Espiritual, Matrimonial)"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <input
              required
              type="date"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <input
              required
              type="text"
              placeholder="Nombre completo del aconsejado"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <input
              required
              type="tel"
              placeholder="Celular / Contacto del aconsejado"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <textarea
              required
              rows={3}
              placeholder="Resumen, acuerdos espirituales y observaciones..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
              Guardar Reporte de Consejería
            </Button>
          </form>
        )}
        {/* REPORTE 2: PUNTO DE ENCUENTRO */}
        {tab === "encuentro" && (
          <form
            onSubmit={manejarEnvio}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3"
          >
            <h2 className="font-bold text-sm text-[#0B2249]">
              Reporte de Punto de Encuentro
            </h2>
            <input
              required
              type="text"
              placeholder="Número o nombre del Punto de Encuentro"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                required
                type="number"
                min={0}
                placeholder="Bautizados"
                className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs"
              />
              <input
                required
                type="number"
                min={0}
                placeholder="Sin bautizar"
                className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs"
              />
              <input
                required
                type="number"
                min={0}
                placeholder="Niños"
                className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs"
              />
            </div>
            <input
              required
              type="number"
              min={0}
              placeholder="Valor total de la ofrenda ($ COP)"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <input
              required
              type="text"
              placeholder="Tema enseñado en la reunión"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <textarea
              rows={2}
              placeholder="Observaciones generales del encuentro..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
              Enviar Reporte de Punto de Encuentro
            </Button>
          </form>
        )}

        {/* REPORTE 3: REUNIÓN DE COORDINACIÓN */}
        {tab === "coordinacion" && (
          <form
            onSubmit={manejarEnvio}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3"
          >
            <h2 className="font-bold text-sm text-[#0B2249]">
              Reporte de Reunión de Coordinación
            </h2>
            <input
              required
              type="date"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                required
                type="number"
                min={0}
                placeholder="Asistencia miembros"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
              <input
                required
                type="number"
                min={0}
                placeholder="Ofrenda ($ COP)"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
            </div>
            <input
              required
              type="text"
              placeholder="Tema de la reunión de coordinación"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <textarea
              required
              rows={3}
              placeholder="Observaciones, compromisos y seguimiento de líderes..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
            />
            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
              Enviar Reporte de Coordinación
            </Button>
          </form>
        )}
      </main>
    </div>
  );
}
