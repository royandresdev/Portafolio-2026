import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { LIVE_DEMOS } from "@/lib/portfolio-data";

export function Projects() {
  return (
    <section id="demos" className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
      <div className="max-w-2xl border-b border-gray-1 pb-8">
        <h2 className="text-[length:var(--text-heading)] font-bold leading-[1.08] tracking-[-0.025em] text-gray-5">
          Demos reales listas para probar en tu celular
        </h2>
        <p className="mt-4 max-w-[58ch] text-[length:var(--text-body)] leading-relaxed text-gray-4">
          Abre cualquiera de estas muestras interactivas para comprobar la
          velocidad, la claridad comercial y cómo conectan al visitante directo
          con WhatsApp.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
        {LIVE_DEMOS.map((demo) => (
          <article key={demo.id} className="flex flex-col">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-gray-1 bg-black-3">
              <Image
                src={demo.image}
                alt={demo.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>

            <div className="mt-5 flex flex-1 flex-col">
              <p className="text-[length:var(--text-sm)] font-medium text-primary">
                {demo.niche}
              </p>
              <h3 className="mt-1.5 text-[length:var(--text-heading)] font-bold leading-[1.15] tracking-[-0.02em] text-gray-5">
                {demo.name}
              </h3>
              <p className="mt-3 max-w-[44ch] text-[length:var(--text-body)] leading-relaxed text-gray-4">
                {demo.outcome}
              </p>

              <div className="mt-6 pt-1">
                <a
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[length:var(--text-sm)] font-semibold text-gray-5 underline decoration-primary underline-offset-4 transition-colors duration-150 hover:text-primary"
                >
                  <span>Ver demo en vivo</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
