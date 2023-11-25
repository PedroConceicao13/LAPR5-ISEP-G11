describe("Create Robot Type", () => {
  beforeEach(() => {
    cy.visit("http://localhost:4200/robotType");
    cy.get("[data-item=Create]").click();
  });

  it("should create a new robot type", () => {

    cy.get(".card").each(($el, index, $list) => {
      cy.wrap($el).click();
    });

    // Click the submit button
    cy.get(".submit-button").click();
    cy.url().should("include", "/robotTypeCreate;selectedTaskTypes=SURVEILLANCE,DELIVERY");

    const robotTypeData = {
      code: "RBT",
      brand: "Test Brand",
      model: "Test Model"
    };

    cy.get("input[id=code]").type(robotTypeData.code, { force: true });
    cy.get("input[id=brand]").type(robotTypeData.brand);
    cy.get("input[id=model]").type(robotTypeData.model);

    cy.get("[data-cy=create-button]").click();
    cy.get(".error-box").should("not.be.empty");

  });

  describe("Create Robot Type Error Handling", () => {

    beforeEach(() => {
      cy.visit("http://localhost:4200/robotType");
      cy.get("[data-item=Create]").click();
    });

    it("should show an error when code field is empty", () => {

      cy.get(".card").each(($el, index, $list) => {
        cy.wrap($el).click();
      });

      // Click the submit button
      cy.get(".submit-button").click();
      cy.url().should("include", "/robotTypeCreate;selectedTaskTypes=SURVEILLANCE,DELIVERY");

      const robotTypeData = {
        brand: "Test Brand",
        model: "Test Model"
      };

      cy.get("input[id=brand]").type(robotTypeData.brand);
      cy.get("input[id=model]").type(robotTypeData.model);

      cy.get("[data-cy=create-button]").click();
      cy.get(".error-box").should("not.be.empty");
    });

    it("should show an error when brand field is empty", () => {

      cy.get(".card").each(($el, index, $list) => {
        cy.wrap($el).click();
      });

      // Click the submit button
      cy.get(".submit-button").click();
      cy.url().should("include", "/robotTypeCreate;selectedTaskTypes=SURVEILLANCE,DELIVERY");

      const robotTypeData = {
        code: "code",
        model: "Test Model"
      };

      cy.get("input[id=code]").type(robotTypeData.code, { force: true });
      cy.get("input[id=model]").type(robotTypeData.model);

      cy.get("[data-cy=create-button]").click();
      cy.get(".error-box").should("not.be.empty");

    });

    it("should show an error when model field is empty", () => {

      cy.get(".card").each(($el, index, $list) => {
        cy.wrap($el).click();
      });

      // Click the submit button
      cy.get(".submit-button").click();
      cy.url().should("include", "/robotTypeCreate;selectedTaskTypes=SURVEILLANCE,DELIVERY");

      const robotTypeData = {
        code: "code",
        brand: "brand",
      };

      cy.get("input[id=code]").type(robotTypeData.code, { force: true });
      cy.get("input[id=brand]").type(robotTypeData.brand);

      cy.get("[data-cy=create-button]").click();
      cy.get(".error-box").should("not.be.empty");

    });
  });
});
