/**
 * File: ImageAudioButton.cy.jsx
 * Author: Navneet Kaur (Team Init) 2026 Fall - CSCI 3428
 * STPP: NK-CT1 - Component test 1 (ImageAudioButton)
 * Checks the listen button shows only for images that have an audio file, and
 * that its pressed state and label switch between listening and stopped.
 */
import React from "react";
import { LanguageProvider } from "../../../src/locales/LanguageContext";
import ImageAudioButton from "../../../src/components/ImageAudioButton";
import { stopImageAudio } from "../../../src/utils/imageAudioPlayer";
import { fakeAudio } from "../../support/fakeAudio";

const mountButton = (id) =>
  cy.mount(
    <LanguageProvider>
      <ImageAudioButton id={id} />
    </LanguageProvider>
  );

describe("ImageAudioButton", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.window().then(fakeAudio);
  });
  afterEach(() => stopImageAudio());

  it("shows a listen button when the image has an audio file", () => {
    mountButton("home-banner");
    cy.get("button")
      .should("have.attr", "aria-label", "Listen to image description")
      .and("have.attr", "aria-pressed", "false");
  });

  it("shows nothing when the image has no audio file", () => {
    mountButton("no-such-image");
    cy.get("button").should("not.exist");
  });

  it("switches its label and pressed state between listening and stopped", () => {
    mountButton("home-banner");
    cy.get("button").click();
    cy.get("button")
      .should("have.attr", "aria-pressed", "true")
      .and("have.attr", "aria-label", "Stop image description");
    cy.get("button").click();
    cy.get("button")
      .should("have.attr", "aria-pressed", "false")
      .and("have.attr", "aria-label", "Listen to image description");
  });
});
