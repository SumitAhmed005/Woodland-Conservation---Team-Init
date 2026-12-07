/**
 * File: mobile-layout.cy.js
 * Author: Aroll-Dean Satande (Team Init) Fall 2026
 * Description: Tests the website's mobile responsiveness by checking that
 * the Sitemap map and navigation buttons are visible and active on mobile screens
 * It also checks if theres no unwanted scrolling.
 */
describe("Mobile Layout", () => {

  beforeEach(() => {
    cy.viewport(390, 844);
  });

  it("displays the sitemap correctly on mobile", () => {

    cy.visit("/sitemap");

    cy.get(".leaflet-container").should("be.visible");

    cy.contains("button", "Overview").should("be.visible");

    cy.contains("button", "Trail").should("be.visible");

  });

  it("does not have horizontal scrolling", () => {

    cy.visit("/");

    cy.document().then((doc) => {

      expect(doc.documentElement.scrollWidth)
        .to.be.at.most(doc.documentElement.clientWidth);

    });

  });

});