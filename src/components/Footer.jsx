import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = ({ openDonate }) => {
    return (
        <footer className="footer-section">
            <div className="container footer-container">
                <div className="footer-col">
                    <h3>Paryavaran Mitra</h3>
                    <p className="address">
                        502, Raj Avenue, <br />
                        Bhaikakanagar, Thaltej, <br />
                        Ahmedabad - 380059, Gujarat, India.
                    </p>
                </div>

                <div className="footer-col">
                    <h3>Contact Us</h3>
                    <p>Email: info@paryavaranmitra.org.in</p>
                    <p>Phone: +91 98765 43210</p>
                </div>

                <div className="footer-col">
                    <h3>Quick Links</h3>
                    <ul className="footer-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about-us">About Us</Link></li>
                        <li><Link to="/publications">Publications</Link></li>
                        <li><Link to="/contribute">Contribute</Link></li>
                        <li><button className="footer-link-btn" onClick={openDonate}>Donate</button></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Paryavaran Mitra. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
