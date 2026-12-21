// cypress/e2e/visitor.cy.ts

const conversationId = "conversation-e2e";
const guestToken = "e2e-guest-token-123456789012345";

function stubPing() {
  cy.intercept("POST", "**/functions/v1/ping", {
    statusCode: 200,
    body: { ok: true },
  }).as("ping");
}

describe("Visitor experience", () => {
  it("shows a helpful validation message if no topic is selected", () => {
    stubPing();
    cy.visit("/");
    cy.wait("@ping");

    cy.contains('[role="button"]', "Start een gesprek").click();

    cy.contains("Je hebt geen categorie geselecteerd.")
      .scrollIntoView()
      .should("be.visible");
  });

  it("starts a conversation and opens the chat", () => {
    stubPing();

    cy.intercept("POST", "**/functions/v1/create-conversation", {
      statusCode: 201,
      body: { conversationId, guestToken },
    }).as("createConversation");

    cy.intercept("POST", "**/functions/v1/get-messages", {
      statusCode: 200,
      body: { messages: [], isConnected: false, participantName: null },
    }).as("getMessages");

    cy.visit("/");
    cy.wait("@ping");

    cy.contains('[role="radio"]', "Stress").click();
    cy.contains('[role="button"]', "Start een gesprek").click();

    cy.wait("@createConversation")
      .its("request.body")
      .should("include", { topic: "Stress" });

    cy.location("pathname").should("eq", "/chat");
    cy.wait("@getMessages");
    cy.contains("Nog geen berichten.").should("be.visible");
  });

  it("can send a message in a guest conversation", () => {
    stubPing();

    cy.intercept("POST", "**/functions/v1/create-conversation", {
      statusCode: 201,
      body: { conversationId, guestToken },
    });

    let sentMessage: string | null = null;

    cy.intercept("POST", "**/functions/v1/send-message", (request) => {
      sentMessage = request.body.body;
      request.reply({ statusCode: 201, body: { ok: true } });
    }).as("sendMessage");

    cy.intercept("POST", "**/functions/v1/get-messages", (request) => {
      const messages = sentMessage
        ? [
            {
              id: "message-e2e",
              sender_type: "visitor",
              sender_user_id: null,
              body: sentMessage,
              created_at: new Date().toISOString(),
            },
          ]
        : [];

      request.reply({
        statusCode: 200,
        body: { messages, isConnected: false, participantName: null },
      });
    });

    cy.visit("/");
    cy.wait("@ping");
    cy.contains('[role="radio"]', "Stress").click();
    cy.contains('[role="button"]', "Start een gesprek").click();

    cy.location("pathname").should("eq", "/chat");
    cy.contains("Nog geen berichten.").should("be.visible");

    cy.get('[aria-label="Bericht"]').type("Ik wil graag praten.");
    cy.get('[aria-label="Verstuur bericht"]').click();

    cy.wait("@sendMessage");
    cy.contains("Ik wil graag praten.").should("be.visible");
  });
});
