// Updated by Team Init (Fall 2026): wrapped in LanguageProvider, which every page now needs.
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import Ecology from '../../src/pages/Ecology';
import { LanguageProvider } from '../../src/locales/LanguageContext';

describe('Ecology component', () => {
  it('renders basic content', () => {
    cy.mount(
      <LanguageProvider>
        <MemoryRouter>
          <Ecology />
        </MemoryRouter>
      </LanguageProvider>
    );

    cy.contains('Species you may encounter').should('exist');
    cy.contains('Category').should('exist');
    cy.contains('Results').should('exist');
  });
});

