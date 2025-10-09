import React, { useState, useEffect } from "react";
import styles from "./About.module.css";
import { motion } from "framer-motion";
import {
  FaLightbulb,
  FaHandshake,
  FaBolt,
  FaGlobeAmericas,
  FaUsers,
  FaHistory,
  FaMedal,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function About() {
  const [isVisible, setIsVisible] = useState({
    story: false,
    mission: false,
    vision: false,
    values: false,
    team: false,
  });

  const heroData = {
    title: "Discover Who We Are",
    subtitle:
      "At PlaceSmartPeople, we blend creativity, strategy, and technology to deliver innovative digital solutions that drive business success.",
    primaryCta: "Get in Touch",
  };

  // Scroll animation visibility
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["story", "mission", "vision", "values", "team"];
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

  return (
    <section id="about" className={styles.aboutSection}>
      {/* ========== HERO SECTION ========== */}
      <section className={styles.hero}>
        <div className={styles.overlay}></div>

        <div className={styles.container}>
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={styles.title}
          >
            {heroData.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className={styles.subtitle}
          >
            {heroData.subtitle}
          </motion.p>

          <motion.div
            className={styles.buttons}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Link to="/contact" className={styles.ctaPrimary}>
              {heroData.primaryCta}
            </Link>
          </motion.div>
        </div>

        {/* Floating shapes */}
        <motion.div
          className={styles.floatingShapes}
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <div className={styles.circle}></div>
          <div className={styles.triangle}></div>
          <div className={styles.square}></div>
        </motion.div>
      </section>

      {/* ========== ABOUT SECTION ========== */}
      <div className="container">
        <div className={styles.sectionHead}>
          <h2>
            <span className={styles.blackText}>About</span>{" "}
            <span className={styles.highlight}>Us</span>
          </h2>
          <div className={styles.underline}></div>
        </div>

        {/* Our Story */}
        <div
          id="story"
          className={`${styles.storySection} ${
            isVisible.story ? styles.visible : ""
          }`}
        >
          <div className={styles.grid}>
            <div className={styles.card}>
              <h3>
                Strategy, Design & Development —{" "}
                <span className={styles.highlight}>under one roof</span>.
              </h3>
              <p>
                We help businesses define their voice, design beautiful brand
                systems, and ship high-performing websites. Clear process.
                Measurable results. A partner that grows with you.
              </p>
              <ul className={styles.list}>
                <li>
                  <span className={styles.checkmark}>✓</span> Brand identity &
                  guidelines
                </li>
                <li>
                  <span className={styles.checkmark}>✓</span> Website design &
                  development
                </li>
                <li>
                  <span className={styles.checkmark}>✓</span> SEO & performance
                  optimization
                </li>
                <li>
                  <span className={styles.checkmark}>✓</span> Digital marketing
                  & growth strategies
                </li>
                <li>
                  <span className={styles.checkmark}>✓</span> Custom web
                  applications
                </li>
              </ul>
              <button className={styles.ctaButton}>Learn More</button>
            </div>

            <div className={styles.imageCard}>
              <div className={styles.imageWrapper}>
                <img src="/images/work-1.jpg" alt="About PlaceSmartPeople" />
                <div className={styles.imageBadge}>
                  <span>10+</span>
                  <small>Years Experience</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission / Vision / Values */}
        <div className={styles.mvvSection}>
          <div
            id="mission"
            className={`${styles.infoBox} ${
              isVisible.mission ? styles.visible : ""
            }`}
          >
            <div className={styles.iconWrapper}>
              <FaUsers className={styles.icon} />
            </div>
            <h3>Our Mission</h3>
            <p>
              To empower brands with innovative digital solutions that combine
              creativity, strategy, and technology—helping them achieve lasting
              impact and meaningful connections with their audience.
            </p>
          </div>

          <div
            id="vision"
            className={`${styles.infoBox} ${
              isVisible.vision ? styles.visible : ""
            }`}
          >
            <div className={styles.iconWrapper}>
              <FaGlobeAmericas className={styles.icon} />
            </div>
            <h3>Our Vision</h3>
            <p>
              To become a global leader in creating meaningful online
              experiences that connect people and businesses worldwide, setting
              new standards for digital excellence.
            </p>
          </div>

          <div
            id="values"
            className={`${styles.infoBox} ${
              isVisible.values ? styles.visible : ""
            }`}
          >
            <div className={styles.iconWrapper}>
              <FaMedal className={styles.icon} />
            </div>
            <h3>Our Values</h3>
            <ul className={styles.valuesList}>
              <li>
                <FaLightbulb className={styles.valueIcon} /> Innovation &
                Creativity
              </li>
              <li>
                <FaHandshake className={styles.valueIcon} /> Transparency &
                Trust
              </li>
              <li>
                <FaBolt className={styles.valueIcon} /> Speed & Efficiency
              </li>
              <li>
                <FaGlobeAmericas className={styles.valueIcon} /> Impact &
                Sustainability
              </li>
            </ul>
          </div>
        </div>

        {/* Timeline Section */}
        <div
          id="team"
          className={`${styles.timelineSection} ${
            isVisible.team ? styles.visible : ""
          }`}
        >
          <div className={styles.sectionHead}>
            <h2>
              <span className={styles.blackText}>Our</span>{" "}
              <span className={styles.highlight}>Journey</span>
            </h2>
            <div className={styles.underline}></div>
          </div>

          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineIcon}>
                <FaHistory />
              </div>
              <div className={styles.timelineContent}>
                <h4>2012</h4>
                <p>
                  Founded as a small design studio with a team of 3 passionate
                  designers.
                </p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineIcon}>
                <FaUsers />
              </div>
              <div className={styles.timelineContent}>
                <h4>2015</h4>
                <p>
                  Expanded services to include full-stack web development and
                  digital marketing.
                </p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineIcon}>
                <FaGlobeAmericas />
              </div>
              <div className={styles.timelineContent}>
                <h4>2018</h4>
                <p>
                  Opened our second office and began serving international
                  clients.
                </p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineIcon}>
                <FaMedal />
              </div>
              <div className={styles.timelineContent}>
                <h4>2023</h4>
                <p>
                  Recognized as one of the top digital agencies with over 500
                  successful projects.
                </p>
              </div>
            </div>

                 


          </div>
        </div>

        
      </div>

<section
  id="cta"
  className={`${styles.cta} ${isVisible.cta ? styles.visible : ""}`}
>
  <div className={styles.ctaContent}>
    <h2>Join Us in Shaping the Future of Digital Innovation 💡</h2>
    <p>
      We’re passionate about building brands, empowering businesses, and driving growth through technology and creativity.
      Let’s collaborate to turn your vision into reality.
    </p>
    <div className={styles.ctaButtons}>
      <Link to="/contact">
        <button className={styles.primaryBtn}>Get in Touch</button>
      </Link>
      <Link to="/work">
        <button className={styles.secondaryBtn}>Explore Our Work</button>
      </Link>
    </div>
  </div>
</section>


    </section>
  );
}
