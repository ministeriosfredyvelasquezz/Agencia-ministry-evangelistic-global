import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { nuevaContrasenaSchema, validarEnlaceRecuperacion, guardarNuevaContrasena } from "@/lib/recuperacion";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [
    { title: "Nueva contraseña | Ministry Evangelistic Global" },
    { name: "description", content: "Recupera tu acceso a Ministry Evangelistic Global." },
    { property: "og:title", content: "Nueva contraseña | MEG" },
    { property: "og:description", content: "Recupera tu acceso a Ministry Evangelistic Global." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: NuevaContrasena,
});

function NuevaContrasena() {
  const queryClient = useQueryClient();
  const [estado, setEstado] = useState<"comprobando" | "valido" | "invalido" | "guardado">("comprobando");
  const [contrasena, setContrasena] = useState("");
  const [confirmacion, setConfirmacion] = useState("");
  const [error, setError] = useState("");
  const [pendiente, setPendiente] = useState(false);
  useEffect(() => {
    let activo = true;
    const hash = window.location.hash;
    void validarEnlaceRecuperacion(hash).then((valido) => {
      if (activo) setEstado(valido ? "valido" : "invalido");
    }).catch(() => { if (activo) setEstado("invalido"); });
    return () => { activo = false; };
  }, []);
  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    if (estado !== "valido") return;
    setError("");
    const datos = nuevaContrasenaSchema.safeParse({ contrasena, confirmacion });
    if (!datos.success) { setError(datos.error.issues[0]?.message ?? "Revisa tu contraseña"); return; }
    setPendiente(true);
    try {
      await guardarNuevaContrasena(datos.data);
      await queryClient.cancelQueries();
      queryClient.clear();
      await supabase().auth.signOut({ scope: "local" });
      setContrasena(""); setConfirmacion(""); setEstado("guardado");
    } catch (e) { setError(e instanceof Error ? e.message : "No pudimos cambiar la contraseña."); }
    finally { setPendiente(false); }
  }
  return <main className="flex min-h-screen items-center justify-center bg-muted px-4 py-10">
    <div className="w-full max-w-md space-y-5 rounded-2xl border border-border bg-card p-6 shadow-soft">
      <h1 className="text-2xl font-bold text-brand">Establecer nueva contraseña</h1>
      {estado === "comprobando" && <p role="status">Comprobando enlace…</p>}
      {estado === "invalido" && <p role="alert" className="text-sm text-destructive">El enlace no es válido o ha vencido. Vuelve a iniciar sesión y solicita un nuevo enlace en «¿Olvidaste tu contraseña?».</p>}
      {estado === "guardado" && <p role="status" className="text-sm">Tu contraseña se actualizó. Inicia sesión con tu nueva contraseña.</p>}
      {estado === "valido" && <form onSubmit={guardar} className="space-y-4">
        <div><label htmlFor="nueva-clave" className="mb-1 block text-sm font-medium">Nueva contraseña</label><input id="nueva-clave" type="password" autoComplete="new-password" minLength={8} maxLength={72} required value={contrasena} onChange={(e) => setContrasena(e.target.value)} className="w-full rounded-xl border border-input px-3 py-2.5" /><p className="mt-1 text-xs text-muted-foreground">Mínimo 8 caracteres.</p></div>
        <div><label htmlFor="confirmar-clave" className="mb-1 block text-sm font-medium">Confirmar nueva contraseña</label><input id="confirmar-clave" type="password" autoComplete="new-password" required value={confirmacion} onChange={(e) => setConfirmacion(e.target.value)} className="w-full rounded-xl border border-input px-3 py-2.5" /></div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button disabled={pendiente} type="submit" className="w-full">{pendiente ? "Guardando…" : "Guardar nueva contraseña"}</Button>
      </form>}
      <Link to="/login" className="inline-block text-sm font-semibold text-brand hover:underline">Volver a iniciar sesión</Link>
    </div>
  </main>;
}
