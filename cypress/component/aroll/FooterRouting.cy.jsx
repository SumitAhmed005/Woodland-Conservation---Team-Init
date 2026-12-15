/**
 * File: FooterRouting.cy.jsx
 * Author: Aroll Dean (Team Init) 2026 Fall - CSCI 3428
 * STPP: AD-IT1 - Integration test (Footer + React Router), top-down
 * Driver: mounts the Footer inside a MemoryRouter with a stub page for each route.
 */
import React from "react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "../../../src/locales/LanguageContext";
import Footer from "../../../src/layout/Footer";
import en from "../../../src/locales/en.json";

const footerLinks = [
  { key: "maps", path: "/sitemap" },
  { key: "about", path: "/about" },
  { key: "ecology", path: "/ecology" },
  { key: "gallery", path: "/gallery" },
  { key: "contact", path: "/contact" },
  { key: "naturalBurial", path: "/natural-burial" },
  { key: "shop", path: "/shop" },
];

const Driver = () => (
  <LanguageProvider>
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<p data-cy="page">Page /</p>} />
        {footerLinks.map(({ path }) => (
          <Route key={path} path={path} element={<p data-cy="page">Page {path}</p>} />
        ))}
      </Routes>
      <Footer />
    </MemoryRouter>
  </LanguageProvider>
);

describe("Footer links with React Router", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.mount(<Driver />);
  });

  it("clicking each footer link shows the matching page", () => {
    footerLinks.forEach(({ key, path }) => {
      cy.contains("footer a", en.footer.links[key]).click();
      cy.get('[data-cy="page"]').should("have.text", `Page ${path}`);
    });
  });
});
