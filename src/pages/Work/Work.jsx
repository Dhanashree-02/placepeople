import React from "react";
import styles from "./Work.module.css";
import Stats from "../Stats/Stats";

const items = [
  { src: "/images/work-1.jfif", title: "E-commerce Redesign" },
  { src: "/images/work-2.jfif", title: "SaaS Marketing Site" },
  { src: "/images/work-3.jfif", title: "Fintech Dashboard" },
  { src: "/images/work-4.jfif", title: "Healthcare Portal" },
  { src: "/images/work-1.jfif", title: "Travel Booking App" },
  { src: "/images/work-2.jfif", title: "Real Estate Platform" },
  { src: "/images/work-3.jfif", title: "Food Delivery Website" },
  { src: "/images/work-4.jfif", title: "Education LMS" },
];

export default function Work() {
  return (
    <section id="work" className={styles.work}>
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.sectionHead}>
          <div className={styles.title}>
            <span className={styles.badge}>Selected</span>
            <h2>Our Work</h2>
            <p>
              Take a look at some of the projects we’ve designed and developed 
              across industries including fintech, e-commerce, healthcare, real estate, and more.
            </p>
          </div>
          <a href="#contact" className={styles.btn}>
            Request a Quote
          </a>
        </div>

        {/* Work Grid */}
        <div className={styles.grid}>
          {items.map((item, i) => (
            <div className={styles.item} key={i} data-aos="fade-up">
              <img src={item.src} alt={item.title} />
              <div className={styles.overlay}>
                <h4>{item.title}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <Stats />
      </div>
    </section>
  );
}
