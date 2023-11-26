
describe('Create Robot', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4200/robot');
    cy.get('[data-item=Create]').click();
  });

  it('should create a new robot', () => {

    cy.url().should('include', '/listRobotType');

    cy.get('[data-cy=robotType-select-RBT]').click({force: true});

    cy.url().should('include', '/robotCreate/RBT');

    const robotData = {
      nickname: 'Robot1',
      serialNumber: '123456789',
      code: 'RBT1',
      description: 'Test robot'
    };

    cy.get('input[id=nickname]').type(robotData.nickname);
    cy.get('input[id=serialNumber]').type(robotData.serialNumber);
    cy.get('input[id=code]').type(robotData.code, {force: true});
    cy.get('textarea[id=description]').type(robotData.description);

    cy.get('[data-cy=create-button]').click();
    cy.get('.error-box').should('not.be.empty');

  });



  it('should show an error when fields are empty', () => {

    cy.url().should('include', '/listRobotType');

    cy.get('[data-cy=robotType-select-RBT]').click({force: true});

    cy.url().should('include', '/robotCreate/RBT');

    cy.get('[data-cy=create-button]').click();
    cy.get('.error-box').should('contain', 'Please fill in all mandatory fields', {force: true});

  });

  it('should show an error when nickname is empty' , () => {

    cy.url().should('include', '/listRobotType');

    cy.get('[data-cy=robotType-select-RBT]').click({force: true});

    cy.url().should('include', '/robotCreate/RBT');

    const robotData = {
      serialNumber: '123456789',
      code: 'RBT1',
      description: 'Test robot'
    };

    cy.get('input[id=serialNumber]').type(robotData.serialNumber);
    cy.get('input[id=code]').type(robotData.code, {force: true});
    cy.get('textarea[id=description]').type(robotData.description);

    cy.get('[data-cy=create-button]').click();
    cy.get('.error-box').should('contain', 'Please fill in all mandatory fields', {force: true});

  });

  it('should show an error when serialNumber is empty', () => {

    cy.url().should('include', '/listRobotType');

    cy.get('[data-cy=robotType-select-RBT]').click({force: true});

    cy.url().should('include', '/robotCreate/RBT');

    const robotData = {
      nickname: 'Robot1',
      code: 'RBT1',
      description: 'Test robot'
    };

    cy.get('input[id=nickname]').type(robotData.nickname);
    cy.get('input[id=code]').type(robotData.code, {force: true});
    cy.get('textarea[id=description]').type(robotData.description);

    cy.get('[data-cy=create-button]').click();
    cy.get('.error-box').should('contain', 'Please fill in all mandatory fields', {force: true});

  });

  it('should show an error when code is empty', () => {

    cy.url().should('include', '/listRobotType');

    cy.get('[data-cy=robotType-select-RBT]').click({force: true});

    cy.url().should('include', '/robotCreate/RBT');

    const robotData = {
      nickname: 'Robot1',
      serialNumber: '123456789',
      description: 'Test robot'
    };

    cy.get('input[id=nickname]').type(robotData.nickname);
    cy.get('input[id=serialNumber]').type(robotData.serialNumber);
    cy.get('textarea[id=description]').type(robotData.description);

    cy.get('[data-cy=create-button]').click();
    cy.get('.error-box').should('contain', 'Please fill in all mandatory fields', {force: true});

  });


});
