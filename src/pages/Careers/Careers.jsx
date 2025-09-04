import React, { useState, useEffect } from "react";
import styles from "./Careers.module.css";
import { FaBriefcase, FaMapMarkerAlt, FaClock, FaLaptopCode, FaPalette, FaChartLine, FaLightbulb, FaUsers, FaLaptop, FaHeartbeat } from "react-icons/fa";

export default function Careers() {
  const [isVisible, setIsVisible] = useState({
    hero: false,
    jobs: false,
    culture: false,
    cta: false
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'jobs', 'culture', 'cta'];
      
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

  const jobs = [
    { 
      title: "Frontend Developer", 
      type: "Full-time", 
      location: "Remote", 
      desc: "Build responsive, high-performance web applications using React, Vue, and modern JavaScript frameworks.",
      icon: <FaLaptopCode />,
      skills: ["React", "JavaScript", "CSS", "Responsive Design"]
    },
    { 
      title: "UI/UX Designer", 
      type: "Full-time", 
      location: "Mumbai, India", 
      desc: "Design beautiful user interfaces and engaging experiences that delight users and drive business results.",
      icon: <FaPalette />,
      skills: ["Figma", "Adobe XD", "User Research", "Prototyping"]
    },
    { 
      title: "Digital Marketing Specialist", 
      type: "Part-time", 
      location: "Remote", 
      desc: "Drive campaigns, manage SEO, and boost brand growth through innovative digital marketing strategies.",
      icon: <FaChartLine />,
      skills: ["SEO", "Content Marketing", "Social Media", "Analytics"]
    }
  ];

  const perks = [
    { title: "Flexible Work", icon: <FaLaptop />, desc: "Work from anywhere with flexible hours" },
    { title: "Learning & Growth", icon: <FaLightbulb />, desc: "Continuous learning opportunities and career development" },
    { title: "Team Culture", icon: <FaUsers />, desc: "Collaborative environment with team events and hackathons" },
    { title: "Health Benefits", icon: <FaHeartbeat />, desc: "Comprehensive health and wellness programs" }
  ];

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section id="hero" className={`${styles.hero} ${isVisible.hero ? styles.visible : ''}`}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>Join Our Team</span>
          <h1>Careers at <span className={styles.highlight}>PlacePeople</span></h1>
          <p>Join our team of passionate designers, developers, and strategists to build impactful digital experiences that transform businesses.</p>
          <button className={styles.primaryBtn}>View Open Positions</button>
        </div>
        <div className={styles.shapeDivider}>
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className={styles.shapeFill}></path>
          </svg>
        </div>
      </section>

      {/* Job Openings */}
      <section id="jobs" className={`${styles.jobs} ${isVisible.jobs ? styles.visible : ''}`}>
        <div className={styles.sectionHeader}>
          <h2>Open <span className={styles.highlight}>Positions</span></h2>
          <div className={styles.underline}></div>
          <p>Explore our current openings and find your perfect role</p>
        </div>
        
        <div className={styles.jobGrid}>
          {jobs.map((job, index) => (
            <div className={styles.jobCard} key={index}>
              <div className={styles.jobIcon}>{job.icon}</div>
              <h3>{job.title}</h3>
              <div className={styles.meta}>
                <div><FaClock className={styles.metaIcon} /> <span>{job.type}</span></div>
                <div><FaMapMarkerAlt className={styles.metaIcon} /> <span>{job.location}</span></div>
              </div>
              <p className={styles.jobDesc}>{job.desc}</p>
              <div className={styles.skillTags}>
                {job.skills.map((skill, i) => (
                  <span key={i} className={styles.tag}>{skill}</span>
                ))}
              </div>
              <button className={styles.applyBtn}>Apply Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* Culture / Perks */}
      <section id="culture" className={`${styles.culture} ${isVisible.culture ? styles.visible : ''}`}>
        <div className={styles.sectionHeader}>
          <h2>Life at <span className={styles.highlight}>PlacePeople</span></h2>
          <div className={styles.underline}></div>
          <p>We believe in a culture of creativity, collaboration, and growth</p>
        </div>
        
        <div className={styles.perksGrid}>
          {perks.map((perk, index) => (
            <div className={styles.perkCard} key={index}>
              <div className={styles.perkIcon}>{perk.icon}</div>
              <h3>{perk.title}</h3>
              <p>{perk.desc}</p>
            </div>
          ))}
        </div>
        
        <div className={styles.cultureGallery}>
          <div className={styles.galleryItem}>
            <img src="/images/team-1.jpg" alt="Team collaboration" />
          </div>
          <div className={styles.galleryItem}>
            <img src="/images/team-2.jpg" alt="Office space" />
          </div>
          <div className={styles.galleryItem}>
            <img src="/images/team-3.jpg" alt="Team event" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className={`${styles.cta} ${isVisible.cta ? styles.visible : ''}`}>
        <div className={styles.ctaContent}>
          <h2>Didn't find your role?</h2>
          <p>We're always on the lookout for talented people. Send us your resume and let's connect!</p>
          <div className={styles.ctaActions}>
            <button className={styles.primaryBtn}>Send Resume</button>
            <button className={styles.secondaryBtn}>Contact Us</button>
          </div>
        </div>
      </section>
    </div>
  );
}
