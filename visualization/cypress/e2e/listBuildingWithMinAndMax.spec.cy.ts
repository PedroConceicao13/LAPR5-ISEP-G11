describe('List Buildings with Min and Max Floors', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4200/building');
    cy.get('[data-item=chooseMinAndMax]').click()
  });

  it('should list buildings with min and max floors', () => {
    const minFloors = 1;
    const maxFloors = 5;

    cy.get('input[id=min]').type(String(minFloors));
    cy.get('input[id=max]').type(String(maxFloors));

    cy.get('.dynamic-button').click();

    cy.url().should('include', `/listBuildingWithMinAndMax/${minFloors}/${maxFloors}`);

    cy.get('.card-container .card').should('have.length.greaterThan', 0);
  });
});
