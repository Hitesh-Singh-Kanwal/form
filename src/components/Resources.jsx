import React from "react";

const Resources = () => {
  return (
    <section className="section section-dark" id="resources">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Resources</div>
          <h2 className="section-title">Resources</h2>
          <p className="section-desc">
            Documentation, case studies, whitepapers, and guides to help you get the most from PrimaLabs.
          </p>
        </div>

        <div className="problem-grid">
          <div className="problem-card">
            <h3>Documentation</h3>
            <p>API docs, integration guides, and setup instructions for deploying PrimaLabs across your stack.</p>
            <a href="/docs" className="btn btn-ghost">View Documentation</a>
          </div>
          <div className="problem-card">
            <h3>Case Studies</h3>
            <p>Real-world examples showing GPU efficiency gains, cost savings, and deployment acceleration.</p>
            <a href="/case-studies" className="btn btn-ghost">See Case Studies</a>
          </div>
          <div className="problem-card">
            <h3>Whitepapers</h3>
            <p>Deep dives on performance engineering, hardware portability, and autonomous optimization research.</p>
            <a href="/whitepapers" className="btn btn-ghost">Read Whitepapers</a>
          </div>
          <div className="problem-card">
            <h3>Blog & Guides</h3>
            <p>Product updates, best practices, and engineering guides for running large-scale AI infrastructure.</p>
            <a href="/blog" className="btn btn-ghost">Explore Articles</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resources;

