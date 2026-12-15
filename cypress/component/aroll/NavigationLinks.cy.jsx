/**
 * File: NavigationLinks.cy.jsx
 * Author: Aroll Dean (Team Init) 2026 Fall - CSCI 3428
 * STPP: AD-CT1 - Component test 1 (navigation header renders all links)
 */
import React from "react";
import { MemoryRouter } from "react-router-dom";
import { LanguageProvider } from "../../../src/locales/LanguageContext";
import Navigation from "../../../src/layout/Navigation";
import { blockWeather } from "../../support/fakeAudio";

describe("Navigation header links", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.viewport(1280, 800);
    blockWeather();
    cy.mount(
      <LanguageProvider>
        <MemoryRouter>
          <Navigation dark={false} toggleDarkMode={() => {}} />
        </MemoryRouter>
      </LanguageProvider>
    );
  });

  it("shows the main page links", () => {
    ["Home", "About", "Map", "Ecology", "Gallery"].forEach((name) => {
      cy.contains("a", name).should("be.visible");
    });
  });

  it("shows the other page links under More", () => {
    cy.get('[data-testid="more-menu-button"]').click();
    ["Natural Burial", "Shop", "Contact"].forEach((name) => {
      cy.contains("a", name).should("be.visible");
    });
  });
});
