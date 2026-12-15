/**
 * File: GlassPage.cy.jsx
 * Author: Hafsa Zubair (Team Init) 2026 Fall - CSCI 3428
 * STPP: HZ-CT2 - Component test 2 (GlassPage panel), generated with AI
 * Checks the panel shows its content, has its light background with black text
 * in light mode, and its dark background with pale yellow text in dark mode.
 */
import React from "react";
import "../../../src/index.css";
import "../../../src/appearance/theme.css";
import { GlassPage } from "../../../src/appearance/GlassPanels";

const mountPanel = () =>
  // The theme rules apply inside #root, like on the real site
  cy.mount(
    <div id="root">
      <GlassPage>
        <p className="text-slate-700" data-cy="content">Welcome to the woodland</p>
      </GlassPage>
    </div>
  );

describe("GlassPage panel", () => {
  afterEach(() => cy.document().then((doc) => doc.body.classList.remove("dark")));

  it("shows the content placed inside it", () => {
    mountPanel();
    cy.get("section").find('[data-cy="content"]').should("have.text", "Welcome to the woodland");
  });

  it("in light mode, has a light background and black text", () => {
    cy.document().then((doc) => doc.body.classList.remove("dark"));
    mountPanel();
    cy.get("section").should("have.css", "background-color", "rgba(255, 255, 255, 0.4)");
    cy.get('[data-cy="content"]').should("have.css", "color", "rgb(0, 0, 0)");
  });

  it("in dark mode, has a dark background and pale yellow text", () => {
    cy.document().then((doc) => doc.body.classList.add("dark"));
    mountPanel();
    cy.get("section").should("have.css", "background-color", "rgba(15, 23, 42, 0.4)");
    cy.get('[data-cy="content"]').should("have.css", "color", "rgb(243, 229, 171)");
  });
});
