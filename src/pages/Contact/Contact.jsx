import React, { useState } from "react";
import styles from "./Contact.module.css";

export default function Contact() {
  const [status, setStatus] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    setTimeout(() => setStatus("✅ Thanks! We’ll be in touch shortly."), 600);
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        {/* Heading */}
        <div className={styles.sectionHead}>
          <div className={styles.title}>
            <span className={styles.badge}>Let’s talk</span>
            <h2>Contact Us</h2>
            <p>
              Have a project in mind? Let’s build something amazing together.
              Fill out the form or reach us directly through the info below.
            </p>
          </div>
        </div>

        <div className={styles.grid}>
          {/* Left Side - Info */}
          <div className={styles.infoCard}>
            <h3>Get in Touch</h3>
            <p>
              Whether you’re looking to start a new project, collaborate, or just say hello —
              we’d love to hear from you.
            </p>
            <ul>
              <li>
                📍 <strong>Office:</strong> Pune, Maharashtra, India
              </li>
              <li>
                📧 <strong>Email:</strong> hello@yourcompany.com
              </li>
              <li>
                📞 <strong>Phone:</strong> +91 98765 43210
              </li>
            </ul>
            <div className={styles.socials}>
              <a href="#">🌐 LinkedIn</a>
              <a href="#">🐦 Twitter</a>
              <a href="#">📸 Instagram</a>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className={styles.formCard}>
            <form onSubmit={submit}>
              <input className={styles.input} type="text" name="name" placeholder="Full name" required />
              <input className={styles.input} type="email" name="email" placeholder="Email address" required />
              <input className={styles.input} type="tel" name="phone" placeholder="Phone number" />
              <input className={styles.input} type="text" name="company" placeholder="Company" />
              <select className={styles.input} name="projectType">
                <option value="">Select project type</option>
                <option value="web">Website Development</option>
                <option value="app">Mobile App</option>
                <option value="seo">SEO & Marketing</option>
                <option value="branding">Branding</option>
              </select>
              <input className={styles.input} type="text" name="budget" placeholder="Budget (₹ / $)" />
              <textarea className={styles.textarea} name="message" placeholder="Tell us about your project..." required />
              <div className={styles.formFooter}>
                <button className={styles.btn} type="submit">Send message</button>
                {status && <small className={styles.success}>{status}</small>}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
  