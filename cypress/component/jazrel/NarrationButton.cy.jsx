/**
 * File: NarrationButton.cy.jsx
 * Author: Jazrel Bueno (Team Init) 2026 Fall - CSCI 3428
 * STPP: JB-CT1 - Component test 1 (NarrationButton play and stop)
 * Checks that the button starts the recording and that pressing it again stops it.
 */
import React from "react";
import { LanguageProvider } from "../../../src/locales/LanguageContext";
import NarrationButton from "../../../src/components/NarrationButton";
import { fakeAudio } from "../../support/fakeAudio";

describe("NarrationButton play and stop", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.window().then(fakeAudio);
    cy.mount(
      <LanguageProvider>
        <NarrationButton filename="home-intro.mp3" />
      </LanguageProvider>
    );
  });

  it("starts playback when Listen is pressed", () => {
    cy.contains("button", "Listen").click();
    cy.get("@play").should("have.been.calledOnce");
    cy.contains("button", "Stop").should("have.attr", "aria-pressed", "true");
  });

  it("stops the current recording when Stop is pressed", () => {
    cy.contains("button", "Listen").click();
    cy.contains("button", "Stop").click();
    cy.get("@pause").should("have.been.called");
    cy.contains("button", "Listen").should("have.attr", "aria-pressed", "false");
  });
});
