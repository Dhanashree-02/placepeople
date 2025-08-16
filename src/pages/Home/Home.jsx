import Hero from "../../components/Hero/Hero";
import styles from "./Home.module.css";
import Testimonials from "../Testimonials/Testimonials";

export default function Home() {
  return (
    <div className={styles.home}>
      
      {/* Hero Section */}
      <Hero />

      {/* Why Choose Us */}
      <section className={styles.section}>
        <h2>Why Choose Us</h2>
        <p>
          We craft creative, conversion-focused experiences for ambitious
          businesses. With years of experience, we’ve helped 150+ clients grow.
        </p>
      </section>

      {/* Services Preview */}
      <section className={styles.sectionAlt}>
        <h2>Our Services</h2>
        <div className={styles.cards}>
          <div className={styles.card}>
            <h3>Web Design</h3>
            <p>Modern, responsive, and user-friendly designs tailored to your brand.</p>
          </div>
          <div className={styles.card}>
            <h3>Development</h3>
            <p>High-performance web apps using the latest technologies.</p>
          </div>
          <div className={styles.card}>
            <h3>Digital Marketing</h3>
            <p>SEO, social media, and growth strategies to boost visibility.</p>
          </div>
        </div>
      </section>

      {/* Work Showcase */}
      <section className={styles.section}>
        <h2>Our Work</h2>
        <p>Take a look at some of the exciting projects we’ve worked on.</p>
        <div className={styles.grid}>
          <div className={styles.workItem}>Project 1</div>
          <div className={styles.workItem}>Project 2</div>
          <div className={styles.workItem}>Project 3</div>
        </div>
      </section>
      <Testimonials />

      {/* Call to Action */}
      <section className={styles.cta}>
        <h2>Let’s Build Something Great Together 🚀</h2>
        <p>
          Ready to take your business to the next level? Get in touch with us
          today and let’s make it happen.
        </p>
        <button className={styles.ctaBtn}>Contact Us</button>
      </section>
    </div>
  );
}
