describe("Robot Component", () => {
  beforeEach(() => {
    // Visit the page before each test
    cy.visit("http://localhost:4200/robot");
  });

  it("should turn off and turn on the robot", () => {
    // Get the robot card
    cy.get("[data-cy=robot-card]").first().within(() => {
      cy.reload();

      // Get the robot status
      cy.get("[data-cy=status]").then(($status) => {
        const status = $status.text();
        if (status === "Enabled") {
          // Turn off the robot
          cy.get("[data-cy=power-button-enabled]").click();
        } else {
          // Turn on the robot
          cy.get("[data-cy=power-button-disabled]").click();
        }
        cy.visit("http://localhost:4200/robot");
        cy.reload();
      });
    });
  });
});
