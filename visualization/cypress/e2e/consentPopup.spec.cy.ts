describe('Consent Popup Component', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4200/login');
    cy.get('[data-cy=signup-button]').click();
  });

  it('should show an error when consent is not given', () => {
    cy.get('[data-cy=create-button]').click();
    cy.get('.error-box').should('contain', 'You must accept the consent to proceed to sign up.');
  });

  it('should navigate to signup on successful consent', () => {
    cy.get('input[id=consent]').click();
    cy.get('[data-cy=create-button]').click();
    cy.url().should('include', '/signup');
  });
});
