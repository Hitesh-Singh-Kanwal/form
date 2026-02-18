import React from "react";

const Features = () => {
  return (
    <section className="section" id="features">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Features</div>
          <h2 className="section-title">Your All-in-One AI Optimization Platform</h2>
          <p className="section-desc">Real-time intelligence, adaptive optimization, continuous verification, and connected ROI—on one platform.</p>
        </div>

        <div className="problem-grid">
          <div className="problem-card">
            <h3>Real-Time Performance Intelligence</h3>
            <p>Monitor GPU utilization, throughput, latency and cost efficiency across every deployment in a single view.</p>
          </div>
          <div className="problem-card">
            <h3>Adaptive Optimization Engine</h3>
            <p>Optimization processes adapt by hardware vendor, model architecture, deployment target, and historical outcomes.</p>
          </div>
          <div className="problem-card">
            <h3>Continuous Verification</h3>
            <p>Benchmarks, regression checks, and artifacts are tracked automatically and stored for audit.</p>
          </div>
          <div className="problem-card">
            <h3>Connected ROI Dashboard</h3>
            <p>Track GPU cost savings, deployment acceleration, and engineering hours recovered tied directly to your pipeline.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;

