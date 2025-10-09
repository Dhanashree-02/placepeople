import { useEffect, useRef, useState } from "react";
import {
  FaArrowRight,
  FaHeartbeat,
  FaCode,
  FaPalette,
  FaBriefcase,
  FaUsers,
  FaLightbulb,
} from "react-icons/fa";
import { Link } from "react-router-dom";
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
    clients: 0,
    awards: 0,
  });

  const hasAnimated = useRef(false);

  // Counter animation when KPIs are visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;

            // Projects
            let projectCount = 0;
            const projectInterval = setInterval(() => {
              projectCount += 5;
              if (projectCount >= 150) {
                projectCount = 150;
                clearInterval(projectInterval);
              }
              setCounters((prev) => ({ ...prev, projects: projectCount }));
            }, 30);

            // Satisfaction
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

            // Experience
            let experienceCount = 0;
            const experienceInterval = setInterval(() => {
              experienceCount += 1;
              if (experienceCount >= 6) {
                experienceCount = 6;
                clearInterval(experienceInterval);
              }
              setCounters((prev) => ({ ...prev, experience: experienceCount }));
            }, 200);

            // Clients
            let clientsCount = 0;
            const clientsInterval = setInterval(() => {
              clientsCount += 2;
              if (clientsCount >= 150) {
                clientsCount = 150;
                clearInterval(clientsInterval);
              }
              setCounters((prev) => ({ ...prev, clients: clientsCount }));
            }, 25);

            // Awards
            let awardsCount = 0;
            const awardsInterval = setInterval(() => {
              awardsCount += 1;
              if (awardsCount >= 12) {
                awardsCount = 12;
                clearInterval(awardsInterval);
              }
              setCounters((prev) => ({ ...prev, awards: awardsCount }));
            }, 200);
          }
        });
      },
      { threshold: 0.5 }
    );

    const target = document.querySelector(`.${styles.kpiRow}`);
    if (target) observer.observe(target);

    return () => observer.disconnect();
  }, []);

  // Section scroll visibility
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
    handleScroll(); // Initial check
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
          {/* Text */}
          <div className={styles.whyChooseText}>
            <p>
              We craft creative, conversion-focused experiences for ambitious businesses. 
              With years of experience, we've helped 150+ clients grow and thrive in their markets.
            </p>
            <p>
              Our team of experts delivers personalized strategies, innovative solutions, and measurable results.
              From startups to established enterprises, we drive success across industries.
            </p>
            <p>
              Partner with us for cutting-edge solutions, seamless execution, and tangible outcomes that elevate your business.
            </p>
          </div>

          {/* Image */}
          <div className={styles.whyChooseImage}>
            <img src="/images/work-3.png" alt="Creative Solutions" />
          </div>
        </div>

        {/* KPI Row */}
        <div className={styles.kpiRow}>
          <div className={styles.kpi}>
            <b>{counters.projects}+</b>
            <small>Projects Completed</small>
          </div>
          <div className={styles.kpi}>
            <b>{counters.clients}+</b>
            <small>Clients Served</small>
          </div>
          <div className={styles.kpi}>
            <b>{counters.satisfaction}/5</b>
            <small>Client Satisfaction</small>
          </div>
          <div className={styles.kpi}>
            <b>{counters.experience}+</b>
            <small>Years Experience</small>
          </div>
          <div className={styles.kpi}>
            <b>{counters.awards}</b>
            <small>Awards Won</small>
          </div>
        </div>
      </section>

      {/* Services Section */}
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
          {/* Service Cards */}
          {[{
            icon: <FaUsers />, title: "Recruitment", desc: "Helping companies find the right talent through structured hiring and selection processes."
          },{
            icon: <FaBriefcase />, title: "Staffing Solutions", desc: "Flexible staffing models to match your business needs, from short-term to long-term placements."
          },{
            icon: <FaHeartbeat />, title: "Career Counseling", desc: "Guiding individuals to make the right career choices with expert counseling and mentoring."
          },{
            icon: <FaCode />, title: "Web & App Development", desc: "Full-stack development services for websites and mobile applications tailored to your business."
          },{
            icon: <FaPalette />, title: "UI/UX Design", desc: "Design intuitive and engaging user experiences that delight customers and drive conversions."
          },{
            icon: <FaLightbulb />, title: "Consulting & Strategy", desc: "Business strategy and consulting services to optimize processes and accelerate growth."
          }].map((service, i) => (
            <div className={styles.card} key={i}>
              <div className={styles.cardIcon}>{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <Link to="/services" className={styles.cardLink}>
                Learn more <FaArrowRight className={styles.arrowIcon} />
              </Link>
            </div>
          ))}
        </div>
        <div className={styles.viewAllWork}>
          <Link to="/services" className={styles.viewAllBtn}>View All Services</Link>
        </div>
      </section>

{/* Work Section */}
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
    <p>We partner with brands to create memorable experiences, from design to full-scale development.</p>
  </div>

  <div className={styles.grid}>
    {[
      { img: "/images/work-6.webp", title: "Creative Portfolio Website", subtitle: "Design & Development" },
      { img: "/images/work-5.webp", title: "Corporate Rebranding", subtitle: "Branding & Visual Identity" },
      { img: "/images/work-7.jpg", title: "Mobile App Design", subtitle: "UI/UX & Development" },
      { img: "/images/work-1.jpg", title: "E-commerce Platform", subtitle: "Full-stack Development" },
      { img: "/images/work-2.jpg", title: "Brand Identity Design", subtitle: "Creative Branding" },
      { img: "/images/work-3.png", title: "E-commerce Platform", subtitle: "Full-stack Development" },
      { img: "/images/work-4.png", title: "Marketing Campaign Design", subtitle: "Digital Marketing" },
      { img: "/images/work-8.jfif", title: "Mobile Game UI", subtitle: "UI/UX & Development" },
      { img: "/images/work-6.webp", title: "Startup Branding", subtitle: "Brand Strategy & Design" },
    ].map((work, i) => (
      <div className={styles.workItem} key={i}>
        <img src={work.img} alt={work.title} />
        <div className={styles.workOverlay}>
          <h3>{work.title}</h3>
          <p>{work.subtitle}</p>
          <Link to="/work" className={styles.workLink}>View Project</Link>
        </div>
      </div>
    ))}
  </div>

  <div className={styles.viewAllWork}>
    <Link to="/work" className={styles.viewAllBtn}>View All Projects</Link>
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
          <p>Ready to take your business to the next level? Get in touch with us today and let's make it happen.</p>
          <div className={styles.ctaButtons}>
            <Link to="/contact">
              <button className={styles.primaryBtn}>Contact Us</button>
            </Link>
            <Link to="/work">
              <button className={styles.secondaryBtn}>View Our Work</button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
