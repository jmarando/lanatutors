import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders },
  });

const bytesFrom = (b64: string) =>
  Uint8Array.from(atob(b64.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

// Bulk-mail links carry the address encrypted (AES-256-GCM: 12-byte IV, then ciphertext and tag).
const addressFromToken = async (token: string): Promise<string | null> => {
  const secret = Deno.env.get("UNSUBSCRIBE_KEY");
  if (!secret) return null;
  try {
    const data = bytesFrom(token);
    const key = await crypto.subtle.importKey("raw", bytesFrom(secret), "AES-GCM", false, ["decrypt"]);
    const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: data.slice(0, 12) }, key, data.slice(12));
    return new TextDecoder().decode(plain);
  } catch {
    return null;
  }
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const url = new URL(req.url);
    let email = (url.searchParams.get("email") || url.searchParams.get("e") || "").trim();
    let source = url.searchParams.get("source") || undefined;
    let token = url.searchParams.get("t") || "";

    if (req.method === "POST") {
      // A mailbox provider's one-click unsubscribe posts a form, with the token only in the URL (RFC 8058).
      const oneClick = /form/i.test(req.headers.get("content-type") ?? "");
      const body = await req.json().catch(() => ({}));
      email = String(body.email ?? email ?? "").trim();
      token = String(body.token ?? token);
      source = body.source ?? source ?? (oneClick ? "one-click" : undefined);
    }

    if (token) {
      const address = await addressFromToken(token);
      if (!address) return json({ error: "This unsubscribe link is not valid" }, 400);
      email = address;
    }

    email = email.toLowerCase();
    if (!email || !EMAIL_RE.test(email) || email.length > 320) {
      return json({ error: "A valid email address is required" }, 400);
    }

    // GET = check current status only
    if (req.method === "GET") {
      const { data, error } = await supabase
        .from("email_suppressions")
        .select("email, created_at")
        .eq("email", email)
        .maybeSingle();
      if (error) throw error;
      return json({ email, suppressed: !!data, since: data?.created_at ?? null });
    }

    if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

    const { error } = await supabase
      .from("email_suppressions")
      .upsert(
        { email, reason: "unsubscribe", source: source ?? "unsubscribe-page" },
        { onConflict: "email" },
      );
    if (error) throw error;

    console.log("Suppressed email:", email);
    return json({ success: true, email, suppressed: true });
  } catch (error) {
    console.error("unsubscribe-email error:", error);
    return json({ error: (error as Error).message }, 500);
  }
});
