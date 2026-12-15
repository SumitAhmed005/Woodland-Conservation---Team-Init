/**
 * File: LanguageContext.cy.jsx
 * Author: Sumit Ahmed (Team Init) 2026 Fall - CSCI 3428
 * STPP: SA-CT1 - Component test 1 (LanguageContext, the t() function)
 * Checks that t() returns English and French text, falls back to English when
 * a key is missing, and that the chosen language is saved and restored.
 */
import React from "react";
import { LanguageProvider, useLanguage } from "../../../src/locales/LanguageContext";
import fr from "../../../src/locales/fr.json";

// Small test component that shows the current language and one translated key
const Probe = ({ textKey }) => {
  const { lang, setLang, t } = useLanguage();
  return (
    <div>
      <p data-cy="lang">{lang}</p>
      <p data-cy="text">{t(textKey)}</p>
      <button onClick={() => setLang("en")}>en</button>
      <button onClick={() => setLang("fr")}>fr</button>
      <button onClick={() => setLang("mic")}>mic</button>
    </div>
  );
};

const mountProbe = (textKey = "nav.home") =>
  cy.mount(
    <LanguageProvider>
      <Probe textKey={textKey} />
    </LanguageProvider>
  );

describe("LanguageContext t() function", () => {
  beforeEach(() => cy.clearLocalStorage());

  it("returns the English text in English", () => {
    mountProbe();
    cy.get('[data-cy="lang"]').should("have.text", "en");
    cy.get('[data-cy="text"]').should("have.text", "Home");
  });

  it("returns the French text in French", () => {
    mountProbe();
    cy.contains("button", "fr").click();
    cy.get('[data-cy="text"]').should("have.text", "Accueil");
  });

  it("falls back to English when a key is missing in French", () => {
    const saved = fr.nav.home;
    delete fr.nav.home; // pretend the French text is missing
    mountProbe();
    cy.contains("button", "fr").click();
    cy.get('[data-cy="text"]').should("have.text", "Home");
    cy.then(() => {
      fr.nav.home = saved; // put it back for the other tests
    });
  });

  it("falls back to English when a key is missing in Mi'kmaq", () => {
    mountProbe();
    cy.contains("button", "mic").click();
    cy.get('[data-cy="lang"]').should("have.text", "mic");
    cy.get('[data-cy="text"]').should("have.text", "Home");
  });

  it("saves the chosen language and restores it when mounted again", () => {
    mountProbe();
    cy.contains("button", "fr").click();
    cy.window().its("localStorage").invoke("getItem", "lang").should("eq", "fr");
    mountProbe(); // mount a fresh copy
    cy.get('[data-cy="lang"]').should("have.text", "fr");
    cy.get('[data-cy="text"]').should("have.text", "Accueil");
  });
});
