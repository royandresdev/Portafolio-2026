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
              delay={(index % 3) * 110}
              className="h-full"
            >
              <article className="project-card group relative flex h-full flex-col">
                <div className="relative aspect-[16/10] w-full bg-white transition-shadow duration-300 ease-out group-hover:shadow-[0_18px_36px_-18px_rgba(0,115,71,0.28)] group-focus-within:shadow-[0_18px_36px_-18px_rgba(0,115,71,0.28)]">
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="scroll-view-media relative size-full">
                      <Image
                        src={demo.image}
                        alt={demo.imageAlt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="project-card-image object-cover object-top"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1f17]/28 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 border border-dashed border-[#bdbdbd]/60 transition-colors duration-200 ease-out group-hover:border-[#007347]/70 group-focus-within:border-[#007347]/70"
                  />
                  <span
                    aria-hidden="true"
                    className="project-card-corner pointer-events-none absolute right-3 top-3 z-20 flex size-9 items-center justify-center rounded-full bg-white/95 text-[#007347] shadow-sm ring-1 ring-[#007347]/15"
                  >
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col pt-5">
                  <p className="text-[14px] font-medium leading-[21px] text-[#007347]">
                    {demo.niche}
                  </p>
                  <h3 className="mt-1.5 text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#202c28] transition-colors duration-200 group-hover:text-[#007347] group-focus-within:text-[#007347]">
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
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold leading-[21px] text-[#007347] transition-colors duration-150 after:absolute after:inset-0 hover:text-[#005736] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007347]"
                    >
                      <span className="relative">
                        <span>Ver sitio en vivo</span>
                        <span
                          aria-hidden="true"
                          className="project-card-cta-line absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-current"
                        />
                      </span>
                      <ArrowUpRight
                        className="project-card-arrow size-4"
                        aria-hidden="true"
                      />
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
