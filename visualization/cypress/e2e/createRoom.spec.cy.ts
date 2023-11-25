// cypress/integration/roomCreate.spec.ts

describe("Room Creation Test", () => {
  beforeEach(() => {
    cy.visit("http://localhost:4200/room");
    cy.get("[data-item=Create]").click();

  });

  describe("Room Creation Test", () => {
    beforeEach(() => {
      cy.visit("http://localhost:4200/room");
      cy.get("[data-item=Create]").click();
    });

    it("should create a new room", () => {
      cy.get("[data-cy=building-select-EDZ]").click({ force: true });
      cy.url().should("include", "/floorListBuildingsForRoom/EDZ");
      cy.visit("http://localhost:4200/floorListBuildingsForRoom/EDZ");

      // Select the specific floor with the identifier 'EDZ2'
      cy.get(".card-title").contains("EDZ3").parent().parent().find("[data-cy^=floor-select-]").click({ force: true });

      const roomData = {
        roomNumber: "B999",
        roomCategory: "Office",
        length: 5,
        width: 5,
        description: "This is a test room"
      };

      cy.get("input[id=roomNumber]").type(roomData.roomNumber);
      cy.get("select[id=roomCategory]").select(roomData.roomCategory);
      cy.get("input[id=length]").type(String(roomData.length), { force: true });
      cy.get("input[id=width]").type(String(roomData.width), { force: true });
      cy.get("textarea[id=description]").type(roomData.description);

      cy.get("[data-cy=create-button]").click();
      cy.get(".error-box").should("not.be.empty");
    });
  });
});


describe("Create Room Error Handling", () => {

  beforeEach(() => {
    cy.visit("http://localhost:4200/room");
    cy.get("[data-item=Create]").click();
  });

  it("should show an error when fields are empty", () => {
    cy.get("[data-cy=building-select-EDZ]").click({ force: true });


    cy.url().should("include", "/floorListBuildingsForRoom/EDZ");
    cy.visit("http://localhost:4200/floorListBuildingsForRoom/EDZ");

    cy.get("[data-cy=floor-select-aa76660a-d17f-4667-b87d-cbbb228dcf3e]").click({ force: true });


    cy.url().should("include", "/roomCreate/aa76660a-d17f-4667-b87d-cbbb228dcf3e");
    cy.get("[data-cy=create-button]").click();
    cy.get(".error-box").should("contain", "Please fill in all mandatory fields", { force: true });
  });

  it("should show an error when length is not a number", () => {
    cy.get("[data-cy=building-select-EDZ]").click({ force: true });


    cy.url().should("include", "/floorListBuildingsForRoom/EDZ");
    cy.visit("http://localhost:4200/floorListBuildingsForRoom/EDZ");

    cy.get("[data-cy=floor-select-aa76660a-d17f-4667-b87d-cbbb228dcf3e]").click({ force: true });

    // Assert that the URL has changed to include the floorId
    cy.url().should("include", "/roomCreate/aa76660a-d17f-4667-b87d-cbbb228dcf3e");

    const roomData = {
      roomNumber: "B998",
      roomCategory: "Classroom",
      length: "ten",
      width: 5,
      description: "This is a test room"
    };


    cy.get("input[id=roomNumber]").type(roomData.roomNumber);
    cy.get("select[id=roomCategory]").select(roomData.roomCategory);
    cy.get("input[id=length]").type(String(roomData.length), { force: true });
    cy.get("input[id=width]").type(String(roomData.width), { force: true });
    cy.get("textarea[id=description]").type(roomData.description);

    cy.get("[data-cy=create-button]").click();
    cy.get(".error-box").should("not.be.empty");

  });

  it("should show an error when width is not a number", () => {
    cy.get("[data-cy=building-select-EDZ]").click({ force: true });


    cy.url().should("include", "/floorListBuildingsForRoom/EDZ");
    cy.visit("http://localhost:4200/floorListBuildingsForRoom/EDZ");

    cy.get("[data-cy=floor-select-aa76660a-d17f-4667-b87d-cbbb228dcf3e]").click({ force: true });

    cy.url().should("include", "/roomCreate/aa76660a-d17f-4667-b87d-cbbb228dcf3e");

    const roomData = {
      roomNumber: "B997",
      roomCategory: "Classroom",
      length: 5,
      width: "ten",
      description: "This is a test room"
    };

    cy.get("input[id=roomNumber]").type(roomData.roomNumber);
    cy.get("select[id=roomCategory]").select(roomData.roomCategory);
    cy.get("input[id=length]").type(String(roomData.length), { force: true });
    cy.get("input[id=width]").type(String(roomData.width), { force: true });
    cy.get("textarea[id=description]").type(roomData.description);

    cy.get("[data-cy=create-button]").click();
    cy.get(".error-box").should("not.be.empty");

  });
});

