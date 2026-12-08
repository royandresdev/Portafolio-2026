"use client";

import Image from "next/image";
import { Lock } from "lucide-react";
import { useEffect, useState } from "react";
import { PROCESS_STEPS } from "@/lib/portfolio-data";
import { AnimateOnScroll } from "./animate-on-scroll";

const PREVIEW_IMAGES = Array.from(
  new Map(
    PROCESS_STEPS.map((step) => [
      step.previewImage,
      { src: step.previewImage, alt: step.previewAlt },
    ])
  ).values()
);

export function Process() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!prefersReducedMotion) {
      setIsAutoPlaying(true);
    }
  }, []);

  useEffect(() => {
    if (!isAutoPlaying || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isPaused]);

  const activeStep = PROCESS_STEPS[activeIndex];

  function handleSelectStep(index: number) {
    setActiveIndex(index);
    setIsAutoPlaying(false);
  }

  return (
    <section id="proceso" className="overflow-x-clip bg-[#f2f2f0] text-[#242622]">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
        <div
          className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start lg:gap-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="flex flex-col items-start">
            <AnimateOnScroll animation="fade-up">
              <h2 className="text-[clamp(2rem,3.4vw,2.625rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#242622]">
                Trabajamos sin riesgo para tu inversión
              </h2>
              <p className="mt-4 max-w-[52ch] text-[16px] leading-[26px] text-[#50534d]">
                Un proceso directo pensado para dueños de negocio que necesitan
                resultados rápidos sin trámites técnicos.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll
              animation="fade-up"
              delay={100}
              className="mt-10 w-full lg:mt-12"
            >
              <div className="w-full border border-dashed border-[#d1d6d4] bg-white">
              {PROCESS_STEPS.map((item, index) => {
                const isActive = index === activeIndex;
                const activeBorderClass =
                  index === 0
                    ? "border-b border-dashed border-[#00764b]"
                    : index === PROCESS_STEPS.length - 1
                      ? "border-t border-dashed border-[#00764b]"
                      : "border-y border-dashed border-[#00764b]";

                const inactiveBorderClass =
                  index < PROCESS_STEPS.length - 1 && activeIndex !== index + 1
                    ? "border-b border-dashed border-[#d1d6d4]"
                    : "";

                return (
                  <div
                    key={item.step}
                    className={`transition-colors duration-300 ease-out ${
                      isActive
                        ? `bg-[#f4f9f7] ${activeBorderClass}`
                        : `bg-white hover:bg-[#fafbfa] ${inactiveBorderClass}`
                    }`}
                  >
                    <h3 className="w-full text-base">
                      <button
                        type="button"
                        aria-expanded={isActive}
                        aria-controls={`process-panel-${index}`}
                        onClick={() => handleSelectStep(index)}
                        className={`flex w-full items-start gap-6 text-left transition-[padding] duration-300 ease-out focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#00764b] ${
                          isActive ? "px-6 pt-6 pb-1.5" : "p-6"
                        }`}
                      >
                        <span
                          className={`w-16 shrink-0 pt-[3px] text-[13px] font-bold leading-[21px] transition-colors duration-300 ${
                            isActive ? "text-[#00764b]" : "text-[#666e69]"
                          }`}
                        >
                          {item.step}
                        </span>
                        <span className="flex-1">
                          <span
                            className={`block text-[18px] font-bold leading-[26px] tracking-[-0.02em] transition-colors duration-300 ${
                              isActive ? "text-[#00764b]" : "text-[#1a1f1c]"
                            }`}
                          >
                            {item.title}
                          </span>
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`process-panel-${index}`}
                      data-open={isActive}
                      aria-hidden={!isActive}
                      inert={!isActive}
                      className="process-accordion-panel"
                    >
                      <div className="overflow-hidden">
                        <div className="process-accordion-content px-6 pb-6">
                          <p className="pl-0 text-[15px] leading-[26px] text-[#50534d] sm:pl-[88px]">
                            {item.description}
                          </p>

                          <div className="mt-4 h-[2px] w-full overflow-hidden bg-[#e8f0ec]">
                            {isActive && isAutoPlaying && !isPaused ? (
                              <div
                                key={`progress-${activeIndex}`}
                                className="animate-process-bar h-full w-full bg-[#00764b]"
                              />
                            ) : (
                              <div
                                className="h-full bg-[#00764b] transition-[width] duration-300"
                                style={{ width: item.staticProgress }}
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              </div>
            </AnimateOnScroll>
          </div>

          <AnimateOnScroll animation="fade-left" delay={160}>
            <div
              className="relative flex h-[440px] w-full flex-col items-center overflow-hidden border border-dashed border-[#d1d6d4] bg-[#f8f9f8] pb-6 sm:h-[550px]"
              style={{
                backgroundImage: 'url("/process/grid-pattern.png")',
                backgroundSize: "108px 108px",
              }}
            >
              <div className="flex h-[28px] w-full shrink-0 items-center border-b border-dashed border-[#d1d6d4] bg-white px-6 sm:px-8">
                <div className="relative flex h-full flex-1 items-center overflow-hidden">
                  {PROCESS_STEPS.map((item, index) => {
                    const isCurrent = index === activeIndex;
                    return (
                      <span
                        key={item.step}
                        data-active={isCurrent}
                        aria-hidden={!isCurrent}
                        className="process-label-item absolute left-0 text-[12px] tracking-[-0.04em] text-[#515e57]/60"
                      >
                        {item.previewLabel}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div
                data-visible={activeStep.showUrlBar}
                aria-hidden={!activeStep.showUrlBar}
                className="process-url-bar shrink-0"
              >
                <div className="overflow-hidden">
                  <div className="pt-4">
                    <div className="flex items-center gap-1.5 rounded-full border border-[#d1d6d4] bg-white/90 px-3 py-1 text-[11px] leading-4 text-[#404d45]">
                      <Lock
                        className="size-3 shrink-0 text-[#2cb366]"
                        aria-hidden="true"
                      />
                      <span>https://www.estudio.com</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative mt-4 w-[89%] max-w-[469px] flex-1 overflow-hidden">
                {PREVIEW_IMAGES.map((img) => {
                  const isCurrent = activeStep.previewImage === img.src;
                  return (
                    <div
                      key={img.src}
                      data-active={isCurrent}
                      aria-hidden={!isCurrent}
                      className="process-preview-layer absolute inset-0"
                    >
                      <Image
                        src={img.src}
                        alt={isCurrent ? activeStep.previewAlt : ""}
                        width={469}
                        height={822}
                        loading="eager"
                        sizes="(max-width: 1024px) 89vw, 469px"
                        className="h-auto w-full object-contain object-top"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
