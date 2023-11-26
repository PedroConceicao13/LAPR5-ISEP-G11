
describe("Passage Edit Test", () => {
  beforeEach(() => {
    cy.visit("http://localhost:4200/passage");


  });
  it("should edit a passage", () => {

    cy.get('[data-cy=EDZ2EDQ2]').within(() => {
      // Clica no botão 'Edit' dentro desse cartão
      cy.get('[data-item=passageEdit]').click({ force: true });
    });
    // Seleciona um andar para o floorA
    cy.get('select[id=floorA]').select('EDZ2');

    // Seleciona um andar para o floorB
    cy.get('select[id=floorB]').select('EDQ3');

    // Clica no botão 'Submit' para editar a passagem
    cy.get('[data-cy=create-button]').click();

    // Verifica se a passagem foi editada com sucesso
    cy.get('.success-box').should('be.visible');
  });

  it("should show an error when no floors are selected", () => {

    cy.get('[data-cy=EDZ2EDQ3]').within(() => {
      // Clica no botão 'Edit' dentro desse cartão
      cy.get('[data-item=passageEdit]').click({ force: true });
    });
    // Tenta editar uma passagem sem selecionar nenhum andar
    cy.get('[data-cy=create-button]').click();

    // Verifica se a caixa de erro é exibida
    cy.get('.error-box').should('exist');
  });

  it("should show an error when only one floor is selected", () => {

    cy.get('[data-cy=EDZ2EDQ3]').within(() => {
      // Clica no botão 'Edit' dentro desse cartão
      cy.get('[data-item=passageEdit]').click({ force: true });
    });
    // Seleciona um andar
    cy.get('select[id=floorA]').select('EDZ2');

    // Tenta editar uma passagem com apenas um andar selecionado
    cy.get('[data-cy=create-button]').click();

    // Verifica se a caixa de erro é exibida
    cy.get('.error-box').should('exist');
  });
});
