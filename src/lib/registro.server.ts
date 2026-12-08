import { createClient } from "@supabase/supabase-js";

import type { RegistroInput } from "./registro";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "./supabase";

export type ResultadoRegistro =
  | { ok: true; confirmarCorreo: boolean }
  | { ok: false; error: string };

export function codigoValido(rol: string, codigo: string, esperado: string | undefined): boolean {
  if (rol !== "admin") return true;
  return Boolean(esperado) && codigo === esperado;
}

export async function registrar(datos: RegistroInput, origen: string): Promise<ResultadoRegistro> {
  if (!codigoValido(datos.rol, datos.codigoOrganizacion, process.env["MEG_CODIGO_ORGANIZACION"])) {
    return { ok: false, error: "El código de organización no es válido." };
  }

  const sb = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const correo = datos.correo.toLowerCase();

  const previo = await sb.from("usuarios").select("id").eq("correo", correo).maybeSingle();
  if (previo.error) {
    console.error("registro: lectura de usuarios", previo.error.message);
    return { ok: false, error: "No pudimos crear tu cuenta. Inténtalo de nuevo." };
  }

  const alta = await sb.auth.signUp({
    email: correo,
    password: datos.contrasena,
    options: { emailRedirectTo: origen, data: { nombre: datos.nombre, apellido: datos.apellido } },
  });
  if (alta.error || !alta.data.user) {
    console.error("registro: signUp", alta.error?.message);
    const yaExiste = /already registered/i.test(alta.error?.message ?? "");
    return {
      ok: false,
      error: yaExiste
        ? "Ya existe una cuenta con este correo. Inicia sesión."
        : "No pudimos crear tu cuenta. Revisa tus datos e inténtalo de nuevo.",
    };
  }
  // Supabase answers with a placeholder user (no identities) when the email already has an account.
  if ((alta.data.user.identities ?? []).length === 0) {
    return { ok: false, error: "Ya existe una cuenta con este correo. Inicia sesión." };
  }

  // An existing row keeps its role: the form never changes the role of a known person.
  if (!previo.data) {
    const fila = await sb.from("usuarios").insert({
      id: alta.data.user.id,
      nombre: datos.nombre,
      apellido: datos.apellido,
      correo,
      telefono: datos.telefono,
      vocacion: datos.vocacion || null,
      rol: datos.rol,
    });
    if (fila.error) {
      console.error("registro: alta en usuarios", fila.error.message);
      return { ok: false, error: "Tu cuenta se creó, pero no pudimos guardar tu perfil." };
    }
  }

  return { ok: true, confirmarCorreo: !alta.data.session };
}
