import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <>
      <section className="section py-8">
        <div className="container mx-auto flex items-center justify-between gap-4">
          <div>
            <strong>Stay informed.</strong>
            <div className="text-secondary">Subscribe to our newsletter for product updates and case studies.</div>
          </div>
          <div className="flex gap-2 items-center">
            <input type="email" className="form-input" placeholder="Your email" />
            <button className="btn btn-primary">Subscribe to our Newsletter</button>
          </div>
        </div>
      </section>
      <footer>
        <div className="footer-content">
          <div className="footer-links">
            <Link href="/terms">Terms & Conditions</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <a href="mailto:hello@primalabs.ai">hello@primalabs.ai</a>
          </div>
          <div className="footer-copy">© 2026 PrimaLabs.AI</div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

