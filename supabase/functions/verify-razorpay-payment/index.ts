import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

function toHex(buffer: ArrayBuffer) {
  return [...new Uint8Array(buffer)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function constantTimeEqual(left: string, right: string) {
  if (left.length !== right.length) return false;

  let result = 0;
  for (let index = 0; index < left.length; index += 1) {
    result |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }

  return result === 0;
}

async function createExpectedSignature(
  orderId: string,
  paymentId: string,
  secret: string,
) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(`${orderId}|${paymentId}`),
  );

  return toHex(signature);
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: corsHeaders,
    });
  }

  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = await req.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Missing payment verification fields",
        }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
          status: 400,
        },
      );
    }

    const razorpaySecret = Deno.env.get("RAZORPAY_KEY_SECRET");

    if (!razorpaySecret) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Payment verification is not configured",
        }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
          status: 500,
        },
      );
    }

    const expectedSignature = await createExpectedSignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpaySecret,
    );

    if (!constantTimeEqual(expectedSignature, razorpay_signature)) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Invalid payment signature",
        }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
          status: 400,
        },
      );
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { error } = await supabase
      .from("payments")
      .update({
        payment_status: "paid",
        razorpay_payment_id,
      })
      .eq("razorpay_order_id", razorpay_order_id)
      .select();

    if (error) {
      // The signature check above already proves the donor paid. Don't tell
      // them it failed because our own bookkeeping update did; log it so staff
      // can reconcile the row from the Razorpay dashboard.
      console.error("payments update failed for order", razorpay_order_id, error);
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "Payment verified successfully",
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
        status: 200,
      }
    );
  } catch (error) {
    console.error("verify-razorpay-payment failed:", error);
    return new Response(
      JSON.stringify({
        success: false,
        message: "We could not confirm your payment. If money was deducted, please contact us with your payment ID.",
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
