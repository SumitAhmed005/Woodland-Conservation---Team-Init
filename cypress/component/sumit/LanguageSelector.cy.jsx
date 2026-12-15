/**
 * File: LanguageSelector.cy.jsx
 * Author: Sumit Ahmed (Team Init) 2026 Fall - CSCI 3428
 * STPP: SA-CT2 - Component test 2 (Navigation language selector), generated with AI
 * Checks the selector offers EN, FR and MI'K, and that choosing FR changes the
 * navigation links to French and shows FR as the selected value.
 */
import React from "react";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "../../../src/locales/LanguageContext";
import Navigation from "../../../src/layout/Navigation";
import { blockWeather } from "../../support/fakeAudio";

const mountNav = () =>
  cy.mount(
    <LanguageProvider>
      <MemoryRouter>
        <Navigation dark={false} toggleDarkMode={() => {}} />
      </MemoryRouter>
    </LanguageProvider>
  );

describe("Navigation language selector", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.viewport(1280, 800);
    blockWeather();
  });

  it("offers EN, FR and MI'K", () => {
    mountNav();
    cy.get('[data-testid="language-select"] option').then((options) => {
      expect([...options].map((o) => o.textContent)).to.deep.equal(["EN", "FR", "MI'K"]);
    });
    cy.get('[data-testid="language-select"]').should("have.value", "en");
  });

  it("changes the navigation links to French when FR is chosen", () => {
    mountNav();
    cy.contains("a", "Home").should("exist");
    cy.get('[data-testid="language-select"]').select("fr");
    cy.get('[data-testid="language-select"]').should("have.value", "fr");
    cy.contains("a", "Accueil").should("exist");
    cy.contains("a", "À propos").should("exist");
    cy.contains("a", "Carte").should("exist");
  });
});
