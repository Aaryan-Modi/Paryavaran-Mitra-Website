import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer__inner">
        {/* Top: Wordmark + human line */}
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__brand-name">Paryavaran Mitra</span>
            <span className="footer__brand-tagline">
              Environmental Education Trust
            </span>
          </div>
          <p className="footer__human-line">
            "We're always open to classrooms, collaborations, and
            conversations."
          </p>
        </div>

        <div className="footer__divider" />

        {/* Main grid */}
        <div className="footer__grid">
          {/* Registration */}
          <div className="footer__col">
            <h4 className="footer__col-label">Registration</h4>
            <p>Registered under the Societies Registration Act, 1860</p>
            <p>Registration No.: MH/892/1997/Pune</p>
            <p>80G Certificate: AACTP2344LF20214</p>
            <p>FCRA: 083780245</p>
          </div>

          {/* Address */}
          <div className="footer__col">
            <h4 className="footer__col-label">Address</h4>
            <address className="footer__address">
              Paryavaran Mitra
              <br />
              502, Raj Avenue, Bhaikakanagar,
              <br />
              Thaltej, Ahmedabad – 380059
              <br />
              Gujarat, India
            </address>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-label">Contact</h4>
            <p>
              <a
                href="mailto:connect@paryavaranmitra.org"
                className="footer__link"
              >
                connect@paryavaranmitra.org
              </a>
            </p>
            <p>
              <a href="tel:+917926851321" className="footer__link">
                +91 79 2685 1321
              </a>
            </p>
            <p className="footer__office-hours">
              Office hours: Mon–Fri, 9 am – 5 pm
            </p>
          </div>

          {/* Newsletter */}
          <div className="footer__col footer__col--newsletter">
            <h4 className="footer__col-label">Newsletter</h4>
            <p>Subscribe to get updates on our environmental initiatives.</p>
            <form className="footer__newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email address" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="footer__map-container">
          <div className="footer__map-wrap">
            <iframe
              className="footer__map"
              title="Paryavaran Mitra location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.4947934444!2d72.5152862!3d23.0422956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84cc7a32fd57%3A0xeab5d50ba9965d1d!2sParyavaran%20Mitra!5e0!3m2!1sen!2sin!4v1706168000000!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Overlay to catch clicks and open map link */}
            <a
              href="https://maps.app.goo.gl/xxx"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__map-overlay"
              title="Open in Google Maps"
              aria-label="Open location in Google Maps"
            >
              <span className="visually-hidden">Open in Google Maps</span>
            </a>
          </div>
        </div>

        <div className="footer__divider" />

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © 1997–2024 Paryavaran Mitra Environmental Education Trust. All
            rights reserved.
          </p>
          <p className="footer__legal">
            Not-for-profit · Registered in India · FCRA Compliant
          </p>
        </div>
      </div>
    </footer>
  );
}
