import React from "react";
import styles from "./Testimonials.module.css";

const items = [
  {
    quote:
      "They delivered a stunning website that actually moves our metrics. Clear process, great communication.",
    author: "A. Sharma",
    role: "CMO, FinEdge",
    avatar: "/images/avatar-1.jfif",
  },
  {
    quote:
      "Best agency experience we’ve had — fast, thoughtful and on brand from day one.",
    author: "R. Mehta",
    role: "Founder, Shopster",
    avatar: "/images/avatar-2.jfif",
  },
  {
    quote:
      "The team understood our vision perfectly and executed a flawless user experience. Highly recommend them.",
    author: "S. Iyer",
    role: "Product Manager, HealthPro",
    avatar: "/images/avatar-1.jfif",
  },
  {
    quote:
      "From design to deployment, everything was smooth. They feel like an extension of our own team.",
    author: "K. Patel",
    role: "CTO, EduNova",
    avatar: "/images/avatar-2.jfif",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className="container">
        <div className={styles.sectionHead}>
          <div className={styles.title}>
            <span className={styles.badge}>Kind words</span>
            <h2>Testimonials</h2>
          </div>
        </div>

        <div className={styles.grid}>
          {items.map((t, i) => (
            <div className={styles.card} key={i} data-aos="fade-up">
              <div className={styles.header}>
                <img
                  src={t.avatar}
                  alt={t.author}
                  className={styles.avatar}
                />
                <div>
                  <strong>{t.author}</strong>
                  <br />
                  <small className={styles.role}>{t.role}</small>
                </div>
              </div>
              <p className={styles.quote}>“{t.quote}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
