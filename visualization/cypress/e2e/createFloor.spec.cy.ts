
describe("Floor Creation Test", () => {
  beforeEach(() => {
    cy.visit("http://localhost:4200/floor");
    cy.get('[data-item=floorListBuildings]').click();
  });

  it("should create a new floor", () => {

    cy.url().should('include', '/floorListBuildings');

    cy.get('[data-cy=building-select-EDZ]').click({force: true});

    cy.visit("http://localhost:4200/floorCreate;buildingCode=EDZ");

    const floorData = {
      floorNumber: 2,
      length: 15,
      width: 15,
      description: 'This is a test floor',
    };

    cy.get('input[id=floorNumber]').type(String(floorData.floorNumber), {force: true});
    cy.get('input[id=description]').type(floorData.description, {force: true});
    cy.get('input[id=length]').type(String(floorData.length));
    cy.get('input[id=width]').type(String(floorData.width));

    cy.get('[data-cy=create-button]').click();
    cy.get('.success-box').should('contain','Floor created successfully!');

  });

  it("should create a new floor (for lift)", () => {

    cy.url().should('include', '/floorListBuildings');

    cy.get('[data-cy=building-select-EDZ]').click({force: true});

    cy.visit("http://localhost:4200/floorCreate;buildingCode=EDZ");

    const floorData = {
      floorNumber: 3,
      length: 15,
      width: 15,
      description: 'This is a test floor 2',
    };

    cy.get('input[id=floorNumber]').type(String(floorData.floorNumber), {force: true});
    cy.get('input[id=description]').type(floorData.description, {force: true});
    cy.get('input[id=length]').type(String(floorData.length));
    cy.get('input[id=width]').type(String(floorData.width));

    cy.get('[data-cy=create-button]').click();
    cy.get('.success-box').should('contain','Floor created successfully!');

  });

  it("should create a new floor (for lift)", () => {

    cy.url().should('include', '/floorListBuildings');

    cy.get('[data-cy=building-select-EDZ]').click({force: true});

    cy.visit("http://localhost:4200/floorCreate;buildingCode=EDZ");

    const floorData = {
      floorNumber: 4,
      length: 15,
      width: 15,
      description: 'This is a test floor 3',
    };

    cy.get('input[id=floorNumber]').type(String(floorData.floorNumber), {force: true});
    cy.get('input[id=description]').type(floorData.description, {force: true});
    cy.get('input[id=length]').type(String(floorData.length));
    cy.get('input[id=width]').type(String(floorData.width));

    cy.get('[data-cy=create-button]').click();
    cy.get('.success-box').should('contain','Floor created successfully!');

  });

  it("should create a new floor (for create passage)", () => {

    cy.url().should('include', '/floorListBuildings');

    cy.get('[data-cy=building-select-EDQ]').click({force: true});

    cy.visit("http://localhost:4200/floorCreate;buildingCode=EDQ");

    const floorData = {
      floorNumber: 2,
      length: 15,
      width: 15,
      description: 'This is a test floor',
    };

    cy.get('input[id=floorNumber]').type(String(floorData.floorNumber), {force: true});
    cy.get('input[id=description]').type(floorData.description, {force: true});
    cy.get('input[id=length]').type(String(floorData.length));
    cy.get('input[id=width]').type(String(floorData.width));

    cy.get('[data-cy=create-button]').click();
    cy.get('.success-box').should('contain','Floor created successfully!');

  });

  it("should create a new floor (for edit passage)", () => {

    cy.url().should('include', '/floorListBuildings');

    cy.get('[data-cy=building-select-EDQ]').click({force: true});

    cy.visit("http://localhost:4200/floorCreate;buildingCode=EDQ");

    const floorData = {
      floorNumber: 3,
      length: 15,
      width: 15,
      description: 'This is a test floor',
    };

    cy.get('input[id=floorNumber]').type(String(floorData.floorNumber), {force: true});
    cy.get('input[id=description]').type(floorData.description, {force: true});
    cy.get('input[id=length]').type(String(floorData.length));
    cy.get('input[id=width]').type(String(floorData.width));

    cy.get('[data-cy=create-button]').click();
    cy.get('.success-box').should('contain','Floor created successfully!');

  });

  it("should show an error when fields are empty", () => {

    cy.url().should('include', '/floorListBuildings');

    cy.get('[data-cy=building-select-EDZ]').click({force: true});

    cy.visit("http://localhost:4200/floorCreate;buildingCode=EDZ");

    cy.get('[data-cy=create-button]').click();
    cy.get('.error-box').should('contain', '400', {force: true});

  });

  it("should show an error when fields are not numbers", () => {

    cy.url().should('include', '/floorListBuildings');

    cy.get('[data-cy=building-select-EDZ]').click({force: true});

    cy.visit("http://localhost:4200/floorCreate;buildingCode=EDZ");

    cy.get('input[id=floorNumber]').type('a', {force: true});
    cy.get('input[id=length]').type('a');
    cy.get('input[id=width]').type('a');

    cy.get('[data-cy=create-button]').click();
    cy.get('.error-box').should('contain', 'Please fill in all mandatory fields', {force: true});

  });

  it("should show an error when floorNumber is not a number", () => {

      cy.url().should('include', '/floorListBuildings');

      cy.get('[data-cy=building-select-EDZ]').click({force: true});

      cy.visit("http://localhost:4200/floorCreate;buildingCode=EDZ");

      cy.get('input[id=floorNumber]').type('a', {force: true});
      cy.get('input[id=length]').type('15');
      cy.get('input[id=width]').type('15');

      cy.get('[data-cy=create-button]').click();
      cy.get('.error-box').should('contain', 'Please fill in all mandatory fields', {force: true});
  });

  it("should show an error when length is not a number", () => {

    cy.url().should('include', '/floorListBuildings');

    cy.get('[data-cy=building-select-EDZ]').click({force: true});

    cy.visit("http://localhost:4200/floorCreate;buildingCode=EDZ");

    cy.get('input[id=floorNumber]').type('2', {force: true});
    cy.get('input[id=length]').type('a');
    cy.get('input[id=width]').type('15');

    cy.get('[data-cy=create-button]').click();
    cy.get('.error-box').should('contain', 'Please fill in all mandatory fields', {force: true});

  });

  it("should show an error when width is not a number", () => {

    cy.url().should('include', '/floorListBuildings');

    cy.get('[data-cy=building-select-EDZ]').click({force: true});

    cy.visit("http://localhost:4200/floorCreate;buildingCode=EDZ");

    cy.get('input[id=floorNumber]').type('2', {force: true});
    cy.get('input[id=length]').type('15');
    cy.get('input[id=width]').type('a');

    cy.get('[data-cy=create-button]').click();
    cy.get('.error-box').should('contain', 'Please fill in all mandatory fields', {force: true});

  });

  it("should show an error when length is negative", () => {

      cy.url().should('include', '/floorListBuildings');

      cy.get('[data-cy=building-select-EDZ]').click({force: true});

      cy.visit("http://localhost:4200/floorCreate;buildingCode=EDZ");

      cy.get('input[id=floorNumber]').type('2', {force: true});
      cy.get('input[id=length]').type('-15');
      cy.get('input[id=width]').type('15');

      cy.get('[data-cy=create-button]').click();
      cy.get('.error-box').should('contain', '400', {force: true});
  });

  it("should show an error when width is negative", () => {

      cy.url().should('include', '/floorListBuildings');

      cy.get('[data-cy=building-select-EDZ]').click({force: true});

      cy.visit("http://localhost:4200/floorCreate;buildingCode=EDZ");

      cy.get('input[id=floorNumber]').type('2', {force: true});
      cy.get('input[id=length]').type('15');
      cy.get('input[id=width]').type('-15');

      cy.get('[data-cy=create-button]').click();
      cy.get('.error-box').should('contain', '400', {force: true});
  });
});
