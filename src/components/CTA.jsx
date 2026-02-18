import React from "react";
import { ArrowRight } from "lucide-react";

const CTA = ({ onRequestDemo }) => {
  return (
    <section className="cta" id="contact">
      <div className="cta-bg"></div>
      <div className="cta-content">
        <h2>AI Performance Engineering Starts Here.</h2>
        <p>Be among the first to deploy AI infrastructure optimization that actually works.</p>
        <div className="cta-actions flex justify-center gap-4">
          <button onClick={onRequestDemo} className="btn btn-primary btn-large">
            Request a Demo
            <ArrowRight size={16} />
          </button>
          <div className="flex items-center gap-2">
            <input type="email" placeholder="Enter your email" className="form-input min-w-[260px]" />
            <button className="btn btn-ghost py-2 px-4">Subscribe</button>
          </div>
        </div>
        <div className="mt-4 text-[var(--text-secondary)]">
          Contact: <a href="mailto:hello@primalabs.ai">hello@primalabs.ai</a>
        </div>
      </div>
    </section>
  );
};

export default CTA;

