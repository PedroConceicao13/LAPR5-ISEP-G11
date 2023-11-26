describe('List Floors of Building with passages', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4200/passage');
    cy.get('[data-item=listFloorsOfBuildingsWithPassages]').click()
    cy.url().should('include', '/listBuildingsToSelect');
  });

  it('should select a building and list its floors with passages', () => {
    // Substitua 'EDZ' pelo código do edifício que você deseja testar
    const buildingCode = 'EDZ';

    cy.get(`[data-cy="selectBuilding-${buildingCode}"]`).click( {force: true});

    cy.url().should('include', `/listFloorsOfBuildingWithPassages/${buildingCode}`);

    cy.get('.card-container .card').should('have.length.greaterThan', 0);
  });
});
