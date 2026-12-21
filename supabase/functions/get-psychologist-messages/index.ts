import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "npm:@supabase/server@^1";

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

export default {
  fetch: withSupabase({ auth: "user" }, async (request, ctx) => {
    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed" }, { status: 405 });
    }

    const psychologistId = ctx.userClaims?.id;
    if (!psychologistId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    let payload: unknown;
    try {
      payload = await request.json();
    } catch {
      return Response.json({ error: "Invalid JSON" }, { status: 400 });
    }

    if (!isRecord(payload) || typeof payload.conversationId !== "string") {
      return Response.json(
        { error: "Invalid conversationId" },
        { status: 400 },
      );
    }

    const conversationId = payload.conversationId.trim();
    if (!conversationId) {
      return Response.json(
        { error: "Invalid conversationId" },
        { status: 400 },
      );
    }

    const { data: psychologist, error: psychologistError } =
      await ctx.supabaseAdmin
        .from("psychologists")
        .select("user_id")
        .eq("user_id", psychologistId)
        .eq("application_status", "approved")
        .eq("is_active", true)
        .maybeSingle();

    if (psychologistError) {
      console.error("Could not verify psychologist:", psychologistError);
      return Response.json(
        { error: "Could not verify psychologist" },
        { status: 500 },
      );
    }

    if (!psychologist) {
      return Response.json({ error: "Forbidden" }, { status: 403 });
    }

    const { data: conversation, error: conversationError } =
      await ctx.supabaseAdmin
        .from("conversations")
        .select("id, nickname")
        .eq("id", conversationId)
        .eq("psychologist_id", psychologistId)
        .eq("status", "active")
        .maybeSingle();

    if (conversationError) {
      console.error("Could not verify conversation:", conversationError);
      return Response.json(
        { error: "Could not verify conversation" },
        { status: 500 },
      );
    }

    if (!conversation) {
      return Response.json({ error: "Conversation not found" }, { status: 404 });
    }

    const { data: messages, error: messagesError } = await ctx.supabaseAdmin
      .from("messages")
      .select("id, sender_type, sender_user_id, body, created_at")
      .eq("conversation_id", conversation.id)
      .order("created_at", { ascending: true });

    if (messagesError) {
      console.error("Could not load messages:", messagesError);
      return Response.json(
        { error: "Could not load messages" },
        { status: 500 },
      );
    }

    return Response.json({
      messages: messages ?? [],
      isConnected: true,
      participantName: conversation.nickname,
    });
  }),
};