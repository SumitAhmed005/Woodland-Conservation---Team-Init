/**
 * File: AudioIntegration.cy.jsx
 * Author: Jazrel Bueno (Team Init) 2026 Fall - CSCI 3428
 * STPP: JB-IT1 - Integration test (audioController + NarrationButton + imageAudioPlayer), bottom-up
 * Driver: mounts a narration button and an image description button that share
 * the audio controller, with playback stubbed.
 */
import React from "react";
import { LanguageProvider } from "../../../src/locales/LanguageContext";
import NarrationButton from "../../../src/components/NarrationButton";
import ImageAudioButton from "../../../src/components/ImageAudioButton";
import { stopImageAudio } from "../../../src/utils/imageAudioPlayer";
import { fakeAudio } from "../../support/fakeAudio";

const IMAGE = '[data-cy="image"] button';

describe("Shared audio controller integration", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.window().then(fakeAudio);
    cy.mount(
      <LanguageProvider>
        <NarrationButton filename="home-intro.mp3" />
        <div data-cy="image"><ImageAudioButton id="home-banner" /></div>
      </LanguageProvider>
    );
  });
  afterEach(() => stopImageAudio());

  it("starting an image recording stops the text recording", () => {
    cy.contains("button", "Listen").click();
    cy.contains("button", "Stop").should("exist");
    cy.get(IMAGE).click();
    cy.get(IMAGE).should("have.attr", "aria-pressed", "true");
    cy.contains("button", "Listen").should("exist");
  });

  it("starting the text recording stops the image recording", () => {
    cy.get(IMAGE).click();
    cy.get(IMAGE).should("have.attr", "aria-pressed", "true");
    cy.contains("button", "Listen").click();
    cy.contains("button", "Stop").should("exist");
    cy.get(IMAGE).should("have.attr", "aria-pressed", "false");
  });
});
