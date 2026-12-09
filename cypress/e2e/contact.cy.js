/**
 * ================================================================================
 * File: contact.cy.js
 * Author: Sumit Ahmed (Team Init) 2026 Fall - Software Engineering (CSCI-3428-1)
 * Description: Tests the contact form's security checks: required fields, email
 * format, French error messages, the hidden bot trap and the one-minute cooldown.
 * ================================================================================
 */

const fillValidForm = () => {
  cy.get("#name").type("Maya Leblanc");
  cy.get("#email").type("maya@example.com");
  cy.get("#reason").select("visit");
  cy.get("#message").type("Is the trail open in winter?");
};

describe("Contact form", { scrollBehavior: "center" }, () => {
  beforeEach(() => {
    cy.viewport(1280, 800);
    cy.clearLocalStorage();
    cy.visit("/contact");
  });

  it("shows an error for every empty field", () => {
    cy.get('[data-testid="contact-send"]').click();
    cy.get('[data-testid="name-error"]').should("contain", "Please enter your name.");
    cy.get('[data-testid="email-error"]').should("contain", "Please enter your email address.");
    cy.get('[data-testid="reason-error"]').should("contain", "Please choose a reason");
    cy.get('[data-testid="message-error"]').should("contain", "Please write a message.");
    cy.focused().should("have.id", "name");
  });

  it("rejects a badly formatted email", () => {
    fillValidForm();
    cy.get("#email").clear().type("maya-at-example");
    cy.get('[data-testid="contact-send"]').click();
    cy.get('[data-testid="email-error"]').should("contain", "valid email address");
    cy.get('[data-testid="contact-status"]').should("not.exist");
  });

  it("shows the errors in French", () => {
    cy.get('[data-testid="language-select"]').select("fr");
    cy.get('[data-testid="contact-send"]').click();
    cy.get('[data-testid="name-error"]').should("contain", "Veuillez entrer votre nom.");
  });

  it("sends a valid message and clears the form", () => {
    fillValidForm();
    cy.get('[data-testid="contact-send"]').click();
    cy.get('[data-testid="contact-status"]').should("be.visible");
    cy.get("#name").should("have.value", "");
  });

  it("blocks a second message within a minute", () => {
    fillValidForm();
    cy.get('[data-testid="contact-send"]').click();
    fillValidForm();
    cy.get('[data-testid="contact-send"]').click();
    cy.get('[data-testid="contact-status"]').should("contain", "Please wait a minute");
  });

  it("quietly ignores bots that fill the hidden field", () => {
    cy.get("#website").type("http://spam.example", { force: true });
    fillValidForm();
    cy.get('[data-testid="contact-send"]').click();
    cy.get('[data-testid="contact-status"]').should("be.visible");
    // Nothing was really sent, so no cooldown was started
    cy.window().then((win) => {
      const keys = Object.keys(win.localStorage);
      expect(keys.some((k) => /contact/i.test(k))).to.eq(false);
    });
  });
});
