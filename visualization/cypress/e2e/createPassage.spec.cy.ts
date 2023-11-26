describe("Passage Creation Test", () => {
  beforeEach(() => {
    cy.visit("http://localhost:4200/passage");
    cy.get('[data-item=passageCreate]').click();
  });

  it("should create a new passage", () => {
    cy.url().should('include', '/passageCreate');

    // Lista os andares disponíveis
    cy.get('.card-container .card').then((floors) => {

      cy.get('[data-cy=EDZ2]').click();
      cy.get('[data-cy=EDQ2]').click();

      // Clica no botão 'Submit' para criar a passagem
      cy.get('[data-cy=create-button]').click();

      // Verifica se a URL mudou para '/passage'
      cy.url().should('include', '/passage');

      // Verifica se a passagem foi criada com sucesso
      cy.get('.success-box').should('be.visible');
    });
  });

  it("should disable the submit button when less than two floors are selected", () => {
    // Visita a página de criação de passagem
    cy.visit("http://localhost:4200/passageCreate");

    // Seleciona um andar
    cy.get('[data-cy=EDZ2]').click();

    // Verifica se o botão "Submit" está desativado
    cy.get('[data-cy=create-button]').should('be.disabled');
  });

});
