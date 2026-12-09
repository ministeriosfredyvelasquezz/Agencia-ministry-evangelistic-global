import { useState } from "react";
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
  component: LoginPage,
});

type RolUsuario = "miembro" | "consejero" | "admin";

function LoginPage() {
  const navigate = useNavigate();
  const [modoRegistro, setModoRegistro] = useState(false);
  const [rol, setRol] = useState<RolUsuario>("miembro");
  const [codigoAdmin, setCodigoAdmin] = useState("");
  const [error, setError] = useState("");

  const manejarAcceso = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validación RF02: Código de autorización para Administrador
    if (rol === "admin" && codigoAdmin.trim().toUpperCase() !== "MEG2026") {
      setError("Código de autorización de Administrador incorrecto (usa MEG2026).");
      return;
    }

    // Redirección automática según el rol elegido
    if (rol === "admin") {
      navigate({ to: "/admin-gestion" });
    } else if (rol === "consejero") {
      navigate({ to: "/reportes-consejero" });
    } else {
      navigate({ to: "/panel-miembro" });
    }
  };
  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-slate-50 text-slate-900">
      {/* LADO IZQUIERDO: IDENTIDAD DEL MINISTERIO */}
      <div className="bg-[#0B2249] text-white p-8 md:p-12 flex flex-col justify-between">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:underline mb-8"
          >
            <ArrowLeft className="size-4" /> Volver a la página principal
          </Link>

          <div className="space-y-4">
            <BrandMark />
            <h1 className="text-3xl md:text-4xl font-serif font-bold leading-tight pt-2">
              Bienvenido a casa
            </h1>
            <p className="text-sm text-slate-200 max-w-md">
              Accede a tus clases de ECE, ITEM y Diplomados, solicita consejería o
              gestiona los reportes y actividades de Ministry Evangelistic Global.
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-400 pt-8">
          © {new Date().getFullYear()} Ministry Evangelistic Global
        </p>
      </div>

      {/* LADO DERECHO: FORMULARIO DE ACCESO Y SELECTOR DE ROL */}
      <div className="p-6 md:p-12 flex items-center justify-center">
        <div className="w-full max-w-md bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-[#0B2249]">
              {modoRegistro ? "Crear nueva cuenta" : "Iniciar sesión"}
            </h2>
            <p className="text-xs text-slate-500">
              Selecciona tu perfil para ingresar a tu panel correspondiente:
            </p>
          </div>

          {/* SELECTOR DE LOS 3 ROLES (RF01, RF02, RF03) */}
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setRol("miembro")}
              className={`p-2.5 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 transition ${
                rol === "miembro"
                  ? "bg-[#0B2249] text-white border-[#0B2249]"
                  : "bg-slate-50 text-[#0B2249] border-slate-200"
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
                  ? "bg-[#0B2249] text-white border-[#0B2249]"
                  : "bg-slate-50 text-[#0B2249] border-slate-200"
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
                  ? "bg-[#0B2249] text-white border-[#0B2249]"
                  : "bg-slate-50 text-[#0B2249] border-slate-200"
              }`}
            >
              <ShieldCheck className="size-4" />
              <span>Admin</span>
            </button>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={manejarAcceso} className="space-y-3.5">
            {modoRegistro && (
              <div className="relative">
                <User className="size-4 text-slate-400 absolute left-3 top-3" />
                <input
                  required
                  type="text"
                  placeholder="Nombres y apellidos completos"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs"
                />
              </div>
            )}

            <div className="relative">
              <Mail className="size-4 text-slate-400 absolute left-3 top-3" />
              <input
                required
                type="email"
                placeholder="Correo electrónico"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs"
              />
            </div>

            <div className="relative">
              <Lock className="size-4 text-slate-400 absolute left-3 top-3" />
              <input
                required
                type="password"
                placeholder="Contraseña"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs"
              />
            </div>

            {/* CAMPO DE CÓDIGO EXCLUSIVO PARA ADMINISTRADOR (RF02) */}
            {rol === "admin" && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
                <label className="text-[11px] font-bold text-amber-900 block">
                  Código de Autorización de la Organización (RF02):
                </label>
                <input
                  required
                  type="password"
                  value={codigoAdmin}
                  onChange={(e) => setCodigoAdmin(e.target.value)}
                  placeholder="Ingresa código (prueba: MEG2026)"
                  className="w-full px-3 py-2 rounded-lg border border-amber-300 bg-white text-xs"
                />
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs py-2.5"
            >
              {modoRegistro ? "Registrarme e ingresar" : "Ingresar al panel"}
            </Button>
          </form>

          <div className="text-center pt-2 border-t">
            <button
              type="button"
              onClick={() => {
                setModoRegistro(!modoRegistro);
                setError("");
              }}
              className="text-xs text-[#0B2249] font-semibold hover:underline"
            >
              {modoRegistro
                ? "¿Ya tienes cuenta? Inicia sesión aquí"
                : "¿Aún no tienes cuenta? Regístrate aquí"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
