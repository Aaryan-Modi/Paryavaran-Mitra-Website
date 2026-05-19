import { Resend } from "resend";

export const sendDonationEmail = async ({
  donor_name,
  donor_email,
  amount,
  razorpay_payment_id,
}) => {

  try {

    const resend = new Resend(
      process.env.RESEND_API_KEY
    );

    const response = await resend.emails.send({
      from: "Paryavaran Mitra <donations@paryavaranmitra.org.in>",
      to: "paryavaranmitraweb@gmail.com",
      subject: "Thank You for Your Donation 🌱",

      html: `
        <div style="font-family: DM Sans, sans-serif; padding: 20px;">
          
          <h2>
            Thank You, ${donor_name} 🌿
          </h2>

          <p>
            Your contribution to Paryavaran Mitra
            helps support environmental justice,
            climate awareness, and community action.
          </p>

          <hr />

          <h3>Donation Details</h3>

          <p>
            <strong>Amount:</strong>
            ₹${amount}
          </p>

          <p>
            <strong>Payment ID:</strong>
            ${razorpay_payment_id}
          </p>

          <p>
            <strong>Status:</strong>
            Successful
          </p>

          <hr />

          <p>
            We sincerely appreciate your support.
          </p>

          <p>
            — Team Paryavaran Mitra
          </p>

        </div>
      `,
    });

    console.log("EMAIL SENT:", response);

  } catch (error) {

    console.error("EMAIL ERROR:", error);

  }
};
