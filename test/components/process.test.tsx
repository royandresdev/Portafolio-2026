import { render, screen, fireEvent, act, within } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Process } from "@/components/process";

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    className,
  }: {
    src: string;
    alt: string;
    className?: string;
  }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={className} />
  ),
}));

type ObserverCallback = (
  entries: Array<{ isIntersecting: boolean; target: Element }>
) => void;

let observerCallbacks: ObserverCallback[] = [];

function setupMobileEnvironment() {
  observerCallbacks = [];

  vi.stubGlobal(
    "IntersectionObserver",
    vi.fn(function (callback: ObserverCallback) {
      observerCallbacks.push(callback);
      return {
        observe: vi.fn(),
        unobserve: vi.fn(),
        disconnect: vi.fn(),
        takeRecords: vi.fn(() => []),
      };
    })
  );

  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))
  );

  Element.prototype.scrollTo = vi.fn();
}

function triggerInView(isIntersecting = true) {
  act(() => {
    observerCallbacks.forEach((cb) => {
      cb([{ isIntersecting, target: document.body }]);
    });
  });
}

describe("Componente: Process", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    setupMobileEnvironment();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("inicia en Paso 1 y no repite 'Paso X' dentro de las tarjetas móviles", () => {
    render(<Process />);

    const tab1 = screen.getByRole("tab", { name: "Paso 1" });
    const tab2 = screen.getByRole("tab", { name: "Paso 2" });
    const tab3 = screen.getByRole("tab", { name: "Paso 3" });

    expect(tab1).toHaveAttribute("aria-selected", "true");
    expect(tab2).toHaveAttribute("aria-selected", "false");
    expect(tab3).toHaveAttribute("aria-selected", "false");

    const panels = screen.getAllByRole("tabpanel");
    expect(panels).toHaveLength(3);

    expect(
      within(panels[0]).getByRole("heading", {
        name: /Propuesta visual sin adelanto/i,
      })
    ).toBeInTheDocument();

    panels.forEach((panel, idx) => {
      expect(
        within(panel).queryByText(new RegExp(`^Paso\\s+${idx + 1}$`, "i"))
      ).not.toBeInTheDocument();
    });
  });

  it("avanza automáticamente en mobile cada 8s solo cuando entra en viewport", () => {
    render(<Process />);

    act(() => {
      vi.advanceTimersByTime(9000);
    });
    expect(screen.getByRole("tab", { name: "Paso 1" })).toHaveAttribute(
      "aria-selected",
      "true"
    );

    triggerInView(true);

    act(() => {
      vi.advanceTimersByTime(7900);
    });
    expect(screen.getByRole("tab", { name: "Paso 1" })).toHaveAttribute(
      "aria-selected",
      "true"
    );

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.getByRole("tab", { name: "Paso 2" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
  });

  it("al seleccionar el tab Paso 3 muestra 'En línea' + SSL y desactiva el autoplay", () => {
    render(<Process />);
    triggerInView(true);

    const tab3 = screen.getByRole("tab", { name: "Paso 3" });
    fireEvent.click(tab3);

    expect(tab3).toHaveAttribute("aria-selected", "true");

    const panels = screen.getAllByRole("tabpanel");
    expect(within(panels[2]).getByText("En línea")).toBeInTheDocument();
    expect(
      within(panels[2]).getByText("https://www.estudio.com")
    ).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(10000);
    });
    expect(tab3).toHaveAttribute("aria-selected", "true");
  });
});
