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

export type ServicePlanFamily = "presentacion" | "tienda";

export interface ServicePlanFamilyOption {
  id: ServicePlanFamily;
  label: string;
}

export const SERVICE_FAMILIES: ServicePlanFamilyOption[] = [
  { id: "presentacion", label: "Sitios de presentación" },
  { id: "tienda", label: "Catálogo y Tienda" },
];

export interface ServicePlan {
  id: "informativa" | "corporativa" | "catalogo" | "tienda";
  family: ServicePlanFamily;
  label: string;
  price: string;
  timeline: string;
  metaLines: [string, string];
  summary: string;
  domainIncluded: boolean;
  domainNote: string;
  deliverables: string[];
  highlighted: boolean;
  ctaLabel: string;
  whatsappMessage: string;
}

export const SERVICE_PLANS: ServicePlan[] = [
  {
    id: "informativa",
    family: "presentacion",
    label: "Página Web Informativa",
    price: "S/ 350",
    timeline: "2–4 días",
    metaLines: ["Pago único", "Sin mensualidades"],
    summary:
      "Una página diseñada a medida para convertir visitas en consultas directas por WhatsApp.",
    domainIncluded: false,
    domainNote: "Dominio aparte a nombre del cliente (asesoría y conexión gratis)",
    deliverables: [
      "Diseño a medida en 1 página (hasta 6–7 secciones)",
      "Adaptada a celulares con carga rápida",
      "Botones directos a WhatsApp y certificado SSL (candado seguro)",
      "Alojamiento web incluido (S/ 0/mes) y mapa en Google Maps",
      "Configuración básica para Google + 2 rondas de ajustes",
    ],
    highlighted: true,
    ctaLabel: "Solicitar propuesta",
    whatsappMessage:
      "Hola Roy, vi tu portafolio y quiero solicitar una propuesta para una Página Web Informativa (S/ 350, pago único).",
  },
  {
    id: "corporativa",
    family: "presentacion",
    label: "Web Corporativa",
    price: "S/ 650",
    timeline: "5–7 días",
    metaLines: ["Pago único", "Sin mensualidades"],
    summary:
      "Sitio multipágina para presentar tu empresa, servicios y respaldo comercial en Google.",
    domainIncluded: true,
    domainNote: "Incluye dominio .com (1er año) + 1 correo corporativo",
    deliverables: [
      "Sitio web multipágina (hasta 5 páginas o vistas)",
      "Adaptada a celulares, botones a WhatsApp y Google Maps",
      "Certificado SSL (candado seguro) y configuración básica para Google",
      "Alojamiento web incluido (S/ 0/mes) + 2 rondas de ajustes",
    ],
    highlighted: false,
    ctaLabel: "Cotizar sitio web",
    whatsappMessage:
      "Hola Roy, vi tu portafolio y quiero cotizar una Web Corporativa (S/ 650, pago único) para mi empresa.",
  },
  {
    id: "catalogo",
    family: "tienda",
    label: "Catálogo WhatsApp",
    price: "S/ 750",
    timeline: "7–10 días",
    metaLines: ["Pago único", "Sin mensualidades"],
    summary:
      "Catálogo filtrable autogestionable para recibir pedidos ordenados directo a tu WhatsApp.",
    domainIncluded: true,
    domainNote: "Incluye dominio .com (1er año) + 1 correo corporativo",
    deliverables: [
      "Catálogo filtrable con pedidos directos a tu WhatsApp",
      "Panel privado para editar productos, precios y fotos",
      "Carga inicial de 20–30 productos + capacitación de uso",
      "Adaptada a celulares, certificado SSL y alojamiento en tu cuenta",
    ],
    highlighted: false,
    ctaLabel: "Cotizar catálogo",
    whatsappMessage:
      "Hola Roy, vi tu portafolio y quiero cotizar un Catálogo WhatsApp autogestionable (S/ 750, pago único).",
  },
  {
    id: "tienda",
    family: "tienda",
    label: "Tienda Online",
    price: "S/ 950",
    timeline: "7–12 días",
    metaLines: ["Pago único", "Sin mensualidades"],
    summary:
      "Ecommerce completo con carrito, cobros en línea y gestión autónoma de productos y pedidos.",
    domainIncluded: true,
    domainNote: "Incluye dominio .com (1er año) + 1 correo corporativo",
    deliverables: [
      "Carrito de compras + pagos en línea (Culqi, Mercado Pago o Izipay)",
      "Panel privado para gestionar productos y pedidos",
      "Carga inicial de 20–30 productos + capacitación de uso",
      "Adaptada a celulares, certificado SSL y alojamiento en tu cuenta",
    ],
    highlighted: true,
    ctaLabel: "Cotizar tienda",
    whatsappMessage:
      "Hola Roy, vi tu portafolio y quiero cotizar una Tienda Online completa (S/ 950, pago único).",
  },
];

export interface ServiceAddon {
  id: "reservas" | "panel";
  label: string;
  price: string;
  description: string;
}

export const SERVICE_ADDONS: ServiceAddon[] = [
  {
    id: "reservas",
    label: "Módulo de reservas / citas con panel",
    price: "+S/ 200",
    description:
      "Calendario en tiempo real y panel privado para gestionar citas y bloquear horarios.",
  },
  {
    id: "panel",
    label: "Panel editable de contenido",
    price: "+S/ 200",
    description:
      "Panel privado para actualizar servicios, precios y fotos sin depender de nadie.",
  },
];

export const SOCIAL_LINKS = [
  { label: "WhatsApp", href: `https://wa.me/${WHATSAPP_NUMBER}` },
  { label: "Instagram", href: "https://www.instagram.com/royandresdev_/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/royhuamanavila" },
  { label: "YouTube", href: "https://www.youtube.com/@royandresdev" },
  { label: "GitHub", href: "https://github.com/royandresdev" },
];
