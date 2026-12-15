/**
 * File: display-modes.cy.js
 * Author: Hafsa Zubair (Team Init) Fall 2026
 * STPP: ID 111, ID 112, ID 113, ID 114 (validation tests)
 * Description: Tests the light and dark display modes against the client's
 * Woodland Guidelines: black text in light mode, pale yellow text in dark
 * mode, no bold text, one consistent button colour, and the site remembering
 * the visitor's chosen mode across pages and visits.
 */

const BLACK = 'rgb(0, 0, 0)';
const PALE_YELLOW = 'rgb(243, 229, 171)'; // #f3e5ab

describe('Display modes (light and dark)', () => {
  beforeEach(() => {
    // Start every test as a first-time visitor
    cy.clearLocalStorage();
  });

  it('starts in light mode with black text', () => {
    cy.visit('/');
    cy.get('body').should('not.have.class', 'dark');
    cy.get('h1').should('have.css', 'color', BLACK);
  });

  it('switches to dark mode with pale yellow text', () => {
    cy.visit('/');
    cy.get('button[aria-label="Switch to dark mode"]').click();
    cy.get('body').should('have.class', 'dark');
    cy.get('h1').should('have.css', 'color', PALE_YELLOW);
    cy.get('button[aria-label="Switch to light mode"]').should('exist');
  });

  it('switches back to light mode', () => {
    cy.visit('/');
    cy.get('button[aria-label="Switch to dark mode"]').click();
    cy.get('button[aria-label="Switch to light mode"]').click();
    cy.get('body').should('not.have.class', 'dark');
    cy.get('h1').should('have.css', 'color', BLACK);
  });

  it('remembers dark mode on other pages and after a reload', () => {
    cy.visit('/');
    cy.get('button[aria-label="Switch to dark mode"]').click();

    // Open another page with a full page load
    cy.visit('/about');
    cy.get('body').should('have.class', 'dark');

    // Come back later (reload)
    cy.reload();
    cy.get('body').should('have.class', 'dark');
  });

  it('never shows bold text', () => {
    cy.visit('/');
    cy.get('h1').should('have.css', 'font-weight', '400');
    cy.get('nav a').first().should('have.css', 'font-weight', '400');
  });

  it('uses exactly the same colour for the Play and Stop buttons', () => {
    cy.visit('/');
     cy.contains('button', 'Listen')
    .invoke('css', 'background-color')
    .then((playColour) => {
      cy.contains('button', 'Listen').click();

      cy.contains('button', 'Stop')
        .should('have.css', 'background-color', playColour);
    });
    });
});
