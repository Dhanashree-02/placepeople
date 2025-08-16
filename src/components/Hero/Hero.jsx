import React from "react";
import { FaArrowRight } from "react-icons/fa";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.badge}>Creative Agency</span>
          <h1>We design brands and build modern websites.</h1>
          <p>
            From strategy to pixels, we craft clear, conversion-focused
            experiences for ambitious businesses.
          </p>
          <div className={styles.actions}>
            <a href="#contact" className={`${styles.btn} ${styles.primary}`}>
              Start a Project <FaArrowRight className={styles.icon} />
            </a>
            <a href="#work" className={`${styles.btn} ${styles.secondary}`}>
              See our work
            </a>
          </div>
          <div className={styles.kpis}>
            <div className={styles.kpi}>
              <small>Projects</small>
              <b>150+</b>
            </div>
            <div className={styles.kpi}>
              <small>Avg. Rating</small>
              <b>4.9/5</b>
            </div>
            <div className={styles.kpi}>
              <small>Years</small>
              <b>6+</b>
            </div>
          </div>
        </div>

        <div className={styles.media}>
          <img src="/images/hero.jfif" alt="Showcase" loading="eager" />
        </div>
      </div>
    </section>
  );
}
 