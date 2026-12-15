/**
 * File: fakeAudio.js
 * Description: Test helper. Replaces the browser's audio play/pause with fakes,
 * so tests can check which recording would play without needing speakers.
 * The "@play" and "@pause" aliases record every call; play's `this` is the
 * <audio> element, so tests can read which file (src) was played.
 */
export function fakeAudio(win) {
  const proto = win.HTMLMediaElement.prototype;
  Object.defineProperty(proto, "paused", {
    configurable: true,
    get() {
      return !this.__fakePlaying;
    },
  });
  cy.stub(proto, "play")
    .callsFake(function () {
      this.__fakePlaying = true;
      this.dispatchEvent(new win.Event("play"));
      return win.Promise.resolve();
    })
    .as("play");
  cy.stub(proto, "pause")
    .callsFake(function () {
      if (this.__fakePlaying) {
        this.__fakePlaying = false;
        this.dispatchEvent(new win.Event("pause"));
      }
    })
    .as("pause");
}

// Blocks the weather call so component tests don't depend on the internet
export function blockWeather() {
  cy.intercept("**/api.open-meteo.com/**", { statusCode: 503, body: "" });
}
