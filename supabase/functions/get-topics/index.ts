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

async function getTopics() {
  const { data, error } = await supabase
    .from("conversation_topics")
    .select("label")
    .eq("active", true)
    .order("sort_order");

  if (error) {
    console.error("get-topics failed", error);
    return json({ error: "Could not load topics." }, 500);
  }

  return json({ topics: data.map(({ label }) => label) });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return json({ error: "Method not allowed." }, 405);
  }

  try {
    return await getTopics();
  } catch (error) {
    console.error("get-topics failed", error);
    return json({ error: "Could not get topics." }, 500);
  }
});