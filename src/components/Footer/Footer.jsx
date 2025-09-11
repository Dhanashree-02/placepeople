import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
  FaArrowRight
} from 'react-icons/fa';
import "./Footer.css";

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <footer className={`site-footer ${isVisible ? 'visible' : ''}`}>
      <div className="footer-shape-divider">
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="shape-fill"
          ></path>
        </svg>
      </div>

      <div className="footer-content">
        <div className="container footer-grid">
          {/* About Section */}
          <div className="footer-about">
            <div className="brand brand--footer">
              <div className="logo-shape"></div>
              <span>
                Place<span className="highlight">People</span>
              </span>
            </div>
            <p className="footer-description">
              PlacePeople is your trusted partner in <strong>recruitment, staffing, HR consulting, training, and career counseling</strong>. 
              We connect talent with opportunities and help businesses grow with the right people.
            </p>
            <div className="newsletter">
              <h5>Stay Updated</h5>
              <div className="newsletter-form">
                <input type="email" placeholder="Your email" />
                <button type="submit">
                  <FaArrowRight />
                </button>
              </div>
            </div>
            <div className="socials">
              <a href="#" aria-label="Facebook" className="social-icon">
                <FaFacebookF />
              </a>
              <a href="#" aria-label="Instagram" className="social-icon">
                <FaInstagram />
              </a>
              <a href="#" aria-label="Twitter" className="social-icon">
                <FaTwitter />
              </a>
              <a href="#" aria-label="LinkedIn" className="social-icon">
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/work">Work</Link>
              </li>
              <li>
                <Link to="/careers">Careers</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              <li>
                <Link to="/services">Recruitment</Link>
              </li>
              <li>
                <Link to="/services">Staffing Solutions</Link>
              </li>
              <li>
                <Link to="/services">HR Consulting</Link>
              </li>
              <li>
                <Link to="/services">Corporate Training</Link>
              </li>
              <li>
                <Link to="/services">Career Counseling</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h4>Get in Touch</h4>
            <ul className="contact-info">
              <li>
                <FaMapMarkerAlt className="contact-icon" />
                <span>Pune, Maharashtra, India</span>
              </li>
              <li>
                <FaEnvelope className="contact-icon" />
                <a href="mailto:hr@placepeople.in">hr@placepeople.in</a>
              </li>
              <li>
                <FaPhone className="contact-icon" />
                <a href="tel:+919876543210">+91 98765 43210</a>
              </li>
            </ul>
            <Link to="/contact" className="btn btn-primary">
              Partner With Us <FaArrowRight className="btn-icon" />
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <small>
              © {new Date().getFullYear()} PlacePeople. All rights reserved.
            </small>
            <div className="footer-legal">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
