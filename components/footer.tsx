import Image from "next/image";
import { SOCIAL_LINKS } from "@/lib/portfolio-data";

export default function Footer() {
  return (
    <footer className="border-t border-gray-1 bg-black-2 py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div className="flex items-start gap-4">
            <Image
              src="/Logo.svg"
              alt="royandresdev"
              width={40}
              height={42}
              className="h-10 w-auto"
            />
            <div>
              <p className="text-lg font-bold text-gray-5">royandresdev</p>
              <p className="mt-1 max-w-[34ch] text-[length:var(--text-sm)] text-gray-4">
                Páginas web rápidas enfocadas en convertir visitas en consultas
                por WhatsApp.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-[length:var(--text-sm)] font-semibold text-gray-5">
                Navegación
              </h3>
              <ul className="mt-3 flex flex-col gap-2.5 text-[length:var(--text-sm)]">
                <li>
                  <a
                    href="#demos"
                    className="text-gray-4 transition-colors duration-150 hover:text-primary"
                  >
                    Demos
                  </a>
                </li>
                <li>
                  <a
                    href="#servicios"
                    className="text-gray-4 transition-colors duration-150 hover:text-primary"
                  >
                    Servicios
                  </a>
                </li>
                <li>
                  <a
                    href="#proceso"
                    className="text-gray-4 transition-colors duration-150 hover:text-primary"
                  >
                    Proceso
                  </a>
                </li>
                <li>
                  <a
                    href="#contacto"
                    className="text-gray-4 transition-colors duration-150 hover:text-primary"
                  >
                    Contacto
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[length:var(--text-sm)] font-semibold text-gray-5">
                Canales
              </h3>
              <ul className="mt-3 flex flex-col gap-2.5 text-[length:var(--text-sm)]">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-4 transition-colors duration-150 hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-1 pt-6 text-[length:var(--text-sm)] text-gray-4">
          <p>© 2026 royandresdev · Lima, Perú</p>
        </div>
      </div>
    </footer>
  );
}
