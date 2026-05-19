import { createClient } from "@supabase/supabase-js";
import express from "express";
import Razorpay from "razorpay";
import cors from "cors";
import dotenv from "dotenv";
import crypto from "crypto";

dotenv.config({ path: "./server/.env" });
import { generateReceipt } from "./generateReceipt.js";
import { sendDonationEmail } from "./sendEmail.js";
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const app = express();

app.use(cors());
app.use(express.json());

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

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

    console.log("INSERTING INTO SUPABASE");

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
    }

    res.json(order);

  } catch (error) {

    console.error("SERVER ERROR:", error);

    res.status(500).json({
      error: "Failed to create order",
    });

  }
});

app.post("/verify-payment", async (req, res) => {
  console.log("VERIFY PAYMENT API CALLED");
console.log(req.body);
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    const body =
      razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    const isAuthentic =
      expectedSignature === razorpay_signature;

    if (isAuthentic) {

  console.log("PAYMENT VERIFIED");

  console.log("ORDER ID:", razorpay_order_id);

  console.log("PAYMENT ID:", razorpay_payment_id);

  const { data: existingPayment, error: findError } =
  await supabase
    .from("payments")
    .select("*")
    .eq("razorpay_order_id", razorpay_order_id);

console.log("MATCHING PAYMENT:", existingPayment);

if (findError) {
  console.error("FIND ERROR:", findError);
}

const { data, error } = await supabase
  .from("payments")
  .update({
    payment_status: "success",
    razorpay_payment_id,
  })
  .eq("razorpay_order_id", razorpay_order_id)
  .select();

console.log("UPDATE RESPONSE:", data);

const receiptPath = generateReceipt({
  donor_name: existingPayment[0].donor_name,
  donor_email: existingPayment[0].donor_email,
  amount: existingPayment[0].amount,
  razorpay_payment_id,
});

console.log("RECEIPT GENERATED:", receiptPath);
if (error) {
  console.error("UPDATE ERROR:", error);
}
await sendDonationEmail({
  donor_name: existingPayment[0].donor_name,
  donor_email: existingPayment[0].donor_email,
  amount: existingPayment[0].amount,
  razorpay_payment_id,
});

  res.json({
    success: true,
    message: "Payment verified successfully",
  });

} else {

  console.log("PAYMENT VERIFICATION FAILED");

  res.status(400).json({
    success: false,
    message: "Invalid signature",
  });
}
} catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Verification failed",
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});