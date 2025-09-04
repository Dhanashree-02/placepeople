import { useEffect, useState, useRef } from "react";
import { FaArrowRight, FaChartLine, FaCode, FaPalette } from "react-icons/fa";
import Hero from "../../components/Hero/Hero";
import Testimonials from "../Testimonials/Testimonials";
import styles from "./Home.module.css";

export default function Home() {
  const [isVisible, setIsVisible] = useState({
    whyChoose: false,
    services: false,
    work: false,
    cta: false,
  });

  const [counters, setCounters] = useState({
    projects: 0,
    satisfaction: 0,
    experience: 0,
  });

  const hasAnimated = useRef(false);

  // Counter animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;

            // Animate projects (0 → 150)
            let projectCount = 0;
            const projectInterval = setInterval(() => {
              projectCount += 5;
              if (projectCount >= 150) {
                projectCount = 150;
                clearInterval(projectInterval);
              }
              setCounters((prev) => ({ ...prev, projects: projectCount }));
            }, 30);

            // Animate satisfaction (0 → 4.9)
            let satisfactionCount = 0;
            const satisfactionInterval = setInterval(() => {
              satisfactionCount += 0.1;
              if (satisfactionCount >= 4.9) {
                satisfactionCount = 4.9;
                clearInterval(satisfactionInterval);
              }
              setCounters((prev) => ({
                ...prev,
                satisfaction: parseFloat(satisfactionCount.toFixed(1)),
              }));
            }, 50);

            // Animate experience (0 → 6)
            let experienceCount = 0;
            const experienceInterval = setInterval(() => {
              experienceCount += 1;
              if (experienceCount >= 6) {
                experienceCount = 6;
                clearInterval(experienceInterval);
              }
              setCounters((prev) => ({ ...prev, experience: experienceCount }));
            }, 200);
          }
        });
      },
      { threshold: 0.5 }
    );

    const target = document.querySelector(`.${styles.kpis}`);
    if (target) observer.observe(target);

    return () => observer.disconnect();
  }, []);

  // Scroll animation for sections
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["whyChoose", "services", "work", "cta"];

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const position = element.getBoundingClientRect();
          if (position.top < window.innerHeight * 0.75) {
            setIsVisible((prev) => ({ ...prev, [section]: true }));
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check on initial load

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <Hero />

      {/* Why Choose Us */}
      <section
        id="whyChoose"
        className={`${styles.section} ${styles.whyChooseSection} ${
          isVisible.whyChoose ? styles.visible : ""
        }`}
      >
        <div className={styles.sectionHeader}>
          <h2>
            Why <span className={styles.highlight}>Choose Us</span>
          </h2>
          <div className={styles.underline}></div>
        </div>
        <div className={styles.whyChooseContent}>
          <div className={styles.whyChooseText}>
              <p>
                We craft creative, conversion-focused experiences for ambitious
                businesses. With years of experience, we've helped 150+ clients grow.
              </p>
          
                 {/* KPI Counters */}
      <div className={styles.kpis}>
        <div className={styles.kpi}>
          <b className={styles.counterAnimation}>{counters.projects}+</b>
          <small>Projects Completed</small>
        </div>
        <div className={styles.divider}></div>
        <div className={styles.kpi}>
          <b className={styles.counterAnimation}>{counters.satisfaction}/5</b>
          <small>Client Satisfaction</small>
        </div>
        <div className={styles.divider}></div>
        <div className={styles.kpi}>
          <b className={styles.counterAnimation}>{counters.experience}+</b>
          <small>Years Experience</small>
        </div>
      </div>

          </div>

      
          <div className={styles.whyChooseImage}>
            <img src="/images/pc.jfif" alt="Our Team" />
          </div>
        </div>
      </section>


     

      {/* Services Preview */}
      <section
        id="services"
        className={`${styles.sectionAlt} ${styles.servicesSection} ${
          isVisible.services ? styles.visible : ""
        }`}
      >
        <div className={styles.sectionHeader}>
          <h2>
            Our <span className={styles.highlight}>Services</span>
          </h2>
          <div className={styles.underline}></div>
        </div>
        <div className={styles.cards}>
          <div className={styles.card}>
            <div className={styles.cardIcon}>
              <FaPalette />
            </div>
            <h3>Web Design</h3>
            <p>Modern, responsive, and user-friendly designs tailored to your brand.</p>
            <a href="/services" className={styles.cardLink}>
              Learn more <FaArrowRight className={styles.arrowIcon} />
            </a>
          </div>
          <div className={styles.card}>
            <div className={styles.cardIcon}>
              <FaCode />
            </div>
            <h3>Development</h3>
            <p>High-performance web apps using the latest technologies.</p>
            <a href="/services" className={styles.cardLink}>
              Learn more <FaArrowRight className={styles.arrowIcon} />
            </a>
          </div>
          <div className={styles.card}>
            <div className={styles.cardIcon}>
              <FaChartLine />
            </div>
            <h3>Digital Marketing</h3>
            <p>SEO, social media, and growth strategies to boost visibility.</p>
            <a href="/services" className={styles.cardLink}>
              Learn more <FaArrowRight className={styles.arrowIcon} />
            </a>
          </div>
        </div>
      </section>

      {/* Work Showcase */}
      <section
        id="work"
        className={`${styles.section} ${styles.workSection} ${
          isVisible.work ? styles.visible : ""
        }`}
      >
        <div className={styles.sectionHeader}>
          <h2>
            Our <span className={styles.highlight}>Work</span>
          </h2>
          <div className={styles.underline}></div>
          <p>Take a look at some of the exciting projects we've worked on.</p>
        </div>
        <div className={styles.grid}>
          <div className={styles.workItem}>
            <img src="/images/work-1.jfif" alt="Project 1" />
            <div className={styles.workOverlay}>
              <h3>E-commerce Platform</h3>
              <p>Web Design & Development</p>
              <a href="/work" className={styles.workLink}>View Project</a>
            </div>
          </div>
          <div className={styles.workItem}>
            <img src="/images/work-2.jfif" alt="Project 2" />
            <div className={styles.workOverlay}>
              <h3>Brand Identity</h3>
              <p>Branding & Design</p>
              <a href="/work" className={styles.workLink}>View Project</a>
            </div>
          </div>
          <div className={styles.workItem}>
            <img src="/images/work-3.jfif" alt="Project 3" />
            <div className={styles.workOverlay}>
              <h3>Mobile Application</h3>
              <p>UI/UX & Development</p>
              <a href="/work" className={styles.workLink}>View Project</a>
            </div>
          </div>
        </div>
        <div className={styles.viewAllWork}>
          <a href="/work" className={styles.viewAllBtn}>View All Projects</a>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Call to Action */}
      <section
        id="cta"
        className={`${styles.cta} ${isVisible.cta ? styles.visible : ""}`}
      >
        <div className={styles.ctaContent}>
          <h2>Let's Build Something Great Together 🚀</h2>
          <p>
            Ready to take your business to the next level? Get in touch with us
            today and let's make it happen.
          </p>
          <button className={styles.ctaBtn}>Contact Us</button>
        </div>
      </section>
    </div>
  );
}
