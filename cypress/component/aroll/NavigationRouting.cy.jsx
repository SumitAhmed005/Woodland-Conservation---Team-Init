/**
 * File: NavigationRouting.cy.jsx
 * Author: Aroll Dean (Team Init) 2026 Fall - CSCI 3428
 * STPP: AD-CT2 - Component test 2 (navigation links go to their pages), generated with AI
 * Stub pages stand in for the real pages, so only the navigation is tested.
 */
import React from "react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "../../../src/locales/LanguageContext";
import Navigation from "../../../src/layout/Navigation";
import { blockWeather } from "../../support/fakeAudio";

const pages = [
  { name: "About", path: "/about" },
  { name: "Map", path: "/sitemap" },
  { name: "Ecology", path: "/ecology" },
  { name: "Gallery", path: "/gallery" },
  { name: "Home", path: "/" },
];
const morePages = [
  { name: "Natural Burial", path: "/natural-burial" },
  { name: "Shop", path: "/shop" },
  { name: "Contact", path: "/contact" },
];

const Driver = () => (
  <LanguageProvider>
    <MemoryRouter>
      <Navigation dark={false} toggleDarkMode={() => {}} />
      <div style={{ paddingTop: 140 }}>
        <Routes>
          {[...pages, ...morePages].map(({ path }) => (
            <Route key={path} path={path} element={<p data-cy="page">Page {path}</p>} />
          ))}
        </Routes>
      </div>
    </MemoryRouter>
  </LanguageProvider>
);

describe("Navigation link routing", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.viewport(1280, 800);
    blockWeather();
    cy.mount(<Driver />);
  });

  it("each main link opens its page", () => {
    pages.forEach(({ name, path }) => {
      cy.contains("nav a", name).click();
      cy.get('[data-cy="page"]').should("have.text", `Page ${path}`);
    });
  });

  it("each link under More opens its page", () => {
    morePages.forEach(({ name, path }) => {
      cy.get('[data-testid="more-menu-button"]').click();
      cy.contains("nav a", name).click();
      cy.get('[data-cy="page"]').should("have.text", `Page ${path}`);
    });
  });
});
