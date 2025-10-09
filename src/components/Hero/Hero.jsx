import React from "react";
import { motion } from "framer-motion";
import styles from "./Hero.module.css";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>

 <div className={styles.container}>
  <motion.h1
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className={styles.title}
  >
    Connecting <span>Top Talent</span> with Great Companies
  </motion.h1>

  <motion.p
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    className={styles.subtitle}
  >
    At <strong>PlaceSmartPeople</strong>, we simplify hiring. Find the right
    candidates quickly and build teams that drive success.
  </motion.p>

  <motion.div
    className={styles.buttons}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.9 }}
  >
    <Link to="/contact" className={styles.ctaPrimary}>
     Get in Touch
    </Link>

  </motion.div>
</div>

      <motion.div
        className={styles.floatingShapes}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <div className={styles.circle}></div>
        <div className={styles.triangle}></div>
        <div className={styles.square}></div>
      </motion.div>
    </section>
  );
}
