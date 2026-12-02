"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import {
  NICHES,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "@/lib/portfolio-data";

export function Contact() {
  const [serviceType, setServiceType] = useState<
    "Landing Page" | "Web Corporativa"
  >("Landing Page");
  const [niche, setNiche] = useState<(typeof NICHES)[number]>(NICHES[0]);

  const quoteHref = buildWhatsAppUrl(
    `Hola Roy, quiero solicitar una muestra para una ${serviceType} enfocada en mi negocio de ${niche}.`
  );

  return (
    <section
      id="contacto"
      className="mx-auto max-w-6xl border-t border-gray-1 px-6 py-20 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <h2 className="text-[length:var(--text-heading)] font-bold leading-[1.08] tracking-[-0.025em] text-gray-5">
            Solicita tu muestra gratis hoy
          </h2>
          <p className="mt-4 max-w-[44ch] text-[length:var(--text-body)] leading-relaxed text-gray-4">
            Elige lo que necesitas y tu rubro para enviarme tu consulta lista
            por WhatsApp. Te respondo el mismo día.
          </p>

          <div className="mt-8 space-y-4 border-t border-gray-1 pt-6 text-[length:var(--text-body)]">
            <a
              href={`https://wa.me/51993927044`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-gray-5 transition-colors duration-150 hover:text-primary"
            >
              <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="tabular-nums font-medium">
                WhatsApp {WHATSAPP_DISPLAY}
              </span>
            </a>

            <div className="flex items-center gap-3 text-gray-4">
              <MapPin
                className="size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>Lima, Perú</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-gray-1 bg-black-3 p-6 sm:p-8">
          <div>
            <p className="text-[length:var(--text-sm)] font-semibold text-gray-5">
              1. Tipo de proyecto
            </p>
            <div
              role="radiogroup"
              aria-label="Tipo de proyecto"
              className="mt-3 inline-flex rounded-lg border border-gray-1 bg-black-2 p-1"
            >
              {(["Landing Page", "Web Corporativa"] as const).map((option) => {
                const active = serviceType === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setServiceType(option)}
                    className={`rounded-md px-4 py-2.5 text-[length:var(--text-sm)] font-semibold transition-colors duration-150 ${
                      active
                        ? "bg-primary text-[#0B120E]"
                        : "text-gray-4 hover:text-gray-5"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7">
            <p className="text-[length:var(--text-sm)] font-semibold text-gray-5">
              2. Rubro de tu negocio
            </p>
            <div
              role="radiogroup"
              aria-label="Rubro de tu negocio"
              className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            >
              {NICHES.map((item) => {
                const active = niche === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setNiche(item)}
                    className={`rounded-lg border px-4 py-3 text-left text-[length:var(--text-sm)] font-medium transition-colors duration-150 ${
                      active
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-gray-1 bg-black-2 text-gray-4 hover:border-gray-2 hover:text-gray-5"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-gray-1 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[length:var(--text-sm)] text-gray-4">
              Selección:{" "}
              <strong className="font-semibold text-gray-5">
                {serviceType} · {niche}
              </strong>
            </p>
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3.5 text-[length:var(--text-sm)] font-bold text-[#0B120E] transition-colors duration-150 hover:bg-primary/90"
            >
              <span>Enviar consulta por WhatsApp</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
