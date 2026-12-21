const conversation = {
  id: "chat-e2e",
  nickname: "Stille Vos",
  topic: "Schooldruk",
  createdAt: "2026-01-01T12:00:00.000Z",
};

function loginAsPsychologist() {
  cy.intercept("POST", "**/functions/v1/ping", {
    statusCode: 200,
    body: { ok: true },
  }).as("ping");

  cy.intercept("POST", "**/auth/v1/token*", {
    statusCode: 200,
    body: {
      access_token: "test-access-token",
      token_type: "bearer",
      expires_in: 3600,
      expires_at: Math.floor(Date.now() / 1000) + 3600,
      refresh_token: "test-refresh-token",
      user: {
        id: "psychologist-e2e",
        aud: "authenticated",
        role: "authenticated",
        email: "psychologist@example.com",
        app_metadata: {
          provider: "email",
          providers: ["email"],
          app_role: "psychologist",
        },
        user_metadata: {
          first_name: "Test",
          last_name: "Psychologist",
        },
        created_at: "2026-01-01T12:00:00.000Z",
      },
    },
  }).as("psychologistLogin");

  cy.visit("/");
  cy.wait("@ping");
  cy.contains("Log in").click();

  cy.get('[data-testid="email-input"]').type("psychologist@example.com");
  cy.get('[data-testid="password-input"]').type("test-password");
  cy.get('[data-testid="login-button"]').click();

  cy.wait("@psychologistLogin");
}

describe("Psychologist conversation flow", () => {
  it("claims a conversation and replies to the visitor", () => {
    let sentMessage = "";

    cy.intercept("POST", "**/functions/v1/psychologist-chats", {
      statusCode: 200,
      body: { available: [conversation], assigned: [] },
    }).as("loadConversations");

    cy.intercept("POST", "**/functions/v1/claim-conversation", {
      statusCode: 200,
      body: { conversation },
    }).as("claimConversation");

    cy.intercept(
      "POST",
      "**/functions/v1/get-psychologist-messages",
      (request) => {
        request.reply({
          statusCode: 200,
          body: {
            messages: sentMessage
              ? [
                  {
                    id: "reply-e2e",
                    sender_type: "psychologist",
                    sender_user_id: "psychologist-e2e",
                    body: sentMessage,
                    created_at: new Date().toISOString(),
                  },
                ]
              : [],
            isConnected: true,
            participantName: conversation.nickname,
          },
        });
      },
    ).as("loadMessages");

    cy.intercept(
      "POST",
      "**/functions/v1/send-psychologist-message",
      (request) => {
        sentMessage = request.body.body;
        request.reply({ statusCode: 200, body: { success: true } });
      },
    ).as("sendMessage");

    loginAsPsychologist();

    cy.wait("@loadConversations");
    cy.contains("Schooldruk").should("be.visible");
    cy.contains("Aan mezelf toewijzen").click();

    cy.wait("@claimConversation")
      .its("request.body")
      .should("deep.include", { conversationId: conversation.id });

    cy.contains("Mijn gesprekken").should("be.visible");
    cy.get('[aria-label="Open gesprek over Schooldruk"]').click();

    cy.location("pathname").should("eq", "/chat");
    cy.wait("@loadMessages");
    cy.contains("Stille Vos").should("be.visible");

    cy.get('[aria-label="Bericht"]').type("Bedankt om contact op te nemen.");
    cy.get('[aria-label="Verstuur bericht"]').click();

    cy.wait("@sendMessage").its("request.body").should("deep.include", {
      conversationId: conversation.id,
      body: "Bedankt om contact op te nemen.",
    });

    cy.contains("Bedankt om contact op te nemen.").should("be.visible");
  });
});
