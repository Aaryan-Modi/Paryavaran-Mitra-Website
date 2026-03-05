import { useState } from "react";
import "./DonateModal.css";

export default function DonateModal({ isOpen, onClose }) {
    const [amount, setAmount] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("");

    if (!isOpen) return null;

    const presetAmounts = [500, 1000, 2500, 5000];

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>
                    &times;
                </button>
                <h2 className="modal-title">Make a Contribution</h2>
                <p className="modal-subtitle">
                    Support our environmental education initiatives today.
                </p>

                <div className="modal-section">
                    <h3>Select Amount (INR)</h3>
                    <div className="amount-grid">
                        {presetAmounts.map((amt) => (
                            <button
                                key={amt}
                                className={`amount-btn ${amount === amt.toString() ? "selected" : ""}`}
                                onClick={() => setAmount(amt.toString())}
                            >
                                ₹{amt}
                            </button>
                        ))}
                    </div>
                    <div className="custom-amount">
                        <span className="currency-symbol">₹</span>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="Custom Amount"
                            min="1"
                        />
                    </div>
                </div>

                <div className="modal-section">
                    <h3>Payment Method</h3>
                    <div className="payment-options">
                        <button
                            className={`payment-btn ${paymentMethod === "upi" ? "selected" : ""}`}
                            onClick={() => setPaymentMethod("upi")}
                        >
                            UPI / QR
                        </button>
                        <button
                            className={`payment-btn ${paymentMethod === "card" ? "selected" : ""}`}
                            onClick={() => setPaymentMethod("card")}
                        >
                            Credit / Debit Card
                        </button>
                        <button
                            className={`payment-btn ${paymentMethod === "netbanking" ? "selected" : ""}`}
                            onClick={() => setPaymentMethod("netbanking")}
                        >
                            Net Banking
                        </button>
                    </div>
                </div>

                <button
                    className="modal-submit-btn"
                    disabled={!amount || !paymentMethod}
                >
                    Donate ₹{amount || "0"}
                </button>
            </div>
        </div>
    );
}
