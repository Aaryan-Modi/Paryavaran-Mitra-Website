import React, { useState } from 'react';
import './DonateModal.css';

const DonateModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        amount: '',
        name: '',
        email: '',
        pan: '',
        paymentMethod: 'card'
    });
    const [isSuccess, setIsSuccess] = useState(false);

    if (!isOpen) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePaymentMethodChange = (method) => {
        setFormData({ ...formData, paymentMethod: method });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setIsSuccess(true);
            setTimeout(() => {
                setIsSuccess(false);
                setFormData({ amount: '', name: '', email: '', pan: '', paymentMethod: 'card' });
                onClose();
            }, 3000);
        }, 1500);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="close-btn" onClick={onClose}>&times;</button>

                {isSuccess ? (
                    <div className="success-message">
                        <div className="check-icon">✓</div>
                        <h3>Thank You!</h3>
                        <p>Your generous donation of ₹{formData.amount} has been received via {formData.paymentMethod.toUpperCase()}.</p>
                    </div>
                ) : (
                    <>
                        <div className="modal-header">
                            <h2>Make a Difference</h2>
                            <p className="modal-subtitle">Fast, secure, and impactful ways to donate.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="donate-form">
                            <div className="form-group">
                                <label>Donation Amount (₹)</label>
                                <div className="amount-options">
                                    {[500, 1000, 2000, 5000].map(amt => (
                                        <button
                                            type="button"
                                            key={amt}
                                            className={`amt-btn ${formData.amount == amt ? 'active' : ''}`}
                                            onClick={() => setFormData({ ...formData, amount: amt })}
                                        >
                                            ₹{amt}
                                        </button>
                                    ))}
                                    <input
                                        type="number"
                                        name="amount"
                                        placeholder="Custom Amount"
                                        value={formData.amount}
                                        onChange={handleChange}
                                        className="custom-amount-input"
                                        required
                                        min="1"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Payment Method</label>
                                <div className="payment-methods">
                                    <button
                                        type="button"
                                        className={`method-btn ${formData.paymentMethod === 'card' ? 'active' : ''}`}
                                        onClick={() => handlePaymentMethodChange('card')}
                                    >
                                        💳 Card
                                    </button>
                                    <button
                                        type="button"
                                        className={`method-btn ${formData.paymentMethod === 'upi' ? 'active' : ''}`}
                                        onClick={() => handlePaymentMethodChange('upi')}
                                    >
                                        📱 UPI
                                    </button>
                                    <button
                                        type="button"
                                        className={`method-btn ${formData.paymentMethod === 'netbanking' ? 'active' : ''}`}
                                        onClick={() => handlePaymentMethodChange('netbanking')}
                                    >
                                        🏦 Net Banking
                                    </button>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group half-width">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div className="form-group half-width">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>PAN Number (Optional - for tax exemption)</label>
                                <input
                                    type="text"
                                    name="pan"
                                    value={formData.pan}
                                    onChange={handleChange}
                                    placeholder="ABCDE1234F"
                                    maxLength="10"
                                />
                            </div>

                            <button type="submit" className="submit-donation-btn">
                                Donate ₹{formData.amount || '0'}
                            </button>

                            <div className="secure-badge">
                                🔒 256-bit SSL Secured Payment
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default DonateModal;
