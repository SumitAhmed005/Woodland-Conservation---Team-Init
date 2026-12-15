/**
 * ================================================================================
 * File: language.cy.js
 * Author: Sumit Ahmed (Team Init) 2026 Fall - Software Engineering (CSCI-3428-1)
 * STPP: ID 101, ID 102, ID 103, ID 104 (validation tests)
 * Description: Tests the language system: switching between English and French,
 * remembering the choice after a reload, and the Mi'kmaq "coming soon" notice.
 * ================================================================================
 */

describe("Language switching", { scrollBehavior: "center" }, () => {
  beforeEach(() => {
    cy.viewport(1280, 800);
    cy.clearLocalStorage();
  });

  it("starts in English", () => {
    cy.visit("/sitemap");
    cy.get('[data-testid="language-select"]').should("have.value", "en");
    cy.contains("button", "Overview").should("be.visible");
  });

  it("switches the page to French", () => {
    cy.visit("/sitemap");
    cy.get('[data-testid="language-select"]').select("fr");
    cy.contains("button", "Vue d'ensemble").should("be.visible");
    cy.contains("button", "Arbres parlants").should("be.visible");
    cy.contains("button", "Me localiser").should("be.visible");
  });

  it("remembers French after a page reload", () => {
    cy.visit("/");
    cy.get('[data-testid="language-select"]').select("fr");
    cy.reload();
    cy.get('[data-testid="language-select"]').should("have.value", "fr");
    cy.window().its("localStorage.lang").should("eq", "fr");
  });

  it("shows the home page in French within 1 second (ID 101)", () => {
    cy.visit("/");
    cy.get('[data-testid="language-select"]').select("fr");
    cy.contains("h1", "Une forêt communautaire", { timeout: 1000 }).should("be.visible");
    cy.contains("a", "Accueil", { timeout: 1000 }).should("exist");
  });

  it("sets the page's lang attribute to the selected language (ID 104)", () => {
    cy.visit("/");
    cy.get("html").should("have.attr", "lang", "en");
    cy.get('[data-testid="language-select"]').select("fr");
    cy.get("html").should("have.attr", "lang", "fr");
    cy.get('[data-testid="language-select"]').select("mic");
    cy.get("html").should("have.attr", "lang", "mic");
  });

  it("shows the Mi'kmaq notice and can switch back to English", () => {
    cy.visit("/");
    cy.get('[data-testid="mic-notice"]').should("not.exist");
    cy.get('[data-testid="language-select"]').select("mic");
    cy.get('[data-testid="mic-notice"]')
      .should("be.visible")
      .and("contain", "Mi'kmaw translations are coming soon");
    cy.get('[data-testid="mic-notice"]').contains("button", "Switch to English").click();
    cy.get('[data-testid="language-select"]').should("have.value", "en");
    cy.get('[data-testid="mic-notice"]').should("not.exist");
  });
});
