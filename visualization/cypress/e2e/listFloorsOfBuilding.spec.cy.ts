describe('List Floors of Buildings', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4200/floor');
    cy.get('[data-item=listFloorsOfBuildings]').click()
    cy.url().should('include', '/listBuildingToListFloors');
  });

  it('should select a building and list its floors', () => {
    // Substitua 'EDZ' pelo código do edifício que você deseja testar
    const buildingCode = 'EDZ';

    cy.get(`[data-cy="selectBuilding-${buildingCode}"]`).click( {force: true});

    cy.url().should('include', `/floorListToBuildings/${buildingCode}`);

    cy.get('.card-container .card').should('have.length.greaterThan', 0);
  });
});
