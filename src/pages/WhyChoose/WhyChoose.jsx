import React, { useState, useEffect } from 'react';
import styles from "./WhyChoose.module.css";

export default function WhyChoose() {
  // Example counters
  const [counters] = useState({
    projects: 150,
    clients: 120,
    satisfaction: 4.9,
    experience: 10,
    awards: 15,
  });

  // Handle fade-in animation on scroll
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById('whyChoose');
      if (section) {
        const top = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (top < windowHeight - 100) {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // check on mount

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="whyChoose"
      className={`${styles.whyChooseSection} ${isVisible ? styles.visible : ""}`}
    >
      <div className={styles.sectionHeader}>
        <h2>
          Why <span className={styles.highlight}>Choose Us</span>
        </h2>
        <div className={styles.underline}></div>
      </div>

      <div className={styles.whyChooseContent}>
        {/* Text */}
        <div className={styles.whyChooseText}>
          <p>
            We craft creative, conversion-focused experiences for ambitious businesses. 
            With years of experience, we've helped 150+ clients grow and thrive in their markets.
          </p>
          <p>
            Our team of experts delivers personalized strategies, innovative solutions, and measurable results.
            From startups to established enterprises, we drive success across industries.
          </p>
          <p>
            Partner with us for cutting-edge solutions, seamless execution, and tangible outcomes that elevate your business.
          </p>
        </div>

        {/* Image */}
        <div className={styles.whyChooseImage}>
          <img src="/images/work-3.png" alt="Creative Solutions" />
        </div>
      </div>

      {/* KPI Row */}
      <div className={styles.kpiRow}>
        <div className={styles.kpi}>
          <b>{counters.projects}+</b>
          <small>Projects Completed</small>
        </div>
        <div className={styles.kpi}>
          <b>{counters.clients}+</b>
          <small>Clients Served</small>
        </div>
        <div className={styles.kpi}>
          <b>{counters.satisfaction}/5</b>
          <small>Client Satisfaction</small>
        </div>
        <div className={styles.kpi}>
          <b>{counters.experience}+</b>
          <small>Years Experience</small>
        </div>
        <div className={styles.kpi}>
          <b>{counters.awards}</b>
          <small>Awards Won</small>
        </div>
      </div>
    </section>
  );
}
