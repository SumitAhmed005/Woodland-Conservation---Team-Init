/**
 * File: navigation.cy.js
 * Author: Aroll Dean (Team Init) 2026 Fall - CSCI 3428
 * STPP: ID 125, ID 126 (validation tests, generated with AI)
 * Description: Navigation on the real site, from the footer and the nav bar.
 */
const footerPaths = ["/sitemap", "/about", "/ecology", "/gallery", "/contact", "/natural-burial", "/shop"];

describe("Site navigation", { scrollBehavior: "center" }, () => {
  beforeEach(() => {
    cy.viewport(1280, 800);
    cy.clearLocalStorage();
  });

  it("the footer links to every page (ID 125)", () => {
    cy.visit("/");
    footerPaths.forEach((path) => {
      cy.get(`footer a[href="${path}"]`).should("exist");
    });
  });

  it("each footer link opens its page (ID 125)", () => {
    footerPaths.forEach((path) => {
      cy.visit("/");
      cy.get(`footer a[href="${path}"]`).click();
      cy.location("pathname").should("eq", path);
    });
  });

  it("each nav bar link opens its page (ID 126)", () => {
    const main = { About: "/about", Map: "/sitemap", Ecology: "/ecology", Gallery: "/gallery", Home: "/" };
    const more = { "Natural Burial": "/natural-burial", Shop: "/shop", Contact: "/contact" };
    cy.visit("/");
    Object.entries(main).forEach(([name, path]) => {
      cy.contains("nav a", name).click();
      cy.location("pathname").should("eq", path);
    });
    Object.entries(more).forEach(([name, path]) => {
      cy.get('[data-testid="more-menu-button"]').click();
      cy.contains("nav a", name).click();
      cy.location("pathname").should("eq", path);
    });
  });
});
