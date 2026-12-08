import Image from "next/image";
import { NAV_LINKS, SOCIAL_LINKS } from "@/lib/portfolio-data";
import { AnimateOnScroll } from "./animate-on-scroll";

export default function Footer() {
  return (
    <footer className="border-t border-[#333333] bg-[#151515] py-14">
      <div className="mx-auto max-w-6xl px-6">
        <AnimateOnScroll animation="fade-up">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div className="flex items-start gap-4">
            <Image
              src="/Logo.svg"
              alt="royandresdev"
              width={38}
              height={40}
              className="h-10 w-auto"
            />
            <div>
              <p className="text-[18px] font-bold leading-[28px] text-[#eaeaea]">
                royandresdev
              </p>
              <p className="mt-1 max-w-[326px] text-[14px] leading-[21px] text-[#bdbdbd]">
                Sitios web rápidos y claros pensados para atraer mejores
                clientes.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-[14px] font-semibold leading-[21px] text-[#eaeaea]">
                Navegación
              </h3>
              <ul className="mt-3 flex flex-col gap-2.5 text-[14px] leading-[21px]">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className="text-[#bdbdbd] transition-colors duration-150 hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] font-semibold leading-[21px] text-[#eaeaea]">
                Canales
              </h3>
              <ul className="mt-3 flex flex-col gap-2.5 text-[14px] leading-[21px]">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#bdbdbd] transition-colors duration-150 hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

          <div className="mt-12 border-t border-[#333333] pt-6 text-[14px] leading-[21px] text-[#bdbdbd]">
            <p>© 2026 royandresdev · Lima, Perú</p>
          </div>
        </AnimateOnScroll>
      </div>
    </footer>
  );
}
