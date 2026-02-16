import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  X,
  Clock,
  Hash,
  DollarSign,
  Building2,
  Zap,
  Rocket,
  Moon,
  Sun,
} from "lucide-react";

const PrimaLabsWebsite = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
  });

  useEffect(() => {
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute("href"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    // Animate on scroll
    const observer = new IntersectionObserver(
      (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
      },
      { threshold: 0.1 }
    );

    document
      .querySelectorAll(".problem-card, .result-card, .proof-card")
      .forEach((el) => {
      el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        el.style.transition = "opacity 0.5s, transform 0.5s";
        observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    // Animate hero stat counters when they scroll into view
    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const targetAttr = el.getAttribute("data-target");
            if (!targetAttr) return;
            const suffix = el.getAttribute("data-suffix") || "";
            const target = parseInt(targetAttr, 10);
            const duration = 1200;
            const start = performance.now();
            const step = (now) => {
              const progress = Math.min((now - start) / duration, 1);
              const current = Math.floor(progress * target);
              el.innerText = current.toLocaleString() + suffix;
              if (progress < 1) {
                requestAnimationFrame(step);
              } else {
                // final display
                el.innerText = target.toLocaleString() + suffix;
              }
            };
            requestAnimationFrame(step);
            statObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );

    document.querySelectorAll(".stat .stat-value[data-target]").forEach((el) => {
      statObserver.observe(el);
    });

    return () => statObserver.disconnect();
  }, []);

  useEffect(() => {
    // Apply theme class to body
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  useEffect(() => {
    // Auto-scroll the product carousel (looping). Uses simple global refs to avoid extra hooks.
    const el = window.primaCarousel;
    if (!el) return;
    window._primaPaused = false;
    let rafId = null;
    const step = () => {
      if (!window._primaPaused && el.scrollWidth > el.clientWidth) {
        el.scrollLeft = (el.scrollLeft + 1) % (el.scrollWidth);
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className={isDarkMode ? 'dark-mode' : 'light-mode'}>
      <style>{`
        :root {
          --accent: #f97316;
          --accent-hover: #ea580c;
        }

        .dark-mode {
          --bg: #09090b;
          --bg-elevated: #111113;
          --bg-card: #18181b;
          --accent-subtle: rgba(249, 115, 22, 0.1);
          --accent-glow: rgba(249, 115, 22, 0.15);
          --text: #fafafa;
          --text-secondary: #a1a1aa;
          --text-muted: #71717a;
          --border: rgba(255, 255, 255, 0.08);
          --border-hover: rgba(249, 115, 22, 0.4);
        }

        .light-mode {
          --bg: #fafafa;
          --bg-elevated: #f5f5f5;
          --bg-card: #ffffff;
          --accent-subtle: rgba(249, 115, 22, 0.1);
          --accent-glow: rgba(249, 115, 22, 0.15);
          --text: #09090b;
          --text-secondary: #52525b;
          --text-muted: #a1a1aa;
          --border: rgba(0, 0, 0, 0.08);
          --border-hover: rgba(249, 115, 22, 0.4);
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Chakra Petch', -apple-system, sans-serif;
        }

        html {
          scroll-behavior: smooth;
        }
        
        body {
          font-family: 'Chakra Petch', -apple-system, sans-serif;
          background: var(--bg);
          color: var(--text);
          line-height: 1.6;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
        }

        h1, h2, h3, h4, h5, h6 {
          font-family: 'Chakra Petch', -apple-system, sans-serif;
        }

        .mono {
          font-family: 'JetBrains Mono', monospace;
        }

        /* Navigation */
        nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
          transition: background 0.3s ease;
        }

        .dark-mode nav {
          background: rgba(9, 9, 11, 0.8);
        }

        .light-mode nav {
          background: rgba(250, 250, 250, 0.8);
        }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .theme-toggle {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 0.5rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          color: var(--text);
        }

        .theme-toggle:hover {
          border-color: var(--border-hover);
          background: var(--bg-elevated);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
        }

        .logo img {
          height: 32px;
          width: auto;
        }

        .logo span {
          font-weight: 700;
          font-size: 1.1rem;
          color: var(--text);
        }

          .nav-links {
          display: flex;
          gap: 2rem;
          list-style: none;
        }

        .nav-links a {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.875rem;
          font-weight: 500;
          transition: color 0.2s;
        }

        .nav-links a:hover {
          color: var(--text);
        }

        .btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.625rem 1.25rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.875rem;
          text-decoration: none;
          transition: all 0.2s;
          cursor: pointer;
          border: none;
        }

        .btn-primary {
          background: var(--accent);
          color: white;
        }

        .btn-primary:hover {
          background: var(--accent-hover);
          transform: translateY(-1px);
        }

        .btn-ghost {
          background: transparent;
          color: var(--text);
          border: 1px solid var(--border);
        }

        .btn-ghost:hover {
          border-color: var(--text-muted);
        }

        .btn-large {
          padding: 0.875rem 1.75rem;
          font-size: 0.95rem;
        }

        /* Hero */
        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 8rem 2rem 6rem;
          position: relative;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 80% 50% at 50% 0%, var(--accent-glow), transparent 70%),
            radial-gradient(circle at 20% 80%, rgba(249, 115, 22, 0.05), transparent 40%),
            radial-gradient(circle at 80% 80%, rgba(249, 115, 22, 0.05), transparent 40%),
            repeating-linear-gradient(transparent 0 28px, rgba(255,255,255,0.01) 28px 29px),
            repeating-linear-gradient(90deg, transparent 0 28px, rgba(255,255,255,0.01) 28px 29px);
          pointer-events: none;
          background-size: auto, auto, auto, 56px 56px, 56px 56px;
          animation: gridMove 12s linear infinite;
        }

        @keyframes gridMove {
          from { background-position: 0 0, 0 0, 0 0, 0 0, 0 0; }
          to { background-position: -280px -140px, -140px -70px, 0 0, -280px -140px, -140px -70px; }
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 900px;
        }

        .hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          padding: 0.5rem 1rem;
          border-radius: 100px;
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        .hero-eyebrow .pulse {
          width: 8px;
          height: 8px;
          background: var(--accent);
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .hero h1 {
          font-size: clamp(2.5rem, 7vw, 4.5rem);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.04em;
          margin-bottom: 1.5rem;
        }

        .hero h1 .gradient {
          background: linear-gradient(135deg, var(--accent) 0%, #fdba74 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-sub {
          font-size: 1.25rem;
          color: var(--text-secondary);
          max-width: 650px;
          margin: 0 auto 2.5rem;
          line-height: 1.6;
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        /* Stats strip */
        .stats-strip {
          display: flex;
          justify-content: center;
          gap: 4rem;
          margin-top: 5rem;
          padding-top: 3rem;
          border-top: 1px solid var(--border);
        }

        /* Carousel scrollbar hide (keeps scrolling but hides UI scrollbar) */
        .carousel {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }

        .carousel::-webkit-scrollbar {
          display: none; /* Chrome, Safari, Opera */
        }

        .stat {
          text-align: center;
        }

        .stat-value {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--accent);
          letter-spacing: -0.02em;
        }

        .stat-label {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin-top: 0.25rem;
          }
          
          /* Sections */
        .section {
          padding: 7rem 2rem;
        }

        .section-dark {
          background: var(--bg-elevated);
        }

        .container {
          max-width: 1100px;
          margin: 0 auto;
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--accent);
          text-transform: uppercase;
          letter-spacing: 0.12em;
          margin-bottom: 0.75rem;
          }
          
          .section-title {
          font-size: clamp(1.75rem, 4vw, 2.5rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          margin-bottom: 1rem;
        }

        .section-desc {
          font-size: 1.05rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
        }

        /* Problem Section */
        .problem-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .problem-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 2rem;
          transition: all 0.3s ease;
        }

        .problem-card:hover {
          border-color: var(--border-hover);
          transform: translateY(-4px);
        }


        .problem-card h3 {
          font-size: 1.125rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .problem-card p {
          font-size: 0.925rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .problem-metric {
          margin-top: 1.5rem;
          padding-top: 1.25rem;
          border-top: 1px solid var(--border);
        }

        .problem-metric-value {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--accent);
        }

        .problem-metric-label {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        /* Quote */
        .quote-block {
          max-width: 700px;
          margin: 4rem auto 0;
          padding: 1.5rem 2rem;
          background: var(--bg-card);
          border-left: 3px solid var(--accent);
          border-radius: 0 12px 12px 0;
        }

        .quote-block p {
          font-size: 1.05rem;
          font-style: italic;
          color: var(--text-secondary);
          line-height: 1.7;
        }

        .quote-block cite {
          display: block;
          margin-top: 0.75rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          font-style: normal;
        }

        /* Solution Section */
        .solution-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .solution-content h2 {
          font-size: clamp(1.5rem, 3vw, 2rem);
          font-weight: 800;
          letter-spacing: -0.02em;
          margin-bottom: 1rem;
        }

        .solution-content > p {
          color: var(--text-secondary);
          font-size: 1rem;
          line-height: 1.7;
          margin-bottom: 2rem;
        }

        .feature-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .feature-item {
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
        }

        .feature-check {
          width: 20px;
          height: 20px;
          background: var(--accent-subtle);
          border: 1px solid var(--accent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .feature-check svg {
          width: 10px;
          height: 10px;
          stroke: var(--accent);
          stroke-width: 3;
        }

        .feature-item p {
          font-size: 0.95rem;
          color: var(--text-secondary);
        }

        .feature-item strong {
          color: var(--text);
        }

        /* Visual diagram */
        .solution-visual {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 20px;
          padding: 2rem;
          position: relative;
        }

        .loop-diagram {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .loop-step {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1rem 1.25rem;
          transition: all 0.3s;
        }

        .loop-step:hover {
          border-color: var(--border-hover);
        }

        .loop-step.active {
          border-color: var(--accent);
          background: var(--accent-subtle);
        }

        .loop-num {
          width: 28px;
          height: 28px;
          background: var(--bg);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent);
          flex-shrink: 0;
        }

        .loop-text {
          flex: 1;
        }

        .loop-text strong {
          display: block;
          font-size: 0.9rem;
          margin-bottom: 0.15rem;
        }

        .loop-text span {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .loop-arrow {
          text-align: center;
          color: var(--accent);
          font-size: 1.25rem;
          opacity: 0.5;
        }

        .loop-badge {
          text-align: center;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }

        .loop-badge span {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--accent-subtle);
          border: 1px solid var(--accent);
          color: var(--accent);
          padding: 0.5rem 1rem;
          border-radius: 100px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        /* Why Section - Moats as results */
        .results-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .result-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 2rem;
          text-align: center;
          transition: all 0.3s;
        }

        .result-card:hover {
          border-color: var(--border-hover);
          transform: translateY(-4px);
        }


        .result-value {
          font-size: 2rem;
          font-weight: 800;
          color: var(--accent);
        }

        .result-card h3 {
          font-size: 1rem;
          font-weight: 700;
          margin: 0.5rem 0;
        }

        .result-card p {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        /* Proof Section */
        .proof-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .proof-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 2rem;
        }

        .proof-card h3 {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .proof-card h3::before {
          content: '';
          width: 4px;
          height: 18px;
          background: var(--accent);
          border-radius: 2px;
        }

        .proof-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .proof-item {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
          padding-left: 1.25rem;
          position: relative;
        }

        .proof-item::before {
          content: '→';
          position: absolute;
          left: 0;
          color: var(--accent);
        }

        .proof-item strong {
          color: var(--accent);
        }

        /* CTA */
        .cta {
          padding: 8rem 2rem;
          text-align: center;
          position: relative;
        }

        .cta-bg {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at center, var(--accent-glow), transparent 70%);
          pointer-events: none;
        }

        .cta-content {
          position: relative;
          z-index: 2;
          max-width: 600px;
          margin: 0 auto;
        }

        .cta h2 {
          font-size: clamp(1.75rem, 4vw, 2.5rem);
          font-weight: 800;
          letter-spacing: -0.03em;
          margin-bottom: 1rem;
        }

        .cta p {
          font-size: 1.1rem;
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }

        .cta-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        /* Footer */
        footer {
          background: var(--bg-elevated);
          border-top: 1px solid var(--border);
          padding: 2rem;
        }

        .footer-content {
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .footer-links {
          display: flex;
          gap: 1.5rem;
        }

        .footer-links a {
          color: var(--text-muted);
          text-decoration: none;
          font-size: 0.85rem;
          transition: color 0.3s;
          font-weight: 500;
        }

        .footer-links a:hover {
          color: var(--text);
        }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 2rem;
        }

        .dark-mode .modal-overlay {
          background: rgba(0, 0, 0, 0.8);
        }

        .light-mode .modal-overlay {
          background: rgba(0, 0, 0, 0.5);
        }

        .modal-content {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 2.5rem;
          max-width: 500px;
          width: 100%;
          position: relative;
        }

        .dark-mode .modal-content {
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        }

        .light-mode .modal-content {
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
        }

        .modal-close-btn {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          transition: all 0.2s;
        }

        .dark-mode .modal-close-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: var(--text);
        }

        .light-mode .modal-close-btn:hover {
          background: rgba(0, 0, 0, 0.05);
          color: var(--text);
        }

        .modal-title {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 0.5rem;
        }

        .modal-description {
          color: var(--text-secondary);
          font-size: 0.95rem;
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-label {
          color: var(--text);
          font-size: 0.9rem;
          font-weight: 500;
        }

        .form-input {
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 0.75rem 1rem;
          color: var(--text);
          font-size: 0.95rem;
          font-family: 'Chakra Petch', -apple-system, sans-serif;
          outline: none;
          transition: all 0.2s;
        }

        .form-input:focus {
          border-color: var(--accent);
          background: var(--bg-card);
        }

        .form-submit-btn {
          background: var(--accent);
          color: white;
          padding: 0.875rem 1.5rem;
          border-radius: 8px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 0.95rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .form-submit-btn:hover {
          background: var(--accent-hover);
          transform: translateY(-1px);
        }

        .form-submit-btn:active {
          transform: translateY(0);
        }

        .problem-icon-wrapper {
          width: 48px;
          height: 48px;
          background: var(--accent-subtle);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
        }

        .result-icon-wrapper {
          width: 56px;
          height: 56px;
          background: var(--accent-subtle);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.25rem;
        }

        .footer-copy {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        /* Responsive */
        @media (max-width: 900px) {
          .nav-links { display: none; }
          .solution-layout { grid-template-columns: 1fr; }
          .results-grid { grid-template-columns: 1fr; }
          .proof-grid { grid-template-columns: 1fr; }
          .stats-strip { 
            flex-wrap: wrap; 
            gap: 2rem 3rem; 
          }
        }

        @media (max-width: 600px) {
          .hero { padding: 6rem 1.5rem 4rem; }
          .section { padding: 4rem 1.5rem; }
          .hero-actions { flex-direction: column; align-items: center; }
          .cta-actions { flex-direction: column; align-items: center; }
          .footer-content { flex-direction: column; gap: 1rem; text-align: center; }
        }
      `}</style>

      {/* Nav */}
      <nav>
        <a href="#home" className="logo">
          <img src={isDarkMode ? "/logo.png" : "/logo-light.png"} alt="PrimaLabs" />
        </a>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#product">Product</a></li>
          <li><a href="#who-we-help">Who We Help</a></li>
          <li><a href="#resources">Resources</a></li>
        </ul>
        <div className="nav-right">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)} 
            className="theme-toggle"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">Request a Demo</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-bg"></div>
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="pulse"></span>
            AI Infrastructure Optimization
          </div>
          <h1>
            AI Infrastructure Optimization. Made Easy.
          </h1>
          <p className="hero-sub">
            Your AI performance engineering agent that learns your infrastructure, follows your constraints, and accelerates deployment—so revenue never waits on optimization.
          </p>
          <div className="hero-actions">
            <button onClick={() => setIsModalOpen(true)} className="btn btn-primary btn-large">
              Request a Demo
              <ArrowRight size={16} />
            </button>
            <a href="#solution" className="btn btn-ghost btn-large">See How It Works</a>
          </div>

          <div className="stats-strip">
            <div className="stat">
              <div className="stat-value">10–100x</div>
              <div className="stat-label">Faster optimization cycles</div>
            </div>
            <div className="stat">
              <div className="stat-value" data-target="65000" data-suffix="+">0</div>
              <div className="stat-label">GPUs validated at exascale</div>
            </div>
            <div className="stat">
              <div className="stat-value" data-target="60" data-suffix="%">0</div>
              <div className="stat-label">Reduction in infrastructure costs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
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

      {/* Who We Help */}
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

      {/* Problem */}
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

      {/* Solution */}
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
                    <strong>Self-Aware:</strong> Deeply understands your hardware, software, and workload patterns. Knows NVIDIA, AMD, Intel, edge devices—and how to get the most from each.
                  </p>
            </div>
                <div className="feature-item">
                  <div className="feature-check">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17l-5-5"></path>
                    </svg>
          </div>
                  <p>
                    <strong>Self-Optimizing:</strong> Automatically navigates billions of configurations to find optimal settings. Balances cost, latency, and throughput simultaneously.
                  </p>
          </div>
                <div className="feature-item">
                  <div className="feature-check">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M20 6L9 17l-5-5"></path>
                    </svg>
        </div>
                  <p>
                    <strong>Self-Improving:</strong> Gets smarter with every run. Learns from every deployment. Transfers knowledge across your entire infrastructure.
                  </p>
                </div>
              </div>
              <div style={{ marginTop: "1.5rem" }}>
                <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
                  Request a Demo
                </button>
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

      {/* Product Feature Carousel */}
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

      {/* Why PrimaLabs */}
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

      {/* Enable Your Team */}
      <section className="section section-dark" id="enable">
        <div className="container" style={{ textAlign: "center" }}>
          <h2 className="section-title">Enable Your Team. Make Them AI-Powered.</h2>
          <p className="section-desc" style={{ marginTop: 8 }}>
            Your ML engineers and infrastructure teams know the models, hardware, and deployment requirements better than anyone. PrimaLabs takes the optimization grind off their plate while keeping their expertise at the center.
          </p>
        </div>
      </section>

      {/* Results */}
      <section className="section section-dark" id="resources">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Proven Results</div>
            <h2 className="section-title">Validated at Exascale</h2>
            <p className="section-desc">
              Technology proven on the world's most powerful supercomputers—now available for enterprise AI.
            </p>
          </div>

          <div className="results-grid">
            <div className="result-card">
              <div className="result-icon-wrapper">
                <Building2 size={28} color="#f97316" />
              </div>
              <div className="result-value">65,000+</div>
              <h3>GPUs Validated</h3>
              <p>
                Simultaneously optimized on Frontier supercomputer—65× larger than typical enterprise clusters.
              </p>
          </div>

            <div className="result-card">
              <div className="result-icon-wrapper">
                <Zap size={28} color="#f97316" />
              </div>
              <div className="result-value">87%</div>
              <h3>GPU Efficiency</h3>
              <p>
                Achieved on 175B parameter LLM vs. 70-75% industry baseline. Translates to millions in annual savings.
              </p>
          </div>

            <div className="result-card">
              <div className="result-icon-wrapper">
                <Rocket size={28} color="#f97316" />
              </div>
              <div className="result-value">10×</div>
              <h3>Faster Deployment</h3>
              <p>
                Days instead of months. $200K-$500K engineering cost savings from eliminating manual tuning.
              </p>
              </div>
              </div>

          <div className="proof-grid" style={{ marginTop: "2rem" }}>
            <div className="proof-card">
              <h3>Case Studies</h3>
              <div className="proof-list">
                <div className="proof-item">
                  <strong>AMD Frontier:</strong> 87% efficiency for 175B LLM across 3,072 GPUs. $6.5M-$26M annual savings.
              </div>
                <div className="proof-item">
                  <strong>NVIDIA DGX:</strong> 10× faster deployment, $500K engineering savings from automation.
          </div>
                <div className="proof-item">
                  <strong>Edge (NVIDIA Orin):</strong> 35% latency reduction, 2.1× power efficiency.
        </div>
    </div>
            </div>

            <div className="proof-card">
              <h3>Recognition</h3>
              <div className="proof-list">
                <div className="proof-item">
                  <strong>Gordon Bell Prize Finalist</strong> — 2024 & 2025
    </div>
                <div className="proof-item">
                  <strong>R&D 100 Award Winner</strong> — 2025
  </div>
                <div className="proof-item">
                  <strong>30+ peer-reviewed publications</strong> on core technology
  </div>
                <div className="proof-item">
                  <strong>$50M+ DOE-funded research</strong> over 10+ years
    </div>
  </div>
  </div>
          </div>
        </div>
      </section>

      {/* Final CTA + Newsletter */}
      <section className="cta" id="contact">
        <div className="cta-bg"></div>
        <div className="cta-content">
          <h2>AI Performance Engineering Starts Here.</h2>
          <p>
            Be among the first to deploy AI infrastructure optimization that actually works.
          </p>
          <div className="cta-actions" style={{ justifyContent: "center", gap: "1rem" }}>
            <button onClick={() => setIsModalOpen(true)} className="btn btn-primary btn-large">
              Request a Demo
              <ArrowRight size={16} />
            </button>
            <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
              <input
                type="email"
                placeholder="Enter your email"
                className="form-input"
                style={{ minWidth: 260 }}
              />
              <button className="btn btn-ghost" style={{ padding: "0.7rem 1rem" }}>
                Subscribe
            </button>
            </div>
          </div>
          <div style={{ marginTop: "1rem", color: "var(--text-secondary)" }}>
            Contact: <a href="mailto:hello@primalabs.ai">hello@primalabs.ai</a>
          </div>
        </div>
      </section>

      {/* CTA bar above footer */}
      <section className="section" style={{ padding: "2rem" }}>
        <div className="container" style={{ display: "flex", gap: "1rem", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <strong>Stay informed.</strong>
            <div style={{ color: "var(--text-secondary)" }}>Subscribe to our newsletter for product updates and case studies.</div>
          </div>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <input type="email" className="form-input" placeholder="Your email" />
            <button className="btn btn-primary">Subscribe to our Newsletter</button>
      </div>
      </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-links">
            <Link to="/terms">Terms & Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <a href="mailto:hello@primalabs.ai">hello@primalabs.ai</a>
    </div>
          <div className="footer-copy">© 2026 PrimaLabs.AI</div>
  </div>
      </footer>

      {/* Request Demo Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close-btn"
              onClick={() => setIsModalOpen(false)}
            >
              <X size={24} />
            </button>
            <h2 className="modal-title">Request a Demo</h2>
            <p className="modal-description">
              Tell us about your team and infrastructure—someone will reach out to schedule a demo.
            </p>
            <form
              className="modal-form"
              onSubmit={(e) => {
                e.preventDefault();
                console.log("Form submitted:", formData);
                alert("Thank you for your interest! We'll be in touch soon.");
                setIsModalOpen(false);
                setFormData({ name: "", email: "", company: "" });
              }}
            >
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Company</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter your company name"
                  value={formData.company}
                  onChange={(e) =>
                    setFormData({ ...formData, company: e.target.value })
                  }
                  required
                />
              </div>
              <button type="submit" className="form-submit-btn">
                Request Demo
                <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrimaLabsWebsite;
