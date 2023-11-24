// cypress/integration/roomCreate.spec.ts

describe("RoomCreateComponent", () => {
  beforeEach(() => {
    cy.visit("http://localhost:4200/room");
    cy.get('[data-item=Create]').click();

  });

  it("should create a new room", () => {

    cy.get('[data-cy=building-select-EDZ]').click({force: true});

    // Assert that the URL has changed to include the buildingCode
    cy.url().should('include', '/floorListBuildingsForRoom/EDZ');
    cy.visit("http://localhost:4200/floorListBuildingsForRoom/EDZ");

    cy.get('[data-cy=floor-select-aa76660a-d17f-4667-b87d-cbbb228dcf3e]').click({force: true});

    // Assert that the URL has changed to include the floorId
    cy.url().should('include', '/roomCreate/aa76660a-d17f-4667-b87d-cbbb228dcf3e');

    const roomData = {
      roomNumber: 'B999',
      roomCategory: 'Office',
      length: 5,
      width: 5,
      description: 'This is a test room',
    };

    cy.get('input[id=roomNumber]').type(roomData.roomNumber);
    cy.get('select[id=roomCategory]').select(roomData.roomCategory);
    cy.get('input[id=length]').type(String(roomData.length));
    cy.get('input[id=width]').type(String(roomData.width));
    cy.get('textarea[id=description]').type(roomData.description);


  });

});
