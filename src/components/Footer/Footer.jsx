import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaMapMarkerAlt, FaEnvelope, FaPhone, FaArrowRight } from 'react-icons/fa';
import "./Footer.css"; 

export default function Footer(){
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
  }, []);
  
  return (
    <footer className={`site-footer ${isVisible ? 'visible' : ''}`}>
      <div className="footer-shape-divider">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
        </svg>
      </div>
      
      <div className="footer-content">
        <div className="container footer-grid">
          <div className="footer-about">
            <div className="brand brand--footer">
              <div className="logo-shape"></div>
              <span>Place<span className="highlight">People</span></span>
            </div>
            <p className="footer-description">We design brands and build modern websites that convert. Strategy → Design → Development.</p>
            <div className="newsletter">
              <h5>Subscribe to our newsletter</h5>
              <div className="newsletter-form">
                <input type="email" placeholder="Your email" />
                <button type="submit"><FaArrowRight /></button>
              </div>
            </div>
            <div className="socials">
              <a href="#" aria-label="Facebook" className="social-icon"><FaFacebookF/></a>
              <a href="#" aria-label="Instagram" className="social-icon"><FaInstagram/></a>
              <a href="#" aria-label="Twitter" className="social-icon"><FaTwitter/></a>
              <a href="#" aria-label="LinkedIn" className="social-icon"><FaLinkedinIn/></a>
            </div>
          </div>
          
          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/work">Our Work</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              <li><Link to="/services/branding">Branding & Identity</Link></li>
              <li><Link to="/services/web-design">Web Design</Link></li>
              <li><Link to="/services/development">Development</Link></li>
              <li><Link to="/services/marketing">Digital Marketing</Link></li>
              <li><Link to="/services/seo">SEO & Growth</Link></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h4>Get in touch</h4>
            <ul className="contact-info">
              <li>
                <FaMapMarkerAlt className="contact-icon" />
                <span>123 Design Street, Creative City, 12345</span>
              </li>
              <li>
                <FaEnvelope className="contact-icon" />
                <a href="mailto:hello@placepeople.studio">hello@placepeople.studio</a>
              </li>
              <li>
                <FaPhone className="contact-icon" />
                <a href="tel:+919000000000">+91 90000 00000</a>
              </li>
            </ul>
            <Link to="/contact" className="btn btn-primary">
              Start a Project <FaArrowRight className="btn-icon" />
            </Link>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <small>© {new Date().getFullYear()} PlacePeople Studio. All rights reserved.</small>
            <div className="footer-legal">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}