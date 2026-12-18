import { beforeEach, describe, expect, it, vi } from "vitest";
const auth = vi.hoisted(() => ({ resetPasswordForEmail: vi.fn(), getSession: vi.fn(), getUser: vi.fn(), updateUser: vi.fn(), signInWithOtp: vi.fn(), verifyOtp: vi.fn() }));
vi.mock("@/lib/supabase", () => ({ supabase: () => ({ auth }) }));
import { enviarRecuperacion, validarEnlaceRecuperacion, guardarNuevaContrasena, nuevaContrasenaSchema, enviarCodigoCelular, verificarCodigoCelular } from "@/lib/recuperacion";
beforeEach(() => vi.resetAllMocks());
describe("recuperación", () => {
  it("envía al correo con retorno a la pantalla de nueva contraseña", async () => {
    auth.resetPasswordForEmail.mockResolvedValue({ error: null });
    await enviarRecuperacion(" ANA@example.com ", "https://meg.example");
    expect(auth.resetPasswordForEmail).toHaveBeenCalledWith("ana@example.com", { redirectTo: "https://meg.example/reset-password" });
  });
  it("no acepta una sesión normal como enlace de recuperación", async () => {
    expect(await validarEnlaceRecuperacion("#type=signup")).toBe(false);
    expect(auth.getSession).not.toHaveBeenCalled();
  });
  it("rechaza un enlace de recuperación sin sesión válida", async () => {
    auth.getSession.mockResolvedValue({ data: { session: null }, error: null });
    expect(await validarEnlaceRecuperacion("#type=recovery")).toBe(false);
  });
  it("valida el usuario del enlace antes de habilitar cambio", async () => {
    auth.getSession.mockResolvedValue({ data: { session: {} }, error: null });
    auth.getUser.mockResolvedValue({ data: { user: { id: "a" } }, error: null });
    expect(await validarEnlaceRecuperacion("#type=recovery")).toBe(true);
  });
  it("exige que la nueva contraseña y su confirmación coincidan", () => {
    expect(nuevaContrasenaSchema.safeParse({ contrasena: "NuevaClave123", confirmacion: "otra" }).success).toBe(false);
  });
  it("cambia la contraseña recuperada sin pedir la anterior", async () => {
    auth.updateUser.mockResolvedValue({ error: null });
    await guardarNuevaContrasena({ contrasena: "NuevaClave123", confirmacion: "NuevaClave123" });
    expect(auth.updateUser).toHaveBeenCalledWith({ password: "NuevaClave123" });
  });
  it("recupera por celular sin crear una cuenta nueva", async () => {
    auth.signInWithOtp.mockResolvedValue({ error: null });
    await enviarCodigoCelular("+573001234567");
    expect(auth.signInWithOtp).toHaveBeenCalledWith({ phone: "+573001234567", options: { shouldCreateUser: false, channel: "sms" } });
  });
  it("un código inválido no permite acceder", async () => {
    auth.verifyOtp.mockResolvedValue({ error: { message: "expired" }, data: { session: null } });
    await expect(verificarCodigoCelular("+573001234567", "123456")).rejects.toThrow("no es válido");
  });
});
