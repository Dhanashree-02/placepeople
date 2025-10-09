import React, { useState } from "react";
import styles from "./Work.module.css";
import { motion } from "framer-motion";
import WhyChoose from "../WhyChoose/WhyChoose";

// Hero content
const heroData = {
  title: "Transforming Ideas Into Digital Experiences",
  subtitle: "We craft stunning websites, apps, and platforms that empower businesses to grow and succeed.",
  primaryCta: "Get a Free Consultation",
  secondaryCta: "Explore Our Work"
};


// Work items
const items = [
  { src: "/images/work-1.jpg", title: "E-commerce Redesign", details: "Full redesign of an e-commerce platform including UI/UX improvements and backend optimization." },
  { src: "/images/work-2.jpg", title: "SaaS Marketing Site", details: "Developed a responsive marketing site with conversion optimization for a SaaS company." },
  { src: "/images/work-3.png", title: "Fintech Dashboard", details: "Created an interactive dashboard for financial data visualization and reporting." },
  { src: "/images/work-4.png", title: "Healthcare Portal", details: "Designed and implemented a patient portal with secure data management." },
  { src: "/images/work-5.webp", title: "Travel Booking App", details: "Mobile-first travel booking platform with advanced search and payment integration." },
  { src: "/images/work-6.webp", title: "Real Estate Platform", details: "Full-stack platform for real estate listings, user dashboards, and analytics." },
  { src: "/images/work-7.jpg", title: "Food Delivery Website", details: "Created a full-stack food ordering platform with real-time delivery tracking." },
  { src: "/images/work-8.jfif", title: "Education LMS", details: "Developed a learning management system for online courses and student tracking." },
];

export default function Work() {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      {/* Hero Section */}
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
      <a href="/contact" className={styles.ctaPrimary}>
        {heroData.primaryCta}
      </a>

    </motion.div>
  </div>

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


      {/* Work Section */}
      <section id="work" className={styles.work}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Our <span className={styles.highlight}>Projects</span></h2>
            <div className={styles.underline}></div>
          </div>
         
         <div className={styles.grid}>
  {items.map((item, i) => (
    <div
      className={styles.card}
      key={i}
      onClick={() => setSelected(item)} // Entire card clickable
    >
      <img src={item.src} alt={item.title} />
      <div className={styles.cardOverlay}>
        <h4>{item.title}</h4>
        <p className={styles.cardDesc}>{item.details.substring(0, 60)}...</p>
        <button
          className={styles.cardBtn}
          onClick={(e) => {
            e.stopPropagation(); // Prevent card's onClick from firing twice
            setSelected(item);
          }}
        >
          View Details
        </button>
      </div>
    </div>
  ))}
</div>

        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChoose />

      {/* Modal */}
      {selected && (
        <div className={styles.modalBackdrop} onClick={() => setSelected(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3>{selected.title}</h3>
            <p>{selected.details}</p>
            <button onClick={() => setSelected(null)} className={styles.closeBtn}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
