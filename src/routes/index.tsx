import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Calendar,
  MapPin,
  HeartHandshake,
  MessageSquareWarning,
  BookOpen,
  GraduationCap,
  Award,
  Sparkles,
  PlayCircle,
  ImagePlus,
  Clock,
  CheckCircle2,
  Users,
  HandCoins,
} from "lucide-react";
import { BrandMark } from "@/components/meg/BrandMark";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Formación | Ministry Evangelistic Global" },
      { name: "description", content: "Conoce los programas de formación cristiana y teológica de Ministry Evangelistic Global." },
      { property: "og:title", content: "Formación | Ministry Evangelistic Global" },
      { property: "og:description", content: "Conoce los programas de formación cristiana y teológica de Ministry Evangelistic Global." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});

const ESCUELAS_ECE = [
  {
    nombre: "1. Escuela de Vida Cristiana",
    precio: "$50.000 COP",
    duracion: "3 meses",
    detalle: "Fundamentos de la fe, identidad en Cristo y hábitos espirituales.",
  },
  {
    nombre: "2. Escuela de Servicio Cristiano",
    precio: "$50.000 COP",
    duracion: "3 meses",
    detalle: "Dones espirituales, trabajo en equipo y servicio en la iglesia.",
  },
  {
    nombre: "3. Escuela de Liderazgo Cristiano",
    precio: "$50.000 COP",
    duracion: "3 meses",
    detalle: "Formación de líderes, discipulado y multiplicación.",
  },
];

const NIVELES_ITEM = [
  {
    nivel: "1. Teología Básica",
    requisito: "Sin requisito previo",
    formato: "12 asignaturas · 4 videos por asignatura",
    asignaturas: [
      "01. Introducción a la Teología",
      "02. Teología Propia",
      "03. Cristología",
      "04. Neumatología",
      "05. Angelología",
      "06. Satanología",
      "07. Antropología",
      "08. Geografía Bíblica",
      "09. Bibliología",
      "10. Eclesiología",
      "11. Soteriología",
      "12. Hamartiología",
    ],
  },
  {
    nivel: "2. Teología Práctica",
    requisito: "Teología Básica",
    formato: "12 asignaturas · 4 videos por asignatura",
    asignaturas: [
      "01. Psicología Pastoral",
      "02. Escatología",
      "03. Religiología",
      "04. Ministerio Juvenil",
      "05. Historia de la Iglesia",
      "06. Evangelismo",
      "07. Pedagogía",
      "08. Misionología",
      "09. Homilética",
      "10. Hermenéutica",
      "11. Griego",
      "12. Estudio Bíblico Metódico",
    ],
  },
  {
    nivel: "3. Teología Ministerial",
    requisito: "Teología Práctica",
    formato: "12 asignaturas · 4 videos por asignatura",
    asignaturas: [
      "01. Teología Pastoral",
      "02. Filosofía y Lógica",
      "03. Hebreo",
      "04. Sociología",
      "05. Desarrollo Familiar",
      "06. Formación de Líderes",
      "07. Ética Cristiana",
      "08. Teología del Antiguo Testamento",
      "09. Teología del Nuevo Testamento",
      "10. Apologética",
      "11. Gramática y Redacción",
      "12. Teología de la Adoración",
    ],
  },
  {
    nivel: "4. Teología Máster",
    requisito: "Teología Ministerial",
    formato: "12 asignaturas · Posgrado",
    asignaturas: [
      "01. Teología Bibliotecaría",
      "02. Teología Heurística",
      "03. Teología Histórica I y II",
      "04. Derecho Eclesiástico",
      "05. Teología Especulativa",
      "06. Cosmovisión",
      "07. Métodos de Estudio Bíblico",
      "08. Teología Sexualidad",
      "09. Teología Pluralista",
      "10. Teología Mentora",
      "11. Teología Bioética",
      "12. Ministerio Social",
    ],
  },
  {
    nivel: "5. Teología de la Divinidad",
    requisito: "Teología Superior / Máster",
    formato: "12 asignaturas · Posgrado",
    asignaturas: [
      "01. Teología Mística",
      "02. Teología Exegética I y II",
      "03. Teología Investigativa",
      "04. Teología Diacrónica",
      "05. Teologías Comparadas",
      "06. Teología Contemporánea",
      "07. Teología Arqueológica",
      "08. Electiva I y II",
      "09. Teología Moral",
      "10. Teología de la Esperanza",
      "11. Teología Eclesial",
      "12. Investigativa",
    ],
  },
];

const DIPLOMADOS = [
  { nombre: "Escuela de Evangelistas", desc: "Formar Evangelistas con capacidad de predicar y hacer eventos evangelísticos." },
  { nombre: "Escuela Consejería Cristiana", desc: "Entrenar Consejeros Cristianos expertos para atender a personas que buscan ayuda." },
  { nombre: "Escuela de Pedagogía Infantil", desc: "Preparar educadores cristianos para levantar un ministerio de enseñanza a los niños." },
  { nombre: "Escuela de Oratoria (Hablar en Público)", desc: "Adiestrar en el arte de hablar bien en público y manejo de grupos." },
  { nombre: "Escuela de Eventos Futuros", desc: "Documentar de manera detallada los acontecimientos proféticos que anuncia la Biblia." },
  { nombre: "Escuela de Angelología", desc: "Instruir en el conocimiento de los seres angélicos y sus funciones espirituales." },
  { nombre: "Escuela de Micro-Teología", desc: "Entrenamiento intenso en las doctrinas más fundamentales de la Teología Cristiana." },
  { nombre: "Escuela de Liberación", desc: "Adoctrinar en el verdadero ministerio de la liberación y cómo ejercerlo bíblicamente." },
  { nombre: "Escuela de Ministerio Familiar", desc: "Empoderar líderes en el ministerio familiar con el objetivo de robustecer sus relaciones." },
  { nombre: "Escuela Mentor de Líderes", desc: "Establecer líderes en gestión y motivación de equipos con habilidad transformacional." },
  { nombre: "Escuela de Religiones", desc: "Explicar las religiones del mundo y el mundo de las religiones desde la Biblia." },
  { nombre: "Escuela de Sanidad Interior", desc: "Entrenar líderes que ayuden a las personas a sanar heridas emocionales del pasado." },
  { nombre: "Escuela de Dones Espirituales", desc: "Aprender más acerca de las manifestaciones del Espíritu Santo en el creyente." },
  { nombre: "Escuela Misionera", desc: "Formar personas en el campo misionero llevando el evangelio a diferentes culturas." },
  { nombre: "Escuela de Sanidad Sexual", desc: "Entrenar líderes en el tema de la sanidad sexual y la vida íntegra." },
];
function HomePage() {
  const [seccionActiva, setSeccionActiva] = useState<"ECE" | "ITEM" | "DIPLOMADOS">("ECE");
  const [escuelaElegida, setEscuelaElegida] = useState(ESCUELAS_ECE[0]!);
  const [nivelItemElegido, setNivelItemElegido] = useState(NIVELES_ITEM[0]!);
  const [diplomadoElegido, setDiplomadoElegido] = useState(DIPLOMADOS[0]!);
  const [pqrsEnviada, setPqrsEnviada] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
           <header className="sticky top-0 z-50 bg-[#0B2249] text-white shadow-md">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-end">
          <Link to="/login">
            <Button className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold">
              Ingresar / Registro
            </Button>
          </Link>
        </div>
      </header>

      <section className="bg-[#0B2249] text-white pt-4 pb-8 px-4 text-center">
        <div className="max-w-lg mx-auto space-y-3">
          <BrandMark className="h-32 w-32 mb-2" />
          <h1 className="text-2xl sm:text-3xl font-serif font-bold">
            Ministry Evangelistic Global

          </h1>
          <p className="text-xs sm:text-sm text-slate-200">
            Formación teológica, escuelas de crecimiento, eventos y acompañamiento espiritual.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-lg mx-auto w-full px-4 py-6 space-y-8">
        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Menú Principal
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Eventos", href: "#eventos", icon: Calendar },
              { label: "Encuentros", href: "#encuentros", icon: MapPin },
              { label: "PCI / ITEM", href: "#formacion", icon: GraduationCap },
              { label: "Diplomados", href: "#formacion", icon: Award },
              { label: "Conferencias", href: "#conferencias", icon: PlayCircle },
              { label: "Donaciones", href: "#donaciones", icon: HandCoins },
              { label: "Consejería", href: "#pqrs", icon: HeartHandshake },
              { label: "Peticiones", href: "#pqrs", icon: Users },
              { label: "PQRS", href: "#pqrs", icon: MessageSquareWarning },
            ].map((item) => {
              const Icono = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    if (item.label === "Diplomados") setSeccionActiva("DIPLOMADOS");
                    if (item.label === "PCI / ITEM") setSeccionActiva("ECE");
                  }}
                  className="aspect-square bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-between text-center hover:border-amber-500 transition overflow-hidden"
                >
                  <div className="flex-1 w-full rounded-xl bg-slate-100 flex flex-col items-center justify-center relative">
                    <Icono className="size-9 stroke-[2.2] text-[#0B2249]" />
                    <span className="text-[8px] text-slate-400 mt-0.5">Foto</span>
                  </div>
                  <span className="w-full mt-1.5 py-1 rounded bg-amber-500 text-slate-950 font-bold text-[10px] uppercase truncate">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        <section id="formacion" className="space-y-4">
          <h2 className="text-base font-bold text-[#0B2249]">
            Programas de Formación (PCI y Diplomados)
          </h2>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setSeccionActiva("ECE")}
              className={`py-2.5 px-2 rounded-xl font-bold text-xs border transition ${
                seccionActiva === "ECE"
                  ? "bg-[#0B2249] text-white border-[#0B2249]"
                  : "bg-white text-[#0B2249] border-slate-200"
              }`}
            >
              ECE (3 Escuelas)
            </button>
            <button
              type="button"
              onClick={() => setSeccionActiva("ITEM")}
              className={`py-2.5 px-2 rounded-xl font-bold text-xs border transition ${
                seccionActiva === "ITEM"
                  ? "bg-[#0B2249] text-white border-[#0B2249]"
                  : "bg-white text-[#0B2249] border-slate-200"
              }`}
            >
              ITEM (5 Niveles)
            </button>
            <button
              type="button"
              onClick={() => setSeccionActiva("DIPLOMADOS")}
              className={`py-2.5 px-2 rounded-xl font-bold text-xs border transition ${
                seccionActiva === "DIPLOMADOS"
                  ? "bg-[#0B2249] text-white border-[#0B2249]"
                  : "bg-white text-[#0B2249] border-slate-200"
              }`}
            >
              Diplomados (15)
            </button>
          </div>

          {seccionActiva === "ECE" && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-2.5">
                {ESCUELAS_ECE.map((esc) => {
                  const activa = escuelaElegida.nombre === esc.nombre;
                  return (
                    <button
                      key={esc.nombre}
                      type="button"
                      onClick={() => setEscuelaElegida(esc)}
                      className={`aspect-square p-2 rounded-2xl border flex flex-col items-center justify-between text-center transition ${
                        activa
                          ? "bg-[#0B2249] text-white border-[#0B2249]"
                          : "bg-white text-[#0B2249] border-slate-200"
                      }`}
                    >
                      <div className="flex-1 w-full rounded-xl bg-slate-100/80 flex flex-col items-center justify-center p-1">
                        <Sparkles className="size-7 text-[#0B2249]" />
                        <p className="text-[10px] font-bold text-[#0B2249] leading-tight mt-1">
                          {esc.nombre.replace(/^\d+\.\s*Escuela de\s*/i, "")}
                        </p>
                      </div>
                      <span className="w-full mt-1 py-0.5 rounded bg-emerald-600 text-white font-bold text-[9px]">
                        $50 mil · 3m
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-bold text-[#0B2249]">{escuelaElegida.nombre}</h3>
                  <span className="text-sm font-bold text-emerald-700 shrink-0">
                    {escuelaElegida.precio}
                  </span>
                </div>
                <p className="text-xs text-slate-600">{escuelaElegida.detalle}</p>
                <p className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Clock className="size-4 text-amber-500" /> Duración: {escuelaElegida.duracion}
                </p>
                <Link to="/login" className="block pt-1">
                  <Button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
                    Inscribirme a {escuelaElegida.nombre.replace(/^\d+\.\s*/, "")}
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {seccionActiva === "ITEM" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {NIVELES_ITEM.map((niv) => {
                  const activo = nivelItemElegido.nivel === niv.nivel;
                  return (
                    <button
                      key={niv.nivel}
                      type="button"
                      onClick={() => setNivelItemElegido(niv)}
                      className={`p-3 rounded-2xl border text-left flex flex-col justify-between gap-2 transition ${
                        activo
                          ? "bg-[#0B2249] text-white border-[#0B2249]"
                          : "bg-white text-slate-800 border-slate-200"
                      }`}
                    >
                      <div className="w-full h-14 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 text-[10px] gap-1">
                        <ImagePlus className="size-4 text-[#0B2249]" /> Foto nivel
                      </div>
                      <p className="text-xs font-bold leading-snug">{niv.nivel}</p>
                    </button>
                  );
                })}
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <div>
                  <h3 className="font-bold text-[#0B2249]">{nivelItemElegido.nivel}</h3>
                  <p className="text-xs text-amber-700 font-medium">
                    {nivelItemElegido.formato} · Requisito: {nivelItemElegido.requisito}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2 border-t">
                  {nivelItemElegido.asignaturas.map((asig) => (
                    <p key={asig} className="text-xs text-slate-700 flex items-center gap-1.5">
                      <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />
                      <span>{asig}</span>
                    </p>
                  ))}
                </div>
                <Link to="/login" className="block pt-2">
                  <Button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
                    Matricularme en {nivelItemElegido.nivel}
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {seccionActiva === "DIPLOMADOS" && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-2.5">
                {DIPLOMADOS.map((dip) => {
                  const activo = diplomadoElegido.nombre === dip.nombre;
                  return (
                    <button
                      key={dip.nombre}
                      type="button"
                      onClick={() => setDiplomadoElegido(dip)}
                      className={`aspect-square p-2 rounded-2xl border flex flex-col items-center justify-between text-center transition ${
                        activo
                          ? "bg-[#0B2249] text-white border-[#0B2249]"
                          : "bg-white text-[#0B2249] border-slate-200"
                      }`}
                    >
                      <div className="flex-1 w-full rounded-xl bg-slate-100 flex flex-col items-center justify-center text-slate-400">
                        <BookOpen className="size-6 text-[#0B2249]" />
                        <span className="text-[8px]">Foto</span>
                      </div>
                      <span className="w-full mt-1 py-0.5 px-1 rounded bg-amber-500 text-slate-950 font-bold text-[9px] leading-tight line-clamp-2">
                        {dip.nombre.replace(/^Escuela (de )?/i, "")}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <h3 className="font-bold text-[#0B2249]">{diplomadoElegido.nombre}</h3>
                <p className="text-xs text-slate-600">{diplomadoElegido.desc}</p>
                <Link to="/login" className="block pt-1">
                  <Button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs">
                    Inscribirme a este Diplomado
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </section>

        <section id="eventos" className="space-y-3">
          <h2 className="text-base font-bold text-[#0B2249]">Próximos Eventos</h2>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="h-36 bg-slate-200 flex flex-col items-center justify-center text-slate-500 text-xs gap-1">
              <ImagePlus className="size-8 text-[#0B2249]" />
              <span>Espacio para Foto del Evento</span>
            </div>
            <div className="p-4 space-y-2">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-[#0B2249]">Congreso de Fe y Propósito</h3>
                <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                  Entrada Libre
                </span>
              </div>
              <p className="text-xs text-slate-600">
                <strong>Día y Hora:</strong> Sábado · 9:00 AM · <strong>Lugar:</strong> Auditorio Principal MEG
              </p>
              <Link to="/login" className="block pt-1">
                <Button size="sm" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold">
                  Inscribirme al Evento
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section id="encuentros" className="space-y-3">
          <h2 className="text-base font-bold text-[#0B2249]">Puntos de Encuentro</h2>
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1.5 text-xs text-slate-700">
            <div className="flex justify-between items-center border-b pb-2 mb-2">
              <span className="font-bold text-sm text-[#0B2249]">Punto de Encuentro #01</span>
              <span className="bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded">Miércoles · 7:00 PM</span>
            </div>
            <p><strong>Dirección:</strong> Sede Itagüí / Sector Centro</p>
            <p><strong>Líder:</strong> Pastor Fredy Velásquez</p>
            <p><strong>Anfitriona:</strong> Familia Anfitriona</p>
            <p><strong>Maestr@ de Niños:</strong> Ministerio Infantil MEG</p>
          </div>
        </section>

        <section id="conferencias" className="grid sm:grid-cols-2 gap-3">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <h3 className="font-bold text-sm text-[#0B2249] flex items-center gap-1.5">
              <PlayCircle className="size-5 text-red-600" /> Conferencias y Prédicas
            </h3>
            <p className="text-xs text-slate-600">
              Mira nuestras enseñanzas y transmisiones en nuestro canal oficial de YouTube.
            </p>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="block">
              <Button size="sm" variant="outline" className="w-full border-red-600 text-red-600 hover:bg-red-50">
                Ver en YouTube
              </Button>
            </a>
          </div>

          <div id="donaciones" className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <h3 className="font-bold text-sm text-[#0B2249] flex items-center gap-1.5">
              <HandCoins className="size-5 text-emerald-600" /> Donaciones y Ofrendas
            </h3>
            <p className="text-xs text-slate-600">
              Apoya la obra mediante transferencia bancaria o solicita recolección de ofrenda.
            </p>
            <Link to="/login" className="block">
              <Button size="sm" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                Ofrendar / Solicitar visita
              </Button>
            </Link>
          </div>
        </section>

        <section id="pqrs" className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <h2 className="text-base font-bold text-[#0B2249]">
            Consejería, Peticiones de Oración o PQRS
          </h2>
          <p className="text-xs text-slate-500">
            Elige el motivo, deja tus datos de contacto y nuestro equipo te atenderá.
          </p>

          {pqrsEnviada ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
              ¡Recibido! Hemos registrado tu solicitud y nos pondremos en contacto contigo.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPqrsEnviada(true);
              }}
              className="space-y-2.5"
            >
              <select className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white">
                <option value="consejeria">Solicitud de Consejería (Indicar tema)</option>
                <option value="peticion">Motivo de Oración / Petición</option>
                <option value="pqrs">PQRS (Petición, Queja, Reclamo o Sugerencia)</option>
              </select>
              <input
                required
                type="text"
                placeholder="Tu nombre completo"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
              <input
                required
                type="tel"
                placeholder="Tu número de celular / WhatsApp"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
              <textarea
                required
                rows={3}
                placeholder="Escribe el tema de consejería, tu motivo de oración o tu mensaje..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
              <Button type="submit" className="w-full bg-[#0B2249] hover:bg-[#14356e] text-white font-semibold text-xs">
                Enviar solicitud
              </Button>
            </form>
          )}
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-400 text-center py-5 text-xs">
        © {new Date().getFullYear()} Ministry Evangelistic Global
      </footer>
    </div>
  );
}
