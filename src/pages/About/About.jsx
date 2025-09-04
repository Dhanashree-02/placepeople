import React, { useState, useEffect } from "react";
import styles from "./About.module.css";
import { FaLightbulb, FaHandshake, FaBolt, FaGlobeAmericas, FaUsers, FaHistory, FaMedal } from "react-icons/fa";

export default function About() {
  const [isVisible, setIsVisible] = useState({
    story: false,
    mission: false,
    vision: false,
    values: false,
    team: false
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['story', 'mission', 'vision', 'values', 'team'];
      
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const position = element.getBoundingClientRect();
          if (position.top < window.innerHeight * 0.75) {
            setIsVisible(prev => ({ ...prev, [section]: true }));
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on initial load
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="about" className={styles.aboutSection}>
      <div className={styles.shapeDivider}>
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className={styles.shapeFill}></path>
        </svg>
      </div>
      
      <div className="container">
        {/* Section Header */}
        <div className={styles.sectionHead}>
          <div className={styles.title}>
            <span className={styles.badge}>Who we are</span>
            <h2>About <span className={styles.highlight}>PlacePeople</span></h2>
            <div className={styles.underline}></div>
          </div>
        </div>

        {/* Our Story Section */}
        <div id="story" className={`${styles.storySection} ${isVisible.story ? styles.visible : ''}`}>
          <div className={styles.grid}>
            <div className={styles.card}>
              <h3>Strategy, Design & Development — <span className={styles.highlight}>under one roof</span>.</h3>
              <p>
                We help businesses define their voice, design beautiful brand
                systems, and ship high-performing websites. Clear process.
                Measurable results. A partner that grows with you.
              </p>
              <ul className={styles.list}>
                <li><span className={styles.checkmark}>✓</span> Brand identity & guidelines</li>
                <li><span className={styles.checkmark}>✓</span> Website design & development</li>
                <li><span className={styles.checkmark}>✓</span> SEO & performance optimization</li>
                <li><span className={styles.checkmark}>✓</span> Digital marketing & growth strategies</li>
                <li><span className={styles.checkmark}>✓</span> Custom web applications</li>
              </ul>
              <button className={styles.ctaButton}>Learn More</button>
            </div>

            <div className={styles.imageCard}>
              <div className={styles.imageWrapper}>
                <img src="/images/about.jfif" alt="About PlacePeople" />
                <div className={styles.imageBadge}>
                  <span>10+</span>
                  <small>Years Experience</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values Section */}
        <div className={styles.mvvSection}>
          <div id="mission" className={`${styles.infoBox} ${isVisible.mission ? styles.visible : ''}`}>
            <div className={styles.iconWrapper}>
              <FaUsers className={styles.icon} />
            </div>
            <h3>Our Mission</h3>
            <p>
              To empower brands with innovative digital solutions that combine
              creativity, strategy, and technology—helping them achieve lasting
              impact in their respective markets and create meaningful connections with their audience.
            </p>
          </div>
          
          <div id="vision" className={`${styles.infoBox} ${isVisible.vision ? styles.visible : ''}`}>
            <div className={styles.iconWrapper}>
              <FaGlobeAmericas className={styles.icon} />
            </div>
            <h3>Our Vision</h3>
            <p>
              To become a global leader in creating meaningful online
              experiences that connect people and businesses worldwide, setting new standards for digital excellence and innovation in the industry.
            </p>
          </div>
          
          <div id="values" className={`${styles.infoBox} ${isVisible.values ? styles.visible : ''}`}>
            <div className={styles.iconWrapper}>
              <FaMedal className={styles.icon} />
            </div>
            <h3>Our Values</h3>
            <ul className={styles.valuesList}>
              <li><FaLightbulb className={styles.valueIcon} /> <span>Innovation & Creativity</span></li>
              <li><FaHandshake className={styles.valueIcon} /> <span>Transparency & Trust</span></li>
              <li><FaBolt className={styles.valueIcon} /> <span>Speed & Efficiency</span></li>
              <li><FaGlobeAmericas className={styles.valueIcon} /> <span>Impact & Sustainability</span></li>
            </ul>
          </div>
        </div>
        
        {/* Our History Timeline */}
        <div id="team" className={`${styles.timelineSection} ${isVisible.team ? styles.visible : ''}`}>
          <div className={styles.sectionTitle}>
            <h3>Our Journey</h3>
            <div className={styles.underline}></div>
          </div>
          
          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineIcon}>
                <FaHistory />
              </div>
              <div className={styles.timelineContent}>
                <h4>2012</h4>
                <p>Founded as a small design studio with a team of 3 passionate designers</p>
              </div>
            </div>
            
            <div className={styles.timelineItem}>
              <div className={styles.timelineIcon}>
                <FaUsers />
              </div>
              <div className={styles.timelineContent}>
                <h4>2015</h4>
                <p>Expanded services to include full-stack web development and digital marketing</p>
              </div>
            </div>
            
            <div className={styles.timelineItem}>
              <div className={styles.timelineIcon}>
                <FaGlobeAmericas />
              </div>
              <div className={styles.timelineContent}>
                <h4>2018</h4>
                <p>Opened our second office and began serving international clients</p>
              </div>
            </div>
            
            <div className={styles.timelineItem}>
              <div className={styles.timelineIcon}>
                <FaMedal />
              </div>
              <div className={styles.timelineContent}>
                <h4>2023</h4>
                <p>Recognized as one of the top digital agencies with over 500 successful projects</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className={styles.bottomShapeDivider}>
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className={styles.shapeFill}></path>
        </svg>
      </div>
    </section>
  );
}
