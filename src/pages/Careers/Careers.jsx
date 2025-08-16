import styles from "./Careers.module.css";

export default function Careers() {
  const jobs = [
    { title: "Frontend Developer", type: "Full-time", location: "Remote", desc: "Build responsive, high-performance web applications." },
    { title: "UI/UX Designer", type: "Full-time", location: "Mumbai, India", desc: "Design beautiful user interfaces and engaging experiences." },
    { title: "Digital Marketing Specialist", type: "Part-time", location: "Remote", desc: "Drive campaigns, manage SEO, and boost brand growth." }
  ];

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <h1>Careers at PlacePeople</h1>
        <p>Join our team of passionate designers, developers, and strategists to build impactful digital experiences.</p>
      </section>

      {/* Job Openings */}
      <section className={styles.jobs}>
        <h2>Open Positions</h2>
        <div className={styles.jobGrid}>
          {jobs.map((job, index) => (
            <div className={styles.jobCard} key={index}>
              <h3>{job.title}</h3>
              <p className={styles.meta}>
                <span>{job.type}</span> • <span>{job.location}</span>
              </p>
              <p>{job.desc}</p>
              <button className={styles.applyBtn}>Apply Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* Culture / Perks */}
      <section className={styles.culture}>
        <h2>Life at PlacePeople</h2>
        <p>We believe in a culture of creativity, collaboration, and growth. Here’s what you’ll enjoy when you join us:</p>
        <ul>
          <li>Flexible work environment</li>
          <li>Opportunities for learning & upskilling</li>
          <li>Team outings & hackathons</li>
          <li>Health & wellness support</li>
        </ul>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <h2>Didn’t find your role?</h2>
        <p>We’re always on the lookout for talented people. Send us your resume and let’s connect!</p>
        <button className={styles.applyBtn}>Send Resume</button>
      </section>
    </div>
  );
}
