"use client";

import { type FormEvent, useState } from "react";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import {
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  buildWhatsAppUrl,
} from "@/lib/portfolio-data";
import { AnimateOnScroll } from "./animate-on-scroll";

function buildContactMessage(nameRaw: string, refRaw: string): string {
  const name = nameRaw.trim();
  const ref = refRaw.trim();

  if (name && ref) {
    return `Hola Roy, quiero solicitar una propuesta visual para mi negocio "${name}" (${ref}).`;
  }
  if (name) {
    return `Hola Roy, quiero solicitar una propuesta visual para mi negocio "${name}".`;
  }
  if (ref) {
    return `Hola Roy, quiero solicitar una propuesta visual para mi negocio (${ref}).`;
  }
  return "Hola Roy, vi tu portafolio y quiero solicitar una propuesta visual para la web de mi negocio.";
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
      className="overflow-x-clip bg-[radial-gradient(ellipse_at_top_left,rgba(0,255,153,0.08),transparent_55%),#151515]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <AnimateOnScroll
            animation="fade-up"
            className="flex flex-col gap-5 lg:col-span-6"
          >
            <h2 className="max-w-[416px] text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#eaeaea]">
              ¿Te cuesta atraer clientes?
            </h2>
            <p className="max-w-[400px] text-[17px] leading-[27px] text-[#bdbdbd]">
              Déjame el nombre de tu negocio y tus redes para revisarlos y
              prepararte una propuesta visual por WhatsApp. Te respondo el mismo
              día.
            </p>

            <div className="mt-1 max-w-[416px] space-y-3 border-t border-[#333333] pt-5">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[16px] font-medium text-[#eaeaea] transition-colors duration-150 hover:text-[#00ff99]"
              >
                <Phone
                  className="size-4 shrink-0 text-[#00ff99]"
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  WhatsApp {WHATSAPP_DISPLAY}
                </span>
              </a>

              <div className="flex items-center gap-3 text-[16px] text-[#bdbdbd]">
                <MapPin
                  className="size-4 shrink-0 text-[#00ff99]"
                  aria-hidden="true"
                />
                <span>Lima, Perú</span>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll
            animation="fade-left"
            delay={120}
            className="lg:col-span-6"
          >
            <div className="rounded-none border border-[#333333] bg-[#1c1c1c] p-7 shadow-[0_4px_16px_rgba(0,0,0,0.28)] sm:p-10">
              <form
                onSubmit={handleSubmit}
                aria-label="Solicitar propuesta por WhatsApp"
                className="flex flex-col gap-6"
              >
                <div>
                  <label
                    htmlFor="business-name"
                    className="block text-[14px] font-semibold leading-[21px] text-[#bdbdbd]"
                  >
                    Nombre de tu negocio
                  </label>
                  <input
                    id="business-name"
                    name="businessName"
                    type="text"
                    autoComplete="organization"
                    enterKeyHint="next"
                    value={businessName}
                    onChange={(event) => setBusinessName(event.target.value)}
                    placeholder="Ej. Clínica Dental San Borja"
                    className="mt-2 block min-h-[48px] w-full rounded-lg border border-[#4f4f4f] bg-[#151515] px-4 py-3 text-[16px] text-[#eaeaea] placeholder:text-[#828282] transition-colors duration-150 focus:border-[#00ff99] focus:outline-none focus:ring-2 focus:ring-[#00ff99]/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="business-reference"
                    className="block text-[14px] font-semibold leading-[21px] text-[#bdbdbd]"
                  >
                    Instagram, Facebook o rubro
                  </label>
                  <input
                    id="business-reference"
                    name="businessReference"
                    type="text"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="send"
                    value={businessReference}
                    onChange={(event) =>
                      setBusinessReference(event.target.value)
                    }
                    placeholder="Ej. @tumarca o estética dental"
                    className="mt-2 block min-h-[48px] w-full rounded-lg border border-[#4f4f4f] bg-[#151515] px-4 py-3 text-[16px] text-[#eaeaea] placeholder:text-[#828282] transition-colors duration-150 focus:border-[#00ff99] focus:outline-none focus:ring-2 focus:ring-[#00ff99]/25"
                  />
                </div>

                <button
                  type="submit"
                  aria-describedby="contact-whatsapp-hint"
                  className="mt-1 inline-flex min-h-[52px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#00ff99] px-4 py-3.5 text-[13.5px] font-bold text-[#0b120e] transition-colors duration-150 hover:bg-[#00ff99]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff99] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1c1c1c] sm:gap-2 sm:px-6 sm:text-[16px]"
                >
                  <span>Solicitar propuesta por WhatsApp</span>
                  <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                </button>

                <p
                  id="contact-whatsapp-hint"
                  className="text-[14px] leading-[21px] text-[#bdbdbd]"
                >
                  Se abrirá WhatsApp con tu mensaje listo para enviar.
                </p>
              </form>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
