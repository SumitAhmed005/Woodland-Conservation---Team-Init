/**
 * File: imageAudioPlayer.cy.jsx
 * Author: Navneet Kaur (Team Init) 2026 Fall - CSCI 3428
 * STPP: NK-CT2 - Component test 2 (imageAudioPlayer), generated with AI
 * Checks that starting a second description stops the first, pressing the same
 * one again stops it, and the player resets when a clip ends.
 */
import { toggleImageAudio, stopImageAudio, getActiveId } from "../../../src/utils/imageAudioPlayer";
import { fakeAudio } from "../../support/fakeAudio";

const A = "/audio/images/en/home-banner.mp3";
const B = "/audio/images/en/about-farmhouse.mp3";

describe("imageAudioPlayer", () => {
  beforeEach(() => cy.window().then(fakeAudio));
  afterEach(() => stopImageAudio());

  it("starting a second description stops the first one", () => {
    cy.then(() => toggleImageAudio("a", A));
    cy.then(() => expect(getActiveId()).to.eq("a"));
    cy.then(() => toggleImageAudio("b", B));
    cy.then(() => expect(getActiveId()).to.eq("b"));
    cy.get("@pause").should("have.been.called");
    cy.get("@play").its("lastCall.thisValue.src").should("include", "about-farmhouse.mp3");
  });

  it("pressing the same description again stops it", () => {
    cy.then(() => toggleImageAudio("a", A));
    cy.then(() => toggleImageAudio("a", A));
    cy.then(() => expect(getActiveId()).to.eq(null));
  });

  it("resets when a clip ends", () => {
    cy.then(() => toggleImageAudio("a", A));
    cy.get("@play").then((play) => {
      play.lastCall.thisValue.dispatchEvent(new Event("ended"));
    });
    cy.then(() => expect(getActiveId()).to.eq(null));
  });
});
