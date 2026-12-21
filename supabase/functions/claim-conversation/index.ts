import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "npm:@supabase/server@^1";

type ConversationRow = {
  id: string;
  nickname: string;
  topic: string;
  created_at: string;
};

export default {
  fetch: withSupabase({ auth: "user" }, async (request, ctx) => {
    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed" }, { status: 405 });
    }

    const psychologistId = ctx.userClaims?.id;

    if (!psychologistId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    let body: { conversationId?: unknown };

    try {
      body = await request.json();
    } catch {
      return Response.json({ error: "Invalid JSON" }, { status: 400 });
    }

    if (
      typeof body.conversationId !== "string" ||
      body.conversationId.trim().length === 0
    ) {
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

    const { data, error } = await ctx.supabaseAdmin
      .from("conversations")
      .update({
        psychologist_id: psychologistId,
        status: "active",
      })
      .eq("id", body.conversationId)
      .is("psychologist_id", null)
      .eq("status", "queued")
      .select("id, nickname, topic, created_at")
      .maybeSingle();

    if (error) {
      console.error("Could not claim conversation:", error);
      return Response.json(
        { error: "Could not claim conversation" },
        { status: 500 },
      );
    }

    if (!data) {
      return Response.json(
        { error: "Conversation is no longer available" },
        { status: 409 },
      );
    }

    const conversation = data as ConversationRow;

    return Response.json({
      conversation: {
        id: conversation.id,
        nickname: conversation.nickname,
        topic: conversation.topic,
        createdAt: conversation.created_at,
      },
    });
  }),
};