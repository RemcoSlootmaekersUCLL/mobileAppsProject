type AppRole = "admin" | "psychologist";

type TestChat = {
  id: string;
  nickname: string;
  topic: string;
  createdAt: string;
};

function signInAs(role: AppRole, assignedChats: TestChat[] = []) {
  cy.intercept("POST", "**/functions/v1/ping", {
    statusCode: 200,
    body: { ok: true },
  }).as("ping");

  cy.intercept("POST", "**/functions/v1/psychologist-chats", {
    statusCode: 200,
    body: { available: [], assigned: assignedChats },
  }).as("psychologistChats");

  cy.intercept("POST", "**/auth/v1/token*", {
    statusCode: 200,
    body: {
      access_token: "test-access-token",
      token_type: "bearer",
      expires_in: 3600,
      expires_at: Math.floor(Date.now() / 1000) + 3600,
      refresh_token: "test-refresh-token",
      user: {
        id: `${role}-e2e`,
        aud: "authenticated",
        role: "authenticated",
        email: `${role}@example.com`,
        app_metadata: {
          provider: "email",
          providers: ["email"],
          app_role: role,
        },
        user_metadata: { first_name: "Test", last_name: role },
        created_at: "2026-01-01T12:00:00.000Z",
      },
    },
  }).as("login");

  cy.visit("/");
  cy.wait("@ping");
  cy.contains("Log in").click();

  cy.get('[data-testid="email-input"]').type(`${role}@example.com`);
  cy.get('[data-testid="password-input"]').type("test-password");
  cy.get('[data-testid="login-button"]').click();

  cy.wait("@login");
  cy.contains("Log uit").should("be.visible");
}

describe("Role-aware tab bar", () => {
  it("shows the applications tab for an admin", () => {
    signInAs("admin");

    cy.contains("Aanmeldingen").should("be.visible");
    cy.contains("Log uit").should("be.visible");
  });

  it("hides the applications tab for a psychologist", () => {
    signInAs("psychologist");
    cy.wait("@psychologistChats");

    cy.contains("Aanmeldingen").should("not.exist");
    cy.contains("Log uit").should("be.visible");
  });

  it("returns an admin to the visitor bar after logout", () => {
    signInAs("admin");

    cy.contains("Log uit").click();

    cy.contains("Log in").should("be.visible");
    cy.contains("Log uit").should("not.exist");
    cy.contains("Aanmeldingen").should("not.exist");
    cy.contains("Zeg het luidop tegen iemand die luistert.").should(
      "be.visible",
    );
  });

  it("returns a psychologist to the visitor bar after logout", () => {
    signInAs("psychologist");
    cy.wait("@psychologistChats");

    cy.contains("Log uit").click();

    cy.contains("Log in").should("be.visible");
    cy.contains("Log uit").should("not.exist");
    cy.contains("Aanmeldingen").should("not.exist");
    cy.contains("Zeg het luidop tegen iemand die luistert.").should(
      "be.visible",
    );
  });

  it("removes chat access when a psychologist logs out from a conversation", () => {
    const conversation = {
      id: "chat-e2e",
      nickname: "Stille Vos",
      topic: "Schooldruk",
      createdAt: "2026-01-01T12:00:00.000Z",
    };
    const privateMessage = "Private conversation for logout test.";

    cy.intercept("POST", "**/functions/v1/get-psychologist-messages", {
      statusCode: 200,
      body: {
        messages: [
          {
            id: "message-e2e",
            sender_type: "visitor",
            sender_user_id: null,
            body: privateMessage,
            created_at: "2026-01-01T12:01:00.000Z",
          },
        ],
        isConnected: true,
        participantName: conversation.nickname,
      },
    }).as("loadMessages");

    cy.intercept("POST", "**/auth/v1/logout*", {
      statusCode: 204,
      body: "",
    }).as("logout");

    signInAs("psychologist", [conversation]);
    cy.wait("@psychologistChats");

    cy.get('[aria-label="Open gesprek over Schooldruk"]').click();
    cy.location("pathname").should("eq", "/chat");
    cy.wait("@loadMessages");

    cy.contains(privateMessage).should("be.visible");
    cy.contains("Chat").should("be.visible");

    cy.contains("Log uit").click();
    cy.wait("@logout");
    cy.location("pathname").should("eq", "/");

    cy.contains("Log in").should("be.visible");
    cy.contains("Chat").should("not.exist");

    cy.visit(`/chat?conversationId=${conversation.id}`);

    cy.contains("Je hebt geen toegang meer tot dit gesprek.").should(
      "be.visible",
    );
    cy.contains(privateMessage).should("not.exist");
  });
});
