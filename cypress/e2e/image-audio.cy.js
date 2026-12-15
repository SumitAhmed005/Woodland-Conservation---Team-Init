/**
 * File: image-audio.cy.js
 * Author: Navneet Kaur (Team Init) 2026 Fall - CSCI 3428
 * STPP: ID 105, ID 106, ID 107, ID 108 (validation tests, generated with AI)
 * Description: Image audio descriptions on the real site. Audio playback is
 * faked so the tests can check which file plays without speakers.
 */
import { fakeAudio } from "../support/fakeAudio";

const LISTEN = '[aria-label="Listen to image description"]';
const visitWithFakeAudio = (path) => cy.visit(path, { onBeforeLoad: fakeAudio });

describe("Image audio descriptions", { scrollBehavior: "center" }, () => {
  beforeEach(() => {
    cy.viewport(1280, 800);
    cy.clearLocalStorage();
  });

  it("shows a listen button beside images on each page (ID 105)", () => {
    ["/", "/about", "/ecology", "/natural-burial"].forEach((path) => {
      visitWithFakeAudio(path);
      cy.get(LISTEN).should("have.length.at.least", 1);
    });
  });

  it("plays the description in the selected language (ID 106)", () => {
    visitWithFakeAudio("/");
    cy.get(LISTEN).first().click({ force: true });
    cy.get("@play").its("lastCall.thisValue.src").should("include", "/audio/images/en/");
    cy.get('[data-testid="language-select"]').select("fr");
    cy.get(LISTEN).first().click({ force: true });
    cy.get("@play").its("lastCall.thisValue.src").should("include", "/audio/images/fr/");
  });

  it("plays no more than one description at a time (ID 107)", () => {
    visitWithFakeAudio("/about");
    cy.get(LISTEN).eq(0).click({ force: true });
    cy.get(LISTEN).eq(1).click({ force: true });
    cy.get('button[aria-pressed="true"][aria-label="Stop image description"]').should("have.length", 1);
  });

  it("stops the description when its button is pressed again (ID 108)", () => {
    visitWithFakeAudio("/");
    cy.get(LISTEN).first().click({ force: true });
    cy.get('[aria-label="Stop image description"]').first().click({ force: true });
    cy.get('[aria-label="Stop image description"]').should("not.exist");
    cy.get("@pause").should("have.been.called");
  });
});
