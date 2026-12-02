"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/portfolio-data";
import { MobileMenu } from "./mobile-menu";

const NAV_LINKS = [
  { id: "demos", label: "Demos" },
  { id: "servicios", label: "Servicios" },
  { id: "proceso", label: "Proceso" },
  { id: "contacto", label: "Contacto" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
    );

    NAV_LINKS.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const ctaHref = buildWhatsAppUrl(
    "Hola Roy, vi tu portafolio y quiero cotizar una página web para mi negocio."
  );

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ease-out ${
        scrolled || isMenuOpen
          ? "border-b border-[#333333] bg-[#151515]/95 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <header className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6">
        <a
          href="#inicio"
          className="flex items-center gap-3 text-gray-5 focus-visible:outline-2 focus-visible:outline-primary outline-offset-4 rounded-md"
        >
          <Image
            src="/Logo.svg"
            alt="royandresdev"
            width={36}
            height={38}
            priority
            className="h-9 w-auto"
          />
          <span className="text-xl font-bold tracking-[-0.02em] text-gray-5">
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
                      : "text-gray-4 hover:text-gray-5"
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
            className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-[length:var(--text-sm)] font-bold text-[#0B120E] transition-colors duration-150 hover:bg-primary/90"
          >
            Cotizar por WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 -mr-2 text-gray-5 hover:text-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary outline-offset-4 rounded-md"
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
