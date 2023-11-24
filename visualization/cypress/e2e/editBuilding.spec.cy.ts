describe('Edit Building', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4200/building');

  });

  it('should edit a building', () => {
    cy.get('[data-cy=edit-building-EDZ]').click({force: true});

    const buildingData = {
      buildingName: 'Updated Test Building',
      length: 20,
      width: 16,
      description: 'This is an updated test building',
    };

    cy.get('[data-cy=buildingName]').clear().type(buildingData.buildingName);
    cy.get('[data-cy=length]').clear().type(String(buildingData.length));
    cy.get('[data-cy=width]').clear().type(String(buildingData.width));
    cy.get('[data-cy=description]').clear().type(buildingData.description);

    // Clique no botão para editar o edifício
    cy.get('[data-cy=edit-button]').click();

    // Verifique se o edifício foi editado com sucesso
    cy.get('.success-box').should('contain', 'Building edited successfully!');
  });
});
