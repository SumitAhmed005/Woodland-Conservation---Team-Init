/**
 * File: LanguageIntegration.cy.jsx
 * Author: Sumit Ahmed (Team Init) 2026 Fall - CSCI 3428
 * STPP: SA-IT1 - Integration test (LanguageProvider + Navigation + Homepage), top-down
 * Driver: mounts only these three parts inside a MemoryRouter. The weather call
 * to Open-Meteo is stubbed so the test runs without the external API.
 */
import React from "react";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "../../../src/locales/LanguageContext";
import Navigation from "../../../src/layout/Navigation";
import Homepage from "../../../src/pages/Homepage";
import en from "../../../src/locales/en.json";
import fr from "../../../src/locales/fr.json";
import { blockWeather } from "../../support/fakeAudio";

const Driver = () => (
  <LanguageProvider>
    <MemoryRouter>
      <Navigation dark={false} toggleDarkMode={() => {}} />
      <main style={{ paddingTop: 140 }}>
        <Homepage dark={false} />
      </main>
    </MemoryRouter>
  </LanguageProvider>
);

describe("Language integration: Navigation + Homepage", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.viewport(1280, 900);
    blockWeather();
    cy.mount(<Driver />);
  });

  it("selecting French changes the Homepage title and body text", () => {
    cy.get("h1").should("contain", en.home.title);
    cy.get('[data-testid="language-select"]').select("fr");
    cy.get("h1").should("contain", fr.home.title);
    cy.contains(fr.home.eyebrow).should("exist");
  });

  it("switching back to English restores the original text", () => {
    cy.get('[data-testid="language-select"]').select("fr");
    cy.get("h1").should("contain", fr.home.title);
    cy.get('[data-testid="language-select"]').select("en");
    cy.get("h1").should("contain", en.home.title);
    cy.contains(en.home.eyebrow).should("exist");
  });
});
