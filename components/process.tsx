"use client";

import Image from "next/image";
import { Lock } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { PROCESS_STEPS } from "@/lib/portfolio-data";
import { AnimateOnScroll } from "./animate-on-scroll";

const DESKTOP_STEP_MS = 6000;
const MOBILE_STEP_MS = 8000;

const PREVIEW_IMAGES = Array.from(
  new Map(
    PROCESS_STEPS.map((step) => [
      step.previewImage,
      { src: step.previewImage, alt: step.previewAlt },
    ])
  ).values()
);

export function Process() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const isProgrammaticScrollRef = useRef(false);
  const programmaticTimerRef = useRef<number | null>(null);
  const hasManualSwipeRef = useRef(false);
  const scrollRafRef = useRef<number | null>(null);

  const clearProgrammaticTimer = useCallback(() => {
    if (programmaticTimerRef.current !== null) {
      window.clearTimeout(programmaticTimerRef.current);
      programmaticTimerRef.current = null;
    }
  }, []);

  const scrollCarouselTo = useCallback(
    (index: number) => {
      const track = carouselRef.current;
      const card = cardRefs.current[index];
      if (!track || !card || typeof track.scrollTo !== "function") return;

      const paddingLeft = parseFloat(window.getComputedStyle(track).paddingLeft) || 24;
      const targetLeft = Math.max(0, card.offsetLeft - paddingLeft);

      isProgrammaticScrollRef.current = true;
      hasManualSwipeRef.current = false;
      clearProgrammaticTimer();
      track.scrollTo({ left: targetLeft, behavior: "smooth" });
      programmaticTimerRef.current = window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
        programmaticTimerRef.current = null;
      }, 650);
    },
    [clearProgrammaticTimer]
  );

  useEffect(() => {
    if (typeof window.matchMedia !== "function") {
      setIsAutoPlaying(true);
      setIsDesktop(true);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!reducedMotion.matches) {
      setIsAutoPlaying(true);
    }

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(desktopQuery.matches);

    const handleDesktopChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches);
    };

    desktopQuery.addEventListener("change", handleDesktopChange);
    return () => {
      desktopQuery.removeEventListener("change", handleDesktopChange);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      clearProgrammaticTimer();
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, [clearProgrammaticTimer]);

  const autoPlayDurationMs = isDesktop ? DESKTOP_STEP_MS : MOBILE_STEP_MS;
  const isTimerRunning = isAutoPlaying && isInView && !isPaused;

  useEffect(() => {
    if (!isTimerRunning) return;

    const timer = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % PROCESS_STEPS.length;
      setActiveIndex(nextIndex);
      if (!isDesktop) {
        scrollCarouselTo(nextIndex);
      }
    }, autoPlayDurationMs);

    return () => window.clearTimeout(timer);
  }, [
    activeIndex,
    autoPlayDurationMs,
    isDesktop,
    isTimerRunning,
    scrollCarouselTo,
  ]);

  const activeStep = PROCESS_STEPS[activeIndex];

  function handleSelectStep(index: number) {
    setIsAutoPlaying(false);
    setActiveIndex(index);
    if (!isDesktop) {
      scrollCarouselTo(index);
    }
  }

  function markManualInteraction() {
    hasManualSwipeRef.current = true;
    isProgrammaticScrollRef.current = false;
    clearProgrammaticTimer();
  }

  function handleCarouselScroll() {
    if (isProgrammaticScrollRef.current) return;

    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
    }

    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const track = carouselRef.current;
      if (!track || isProgrammaticScrollRef.current) return;

      let closestIndex = 0;
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 12) {
        closestIndex = PROCESS_STEPS.length - 1;
      } else {
        const paddingLeft =
          parseFloat(window.getComputedStyle(track).paddingLeft) || 24;
        const targetLeft = track.scrollLeft + paddingLeft;
        let minDistance = Infinity;

        cardRefs.current.forEach((card, index) => {
          if (!card) return;
          const distance = Math.abs(card.offsetLeft - targetLeft);
          if (distance < minDistance) {
            minDistance = distance;
            closestIndex = index;
          }
        });
      }

      if (closestIndex !== activeIndex) {
        setActiveIndex(closestIndex);
        if (hasManualSwipeRef.current) {
          setIsAutoPlaying(false);
        }
      }
    });
  }

  return (
    <section
      id="proceso"
      ref={sectionRef}
      className="overflow-x-clip bg-[#f2f2f0] text-[#242622]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-12">
          {/* Encabezado compartido */}
          <div className="lg:col-start-1 lg:row-start-1">
            <AnimateOnScroll animation="fade-up">
              <h2 className="text-[clamp(2rem,3.4vw,2.625rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#242622]">
                Trabajamos sin riesgo para tu inversión
              </h2>
              <p className="mt-4 max-w-[52ch] text-[16px] leading-[26px] text-[#50534d]">
                Un proceso directo pensado para dueños de negocio que necesitan
                resultados rápidos sin trámites técnicos.
              </p>
            </AnimateOnScroll>
          </div>

          {/* Mobile (< lg): Opción 4B — Selector superior sincronizado + Carrusel con peek */}
          <div className="mt-8 lg:hidden">
            <AnimateOnScroll animation="fade-up" delay={100}>
              <div
                role="tablist"
                aria-label="Pasos del proceso"
                className="grid grid-cols-3 border border-dashed border-[#d1d6d4] bg-white"
              >
              {PROCESS_STEPS.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    id={`process-tab-${index}`}
                    aria-selected={isActive}
                    aria-controls={`process-slide-${index}`}
                    onClick={() => handleSelectStep(index)}
                    className={`relative flex min-h-[44px] items-center justify-center px-2 text-[13px] font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#00764b] ${
                      isActive
                        ? "z-10 -m-px border border-dashed border-[#00764b] bg-[#f4f9f7] text-[#00764b]"
                        : `bg-white text-[#666e69] ${
                            index > 0 ? "border-l border-dashed border-[#d1d6d4]" : ""
                          }`
                    }`}
                  >
                    <span>{item.step}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2.5px] overflow-hidden bg-[#d9ebe3]"
                      >
                        {isTimerRunning ? (
                          <span
                            key={`mobile-progress-${activeIndex}`}
                            className="animate-process-bar block h-full w-full bg-[#00764b]"
                            style={
                              {
                                "--process-duration": `${MOBILE_STEP_MS}ms`,
                              } as CSSProperties
                            }
                          />
                        ) : (
                          <span className="block h-full w-full bg-[#00764b]" />
                        )}
                      </span>
                    )}
                  </button>
                );
              })}
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll
              animation="fade-left"
              delay={180}
              className="process-mobile-reveal -mx-6 mt-4"
            >
              <div
                ref={carouselRef}
                onScroll={handleCarouselScroll}
                onTouchStart={() => {
                  markManualInteraction();
                  setIsPaused(true);
                }}
                onTouchEnd={() => setIsPaused(false)}
                onTouchCancel={() => setIsPaused(false)}
                onPointerDown={markManualInteraction}
                onWheel={markManualInteraction}
                className="process-carousel-track relative flex items-stretch gap-3 overflow-x-auto scroll-smooth px-6 scroll-px-6 snap-x snap-mandatory"
              >
                {PROCESS_STEPS.map((item, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <article
                      key={item.step}
                      id={`process-slide-${index}`}
                      role="tabpanel"
                      aria-labelledby={`process-tab-${index}`}
                      data-active={isActive}
                      ref={(el) => {
                        cardRefs.current[index] = el;
                      }}
                      className={`process-mobile-card flex w-[84%] shrink-0 snap-start flex-col border border-dashed bg-white sm:w-[72%] ${
                        isActive ? "border-[#00764b]" : "border-[#d1d6d4]"
                      }`}
                    >
                    <div
                      className={`flex-1 border-b border-dashed border-[#d1d6d4] px-5 py-4 transition-colors duration-300 ${
                        isActive ? "bg-[#f4f9f7]" : "bg-white"
                      }`}
                    >
                      <h3
                        className={`text-[18px] font-bold leading-[24px] tracking-[-0.02em] transition-colors duration-300 ${
                          isActive ? "text-[#00764b]" : "text-[#1a1f1c]"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[22px] text-[#50534d]">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex h-7 shrink-0 items-center justify-between border-b border-dashed border-[#d1d6d4] bg-white px-4">
                      <span className="text-[12px] tracking-[-0.03em] text-[#515e57]/70">
                        {item.previewLabel}
                      </span>
                      {item.showUrlBar && (
                        <span className="process-mobile-live inline-flex items-center gap-1 rounded-full bg-[#e6f5ee] px-2 py-0.5 text-[10px] font-semibold leading-none text-[#00764b]">
                          <span
                            className="size-1.5 rounded-full bg-[#2cb366]"
                            aria-hidden="true"
                          />
                          En línea
                        </span>
                      )}
                    </div>

                    <div
                      className="relative flex h-[250px] shrink-0 flex-col items-center overflow-hidden bg-[#f8f9f8] px-3 pt-3 sm:h-[300px]"
                      style={{
                        backgroundImage: 'url("/process/grid-pattern.png")',
                        backgroundSize: "108px 108px",
                      }}
                    >
                      {item.showUrlBar && (
                        <div className="process-mobile-live mb-2.5 flex shrink-0 items-center gap-1.5 rounded-full border border-[#d1d6d4] bg-white/95 px-3 py-1 text-[11px] leading-4 text-[#404d45]">
                          <Lock
                            className="size-3 shrink-0 text-[#2cb366]"
                            aria-hidden="true"
                          />
                          <span>https://www.estudio.com</span>
                        </div>
                      )}

                      <div className="process-mobile-preview relative w-full flex-1 overflow-hidden">
                        <Image
                          src={item.previewImage}
                          alt={item.previewAlt}
                          width={469}
                          height={822}
                          loading="eager"
                          sizes="(max-width: 640px) 78vw, 66vw"
                          className="h-auto w-full object-contain object-top"
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-up" delay={260} className="mt-4">
              <div className="flex flex-col items-center gap-1">
                <div
                  className="flex items-center"
                  role="group"
                  aria-label="Indicadores de paso"
                >
                  {PROCESS_STEPS.map((item, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={item.step}
                        type="button"
                        aria-label={`Ir al ${item.step}`}
                        aria-current={isActive ? "step" : undefined}
                        onClick={() => handleSelectStep(index)}
                        className="flex items-center justify-center px-1 py-2.5 focus-visible:outline-2 focus-visible:outline-[#00764b]"
                      >
                        <span
                          className={`block h-[4px] rounded-full transition-all duration-300 ${
                            isActive ? "w-7 bg-[#00764b]" : "w-3 bg-[#d1d6d4]"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
                <p className="text-[12px] text-[#666e69]">
                  Desliza o toca un paso →
                </p>
              </div>
            </AnimateOnScroll>
          </div>

          {/* Desktop (lg+): Acordeón original intacto */}
          <div
            className="mt-12 hidden w-full lg:col-start-1 lg:row-start-2 lg:block"
            onMouseEnter={() => {
              if (isDesktop) setIsPaused(true);
            }}
            onMouseLeave={() => {
              if (isDesktop) setIsPaused(false);
            }}
            onFocus={() => {
              if (isDesktop) setIsPaused(true);
            }}
            onBlur={() => {
              if (isDesktop) setIsPaused(false);
            }}
          >
            <AnimateOnScroll animation="fade-up" delay={100} className="w-full">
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
                    index < PROCESS_STEPS.length - 1 &&
                    activeIndex !== index + 1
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
                              {isActive && isTimerRunning ? (
                                <div
                                  key={`progress-${activeIndex}`}
                                  className="animate-process-bar h-full w-full bg-[#00764b]"
                                  style={
                                    {
                                      "--process-duration": `${DESKTOP_STEP_MS}ms`,
                                    } as CSSProperties
                                  }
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

          {/* Desktop (lg+): Visor de preview original intacto */}
          <div
            className="hidden lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block"
            onMouseEnter={() => {
              if (isDesktop) setIsPaused(true);
            }}
            onMouseLeave={() => {
              if (isDesktop) setIsPaused(false);
            }}
            onFocus={() => {
              if (isDesktop) setIsPaused(true);
            }}
            onBlur={() => {
              if (isDesktop) setIsPaused(false);
            }}
          >
            <AnimateOnScroll animation="fade-left" delay={160}>
              <div
                className="relative flex h-[550px] w-full flex-col items-center overflow-hidden border border-dashed border-[#d1d6d4] bg-[#f8f9f8] pb-6"
                style={{
                  backgroundImage: 'url("/process/grid-pattern.png")',
                  backgroundSize: "108px 108px",
                }}
              >
                <div className="flex h-[28px] w-full shrink-0 items-center justify-between border-b border-dashed border-[#d1d6d4] bg-white px-8">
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

                  <span
                    aria-hidden={!activeStep.showUrlBar}
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full bg-[#e6f5ee] px-2 py-0.5 text-[10px] font-semibold leading-none text-[#00764b] transition-opacity duration-300 ${
                      activeStep.showUrlBar ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <span
                      className="size-1.5 rounded-full bg-[#2cb366]"
                      aria-hidden="true"
                    />
                    En línea
                  </span>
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
      </div>
    </section>
  );
}
