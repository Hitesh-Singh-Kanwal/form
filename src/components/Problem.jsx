import React from "react";
import { Clock, Hash, DollarSign, Rocket } from "lucide-react";

const Problem = () => {
  return (
    <section className="section section-dark" id="problem">
      <div className="container">
        <div className="section-header">
          <div className="section-label">The Problem</div>
          <h2 className="section-title">AI Optimization Shouldn’t Be This Hard.</h2>
          <p className="section-desc">
            Performance waits. Budgets burn. Innovation stalls.
          </p>
        </div>

        <div className="problem-grid">
          <div className="problem-card">
            <div className="problem-icon-wrapper">
              <Clock size={24} color="#f97316" />
            </div>
            <h3>Manual Workflows</h3>
            <p>
              Every new model, hardware change, or edge deployment restarts a 3–6 month optimization cycle. Slow, error-prone, and impossible to scale.
            </p>
          </div>

          <div className="problem-card">
            <div className="problem-icon-wrapper">
              <Hash size={24} color="#f97316" />
            </div>
            <h3>Billions of Configurations</h3>
            <p>
              10⁹+ parameter combinations across hardware, software, and models. No human team can navigate this complexity at the speed AI demands.
            </p>
          </div>

          <div className="problem-card">
            <div className="problem-icon-wrapper">
              <DollarSign size={24} color="#f97316" />
            </div>
            <h3>Wasted Infrastructure Spend</h3>
            <p>
              Industry average GPU utilization sits at just 35–55%. Millions in hardware investment underperforms because optimization is an afterthought.
            </p>
          </div>

          <div className="problem-card">
            <div className="problem-icon-wrapper">
              <Rocket size={24} color="#f97316" />
            </div>
            <h3>Delayed Deployments</h3>
            <p>
              Hardware transitions and new model rollouts stall for weeks while teams manually tune configurations—putting revenue and product timelines at risk.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;

