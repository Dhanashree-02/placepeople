import React, { useState, useEffect } from "react";
import styles from "./Contact.module.css";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaTwitter,
  FaInstagram,
  FaCheck,
  FaPaperPlane
} from "react-icons/fa";

export default function Contact() {
  const [status, setStatus] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    budget: "",
    message: ""
  });
  const [isVisible, setIsVisible] = useState({
    header: false,
    info: false,
    form: false,
    map: false
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["header", "info", "form", "map"];
      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const position = element.getBoundingClientRect();
          if (position.top < window.innerHeight * 0.75) {
            setIsVisible((prev) => ({ ...prev, [section]: true }));
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const submit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      setStatus({
        success: true,
        message: "Thanks! We'll be in touch shortly."
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        projectType: "",
        budget: "",
        message: ""
      });
    }, 600);
  };

  return (
    <section className={styles.contactPage}>
      {/* Shape Divider Top */}
      <div className={styles.shapeDividerTop}>
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className={styles.shapeFill}
          ></path>
        </svg>
      </div>

      <div className={styles.container}>
        {/* Heading */}
        <div
          id="header"
          className={`${styles.sectionHeader} ${
            isVisible.header ? styles.visible : ""
          }`}
        >
          <span className={styles.badge}>Let's talk</span>
          <h1>
            Get in <span className={styles.highlight}>Touch</span>
          </h1>
          <div className={styles.underline}></div>
          <p>
            Have a project in mind? Let's build something amazing together. Fill
            out the form or reach us directly through the info below.
          </p>
        </div>

        <div className={styles.contactGrid}>
          {/* Left Side - Info */}
          <div
            id="info"
            className={`${styles.infoCard} ${
              isVisible.info ? styles.visible : ""
            }`}
          >
            <h3>Contact Information</h3>
            <p>
              Whether you're looking to start a new project, collaborate, or
              just say hello — we'd love to hear from you.
            </p>

            <div className={styles.contactInfo}>
              <div className={styles.infoItem}>
                <div className={styles.iconBox}>
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4>Our Location</h4>
                  <p>Mumbai, Maharashtra, India</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconBox}>
                  <FaEnvelope />
                </div>
                <div>
                  <h4>Email Us</h4>
                  <p>support@placepeople.in</p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconBox}>
                  <FaPhone />
                </div>
                <div>
                  <h4>Call Us</h4>
                  <p>+91 91234 56789</p>
                </div>
              </div>
            </div>

            <div className={styles.socials}>
              <h4>Connect With Us</h4>
              <div className={styles.socialIcons}>
                <a href="#" className={styles.socialIcon}>
                  <FaLinkedin />
                </a>
                <a href="#" className={styles.socialIcon}>
                  <FaTwitter />
                </a>
                <a href="#" className={styles.socialIcon}>
                  <FaInstagram />
                </a>
              </div>
            </div>

            <div className={styles.businessHours}>
              <h4>Business Hours</h4>
              <p>Monday - Friday: 9:30 AM - 6:30 PM</p>
              <p>Saturday: 10:00 AM - 3:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>

          {/* Right Side - Form */}
          <div
            id="form"
            className={`${styles.formCard} ${
              isVisible.form ? styles.visible : ""
            }`}
          >
            <h3>Send Us a Message</h3>
            <form onSubmit={submit}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    className={styles.input}
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Rahul Sharma"
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    className={styles.input}
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="rahul.sharma@example.com"
                    required
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    className={styles.input}
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 91234 56789"
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="company">Company</label>
                  <input
                    id="company"
                    className={styles.input}
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Tata Consultancy Services"
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="projectType">Project Type</label>
                  <select
                    id="projectType"
                    className={styles.input}
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                  >
                    <option value="">Select project type</option>
                    <option value="web">Website Development</option>
                    <option value="app">Mobile App</option>
                    <option value="seo">SEO & Marketing</option>
                    <option value="branding">Branding</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="budget">Budget</label>
                  <input
                    id="budget"
                    className={styles.input}
                    type="text"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    placeholder="₹ 50,000 - ₹ 2,00,000"
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  className={styles.textarea}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  required
                />
              </div>

              <div className={styles.formFooter}>
                <button className={styles.submitBtn} type="submit">
                  <span>Send Message</span>
                  <FaPaperPlane />
                </button>
                {status && (
                  <div className={styles.statusMessage}>
                    <FaCheck className={styles.statusIcon} />
                    <span>{status.message}</span>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div
          id="map"
          className={`${styles.mapSection} ${
            isVisible.map ? styles.visible : ""
          }`}
        >
          <h3>Find Us</h3>
          <div className={styles.mapContainer}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609907234!2d72.74109920673825!3d19.082197839686236!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c630d0a6d7c1%3A0xdea7f1e5b0e5e7b6!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1635835233582!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Office Location"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Shape Divider Bottom */}
      <div className={styles.shapeDividerBottom}>
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            className={styles.shapeFill}
          ></path>
        </svg>
      </div>
    </section>
  );
}
