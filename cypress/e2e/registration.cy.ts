describe("Psychologist registration", () => {
  beforeEach(() => {
    cy.intercept("POST", "**/functions/v1/ping", {
      statusCode: 200,
      body: { ok: true },
    }).as("ping");

    cy.visit("/");
    cy.wait("@ping");

    cy.contains("Log in").click();
    cy.contains("Nog geen account?").click();
    cy.location("pathname").should("eq", "/register");
  });

  it("requires all fields", () => {
    cy.get('[data-testid="registration-submit"]').click();

    cy.get('[role="alert"]')
      .should("be.visible")
      .and("contain.text", "Vul alle velden in.");
  });

  it("rejects mismatched passwords", () => {
    cy.get('[data-testid="registration-firstName"]').type("TestFirstName");
    cy.get('[data-testid="registration-lastName"]').type("TestLastName");
    cy.get('[data-testid="registration-email"]').type("test@example.com");
    cy.get('[data-testid="registration-number"]').type("123456");
    cy.get('[data-testid="registration-password"]').type("StrongPass1!");
    cy.get('[data-testid="registration-password-confirmation"]').type(
      "DifferentPass1!",
    );
    cy.get('[data-testid="registration-submit"]').click();

    cy.get('[role="alert"]')
      .should("be.visible")
      .and("contain.text", "De wachtwoorden komen niet overeen.");
  });

  it("shows the pending-application notice after successful registration", () => {
    cy.intercept("POST", "**/auth/v1/signup", (request) => {
      request.reply({
        statusCode: 200,
        body: {
          user: {
            id: "test-user-id",
            aud: "authenticated",
            role: "authenticated",
            email: "test@example.com",
            app_metadata: { provider: "email", providers: ["email"] },
            user_metadata: {},
            created_at: new Date().toISOString(),
          },
          session: null,
        },
      });
    }).as("signup");

    cy.get('[data-testid="registration-firstName"]').type("Robin");
    cy.get('[data-testid="registration-lastName"]').type("Test");
    cy.get('[data-testid="registration-email"]').type("test@example.com");
    cy.get('[data-testid="registration-number"]').type("123456");
    cy.get('[data-testid="registration-password"]').type("StrongPass1!");
    cy.get('[data-testid="registration-password-confirmation"]').type(
      "StrongPass1!",
    );

    cy.get('[data-testid="registration-submit"]').click();

    cy.wait("@signup").its("request.body.data").should("deep.include", {
      registration_type: "psychologist",
      first_name: "Robin",
      last_name: "Test",
      registration_number: "123456",
    });

    cy.contains("Aanvraag ontvangen").should("be.visible");
    cy.contains("Bedankt voor je aanmelding.").should("be.visible");
    cy.get('[data-testid="registration-submit"]').should("not.exist");
  });
});
