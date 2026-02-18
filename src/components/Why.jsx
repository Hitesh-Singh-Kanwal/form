import React from "react";

const Why = () => {
  return (
    <section className="section" id="why">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Why PrimaLabs</div>
          <h2 className="section-title">Legacy tools monitor performance. PrimaLabs optimizes it.</h2>
          <p className="section-desc">
            Bring PrimaLabs AI Performance Engineering to your existing team and 10× their productivity and output.
          </p>
        </div>

        <div className="results-grid" style={{ marginBottom: "2rem" }}>
          <div className="result-card">
            <div className="result-value">65K+</div>
            <h3>Scale</h3>
            <p>Proven at 65K+ GPUs.</p>
          </div>
          <div className="result-card">
            <div className="result-value">10–100x</div>
            <h3>Speed</h3>
            <p>10–100× faster tuning and deployment.</p>
          </div>
          <div className="result-card">
            <div className="result-value">Self-Learning</div>
            <h3>Intelligence</h3>
            <p>Self-improving with every run—compounding optimizations across deployments.</p>
          </div>
        </div>

        <div className="quote-block">
          <p>
            Bring PrimaLabs into your stack—not to replace your engineers, but to magnify their impact. Don’t rip and replace—own your optimization process.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Why;

