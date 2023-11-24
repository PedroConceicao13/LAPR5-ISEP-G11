describe("Floor Creation Test", () => {
  beforeEach(() => {
    cy.visit("http://localhost:4200/floor");
    cy.get(".card-title").contains("EDZ3").parent().parent().find("[data-item=editFloor]").click({ force: true });
    // TODO: WHEN WE RUN FOR THE FIRST TIME -- THE EDZ3 IS NOT THERE --- NEEDS TO BE EDZ2
  });

  it("should edit a floor", () => {

    // Get the floorId from the element's data-item attribute
    const floorData = {
      floorNumber: 3,
      length: 17,
      width: 17,
      description: "This is an edit test floor"
    };

    cy.get("input[id=floorNumber]").type(String(floorData.floorNumber), { force: true });
    cy.get("input[id=description]").type(floorData.description, { force: true });
    cy.get("input[id=length]").type(String(floorData.length));
    cy.get("input[id=width]").type(String(floorData.width));

    cy.get("[data-cy=submit-button]").click();
    cy.get(".error-box").should("not.be.empty");
  });

  it("should edit a floor when fields are empty", () => {

    cy.get("[data-cy=submit-button]").click();
    cy.get(".error-box").should("not.be.empty");

  });

  it("should not edit the floor when fields are not numbers", () => {

      cy.get("input[id=floorNumber]").type("a", { force: true });
      cy.get("input[id=length]").type("a");
      cy.get("input[id=width]").type("a");

      cy.get("[data-cy=submit-button]").click();
      cy.get(".error-box").should("contain", "500", { force: true });
  });

  it("should not edit the floor when length is negative", () => {

      cy.get("input[id=length]").type("-1");

      cy.get("[data-cy=submit-button]").click();
      cy.get(".error-box").should("contain", "400", { force: true });
  });

  it("should not edit the floor when width is negative", () => {

      cy.get("input[id=width]").type("-1");

      cy.get("[data-cy=submit-button]").click();
      cy.get(".error-box").should("contain", "400", { force: true });
  });


});

