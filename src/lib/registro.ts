import { z } from "zod";

export const ROLES = [
  { value: "miembro", label: "Miembro" },
  { value: "consejero", label: "Consejero" },
  { value: "admin", label: "Administrador" },
] as const;

export type Rol = (typeof ROLES)[number]["value"];

// The organization code itself is checked on the server; here it is only required for admins.
export const registroSchema = z
  .object({
    nombre: z.string().trim().min(1, "Escribe tus nombres").max(80),
    apellido: z.string().trim().min(1, "Escribe tus apellidos").max(80),
    correo: z.string().trim().email("Correo no válido").max(255),
    telefono: z
      .string()
      .trim()
      .regex(/^\+?[0-9 ]{7,15}$/, "Celular no válido"),
    vocacion: z.string().trim().max(120),
    contrasena: z.string().min(8, "Mínimo 8 caracteres").max(72),
    rol: z.enum(["miembro", "consejero", "admin"]),
    codigoOrganizacion: z.string().trim().max(40),
  })
  .refine((d) => d.rol !== "admin" || d.codigoOrganizacion.length > 0, {
    path: ["codigoOrganizacion"],
    message: "El código de organización es obligatorio para administradores",
  });

export type RegistroInput = z.infer<typeof registroSchema>;

export const loginSchema = z.object({
  correo: z.string().trim().email("Correo no válido").max(255),
  contrasena: z.string().min(1, "Escribe tu contraseña").max(72),
});
