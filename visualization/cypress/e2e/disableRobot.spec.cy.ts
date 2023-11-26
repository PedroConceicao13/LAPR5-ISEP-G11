describe("Robot Component", () => {
  beforeEach(() => {
    // Visit the page before each test
    cy.visit("http://localhost:4200/robot");
  });

  it("should turn off the robot", () => {
    // Get the robot card
    cy.get("[data-cy=robot-card]").first().within(() => {
      // Get the robot status
      cy.get("[data-cy=status]").then(($status) => {
        const status = $status.text();
        if (status.includes("Enabled")) {
          // Turn off the robot
          cy.get("[data-cy=power-button-enabled]").click();
          // Refresh the page to see the updated status
          cy.reload();
          // Check the updated status
          cy.get("[data-cy=status]").should('contain', 'Disabled');
        }
      });
    });
  });

  it("should turn on the robot", () => {
    // Get the robot card
    cy.get("[data-cy=robot-card]").first().within(() => {
      // Get the robot status
      cy.get("[data-cy=status]").then(($status) => {
        const status = $status.text();
        if (status.includes("Disabled")) {
          // Turn on the robot
          cy.get("[data-cy=power-button-disabled]").click();
          // Refresh the page to see the updated status
          cy.reload();
          // Check the updated status
          cy.get("[data-cy=status]").should('contain', 'Enabled');
        }
      });
    });
  });
});
