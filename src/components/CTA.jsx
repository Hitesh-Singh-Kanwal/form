import React from "react";
import { ArrowRight } from "lucide-react";

const CTA = ({ onRequestDemo }) => {
  return (
    <section className="cta" id="contact">
      <div className="cta-bg"></div>
      <div className="cta-content">
        <h2>AI Performance Engineering Starts Here.</h2>
        <p>Be among the first to deploy AI infrastructure optimization that actually works.</p>
        <div className="cta-actions" style={{ justifyContent: "center", gap: "1rem" }}>
          <button onClick={onRequestDemo} className="btn btn-primary btn-large">
            Request a Demo
            <ArrowRight size={16} />
          </button>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <input type="email" placeholder="Enter your email" className="form-input" style={{ minWidth: 260 }} />
            <button className="btn btn-ghost" style={{ padding: "0.7rem 1rem" }}>Subscribe</button>
          </div>
        </div>
        <div style={{ marginTop: "1rem", color: "var(--text-secondary)" }}>
          Contact: <a href="mailto:hello@primalabs.ai">hello@primalabs.ai</a>
        </div>
      </div>
    </section>
  );
};

export default CTA;

