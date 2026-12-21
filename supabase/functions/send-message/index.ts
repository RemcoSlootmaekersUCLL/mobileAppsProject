import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

async function readBody(req: Request) {
  try {
    const value: unknown = await req.json();
    return isRecord(value) ? value : null;
  } catch {
    return null;
  }
}

const url = Deno.env.get("SUPABASE_URL");
const secretKeysRaw = Deno.env.get("SUPABASE_SECRET_KEYS");

if (!url || !secretKeysRaw) {
  throw new Error("Missing Supabase environment variables.");
}

let secretKeys: unknown;
try {
  secretKeys = JSON.parse(secretKeysRaw);
} catch {
  throw new Error("SUPABASE_SECRET_KEYS is not valid JSON.");
}

if (!isRecord(secretKeys) || typeof secretKeys.default !== "string") {
  throw new Error("No default Supabase Secret API key is configured.");
}

const supabase = createClient(url, secretKeys.default, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function hashToken(token: string) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(token),
  );

  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  const body = await readBody(req);
  const conversationId = body?.conversationId;
  const guestToken = body?.guestToken;
  const message = typeof body?.body === "string" ? body.body.trim() : "";

  if (
    typeof conversationId !== "string" ||
    typeof guestToken !== "string" ||
    guestToken.length < 20 ||
    !message ||
    message.length > 4000
  ) {
    return json({ error: "Invalid message request." }, 400);
  }

  try {
    const { data: conversation, error: conversationError } = await supabase
      .from("conversations")
      .select("id, status")
      .eq("id", conversationId)
      .eq("visitor_token_hash", await hashToken(guestToken))
      .maybeSingle();

    if (conversationError) throw conversationError;
    if (!conversation) return json({ error: "Invalid guest access." }, 401);

    if (conversation.status !== "queued" && conversation.status !== "active") {
      return json({ error: "This conversation is closed." }, 409);
    }

    const { error } = await supabase.from("messages").insert({
      conversation_id: conversation.id,
      sender_type: "visitor",
      sender_user_id: null,
      body: message,
    });

    if (error) throw error;

    return json({ ok: true }, 201);
  } catch (error) {
    console.error("send-message failed", error);
    return json({ error: "Could not send message." }, 500);
  }
});