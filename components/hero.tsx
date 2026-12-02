import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/portfolio-data";

export function Hero() {
  const heroCtaHref = buildWhatsAppUrl(
    "Hola Roy, quiero pedir una muestra visual gratis para la web de mi negocio."
  );

  return (
    <section
      id="inicio"
      className="relative flex min-h-[88dvh] items-center justify-center overflow-hidden px-6 pb-20 pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(ellipse_at_top,rgba(0,255,153,0.12),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-gray-5">
          Páginas web rápidas que convierten tus anuncios en clientes
        </h1>

        <p className="mt-6 max-w-[46ch] text-[length:var(--text-body)] leading-relaxed text-gray-4">
          Diseño y desarrollo sitios a medida que cargan al instante en celular
          y llevan clientes directo a tu WhatsApp.
        </p>

        <div className="mt-9">
          <a
            href={heroCtaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-4 text-[length:var(--text-body)] font-bold text-[#0B120E] transition-colors duration-150 hover:bg-primary/90"
          >
            <span>Pedir muestra gratis por WhatsApp</span>
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 flex items-center gap-3.5 text-left">
          <Image
            src="/Avatar-Portafolio.png"
            alt="Roy Huaman"
            width={44}
            height={44}
            priority
            className="h-11 w-11 rounded-full object-cover ring-1 ring-primary/40"
          />
          <p className="text-[length:var(--text-sm)] text-gray-4">
            <strong className="font-semibold text-gray-5">Roy Huaman</strong> ·
            Desarrollo web en Lima, Perú
          </p>
        </div>
      </div>
    </section>
  );
}
