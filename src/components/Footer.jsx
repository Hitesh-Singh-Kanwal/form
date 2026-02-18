import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <section className="section" style={{ padding: "2rem" }}>
        <div className="container" style={{ display: "flex", gap: "1rem", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <strong>Stay informed.</strong>
            <div style={{ color: "var(--text-secondary)" }}>Subscribe to our newsletter for product updates and case studies.</div>
          </div>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <input type="email" className="form-input" placeholder="Your email" />
            <button className="btn btn-primary">Subscribe to our Newsletter</button>
          </div>
        </div>
      </section>
      <footer>
        <div className="footer-content">
          <div className="footer-links">
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <a href="mailto:hello@primalabs.ai">hello@primalabs.ai</a>
          </div>
          <div className="footer-copy">© 2026 PrimaLabs.AI</div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

