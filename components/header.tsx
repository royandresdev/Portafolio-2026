"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, buildWhatsAppUrl } from "@/lib/portfolio-data";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline", "scroll()");
    const allowMotion = window.matchMedia(
      "(prefers-reduced-motion: no-preference)"
    ).matches;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);

      if (!supportsScrollTimeline && allowMotion && progressRef.current) {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0;
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      if (y < 140) {
        setActiveSection("");
        return;
      }

      let current = "";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ctaHref = buildWhatsAppUrl(
    "Hola Roy, vi tu portafolio y quiero cotizar una página web para mi negocio."
  );

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ease-out ${
        scrolled || isMenuOpen
          ? "border-b border-[#333333] bg-[#151515]/95 backdrop-blur-md"
          : "border-b border-white/10 bg-[#151515]/75 backdrop-blur-md"
      }`}
    >
      <header className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6">
        <a
          href="#inicio"
          className="flex items-center gap-3 rounded-md text-[#eaeaea] outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary"
        >
          <Image
            src="/Logo.svg"
            alt="royandresdev"
            width={34}
            height={36}
            priority
            className="h-9 w-auto"
          />
          <span className="text-xl font-bold tracking-[-0.02em] text-[#eaeaea]">
            royandresdev
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={
                    activeSection === link.id ? "location" : undefined
                  }
                  className={`text-[length:var(--text-sm)] font-medium transition-colors duration-150 ${
                    activeSection === link.id
                      ? "text-primary"
                      : "text-white hover:text-primary"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[41px] items-center justify-center rounded-lg bg-primary px-5 text-[length:var(--text-sm)] font-bold text-[#0b120e] transition-colors duration-150 hover:bg-primary/90"
          >
            Cotizar por WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="-mr-2 rounded-md p-2 text-white transition-colors duration-150 hover:text-primary outline-offset-4 focus-visible:outline-2 focus-visible:outline-primary lg:hidden"
          aria-label={
            isMenuOpen
              ? "Cerrar menú de navegación"
              : "Abrir menú de navegación"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? (
            <X className="size-6" aria-hidden="true" />
          ) : (
            <Menu className="size-6" aria-hidden="true" />
          )}
        </button>
      </header>

      <div
        ref={progressRef}
        aria-hidden="true"
        className="scroll-progress-bar pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[#00ff99] shadow-[0_0_10px_rgba(0,255,153,0.45)]"
      />

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        activeSection={activeSection}
        links={NAV_LINKS}
      />
    </div>
  );
}

export default Header;
