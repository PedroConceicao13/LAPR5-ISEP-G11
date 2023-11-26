describe('Create Building', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4200/building');
    cy.get('[data-item=Create]').click();
  });

  it('should create a new building', () => {
    const buildingData = {
      buildingCode: 'EDZ',
      buildingName: 'Test Building',
      length: 10,
      width: 8,
      description: 'This is a test building',
    };

    cy.get('input[id=buildingCode]').type(buildingData.buildingCode);
    cy.get('input[id=buildingName]').type(buildingData.buildingName);
    cy.get('input[id=length]').type(String(buildingData.length));
    cy.get('input[id=width]').type(String(buildingData.width));
    cy.get('textarea[id=description]').type(buildingData.description);

    cy.get('.dynamic-button').click();

    cy.get('.success-box').should('contain', 'Building created successfully!');
  });

  it('should create a new building (for create passage)', () => {
    const buildingData = {
      buildingCode: 'EDQ',
      buildingName: 'Test Building',
      length: 10,
      width: 8,
      description: 'This is a test building',
    };

    cy.get('input[id=buildingCode]').type(buildingData.buildingCode);
    cy.get('input[id=buildingName]').type(buildingData.buildingName);
    cy.get('input[id=length]').type(String(buildingData.length));
    cy.get('input[id=width]').type(String(buildingData.width));
    cy.get('textarea[id=description]').type(buildingData.description);

    cy.get('.dynamic-button').click();

    cy.get('.success-box').should('contain', 'Building created successfully!');
  });

  describe('Create Building Error Handling', () => {
    beforeEach(() => {
      cy.visit('http://localhost:4200/building');
      cy.get('[data-item=Create]').click();
    });

    it('should show an error when fields are empty', () => {
      cy.get('[data-cy=create-button]').click();
      cy.get('.error-box').should('contain', 'Please fill in all mandatory fields');
    });

    it('should show an error when length is not a number', () => {
      // Preencha os campos com dados inválidos
      cy.get('[data-cy=buildingCode]').type('1231');
      cy.get('[data-cy=buildingName]').type('Test Building');
      cy.get('[data-cy=length]').type('ten');
      cy.get('[data-cy=width]').type('8');
      cy.get('[data-cy=description]').type('This is a test building');

      cy.get('[data-cy=create-button]').click();
      cy.get('.error-box').should('not.be.empty');

    });
  });

  describe('Create Building Without Optional Fields', () => {
    beforeEach(() => {
      cy.visit('http://localhost:4200/building');
      cy.get('[data-item=Create]').click();
    });

    it('should create a new building without optional fields', () => {
      const buildingData = {
        buildingCode: 'ADB',
        maxLength: 10,
        maxWidth: 8,
      };

      cy.get('[data-cy=buildingCode]').type(buildingData.buildingCode);
      cy.get('[data-cy=length]').type(String(buildingData.maxLength));
      cy.get('[data-cy=width]').type(String(buildingData.maxWidth));

      cy.get('[data-cy=create-button]').click();
      cy.get('.success-box').should('contain', 'Building created successfully!');
    });
  });
});
