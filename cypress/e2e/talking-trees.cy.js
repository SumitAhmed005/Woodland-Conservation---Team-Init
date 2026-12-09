/**
 * ================================================================================
 * File: talking-trees.cy.js
 * Author: Sumit Ahmed (Team Init) 2026 Fall - Software Engineering (CSCI-3428-1)
 * Description: Tests the map views and the Talking Trees feature: which markers
 * each tab shows, QR code links, GPS arrival at a tree, and stamps that are
 * saved after a reload.
 * ================================================================================
 */

import treeData from "../../src/data/talkingTrees.json";

const TREE_COUNT = treeData.trees.length; // 5
const STOP_COUNT = 8;
const yellowBirch = treeData.trees.find((t) => t.id === "yellow-birch");

// Pretend the phone's GPS is at the given spot
const fakeGps = (win, lat, lng) => {
  const position = { coords: { latitude: lat, longitude: lng, accuracy: 5 }, timestamp: Date.now() };
  cy.stub(win.navigator.geolocation, "watchPosition").callsFake((ok) => {
    ok(position);
    return 1;
  });
  cy.stub(win.navigator.geolocation, "getCurrentPosition").callsFake((ok) => ok(position));
  cy.stub(win.navigator.geolocation, "clearWatch");
};

const treeMarkers = () => cy.get(".leaflet-marker-icon.talking-tree-icon");
const stopMarkers = () => cy.get(".leaflet-marker-icon.custom-div-icon:not(.talking-tree-icon)");

describe("Map views", { scrollBehavior: "center" }, () => {
  beforeEach(() => {
    cy.viewport(1280, 800);
    cy.clearLocalStorage();
    cy.visit("/sitemap");
    cy.get(".leaflet-container").should("be.visible");
  });

  it("Overview shows the trail stops and the trees", () => {
    treeMarkers().should("have.length", TREE_COUNT);
    stopMarkers().should("have.length.greaterThan", 0);
    cy.get('[data-testid="overview-listen"]').should("exist");
  });

  it("Trail shows only the 8 stops", () => {
    cy.contains("button", /^Trail$/).click();
    stopMarkers().should("have.length", STOP_COUNT);
    treeMarkers().should("not.exist");
  });

  it("Talking Trees shows only the 5 trees and the stamps panel", () => {
    cy.contains("button", "Talking Trees").click();
    treeMarkers().should("have.length", TREE_COUNT);
    stopMarkers().should("not.exist");
    cy.get('[data-testid="stamps-count"]').should("contain", `0 / ${TREE_COUNT}`);
  });

  it("clicking a tree opens its card with a story and a Listen button", () => {
    cy.contains("button", "Talking Trees").click();
    treeMarkers().first().click({ force: true });
    cy.get('[data-testid="tree-card"]').should("be.visible");
    cy.get('[data-testid="tree-card-story"]').invoke("text").should("have.length.greaterThan", 20);
    cy.get('[data-testid="tree-card"]').contains("button", /listen/i).should("exist");
    cy.get('[data-testid="tree-card-close"]').click();
    cy.get('[data-testid="tree-card"]').should("not.exist");
  });
});

describe("Talking Trees stamps", { scrollBehavior: "center" }, () => {
  beforeEach(() => {
    cy.viewport(1280, 800);
    cy.clearLocalStorage();
  });

  it("a QR code link opens the tree and gives its stamp", () => {
    cy.visit("/sitemap?tree=yellow-birch");
    cy.get('[data-testid="tree-card-name"]').should("contain", "Yellow Birch");
    cy.get('[data-testid="tree-card-stamp"]').should("be.visible");
    // The stamps panel shows again once the card is closed
    cy.get('[data-testid="tree-card-close"]').click();
    cy.get('[data-testid="stamps-count"]').should("contain", `1 / ${TREE_COUNT}`);
    // The ?tree= part is removed so a reload doesn't reopen the card
    cy.location("search").should("eq", "");
  });

  it("an unknown tree in the QR link is ignored", () => {
    cy.visit("/sitemap?tree=not-a-tree");
    cy.get('[data-testid="tree-card"]').should("not.exist");
    cy.get('[data-testid="stamps-count"]').should("contain", `0 / ${TREE_COUNT}`);
  });

  it("stamps are saved after a page reload", () => {
    cy.visit("/sitemap?tree=yellow-birch");
    cy.get('[data-testid="tree-card-stamp"]').should("be.visible");
    cy.window().then((win) => {
      expect(JSON.parse(win.localStorage.getItem("talking-tree-stamps"))).to.include("yellow-birch");
    });
    cy.reload();
    cy.get('[data-testid="stamps-count"]').should("contain", `1 / ${TREE_COUNT}`);
    cy.get('[data-testid="stamp-yellow-birch"]')
      .should("have.attr", "aria-label")
      .and("match", /: found$/);
  });

  it("walking up to a tree (GPS) opens its card and gives the stamp", () => {
    cy.visit("/sitemap", {
      onBeforeLoad: (win) => fakeGps(win, yellowBirch.lat, yellowBirch.lng),
    });
    cy.contains("button", "Talking Trees").click();
    cy.contains("button", "Locate").click();
    cy.get('[data-testid="tree-card-name"]').should("contain", "Yellow Birch");
    cy.get('[data-testid="tree-card-stamp"]').should("be.visible");
    cy.get('[data-testid="tree-card-close"]').click();
    cy.get('[data-testid="stamps-count"]').should("contain", `1 / ${TREE_COUNT}`);
  });

  it("finding all five trees shows the all-found message", () => {
    cy.visit("/sitemap", {
      onBeforeLoad: (win) =>
        win.localStorage.setItem(
          "talking-tree-stamps",
          JSON.stringify(treeData.trees.map((t) => t.id))
        ),
    });
    cy.contains("button", "Talking Trees").click();
    cy.get('[data-testid="stamps-count"]').should("contain", "You found all 5 Talking Trees!");
  });
});
