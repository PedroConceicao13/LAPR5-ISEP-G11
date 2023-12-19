describe('Privacy Policy Component', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4200/login');
    cy.get('[data-cy=signup-button]').click();
  });

  it('should navigate to privacy policy when privacy policy link is clicked', () => {
    cy.contains('Privacy Policy').click();
    cy.url().should('include', '/privacyPolicy');
  });

  it('should close the popup and navigate to signup when close button is clicked', () => {
    cy.contains('Privacy Policy').click();
    cy.url().should('include', '/privacyPolicy');
    cy.get('[data-cy=close-button]').click();
    cy.url().should('include', '/signup');
  });
});
