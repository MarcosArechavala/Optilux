"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Glasses,
  Cloud,
  FileCheck2,
  MessageCircle,
  ClipboardList,
  Receipt,
  Barcode,
  HeartHandshake,
  Truck,
  PlayCircle,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  Menu,
  X,
  Sparkles,
  TrendingUp,
  Clock,
  Building2,
  LogIn,
  Send,
} from "lucide-react";
import { VideoDemoModal, type VideoModalData } from "./VideoDemoModal";

// Configurá aquí tu número de WhatsApp comercial (formato internacional sin + ni espacios)
const WHATSAPP_NUMBER = "5491100000000";
const WHATSAPP_DEFAULT_MSG =
  "Hola equipo de OptiLux, quiero conocer más sobre el software para mi óptica y coordinar una demo.";

// Reemplazá estos IDs de YouTube por tus propios videos reales de demostración
const YOUTUBE_DEMOS: Record<"afip" | "whatsapp", VideoModalData> = {
  afip: {
    id: "afip",
    badge: "Ejemplo en Video · Facturación AFIP",
    title: "Factura Electrónica AFIP en menos de 10 segundos",
    subtitle:
      "Mirá cómo emitir Facturas A, B o C con CAE automático directamente desde el cotizador de mostrador.",
    youtubeId: "dQw4w9WgXcQ", // Reemplazar con ID de YouTube real de Factura Electrónica
    highlights: [
      "Conexión directa con WebServices de AFIP / ARCA",
      "Generación de PDF y envío inmediato al cliente",
      "Impacto automático en Caja Diaria y Libro IVA",
    ],
  },
  whatsapp: {
    id: "whatsapp",
    badge: "Ejemplo en Video · WhatsApp Integrado",
    title: "Avisos por WhatsApp directo al celular del paciente",
    subtitle:
      "Enviá notificaciones de trabajos listos, presupuestos y recordatorios de control sin copiar teléfonos.",
    youtubeId: "dQw4w9WgXcQ", // Reemplazar con ID de YouTube real de WhatsApp
    highlights: [
      "Un clic desde el tablero de Taller cuando el lente está listo",
      "Plantillas personalizadas con el nombre de tu óptica",
      "Reduce llamadas al mostrador y acelera el retiro",
    ],
  },
};

type CategoryId = "all" | "afip" | "clinica" | "comunicacion" | "stock";

interface FeatureItem {
  id: string;
  number: string;
  category: Exclude<CategoryId, "all">;
  categoryLabel: string;
  title: string;
  benefit: string;
  bullets: string[];
  icon: React.ComponentType<{ className?: string }>;
  accentClass: string;
  videoKey?: "afip" | "whatsapp";
}

const CATEGORIES: { id: CategoryId; label: string; count: number }[] = [
  { id: "all", label: "Todas las funciones", count: 8 },
  { id: "afip", label: "AFIP y Contabilidad", count: 2 },
  { id: "clinica", label: "Nube y Clínica", count: 2 },
  { id: "comunicacion", label: "WhatsApp y Clientes", count: 2 },
  { id: "stock", label: "Stock y Proveedores", count: 2 },
];

const FEATURES: FeatureItem[] = [
  {
    id: "cloud",
    number: "01",
    category: "clinica",
    categoryLabel: "Nube y Seguridad",
    title: "Datos 100% en la Nube",
    benefit:
      "Olvidate de perder historias clínicas o facturas si se rompe una PC. Tu óptica está respaldada y disponible desde cualquier lugar.",
    bullets: [
      "Backups automáticos diarios y acceso cifrado",
      "Consultá ventas y recetas desde PC, tablet o celular",
      "Multi-sucursal en tiempo real sin servidores locales",
    ],
    icon: Cloud,
    accentClass: "bg-sky-50 text-sky-600 border-sky-100",
  },
  {
    id: "afip",
    number: "02",
    category: "afip",
    categoryLabel: "AFIP / ARCA",
    title: "Factura Electrónica (AFIP)",
    benefit:
      "Facturá en el mostrador en segundos sin entrar a la web de AFIP ni cargar dos veces los mismos datos.",
    bullets: [
      "Facturas A, B, C y Notas de Crédito con CAE al instante",
      "Cálculo automático de señas, saldos y obras sociales",
      "Comprobante listo para imprimir o enviar por WhatsApp",
    ],
    icon: FileCheck2,
    accentClass: "bg-indigo-50 text-indigo-600 border-indigo-100",
    videoKey: "afip",
  },
  {
    id: "whatsapp",
    number: "03",
    category: "comunicacion",
    categoryLabel: "Comunicación Directa",
    title: "Comunicación vía WhatsApp",
    benefit:
      "Avisale al paciente que sus anteojos están listos con un solo clic desde OptiLux, sin agendar contactos en el celular.",
    bullets: [
      "Mensajes prearmados de trabajo listo, saldo y horarios",
      "Envío de presupuestos y recordatorios de retiro",
      "Menos llamados consultando el estado del pedido",
    ],
    icon: MessageCircle,
    accentClass: "bg-emerald-50 text-emerald-600 border-emerald-100",
    videoKey: "whatsapp",
  },
  {
    id: "rx-kanban",
    number: "04",
    category: "clinica",
    categoryLabel: "Clínica y Taller",
    title: "Historia Clínica Rx y Taller Kanban",
    benefit:
      "Digitalizá cada receta oftalmológica y seguí el estado de cada anteojo desde la seña hasta la entrega final.",
    bullets: [
      "Grilla clínica completa OD/OI (Esf, Cil, Eje, Add, DP, Alt)",
      "Adjuntá foto o PDF de la receta médica en la ficha",
      "Tablero visual de taller para detectar demoras a tiempo",
    ],
    icon: ClipboardList,
    accentClass: "bg-cyan-50 text-cyan-600 border-cyan-100",
  },
  {
    id: "citi",
    number: "05",
    category: "afip",
    categoryLabel: "Contabilidad Argentina",
    title: "IVA Compras (CITI Compras AFIP)",
    benefit:
      "Ahorrale horas a tu estudio contable con un registro de compras ordenado y 100% compatible con normativas vigentes.",
    bullets: [
      "Exportación lista para CITI Compras / Libro IVA Digital",
      "Compatible con los principales sistemas contables del país",
      "Control de facturas de laboratorios y proveedores",
    ],
    icon: Receipt,
    accentClass: "bg-violet-50 text-violet-600 border-violet-100",
  },
  {
    id: "stock",
    number: "06",
    category: "stock",
    categoryLabel: "Inventario Inteligente",
    title: "Gestión de Stock y Etiquetas",
    benefit:
      "Controlá cada armazón con códigos de barra propios y detectá desvíos de precios antes de perder margen.",
    bullets: [
      "Emisión e impresión de etiquetas con código de barra",
      "Análisis estadístico de desvío de precios y rentabilidad",
      "Alertas de stock crítico y valuación actualizada en USD/ARS",
    ],
    icon: Barcode,
    accentClass: "bg-amber-50 text-amber-600 border-amber-100",
  },
  {
    id: "fidelizacion",
    number: "07",
    category: "comunicacion",
    categoryLabel: "Crecimiento",
    title: "Fidelización de Clientes",
    benefit:
      "Convertí cada venta en un paciente de por vida con herramientas pensadas para generar recompra constante.",
    bullets: [
      "Recordatorios automáticos de control visual y renovación",
      "Historial completo de armazones, graduaciones y gustos",
      "Campañas segmentadas para clientes inactivos o lentes de sol",
    ],
    icon: HeartHandshake,
    accentClass: "bg-rose-50 text-rose-600 border-rose-100",
  },
  {
    id: "proveedores",
    number: "08",
    category: "stock",
    categoryLabel: "Automatización",
    title: "Integración con Proveedores",
    benefit:
      "Dejá de actualizar precios a mano. Conectá tu óptica con proveedores para mantener tus listas al día y agilizar pedidos.",
    bullets: [
      "Actualización ágil de listas de precios de cristales y marcas",
      "Gestión centralizada de órdenes enviadas a laboratorios",
      "Seguimiento de tiempos de entrega por proveedor",
    ],
    icon: Truck,
    accentClass: "bg-teal-50 text-teal-600 border-teal-100",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Atendé y cotizá en segundos",
    desc: "Cargás la receta Rx, escaneás el código de barra del armazón y calculás el presupuesto con obra social o cuotas al instante.",
  },
  {
    step: "02",
    title: "Facturá en AFIP con 1 clic",
    desc: "Emitís el comprobante electrónico oficial con CAE, registrás la seña en caja y enviás la orden al taller sin doble carga.",
  },
  {
    step: "03",
    title: "Avisá por WhatsApp y fidelizá",
    desc: "Cuando el anteojo pasa control de calidad, notificás al paciente por WhatsApp y agendás su próximo control anual.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Antes perdíamos media tarde pasando facturas a planillas para el contador. Con OptiLux emitimos AFIP en el acto y el CITI Compras sale listo.",
    author: "Martín Ferreyra",
    role: "Dueño · Óptica Visión Sur (CABA)",
  },
  {
    quote:
      "El aviso por WhatsApp desde el tablero nos redujo muchísimo los llamados. Los pacientes valoran que les avisemos apenas el anteojo está listo.",
    author: "Carolina Pellegrini",
    role: "Directora Técnica · Centro Óptico Nova (Córdoba)",
  },
  {
    quote:
      "Etiquetar todos los armazones con código de barra y ver los desvíos de precios nos permitió ordenar el stock en menos de dos semanas.",
    author: "Diego Salgado",
    role: "Administrador · Grupo Óptico Litoral (Rosario)",
  },
];

export function OptiLuxLanding() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [activeVideo, setActiveVideo] = useState<VideoModalData | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Estado del formulario de solicitud de demo
  const [name, setName] = useState("");
  const [opticaName, setOpticaName] = useState("");
  const [phone, setPhone] = useState("");
  const [branches, setBranches] = useState("1 sucursal");
  const [submitted, setSubmitted] = useState(false);

  const visibleFeatures =
    activeCategory === "all"
      ? FEATURES
      : FEATURES.filter((f) => f.category === activeCategory);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_DEFAULT_MSG
  )}`;

  const scrollToDemo = () => {
    setMobileMenuOpen(false);
    const el = document.getElementById("solicitar-demo");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const buildPersonalizedWhatsApp = () => {
    const text = `Hola OptiLux! Soy ${name || "un interesado"} de ${
      opticaName || "mi óptica"
    } (${branches}). Mi WhatsApp es ${phone || "este número"} y quiero solicitar una demo personalizada.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="landing-light min-h-screen bg-slate-50 text-slate-900 pb-20 md:pb-0 selection:bg-sky-100 selection:text-sky-900">
      {/* ─── NAVBAR STICKY ─────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-600 to-cyan-500 text-white flex items-center justify-center shadow-sm">
              <Glasses className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-slate-900 block leading-none">
                OptiLux <span className="text-sky-600">PRO</span>
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                Software para Ópticas · AR
              </span>
            </div>
          </a>

          {/* Nav Desktop */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#funcionalidades" className="hover:text-sky-600 transition">
              Funcionalidades
            </a>
            <a href="#como-funciona" className="hover:text-sky-600 transition">
              Cómo funciona
            </a>
            <a href="#testimonios" className="hover:text-sky-600 transition">
              Ópticas
            </a>
            <a href="#solicitar-demo" className="hover:text-sky-600 transition">
              Contacto
            </a>
          </nav>

          {/* CTAs Desktop */}
          <div className="hidden md:flex items-center gap-2.5">
            <Link
              href="/login"
              className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition"
            >
              <LogIn className="w-4 h-4 text-sky-600" />
              Probar Demo en Vivo
            </Link>
            <button
              type="button"
              onClick={scrollToDemo}
              className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold shadow-sm transition active:scale-[0.98]"
            >
              Solicitar Demo
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Botón Menú Móvil */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Abrir menú de navegación"
            className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Menú desplegable Móvil */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2 shadow-lg">
            <a
              href="#funcionalidades"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl text-base font-medium text-slate-800 hover:bg-slate-100"
            >
              Funcionalidades (8)
            </a>
            <a
              href="#como-funciona"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl text-base font-medium text-slate-800 hover:bg-slate-100"
            >
              Cómo funciona
            </a>
            <a
              href="#testimonios"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-xl text-base font-medium text-slate-800 hover:bg-slate-100"
            >
              Ópticas que confían
            </a>
            <div className="pt-2 border-t border-slate-100 grid grid-cols-1 gap-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold text-sm"
              >
                <LogIn className="w-4 h-4 text-sky-600" />
                Ingresar / Probar Demo ERP
              </Link>
              <button
                type="button"
                onClick={scrollToDemo}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 text-white font-semibold text-sm"
              >
                Solicitar Demo Gratis
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ─── HERO SECTION ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-sky-50/40 to-slate-50 pt-10 pb-14 sm:pt-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Columna Izquierda: Propuesta de Valor */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-sky-800 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                Software 100% en la nube para ópticas en Argentina
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                Gestioná tu óptica en la nube,{" "}
                <span className="text-sky-600">sin complicaciones con AFIP</span>{" "}
                ni planillas
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Unificá historias clínicas, <strong>Factura Electrónica AFIP</strong>,
                avisos por <strong>WhatsApp</strong>, stock con códigos de barra,
                CITI Compras y proveedores en una plataforma rápida y fácil de usar
                desde el mostrador o tu celular.
              </p>

              {/* CTAs Principales (Mobile-First >= 48px) */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  onClick={scrollToDemo}
                  className="min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-base shadow-lg shadow-sky-600/20 transition active:scale-[0.98]"
                >
                  Solicitar Demo Gratis
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base shadow-lg shadow-emerald-600/15 transition active:scale-[0.98]"
                >
                  <MessageCircle className="w-5 h-5" />
                  Hablar por WhatsApp
                </a>
              </div>

              {/* Acceso directo al ERP real */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 font-semibold text-sky-700 hover:text-sky-800 underline underline-offset-4"
                >
                  <LogIn className="w-4 h-4" />
                  ¿Querés verlo funcionando ahora? Entrá a la Demo Interactiva
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-200/80">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  Homologado AFIP / ARCA
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                  <Cloud className="w-4 h-4 text-sky-600 shrink-0" />
                  Sin instalar nada
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-600 col-span-2 sm:col-span-1">
                  <Smartphone className="w-4 h-4 text-indigo-600 shrink-0" />
                  PC, Tablet y Celular
                </div>
              </div>
            </div>

            {/* Columna Derecha: Preview Visual del Sistema */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl bg-white border border-slate-200/90 shadow-2xl shadow-slate-900/10 p-4 sm:p-6 space-y-4">
                {/* Barra superior mockup */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 text-xs font-mono text-slate-400">
                      app.optilux.ar / mostrador
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    En la Nube
                  </span>
                </div>

                {/* Tarjeta clínica + Factura AFIP */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-700">
                        Receta Digital Rx
                      </span>
                      <span className="text-[11px] font-mono text-slate-500">
                        OT #1042
                      </span>
                    </div>
                    <p className="text-sm font-bold text-slate-900">
                      Valeria Gómez · OSDE 310
                    </p>
                    <div className="grid grid-cols-2 gap-1.5 text-[11px] font-mono">
                      <div className="bg-white rounded-lg p-1.5 border border-slate-200">
                        <span className="text-sky-600 font-bold">OD</span> -1.75
                        -0.50 × 175°
                      </div>
                      <div className="bg-white rounded-lg p-1.5 border border-slate-200">
                        <span className="text-emerald-600 font-bold">OI</span>{" "}
                        -1.50 -0.25 × 10°
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-indigo-50/70 border border-indigo-100 p-3.5 flex flex-col justify-between space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700">
                        Factura Electrónica AFIP
                      </span>
                      <FileCheck2 className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-600">Factura B · CAE aprobado</p>
                      <p className="text-base font-extrabold font-mono text-slate-900">
                        $ 248.500
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveVideo(YOUTUBE_DEMOS.afip)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900"
                    >
                      <PlayCircle className="w-4 h-4" />
                      Ver ejemplo en YouTube
                    </button>
                  </div>
                </div>

                {/* Tarjeta WhatsApp + Stock Código de Barras */}
                <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-emerald-950">
                        Aviso enviado por WhatsApp · Trabajo Listo
                      </p>
                      <p className="text-xs text-emerald-800/90 mt-0.5">
                        “¡Hola Valeria! Tus anteojos Ray-Ban ya pasaron control de
                        calidad y están listos para retirar.”
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(YOUTUBE_DEMOS.whatsapp)}
                    className="min-h-[38px] shrink-0 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-emerald-200 text-emerald-700 hover:bg-emerald-100/60 text-xs font-semibold transition"
                  >
                    <PlayCircle className="w-4 h-4" />
                    Ver video
                  </button>
                </div>

                {/* Mini barra Stock & Proveedores */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5">
                    <p className="text-[11px] text-slate-500">Stock Etiquetado</p>
                    <p className="text-sm font-bold font-mono text-slate-900">
                      EAN-13 OK
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5">
                    <p className="text-[11px] text-slate-500">CITI Compras</p>
                    <p className="text-sm font-bold text-emerald-700">Al día</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5">
                    <p className="text-[11px] text-slate-500">Proveedores</p>
                    <p className="text-sm font-bold text-sky-700">Conectados</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MÉTRICAS RÁPIDAS ──────────────────────────────────────────── */}
      <section className="border-y border-slate-200/80 bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl font-extrabold text-slate-900 font-mono">-70%</p>
              <p className="text-xs text-slate-500">Tiempo en facturación y caja</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl font-extrabold text-slate-900 font-mono">+35%</p>
              <p className="text-xs text-slate-500">Recompra con fidelización</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl font-extrabold text-slate-900">100%</p>
              <p className="text-xs text-slate-500">AFIP + CITI Compras al día</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl font-extrabold text-slate-900">Multi-local</p>
              <p className="text-xs text-slate-500">1 o más sucursales en la nube</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LAS 8 FUNCIONALIDADES (CON PESTAÑAS SIN SATURACIÓN) ────────── */}
      <section id="funcionalidades" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold uppercase tracking-wider">
              Todo en una sola plataforma
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Las 8 herramientas clave para modernizar tu óptica
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Explorá por área cómo OptiLux simplifica el trabajo diario del
              mostrador, el taller y la administración contable.
            </p>
          </div>

          {/* Pestañas interactivas (Scroll horizontal cómodo en mobile) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:justify-center no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-[44px] shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition ${
                    active
                      ? "bg-sky-600 text-white border-sky-600 shadow-sm"
                      : "bg-white text-slate-700 border-slate-200 hover:border-sky-300 hover:text-sky-700"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full font-mono ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Cuadrícula de Tarjetas Limpias */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleFeatures.map((feat) => {
              const Icon = feat.icon;
              return (
                <article
                  key={feat.id}
                  className="group rounded-3xl bg-white border border-slate-200/90 hover:border-sky-300 shadow-sm hover:shadow-xl hover:shadow-sky-900/5 p-5 sm:p-6 flex flex-col justify-between transition"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${feat.accentClass}`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                        {feat.categoryLabel}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-slate-900 leading-snug">
                        {feat.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {feat.benefit}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-1">
                      {feat.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Botón Modal YouTube para AFIP y WhatsApp */}
                  {feat.videoKey && (
                    <div className="pt-5 mt-5 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveVideo(YOUTUBE_DEMOS[feat.videoKey!])
                        }
                        className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200/80 text-xs font-bold transition active:scale-[0.98]"
                      >
                        <PlayCircle className="w-4 h-4 shrink-0" />
                        Ver ejemplo en YouTube
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CÓMO FUNCIONA EN EL DÍA A DÍA ─────────────────────────────── */}
      <section
        id="como-funciona"
        className="py-16 sm:py-20 bg-white border-y border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl mx-auto text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
              Simple desde el primer día
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Así fluye una venta real en tu óptica con OptiLux
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl bg-slate-50 border border-slate-200/80 p-6 space-y-3"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-sky-600 text-white font-mono font-bold text-sm">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIOS (CONFIANZA EN ARGENTINA) ──────────────────────── */}
      <section id="testimonios" className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl mx-auto text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Resultados concretos
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Pensado junto a dueños y administradores de ópticas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.author}
                className="rounded-3xl bg-white border border-slate-200/90 p-6 shadow-sm flex flex-col justify-between space-y-4"
              >
                <p className="text-sm text-slate-700 leading-relaxed">
                  “{t.quote}”
                </p>
                <footer className="pt-3 border-t border-slate-100">
                  <p className="text-sm font-bold text-slate-900">{t.author}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SECCIÓN CONVERSIÓN: SOLICITAR DEMO + WHATSAPP ─────────────── */}
      <section id="solicitar-demo" className="py-16 sm:py-24 bg-white border-t border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white p-6 sm:p-10 lg:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Columna Izquierda */}
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-semibold">
                Demostración personalizada · 20 minutos
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Mirá cómo OptiLux se adapta a tu óptica hoy mismo
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Te mostramos en vivo la Factura Electrónica AFIP, el envío por
                WhatsApp, el etiquetado con códigos de barra y respondemos todas
                tus dudas sin compromiso.
              </p>

              <ul className="space-y-2.5 text-sm text-slate-200">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  Migración acompañada de pacientes y stock
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  Capacitación rápida para todo el mostrador
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  Soporte humano en Argentina por WhatsApp
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition"
                >
                  <MessageCircle className="w-5 h-5" />
                  Hablar por WhatsApp
                </a>
                <Link
                  href="/login"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition"
                >
                  <LogIn className="w-4 h-4" />
                  Entrar a la Demo en Vivo
                </Link>
              </div>
            </div>

            {/* Columna Derecha: Formulario de Demo */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white text-slate-900 p-5 sm:p-7 shadow-xl">
                {submitted ? (
                  <div className="text-center py-6 space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">
                      ¡Recibimos tu solicitud, {name || "gracias"}!
                    </h3>
                    <p className="text-sm text-slate-600">
                      Nuestro equipo te contactará a la brevedad para coordinar
                      tu demo de OptiLux para <strong>{opticaName || "tu óptica"}</strong>.
                    </p>
                    <div className="flex flex-col gap-2.5 pt-2">
                      <a
                        href={buildPersonalizedWhatsApp()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Agilizar ahora por WhatsApp
                      </a>
                      <Link
                        href="/login"
                        className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition"
                      >
                        Mientras tanto, probá el sistema en vivo
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleDemoSubmit} className="space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        Solicitá tu Demo Gratuita
                      </h3>
                      <p className="text-xs text-slate-500">
                        Completá tus datos y coordinamos día y horario.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="demo-name"
                        className="text-xs font-semibold text-slate-700"
                      >
                        Tu nombre y apellido
                      </label>
                      <input
                        id="demo-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Laura Martínez"
                        className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition"
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="demo-optica"
                        className="text-xs font-semibold text-slate-700"
                      >
                        Nombre de tu óptica
                      </label>
                      <input
                        id="demo-optica"
                        type="text"
                        required
                        value={opticaName}
                        onChange={(e) => setOpticaName(e.target.value)}
                        placeholder="Ej. Óptica Central"
                        className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label
                          htmlFor="demo-phone"
                          className="text-xs font-semibold text-slate-700"
                        >
                          WhatsApp / Teléfono
                        </label>
                        <input
                          id="demo-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Ej. 11 5555-1234"
                          className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition"
                        />
                      </div>

                      <div className="space-y-1">
                        <label
                          htmlFor="demo-branches"
                          className="text-xs font-semibold text-slate-700"
                        >
                          Cantidad de locales
                        </label>
                        <select
                          id="demo-branches"
                          value={branches}
                          onChange={(e) => setBranches(e.target.value)}
                          className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition"
                        >
                          <option value="1 sucursal">1 sucursal</option>
                          <option value="2 a 5 sucursales">2 a 5 sucursales</option>
                          <option value="Más de 5 sucursales">
                            Más de 5 sucursales
                          </option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-md shadow-sky-600/20 transition active:scale-[0.98]"
                    >
                      <Send className="w-4 h-4" />
                      Quiero mi Demo Gratuita
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ────────────────────────────────────────────────────── */}
      <footer className="bg-slate-900 text-slate-400 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5 text-white">
            <div className="w-8 h-8 rounded-lg bg-sky-600 flex items-center justify-center">
              <Glasses className="w-4 h-4" />
            </div>
            <span className="font-bold text-sm">OptiLux PRO</span>
            <span className="text-slate-400">· Gestión Integral para Ópticas (Argentina)</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#funcionalidades" className="hover:text-white transition">
              Funcionalidades
            </a>
            <Link href="/login" className="hover:text-white transition">
              Acceso Clientes / ERP
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400 transition"
            >
              WhatsApp Comercial
            </a>
          </div>
        </div>
      </footer>

      {/* ─── BARRA INFERIOR FIJA EN MÓVIL (THUMB-ZONE CTA) ─────────────── */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 grid grid-cols-2 gap-2.5 shadow-[0_-4px_20px_rgba(15,23,42,0.08)]">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 text-white font-bold text-sm active:scale-[0.98]"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
        <button
          type="button"
          onClick={scrollToDemo}
          className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-600 text-white font-bold text-sm active:scale-[0.98]"
        >
          Solicitar Demo
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* ─── MODAL REPRODUCTOR DE YOUTUBE ──────────────────────────────── */}
      <VideoDemoModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
        onRequestDemo={scrollToDemo}
      />
    </div>
  );
}
