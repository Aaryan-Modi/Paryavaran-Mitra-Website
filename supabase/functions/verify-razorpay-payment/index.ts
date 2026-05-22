import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
}

// Helper to compute HMAC-SHA256
async function verifySignature(
  orderId: string,
  paymentId: string,
  signature: string,
  secret: string
): Promise<boolean> {
  const message = `${orderId}|${paymentId}`
  const encoder = new TextEncoder()
  const data = encoder.encode(message)
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  )
  const computedSignature = await crypto.subtle.sign("HMAC", key, data)
  const hexSignature = Array.from(new Uint8Array(computedSignature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")

  return hexSignature === signature
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders })
  }

  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      await req.json()

    // Validate required fields
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      )
    }

    const keySecret = Deno.env.get("RAZORPAY_KEY_SECRET")
    if (!keySecret) {
      console.error("RAZORPAY_KEY_SECRET not configured")
      return new Response(
        JSON.stringify({ error: "Payment system not configured" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      )
    }

    // Verify Razorpay signature
    const isAuthentic = await verifySignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      keySecret
    )

    if (!isAuthentic) {
      console.warn("Invalid payment signature:", razorpay_order_id)
      return new Response(
        JSON.stringify({ success: false, error: "Invalid payment signature" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      )
    }

    // Initialize Supabase
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    )

    // Find payment record
    const { data: existingPayment, error: findError } = await supabase
      .from("payments")
      .select("*")
      .eq("razorpay_order_id", razorpay_order_id)
      .single()

    if (findError || !existingPayment) {
      console.error("Payment record not found:", razorpay_order_id)
      return new Response(
        JSON.stringify({ success: false, error: "Payment record not found" }),
        {
          status: 404,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      )
    }

    // Update payment status
    const { data: updatedPayment, error: updateError } = await supabase
      .from("payments")
      .update({
        payment_status: "success",
        razorpay_payment_id,
      })
      .eq("razorpay_order_id", razorpay_order_id)
      .select()

    if (updateError) {
      console.error("Failed to update payment:", updateError)
      return new Response(
        JSON.stringify({ success: false, error: "Failed to update payment status" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      )
    }

    // Send confirmation email via Resend
    const resendKey = Deno.env.get("RESEND_API_KEY")
    if (resendKey && existingPayment.donor_email) {
      try {
        const emailRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Paryavaran Mitra <donate@paryavaranmitra.org.in>",
            to: [existingPayment.donor_email],
            subject: `Donation Receipt - Rs. ${existingPayment.amount}`,
            html: `
              <div style="font-family: DM Sans, sans-serif; max-width: 600px; margin: 0 auto; padding: 2rem; background: #faf9f6;">
                <div style="background: white; padding: 2rem; border-radius: 8px; border-left: 4px solid #3a5a40;">
                  <p style="color: #3a5a40; font-size: 1.3rem; font-weight: 600; margin: 0 0 1rem;">Thank you for your donation!</p>

                  <p>Dear ${existingPayment.donor_name},</p>

                  <p>We are grateful for your generous donation of <strong>Rs. ${existingPayment.amount}</strong> to Paryavaran Mitra.</p>

                  <div style="background: #e9ecd2; padding: 1rem; margin: 1.5rem 0; border-radius: 4px;">
                    <p style="margin: 0.5rem 0;"><strong>Payment ID:</strong> ${razorpay_payment_id}</p>
                    <p style="margin: 0.5rem 0;"><strong>Amount:</strong> Rs. ${existingPayment.amount}</p>
                    <p style="margin: 0.5rem 0;"><strong>Date:</strong> ${new Date().toLocaleDateString('en-IN')}</p>
                  </div>

                  <p><strong>80G Tax Exemption:</strong> We are registered under Section 80G of the Income Tax Act. Please contact us for your 80G receipt.</p>

                  <p style="color: #588157; font-weight: 600;">Contact: paryavaranmitra@yahoo.com | 97148 39280</p>

                  <p style="color: #888; font-size: 0.875rem; margin-top: 2rem;">With gratitude,<br>Team Paryavaran Mitra</p>
                </div>
              </div>
            `,
          }),
        })

        if (!emailRes.ok) {
          console.warn("Failed to send confirmation email:", await emailRes.text())
        } else {
          console.log("Confirmation email sent to:", existingPayment.donor_email)
        }
      } catch (emailErr) {
        console.warn("Email sending error:", emailErr)
      }
    }

    console.log("Payment verified and updated:", razorpay_order_id)

    return new Response(
      JSON.stringify({
        success: true,
        message: "Payment verified successfully",
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    )
  } catch (err) {
    console.error("Verify payment error:", err)
    return new Response(
      JSON.stringify({ success: false, error: err.message || "Internal server error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    )
  }
})
