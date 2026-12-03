"use client";

import { type FormEvent, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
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
      <div className="rounded-2xl border border-primary/25 bg-[radial-gradient(ellipse_at_top_left,rgba(0,255,153,0.09),transparent_55%),#1A1D1B] p-7 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="text-[length:var(--text-heading)] font-bold leading-[1.08] tracking-[-0.025em] text-gray-5">
              Cuéntame de tu negocio y veamos cómo quedaría tu web
            </h2>
            <p className="mt-4 max-w-[46ch] text-[length:var(--text-body)] leading-relaxed text-gray-4">
              Déjame el nombre de tu negocio y tus redes para revisarlos y
              enviarte una muestra visual inicial sin compromiso.
            </p>

            <div className="mt-8 flex items-center gap-3.5 border-t border-[#2C332F] pt-6">
              <Image
                src="/Avatar-Portafolio.png"
                alt="Roy Huaman"
                width={44}
                height={44}
                className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-primary/40"
              />
              <div>
                <p className="text-[length:var(--text-sm)] font-semibold text-gray-5">
                  Roy Huaman · Lima, Perú
                </p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums text-[length:var(--text-sm)] text-gray-4 transition-colors duration-150 hover:text-primary"
                >
                  WhatsApp {WHATSAPP_DISPLAY} · Respuesta el mismo día
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[#2C332F] lg:pl-10">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="business-name"
                  className="block text-[length:var(--text-sm)] font-medium text-gray-5"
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
                  className="mt-2 block min-h-[48px] w-full rounded-lg border border-[#333333] bg-[#151515] px-4 py-3 text-[length:var(--text-body)] text-gray-5 placeholder:text-gray-3 transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
                />
              </div>

              <div>
                <label
                  htmlFor="business-reference"
                  className="block text-[length:var(--text-sm)] font-medium text-gray-5"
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
                  className="mt-2 block min-h-[48px] w-full rounded-lg border border-[#333333] bg-[#151515] px-4 py-3 text-[length:var(--text-body)] text-gray-5 placeholder:text-gray-3 transition-colors duration-150 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 py-3.5 text-[length:var(--text-sm)] font-bold text-[#0B120E] transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1D1B] sm:px-6 sm:text-[length:var(--text-body)]"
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
