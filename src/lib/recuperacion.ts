import { z } from "zod";
import { supabase } from "./supabase";

export const correoRecuperacionSchema = z.string().trim().email("Escribe un correo válido").max(255);
export const nuevaContrasenaSchema = z.object({
  contrasena: z.string().min(8, "La contraseña debe tener mínimo 8 caracteres").max(72),
  confirmacion: z.string(),
}).refine((d) => d.contrasena === d.confirmacion, {
  path: ["confirmacion"], message: "Las contraseñas no coinciden",
});

export async function enviarRecuperacion(correo: string, origen: string): Promise<void> {
  const email = correoRecuperacionSchema.parse(correo).toLowerCase();
  const { error } = await supabase().auth.resetPasswordForEmail(email, {
    redirectTo: `${origen}/reset-password`,
  });
  if (error) throw new Error(error.status === 429
    ? "Se han solicitado demasiados correos. Inténtalo más tarde."
    : "No pudimos enviar el enlace. Inténtalo de nuevo más tarde.");
}

/** A normal signed-in session is not a password-recovery link. */
export async function validarEnlaceRecuperacion(hash: string): Promise<boolean> {
  const parametros = new URLSearchParams(hash.replace(/^#/, ""));
  if (parametros.get("type") !== "recovery" || parametros.has("error")) return false;
  const { data, error } = await supabase().auth.getSession();
  if (error || !data.session) return false;
  const usuario = await supabase().auth.getUser();
  return !usuario.error && Boolean(usuario.data.user);
}

export async function guardarNuevaContrasena(datos: z.infer<typeof nuevaContrasenaSchema>): Promise<void> {
  const { contrasena } = nuevaContrasenaSchema.parse(datos);
  const { error } = await supabase().auth.updateUser({ password: contrasena });
  if (error) throw new Error("No pudimos cambiar la contraseña. Solicita otro enlace o inténtalo de nuevo.");
}

export const celularRecuperacionSchema = z.string().trim().regex(/^\+[1-9]\d{7,14}$/, "Escribe el celular con código de país, por ejemplo +573001234567");
export const codigoSmsSchema = z.string().trim().regex(/^\d{6}$/, "Escribe el código de 6 dígitos");

export async function enviarCodigoCelular(celular: string): Promise<void> {
  const phone = celularRecuperacionSchema.parse(celular);
  const { error } = await supabase().auth.signInWithOtp({ phone, options: { shouldCreateUser: false, channel: "sms" } });
  if (error) throw new Error(/disabled|not enabled|unsupported/i.test(error.message)
    ? "El envío por SMS aún está desactivado. Recupera tu acceso por correo."
    : "No pudimos enviar el código. Revisa el celular verificado de tu cuenta o utiliza el correo.");
}

export async function verificarCodigoCelular(celular: string, codigo: string): Promise<void> {
  const phone = celularRecuperacionSchema.parse(celular);
  const token = codigoSmsSchema.parse(codigo);
  const { data, error } = await supabase().auth.verifyOtp({ phone, token, type: "sms" });
  if (error || !data.session) throw new Error("El código no es válido o ha vencido. Revisa el código o solicita uno nuevo.");
}
