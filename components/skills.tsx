"use client";

import type { CSSProperties, PointerEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICE_PLANS, buildWhatsAppUrl } from "@/lib/portfolio-data";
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
  return (
    <div className="border-t border-[#333333] bg-[#1B1B1B]">
      <section id="servicios" className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-stretch lg:justify-between lg:gap-12">
          <div className="flex flex-1 flex-col justify-between gap-10 lg:max-w-[380px]">
            <AnimateOnScroll animation="fade-up">
              <h2 className="text-[clamp(2.25rem,3.6vw,3rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#eaeaea]">
                Elige el formato ideal para tu negocio
              </h2>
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
                  Sin suscripciones mensuales obligatorias. Pagas una sola vez y
                  la web queda publicada y lista para recibir tráfico.
                </p>
              </div>
            </AnimateOnScroll>
          </div>

          <div className="service-plans-grid grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:w-[660px] lg:shrink-0">
            {SERVICE_PLANS.map((plan, index) => {
              const isHighlighted = plan.id === "landing";
              const spotlightStyle = {
                "--spotlight-color": isHighlighted
                  ? "rgba(0, 255, 153, 0.11)"
                  : "rgba(255, 255, 255, 0.06)",
              } as CSSProperties;

              return (
                <AnimateOnScroll
                  key={plan.id}
                  animation="fade-up"
                  delay={index * 130}
                  className="h-full"
                >
                  <article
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
                      <h3 className="text-[14px] font-bold leading-[23px] tracking-[-0.02em] text-[#eaeaea]">
                        {plan.label}
                      </h3>

                      <div className="mt-3 flex items-center gap-3">
                        <div className="overflow-hidden">
                          <span
                            style={{ transitionDelay: `${index * 130 + 120}ms` }}
                            className={`service-price-reveal inline-block shrink-0 whitespace-nowrap tabular-nums text-[36px] font-bold leading-[44px] xl:text-[40px] ${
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

                      <ul
                        className={`mt-5 flex-1 divide-y border-t ${
                          isHighlighted
                            ? "divide-[#00ff99]/15 border-[#00ff99]/20"
                            : "divide-[#333333] border-[#333333]"
                        }`}
                      >
                        {plan.deliverables.map((point, pointIndex) => (
                          <li
                            key={point}
                            style={{
                              transitionDelay: `${index * 130 + 170 + pointIndex * 55}ms`,
                            }}
                            className="service-deliverable-item flex items-start gap-3 py-2.5 text-[14px] leading-[23px] text-[#eaeaea]"
                          >
                            <Check
                              className="mt-1 size-4 shrink-0 text-[#00ff99]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6">
                        <a
                          href={buildWhatsAppUrl(plan.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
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
                </AnimateOnScroll>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
