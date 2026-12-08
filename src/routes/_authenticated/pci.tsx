import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  Church,
  GraduationCap,
  Presentation,
  School,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { PCI_CATEGORIAS } from "@/lib/pci";

const DESCRIPTION =
  "Programas de Crecimiento Integral: ECE, Cursos, ITEM, Seminarios, Bachillerato y Técnicas.";

export const Route = createFileRoute("/_authenticated/pci")({
  head: () => ({
    meta: [
      { title: "PCI — Programas de Crecimiento Integral" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "PCI — Programas de Crecimiento Integral" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Pci,
});

const ICONOS: Record<(typeof PCI_CATEGORIAS)[number]["clave"], LucideIcon> = {
  ECE: BookOpen,
  CURSOS: GraduationCap,
  ITEM: Church,
  SEMINARIOS: Presentation,
  BACHILLERATO: School,
  TECNICAS: Wrench,
};

function Pci() {
  return (
    <main className="min-h-screen bg-background">
      <header className="bg-brand-gradient px-5 pt-6 pb-12 text-brand-foreground">
        <div className="mx-auto max-w-3xl">
          <Link
            to="/panel"
            className="inline-flex items-center gap-2 text-sm text-brand-foreground/80 hover:text-brand-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Volver al panel
          </Link>
          <h1 className="mt-4 text-3xl font-semibold">PCI</h1>
          <p className="mt-1 text-brand-foreground/80">Programas de Crecimiento Integral</p>
        </div>
      </header>

      <ul className="mx-auto -mt-6 grid max-w-3xl gap-3 px-4 pb-12 sm:grid-cols-2 sm:gap-4">
        {PCI_CATEGORIAS.map((c) => {
          const Icono = ICONOS[c.clave];
          return (
            <li
              key={c.clave}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-brand">
                <Icono className="size-6" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="text-lg font-semibold">{c.nombre}</h2>
                <p className="text-sm text-muted-foreground">{c.detalle}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
