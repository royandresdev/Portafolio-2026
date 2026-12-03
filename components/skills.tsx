import { ArrowUpRight, Check } from "lucide-react";
import {
  PROCESS_STEPS,
  SERVICE_PLANS,
  buildWhatsAppUrl,
} from "@/lib/portfolio-data";

export function Skills() {
  return (
    <div className="border-t border-gray-1 bg-black-3/40">
      <section id="servicios" className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
        <div className="max-w-2xl">
          <h2 className="text-[length:var(--text-heading)] font-bold leading-[1.08] tracking-[-0.025em] text-gray-5">
            Elige el formato ideal para tu negocio
          </h2>
          <p className="mt-4 max-w-[58ch] text-[length:var(--text-body)] leading-relaxed text-gray-4">
            Sin suscripciones mensuales obligatorias. Pagas una sola vez y la
            web queda publicada y lista para recibir tráfico.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {SERVICE_PLANS.map((plan) => {
            const isHighlighted = plan.id === "landing";

            return (
              <article
                key={plan.id}
                className={
                  isHighlighted
                    ? "flex flex-col rounded-2xl border border-primary/45 border-t-2 border-t-primary bg-[radial-gradient(ellipse_at_top_left,rgba(0,255,153,0.1),transparent_60%),#1C2220] p-7 sm:p-9"
                    : "flex flex-col rounded-2xl border border-[#333333] bg-[#1C1C1C] p-7 sm:p-9"
                }
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[length:var(--text-heading)] font-bold leading-[1.12] tracking-[-0.02em] text-gray-5">
                    {plan.label}
                  </h3>
                  <span
                    className={`shrink-0 text-[length:var(--text-sm)] ${
                      isHighlighted
                        ? "font-semibold text-primary"
                        : "font-medium text-gray-4"
                    }`}
                  >
                    {isHighlighted ? "Más elegido" : "Sitio completo"}
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span
                    className={`tabular-nums text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-none ${
                      isHighlighted ? "text-primary" : "text-gray-5"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span className="text-[length:var(--text-sm)] text-gray-4">
                    {plan.billingNote}
                  </span>
                </div>

                <p className="mt-5 max-w-[52ch] text-[length:var(--text-body)] leading-relaxed text-gray-5">
                  {plan.summary}
                </p>
                <p className="mt-2.5 max-w-[52ch] text-[length:var(--text-sm)] leading-relaxed text-gray-4">
                  {plan.idealFor}
                </p>

                <ul
                  className={`mt-7 flex-1 divide-y border-t ${
                    isHighlighted
                      ? "divide-primary/15 border-primary/20"
                      : "divide-[#333333] border-[#333333]"
                  }`}
                >
                  {plan.deliverables.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 py-3.5 text-[length:var(--text-body)] text-gray-5"
                    >
                      <Check
                        className="mt-1 size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <a
                    href={buildWhatsAppUrl(plan.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      isHighlighted
                        ? "inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-[length:var(--text-sm)] font-bold text-[#0B120E] transition-colors duration-150 hover:bg-primary/90"
                        : "inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#4F4F4F] bg-[#242424] px-6 py-3.5 text-[length:var(--text-sm)] font-semibold text-gray-5 transition-colors duration-150 hover:border-primary hover:text-primary"
                    }
                  >
                    <span>
                      {isHighlighted
                        ? "Pedir muestra de Landing Page"
                        : "Cotizar Web Corporativa"}
                    </span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-[length:var(--text-sm)] text-gray-4">
          Ambas opciones incluyen propuesta visual inicial sin adelanto y código
          100% tuyo sin ataduras.
        </p>
      </section>

      <section
        id="proceso"
        className="mx-auto max-w-6xl border-t border-gray-1 px-6 py-20 lg:py-24"
      >
        <div className="max-w-2xl">
          <h2 className="text-[length:var(--text-heading)] font-bold leading-[1.08] tracking-[-0.025em] text-gray-5">
            Cómo trabajamos sin riesgo para tu inversión
          </h2>
          <p className="mt-4 max-w-[58ch] text-[length:var(--text-body)] leading-relaxed text-gray-4">
            Un proceso directo pensado para dueños de negocio que necesitan
            resultados rápidos sin trámites técnicos.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="border-t border-gray-1 pt-6">
              <p className="tabular-nums text-[length:var(--text-sm)] font-bold text-primary">
                Paso {item.step}
              </p>
              <h3 className="mt-2 text-[length:var(--text-heading)] font-bold leading-[1.15] tracking-[-0.02em] text-gray-5">
                {item.title}
              </h3>
              <p className="mt-3 text-[length:var(--text-body)] leading-relaxed text-gray-4">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
