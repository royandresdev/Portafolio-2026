"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import {
  PROCESS_STEPS,
  SERVICE_PLANS,
  buildWhatsAppUrl,
} from "@/lib/portfolio-data";

export function Skills() {
  const [selectedPlanId, setSelectedPlanId] = useState<"landing" | "corporativa">(
    "landing"
  );

  const plan =
    SERVICE_PLANS.find((item) => item.id === selectedPlanId) ??
    SERVICE_PLANS[0];

  return (
    <div className="border-t border-gray-1 bg-black-3/40">
      <section id="servicios" className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
        <div className="flex flex-col gap-6 border-b border-gray-1 pb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-[length:var(--text-heading)] font-bold leading-[1.08] tracking-[-0.025em] text-gray-5">
              Elige el formato ideal para tu negocio
            </h2>
            <p className="mt-4 max-w-[56ch] text-[length:var(--text-body)] leading-relaxed text-gray-4">
              Sin suscripciones mensuales obligatorias. Pagas una sola vez y la
              web queda publicada y lista para recibir tráfico.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Seleccionar tipo de servicio"
            className="inline-flex self-start rounded-lg border border-gray-1 bg-black-2 p-1"
          >
            {SERVICE_PLANS.map((item) => {
              const selected = item.id === plan.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedPlanId(item.id)}
                  className={`rounded-md px-4 py-2.5 text-[length:var(--text-sm)] font-semibold transition-colors duration-150 ${
                    selected
                      ? "bg-primary text-[#0B120E]"
                      : "text-gray-4 hover:text-gray-5"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="tabular-nums text-[length:var(--text-heading)] font-bold text-primary">
                {plan.price}
              </span>
              <span className="text-[length:var(--text-sm)] text-gray-4">
                {plan.billingNote}
              </span>
            </div>

            <p className="mt-5 max-w-[52ch] text-[length:var(--text-body)] leading-relaxed text-gray-5">
              {plan.summary}
            </p>
            <p className="mt-3 max-w-[52ch] text-[length:var(--text-sm)] leading-relaxed text-gray-4">
              {plan.idealFor}
            </p>

            <div className="mt-8">
              <a
                href={buildWhatsAppUrl(plan.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-[length:var(--text-sm)] font-bold text-[#0B120E] transition-colors duration-150 hover:bg-primary/90"
              >
                <span>Solicitar propuesta por WhatsApp</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <ul className="lg:col-span-6 divide-y divide-gray-1 border-y border-gray-1">
            {plan.deliverables.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3.5 py-4 text-[length:var(--text-body)] text-gray-5"
              >
                <Check
                  className="mt-1 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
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
