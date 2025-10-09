import React, { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Work.module.css";
import WhyChoose from "../WhyChoose/WhyChoose";

// Hero content
const heroData = {
  title: "Showcasing Our Expertise",
  subtitle: "Innovative design and development solutions across multiple industries",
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

// Company info
const companyInfo = {
  name: "SmartMatrix Digital Services Pvt. Ltd.",
  description: "We are a full-service digital solutions company delivering innovative web, mobile, and software products. Our team excels in UI/UX design, development, and digital transformation for clients across industries.",
  highlights: [
    "Over 50 successful projects delivered",
    "Specialists in web and mobile applications",
    "24/7 client support and agile development",
    "Innovative solutions tailored to your business needs"
  ]
};

export default function Work() {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.overlay}></div>
        <div className={styles.container}>
          <h1 className={styles.title}>{heroData.title}</h1>
          <p className={styles.subtitle}>{heroData.subtitle}</p>
          <div className={styles.buttons}>
            <a href="#contact" className={styles.ctaPrimary}>Get a Quote</a>
            <a href="#work" className={styles.ctaSecondary}>View Our Work</a>
          </div>
        </div>
        <div className={styles.floatingShapes}>
          <div className={styles.circle}></div>
          <div className={styles.triangle}></div>
          <div className={styles.square}></div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className={styles.work}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Projects</h2>
          <div className={styles.grid}>
            {items.map((item, i) => (
              <div className={styles.card} key={i} onClick={() => setSelected(item)}>
                <img src={item.src} alt={item.title} />
                <div className={styles.cardOverlay}>
                  <h4>{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <WhyChoose />

      {/* CTA Section */}
      <section id="cta" className={styles.ctaSection}>
        <div className={styles.ctaHeader}>
          <h2>Partner with <span className={styles.highlight}>PlaceSmartPeople</span> for Growth</h2>
          <div className={styles.underline}></div>
        </div>
        <div className={styles.ctaContent}>
          <p>
            Let's work together to create innovative digital solutions that drive real results.
            Our team ensures seamless execution, agile development, and measurable outcomes for your business.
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
