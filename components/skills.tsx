"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowUpRight, Check, Globe } from "lucide-react";
import {
  SERVICE_ADDONS,
  SERVICE_FAMILIES,
  SERVICE_PLANS,
  buildWhatsAppUrl,
  type ServicePlanFamily,
} from "@/lib/portfolio-data";
import { AnimateOnScroll } from "./animate-on-scroll";

function handleCardPointerMove(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--mx",
    `${event.clientX - rect.left}px`
  );
  event.currentTarget.style.setProperty(
    "--my",
    `${event.clientY - rect.top}px`
  );
}

export function Skills() {
  const [activeFamily, setActiveFamily] =
    useState<ServicePlanFamily>("presentacion");

  return (
    <div className="border-t border-[#333333] bg-[#1B1B1B]">
      <section id="servicios" className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-stretch lg:justify-between lg:gap-12">
          <div className="flex flex-1 flex-col justify-between gap-10 lg:max-w-[360px]">
            <AnimateOnScroll animation="fade-up">
              <div>
                <h2 className="text-[clamp(2.25rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#eaeaea]">
                  Elige el formato ideal para tu negocio
                </h2>
                <p className="mt-4 text-[16px] leading-[26px] text-[#bdbdbd]">
                  Cuatro formatos claros de pago único, desde tu página
                  informativa hasta tu tienda en línea.
                </p>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-up" delay={140}>
              <div className="space-y-2">
                <div
                  aria-hidden="true"
                  className="service-accent-rule mb-4 h-[2px] w-12 bg-[#00ff99]"
                />
                <h3 className="text-[20px] font-bold leading-[28px] text-white">
                  Un solo pago, tu web lista
                </h3>
                <p className="text-[16px] leading-[26px] text-[#bdbdbd]">
                  Sin suscripciones mensuales obligatorias. Incluye alojamiento
                  web y 30 días de garantía técnica post-entrega.
                </p>
              </div>
            </AnimateOnScroll>
          </div>

          <div className="w-full min-w-0 lg:w-[680px] lg:shrink-0">
            <div className="mb-6 flex justify-start">
              <div
                role="tablist"
                aria-label="Categorías de planes web"
                className="relative grid w-full grid-cols-2 border border-[#333333] bg-[#151515] p-1 sm:inline-grid sm:w-auto sm:min-w-[400px]"
              >
                <span
                  aria-hidden="true"
                  style={{
                    transform:
                      activeFamily === "presentacion"
                        ? "translateX(0%)"
                        : "translateX(100%)",
                  }}
                  className="service-tab-indicator pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] bg-[#00ff99]"
                />

                {SERVICE_FAMILIES.map((family) => {
                  const isActive = family.id === activeFamily;
                  return (
                    <button
                      key={family.id}
                      id={`tab-${family.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`service-plans-panel-${family.id}`}
                      onClick={() => setActiveFamily(family.id)}
                      className={`relative z-10 min-h-[44px] whitespace-nowrap px-2 py-2 text-[13px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00ff99] sm:px-5 sm:text-[14px] ${
                        isActive
                          ? "font-bold text-[#0b120e]"
                          : "font-medium text-[#bdbdbd] hover:text-[#eaeaea]"
                      }`}
                    >
                      {family.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative grid grid-cols-1 grid-rows-1">
              {SERVICE_FAMILIES.map((family) => {
                const isActive = family.id === activeFamily;
                const familyPlans = SERVICE_PLANS.filter(
                  (plan) => plan.family === family.id
                );
                const panelStyle = {
                  "--panel-offset":
                    family.id === "presentacion" ? "-14px" : "14px",
                } as CSSProperties;

                return (
                  <div
                    key={family.id}
                    id={`service-plans-panel-${family.id}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${family.id}`}
                    aria-hidden={!isActive}
                    data-active={isActive}
                    style={panelStyle}
                    className="service-tab-panel col-start-1 row-start-1 h-full"
                  >
                    <div className="service-plans-grid grid h-full w-full grid-cols-1 gap-6 sm:grid-cols-2">
                      {familyPlans.map((plan) => {
                        const isHighlighted = plan.highlighted;
                        const spotlightStyle = {
                          "--spotlight-color": isHighlighted
                            ? "rgba(0, 255, 153, 0.11)"
                            : "rgba(255, 255, 255, 0.06)",
                        } as CSSProperties;

                        return (
                          <article
                            key={plan.id}
                            onPointerMove={handleCardPointerMove}
                            style={spotlightStyle}
                            className={
                              isHighlighted
                                ? "service-card group relative flex h-full min-h-[480px] flex-col overflow-hidden rounded-none border border-[#00ff99]/45 border-t-2 border-t-[#00ff99] bg-[radial-gradient(ellipse_at_top_left,rgba(0,255,153,0.1),transparent_60%),#1A211E] px-5 py-6 hover:border-[#00ff99]/75 hover:shadow-[0_18px_40px_-20px_rgba(0,255,153,0.28)] lg:min-h-[540px]"
                                : "service-card group relative flex h-full min-h-[480px] flex-col overflow-hidden rounded-none border border-[#333333] bg-[#1c1c1c] px-5 py-6 hover:border-[#00ff99]/45 lg:min-h-[540px]"
                            }
                          >
                            <div
                              aria-hidden="true"
                              className="service-card-spotlight pointer-events-none absolute inset-0"
                              style={{
                                background:
                                  "radial-gradient(380px circle at var(--mx, 50%) var(--my, 0%), var(--spotlight-color), transparent 65%)",
                              }}
                            />

                            {!isHighlighted && (
                              <div
                                aria-hidden="true"
                                className="service-card-top-line pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#00ff99]"
                              />
                            )}

                            <div className="relative z-10 flex h-full flex-col">
                              <div className="flex items-baseline justify-between gap-3">
                                <h3 className="text-[14px] font-bold leading-[23px] tracking-[-0.02em] text-[#eaeaea]">
                                  {plan.label}
                                </h3>
                                <span className="shrink-0 whitespace-nowrap tabular-nums text-[13px] leading-[20px] text-[#bdbdbd]">
                                  {plan.timeline}
                                </span>
                              </div>

                              <div className="mt-3 flex items-center gap-3">
                                <div className="overflow-hidden">
                                  <span
                                    className={`inline-block shrink-0 whitespace-nowrap tabular-nums text-[36px] font-bold leading-[44px] xl:text-[40px] ${
                                      isHighlighted
                                        ? "text-[#00ff99]"
                                        : "text-[#eaeaea]"
                                    }`}
                                  >
                                    {plan.price}
                                  </span>
                                </div>
                                <div className="text-[13px] leading-[20px] text-[#bdbdbd] sm:text-[14px] sm:leading-[22px]">
                                  {plan.metaLines.map((line) => (
                                    <p key={line} className="whitespace-nowrap">
                                      {line}
                                    </p>
                                  ))}
                                </div>
                              </div>

                              <p className="mt-4 text-[14px] leading-[23px] text-[#eaeaea]">
                                {plan.summary}
                              </p>

                              <div
                                className={`mt-4 flex items-start gap-2 border-y py-2.5 text-[13px] leading-[20px] ${
                                  plan.domainIncluded
                                    ? isHighlighted
                                      ? "border-[#00ff99]/20 text-[#eaeaea]"
                                      : "border-[#333333] text-[#eaeaea]"
                                    : "border-[#333333] text-[#bdbdbd]"
                                }`}
                              >
                                {plan.domainIncluded && (
                                  <Globe
                                    className="mt-0.5 size-4 shrink-0 text-[#00ff99]"
                                    aria-hidden="true"
                                  />
                                )}
                                <span>{plan.domainNote}</span>
                              </div>

                              <ul
                                className={`mt-2 flex-1 divide-y ${
                                  isHighlighted
                                    ? "divide-[#00ff99]/15"
                                    : "divide-[#333333]"
                                }`}
                              >
                                {plan.deliverables.map((point) => (
                                  <li
                                    key={point}
                                    className="flex items-start gap-3 py-2.5 text-[14px] leading-[23px] text-[#eaeaea]"
                                  >
                                    <Check
                                      className="mt-1 size-4 shrink-0 text-[#00ff99]"
                                      aria-hidden="true"
                                    />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>

                              <div className="mt-auto pt-6">
                                <a
                                  href={buildWhatsAppUrl(plan.whatsappMessage)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  tabIndex={isActive ? undefined : -1}
                                  className={
                                    isHighlighted
                                      ? "service-cta service-cta-primary relative inline-flex h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-[#00ff99] px-6 text-[14px] font-bold text-[#0b120e] transition-colors duration-150 hover:bg-[#00ff99]/90"
                                      : "service-cta inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[#4f4f4f] bg-[#242424] px-6 text-[14px] font-semibold text-[#eaeaea] transition-colors duration-150 hover:border-[#00ff99] hover:bg-[#00ff99]/10 hover:text-[#00ff99]"
                                  }
                                >
                                  <span>{plan.ctaLabel}</span>
                                  <ArrowUpRight
                                    className="service-cta-arrow size-4"
                                    aria-hidden="true"
                                  />
                                </a>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-[#333333] pt-10">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <h3 className="text-[16px] font-bold leading-[24px] text-white">
                Módulos adicionales y garantía
              </h3>
              <p className="mt-2 text-[14px] leading-[23px] text-[#bdbdbd]">
                Puedes sumar estas funciones a cualquier plan en un solo pago
                adicional.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8 lg:gap-8">
              {SERVICE_ADDONS.map((addon) => (
                <div
                  key={addon.id}
                  className="border-t border-[#333333] pt-4"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-[14px] font-semibold leading-[22px] text-[#eaeaea]">
                      {addon.label}
                    </p>
                    <span className="shrink-0 whitespace-nowrap tabular-nums text-[14px] font-bold leading-[22px] text-[#00ff99]">
                      {addon.price}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[23px] text-[#bdbdbd]">
                    {addon.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
