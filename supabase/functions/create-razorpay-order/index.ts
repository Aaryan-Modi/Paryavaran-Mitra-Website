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

    const {
      amount,
      donor_name,
      donor_email,
      donor_phone,
      tier,
      wants_receipt,
      donor_address,
      donor_id_type,
      donor_id_number,
    } = await req.json();

    const amountNumber = Number(amount);
    const receiptRequested = wants_receipt === true;
    const missingReceiptDetails =
      receiptRequested && (!donor_email || !donor_address || !donor_id_type || !donor_id_number);

    if (
      !Number.isFinite(amountNumber) || amountNumber < 100 ||
      !donor_name || !donor_phone || missingReceiptDetails
    ) {

      return new Response(
        JSON.stringify({
          success: false,
          message: "Missing required fields",
        }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
          status: 400,
        }
      );
    }

    const razorpay = new Razorpay({
      key_id: Deno.env.get("RAZORPAY_KEY_ID"),
      key_secret: Deno.env.get("RAZORPAY_KEY_SECRET"),
    });

    const options = {
      amount: Math.round(amountNumber * 100), // Razorpay needs whole paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { error } = await supabase
      .from("payments")
      .insert({
        donor_name,
        donor_email,
        donor_phone,
        amount: amountNumber,
        tier,
        wants_receipt: receiptRequested,
        donor_address: receiptRequested ? String(donor_address).trim() : "",
        donor_id_type: receiptRequested ? String(donor_id_type) : "",
        donor_id_number: receiptRequested ? String(donor_id_number).trim().toUpperCase() : "",
        razorpay_order_id: order.id,
        payment_status: "pending",
      });

    if (error) {
      console.error("payments insert failed:", error);
      return new Response(
        JSON.stringify({
          success: false,
          message: "Could not start the payment. Please try again.",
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
    console.error("create-razorpay-order failed:", error);

    return new Response(
      JSON.stringify({
        success: false,
        message: "Could not start the payment. Please try again.",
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