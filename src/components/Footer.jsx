import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import logo from '../assets/logo.png'; // Assuming you have a logo file here

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="footer-container">
                    
                    {/* Column 1: Brand & About */}
                    <div className="footer-col brand-col">
                        <Link to="/" className="footer-logo">
                            <img src={logo} alt="Paryavaran Mitra Logo" />
                            <h2>Paryavaran Mitra</h2>
                        </Link>
                        <p className="footer-mission">
                            Dedicated to environmental conservation, waste management, and sustainable development for a greener tomorrow.
                        </p>
                        <div className="ngo-registration">
                            <span className="registration-badge">80G & 12A Certified</span>
                            <p>All donations are tax-exempted under section 80G of the Income Tax Act.</p>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="footer-col links-col">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><Link to="/about-us">About Us</Link></li>
                            <li><Link to="/about-us#mission">Our Mission</Link></li>
                            <li><Link to="/publications">Publications & Reports</Link></li>
                            <li><Link to="/contribute">Get Involved</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Contact Info */}
                    <div className="contact-col">
                        <h3>Contact Us</h3>
                        <ul className="contact-info">
                            <li>
                                <strong>Address:</strong><br />
                                502, Raj Avenue, Bhaikakanagar, Thaltej,<br />
                                Ahmedabad, Gujarat 380059
                            </li>
                            <li>
                                <strong>Email:</strong><br />
                                <a href="mailto:info@paryavaranmitra.org">info@paryavaranmitra.org</a>
                            </li>
                            <li>
                                <strong>Phone:</strong><br />
                                <a href="tel:+919825000000">+91 98250 00000</a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter */}
                    <div className="footer-col newsletter-col">
                        <h3>Stay Updated</h3>
                        <p>Subscribe to our newsletter for the latest environmental updates and reports.</p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="Enter your email" required />
                            <button type="submit">Subscribe</button>
                        </form>
                        <div className="social-links">
                            {/* Replace # with your actual social media links */}
                            <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i> Facebook</a>
                            <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i> Twitter</a>
                            <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i> LinkedIn</a>
                        </div>
                    </div>

                </div>
            </div>

            {/* Bottom Bar: Copyright & Legal */}
            <div className="footer-bottom">
                <div className="footer-container bottom-container">
                    <p>&copy; {new Date().getFullYear()} Paryavaran Mitra. All Rights Reserved.</p>
                    <div className="legal-links">
                        <Link to="/privacy-policy">Privacy Policy</Link>
                        <span className="divider">|</span>
                        <Link to="/terms">Terms & Conditions</Link>
                        <span className="divider">|</span>
                        <Link to="/refund-policy">Cancellation & Refund</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;