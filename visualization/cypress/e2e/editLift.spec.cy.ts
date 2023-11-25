
describe("Edit Lift", () => {

  beforeEach(() => {
    cy.visit("http://localhost:4200/lift");
    cy.get(".card-title").contains("EDZ1").parent().parent().find("[data-item=editLift]").click({ force: true });
  });

  it("should edit a lift", () => {

    cy.url().should("include", "/listLiftsFloorsToEdit");

    cy.get(".card").each(($el, index) => {
      if (index < 2) { // only click the first two cards
        cy.wrap($el).click();
      }
    });

    // Click the submit button
    cy.get(".submit-button").click();

    const liftData = {
      brand: "Edit",
      model: "Edit",
      serialNumber: "1234569910",
      description: "Test Description"
    };

    cy.get("input[id=brand]").type(liftData.brand, { force: true });
    cy.get("input[id=model]").type(liftData.model, { force: true });
    cy.get("input[id=serialNumber]").type(liftData.serialNumber);
    cy.get("input[id=description]").type(liftData.description);

    cy.get("[data-cy=submit-button]").click();
    cy.get(".error-box").should("not.be.empty");

  });

  it("should edit when fields (as they are optional) are empty", () => {

    cy.url().should("include", "/listLiftsFloorsToEdit");

    cy.get(".card").each(($el, index) => {
      if (index < 2) { // only click the first two cards
        cy.wrap($el).click();
      }
    });

    // Click the submit button
    cy.get(".submit-button").click();
    cy.get(".error-box").should("not.be.empty");

  });

  it("should show an error when the serialNumber has spaces", () => {

    cy.url().should("include", "/listLiftsFloorsToEdit");

    cy.get(".card").each(($el, index) => {
      if (index < 2) { // only click the first two cards
        cy.wrap($el).click();
      }
    });

    // Click the submit button
    cy.get(".submit-button").click();

    const liftData = {
      brand: "Edit",
      model: "Edit",
      serialNumber: "test test",
      description: "Test Description"
    };

    cy.get("input[id=brand]").type(liftData.brand, { force: true });
    cy.get("input[id=model]").type(liftData.model, { force: true });
    cy.get("input[id=serialNumber]").type(liftData.serialNumber);
    cy.get("input[id=description]").type(liftData.description);

    cy.get("[data-cy=submit-button]").click();
    cy.get(".error-box").should("not.be.empty");
    cy.get(".error-box").should('contain', 'Serial Number cannot contain spaces', {force: true});

  });

  it("should show an error when model is empty when brand exists", () => {

    cy.url().should("include", "/listLiftsFloorsToEdit");

    cy.get(".card").each(($el, index) => {
      if (index < 2) { // only click the first two cards
        cy.wrap($el).click();
      }
    });

    // Click the submit button
    cy.get(".submit-button").click();

    const liftData = {
      brand: "Edit",
      serialNumber: "1234569910",
      description: "Test Description"
    };

    cy.get("input[id=brand]").type(liftData.brand, { force: true });
    cy.get("input[id=serialNumber]").type(liftData.serialNumber);
    cy.get("input[id=description]").type(liftData.description);

    cy.get("[data-cy=submit-button]").click();
    cy.get(".error-box").should("not.be.empty");
    cy.get(".error-box").should('contain', 'Model is required', {force: true});

  });
});
