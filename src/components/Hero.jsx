import React from "react";
import { ArrowRight } from "lucide-react";

const Hero = ({ onRequestDemo }) => {
  return (
    <section className="hero" id="home">
      <div className="hero-bg"></div>
      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="pulse"></span>
          AI Infrastructure Optimization
        </div>
        <h1 className="gradient">AI Infrastructure</h1>
        <h1>Optimization. Made Easy.</h1>
        <p className="hero-sub">
          Your <strong>AI performance engineering agent</strong> that learns your infrastructure, follows your constraints, and accelerates deployment—so revenue never waits on optimization.
        </p>
        <div className="hero-actions">
          <button onClick={onRequestDemo} className="btn btn-primary btn-large">
            Request a Demo
            <ArrowRight size={16} />
          </button>
          {/* <a href="#solution" className="btn btn-ghost btn-large">See How It Works</a> */}
        </div>
      </div>
    </section>
  );
};

export default Hero;

