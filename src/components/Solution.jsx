import React from "react";
import { ArrowRight } from "lucide-react";

const Solution = ({ onRequestDemo }) => {
  return (
    <section className="section" id="solution">
      <div className="container">
        <div className="solution-layout">
          <div className="solution-content">
            <div className="section-label">The Solution</div>
            <h2>The AI Agent That Optimizes The Work.</h2>
            <p>
              PrimaLabs delivers autonomous optimization of AI infrastructure across any hardware, ensuring your organization achieves peak GPU efficiency and maximum deployment velocity.
            </p>

            <div className="feature-list">
              <div className="feature-item">
                <div className="feature-check">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                </div>
                <p>
                  <strong>Self-Aware:</strong> Deeply understands your hardware, software, and workload patterns.
                </p>
              </div>
              <div className="feature-item">
                <div className="feature-check">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                </div>
                <p>
                  <strong>Self-Optimizing:</strong> Automatically navigates billions of configurations to find optimal settings.
                </p>
              </div>
              <div className="feature-item">
                <div className="feature-check">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5"></path>
                  </svg>
                </div>
                <p>
                  <strong>Self-Improving:</strong> Gets smarter with every run and transfers knowledge across deployments.
                </p>
              </div>
            </div>

            <div style={{ marginTop: "1.5rem" }}>
              <button onClick={onRequestDemo} className="btn btn-primary">Request a Demo</button>
            </div>
          </div>

          <div className="solution-visual">
            <div className="loop-diagram">
              <div className="loop-step active">
                <div className="loop-num">1</div>
                <div className="loop-text">
                  <strong>Self-Aware</strong>
                  <span>Profiles hardware, software & workloads</span>
                </div>
              </div>
              <div className="loop-arrow">↓</div>
              <div className="loop-step active">
                <div className="loop-num">2</div>
                <div className="loop-text">
                  <strong>Self-Optimizing</strong>
                  <span>Searches billions of configurations automatically</span>
                </div>
              </div>
              <div className="loop-arrow">↓</div>
              <div className="loop-step active">
                <div className="loop-num">3</div>
                <div className="loop-text">
                  <strong>Self-Improving</strong>
                  <span>Learns from every run, transfers knowledge</span>
                </div>
              </div>
            </div>
            <div className="loop-badge">
              <span>♾️ Continuous Autonomous Loop</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;

