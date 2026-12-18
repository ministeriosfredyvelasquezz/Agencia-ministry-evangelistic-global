import { perfilPorCorreo } from "./datos";
import { loginSchema } from "./registro";
import { rutaInicio } from "./reglas";
import { supabase } from "./supabase";

export async function destinoDeSesion() {
  const { data, error } = await supabase().auth.getUser();
  if (error || !data.user?.email) throw new Error("No pudimos verificar tu cuenta. Intenta iniciar sesión con tu correo.");
  const perfil = await perfilPorCorreo(data.user.email);
  if (!perfil || !["admin", "consejero", "miembro"].includes(perfil.rol)) {
    await supabase().auth.signOut();
    throw new Error("Tu cuenta no tiene un perfil habilitado. Contacta con la administración.");
  }
  return rutaInicio(perfil.rol);
}

export async function ingresar(correo: string, contrasena: string) {
  const datos = loginSchema.parse({ correo, contrasena });
  const { error } = await supabase().auth.signInWithPassword({ email: datos.correo.toLowerCase(), password: datos.contrasena });
  if (error) throw new Error("No pudimos iniciar sesión. Revisa tu correo y contraseña; si hace falta, confirma tu correo.");
  return destinoDeSesion();
}
