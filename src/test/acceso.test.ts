import { beforeEach, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({ signInWithPassword: vi.fn(), getUser: vi.fn(), signOut: vi.fn(), perfil: vi.fn() }));
vi.mock("@/lib/supabase", () => ({ supabase: () => ({ auth: mocks }) }));
vi.mock("@/lib/datos", () => ({ perfilPorCorreo: mocks.perfil }));
import { ingresar } from "@/lib/acceso";
beforeEach(() => vi.resetAllMocks());
it("el administrador ingresa con correo y contraseña, sin código", async () => {
  mocks.signInWithPassword.mockResolvedValue({ error: null });
  mocks.getUser.mockResolvedValue({ data: { user: { email: "admin@example.com" } }, error: null });
  mocks.perfil.mockResolvedValue({ rol: "admin" });
  expect(await ingresar("admin@example.com", "clave1234")).toBe("/admin-gestion");
  expect(mocks.signInWithPassword).toHaveBeenCalledWith({ email: "admin@example.com", password: "clave1234" });
});
it("credenciales incorrectas no conceden acceso", async () => {
  mocks.signInWithPassword.mockResolvedValue({ error: { message: "invalid" } });
  await expect(ingresar("admin@example.com", "incorrecta")).rejects.toThrow("No pudimos iniciar sesión");
  expect(mocks.perfil).not.toHaveBeenCalled();
});
it("el panel corresponde al rol guardado y no al elegido en pantalla", async () => {
  mocks.signInWithPassword.mockResolvedValue({ error: null });
  mocks.getUser.mockResolvedValue({ data: { user: { email: "miembro@example.com" } }, error: null });
  mocks.perfil.mockResolvedValue({ rol: "miembro" });
  expect(await ingresar("miembro@example.com", "clave1234")).toBe("/panel-miembro");
});
