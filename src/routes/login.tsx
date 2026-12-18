import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { RecuperarContrasena } from "@/components/meg/RecuperarContrasena";
import { ingresar } from "@/lib/acceso";
import { registrarCuenta } from "@/lib/registro.functions";
import { registroSchema } from "@/lib/registro";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ShieldCheck,
  UserCheck,
  HeartHandshake,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { BrandMark } from "@/components/meg/BrandMark";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [
    { title: "Iniciar sesión | Ministry Evangelistic Global" },
    { name: "description", content: "Accede a MEG o recupera tu contraseña por correo." },
    { property: "og:title", content: "Iniciar sesión | MEG" },
    { property: "og:description", content: "Accede a MEG o recupera tu contraseña por correo." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: LoginPage,
});

type RolUsuario = "miembro" | "consejero" | "admin";

function LoginPage() {
  const navigate = useNavigate();
  const [modoRegistro, setModoRegistro] = useState(false);
  const [rol, setRol] = useState<RolUsuario>("miembro");
  const [codigoAdmin, setCodigoAdmin] = useState("");
  const [error, setError] = useState("");

  const [recuperar, setRecuperar] = useState(false);
  const [pendiente, setPendiente] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const registro = useMutation({ mutationFn: useServerFn(registrarCuenta) });
  const manejarAcceso = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(""); setMensaje(""); setPendiente(true);
    const campos = new FormData(e.currentTarget);
    const texto = (nombre: string) => String(campos.get(nombre) ?? "");
    try {
      if (modoRegistro) {
        const datos = registroSchema.safeParse({
          nombre: texto("nombre"), apellido: texto("apellido"), correo: texto("correo"),
          telefono: texto("telefono"), vocacion: "", contrasena: texto("contrasena"),
          rol, codigoOrganizacion: codigoAdmin,
        });
        if (!datos.success) { setError(datos.error.issues[0]?.message ?? "Revisa los datos"); return; }
        const resultado = await registro.mutateAsync({ data: { datos: datos.data, origen: window.location.origin } });
        if (!resultado.ok) { setError(resultado.error); return; }
        setMensaje(resultado.confirmarCorreo ? "Revisa tu correo para confirmar tu cuenta antes de iniciar sesión." : "Cuenta creada. Inicia sesión con tu correo y contraseña.");
        setModoRegistro(false); setCodigoAdmin("");
      } else {
        const destino = await ingresar(texto("correo"), texto("contrasena"));
        await navigate({ to: destino });
      }
    } catch (e) { setError(e instanceof Error ? e.message : "No pudimos completar la solicitud. Inténtalo de nuevo."); }
    finally { setPendiente(false); }
  };
  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-muted text-foreground">
      {/* LADO IZQUIERDO: IDENTIDAD DEL MINISTERIO */}
      <div className="bg-brand text-brand-foreground p-8 md:p-12 flex flex-col justify-between">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-gold hover:underline mb-8"
          >
            <ArrowLeft className="size-4" /> Volver a la página principal
          </Link>

          <div className="space-y-4">
            <BrandMark />
            <h1 className="text-3xl md:text-4xl font-serif font-bold leading-tight pt-2">
              Bienvenido a casa
            </h1>
            <p className="text-sm text-brand-foreground/80 max-w-md">
              Accede a tus clases de ECE, ITEM y Diplomados, solicita consejería o
              gestiona los reportes y actividades de Ministry Evangelistic Global.
            </p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground pt-8">
          © {new Date().getFullYear()} Ministry Evangelistic Global
        </p>
      </div>

      {/* LADO DERECHO: FORMULARIO DE ACCESO Y SELECTOR DE ROL */}
      <div className="p-6 md:p-12 flex items-center justify-center">
        <div className="w-full max-w-md bg-card p-6 sm:p-8 rounded-2xl border border-border shadow-sm space-y-6">
          {recuperar ? <RecuperarContrasena volver={() => setRecuperar(false)} acceder={async (destino) => { await navigate({ to: destino }); }} /> : <>
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-brand">
              {modoRegistro ? "Crear nueva cuenta" : "Iniciar sesión"}
            </h2>
            <p className="text-xs text-muted-foreground">
              {modoRegistro ? "Selecciona el perfil de la nueva cuenta:" : "Ingresa con tu correo y contraseña. Tu cuenta determina el panel y los permisos."}
            </p>
          </div>

          {/* SELECTOR DE LOS 3 ROLES (RF01, RF02, RF03) */}
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setRol("miembro")}
              className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                rol === "miembro"
                  ? "bg-brand text-brand-foreground border-brand"
                  : "bg-muted text-brand border-border"
              }`}
            >
              <UserCheck className="size-4" />
              <span>Miembro</span>
            </button>

            <button
              type="button"
              onClick={() => setRol("consejero")}
              className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                rol === "consejero"
                  ? "bg-brand text-brand-foreground border-brand"
                  : "bg-muted text-brand border-border"
              }`}
            >
              <HeartHandshake className="size-4" />
              <span>Consejero</span>
            </button>

            <button
              type="button"
              onClick={() => setRol("admin")}
              className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                rol === "admin"
                  ? "bg-brand text-brand-foreground border-brand"
                  : "bg-muted text-brand border-border"
              }`}
            >
              <ShieldCheck className="size-4" />
              <span>Admin</span>
            </button>
          </div>

          {mensaje && <p role="status" className="rounded-xl bg-accent p-3 text-sm text-accent-foreground">{mensaje}</p>}
          {error && (
            <div role="alert" className="p-3 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={manejarAcceso} className="space-y-3.5">
            {modoRegistro && (
              <div className="relative">
                <User className="size-4 text-muted-foreground absolute left-3 top-3" />
                <input
                  required
                  type="text"
                  name="nombre" aria-label="Nombres" placeholder="Nombres"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-input text-xs"
                />
              </div>
            )}

            {modoRegistro && <>
              <input required name="apellido" aria-label="Apellidos" placeholder="Apellidos" className="w-full px-3 py-2.5 rounded-xl border border-input text-xs" />
              <input required name="telefono" aria-label="Celular" type="tel" placeholder="Celular" className="w-full px-3 py-2.5 rounded-xl border border-input text-xs" />
            </>}
            <div className="relative">
              <Mail className="size-4 text-muted-foreground absolute left-3 top-3" />
              <input
                required
                type="email"
                name="correo" aria-label="Correo electrónico" autoComplete="email" placeholder="Correo electrónico"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-input text-xs"
              />
            </div>

            <div className="relative">
              <Lock className="size-4 text-muted-foreground absolute left-3 top-3" />
              <input
                required
                type="password"
                name="contrasena" aria-label="Contraseña" autoComplete={modoRegistro ? "new-password" : "current-password"} placeholder="Contraseña"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-input text-xs"
              />
            </div>

            {/* CAMPO DE CÓDIGO EXCLUSIVO PARA ADMINISTRADOR (RF02) */}
            {modoRegistro && rol === "admin" && (
              <div className="p-3 rounded-xl bg-accent border border-border space-y-1.5">
                <label className="text-[11px] font-bold text-accent-foreground block">
                  Código de Autorización de la Organización:
                </label>
                <input
                  required
                  type="password"
                  value={codigoAdmin}
                  onChange={(e) => setCodigoAdmin(e.target.value)}
                  aria-label="Código de autorización para crear administrador" placeholder="Ingresa tu código de autorización"
                  className="w-full px-3 py-2 rounded-lg border border-input bg-card text-xs"
                />
              </div>
            )}

            {!modoRegistro && <button type="button" onClick={() => { setRecuperar(true); setError(""); }} className="block text-xs font-semibold text-brand hover:underline">¿Olvidaste tu contraseña?</button>}
            <Button
              disabled={pendiente}
              type="submit"
              className="w-full bg-accent0 hover:bg-primary/90 text-primary-foreground font-bold text-xs py-2.5"
            >
              {pendiente ? "Procesando…" : modoRegistro ? "Crear cuenta" : "Ingresar al panel"}
            </Button>
          </form>

          <div className="text-center pt-2 border-t">
            <button
              type="button"
              onClick={() => {
                setModoRegistro(!modoRegistro);
                setError("");
              }}
              className="text-xs text-brand font-semibold hover:underline"
            >
              {modoRegistro
                ? "¿Ya tienes cuenta? Inicia sesión aquí"
                : "¿Aún no tienes cuenta? Regístrate aquí"}
            </button>
          </div>
          </>}
        </div>
      </div>
    </div>
  );
}
