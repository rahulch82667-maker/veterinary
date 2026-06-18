"use client";

import Image from "next/image";
import { useState } from "react";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import StatsSection from "./components/StatsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import LocationsSection from "./components/LocationsSection";
import Footer from "./components/Footer";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "About", href: "#" },
  { label: "Services", href: "#" },
  { label: "Resources", href: "#" },
  { label: "Pharmacy", href: "#" },
  { label: "Contact", href: "#" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <style>{`
        /* ── Navbar ── */
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 100;
          background: rgba(255,255,255,0.97);
          backdrop-filter: blur(6px);
          border-bottom: 2px solid #c0392b;
          box-shadow: 0 2px 16px rgba(0,0,0,0.10);
        }
        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
          height: 68px;
        }

        /* Logo */
        .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }
        .logo-icon {
          width: 48px;
          height: 48px;
          background: #c0392b;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          color: #fff;
          font-weight: 700;
          flex-shrink: 0;
          box-shadow: 0 2px 8px rgba(192,57,43,0.35);
        }
        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
        }
        .logo-title {
          font-family: 'Oswald', sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: #c0392b;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        .logo-sub {
          font-size: 10px;
          color: #555;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          font-weight: 500;
        }

        /* Nav links */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .nav-links a {
          font-size: 12px;
          font-weight: 600;
          color: #222;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          padding: 6px 12px;
          border-radius: 3px;
          transition: background 0.2s, color 0.2s;
        }
        .nav-links a:hover {
          background: #c0392b;
          color: #fff;
        }

        /* Phone */
        .nav-phone {
          font-size: 11px;
          font-weight: 700;
          color: #fff;
          background: #c0392b;
          padding: 7px 14px;
          border-radius: 4px;
          letter-spacing: 0.5px;
          white-space: nowrap;
          transition: background 0.2s;
        }
        .nav-phone:hover {
          background: #a93226;
        }

        /* Hamburger */
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          padding: 4px;
        }
        .hamburger span {
          display: block;
          width: 24px;
          height: 2px;
          background: #c0392b;
          border-radius: 2px;
          transition: all 0.3s;
        }

        /* Mobile menu */
        .mobile-menu {
          display: none;
          position: fixed;
          top: 68px;
          left: 0;
          width: 100%;
          background: #fff;
          border-top: 2px solid #c0392b;
          padding: 16px 24px 20px;
          z-index: 99;
          box-shadow: 0 8px 24px rgba(0,0,0,0.12);
          flex-direction: column;
          gap: 4px;
        }
        .mobile-menu.open {
          display: flex;
        }
        .mobile-menu a {
          font-size: 13px;
          font-weight: 600;
          color: #222;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          padding: 10px 12px;
          border-radius: 4px;
          transition: background 0.2s, color 0.2s;
        }
        .mobile-menu a:hover {
          background: #c0392b;
          color: #fff;
        }

        /* ── Appointment Bar ── */
        .appt-bar {
          position: fixed;
          top: 68px;
          right: 0;
          z-index: 99;
          display: flex;
          gap: 0;
        }
        .appt-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.92);
          border-left: 1px solid #e0e0e0;
          border-bottom: 2px solid #c0392b;
          padding: 8px 16px;
          font-size: 11px;
          font-weight: 600;
          color: #222;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
          white-space: nowrap;
        }
        .appt-btn:hover {
          background: #c0392b;
          color: #fff;
        }
        .appt-btn .appt-icon {
          font-size: 14px;
          color: #c0392b;
          transition: color 0.2s;
        }
        .appt-btn:hover .appt-icon {
          color: #fff;
        }

        /* ── Hero ── */
        .hero {
          position: relative;
          width: 100%;
          min-height: 100vh;
          display: flex;
          align-items: flex-end;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .hero-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
        }
        /* Left gradient overlay */
        .hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            to right,
            rgba(10,10,10,0.62) 0%,
            rgba(10,10,10,0.35) 45%,
            rgba(10,10,10,0.0) 100%
          );
        }
        /* Bottom fade */
        .hero-overlay-bottom {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 30%;
          z-index: 1;
          background: linear-gradient(to top, rgba(0,0,0,0.35), transparent);
        }

        /* Hero content */
        .hero-content {
          position: relative;
          z-index: 2;
          padding: 0 48px 80px;
          max-width: 680px;
        }
        .hero-welcome {
          font-size: 13px;
          font-weight: 500;
          color: rgba(255,255,255,0.88);
          letter-spacing: 1px;
          margin-bottom: 14px;
          text-shadow: 0 1px 4px rgba(0,0,0,0.5);
        }
        .hero-heading {
          font-family: 'Oswald', sans-serif;
          font-size: clamp(36px, 5.5vw, 64px);
          font-weight: 700;
          color: #fff;
          line-height: 1.05;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 18px;
          text-shadow: 0 2px 16px rgba(0,0,0,0.5);
        }
        .hero-tagline {
          font-size: 15px;
          font-weight: 600;
          color: #c0392b;
          font-style: italic;
          margin-bottom: 36px;
          text-shadow: 0 1px 8px rgba(0,0,0,0.6);
          letter-spacing: 0.3px;
        }
        .hero-tagline span {
          color: #e74c3c;
        }

        /* CTA buttons */
        .hero-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }
        .btn-primary {
          background: #c0392b;
          color: #fff;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          padding: 14px 28px;
          border-radius: 4px;
          border: 2px solid #c0392b;
          transition: all 0.25s;
          box-shadow: 0 4px 16px rgba(192,57,43,0.35);
        }
        .btn-primary:hover {
          background: #a93226;
          border-color: #a93226;
          transform: translateY(-2px);
          box-shadow: 0 6px 24px rgba(192,57,43,0.45);
        }
        .btn-outline {
          background: transparent;
          color: #fff;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          padding: 14px 28px;
          border-radius: 4px;
          border: 2px solid rgba(255,255,255,0.7);
          transition: all 0.25s;
        }
        .btn-outline:hover {
          background: rgba(255,255,255,0.12);
          border-color: #fff;
          transform: translateY(-2px);
        }

        /* Language selector */
        .lang-bar {
          position: fixed;
          bottom: 0;
          right: 0;
          z-index: 99;
          background: rgba(255,255,255,0.93);
          border-top: 1px solid #e0e0e0;
          border-left: 1px solid #e0e0e0;
          padding: 6px 14px;
          font-size: 11px;
          font-weight: 600;
          color: #333;
          letter-spacing: 0.5px;
          display: flex;
          align-items: center;
          gap: 6px;
          border-radius: 6px 0 0 0;
        }
        .lang-bar select {
          font-size: 11px;
          font-family: 'Inter', sans-serif;
          border: 1px solid #ddd;
          border-radius: 3px;
          padding: 2px 6px;
          color: #333;
          cursor: pointer;
        }

        /* Paw scroll indicator */
        .scroll-hint {
          position: absolute;
          bottom: 32px;
          right: 40px;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          opacity: 0.7;
          animation: bounce 2s infinite;
        }
        .scroll-hint span {
          font-size: 22px;
        }
        .scroll-hint p {
          font-size: 10px;
          color: #fff;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }

        /* Red paw watermark */
        .paw-mark {
          position: fixed;
          bottom: 6px;
          left: 10px;
          z-index: 99;
          font-size: 28px;
          color: #c0392b;
          opacity: 0.9;
        }

        /* Responsive */
        @media (max-width: 900px) {
          .nav-links, .nav-phone {
            display: none;
          }
          .hamburger {
            display: flex;
          }
          .appt-bar {
            display: none;
          }
          .hero-content {
            padding: 0 24px 60px;
            max-width: 100%;
          }
        }
        @media (max-width: 480px) {
          .hero-content {
            padding: 0 18px 50px;
          }
          .hero-heading {
            font-size: 32px;
          }
        }

        /* Animations */
        .fade-up {
          opacity: 0;
          transform: translateY(24px);
          animation: fadeUp 0.8s forwards;
        }
        .fade-up:nth-child(1) { animation-delay: 0.1s; }
        .fade-up:nth-child(2) { animation-delay: 0.3s; }
        .fade-up:nth-child(3) { animation-delay: 0.5s; }
        .fade-up:nth-child(4) { animation-delay: 0.7s; }
        @keyframes fadeUp {
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* ── Navbar ── */}
      <nav className="navbar">
        <div className="navbar-inner">
          {/* Logo */}
          <a href="#" className="logo">
            <div className="logo-icon">🐾</div>
            <div className="logo-text">
              <span className="logo-title">Bronx</span>
              <span className="logo-sub">Veterinary Center</span>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>

          {/* Phone */}
          <a href="tel:7186353001" className="nav-phone">
            TEXT US: 718-635-3001
          </a>

          {/* Hamburger */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="tel:7186353001" style={{ color: "#c0392b", marginTop: 8 }}>
            📞 TEXT US: 718-635-3001
          </a>
        </div>
      </nav>

      {/* ── Appointment Bar ── */}
      <div className="appt-bar">
        <button className="appt-btn">
          <span className="appt-icon">📅</span>
          WEBSTER AVE APPOINTMENT
        </button>
        <button className="appt-btn">
          <span className="appt-icon">📅</span>
          WESTCHESTER RD APPOINTMENT
        </button>
      </div>

      {/* ── Hero ── */}
      <section className="hero">
        {/* Background Image */}
        <div className="hero-bg">
          <Image
            src="/veterinary_bg.png"
            alt="Children playing with a cat at Bronx Veterinary Center"
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center top" }}
          />
        </div>

        {/* Overlays */}
        <div className="hero-overlay" />
        <div className="hero-overlay-bottom" />

        {/* Hero Content */}
        <div className="hero-content">
          <p className="hero-welcome fade-up">Welcome to Bronx Veterinary Center</p>
          <h1 className="hero-heading fade-up">
            WHERE LOVE IS THE<br />BEST MEDICINE
          </h1>
          <p className="hero-tagline fade-up">
            ✦ <span>Pets deserve</span> the best care
          </p>
          <div className="hero-ctas fade-up">
            <button className="btn-primary">Book an Appointment</button>
            <button className="btn-outline">Our Services</button>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="scroll-hint">
          <span>🐾</span>
          <p>Scroll</p>
        </div>
      </section>

      {/* Paw watermark */}
      <div className="paw-mark">🐾</div>

      {/* Language Selector */}
      <div className="lang-bar">
        <select defaultValue="en">
          <option value="en">English</option>
          <option value="es">Español</option>
          <option value="zh">中文</option>
          <option value="fr">Français</option>
        </select>
      </div>

      {/* ── New Sections ── */}
      <AboutSection />
      <ServicesSection />
      <StatsSection />
      <TestimonialsSection />
      <LocationsSection />
      <Footer />
    </>
  );
}
