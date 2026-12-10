import { queryOptions } from "@tanstack/react-query";

import type { Rol } from "./registro";
import { supabase } from "./supabase";

export type Usuario = {
  id: string;
  nombre: string;
  apellido: string;
  telefono: string | null;
  correo: string;
  vocacion: string | null;
  fecha_nacimiento: string | null;
  direccion: string | null;
  estado_civil: string | null;
  rol: Rol;
  creado_en: string;
};
export type Servicio = {
  id: string;
  nombre: string;
  categoria: string | null;
  descripcion: string | null;
  precio: number | null;
  intensidad_horaria: string | null;
  lugar_o_modalidad: string | null;
};
export type Inscripcion = {
  id: string;
  usuario_id: string;
  servicio_id: string;
  estado_pago: string;
  fecha_inscripcion: string;
};
export type InscripcionDetalle = Inscripcion & {
  usuarios: Pick<Usuario, "nombre" | "apellido" | "correo"> | null;
  servicios: Pick<Servicio, "nombre" | "categoria"> | null;
};
export type Clase = Inscripcion & {
  servicios: Pick<Servicio, "nombre" | "categoria" | "intensidad_horaria" | "lugar_o_modalidad"> | null;
};
export type Pqrs = {
  id: string;
  usuario_id: string;
  asunto: string | null;
  mensaje: string | null;
  respuesta_admin: string | null;
  estado: string | null;
  creado_en: string;
};
export type PqrsDetalle = Pqrs & { usuarios: Pick<Usuario, "nombre" | "apellido" | "correo"> | null };
export type Reporte = {
  id: string;
  consejero_id: string;
  tipo_reporte: string | null;
  descripcion: string | null;
  fecha_reporte: string | null;
};
export type ReporteDetalle = Reporte & { usuarios: Pick<Usuario, "nombre" | "apellido"> | null };

type Respuesta<T> = { data: T | null; error: { message: string } | null };

/** Throws on a Supabase error so React Query and callers see a failure. */
export async function filas<T>(consulta: PromiseLike<Respuesta<T>>): Promise<T> {
  const { data, error } = await consulta;
  if (error) throw new Error(error.message);
  return data as T;
}

export async function perfilPorCorreo(correo: string): Promise<Usuario | null> {
  return filas<Usuario | null>(
    supabase().from("usuarios").select("*").eq("correo", correo.toLowerCase()).maybeSingle(),
  );
}

export const materiasItemQuery = queryOptions({
  queryKey: ["servicios", "item"],
  queryFn: () =>
    filas<Servicio[]>(supabase().from("servicios").select("*").like("categoria", "PCI - ITEM%")),
});

export const misInscripcionesQuery = (usuarioId: string) =>
  queryOptions({
    queryKey: ["inscripciones", "mias", usuarioId],
    queryFn: () =>
      filas<Inscripcion[]>(supabase().from("inscripciones").select("*").eq("usuario_id", usuarioId)),
  });

export const misClasesQuery = (usuarioId: string) =>
  queryOptions({
    queryKey: ["inscripciones", "clases", usuarioId],
    queryFn: () =>
      filas<Clase[]>(
        supabase()
          .from("inscripciones")
          .select("*, servicios(nombre, categoria, intensidad_horaria, lugar_o_modalidad)")
          .eq("usuario_id", usuarioId)
          .order("fecha_inscripcion", { ascending: false }),
      ),
  });

export const inscripcionQuery = (id: string) =>
  queryOptions({
    queryKey: ["inscripciones", "una", id],
    queryFn: () =>
      filas<InscripcionDetalle | null>(
        supabase()
          .from("inscripciones")
          .select("*, usuarios(nombre, apellido, correo), servicios(nombre, categoria)")
          .eq("id", id)
          .maybeSingle(),
      ),
  });

export const misPqrsQuery = (usuarioId: string) =>
  queryOptions({
    queryKey: ["pqrs", "mias", usuarioId],
    queryFn: () =>
      filas<Pqrs[]>(
        supabase()
          .from("pqrs")
          .select("*")
          .eq("usuario_id", usuarioId)
          .order("creado_en", { ascending: false }),
      ),
  });

export const misReportesQuery = (consejeroId: string) =>
  queryOptions({
    queryKey: ["reportes", "mios", consejeroId],
    queryFn: () =>
      filas<Reporte[]>(
        supabase()
          .from("reportes_consejeria")
          .select("*")
          .eq("consejero_id", consejeroId)
          .order("fecha_reporte", { ascending: false }),
      ),
  });

// Admin lists
export const usuariosQuery = queryOptions({
  queryKey: ["admin", "usuarios"],
  queryFn: () => filas<Usuario[]>(supabase().from("usuarios").select("*").order("nombre")),
});
export const serviciosQuery = queryOptions({
  queryKey: ["admin", "servicios"],
  queryFn: () => filas<Servicio[]>(supabase().from("servicios").select("*").order("categoria")),
});
export const inscripcionesQuery = queryOptions({
  queryKey: ["admin", "inscripciones"],
  queryFn: () =>
    filas<InscripcionDetalle[]>(
      supabase()
        .from("inscripciones")
        .select("*, usuarios(nombre, apellido, correo), servicios(nombre, categoria)")
        .order("fecha_inscripcion", { ascending: false }),
    ),
});
export const reportesQuery = queryOptions({
  queryKey: ["admin", "reportes"],
  queryFn: () =>
    filas<ReporteDetalle[]>(
      supabase()
        .from("reportes_consejeria")
        .select("*, usuarios(nombre, apellido)")
        .order("fecha_reporte", { ascending: false }),
    ),
});
export const pqrsQuery = queryOptions({
  queryKey: ["admin", "pqrs"],
  queryFn: () =>
    filas<PqrsDetalle[]>(
      supabase()
        .from("pqrs")
        .select("*, usuarios(nombre, apellido, correo)")
        .order("creado_en", { ascending: false }),
    ),
});
