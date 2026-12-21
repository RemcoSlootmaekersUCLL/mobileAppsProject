import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "npm:@supabase/server@^1";

export default {
  fetch: withSupabase({ auth: "user" }, async (request, ctx) => {
    if (request.method !== "GET") {
      return Response.json({ error: "Method not allowed" }, { status: 405 });
    }

    console.log("Auth diagnostics", {
    hasAuthorizationHeader: request.headers.has("authorization"),
    hasUserId: Boolean(ctx.userClaims?.id),
    userId: ctx.userClaims?.id ?? null,
    })

    const adminIds = (Deno.env.get("ADMIN_USER_IDS") ?? "")
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean);

    if (!ctx.userClaims?.id || !adminIds.includes(ctx.userClaims.id)) {
      return Response.json({ error: "Forbidden" }, { status: 403 });
    }

    const { data, error } = await ctx.supabaseAdmin
      .from("psychologists")
      .select(
        "user_id, first_name, last_name, email, registration_number, created_at",
      )
      .eq("application_status", "pending")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("Could not list applications:", error);
      return Response.json(
        { error: "Could not load applications" },
        { status: 500 },
      );
    }

    return Response.json({ applications: data });
  }),
};