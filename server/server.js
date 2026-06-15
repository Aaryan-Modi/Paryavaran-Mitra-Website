import { createClient } from "@supabase/supabase-js";
import express from "express";
import Razorpay from "razorpay";
import cors from "cors";
import dotenv from "dotenv";
import crypto from "crypto";

import { generateReceipt } from "./generateReceipt.js";
import { sendDonationEmail } from "./sendEmail.js";

dotenv.config({ path: "./server/.env" });

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

console.log("MY SERVER FILE IS LOADED");
const app = express();

app.use(cors());
app.use(express.json());

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});
console.log(
  "BACKEND KEY:",
  process.env.RAZORPAY_KEY_ID
);

// =====================================
// CREATE ORDER API
// =====================================
app.post("/create-order", async (req, res) => {

  console.log("CREATE ORDER API CALLED");

  try {

    console.log("BODY:", req.body);

    const {
      amount,
      donor_name,
      donor_email,
      donor_phone,
      tier,
      message,
    } = req.body;

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    console.log("CREATING RAZORPAY ORDER");

    const order = await razorpay.orders.create(options);

    console.log("ORDER CREATED:", order.id);

    const { data, error } = await supabase
      .from("payments")
      .insert({
        donor_name,
        donor_email,
        donor_phone,
        amount,
        tier,
        message,
        razorpay_order_id: order.id,
        payment_status: "pending",
      })
      .select();

    console.log("SUPABASE RESPONSE:", data);

    if (error) {

      console.error("SUPABASE ERROR:", error);

      return res.status(500).json({
        success: false,
        message: "Database insert failed",
      });
    }

    res.json(order);

  } catch (error) {

    console.error("CREATE ORDER ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create order",
    });
  }
});


// =====================================
// VERIFY PAYMENT API
// =====================================

app.post("/verify-payment", async (req, res) => {

  console.log("VERIFY PAYMENT API CALLED");

  console.log(req.body);

  try {

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    // =========================
    // VERIFY SIGNATURE
    // =========================

    const body =
      razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac(
        "sha256",
        process.env.RAZORPAY_KEY_SECRET
      )
      .update(body.toString())
      .digest("hex");

    const isAuthentic =
      expectedSignature === razorpay_signature;

    if (!isAuthentic) {

      console.log("PAYMENT VERIFICATION FAILED");

      return res.status(400).json({
        success: false,
        message: "Invalid signature",
      });
    }

    console.log("PAYMENT VERIFIED");

    console.log("ORDER ID:", razorpay_order_id);

    console.log("PAYMENT ID:", razorpay_payment_id);


    // =========================
    // FIND PAYMENT RECORD
    // =========================

    const {
      data: existingPayment,
      error: findError,
    } = await supabase
      .from("payments")
      .select("*")
      .eq("razorpay_order_id", razorpay_order_id)
      .single();

    console.log(
      "MATCHING PAYMENT:",
      existingPayment
    );

    if (findError || !existingPayment) {

      console.error("FIND ERROR:", findError);

      return res.status(404).json({
        success: false,
        message: "Payment record not found",
      });
    }


    // =========================
    // UPDATE PAYMENT STATUS
    // =========================

    console.log(
      "UPDATING ORDER:",
      razorpay_order_id
    );

    const {
      data: updatedPayment,
      error: updateError,
    } = await supabase
      .from("payments")
      .update({
        payment_status: "success",
        razorpay_payment_id:
          razorpay_payment_id,
      })
      .eq(
        "razorpay_order_id",
        razorpay_order_id
      )
      .select();

    console.log(
      "UPDATED PAYMENT:",
      updatedPayment
    );

    if (updateError) {

      console.error(
        "UPDATE ERROR:",
        updateError
      );

      return res.status(500).json({
        success: false,
        message: "Failed to update payment",
      });
    }


    // =========================
    // GENERATE RECEIPT PDF
    // =========================

    const receiptPath = generateReceipt({
      donor_name:
        existingPayment.donor_name,

      donor_email:
        existingPayment.donor_email,

      amount:
        existingPayment.amount,

      razorpay_payment_id,
    });

    console.log(
      "RECEIPT GENERATED:",
      receiptPath
    );


    // =========================
    // SEND EMAIL
    // =========================

    try {

      await sendDonationEmail({
        donor_name:
          existingPayment.donor_name,

        donor_email:
          existingPayment.donor_email,

        amount:
          existingPayment.amount,

        razorpay_payment_id,
      });

      console.log(
        "EMAIL SENT SUCCESSFULLY"
      );

    } catch (emailError) {

      console.log(
        "EMAIL ERROR:",
        emailError
      );
    }


    // =========================
    // FINAL RESPONSE
    // =========================

    res.json({
      success: true,
      message:
        "Payment verified successfully",
    });

  } catch (error) {

    console.error(
      "VERIFY PAYMENT ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Verification failed",
    });
  }
});


// =====================================
// START SERVER
// =====================================

app.get("/", (req, res) => {
  res.send("Server Working");
});

app.listen(5000, () => {

  console.log(
    "Server running on port 5000"
  );

});