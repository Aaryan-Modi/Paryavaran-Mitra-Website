import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders })
  }

  try {
    const { email } = await req.json()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(JSON.stringify({ error: "Valid email required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    const brevoApiKey = Deno.env.get("BREVO_API_KEY")
    const brevoListIdStr = Deno.env.get("BREVO_LIST_ID")
    const brevoTemplateIdStr = Deno.env.get("BREVO_TEMPLATE_ID")
    const brevoRedirectUrl = Deno.env.get("BREVO_REDIRECT_URL")

    if (!brevoApiKey || !brevoListIdStr || !brevoTemplateIdStr || !brevoRedirectUrl) {
      throw new Error("Missing Brevo configuration environment variables")
    }

    const listIds = [parseInt(brevoListIdStr, 10)]
    const templateId = parseInt(brevoTemplateIdStr, 10)

    // Call Brevo's doubleOptinConfirmation endpoint
    const brevoRes = await fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
      method: "POST",
      headers: {
        "accept": "application/json",
        "content-type": "application/json",
        "api-key": brevoApiKey,
      },
      body: JSON.stringify({
        email: email,
        includeListIds: listIds,
        templateId: templateId,
        redirectionUrl: brevoRedirectUrl,
      }),
    })

    if (!brevoRes.ok) {
      const errDetail = await brevoRes.json().catch(() => ({}))
      console.error("Brevo API error:", errDetail)
      // Never pass the provider's message to the browser: it can expose account
      // details (e.g. Brevo's "unrecognised IP address" notice with an admin link).
      return new Response(JSON.stringify({ error: "Subscription failed" }), {
        status: brevoRes.status,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  } catch (err) {
    console.error("Function error:", err)
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }
})
