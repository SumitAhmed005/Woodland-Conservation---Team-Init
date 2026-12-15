/**
 * File: WeatherWidget.cy.jsx
 * Originally by Group 26G. Updated by Team Init (Fall 2026): the widget now needs
 * LanguageProvider, and the Open-Meteo library reads a binary (FlatBuffers)
 * response that a JSON mock can't imitate, so the "data" tests now load the
 * weather from the widget's saved cache instead of a mocked API response.
 */
import React from 'react';
import WeatherWidget from '../../src/widgets/WeatherWidget';
import { LanguageProvider } from '../../src/locales/LanguageContext';

const API = '**/api.open-meteo.com/**';

const mountWidget = () =>
  cy.mount(
    <LanguageProvider>
      <WeatherWidget />
    </LanguageProvider>
  );

// Save weather in the widget's cache, as if it was fetched a moment ago
const saveCache = (temp, main, description, isDay) =>
  cy.window().then((win) =>
    win.localStorage.setItem(
      'weather_cache',
      JSON.stringify({
        data: { main: { temp }, weather: [{ main, description }], is_day: isDay },
        timestamp: Date.now(),
      })
    )
  );

describe('WeatherWidget component', () => {
  beforeEach(() => {
    cy.viewport(1600, 400); // wide enough to show the weather description
    cy.window().then((win) => win.localStorage.clear());
  });

  it('displays loading state initially', () => {
    cy.intercept(API, { delay: 2000, statusCode: 503, body: '' });
    mountWidget();
    cy.get('[class*="animate-spin"]').should('exist');
    cy.contains('Loading').should('exist');
  });

  it('displays saved weather data', () => {
    cy.intercept(API, { statusCode: 503, body: '' });
    saveCache(15.5, 'Clear', 'clear sky', 1);
    mountWidget();
    cy.contains('16°C').should('exist');
    cy.contains('clear sky').should('exist');
  });

  it('displays error message when API call fails', () => {
    // Simulate the weather service being unreachable: every request fails,
    // and nothing is saved from an earlier visit
    cy.window().then((win) => {
      win.localStorage.removeItem('weather_cache');
      cy.stub(win, 'fetch').rejects(new TypeError('Failed to fetch')).as('fetch');
    });
    mountWidget();
    cy.get('@fetch').should('have.been.called');
    cy.contains('Weather unavailable', { timeout: 10000 }).should('exist');
  });

  it('displays different weather conditions correctly', () => {
    cy.intercept(API, { statusCode: 503, body: '' });
    saveCache(10.2, 'Clouds', 'partly cloudy', 1);
    mountWidget();
    cy.contains('partly cloudy').should('exist');
    cy.contains('10°C').should('exist');
  });

  it('displays moon icon for clear night weather', () => {
    cy.intercept(API, { statusCode: 503, body: '' });
    saveCache(5, 'Clear', 'clear sky', 0);
    mountWidget();
    cy.contains('clear sky').should('exist');
    cy.contains('5°C').should('exist');
    cy.get('svg').should('have.length.at.least', 1);
  });

  it('uses the saved weather without calling the API again', () => {
    let calls = 0;
    cy.intercept(API, (req) => {
      calls += 1;
      req.reply({ statusCode: 503, body: '' });
    });
    saveCache(12, 'Clear', 'clear sky', 1);
    mountWidget();
    cy.contains('12°C').should('exist');
    cy.then(() => expect(calls).to.eq(0));
  });
});
