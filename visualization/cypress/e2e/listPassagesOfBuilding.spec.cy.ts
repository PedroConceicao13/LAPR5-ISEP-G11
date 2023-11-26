describe('List passages of Buildings', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4200/passage');
    cy.get('[data-item=listPassages]').click()
    cy.url().should('include', '/passageSelectBuildings');
  });

  it('should select a building and list its passages', () => {
    // Substitua 'EDZ' pelo código do edifício que você deseja testar
    cy.get('.card-container .card').then((floors) => {

      cy.get('[data-cy=EDZ]').click();
      cy.get('[data-cy=EDQ]').click();

      cy.get('[data-cy=create-button]').click();

      cy.url().should('include', `/listPassage/EDZ/EDQ`);

      cy.get('.card-container .card').should('have.length.greaterThan', 0);
    });
  });
});
