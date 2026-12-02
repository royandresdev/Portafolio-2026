export const WHATSAPP_NUMBER = "51993927044";
export const WHATSAPP_DISPLAY = "993 927 044";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface LiveDemo {
  id: string;
  name: string;
  niche: string;
  outcome: string;
  url: string;
  image: string;
  imageAlt: string;
}

export const LIVE_DEMOS: LiveDemo[] = [
  {
    id: "aurea-derm",
    name: "Aurea Derm",
    niche: "Medicina Estética y Láser",
    outcome:
      "Catálogo filtrable de promociones, respaldo de médicos colegiados y selector de sedes conectado directo a WhatsApp.",
    url: "https://demo-aurea-derm.vercel.app",
    image: "/demos/demo-aurea.jpg",
    imageAlt: "Vista de demo web para clínica estética Aurea Derm",
  },
  {
    id: "sonrisa-kids",
    name: "Sonrisa Kids",
    niche: "Odontopediatría",
    outcome:
      "Especialidades interactivas, packs de higiene por edad y enfoque cercano diseñado para dar tranquilidad a los padres.",
    url: "https://demo-sonrisa-kids.vercel.app",
    image: "/demos/demo-sonrisa.jpg",
    imageAlt: "Vista de demo web para clínica odontopediátrica Sonrisa Kids",
  },
  {
    id: "villa-sol",
    name: "Villa Sol Cieneguilla",
    niche: "Casa de Campo y Eventos",
    outcome:
      "Selector de Estadía Privada o Eventos, galería de espacios y cotización inmediata con fecha tentativa por WhatsApp.",
    url: "https://demo-villa-sol.vercel.app",
    image: "/demos/demo-villa.jpg",
    imageAlt: "Vista de demo web para casa de campo Villa Sol Cieneguilla",
  },
];

export interface ServicePlan {
  id: "landing" | "corporativa";
  label: string;
  price: string;
  billingNote: string;
  summary: string;
  idealFor: string;
  deliverables: string[];
  whatsappMessage: string;
}

export const SERVICE_PLANS: ServicePlan[] = [
  {
    id: "landing",
    label: "Landing Page",
    price: "Desde S/ 350",
    billingNote: "Pago único, sin mensualidades",
    summary:
      "Una sola vista estratégica pensada para que tus anuncios de Meta Ads, TikTok o Google se conviertan en consultas reales por WhatsApp.",
    idealFor: "Ideal para promociones activas, clínicas, consultorios y servicios locales.",
    deliverables: [
      "Diseño personalizado adaptado a tu marca y fotos",
      "Carga instantánea en celular con arquitectura limpia",
      "Botones directos a WhatsApp con mensaje prellenado",
      "Secciones clave de servicios, confianza, ubicación y preguntas",
      "Publicación en línea con certificado SSL en pocos días",
    ],
    whatsappMessage:
      "Hola Roy, vi tu portafolio y quiero solicitar una muestra para una Landing Page (desde S/ 350).",
  },
  {
    id: "corporativa",
    label: "Web Corporativa",
    price: "Desde S/ 650",
    billingNote: "Pago único, sin mensualidades",
    summary:
      "Sitio web completo y escalable con múltiples secciones para posicionar tu empresa con autoridad y mostrar todo tu catálogo.",
    idealFor: "Ideal para clínicas con varias especialidades, estudios y empresas consolidadas.",
    deliverables: [
      "Arquitectura completa con múltiples secciones o vistas",
      "Optimización SEO base para aparecer en Google",
      "Integración con WhatsApp, redes sociales y Google Maps",
      "Opción de panel simple editable o soporte rápido sin ataduras",
      "Código limpio y rápido, 100% de tu propiedad",
    ],
    whatsappMessage:
      "Hola Roy, vi tu portafolio y quiero cotizar una Web Corporativa a medida para mi empresa.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "1",
    title: "Muestra previa sin adelanto",
    description:
      "Revisamos tu negocio y tus anuncios actuales para armarte una propuesta visual inicial antes de pedirte cualquier pago.",
  },
  {
    step: "2",
    title: "Ajustes hasta aprobarla",
    description:
      "Recién cuando ves cómo funciona en tu celular y te convence, abonas el 50% para afinar textos, fotos y enlaces.",
  },
  {
    step: "3",
    title: "Publicación y control total",
    description:
      "Entregamos tu web publicada sin suscripciones mensuales obligatorias. Puedes pedir un panel editable para cambiar precios o contar con ajustes rápidos cuando lo necesites.",
  },
];

export const NICHES = [
  "Clínica / Salud",
  "Estética / Belleza",
  "Servicios locales",
  "Hospedaje / Eventos",
  "Estudio / Empresa",
] as const;

export const SOCIAL_LINKS = [
  { label: "WhatsApp", href: `https://wa.me/${WHATSAPP_NUMBER}` },
  { label: "Instagram", href: "https://www.instagram.com/royandresdev_/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/royhuamanavila" },
  { label: "YouTube", href: "https://www.youtube.com/@royandresdev" },
  { label: "GitHub", href: "https://github.com/royandresdev" },
];
