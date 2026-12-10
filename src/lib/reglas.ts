import type { Rol } from "./registro";

export type Pantalla = "/admin-gestion" | "/reportes-consejero" | "/panel-miembro";

/** Where each role lands after signing in. */
export function rutaInicio(rol: Rol): Pantalla {
  if (rol === "admin") return "/admin-gestion";
  if (rol === "consejero") return "/reportes-consejero";
  return "/panel-miembro";
}

/** Admin screen: admins only. Reports: consejeros and admins. Member panel: everyone signed in. */
export function puedeEntrar(rol: Rol, pantalla: Pantalla): boolean {
  if (pantalla === "/admin-gestion") return rol === "admin";
  if (pantalla === "/reportes-consejero") return rol === "admin" || rol === "consejero";
  return true;
}

export function esMateriaItem(categoria: string | null): boolean {
  return (categoria ?? "").toUpperCase().startsWith("PCI - ITEM");
}

/** The Aula Virtual opens only for the owner of a paid inscription. */
export function aulaDesbloqueada(
  inscripcion: { usuario_id: string; estado_pago: string } | null | undefined,
  usuarioId: string,
): boolean {
  return inscripcion?.usuario_id === usuarioId && inscripcion.estado_pago === "pago";
}

/** "10. Bibliología" sorts after "9. Geografía Bíblica". */
export function ordenMateria(nombre: string): number {
  const n = Number.parseInt(nombre, 10);
  return Number.isNaN(n) ? Number.MAX_SAFE_INTEGER : n;
}

export const ASUNTOS = {
  consejeria: "Consejería",
  peticion: "Petición de oración",
  pqrs: "PQRS",
} as const;
export type TipoSolicitud = keyof typeof ASUNTOS;

/** `pqrs` has no type column: the kind of request leads the subject. */
export function asuntoDe(tipo: TipoSolicitud, tema: string): string {
  const t = tema.trim();
  return t ? `${ASUNTOS[tipo]} · ${t}` : ASUNTOS[tipo];
}

export function esPeticionOracion(asunto: string | null): boolean {
  return (asunto ?? "").startsWith(ASUNTOS.peticion);
}

/** One "Label: value" line of a report, from a field's placeholder and what was typed. */
export function lineaReporte(etiqueta: string, valor: string): string {
  const limpia = etiqueta
    .replace(/\s*\(.*\)/, "")
    .replace(/\.{3}$/, "")
    .trim();
  return `${limpia}: ${valor.trim()}`;
}

export function pesos(valor: number | null): string {
  return `$${new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 }).format(valor ?? 0)} COP`;
}
