"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/portfolio-data";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  links: readonly { readonly id: string; readonly label: string }[];
}

export function MobileMenu({
  isOpen,
  onClose,
  activeSection,
  links,
}: MobileMenuProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEscape);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  const ctaHref = buildWhatsAppUrl(
    "Hola Roy, vi tu portafolio y quiero cotizar una página web para mi negocio."
  );

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/80 backdrop-blur-sm transition-opacity duration-200 lg:hidden ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación móvil"
        aria-hidden={!isOpen}
        className={`fixed inset-x-0 top-0 z-50 flex flex-col border-b border-[#333333] bg-[#151515] px-6 pb-8 pt-6 shadow-2xl transition-[transform,opacity] duration-200 ease-out lg:hidden ${
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
        }`}
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-gray-5 transition-colors duration-150 hover:text-primary"
            aria-label="Cerrar menú"
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>

        <nav className="mt-4 flex flex-col gap-5">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={onClose}
              aria-current={activeSection === link.id ? "location" : undefined}
              className={`text-lg font-medium transition-colors duration-150 ${
                activeSection === link.id
                  ? "text-primary"
                  : "text-gray-5 hover:text-primary"
              }`}
            >
              {link.label}
            </a>
          ))}

          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-primary px-5 py-3.5 text-[length:var(--text-body)] font-bold text-[#0b120e]"
          >
            Cotizar por WhatsApp
          </a>
        </nav>
      </div>
    </>
  );
}
