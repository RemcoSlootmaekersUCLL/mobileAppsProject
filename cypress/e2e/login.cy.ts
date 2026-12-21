describe("Login", () => {
  beforeEach(() => {
    cy.intercept("POST", "**/functions/v1/ping", {
      statusCode: 200,
      body: { ok: true },
    }).as("ping");

    cy.visit("/");
    cy.wait("@ping");

    cy.contains("Log in").click();
    cy.location("pathname").should("eq", "/login");
  });

  it("asks for both fields before submitting", () => {
    cy.get('[data-testid="login-button"]').click();

    cy.get('[role="alert"]')
      .should("be.visible")
      .and("contain.text", "Vul alle velden in.");
  });

  it("shows an error when Supabase rejects the credentials", () => {
    cy.intercept("POST", "**/auth/v1/token*", {
      statusCode: 400,
      body: {
        code: "invalid_credentials",
        message: "Invalid login credentials",
      },
    }).as("loginRequest");

    cy.get('[data-testid="email-input"]').type("wrong@example.com");
    cy.get('[data-testid="password-input"]').type("wrong-password");
    cy.get('[data-testid="login-button"]').click();

    cy.wait("@loginRequest");
    cy.get('[role="alert"]')
      .should("be.visible")
      .and("contain.text", "Inloggen mislukt.");
  });
});
