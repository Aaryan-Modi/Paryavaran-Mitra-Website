<<<<<<< HEAD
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
=======
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import Razorpay from "npm:razorpay";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {

  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: corsHeaders,
    });
  }

  try {

    const body = await req.json();

>>>>>>> 55dfb6f (Added Razorpay Supabase edge functions)
    const {
      amount,
      donor_name,
      donor_email,
      donor_phone,
      tier,
      message,
<<<<<<< HEAD
    } = await req.json()

    // Validate required fields
    if (!amount || !donor_name || !donor_phone) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: amount, donor_name, donor_phone" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      )
    }

    if (amount < 100) {
      return new Response(
        JSON.stringify({ error: "Minimum donation amount is Rs. 100" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      )
    }

    const keyId = Deno.env.get("RAZORPAY_KEY_ID")
    const keySecret = Deno.env.get("RAZORPAY_KEY_SECRET")

    if (!keyId || !keySecret) {
      console.error("Razorpay credentials not configured")
      return new Response(
        JSON.stringify({ error: "Payment system not configured" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      )
    }

    // Create Razorpay order via API
    const auth = btoa(`${keyId}:${keySecret}`)
    const orderResponse = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Authorization": `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: amount * 100, // Convert to paise
        currency: "INR",
        receipt: `receipt_${Date.now()}`,
      }),
    })

    if (!orderResponse.ok) {
      const errData = await orderResponse.json()
      console.error("Razorpay API error:", errData)
      return new Response(
        JSON.stringify({ error: errData.error?.description || "Failed to create order" }),
        {
          status: orderResponse.status,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      )
    }

    const order = await orderResponse.json()

    // Save payment record to Supabase
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    )
=======
    } = body;

    const razorpay = new Razorpay({
      key_id: Deno.env.get("RAZORPAY_KEY_ID"),
      key_secret: Deno.env.get("RAZORPAY_KEY_SECRET"),
    });

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );
>>>>>>> 55dfb6f (Added Razorpay Supabase edge functions)

    const { data, error } = await supabase
      .from("payments")
      .insert({
        donor_name,
<<<<<<< HEAD
        donor_email: donor_email || null,
        donor_phone,
        amount,
        tier: tier || null,
        message: message || null,
        razorpay_order_id: order.id,
        payment_status: "pending",
      })
      .select()

    if (error) {
      console.error("Supabase insert error:", error)
      return new Response(
        JSON.stringify({ error: "Failed to save payment record" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      )
    }

    console.log("Order created:", order.id, "Donor:", donor_name)

    return new Response(
      JSON.stringify({
        id: order.id,
        amount: order.amount,
        currency: order.currency,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    )
  } catch (err) {
    console.error("Create order error:", err)
    return new Response(
      JSON.stringify({ error: err.message || "Internal server error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    )
  }
})
=======
        donor_email,
        donor_phone,
        amount,
        tier,
        message,
        razorpay_order_id: order.id,
        payment_status: "pending",
      })
      .select();

    if (error) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Database insert failed",
          error,
        }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
          status: 500,
        }
      );
    }

    return new Response(
      JSON.stringify(order),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
        status: 200,
      }
    );

  } catch (error) {

    return new Response(
      JSON.stringify({
        success: false,
        message: "Failed to create order",
        error: error.message,
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
        status: 500,
      }
    );
  }
});
>>>>>>> 55dfb6f (Added Razorpay Supabase edge functions)
