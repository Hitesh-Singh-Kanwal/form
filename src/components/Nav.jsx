import React from "react";
import { Sun, Moon } from "lucide-react";

const Nav = ({ isDarkMode, onToggleTheme, onRequestDemo }) => {
  return (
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
          onClick={onToggleTheme}
          className="theme-toggle"
          aria-label="Toggle theme"
        >
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button onClick={onRequestDemo} className="btn btn-primary">Request a Demo</button>
      </div>
    </nav>
  );
};

export default Nav;

