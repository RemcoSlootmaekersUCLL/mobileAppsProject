describe("Crisis help", () => {
  it("shows support numbers and can be closed", () => {
    cy.intercept("POST", "**/functions/v1/ping", {
      statusCode: 200,
      body: { ok: true },
    }).as("ping");

    cy.visit("/");
    cy.wait("@ping");

    cy.contains('[role="button"]', "Ik heb dringend hulp nodig").click();

    cy.contains("Je hoeft niet te wachten op een gesprek.").should(
      "be.visible",
    );
    cy.contains("Zelfmoordlijn").should("be.visible");
    cy.contains("Tele-Onthaal").should("be.visible");
    cy.contains("Hulpdiensten").should("be.visible");

    cy.contains("Sluiten").click();
    cy.contains("Je hoeft niet te wachten op een gesprek.").should("not.exist");
  });
});
