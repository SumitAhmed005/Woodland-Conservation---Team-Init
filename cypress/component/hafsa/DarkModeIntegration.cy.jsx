/**
 * File: DarkModeIntegration.cy.jsx
 * Author: Hafsa Zubair (Team Init) 2026 Fall - CSCI 3428
 * STPP: HZ-IT1 - Integration test (useDarkMode + dark mode button), bottom-up
 * Driver: stands in for App and connects useDarkMode to the navigation button
 * only, so there are no pages, map or audio.
 */
import React from "react";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "../../../src/locales/LanguageContext";
import Navigation from "../../../src/layout/Navigation";
import useDarkMode from "../../../src/appearance/useDarkMode";
import { blockWeather } from "../../support/fakeAudio";

const Driver = () => {
  const { dark, toggleDarkMode } = useDarkMode();
  return (
    <LanguageProvider>
      <MemoryRouter>
        <Navigation dark={dark} toggleDarkMode={toggleDarkMode} />
      </MemoryRouter>
    </LanguageProvider>
  );
};

const bodyIsDark = (expected) =>
  cy.document().its("body.classList").invoke("contains", "dark").should("eq", expected);

describe("Dark mode integration", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.document().then((doc) => doc.body.classList.remove("dark"));
    cy.viewport(1280, 800);
    blockWeather();
  });

  it("a first-time visitor starts in light mode, and the button switches modes", () => {
    cy.mount(<Driver />);
    bodyIsDark(false);
    cy.get('button[aria-label="Switch to dark mode"]').click();
    bodyIsDark(true);
    cy.get('button[aria-label="Switch to light mode"]').click();
    bodyIsDark(false);
    cy.get('button[aria-label="Switch to dark mode"]').should("exist");
  });

  it("remembers dark mode when the driver is opened again", () => {
    cy.mount(<Driver />);
    cy.get('button[aria-label="Switch to dark mode"]').click();
    bodyIsDark(true);
    // Close the driver and clear the page, then open it again
    cy.mount(<div />);
    cy.document().then((doc) => doc.body.classList.remove("dark"));
    cy.mount(<Driver />);
    bodyIsDark(true);
    cy.get('button[aria-label="Switch to light mode"]').should("exist");
  });
});
