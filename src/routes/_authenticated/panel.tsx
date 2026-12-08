import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CalendarDays,
  FolderHeart,
  HandCoins,
  HandHeart,
  HeartHandshake,
  MapPin,
  MessageSquareText,
  Mic,
  Sprout,
  UserPen,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

const DESCRIPTION =
  "Tu panel en Ministry Evangelistic Global: eventos, PCI, consejería, peticiones, donaciones y más.";

export const Route = createFileRoute("/_authenticated/panel")({
  head: () => ({
    meta: [
      { title: "Mi panel — Ministry Evangelistic Global" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Mi panel — Ministry Evangelistic Global" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Panel,
});

const SECCIONES: { nombre: string; icono: LucideIcon; listo?: true }[] = [
  { nombre: "Eventos", icono: CalendarDays },
  { nombre: "PCI", icono: Sprout, listo: true },
  { nombre: "Consejería", icono: HeartHandshake },
  { nombre: "Puntos de Encuentro", icono: MapPin },
  { nombre: "Peticiones", icono: HandHeart },
  { nombre: "Proyectos", icono: FolderHeart },
  { nombre: "Conferencias", icono: Mic },
  { nombre: "PQRS", icono: MessageSquareText },
  { nombre: "Donaciones", icono: HandCoins },
];

const tile =
  "group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-card p-2 text-center shadow-soft transition-transform hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden sm:gap-3 sm:p-4";

function Contenido({ nombre, icono: Icono }: { nombre: string; icono: LucideIcon }) {
  return (
    <>
      <span className="flex size-11 items-center justify-center rounded-xl bg-gold-soft text-brand sm:size-14">
        <Icono className="size-5 sm:size-7" aria-hidden="true" />
      </span>
      <span className="text-xs leading-tight font-semibold sm:text-sm">{nombre}</span>
    </>
  );
}

function Panel() {
  const pendiente = () => toast.info("Esta sección llega en el siguiente paso.");

  return (
    <main className="min-h-screen bg-background">
      <header className="bg-brand-gradient px-5 pt-8 pb-14 text-brand-foreground">
        <div className="mx-auto grid max-w-3xl grid-cols-[auto_minmax(0,1fr)] items-center gap-4 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-gold text-lg font-bold text-primary-foreground">
            M
          </span>
          <div className="min-w-0">
            <p className="text-sm text-brand-foreground/70">Bienvenido</p>
            <h1 className="truncate text-2xl font-semibold">Miembro</h1>
          </div>
          <Button
            variant="secondary"
            onClick={pendiente}
            className="col-span-2 sm:col-span-1"
          >
            <UserPen aria-hidden="true" />
            Editar mi Perfil
          </Button>
        </div>
      </header>

      <section className="mx-auto -mt-8 max-w-3xl px-4 pb-12">
        <p className="mb-3 rounded-full bg-accent px-4 py-1.5 text-center text-xs font-medium text-accent-foreground">
          Vista previa: tu nombre y tus datos aparecerán al iniciar sesión.
        </p>
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          {SECCIONES.map((s) =>
            s.listo ? (
              <Link key={s.nombre} to="/pci" className={tile}>
                <Contenido nombre={s.nombre} icono={s.icono} />
              </Link>
            ) : (
              <button key={s.nombre} type="button" onClick={pendiente} className={tile}>
                <Contenido nombre={s.nombre} icono={s.icono} />
              </button>
            ),
          )}
        </div>
      </section>
    </main>
  );
}
