/// <reference types="cypress" />
describe('Signup Component', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4200/signup');
    cy.get('[data-cy=signup-button]').click();
  })
});
