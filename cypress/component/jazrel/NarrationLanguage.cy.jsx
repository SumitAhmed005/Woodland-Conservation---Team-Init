/**
 * File: NarrationLanguage.cy.jsx
 * Author: Jazrel Bueno (Team Init) 2026 Fall - CSCI 3428
 * STPP: JB-CT2 - Component test 2 (NarrationButton language), generated with AI
 * Checks that the English or French recording plays based on the selected language.
 */
import React from "react";
import { LanguageProvider } from "../../../src/locales/LanguageContext";
import NarrationButton from "../../../src/components/NarrationButton";
import { fakeAudio } from "../../support/fakeAudio";

const mountIn = (lang) => {
  cy.window().then((win) => win.localStorage.setItem("lang", lang));
  cy.mount(
    <LanguageProvider>
      <NarrationButton filename="home-intro.mp3" />
    </LanguageProvider>
  );
};

describe("NarrationButton language", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.window().then(fakeAudio);
  });

  it("plays the English recording when English is selected", () => {
    mountIn("en");
    cy.contains("button", "Listen").click();
    cy.get("@play").its("lastCall.thisValue.src").should("include", "/audio/en/home-intro.mp3");
  });

  it("plays the French recording when French is selected", () => {
    mountIn("fr");
    cy.contains("button", "Écouter").click();
    cy.get("@play").its("lastCall.thisValue.src").should("include", "/audio/fr/home-intro.mp3");
  });
});
