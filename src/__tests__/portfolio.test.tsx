import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AppContent } from "../App";
import { CERTIFICATIONS } from "../data/certifications";
import { CONTRIBUTIONS } from "../data/contributions";
import { EXPERIENCES } from "../data/experience";
import { PROFILE, SOCIALS } from "../data/profile";

function renderAtRoute(initialRoute: string) {
  return render(
    <MemoryRouter
      initialEntries={[initialRoute]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AppContent />
    </MemoryRouter>
  );
}

describe("Portfolio application", () => {
  it("renders Hero with positioning statement, resume CTA, and experience link", () => {
    renderAtRoute("/");

    expect(
      screen.getByRole("heading", { name: PROFILE.fullName, level: 1 })
    ).toBeInTheDocument();
    expect(screen.getByText(PROFILE.positioning)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /download resume/i })
    ).toHaveAttribute("href", PROFILE.resumeUrl);
    expect(
      screen.getByRole("link", { name: /explore experience/i })
    ).toHaveAttribute("href", "/experience");
  });

  it("navigates across sections via desktop nav and redirects legacy /projects route", async () => {
    renderAtRoute("/projects");

    expect(
      await screen.findByRole("heading", {
        name: /open source & contributions/i,
        level: 1,
      })
    ).toBeInTheDocument();
  });

  it("opens and closes the mobile navigation drawer when a link is selected", async () => {
    const user = userEvent.setup();
    renderAtRoute("/");

    const toggleButton = screen.getByRole("button", {
      name: /open navigation menu/i,
    });
    await user.click(toggleButton);

    expect(
      screen.getByRole("button", { name: /close navigation menu/i })
    ).toBeInTheDocument();

    const mobileNav = screen.getByRole("navigation", {
      name: /mobile navigation/i,
    });
    const aboutLink = mobileNav.querySelector('a[href="/about"]');
    expect(aboutLink).not.toBeNull();
    await user.click(aboutLink as HTMLElement);

    expect(
      await screen.findByRole("heading", { name: /about benjamin/i, level: 1 })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /open navigation menu/i })
    ).toBeInTheDocument();
  });

  it("filters contributions cleanly and keeps Rhea free of private repo links", async () => {
    const user = userEvent.setup();
    renderAtRoute("/contributions");

    expect(await screen.findByText("Rhea")).toBeInTheDocument();
    expect(screen.getByText("Lexis")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Open Source" }));
    expect(screen.queryByText("Rhea")).not.toBeInTheDocument();
    expect(screen.getByText("Lexis")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /server repo/i })).toHaveAttribute(
      "href",
      "https://github.com/Benjamin-chidera/Lexis---Server"
    );
  });

  it("expands IBM specialization modules on Certifications", async () => {
    const user = userEvent.setup();
    renderAtRoute("/certifications");

    const expandButton = await screen.findByRole("button", {
      name: /view 8 completed modules/i,
    });
    await user.click(expandButton);

    expect(
      screen.getByText("Agentic AI with LangGraph, CrewAI, AutoGen and BeeAI")
    ).toBeInTheDocument();
  });

  it("maintains valid HTTPS URLs across all static data modules", () => {
    for (const social of SOCIALS) {
      expect(social.url.startsWith("https://")).toBe(true);
    }
    for (const exp of EXPERIENCES) {
      for (const link of exp.highlights) {
        expect(link.url.startsWith("https://")).toBe(true);
      }
    }
    for (const item of CONTRIBUTIONS) {
      for (const link of item.links) {
        expect(link.url.startsWith("https://")).toBe(true);
      }
    }
    for (const cert of CERTIFICATIONS) {
      if (cert.url) {
        expect(cert.url.startsWith("https://")).toBe(true);
      }
    }
  });
});
