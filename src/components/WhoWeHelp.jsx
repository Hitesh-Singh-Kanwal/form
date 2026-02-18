import React from "react";

const WhoWeHelp = () => {
  return (
    <section className="section section-dark" id="who-we-help">
      <div className="container" style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
        <div style={{ flex: 1 }}>
          <h2 className="section-title">Who We Help</h2>
          <p className="section-desc">Enterprise customers with 100+ GPUs including chip vendors, cloud providers, Fortune 500 enterprises, and AI-native companies running GPU infrastructure at scale.</p>
        </div>
        <div style={{ flex: 1 }}>
          <div className="result-card">
            <h3>Enterprise GPU Fleets</h3>
            <p>Whether you’re proving chip performance, maximizing cluster utilization, or accelerating production deployments—PrimaLabs turns infrastructure spend into measurable ROI.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeHelp;

