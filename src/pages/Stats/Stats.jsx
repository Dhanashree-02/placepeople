import styles from "./Stats.module.css";

export default function Stats() {
  return (
    <section className={styles.stats}>
      <div className={styles.container}>
        {/* Heading + Subheading */}
        <div className={styles.heading}>
          <h2>Our Impact in Numbers</h2>
          <p>
            We’ve been building digital experiences that drive growth and trust.  
            Here’s a quick look at the milestones we’ve achieved together.
          </p>
        </div>

        {/* Stats Card */}
        <div className={styles.card}>
          <div className={styles.grid}>
            <div className={styles.kpi}>
              <b>250+</b>
              <small>Projects Delivered</small>
            </div>
            <div className={styles.kpi}>
              <b>120+</b>
              <small>Happy Clients</small>
            </div>
            <div className={styles.kpi}>
              <b>8+</b>
              <small>Years of Experience</small>
            </div>
            <div className={styles.kpi}>
              <b>15+</b>
              <small>Team Members</small>
            </div>
            <div className={styles.kpi}>
              <b>98%</b>
              <small>Client Satisfaction</small>
            </div>
            <div className={styles.kpi}>
              <b>10+</b>
              <small>Industries Served</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
