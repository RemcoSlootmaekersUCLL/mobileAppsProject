import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "npm:@supabase/server@^1";

type ConversationRow = {
  id: string;
  nickname: string;
  topic: string;
  created_at: string;
};

function toChat(row: ConversationRow) {
  return {
    id: row.id,
    nickname: row.nickname,
    topic: row.topic,
    createdAt: row.created_at,
  };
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

    // Only approved and active psychologists may view the queue.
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

    const [availableResult, assignedResult] = await Promise.all([
      ctx.supabaseAdmin
        .from("conversations")
        .select("id, nickname, topic, created_at")
        .is("psychologist_id", null)
        .eq("status", "queued")
        .order("created_at", { ascending: true }),

      ctx.supabaseAdmin
        .from("conversations")
        .select("id, nickname, topic, created_at")
        .eq("psychologist_id", psychologistId)
        .eq("status", "active")
        .order("created_at", { ascending: false }),
    ]);

    if (availableResult.error || assignedResult.error) {
      console.error("Could not load psychologist conversations:", {
        availableError: availableResult.error,
        assignedError: assignedResult.error,
      });

      return Response.json(
        { error: "Could not load conversations" },
        { status: 500 },
      );
    }

    if (!availableResult.data || !assignedResult.data) {
      console.error("Conversation query returned no data.");
      return Response.json(
        { error: "Invalid conversations response" },
        { status: 500 },
      );
    }

    return Response.json({
      available: (availableResult.data as ConversationRow[]).map(toChat),
      assigned: (assignedResult.data as ConversationRow[]).map(toChat),
    });
  }),
};