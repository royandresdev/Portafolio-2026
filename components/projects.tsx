import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { LIVE_DEMOS } from "@/lib/portfolio-data";
import { AnimateOnScroll } from "./animate-on-scroll";

export function Projects() {
  return (
    <section id="proyectos" className="bg-white text-[#202c28]">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
        <AnimateOnScroll animation="fade-up">
          <div className="max-w-[672px] border-b border-[#202c28]/35 pb-8">
            <h2 className="text-[clamp(2rem,3.4vw,2.625rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#202c28]">
              Proyectos listos para explorar en vivo
            </h2>
            <p className="mt-4 max-w-[635px] text-[16px] leading-[26px] text-[#515e57]">
              Recorre estos sitios publicados para comprobar su velocidad,
              estructura comercial y conexión directa con WhatsApp.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          {LIVE_DEMOS.map((demo, index) => (
            <AnimateOnScroll
              key={demo.id}
              animation="fade-up"
              delay={index * 110}
              className="h-full"
            >
              <article className="flex h-full flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-dashed border-[#bdbdbd]/60 bg-white">
                  <Image
                    src={demo.image}
                    alt={demo.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="scroll-view-media object-cover object-top"
                  />
                </div>

                <div className="flex flex-1 flex-col pt-5">
                  <p className="text-[14px] font-medium leading-[21px] text-[#007347]">
                    {demo.niche}
                  </p>
                  <h3 className="mt-1.5 text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#202c28]">
                    {demo.name}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[26px] text-[#515e57]">
                    {demo.outcome}
                  </p>

                  <div className="mt-auto pt-6">
                    <a
                      href={demo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold leading-[21px] text-[#007347] transition-colors duration-150 hover:text-[#005736]"
                    >
                      <span>Ver sitio en vivo</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
