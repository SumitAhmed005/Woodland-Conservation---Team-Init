// Updated by Team Init (Fall 2026): wrapped in LanguageProvider and updated the audio button text (now "Listen").
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import Homepage from '../../src/pages/Homepage';
import { LanguageProvider } from '../../src/locales/LanguageContext';

describe('Homepage component', () => {
  it('renders hero text and main links', () => {
    cy.mount(
      <LanguageProvider>
        <MemoryRouter>
          <Homepage />
        </MemoryRouter>
      </LanguageProvider>
    );

    // hero heading
    cy.contains('A community forest that keeps local history').should('exist');

    // narration buttons (one Listen button per section)
    cy.contains('button', 'Listen').should('exist');

    // main navigation buttons/links on the hero
    cy.contains('Trail Map').should('exist');
    cy.contains('About').should('exist');
    cy.contains('Ecology').should('exist');
    cy.contains('Contact').should('exist');
  });
});

