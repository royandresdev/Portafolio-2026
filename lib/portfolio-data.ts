export const WHATSAPP_NUMBER = "51993927044";
export const WHATSAPP_DISPLAY = "993 927 044";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { id: "proceso", label: "Proceso" },
  { id: "proyectos", label: "Proyectos" },
  { id: "servicios", label: "Servicios" },
  { id: "contacto", label: "Contacto" },
] as const;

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
    id: "voltrix-ingenieria",
    name: "Voltrix Ingeniería",
    niche: "Ingeniería Eléctrica Industrial",
    outcome:
      "Servicios técnicos en baja y media tensión, respaldo de equipos calibrados y cotización industrial directa por WhatsApp.",
    url: "https://demo-voltrix-ingenieria.vercel.app",
    image: "/demos/voltrix-ingenieria-screen.png",
    imageAlt:
      "Vista de demo web para empresa de ingeniería eléctrica Voltrix Ingeniería",
  },
  {
    id: "velia-studio",
    name: "Velia Nail & Spa",
    niche: "Salón de Uñas y Spa",
    outcome:
      "Guía de tarifas por categoría, galería de trabajos reales y reserva de citas por servicio conectada directo a WhatsApp.",
    url: "https://demo-velia-studio-mu.vercel.app",
    image: "/demos/velia-studio-screen.png",
    imageAlt:
      "Vista de demo web para estudio de uñas y spa Velia Nail & Spa",
  },
  {
    id: "villa-sol",
    name: "Villa Sol Cieneguilla",
    niche: "Casa de Campo y Eventos",
    outcome:
      "Selector de Estadía Privada o Eventos, galería de espacios y cotización inmediata con fecha tentativa por WhatsApp.",
    url: "https://demo-villa-sol.vercel.app",
    image: "/demos/villa-sol-screen.png",
    imageAlt:
      "Vista de demo web para casa de campo Villa Sol Cieneguilla",
  },
  {
    id: "sonrisa-kids",
    name: "Sonrisa Kids",
    niche: "Odontopediatría",
    outcome:
      "Especialidades interactivas, packs de higiene por edad y enfoque cercano diseñado para dar tranquilidad a los padres.",
    url: "https://demo-sonrisa-kids.vercel.app",
    image: "/demos/sonrisa-kids-screen.png",
    imageAlt:
      "Vista de demo web para clínica odontopediátrica Sonrisa Kids",
  },
  {
    id: "aurea-derm",
    name: "Aurea Derm",
    niche: "Medicina Estética y Láser",
    outcome:
      "Catálogo filtrable de promociones, respaldo de médicos colegiados y selector de sedes conectado directo a WhatsApp.",
    url: "https://demo-aurea-derm.vercel.app",
    image: "/demos/aurea-derm-screen.png",
    imageAlt: "Vista de demo web para clínica estética Aurea Derm",
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  previewLabel: string;
  previewImage: string;
  previewAlt: string;
  showUrlBar: boolean;
  staticProgress: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "Paso 1",
    title: "Propuesta visual sin adelanto",
    description:
      "Revisamos tu negocio y tus anuncios actuales para armarte una propuesta visual inicial antes de pedirte cualquier pago.",
    previewLabel: "Propuesta",
    previewImage: "/process/step-propuesta.png",
    previewAlt: "Vista de propuesta visual inicial de un sitio web",
    showUrlBar: false,
    staticProgress: "33%",
  },
  {
    step: "Paso 2",
    title: "Revisión y ajustes a medida",
    description:
      "Afinamos textos y diseño contigo; al aprobarla, abonas el 50%.",
    previewLabel: "Ajustes",
    previewImage: "/process/step-ajustes.png",
    previewAlt: "Vista de sitio web refinado tras los ajustes con el cliente",
    showUrlBar: false,
    staticProgress: "66%",
  },
  {
    step: "Paso 3",
    title: "Publicación y control total",
    description:
      "Entregamos tu web publicada sin suscripciones mensuales obligatorias. Puedes pedir un panel editable o ajustes rápidos cuando lo necesites.",
    previewLabel: "Publicado",
    previewImage: "/process/step-ajustes.png",
    previewAlt: "Vista del sitio web publicado en línea con certificado SSL",
    showUrlBar: true,
    staticProgress: "100%",
  },
];

export interface ServicePlan {
  id: "landing" | "corporativa";
  label: string;
  price: string;
  metaLines: [string, string, string];
  summary: string;
  deliverables: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export const SERVICE_PLANS: ServicePlan[] = [
  {
    id: "landing",
    label: "Landing Page",
    price: "S/ 350",
    metaLines: ["Desde", "Pago único", "Sin mensualidades"],
    summary:
      "Una página para convertir tus anuncios en consultas por WhatsApp.",
    deliverables: [
      "Diseño a tu medida",
      "Carga rápida en celulares",
      "WhatsApp y certificado SSL",
    ],
    ctaLabel: "Solicitar propuesta",
    whatsappMessage:
      "Hola Roy, vi tu portafolio y quiero solicitar una propuesta para una Landing Page (desde S/ 350).",
  },
  {
    id: "corporativa",
    label: "Web Corporativa",
    price: "S/ 650",
    metaLines: ["Desde", "Pago único", "Sin mensualidades"],
    summary:
      "Un sitio con varias secciones para presentar tu empresa y servicios.",
    deliverables: [
      "Múltiples secciones",
      "SEO básico en Google",
      "WhatsApp, redes y Maps",
    ],
    ctaLabel: "Cotizar sitio web",
    whatsappMessage:
      "Hola Roy, vi tu portafolio y quiero cotizar una Web Corporativa (desde S/ 650) para mi empresa.",
  },
];

export const SOCIAL_LINKS = [
  { label: "WhatsApp", href: `https://wa.me/${WHATSAPP_NUMBER}` },
  { label: "Instagram", href: "https://www.instagram.com/royandresdev_/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/royhuamanavila" },
  { label: "YouTube", href: "https://www.youtube.com/@royandresdev" },
  { label: "GitHub", href: "https://github.com/royandresdev" },
];
