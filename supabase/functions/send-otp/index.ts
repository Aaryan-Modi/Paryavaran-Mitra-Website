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
    const { email } = await req.json()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(JSON.stringify({ error: "Valid email required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      })
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    )

    // Generate 6-digit OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString()
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString() // 15 min

    await supabase.from("newsletter_subscribers").upsert(
      { email, verified: false, verification_code: code, code_expires_at: expiresAt },
      { onConflict: "email" }
    )

    // Send email via Resend
    const resendKey = Deno.env.get("RESEND_API_KEY")
    if (!resendKey) throw new Error("RESEND_API_KEY not set")

    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Paryavaran Mitra <newsletter@paryavaranmitra.org.in>",
        to: [email],
        subject: "Your newsletter subscription code",
        html: `
          <div style="font-family: DM Sans, sans-serif; max-width: 480px; margin: 0 auto; padding: 2rem;">
            <p style="color: #3a5a40; font-size: 1.1rem; font-weight: 600;">Paryavaran Mitra</p>
            <p>Thank you for subscribing to our newsletter.</p>
            <p>Your verification code is:</p>
            <div style="font-size: 2rem; font-weight: 700; letter-spacing: 0.2em; color: #3a5a40; padding: 1rem 0;">${code}</div>
            <p style="color: #888; font-size: 0.875rem;">This code expires in 15 minutes. If you did not request this, please ignore this email.</p>
          </div>
        `,
      }),
    })

    if (!emailRes.ok) {
      const err = await emailRes.json()
      throw new Error(err.message || "Failed to send email")
    }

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
