import React from "react";
import { Building2, Zap, Rocket, Clock, Hash, DollarSign, Moon, Sun } from "lucide-react";

const ProductCarousel = () => {
  return (
    <section className="section" id="product" aria-label="Product features">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Product</div>
          <h2 className="section-title">Your All-in-One AI Optimization Platform</h2>
          <p className="section-desc">
            Autonomous benchmarking, tuning, monitoring and cross-silicon portability—packaged as a single platform.
          </p>
        </div>

        <div
          className="carousel"
          style={{ display: "flex", gap: "1rem", overflowX: "auto", padding: "1.5rem 0" }}
          ref={(el) => (window.primaCarousel = el)}
          onMouseEnter={() => (window._primaPaused = true)}
          onMouseLeave={() => (window._primaPaused = false)}
        >
          {[
            ["Benchmarking & Profiling","Automated performance benchmarking across your entire AI stack. Profile models, hardware, and configurations without manual setup."],
            ["Config Tuning & Optimization","Autonomous navigation of billions of parameter combinations to find optimal configurations in days, not months."],
            ["Monitoring & Reporting","Real-time performance monitoring with instant alerts for regressions and utilization drops."],
            ["Performance Regression Detection","Continuous detection of regressions with automated root-cause analysis and remediations."],
            ["Hardware Portability Engine","Optimize across NVIDIA, AMD, Cerebras and emerging architectures—no vendor lock-in."],
            ["AI Communication Center","Centralized hub for optimization status, deployment updates, and stakeholder notifications."],
            ["Self-Improving Knowledge Graph","Proprietary intelligence that compounds with every optimization run across customers and hardware."],
            ["ROI & Savings Dashboard","Track GPU cost savings, deployment acceleration, and engineering time recovered in real time."]
          ].map((c, i) => {
            const icons = [Building2, Zap, Rocket, Clock, Hash, DollarSign, Moon, Sun];
            const IconComp = icons[i % icons.length];
            return (
              <div key={i} className="result-card" style={{ minWidth: 260, flex: "0 0 auto" }}>
                <div className="result-icon-wrapper">
                  {React.createElement(IconComp, { size: 28, color: "#f97316" })}
                </div>
                <h3 style={{ marginTop: 8 }}>{c[0]}</h3>
                <p style={{ marginTop: 8 }}>{c[1]}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;

