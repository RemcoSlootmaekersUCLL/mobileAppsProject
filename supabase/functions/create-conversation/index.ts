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

function createGuestToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join("");

  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

async function hashToken(token: string) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(token),
  );

  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
}

async function topicExistsAndIsActive(topic: string): Promise<boolean> {
  const { data, error } = await supabase
  .from("conversation_topics")
  .select("label")
  .eq("label", topic)
  .eq("active", true)
  .maybeSingle();

if (error) throw error;
  return data !== null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (req.method !== "POST") return json({ error: "Method not allowed." }, 405);

  const body = await readBody(req);
  if (!body) return json({ error: "Invalid JSON body." }, 400);

  const nickname =
    typeof body.nickname === "string" ? body.nickname.trim() : "";
  const topic = typeof body.topic === "string" ? body.topic : "";

  if (!nickname || nickname.length > 50) {
    return json({ error: "Invalid nickname." }, 400);
  }
  if (!(await topicExistsAndIsActive(topic))) {
    return json({ error: "Invalid topic." }, 400);
  }

  try {
    const guestToken = createGuestToken();

    const { data, error } = await supabase
      .from("conversations")
      .insert({
        visitor_token_hash: await hashToken(guestToken),
        nickname,
        topic,
        status: "queued",
      })
      .select("id, status, psychologist_id")
      .single();

    if (error) throw error;

    return json({ conversationId: data.id, guestToken }, 201);
  } catch (error) {
    console.error("create-conversation failed", error);
    return json({ error: "Could not create conversation." }, 500);
  }
});