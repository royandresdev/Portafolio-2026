import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/portfolio-data";
import { HeroBackgroundVideo } from "./hero-background-video";

export function Hero() {
  const heroCtaHref = buildWhatsAppUrl(
    "Hola Roy, vi tu portafolio y quiero iniciar el proyecto web de mi negocio."
  );

  return (
    <section
      id="inicio"
      className="relative flex min-h-dvh items-center overflow-hidden bg-[#151515] pb-20 pt-28"
    >
      <Image
        src="/hero/hero-poster.jpg"
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
      />

      <HeroBackgroundVideo />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(10,16,18,0.68)_0%,rgba(10,16,18,0.34)_52%,rgba(10,16,18,0.1)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,15,15,0.45)_0%,transparent_22%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="flex max-w-[728px] flex-col items-start gap-8">
          <h1 className="hero-enter hero-delay-1 text-[clamp(2.5rem,5.5vw,5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#eaeaea]">
            Webs rápidas que convierten anuncios en clientes.
          </h1>

          <a
            href={heroCtaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group hero-enter hero-delay-2 inline-flex min-h-[54px] items-center justify-center gap-2 rounded-lg bg-[#00ff99] px-7 py-4 text-[16px] font-bold text-[#0b120e] transition-colors duration-150 hover:bg-[#00ff99]/90 focus-visible:outline-2 focus-visible:outline-[#00ff99] focus-visible:outline-offset-4"
          >
            <span>Iniciar mi proyecto</span>
            <ArrowUpRight
              className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
