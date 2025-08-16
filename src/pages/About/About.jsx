import React from "react";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHead}>
          <div className={styles.title}>
            <span className={styles.badge}>Who we are</span>
            <h2>About Us</h2>
          </div>
        </div>

        {/* About Content Grid */}
        <div className={styles.grid}>
          <div className={styles.card} data-aos="fade-right">
            <h3>Strategy, Design & Development — under one roof.</h3>
            <p>
              We help businesses define their voice, design beautiful brand
              systems, and ship high-performing websites. Clear process.
              Measurable results. A partner that grows with you.
            </p>
            <ul className={styles.list}>
              <li>Brand identity & guidelines</li>
              <li>Website design & development</li>
              <li>SEO & performance optimization</li>
              <li>Digital marketing & growth strategies</li>
              <li>Custom web applications</li>
            </ul>
          </div>

          <div className={styles.card} data-aos="fade-left">
            <img src="/images/about.jfif" alt="About" />
          </div>
        </div>

        {/* Extra Sections */}
        <div className={styles.extraContent}>
          <div className={styles.infoBox}>
            <h3>Our Mission</h3>
            <p>
              To empower brands with innovative digital solutions that combine
              creativity, strategy, and technology—helping them achieve lasting
              impact.
            </p>
          </div>
          <div className={styles.infoBox}>
            <h3>Our Vision</h3>
            <p>
              To become a global leader in creating meaningful online
              experiences that connect people and businesses worldwide.
            </p>
          </div>
          <div className={styles.infoBox}>
            <h3>Our Values</h3>
            <ul className={styles.list}>
              <li>💡 Innovation & Creativity</li>
              <li>🤝 Transparency & Trust</li>
              <li>⚡ Speed & Efficiency</li>
              <li>🌍 Impact & Sustainability</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
