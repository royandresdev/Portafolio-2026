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
  it("muestra por defecto los planes de Sitios de presentación", () => {
    render(<Skills />);

    expect(screen.getByText("Página Web Informativa")).toBeInTheDocument();
    expect(screen.getByText("S/ 350")).toBeInTheDocument();
    expect(screen.getByText("Web Corporativa")).toBeInTheDocument();
    expect(screen.getByText("S/ 650")).toBeInTheDocument();
    expect(screen.queryByText("Tienda Online")).not.toBeInTheDocument();
  });

  it("permite alternar a la pestaña Catálogo y Tienda", () => {
    render(<Skills />);

    fireEvent.click(screen.getByRole("tab", { name: "Catálogo y Tienda" }));

    expect(screen.getByText("Catálogo WhatsApp")).toBeInTheDocument();
    expect(screen.getByText("S/ 750")).toBeInTheDocument();
    expect(screen.getByText("Tienda Online")).toBeInTheDocument();
    expect(screen.getByText("S/ 950")).toBeInTheDocument();
    expect(
      screen.queryByText("Página Web Informativa")
    ).not.toBeInTheDocument();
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
