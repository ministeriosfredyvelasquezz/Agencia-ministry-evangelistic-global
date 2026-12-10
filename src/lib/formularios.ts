import { z } from "zod";

export const solicitudSchema = z.object({
  tipo: z.enum(["consejeria", "peticion", "pqrs"]),
  tema: z.string().trim().max(100),
  mensaje: z.string().trim().min(5, "Escribe tu mensaje").max(2000),
});

export const TIPOS_REPORTE = {
  consejeria: "Consejería",
  punto_encuentro: "Punto de Encuentro",
  coordinacion: "Coordinación",
} as const;
export type TipoReporte = keyof typeof TIPOS_REPORTE;

export const reporteSchema = z.object({
  tipo_reporte: z.enum(["consejeria", "punto_encuentro", "coordinacion"]),
  descripcion: z.string().trim().min(5, "Describe la actividad").max(4000),
  fecha_reporte: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Elige la fecha"),
});

export const perfilSchema = z.object({
  nombre: z.string().trim().min(1, "Escribe tus nombres").max(80),
  apellido: z.string().trim().min(1, "Escribe tus apellidos").max(80),
  telefono: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ]{7,15}$/, "Celular no válido"),
  fecha_nacimiento: z.string().regex(/^(\d{4}-\d{2}-\d{2})?$/, "Fecha no válida"),
  direccion: z.string().trim().max(160),
  estado_civil: z.string().trim().max(40),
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
