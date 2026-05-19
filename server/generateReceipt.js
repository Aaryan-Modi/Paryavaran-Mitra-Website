import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

export const generateReceipt = ({
  donor_name,
  donor_email,
  amount,
  razorpay_payment_id,
}) => {

  const doc = new PDFDocument();

  const receiptName =
    `receipt_${Date.now()}.pdf`;

  const receiptPath = path.join(
    "receipts",
    receiptName
  );

  doc.pipe(fs.createWriteStream(receiptPath));

  // Title
  doc
    .fontSize(24)
    .text("Paryavaran Mitra", {
      align: "center",
    });

  doc.moveDown();

  doc
    .fontSize(18)
    .text("Donation Receipt", {
      align: "center",
    });

  doc.moveDown(2);

  // Donor Details
  doc.fontSize(14);

  doc.text(`Donor Name: ${donor_name}`);

  doc.text(`Donor Email: ${donor_email}`);

  doc.text(`Donation Amount: ₹${amount}`);

  doc.text(
    `Payment ID: ${razorpay_payment_id}`
  );

  doc.text(
    `Date: ${new Date().toLocaleString()}`
  );

  doc.moveDown(2);

  doc.text(
    "Thank you for supporting environmental justice and sustainability initiatives.",
    {
      align: "left",
    }
  );

  doc.moveDown();

  doc.text(
    "— Team Paryavaran Mitra"
  );

  doc.end();

  return receiptPath;
};