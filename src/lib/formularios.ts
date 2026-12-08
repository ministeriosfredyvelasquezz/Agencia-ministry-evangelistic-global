import { z } from "zod";

export const TIPOS_PQRS = ["Petición", "Queja", "Reclamo", "Sugerencia"] as const;

export const pqrsSchema = z.object({
  tipo: z.enum(TIPOS_PQRS),
  asunto: z.string().trim().min(3, "Escribe un asunto").max(120),
  mensaje: z.string().trim().min(5, "Escribe tu mensaje").max(2000),
});

export const oracionSchema = z.object({
  mensaje: z.string().trim().min(5, "Escribe tu petición").max(2000),
});

export const TIPOS_REPORTE = [
  { value: "consejeria", label: "Consejería" },
  { value: "visita", label: "Visita" },
  { value: "capacitacion", label: "Capacitación" },
] as const;

export const reporteSchema = z.object({
  tipo_reporte: z.enum(["consejeria", "visita", "capacitacion"]),
  descripcion: z.string().trim().min(5, "Describe la actividad").max(2000),
  fecha_reporte: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Elige la fecha"),
});

export const perfilSchema = z.object({
  nombre: z.string().trim().min(1, "Escribe tus nombres").max(80),
  apellido: z.string().trim().min(1, "Escribe tus apellidos").max(80),
  telefono: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ]{7,15}$/, "Celular no válido"),
  vocacion: z.string().trim().max(120),
});

export const servicioSchema = z.object({
  nombre: z.string().trim().min(2, "Escribe el nombre").max(160),
  categoria: z.string().trim().min(2, "Escribe la categoría").max(160),
  descripcion: z.string().trim().max(1000),
  precio: z.coerce.number().min(0, "Precio no válido").max(100_000_000),
  intensidad_horaria: z.string().trim().max(60),
  lugar_o_modalidad: z.string().trim().max(120),
});

export const respuestaSchema = z.object({
  respuesta_admin: z.string().trim().min(2, "Escribe la respuesta").max(2000),
});

export function primerError(issues: readonly { message: string }[]): string {
  return issues[0]?.message ?? "Revisa los datos";
}
