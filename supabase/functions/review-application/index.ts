import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "npm:@supabase/server@^1";

type Decision = "approve" | "deny";

export default {
  fetch: withSupabase({ auth: "user" }, async (request, ctx) => {
    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed" }, { status: 405 });
    }

    const adminIds = (Deno.env.get("ADMIN_USER_IDS") ?? "")
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean);

    if (!ctx.userClaims?.id || !adminIds.includes(ctx.userClaims.id)) {
      return Response.json({ error: "Forbidden" }, { status: 403 });
    }

    let body: { userId?: unknown; decision?: unknown };

    try {
      body = await request.json();
    } catch {
      return Response.json({ error: "Invalid JSON" }, { status: 400 });
    }

    if (
      typeof body.userId !== "string" ||
      (body.decision !== "approve" && body.decision !== "deny")
    ) {
      return Response.json(
        { error: "Invalid userId or decision" },
        { status: 400 },
      );
    }

const applicationStatus =
  body.decision === "approve" ? "approved" : "denied";

const { data, error } = await ctx.supabaseAdmin
  .from("psychologists")
  .update({
    application_status: applicationStatus,
    is_active: body.decision === "approve",
  })
  .eq("user_id", body.userId)
  .eq("application_status", "pending")
  .select("user_id")
  .maybeSingle();

if (error) {
  console.error("Could not review application:", error);
  return Response.json(
    { error: "Could not save decision" },
    { status: 500 },
  );
}

if (!data) {
  if (body.decision !== "approve") {
    return Response.json(
      { error: "Pending application not found" },
      { status: 404 },
    );
  }

  // Allow an admin to retry an approval if the database update succeeded
  // previously but assigning the Auth role failed.
  const { data: alreadyApproved, error: lookupError } =
    await ctx.supabaseAdmin
      .from("psychologists")
      .select("user_id")
      .eq("user_id", body.userId)
      .eq("application_status", "approved")
      .maybeSingle();

  if (lookupError) {
    console.error("Could not check application status:", lookupError);
    return Response.json(
      { error: "Could not check application status" },
      { status: 500 },
    );
  }

  if (!alreadyApproved) {
    return Response.json(
      { error: "Pending application not found" },
      { status: 404 },
    );
  }
}

  if (body.decision === "approve") {
    const {
      data: authUserData,
      error: getUserError,
    } = await ctx.supabaseAdmin.auth.admin.getUserById(body.userId);

    if (getUserError || !authUserData.user) {
      console.error("Could not find Auth user:", getUserError);
      return Response.json(
        { error: "Could not find Auth user" },
        { status: 500 },
      );
    }

    const { error: roleError } =
      await ctx.supabaseAdmin.auth.admin.updateUserById(body.userId, {
        app_metadata: {
          ...authUserData.user.app_metadata,
          app_role: "psychologist",
        },
      });

    if (roleError) {
      console.error("Could not assign psychologist role:", roleError);
      return Response.json(
        { error: "Application approved, but could not assign psychologist role" },
        { status: 500 },
      );
    }
  }

  return Response.json({ success: true });
  }),
};