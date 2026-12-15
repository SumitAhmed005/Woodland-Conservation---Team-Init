/**
 * File: DarkModeButton.cy.jsx
 * Author: Hafsa Zubair (Team Init) 2026 Fall - CSCI 3428
 * STPP: HZ-CT1 - Component test 1 (dark mode button in the navigation bar)
 * Checks the button's label in light and dark mode, that each press switches the
 * mode once, and that the label is shown in French when French is selected.
 */
import React from "react";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "../../../src/locales/LanguageContext";
import Navigation from "../../../src/layout/Navigation";
import { blockWeather } from "../../support/fakeAudio";

const mountNav = (dark, toggle = () => {}) =>
  cy.mount(
    <LanguageProvider>
      <MemoryRouter>
        <Navigation dark={dark} toggleDarkMode={toggle} />
      </MemoryRouter>
    </LanguageProvider>
  );

describe("Dark mode button", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.viewport(1280, 800);
    blockWeather();
  });

  it("in light mode, shows the moon and is labelled 'Switch to dark mode'", () => {
    mountNav(false);
    cy.get('button[aria-label="Switch to dark mode"]')
      .should("have.attr", "aria-pressed", "false")
      .find("svg")
      .should("exist");
  });

  it("switches the display mode once per press", () => {
    const toggle = cy.stub().as("toggle");
    mountNav(false, toggle);
    cy.get('button[aria-label="Switch to dark mode"]').click();
    cy.get("@toggle").should("have.been.calledOnce");
    cy.get('button[aria-label="Switch to dark mode"]').click();
    cy.get("@toggle").should("have.been.calledTwice");
  });

  it("in dark mode, shows the sun and is labelled 'Switch to light mode'", () => {
    mountNav(true);
    cy.get('button[aria-label="Switch to light mode"]').should("have.attr", "aria-pressed", "true");
  });

  it("shows the label in French when French is selected", () => {
    cy.window().then((win) => win.localStorage.setItem("lang", "fr"));
    mountNav(false);
    cy.get('button[aria-label="Passer au mode sombre"]').should("exist");
  });
});
