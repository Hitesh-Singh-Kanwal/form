import React, { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import Nav from "./Nav";
import Hero from "./Hero";
import Problem from "./Problem";
import Solution from "./Solution";
import ProductCarousel from "./ProductCarousel";
import Why from "./Why";
import Enable from "./Enable";
import Features from "./Features";
import WhoWeHelp from "./WhoWeHelp";
import Resources from "./Resources";
import CTA from "./CTA";
import Footer from "./Footer";
import Stats from "./Stats";

const PrimaLabsWebsiteFixed = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", company: "" });

  useEffect(() => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute("href"));
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    });

    // Apply theme class to body
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
      document.body.classList.remove("light-mode");
    } else {
      document.body.classList.add("light-mode");
      document.body.classList.remove("dark-mode");
    }
  }, [isDarkMode]);

  useEffect(() => {
    // Auto-scroll the product carousel (looping)
    const el = window.primaCarousel;
    if (!el) return;
    window._primaPaused = false;
    let rafId = null;
    const step = () => {
      if (!window._primaPaused && el.scrollWidth > el.clientWidth) {
        el.scrollLeft = (el.scrollLeft + 1) % el.scrollWidth;
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className={isDarkMode ? "dark-mode" : "light-mode"}>
      <Nav
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        onRequestDemo={() => setIsModalOpen(true)}
      />

      <Hero onRequestDemo={() => setIsModalOpen(true)} />
      <Stats />
      <Features />
      <WhoWeHelp />
      <Problem />
      <Solution onRequestDemo={() => setIsModalOpen(true)} />
      <ProductCarousel />
      <Why />
      <Enable />
      <Resources />
      <CTA onRequestDemo={() => setIsModalOpen(true)} />
      <Footer />

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setIsModalOpen(false)}>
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
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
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

export default PrimaLabsWebsiteFixed;

