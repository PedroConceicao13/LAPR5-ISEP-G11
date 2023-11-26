describe("Create Lift", () => {

  beforeEach(() => {
    cy.visit("http://localhost:4200/lift");
    cy.get("[data-item=listLiftsBuildings]").click();
  });


  it("should create a lift", () => {

    cy.url().should("include", "/listLiftsBuildings");

    cy.get("[data-cy=building-select-EDZ]").click({ force: true });

    cy.get(".card").each(($el, index, $list) => {
      cy.wrap($el).click();
    });

    // Click the submit button
    cy.get(".submit-button").click();

    const liftData = {
      brand: "Test Brand",
      model: "Test Model",
      serialNumber: "123456999",
      description: "Test Description"
    };

    cy.get("input[id=brand]").type(liftData.brand, { force: true });
    cy.get("input[id=model]").type(liftData.model, { force: true });
    cy.get("input[id=serialNumber]").type(liftData.serialNumber);
    cy.get("input[id=description]").type(liftData.description);

    cy.get("[data-cy=create-button]").click();
    cy.get(".error-box").should("not.be.empty");

  });

  it("should create when fields (as they are optional) are empty", () => {

    cy.url().should("include", "/listLiftsBuildings");

    cy.get("[data-cy=building-select-EDZ]").click({ force: true });

    cy.get(".card").each(($el, index, $list) => {
      cy.wrap($el).click();
    });

    // Click the submit button
    cy.get(".submit-button").click();

    cy.get("[data-cy=create-button]").click();
    cy.get(".error-box").should("not.be.empty");

  });

  it("should show an error when the serialNumber has spaces", () => {

    cy.url().should("include", "/listLiftsBuildings");

    cy.get("[data-cy=building-select-EDZ]").click({ force: true });

    cy.get(".card").each(($el, index, $list) => {
      cy.wrap($el).click();
    });

    // Click the submit button
    cy.get(".submit-button").click();

    const liftData = {
      brand: "Test Brand",
      model: "Test Model",
      serialNumber: "Test Test",
      description: "Test Description"
    };

    cy.get("input[id=brand]").type(liftData.brand, { force: true });
    cy.get("input[id=model]").type(liftData.model, { force: true });
    cy.get("input[id=serialNumber]").type(liftData.serialNumber);
    cy.get("input[id=description]").type(liftData.description);

    cy.get("[data-cy=create-button]").click();
    cy.get(".error-box").should("not.be.empty");
    cy.get(".error-box").should("contain", "Serial Number cannot contain spaces", { force: true });


  });

  it("should show an error when model is empty when brand exists", () => {

    cy.url().should("include", "/listLiftsBuildings");

    cy.get("[data-cy=building-select-EDZ]").click({ force: true });

    cy.get(".card").each(($el, index, $list) => {
      cy.wrap($el).click();
    });

    // Click the submit button
    cy.get(".submit-button").click();

    const liftData = {
      brand: "Test Brand",
      serialNumber: "Test Test",
      description: "Test Description"
    };

    cy.get("input[id=brand]").type(liftData.brand, { force: true });
    cy.get("input[id=serialNumber]").type(liftData.serialNumber);
    cy.get("input[id=description]").type(liftData.description);

    cy.get("[data-cy=create-button]").click();
    cy.get(".error-box").should("not.be.empty");
    cy.get(".error-box").should("contain", "Model is required", { force: true });

  });

});
