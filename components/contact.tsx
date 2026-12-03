"use client";

import { type FormEvent, useState } from "react";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import {
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  buildWhatsAppUrl,
} from "@/lib/portfolio-data";

function buildContactMessage(nameRaw: string, refRaw: string): string {
  const name = nameRaw.trim();
  const ref = refRaw.trim();

  if (name && ref) {
    return `Hola Roy, quiero pedir una muestra visual para mi negocio "${name}" (${ref}).`;
  }
  if (name) {
    return `Hola Roy, quiero pedir una muestra visual para mi negocio "${name}".`;
  }
  if (ref) {
    return `Hola Roy, quiero pedir una muestra visual para mi negocio (${ref}).`;
  }
  return "Hola Roy, vi tu portafolio y quiero pedir una muestra visual para la web de mi negocio.";
}

export function Contact() {
  const [businessName, setBusinessName] = useState("");
  const [businessReference, setBusinessReference] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = buildContactMessage(businessName, businessReference);
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contacto"
      className="mx-auto max-w-6xl border-t border-gray-1 px-6 py-20 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <h2 className="text-[length:var(--text-heading)] font-bold leading-[1.08] tracking-[-0.025em] text-primary">
            Hablemos de tu proyecto
          </h2>
          <p className="max-w-[44ch] text-[length:var(--text-body)] leading-relaxed text-gray-4">
            Déjame el nombre de tu negocio y tus redes para revisarlos y
            enviarte una muestra visual inicial sin compromiso.
          </p>

          <div className="mt-2 flex flex-col gap-6">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4"
            >
              <Phone
                className="size-6 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <span className="block text-[length:var(--text-body)] font-bold text-gray-5">
                  WhatsApp
                </span>
                <span className="block tabular-nums text-[length:var(--text-body)] font-medium text-primary transition-colors duration-150 group-hover:underline">
                  {WHATSAPP_DISPLAY}
                </span>
              </div>
            </a>

            <div className="flex items-center gap-4">
              <MapPin
                className="size-6 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <p className="text-[length:var(--text-body)] font-bold text-gray-5">
                  Ubicación
                </p>
                <p className="text-[length:var(--text-body)] font-medium text-primary">
                  Lima, Perú
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Clock
                className="size-6 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <p className="text-[length:var(--text-body)] font-bold text-gray-5">
                  Respuesta
                </p>
                <p className="text-[length:var(--text-body)] font-medium text-gray-4">
                  El mismo día · Muestra sin adelanto
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#333333] bg-[#1C1C1C] p-7 custom-shadow sm:p-10">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div>
                <label
                  htmlFor="business-name"
                  className="block text-[length:var(--text-sm)] font-semibold text-gray-4"
                >
                  Nombre de tu negocio
                </label>
                <input
                  id="business-name"
                  name="businessName"
                  type="text"
                  autoComplete="organization"
                  value={businessName}
                  onChange={(event) => setBusinessName(event.target.value)}
                  placeholder="Ej. Clínica Dental San Borja"
                  className="mt-2 block min-h-[48px] w-full rounded-lg border border-[#4F4F4F] bg-[#151515] px-4 py-3 text-[length:var(--text-body)] text-gray-5 placeholder:text-gray-3 transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
                />
              </div>

              <div>
                <label
                  htmlFor="business-reference"
                  className="block text-[length:var(--text-sm)] font-semibold text-gray-4"
                >
                  Instagram, Facebook o rubro
                </label>
                <input
                  id="business-reference"
                  name="businessReference"
                  type="text"
                  value={businessReference}
                  onChange={(event) => setBusinessReference(event.target.value)}
                  placeholder="Ej. @tumarca o estética dental"
                  className="mt-2 block min-h-[48px] w-full rounded-lg border border-[#4F4F4F] bg-[#151515] px-4 py-3 text-[length:var(--text-body)] text-gray-5 placeholder:text-gray-3 transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
                />
              </div>

              <button
                type="submit"
                className="mt-1 inline-flex min-h-[52px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 py-3.5 text-[length:var(--text-sm)] font-bold text-[#0B120E] transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1C1C] sm:px-6 sm:text-[length:var(--text-body)]"
              >
                <span>Pedir muestra por WhatsApp</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>

              <p className="text-[length:var(--text-sm)] text-gray-4">
                Se abrirá WhatsApp con tu mensaje listo para enviar.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
