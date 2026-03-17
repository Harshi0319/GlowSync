import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Homepage.css";

const Homepage = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="homepage">
      {/* Navigation Bar */}
      <nav className={`navbar ${isSticky ? "navbar-sticky" : ""}`}>
        <div
          className="container"
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "90%",
            margin: "0 auto",
          }}
        >
          <div className="logo">
            <span className="logo-text">GlowSync</span>
          </div>

          <ul className={`nav-links ${isMenuOpen ? "active" : ""}`}>
            <li><a href="#about">About</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#how-it-works">How It Works</a></li>
            <li>
              <Link to="/diy-remedies">DIY's</Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h2>AI Powered Skin-Product Recommendations</h2>
          <p>
            Discover your unique skin profile and unlock tailored recommendations
            for radiant, healthy skin with minimal effort.
          </p>
          <Link to="/imageInput" className="cta-button">
            Analyze Your Skin Now
          </Link>
        </div>
      </header>

      {/* How It Works Section */}
      <section id="how-it-works" className="how-it-works">
        <div className="container">
          <h2>How It Works</h2>
          <div className="steps">
            <div className="step">
              <h3>Step 1</h3>
              <p>Upload a selfie.</p>
            </div>
            <div className="step">
              <h3>Step 2</h3>
              <p>Answer a few questions.</p>
            </div>
            <div className="step">
              <h3>Step 3</h3>
              <p>Get suggestions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "40px 0",
          textAlign: "center",
          backgroundColor: "#fff",
        }}
      >
        <p>© 2026 Harshitha, Udaya Sri, Snehitha, Himadeep - VJIT</p>
      </footer>
    </div>
  );
};

export default Homepage;
