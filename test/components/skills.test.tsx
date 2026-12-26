import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { Skills } from "@/components/skills";

beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

describe("Componente: Skills", () => {
  it("muestra activo Sitios de presentación y oculta el panel inactivo sin desmontarlo", () => {
    const { container } = render(<Skills />);

    const tabPresentacion = screen.getByRole("tab", {
      name: "Sitios de presentación",
    });
    const tabTienda = screen.getByRole("tab", { name: "Catálogo y Tienda" });
    const panelPresentacion = container.querySelector(
      "#service-plans-panel-presentacion"
    );
    const panelTienda = container.querySelector("#service-plans-panel-tienda");

    expect(tabPresentacion).toHaveAttribute("aria-selected", "true");
    expect(tabTienda).toHaveAttribute("aria-selected", "false");
    expect(panelPresentacion).toHaveAttribute("data-active", "true");
    expect(panelPresentacion).toHaveAttribute("aria-hidden", "false");
    expect(panelTienda).toHaveAttribute("data-active", "false");
    expect(panelTienda).toHaveAttribute("aria-hidden", "true");

    const inactiveLinks = panelTienda?.querySelectorAll("a") ?? [];
    expect(inactiveLinks.length).toBeGreaterThan(0);
    inactiveLinks.forEach((link) => {
      expect(link).toHaveAttribute("tabindex", "-1");
    });

    expect(screen.getByText("Página Web Informativa")).toBeInTheDocument();
    expect(screen.getByText("S/ 350")).toBeInTheDocument();
    expect(screen.getByText("Web Corporativa")).toBeInTheDocument();
    expect(screen.getByText("S/ 650")).toBeInTheDocument();
  });

  it("alterna el estado activo al hacer clic en Catálogo y Tienda", () => {
    const { container } = render(<Skills />);

    const tabPresentacion = screen.getByRole("tab", {
      name: "Sitios de presentación",
    });
    const tabTienda = screen.getByRole("tab", { name: "Catálogo y Tienda" });
    fireEvent.click(tabTienda);

    const panelPresentacion = container.querySelector(
      "#service-plans-panel-presentacion"
    );
    const panelTienda = container.querySelector("#service-plans-panel-tienda");

    expect(tabTienda).toHaveAttribute("aria-selected", "true");
    expect(tabPresentacion).toHaveAttribute("aria-selected", "false");
    expect(panelTienda).toHaveAttribute("data-active", "true");
    expect(panelTienda).toHaveAttribute("aria-hidden", "false");
    expect(panelPresentacion).toHaveAttribute("data-active", "false");
    expect(panelPresentacion).toHaveAttribute("aria-hidden", "true");

    const activeTiendaLinks = panelTienda?.querySelectorAll("a") ?? [];
    activeTiendaLinks.forEach((link) => {
      expect(link).not.toHaveAttribute("tabindex", "-1");
    });

    const inactivePresentacionLinks =
      panelPresentacion?.querySelectorAll("a") ?? [];
    inactivePresentacionLinks.forEach((link) => {
      expect(link).toHaveAttribute("tabindex", "-1");
    });

    expect(screen.getByText("Catálogo WhatsApp")).toBeInTheDocument();
    expect(screen.getByText("S/ 750")).toBeInTheDocument();
    expect(screen.getByText("Tienda Online")).toBeInTheDocument();
    expect(screen.getByText("S/ 950")).toBeInTheDocument();
  });

  it("muestra los módulos adicionales y la garantía técnica de 30 días", () => {
    render(<Skills />);

    expect(
      screen.getByText("Módulo de reservas / citas con panel")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Panel editable de contenido")
    ).toBeInTheDocument();
    expect(screen.getAllByText("+S/ 200")).toHaveLength(2);
    expect(
      screen.getByText(/30 días de garantía técnica post-entrega/i)
    ).toBeInTheDocument();
  });
});
