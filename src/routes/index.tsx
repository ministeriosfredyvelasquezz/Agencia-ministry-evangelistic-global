import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { BrandMark } from "@/components/meg/BrandMark";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { loginSchema, registroSchema, ROLES, type Rol } from "@/lib/registro";

const DESCRIPTION =
  "Ingresa o crea tu cuenta en Ministry Evangelistic Global: eventos, programas de crecimiento, consejería y comunidad.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ministry Evangelistic Global — Ingreso" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Ministry Evangelistic Global" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PENDIENTE = "Las cuentas se activarán cuando conectemos la base de datos.";

type Errores = Record<string, string>;

function erroresDe(issues: readonly { path: PropertyKey[]; message: string }[]): Errores {
  const out: Errores = {};
  for (const i of issues) {
    const k = String(i.path[0] ?? "");
    if (!(k in out)) out[k] = i.message;
  }
  return out;
}

function Campo({
  id,
  label,
  error,
  ...props
}: { id: string; label: string; error?: string | undefined } & React.ComponentProps<typeof Input>) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} aria-invalid={error ? true : undefined} className="h-11" {...props} />
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}

function LoginForm() {
  const [errores, setErrores] = useState<Errores>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const r = loginSchema.safeParse({
      correo: String(f.get("login-correo") ?? ""),
      contrasena: String(f.get("login-contrasena") ?? ""),
    });
    if (!r.success) {
      const m = erroresDe(r.error.issues);
      setErrores({ "login-correo": m["correo"] ?? "", "login-contrasena": m["contrasena"] ?? "" });
      return;
    }
    setErrores({});
    toast.info(PENDIENTE);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Campo
        id="login-correo"
        label="Correo"
        type="email"
        autoComplete="email"
        placeholder="tucorreo@ejemplo.com"
        error={errores["login-correo"] || undefined}
      />
      <Campo
        id="login-contrasena"
        label="Contraseña"
        type="password"
        autoComplete="current-password"
        error={errores["login-contrasena"] || undefined}
      />
      <Button type="submit" size="lg" className="h-12 w-full text-base font-semibold shadow-gold">
        Ingresar
      </Button>
    </form>
  );
}

function RegistroForm() {
  const [rol, setRol] = useState<Rol>("miembro");
  const [errores, setErrores] = useState<Errores>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "");
    const r = registroSchema.safeParse({
      nombre: v("nombre"),
      apellido: v("apellido"),
      correo: v("correo"),
      telefono: v("telefono"),
      vocacion: v("vocacion"),
      contrasena: v("contrasena"),
      rol,
      codigoOrganizacion: v("codigoOrganizacion"),
    });
    if (!r.success) {
      setErrores(erroresDe(r.error.issues));
      return;
    }
    setErrores({});
    toast.info(PENDIENTE);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Campo id="nombre" label="Nombres" autoComplete="given-name" error={errores["nombre"]} />
        <Campo id="apellido" label="Apellidos" autoComplete="family-name" error={errores["apellido"]} />
      </div>
      <Campo id="correo" label="Email" type="email" autoComplete="email" error={errores["correo"]} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Campo id="telefono" label="Celular" type="tel" autoComplete="tel" error={errores["telefono"]} />
        <Campo id="vocacion" label="Vocación" error={errores["vocacion"]} />
      </div>
      <Campo
        id="contrasena"
        label="Contraseña"
        type="password"
        autoComplete="new-password"
        error={errores["contrasena"]}
      />

      <fieldset className="space-y-1.5">
        <legend className="text-sm font-medium">Tipo de usuario</legend>
        <div className="grid grid-cols-3 gap-2">
          {ROLES.map((r) => (
            <button
              key={r.value}
              type="button"
              aria-pressed={rol === r.value}
              onClick={() => setRol(r.value)}
              className="h-11 rounded-lg border border-input bg-background px-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-brand-foreground"
            >
              {r.label}
            </button>
          ))}
        </div>
      </fieldset>

      {rol === "admin" ? (
        <div className="rounded-lg bg-accent p-3">
          <Campo
            id="codigoOrganizacion"
            label="Código de Organización"
            autoComplete="off"
            required
            error={errores["codigoOrganizacion"]}
          />
        </div>
      ) : null}

      <Button type="submit" size="lg" className="h-12 w-full text-base font-semibold shadow-gold">
        Crear mi cuenta
      </Button>
    </form>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <section className="bg-brand-gradient relative overflow-hidden px-6 pt-10 pb-16 text-brand-foreground lg:flex lg:flex-col lg:justify-between lg:p-14">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 size-80 rounded-full border border-gold/30"
        />
        <div
          aria-hidden="true"
          className="absolute -right-10 -bottom-32 size-96 rounded-full border border-gold/20"
        />
        <div className="relative flex items-center gap-3">
          <BrandMark className="size-11 rounded-2xl ring-1 ring-gold/40" />
          <span className="text-sm font-semibold tracking-wide uppercase text-gold">MEG</span>
        </div>
        <div className="relative mt-10 max-w-md lg:mt-0">
          <h1 className="text-4xl leading-tight font-semibold text-balance lg:text-5xl">
            Ministry Evangelistic Global
          </h1>
          <p className="mt-4 text-base text-brand-foreground/80 lg:text-lg">
            Bienvenido a casa. Un lugar para crecer en la fe, formarte y caminar acompañado.
          </p>
        </div>
        <p className="relative hidden text-sm text-brand-foreground/60 lg:block">
          Eventos · Programas de Crecimiento Integral · Consejería
        </p>
      </section>

      <section className="relative -mt-8 rounded-t-3xl bg-background px-5 pt-8 pb-12 lg:mt-0 lg:flex lg:items-center lg:justify-center lg:rounded-none lg:p-14">
        <div className="mx-auto w-full max-w-md">
          <Tabs defaultValue="ingreso">
            <TabsList className="grid h-12 w-full grid-cols-2">
              <TabsTrigger value="ingreso" className="h-10">
                Iniciar sesión
              </TabsTrigger>
              <TabsTrigger value="registro" className="h-10">
                Crea tu cuenta
              </TabsTrigger>
            </TabsList>
            <TabsContent value="ingreso" className="mt-6">
              <h2 className="text-2xl font-semibold">Qué bueno verte de nuevo</h2>
              <p className="mt-1 mb-6 text-sm text-muted-foreground">
                Ingresa con tu correo y contraseña.
              </p>
              <LoginForm />
            </TabsContent>
            <TabsContent value="registro" className="mt-6">
              <h2 className="text-2xl font-semibold">Únete a la comunidad</h2>
              <p className="mt-1 mb-6 text-sm text-muted-foreground">
                Completa tus datos para crear tu cuenta.
              </p>
              <RegistroForm />
            </TabsContent>
          </Tabs>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            <Link to="/panel" className="font-medium text-brand underline underline-offset-4">
              Ver el panel del miembro (vista previa)
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
