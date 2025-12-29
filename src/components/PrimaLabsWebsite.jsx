import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  DollarSign,
  TrendingUp,
  Lock,
  RefreshCw,
  BarChart3,
  Zap,
  Scale,
  ArrowDown,
  Building2,
  Users,
  ArrowRight,
  Mail,
  Award,
  Waves,
  Cpu,
  X,
} from "lucide-react";

const PrimaLabsWebsite = () => {
  const observerRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
  });

  useEffect(() => {
    // Smooth scrolling for anchor links
    const handleClick = (e) => {
      const href = e.target.closest("a")?.getAttribute("href");
      if (href?.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    };

    document.addEventListener("click", handleClick);

    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
    };

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll(".animate-on-scroll");
    elements.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(30px)";
      el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
      observerRef.current.observe(el);
    });

    return () => {
      document.removeEventListener("click", handleClick);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <div style={styles.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: #0a0a0a;
          color: #ffffff;
          line-height: 1.6;
          overflow-x: hidden;
        }
        
        html {
          scroll-behavior: smooth;
        }

        @media (max-width: 768px) {
          .nav-links {
            display: none !important;
          }
          
          /* Navigation */
          nav > div {
            padding: 0 1rem !important;
          }
          
          .logo-image {
            width: 100px !important;
            height: 45px !important;
          }
          
          .btn-primary-nav {
            padding: 0.6rem 1rem !important;
            font-size: 0.85rem !important;
          }
          
          /* Hero Section */
          .hero-section {
            padding: 6rem 1rem 3rem !important;
            min-height: auto !important;
          }
          
          .hero-title {
            font-size: 2rem !important;
            margin-bottom: 1rem !important;
          }
          
          .hero-description {
            font-size: 1rem !important;
            margin: 0 auto 2rem !important;
            padding: 0 0.5rem !important;
          }
          
          .hero-buttons {
            flex-direction: column !important;
            width: 100% !important;
            padding: 0 1rem !important;
            margin-bottom: 3rem !important;
          }
          
          .hero-buttons button {
            width: 100% !important;
          }
          
          .hero-stats {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
            margin-top: 3rem !important;
            padding-top: 2rem !important;
          }
          
          /* Sections */
          .section-container {
            padding: 0 1rem !important;
          }
          
          .section-title {
            font-size: 1.75rem !important;
          }
          
          .section-description {
            font-size: 0.95rem !important;
            padding: 0 0.5rem !important;
          }
          
          .problem-section,
          .solution-section,
          .why-now-section,
          .cta-section {
            padding: 4rem 0 !important;
          }
          
          .problem-highlight {
            padding: 2rem 1.5rem !important;
            margin-bottom: 2rem !important;
          }
          
          .problem-value {
            font-size: 3rem !important;
          }
          
          .problem-grid,
          .solution-features {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          
          .solution-flow {
            padding: 2rem 1rem !important;
            margin-bottom: 2rem !important;
          }
          
          .flow-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          
          .flow-connector {
            transform: rotate(90deg) !important;
          }
          
          .timeline-header {
            flex-direction: column !important;
            gap: 1rem !important;
          }
          
          .timeline-icon-wrapper {
            gap: 1rem !important;
            width: 100% !important;
          }
          
          .timeline-number {
            font-size: 2rem !important;
          }
          
          .timeline-title {
            font-size: 1.1rem !important;
          }
          
          .cta-box {
            padding: 2.5rem 1.5rem !important;
            border-radius: 16px !important;
          }
          
          .cta-title {
            font-size: 1.75rem !important;
          }
          
          .cta-description {
            font-size: 0.95rem !important;
            margin: 0 auto 2rem !important;
          }
          
          .footer-container {
            flex-direction: column !important;
            padding: 0 1rem !important;
            text-align: center !important;
            gap: 1.5rem !important;
          }
          
          .footer-links {
            flex-direction: column !important;
            gap: 1rem !important;
          }
          
          .modal-content {
            padding: 2rem 1.5rem !important;
            margin: 1rem !important;
          }
          
          .modal-title {
            font-size: 1.5rem !important;
          }
        }

        .modal-close-btn:hover {
          background: rgba(255, 255, 255, 0.1) !important;
          color: #ffffff !important;
        }

        .form-input:focus {
          border-color: #ff6b35 !important;
          background: #1f1f1f !important;
        }

        .form-submit-btn:hover {
          background: #ff8555 !important;
          transform: translateY(-1px);
        }

        .form-submit-btn:active {
          transform: translateY(0);
        }
      `}</style>

      {/* Navigation */}
      <nav style={styles.nav}>
        <div style={styles.navContainer}>
          <div style={styles.logoSection}>
            <img src="/logo.png" alt="PrimaLabs" className="logo-image" style={styles.logoImage} />
            {/* <span style={styles.logoText}>PrimaLabs</span> */}
          </div>
          <button onClick={() => setIsModalOpen(true)} className="btn-primary-nav" style={styles.btnPrimary}>Get Started</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" style={styles.hero}>
        <div style={styles.heroBg}></div>
        <div style={styles.heroDots}></div>
        <div style={styles.heroGlowLeft}></div>
        <div style={styles.heroGlowRight}></div>

        <div style={styles.heroContent}>
          <div style={styles.heroBadge}>
            <Cpu size={20} color="#ff6b35" />{" "}
            <span> Hardware-in-the-Loop AI Optimization</span>
          </div>

          <h1 className="hero-title" style={styles.heroTitle}>
            Intelligent Platform for
            <br />
            <span style={styles.gradientText}>AI Optimization</span>
          </h1>

          <p className="hero-description" style={styles.heroDescription}>
            Our hardware-in-the-loop platform navigates billions of
            configurations to find the most efficient setup for your AI workload
            and infrastructure.
          </p>

          <div className="hero-buttons" style={styles.heroButtons}>
            <button style={styles.btnPrimary} onClick={() => setIsModalOpen(true)}>
              Request Demo
              <ArrowRight size={16} />
            </button>
            {/* <button style={styles.btnSecondary}>Learn More</button> */}
          </div>

          <div className="hero-stats" style={styles.heroStats}>
            <StatItem icon="↗" value="87%" label="CPU Efficiency Achieved" />
            <StatItem icon="↗" value="10-100x" label="Faster Optimization" />
            <StatItem
              icon="↗"
              value="$6.5M+"
              label="Annual Savings per Deployment"
            />
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="problem-section" style={styles.problemSection}>
        <div className="section-container" style={styles.sectionContainer}>
          <div style={styles.sectionHeader}>
            <div style={styles.sectionLabel}>THE PROBLEM</div>
            <h2 className="section-title" style={styles.sectionTitle}>The AI Efficiency Crisis</h2>
            <p className="section-description" style={styles.sectionDescription}>
              Current estimates put losses from inefficiency at $80B-140B
              annually, or 40-60% of all infrastructure
            </p>
          </div>

          <div className="problem-highlight" style={styles.problemHighlight}>
            <div style={styles.problemIconLarge}>
              <AlertTriangle size={48} color="#ff6b35" strokeWidth={2} />
            </div>
            <div className="problem-value" style={styles.problemValue}>$223B</div>
            <p style={styles.problemText}>
              AI market loses{" "}
              <span style={styles.highlight}>40-60% efficiency</span> due to
              configuration complexity
            </p>
          </div>

          <div className="problem-grid" style={styles.problemGrid}>
            <ProblemCard
              icon={<Waves size={24} color="#ff6b35" />}
              title="Billions of Configurations"
              description="Hardware and software combinations create an impossible search space for traditional optimization."
            />
            <ProblemCard
              icon={<DollarSign size={24} color="#ff6b35" />}
              title="Wasted Compute"
              description="Standard tools waste 30-50% compute exploring poor configurations before finding solutions."
            />
            <ProblemCard
              icon={<AlertTriangle size={24} color="#ff6b35" />}
              title="Vendor Lock-in"
              description="Existing tools optimize for single vendors, leaving enterprises trapped with suboptimal choices."
            />
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="solution-section" style={styles.solutionSection}>
        <div className="section-container" style={styles.sectionContainer}>
          <div style={styles.sectionHeader}>
            <div style={styles.sectionLabel}>THE SOLUTION</div>
            <h2 className="section-title" style={styles.sectionTitle}>
              Hardware-in-the-Loop Intelligence
            </h2>
            <p className="section-description" style={styles.sectionDescription}>
              Our platform closes the loop between prediction and actual
              performance, automatically converging on the most efficient
              configurations.
            </p>
          </div>

          <div className="solution-flow" style={styles.solutionFlow}>
            <div className="flow-grid" style={styles.flowGrid}>
              <FlowItem
                icon={<RefreshCw size={28} color="#ff6b35" />}
                title="Hardware & Software"
                subtitle="Input configurations"
              />
              <div className="flow-connector" style={styles.flowConnector}>
                <ArrowRight size={24} color="#ff6b35" />
              </div>
              <FlowItem
                icon={<BarChart3 size={28} color="#ff6b35" />}
                title="Learning Model"
                subtitle="Intelligent navigation"
              />
              <div className="flow-connector" style={styles.flowConnector}>
                <ArrowRight size={24} color="#ff6b35" />
              </div>
              <FlowItem
                icon={<Zap size={28} color="#ff6b35" />}
                title="AI Evaluation"
                subtitle="Real-world testing"
              />
              <div className="flow-connector" style={styles.flowConnector}>
                <ArrowRight size={24} color="#ff6b35" />
              </div>
              <FlowItem
                icon={<Scale size={28} color="#ff6b35" />}
                title="Optimal Config"
                subtitle="Performance metrics"
                // highlight
              />
            </div>
          </div>

          <div className="solution-features" style={styles.solutionFeatures}>
            <FeatureCard
              icon={<RefreshCw size={24} color="#ff6b35" />}
              title="Discrete-Native Math"
              description="Handles categorical choices natively, eliminating 30-50% compute waste inherent in standard tools."
            />
            <FeatureCard
              icon={<Zap size={24} color="#ff6b35" />}
              title="Fail-Fast Efficiency"
              description="Cuts optimization costs 10-100x by predicting and terminating poor configurations early."
            />
            <FeatureCard
              icon={<BarChart3 size={24} color="#ff6b35" />}
              title="Multi-Objective Pareto"
              description="Solves conflicting goals simultaneously—cost vs. latency—delivering optimal business decisions."
            />
            <FeatureCard
              icon={<ArrowDown size={24} color="#ff6b35" />}
              title="Real Hardware Feedback"
              description="Optimizes against actual silicon, not simulators, for maximum real-world performance."
            />
            <FeatureCard
              icon={<Building2 size={24} color="#ff6b35" />}
              title="Exascale-Proven"
              description="Validated on DOE supercomputers with 50,000+ GPUs, scaling to any AI infrastructure size."
            />
          </div>
        </div>
      </section>

      {/* Why Now Section */}
      <section id="why-now" className="why-now-section" style={styles.whyNowSection}>
        <div className="section-container" style={styles.sectionContainer}>
          <div style={styles.sectionHeader}>
            <div style={styles.sectionLabel}>WHY NOW</div>
            <h2 className="section-title" style={styles.sectionTitle}>The Perfect Storm</h2>
            <p className="section-description" style={styles.sectionDescription}>
              Three forces are converging to create an unprecedented
              opportunity.
            </p>
          </div>

          <TimelineItem
            number="01"
            icon={<TrendingUp size={28} color="#ff6b35" />}
            title="The Cost Crisis is Existential"
            description="Agentic AI is driving 3-5x inference demand. At $223B infrastructure spend with 40-60% efficiency loss, this hits margins hard. CFOs are mandating action."
          />
          <TimelineItem
            number="02"
            icon={<RefreshCw size={28} color="#ff6b35" />}
            title="The Technology is Ready"
            description="Three years ago, this was impossible. DOE supercomputers and 50,000+ GPUs let us compress a decade of research into production-ready technology."
          />
          <TimelineItem
            number="03"
            icon={<Users size={28} color="#ff6b35" />}
            title="The Team is Ready"
            description="10+ years and $50M+ DOE investment built a moat competitors can't replicate. NVIDIA, AMD, HPE, and Cerebras validation from years of technical trust."
          />

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <div style={styles.awardBadge}>
              <Award size={20} color="#ff6b35" />
              <span>2024 R&D 100 Finalist • 2025 R&D 100 Winner</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" style={styles.ctaSection}>
        <div className="section-container" style={styles.sectionContainer}>
          <div className="cta-box" style={styles.ctaBox}>
            <div style={styles.ctaGlow}></div>
            <div style={styles.ctaContent}>
              <h2 className="cta-title" style={styles.ctaTitle}>
                Ready to Optimize Your{" "}
                <span style={styles.gradientText}>
                  AI
                  <br />
                  Infrastructure?
                </span>
              </h2>
              <p className="cta-description" style={styles.ctaDescription}>
                Join leading enterprises in achieving up to 87% GPU efficiency
                and millions in annual savings.
              </p>
              <div style={styles.heroButtons}>
                <button style={styles.btnPrimary} onClick={() => setIsModalOpen(true)}>
                  Request Demo
                  <ArrowRight size={16} />
                </button>
                {/* <button style={styles.btnSecondary}>
                  <Mail size={16} />
                  Contact Sales
                </button> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div className="footer-container" style={styles.footerContainer}>
          <div style={styles.logoSection}>
            <img src="/logo.png" alt="PrimaLabs" style={styles.logoImage} />
            {/* <span style={styles.logoText}>PrimaLabs</span> */}
          </div>

          <div className="footer-links" style={styles.footerLinks}>
            <Link to="/privacy" style={styles.footerLink}>
              Privacy
            </Link>
            <Link to="/terms" style={styles.footerLink}>
              Terms
            </Link>
            <a href="mailto:info@primalabs.ai" style={styles.footerLink}>
              info@primalabs.ai
            </a>
          </div>

          <div style={styles.footerCopyright}>
            <span>© 2025 PrimaLabs. All rights reserved.</span>
          </div>
        </div>
      </footer>

      {/* Request Demo Modal */}
      {isModalOpen && (
        <div style={styles.modalOverlay} onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              style={styles.modalCloseBtn}
              onClick={() => setIsModalOpen(false)}
            >
              <X size={24} />
            </button>
            <h2 className="modal-title" style={styles.modalTitle}>Request a Demo</h2>
            <p style={styles.modalDescription}>
              Fill out the form below and we'll get back to you shortly.
            </p>
            <form
              style={styles.modalForm}
              onSubmit={(e) => {
                e.preventDefault();
                // Handle form submission here
                console.log("Form submitted:", formData);
                // You can add API call here
                alert("Thank you for your interest! We'll be in touch soon.");
                setIsModalOpen(false);
                setFormData({ name: "", email: "", company: "" });
              }}
            >
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Name</label>
                <input
                  type="text"
                  className="form-input"
                  style={styles.formInput}
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Email</label>
                <input
                  type="email"
                  className="form-input"
                  style={styles.formInput}
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Company</label>
                <input
                  type="text"
                  className="form-input"
                  style={styles.formInput}
                  placeholder="Enter your company name"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  required
                />
              </div>
              <button type="submit" className="form-submit-btn" style={styles.formSubmitBtn}>
                Submit Request
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Component: StatItem
const StatItem = ({ icon, value, label }) => (
  <div style={styles.statItem}>
    <div style={styles.statValue}>
      <span style={styles.statIcon}>{icon}</span>
      <span style={styles.statValueText}>{value}</span>
    </div>
    <div style={styles.statLabel}>{label}</div>
  </div>
);

// Component: ProblemCard
const ProblemCard = ({ icon, title, description }) => (
  <div className="animate-on-scroll" style={styles.problemCard}>
    <div style={styles.cardIcon}>{icon}</div>
    <h3 style={styles.cardTitle}>{title}</h3>
    <p style={styles.cardDescription}>{description}</p>
  </div>
);

// Component: FlowItem
const FlowItem = ({ icon, title, subtitle, highlight }) => (
  <div style={styles.flowItem}>
    <div style={highlight ? styles.flowIconHighlight : styles.flowIcon}>
      {icon}
    </div>
    <h4 style={styles.flowTitle}>{title}</h4>
    <p style={styles.flowSubtitle}>{subtitle}</p>
  </div>
);

// Component: FeatureCard
const FeatureCard = ({ icon, title, description }) => (
  <div className="animate-on-scroll" style={styles.featureCard}>
    <div style={styles.cardIcon}>{icon}</div>
    <h3 style={styles.cardTitle}>{title}</h3>
    <p style={styles.cardDescription}>{description}</p>
  </div>
);

// Component: TimelineItem
  const TimelineItem = ({ number, icon, title, description }) => (
  <div className="animate-on-scroll" style={styles.timelineItem}>
    <div className="timeline-header" style={styles.timelineHeader}>
      <div className="timeline-icon-wrapper" style={styles.timelineIconWrapper}>
        <div style={styles.timelineIcon}>{icon}</div>
        <span className="timeline-number" style={styles.timelineNumber}>{number}</span>
      </div>
      <div style={styles.timelineContent}>
        <h3 className="timeline-title" style={styles.timelineTitle}>{title}</h3>
        <p style={styles.timelineDescription}>{description}</p>
      </div>
    </div>
  </div>
);

// Styles object
const styles = {
  app: {
    background: "#0a0a0a",
    color: "#ffffff",
    minHeight: "100vh",
  },

  // Navigation
  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    background: "rgba(10, 10, 10, 0.95)",
    backdropFilter: "blur(20px)",
    borderBottom: "1px solid #1a1a1a",
    zIndex: 1000,
    padding: "1rem 0",
  },
  navContainer: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "0 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoSection: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
  },
  logoImage: {
    width: "140px",
    height: "60px",
    objectFit: "contain",
  },
  logoText: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "1.15rem",
    fontWeight: 600,
    color: "#ffffff",
  },
  navLinks: {
    display: "flex",
    gap: "2rem",
    alignItems: "center",
  },
  navLink: {
    color: "#a1a1aa",
    textDecoration: "none",
    fontSize: "0.9rem",
    transition: "color 0.3s",
    fontWeight: 500,
  },
  btnPrimary: {
    background: "#ff6b35",
    color: "white",
    padding: "0.7rem 1.4rem",
    borderRadius: "6px",
    border: "none",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s",
    fontSize: "0.9rem",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  btnSecondary: {
    background: "transparent",
    color: "#ffffff",
    padding: "0.7rem 1.4rem",
    borderRadius: "6px",
    border: "1px solid #2a2a2a",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s",
    fontSize: "0.9rem",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
  },

  // Hero Section
  hero: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    padding: "8rem 2rem 4rem",
    overflow: "hidden",
  },
  heroBg: {
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(ellipse at top, rgba(255, 107, 53, 0.08) 0%, transparent 50%)",
  },
  heroDots: {
    position: "absolute",
    inset: 0,
    backgroundImage:
      "radial-gradient(circle, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
    backgroundSize: "40px 40px",
    opacity: 0.5,
  },
  heroGlowLeft: {
    position: "absolute",
    top: "25%",
    left: "25%",
    width: "500px",
    height: "500px",
    background:
      "radial-gradient(circle, rgba(255, 107, 53, 0.15) 0%, transparent 70%)",
    filter: "blur(60px)",
  },
  heroGlowRight: {
    position: "absolute",
    bottom: "25%",
    right: "25%",
    width: "400px",
    height: "400px",
    background:
      "radial-gradient(circle, rgba(255, 165, 0, 0.1) 0%, transparent 70%)",
    filter: "blur(60px)",
  },
  heroContent: {
    maxWidth: "1000px",
    textAlign: "center",
    position: "relative",
    zIndex: 1,
  },
  heroBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    background: "rgba(255, 107, 53, 0.15)",
    padding: "0.5rem 1rem",
    borderRadius: "50px",
    marginBottom: "2rem",
    fontSize: "0.8rem",
    color: "#ff6b35",
    fontWeight: 500,
    border: "1px solid rgba(255, 107, 53, 0.3)",
  },
  heroTitle: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "4rem",
    fontWeight: 800,
    lineHeight: 1.1,
    marginBottom: "1.5rem",
  },
  gradientText: {
    background: "linear-gradient(135deg, #ff6b35 0%, #ffa500 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  heroDescription: {
    fontSize: "1.15rem",
    color: "#a1a1aa",
    maxWidth: "800px",
    margin: "0 auto 2.5rem",
    lineHeight: 1.7,
  },
  heroButtons: {
    display: "flex",
    gap: "1rem",
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: "4rem",
  },
  heroStats: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "2rem",
    marginTop: "5rem",
    paddingTop: "3rem",
    borderTop: "1px solid #1a1a1a",
  },
  statItem: {
    textAlign: "center",
  },
  statValue: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    marginBottom: "0.5rem",
  },
  statIcon: {
    fontSize: "1.2rem",
    color: "#ff6b35",
  },
  statValueText: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "1.5rem",
    fontWeight: 700,
    color: "#ffffff",
  },
  statLabel: {
    color: "#71717a",
    fontSize: "0.85rem",
  },

  // Section Styling
  sectionContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 2rem",
  },
  sectionHeader: {
    textAlign: "center",
    marginBottom: "4rem",
  },
  sectionLabel: {
    color: "#ff6b35",
    fontSize: "0.75rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "2px",
    marginBottom: "1rem",
  },
  sectionTitle: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "2.75rem",
    fontWeight: 800,
    marginBottom: "1rem",
  },
  sectionDescription: {
    fontSize: "1.1rem",
    color: "#a1a1aa",
    maxWidth: "700px",
    margin: "0 auto",
    lineHeight: 1.7,
  },

  // Problem Section
  problemSection: {
    padding: "6rem 0",
    background: "#0a0a0a",
  },
  problemHighlight: {
    background: "#141414",
    border: "1px solid #1a1a1a",
    borderRadius: "16px",
    padding: "3rem",
    textAlign: "center",
    marginBottom: "3rem",
  },
  problemIconLarge: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "1rem",
  },
  problemValue: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "4.5rem",
    fontWeight: 900,
    color: "#fff",
    lineHeight: 1,
    marginBottom: "1rem",
  },
  problemText: {
    fontSize: "1.15rem",
    color: "#a1a1aa",
    marginTop: "1rem",
    lineHeight: 1.7,
  },
  highlight: {
    color: "#ff6b35",
    fontWeight: 600,
  },
  problemGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "1.5rem",
  },
  problemCard: {
    background: "#141414",
    border: "1px solid #1a1a1a",
    borderRadius: "12px",
    padding: "2rem",
  },
  cardIcon: {
    width: "48px",
    height: "48px",
    background: "rgba(255, 107, 53, 0.1)",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "1.5rem",
    color: "#ff6b35",
  },
  cardTitle: {
    fontSize: "1.1rem",
    fontWeight: 700,
    marginBottom: "0.75rem",
  },
  cardDescription: {
    color: "#a1a1aa",
    fontSize: "0.9rem",
    lineHeight: 1.7,
  },

  // Solution Section
  solutionSection: {
    padding: "6rem 0",
    background: "#0a0a0a",
  },
  solutionFlow: {
    background: "#141414",
    border: "1px solid #1a1a1a",
    borderRadius: "16px",
    padding: "3rem 2rem",
    marginBottom: "3rem",
  },
  flowGrid: {
    display: "grid",
    gridTemplateColumns: "1fr auto 1fr auto 1fr auto 1fr",
    gap: "1rem",
    alignItems: "center",
  },
  flowItem: {
    textAlign: "center",
    padding: "1rem",
  },
  flowIcon: {
    width: "64px",
    height: "64px",
    background: "rgba(255, 107, 53, 0.1)",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 1rem",
    border: "1px solid rgba(255, 107, 53, 0.2)",
  },
  flowIconHighlight: {
    width: "64px",
    height: "64px",
    background: "#ff6b35",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 1rem",
    boxShadow: "0 0 30px rgba(255, 107, 53, 0.4)",
  },
  flowTitle: {
    fontWeight: 700,
    fontSize: "0.95rem",
    marginBottom: "0.25rem",
  },
  flowSubtitle: {
    fontSize: "0.8rem",
    color: "#71717a",
  },
  flowConnector: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  solutionFeatures: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "1.5rem",
  },
  featureCard: {
    background: "#141414",
    border: "1px solid #1a1a1a",
    borderRadius: "12px",
    padding: "2rem",
    transition: "all 0.3s",
  },

  // Why Now Section
  whyNowSection: {
    padding: "6rem 0",
    background: "#0a0a0a",
  },
  timelineItem: {
    background: "#141414",
    border: "1px solid #1a1a1a",
    borderRadius: "16px",
    padding: "2.5rem",
    marginBottom: "1.5rem",
    transition: "all 0.3s",
  },
  timelineHeader: {
    display: "flex",
    gap: "2rem",
    alignItems: "flex-start",
  },
  timelineIconWrapper: {
    display: "flex",
    gap: "1.5rem",
    alignItems: "flex-start",
  },
  timelineIcon: {
    width: "56px",
    height: "56px",
    background: "rgba(255, 107, 53, 0.1)",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    border: "1px solid rgba(255, 107, 53, 0.2)",
  },
  timelineNumber: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "3rem",
    fontWeight: 800,
    color: "rgba(255, 107, 53, 0.2)",
    lineHeight: 1,
  },
  timelineContent: {
    flex: 1,
  },
  timelineTitle: {
    fontSize: "1.3rem",
    fontWeight: 700,
    marginBottom: "1rem",
  },
  timelineDescription: {
    color: "#a1a1aa",
    lineHeight: 1.8,
    fontSize: "0.95rem",
  },
  awardBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.75rem",
    background: "#141414",
    border: "1px solid rgba(255, 107, 53, 0.3)",
    borderRadius: "50px",
    padding: "1rem 1.75rem",
    fontSize: "0.9rem",
  },

  // CTA Section
  ctaSection: {
    padding: "6rem 0",
    background: "#0a0a0a",
  },
  ctaBox: {
    background: "#141414",
    border: "1px solid #1a1a1a",
    borderRadius: "24px",
    padding: "4rem 3rem",
    textAlign: "center",
    position: "relative",
    overflow: "hidden",
  },
  ctaGlow: {
    position: "absolute",
    top: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: "400px",
    height: "400px",
    background:
      "radial-gradient(circle, rgba(255, 107, 53, 0.2) 0%, transparent 70%)",
    filter: "blur(60px)",
  },
  ctaContent: {
    position: "relative",
    zIndex: 1,
  },
  ctaTitle: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "2.75rem",
    fontWeight: 800,
    marginBottom: "1rem",
    lineHeight: 1.2,
  },
  ctaDescription: {
    fontSize: "1.1rem",
    color: "#a1a1aa",
    maxWidth: "700px",
    margin: "0 auto 2.5rem",
    lineHeight: 1.7,
  },

  // Footer
  footer: {
    padding: "3rem 0",
    borderTop: "1px solid #1a1a1a",
    background: "#0a0a0a",
  },
  footerContainer: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "0 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "2rem",
  },
  footerLinks: {
    display: "flex",
    gap: "2rem",
    flexWrap: "wrap",
  },
  footerLink: {
    color: "#71717a",
    textDecoration: "none",
    fontSize: "0.85rem",
    transition: "color 0.3s",
    fontWeight: 500,
  },
  footerCopyright: {
    color: "#71717a",
    fontSize: "0.85rem",
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },

  // Modal Styles
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0, 0, 0, 0.8)",
    backdropFilter: "blur(8px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2000,
    padding: "2rem",
  },
  modalContent: {
    background: "#141414",
    border: "1px solid #1a1a1a",
    borderRadius: "16px",
    padding: "2.5rem",
    maxWidth: "500px",
    width: "100%",
    position: "relative",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
  },
  modalCloseBtn: {
    position: "absolute",
    top: "1.5rem",
    right: "1.5rem",
    background: "transparent",
    border: "none",
    color: "#a1a1aa",
    cursor: "pointer",
    padding: "0.5rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "6px",
    transition: "all 0.2s",
  },
  modalTitle: {
    fontFamily: "'Inter', sans-serif",
    fontSize: "2rem",
    fontWeight: 700,
    color: "#ffffff",
    marginBottom: "0.5rem",
  },
  modalDescription: {
    color: "#a1a1aa",
    fontSize: "0.95rem",
    marginBottom: "2rem",
    lineHeight: 1.6,
  },
  modalForm: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  formLabel: {
    color: "#ffffff",
    fontSize: "0.9rem",
    fontWeight: 500,
  },
  formInput: {
    background: "#1a1a1a",
    border: "1px solid #2a2a2a",
    borderRadius: "8px",
    padding: "0.75rem 1rem",
    color: "#ffffff",
    fontSize: "0.95rem",
    fontFamily: "'Inter', sans-serif",
    outline: "none",
    transition: "all 0.2s",
  },
  formSubmitBtn: {
    background: "#ff6b35",
    color: "white",
    padding: "0.875rem 1.5rem",
    borderRadius: "8px",
    border: "none",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s",
    fontSize: "0.95rem",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    marginTop: "0.5rem",
  },
};

export default PrimaLabsWebsite;
