import { useState } from "react";
import { Button } from "@/components/ui/button";
import { celularRecuperacionSchema, codigoSmsSchema, enviarCodigoCelular, verificarCodigoCelular, correoRecuperacionSchema, enviarRecuperacion } from "@/lib/recuperacion";

import { destinoDeSesion } from "@/lib/acceso";
import type { Pantalla } from "@/lib/reglas";

export function RecuperarContrasena({ volver, acceder }: { volver: () => void; acceder: (destino: Pantalla) => Promise<void> }) {
  const [metodo, setMetodo] = useState<"correo" | "celular">("correo");
  const [celular, setCelular] = useState("");
  const [codigo, setCodigo] = useState("");
  const [codigoEnviado, setCodigoEnviado] = useState(false);
  const [correo, setCorreo] = useState("");
  const [pendiente, setPendiente] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState("");
  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const datos = correoRecuperacionSchema.safeParse(correo);
    if (!datos.success) { setError("Escribe un correo válido"); return; }
    setPendiente(true);
    try { await enviarRecuperacion(datos.data, window.location.origin); setEnviado(true); }
    catch (e) { setError(e instanceof Error ? e.message : "No pudimos enviar el enlace. Inténtalo de nuevo."); }
    finally { setPendiente(false); }
  }
  async function enviarSms(e: React.FormEvent) {
    e.preventDefault(); setError("");
    const numero = celularRecuperacionSchema.safeParse(celular);
    if (!numero.success) { setError(numero.error.issues[0]?.message ?? "Revisa tu celular"); return; }
    if (codigoEnviado && !codigoSmsSchema.safeParse(codigo).success) { setError("Escribe el código de 6 dígitos"); return; }
    setPendiente(true);
    try {
      if (codigoEnviado) { await verificarCodigoCelular(numero.data, codigo); await acceder(await destinoDeSesion()); }
      else { await enviarCodigoCelular(numero.data); setCodigoEnviado(true); }
    } catch (e) { setError(e instanceof Error ? e.message : "No pudimos recuperar el acceso."); }
    finally { setPendiente(false); }
  }
  return <div className="space-y-4">
    <h2 className="text-2xl font-bold text-brand">Recuperar contraseña</h2>
    <p className="text-sm text-muted-foreground">Para miembros, consejeros y administradores. Elige un enlace por correo para cambiar tu contraseña, o un código por celular para acceder sin contraseña.</p>
    <div className="grid grid-cols-2 gap-2">
      <Button type="button" variant={metodo === "correo" ? "default" : "outline"} disabled={pendiente} onClick={() => { setMetodo("correo"); setError(""); }}>Por correo</Button>
      <Button type="button" variant={metodo === "celular" ? "default" : "outline"} disabled={pendiente} onClick={() => { setMetodo("celular"); setError(""); }}>Por celular</Button>
    </div>
    {metodo === "celular" ? <form onSubmit={enviarSms} className="space-y-3">
      <p className="text-xs text-muted-foreground">Recupera el acceso con un código al celular verificado de tu cuenta, sin crear otra cuenta. El envío necesita SMS habilitados; por ahora puedes usar el correo.</p>
      <label htmlFor="celular-recuperacion" className="block text-sm font-medium">Celular verificado</label>
      <input id="celular-recuperacion" type="tel" required autoComplete="tel" placeholder="+573001234567" readOnly={codigoEnviado} value={celular} onChange={(e) => setCelular(e.target.value)} className="w-full rounded-xl border border-input px-3 py-2.5 text-sm" />
      {codigoEnviado && <><p role="status" className="text-sm">Código enviado. Revisa los mensajes de tu celular.</p><label htmlFor="codigo-recuperacion" className="block text-sm font-medium">Código recibido por SMS</label><input id="codigo-recuperacion" required inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={codigo} onChange={(e) => setCodigo(e.target.value)} className="w-full rounded-xl border border-input px-3 py-2.5 text-sm" /></>}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <Button disabled={pendiente} type="submit" className="w-full">{pendiente ? "Procesando…" : codigoEnviado ? "Verificar código y acceder" : "Enviar código al celular"}</Button>
      {codigoEnviado && <button type="button" disabled={pendiente} onClick={() => { setCodigoEnviado(false); setCodigo(""); setError(""); }} className="text-xs text-brand hover:underline">Cambiar celular o solicitar otro código</button>}
    </form> : enviado ? <div role="status" className="rounded-xl bg-accent p-4 text-sm text-accent-foreground">Si existe una cuenta con ese correo, recibirás un enlace para cambiar tu contraseña. Revisa también el correo no deseado.</div> :
      <form onSubmit={enviar} className="space-y-3">
        <label htmlFor="correo-recuperacion" className="block text-sm font-medium">Correo de tu cuenta</label>
        <input id="correo-recuperacion" required type="email" autoComplete="email" value={correo} onChange={(e) => setCorreo(e.target.value)} className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm" />
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button type="submit" disabled={pendiente} className="w-full">{pendiente ? "Enviando enlace…" : "Enviar enlace al correo"}</Button>
      </form>}
    <button type="button" disabled={pendiente} onClick={volver} className="text-sm font-semibold text-brand hover:underline">Volver a iniciar sesión</button>
  </div>;
}
