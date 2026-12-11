import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, vi } from "vitest";
import { Contact } from "./Contact";
import { Nav } from "./Nav";
import { JobmatchPreview } from "./ProjectPreviews";
import { I18nProvider } from "./i18n";

function renderWithLanguage(children: ReactNode) {
  return render(<I18nProvider>{children}</I18nProvider>);
}

describe("portfolio experience", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, "", "/");
    document.documentElement.lang = "en";
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("exposes the main navigation and section links with accessible names", () => {
    renderWithLanguage(<Nav />);

    expect(screen.getByRole("navigation", { name: "Main navigation" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "#projects");
  });

  it("switches the page to Russian and updates persistent language metadata", async () => {
    renderWithLanguage(<Nav />);

    fireEvent.click(screen.getByRole("button", { name: "RU" }));

    await waitFor(() => {
      expect(document.documentElement.lang).toBe("ru");
      expect(document.title).toBe("Махди Джафари — портфолио разработчика");
      expect(window.localStorage.getItem("portfolio-lang")).toBe("ru");
    });
  });

  it("uses the standard kk language code for the Kazakh language button", async () => {
    renderWithLanguage(<Nav />);

    fireEvent.click(screen.getByRole("button", { name: "KZ" }));

    await waitFor(() => {
      expect(document.documentElement.lang).toBe("kk");
      expect(window.localStorage.getItem("portfolio-lang")).toBe("kk");
    });
  });

  it("migrates the former kz language preference", async () => {
    window.localStorage.setItem("portfolio-lang", "kz");

    renderWithLanguage(<Nav />);

    await waitFor(() => {
      expect(document.documentElement.lang).toBe("kk");
      expect(window.localStorage.getItem("portfolio-lang")).toBe("kk");
    });
  });

  it("opens directly in the language named by a ?lang= address", async () => {
    window.history.replaceState({}, "", "/?lang=ru");

    renderWithLanguage(<Nav />);

    await waitFor(() => {
      expect(document.documentElement.lang).toBe("ru");
      expect(document.title).toBe("Махди Джафари — портфолио разработчика");
      expect(window.localStorage.getItem("portfolio-lang")).toBe("ru");
    });
  });

  it("ignores an unsupported ?lang= value and stays in English", async () => {
    window.history.replaceState({}, "", "/?lang=de");

    renderWithLanguage(<Nav />);

    await waitFor(() => expect(document.documentElement.lang).toBe("en"));
    expect(document.title).toBe("Mahdi Jafari — Developer portfolio");
    expect(window.localStorage.getItem("portfolio-lang")).toBeNull();
  });

  it("writes the chosen language into the address without reloading the page", async () => {
    renderWithLanguage(<Nav />);

    fireEvent.click(screen.getByRole("button", { name: "KZ" }));

    await waitFor(() => expect(window.location.search).toBe("?lang=kk"));
    expect(document.documentElement.lang).toBe("kk");
  });

  it("falls back to English and reports when reading local storage fails", async () => {
    const errorLog = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("Storage is unavailable");
    });

    renderWithLanguage(<Nav />);

    await waitFor(() => expect(document.documentElement.lang).toBe("en"));
    expect(errorLog).toHaveBeenCalledWith(
      "Could not read the saved language preference.",
      expect.any(DOMException),
    );
  });

  it("keeps a selected language when saving local storage fails", async () => {
    const errorLog = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Storage is unavailable");
    });

    renderWithLanguage(<Nav />);
    fireEvent.click(screen.getByRole("button", { name: "RU" }));

    await waitFor(() => expect(document.documentElement.lang).toBe("ru"));
    expect(errorLog).toHaveBeenCalledWith(
      "Could not save the language preference.",
      expect.any(DOMException),
    );
  });

  it("opens and closes the mobile menu with Escape", async () => {
    renderWithLanguage(<Nav />);
    const trigger = screen.getByRole("button", { name: "Menu" });

    fireEvent.click(trigger);
    expect(screen.getByRole("dialog", { name: "Menu" })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });

    await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "false"));
  });

  it("closes the mobile menu after choosing a section", async () => {
    renderWithLanguage(<Nav />);

    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    fireEvent.click(
      screen.getByRole("dialog", { name: "Menu" }).querySelector('a[href="#projects"]')!,
    );

    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Menu" })).toHaveAttribute(
        "aria-expanded",
        "false",
      ),
    );
  });

  it("shows translated validation messages rather than submitting an empty form", () => {
    renderWithLanguage(<Contact />);

    fireEvent.click(screen.getByRole("button", { name: "Prepare email" }));

    expect(screen.getByText("Enter your name.")).toBeInTheDocument();
    expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
    expect(screen.getByText("Enter a message.")).toBeInTheDocument();
    expect(screen.getByLabelText("Your name")).toHaveAttribute("aria-invalid", "true");
  });

  it("labels the JobMatch illustration without claiming a live product", () => {
    renderWithLanguage(<JobmatchPreview />);

    expect(screen.getByText("Illustrative preview")).toBeInTheDocument();
    expect(screen.queryByText("YOLOv8 · live")).not.toBeInTheDocument();
  });
});
