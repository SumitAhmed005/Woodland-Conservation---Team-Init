/**
 * File: ImageAudioIntegration.cy.jsx
 * Author: Navneet Kaur (Team Init) 2026 Fall - CSCI 3428
 * STPP: NK-IT1 - Integration test (ImageAudioButton + imageAudioPlayer + LanguageContext), bottom-up
 * Driver: mounts two ImageAudioButtons inside LanguageProvider. Audio play is
 * stubbed so no speakers or real playback are needed.
 */
import React from "react";
import { LanguageProvider, useLanguage } from "../../../src/locales/LanguageContext";
import ImageAudioButton from "../../../src/components/ImageAudioButton";
import { stopImageAudio } from "../../../src/utils/imageAudioPlayer";
import { fakeAudio } from "../../support/fakeAudio";

const LanguageButtons = () => {
  const { setLang } = useLanguage();
  return (
    <>
      <button data-cy="to-en" onClick={() => setLang("en")}>en</button>
      <button data-cy="to-fr" onClick={() => setLang("fr")}>fr</button>
    </>
  );
};

const Driver = () => (
  <LanguageProvider>
    <LanguageButtons />
    <div data-cy="first"><ImageAudioButton id="home-banner" /></div>
    <div data-cy="second"><ImageAudioButton id="about-farmhouse" /></div>
  </LanguageProvider>
);

describe("Image audio integration", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.window().then(fakeAudio);
    cy.mount(<Driver />);
  });
  afterEach(() => stopImageAudio());

  it("plays the French file from audio/images/fr/ in French", () => {
    cy.get('[data-cy="to-fr"]').click();
    cy.get('[data-cy="first"] button').click();
    cy.get("@play").its("lastCall.thisValue.src").should("include", "/audio/images/fr/home-banner.mp3");
  });

  it("starting the second button stops the first", () => {
    cy.get('[data-cy="first"] button').click();
    cy.get('[data-cy="first"] button').should("have.attr", "aria-pressed", "true");
    cy.get('[data-cy="second"] button').click();
    cy.get('[data-cy="second"] button').should("have.attr", "aria-pressed", "true");
    cy.get('[data-cy="first"] button').should("have.attr", "aria-pressed", "false");
  });

  it("changing the language stops the clip that is playing", () => {
    cy.get('[data-cy="first"] button').click();
    cy.get('[data-cy="first"] button').should("have.attr", "aria-pressed", "true");
    cy.get('[data-cy="to-fr"]').click();
    cy.get('[data-cy="first"] button').should("have.attr", "aria-pressed", "false");
  });
});
