/**
 * File: narration.cy.js
 * Author: Jazrel Bueno (Team Init) 2026 Fall - CSCI 3428
 * STPP: ID 121, ID 122, ID 123, ID 124 (validation tests, generated with AI)
 * Description: Page narration on the real site. Playback is faked so the tests
 * can check which recording plays without speakers (the test conditions for ID 124).
 */
import { fakeAudio } from "../support/fakeAudio";

const visitHome = () => cy.visit("/", { onBeforeLoad: fakeAudio });

describe("Page narration", { scrollBehavior: "center" }, () => {
  beforeEach(() => {
    cy.viewport(1280, 800);
    cy.clearLocalStorage();
  });

  it("plays the English recording when English is selected (ID 121)", () => {
    visitHome();
    cy.contains("button", "Listen").click();
    cy.get("@play").its("lastCall.thisValue.src").should("include", "/audio/en/");
  });

  it("plays the French recording when French is selected (ID 122)", () => {
    visitHome();
    cy.get('[data-testid="language-select"]').select("fr");
    cy.contains("button", "Écouter").click();
    cy.get("@play").its("lastCall.thisValue.src").should("include", "/audio/fr/");
  });

  it("stops the current recording before playing another (ID 123)", () => {
    visitHome();
    cy.contains("button", "Listen").click();
    cy.contains("button", "Stop").should("have.length", 1);
    cy.contains("button", "Listen").click(); // the next narration button
    cy.get("button").filter(":contains('Stop')").should("have.length", 1);
    cy.get("@pause").should("have.been.called");
  });

  it("starts playback within two seconds of pressing the button (ID 124)", () => {
    visitHome();
    cy.window().then((win) => {
      const start = win.performance.now();
      cy.contains("button", "Listen").click();
      cy.get("@play")
        .should("have.been.called")
        .then(() => expect(win.performance.now() - start).to.be.lessThan(2000));
    });
  });
});
