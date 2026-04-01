import React from "react";
import "./Footer.css";
import { FaLinkedin, FaInstagram, FaTwitter, FaGithub } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();

  const handleAdminAccess = (e) => {
    if (e.ctrlKey) {
      navigate("/admin/login");
    }
  };

  return (
    <footer className="footer">
      <div className="footer-content">

        {/* Thin divider */}
        <div className="footer-divider"></div>

        {/* Main columns */}
        <div className="footer-grid">

          {/* BRAND */}
          <div className="footer-col brand-col">
            <div className="footer-brand" onClick={handleAdminAccess}>
              <h2 className="footer-logo">Siffrum</h2>
            </div>

            <p className="footer-tagline">
              A digital product studio building scalable, beautiful, and
              high-performance experiences for the modern web.
            </p>
            <p className="footer-microtext">
              Designed in India • Built for the world
            </p>
          </div>

          {/* COMPANY */}
          <div className="footer-col">
            <h3>Company</h3>
            <a href="/projects">Projects</a>
            <a href="/about">About</a>
            <a href="/insights">Insights</a>
            <a href="/contact">Contact</a>
          </div>

          {/* SERVICES */}
          <div className="footer-col">
            <h3>Services</h3>
            <a href="#">Web Development</a>
            <a href="#">Responsive Design</a>
            <a href="#">Product Engineering</a>
            <a href="#">React & Node Solutions</a>
            <a href="#">UI/UX & Branding</a>
          </div>

          {/* CONTACTS */}
          <div className="footer-col">
            <h3>Contacts</h3>
            <p className="contact-item">📍 India</p>
            <p className="contact-item">📞 +91 912047545</p>
            <p className="contact-item">✉️ hello@siffrum.com</p>

            <h3 className="career-title">Careers</h3>
            <p className="career-email">careers@siffrum.com</p>
          </div>
        </div>

        {/* Bottom row */}
        <div className="footer-bottom-row">
          <p className="footer-copyright">
            © {currentYear} Siffrum. All rights reserved.
          </p>

          <div className="footer-socials">
            <a
              href="https://www.linkedin.com/company/siffrum/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="social-icon" />
            </a>
            <a
              href="https://www.instagram.com/lifeinsiffrum/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram className="social-icon" />
            </a>
            <a
              href="https://twitter.com/siffrum"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTwitter className="social-icon" />
            </a>
            <a
              href="https://github.com/siffrum"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="social-icon" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;