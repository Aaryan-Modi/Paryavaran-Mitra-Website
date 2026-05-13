import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders })
  }

  try {
    const { email, code } = await req.json()
    if (!email || !code) {
      return new Response(JSON.stringify({ error: "Email and code required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    )

    const { data: subscriber } = await supabase
      .from("newsletter_subscribers")
      .select("verification_code, code_expires_at, verified")
      .eq("email", email)
      .single()

    if (!subscriber) {
      return new Response(JSON.stringify({ error: "Email not found. Please subscribe first." }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    if (subscriber.verified) {
      return new Response(JSON.stringify({ success: true, already: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    if (new Date(subscriber.code_expires_at) < new Date()) {
      return new Response(JSON.stringify({ error: "Code has expired. Please subscribe again." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    if (subscriber.verification_code !== code) {
      return new Response(JSON.stringify({ error: "Incorrect code. Please try again." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    await supabase
      .from("newsletter_subscribers")
      .update({ verified: true, verification_code: null, code_expires_at: null, subscribed_at: new Date().toISOString() })
      .eq("email", email)

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  } catch (err) {
    console.error(err)
    return new Response(JSON.stringify({ error: err.message || "Internal error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }
})
