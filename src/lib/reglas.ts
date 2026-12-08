import type { Rol } from "./registro";

export const SECCIONES_MIEMBRO = [
  "Eventos",
  "PCI",
  "Consejería",
  "Puntos de Encuentro",
  "Peticiones",
  "Proyectos",
  "Conferencias",
  "PQRS",
  "Donaciones",
] as const;

export type Seccion = (typeof SECCIONES_MIEMBRO)[number] | "Reportes";

/** Consejeros see the member grid without Consejería, plus Reportes. */
export function seccionesPara(rol: Rol): Seccion[] {
  if (rol !== "consejero") return [...SECCIONES_MIEMBRO];
  return [...SECCIONES_MIEMBRO.filter((s) => s !== "Consejería"), "Reportes"];
}

export function rutaInicio(rol: Rol): "/admin" | "/panel" {
  return rol === "admin" ? "/admin" : "/panel";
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

export const ASUNTO_ORACION = "Petición de oración";

export function esPeticionOracion(asunto: string | null): boolean {
  return asunto === ASUNTO_ORACION;
}

export function pesos(valor: number | null): string {
  return `$${new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 }).format(valor ?? 0)} COP`;
}
