import React, { useState, useEffect } from "react";
import { FaLaptopCode, FaPalette, FaBullhorn, FaMobileAlt, FaSearch, FaCloud, FaArrowRight, FaCheck } from "react-icons/fa";
import { Link } from "react-router-dom";
import styles from "./Services.module.css";

export default function Services() {
  const [isVisible, setIsVisible] = useState({
    header: false,
    services: false,
    process: false,
    cta: false
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['header', 'services', 'process', 'cta'];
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

  const services = [
    { icon: <FaLaptopCode />, title: "Recruitment Solutions", desc: "Connecting businesses with the right talent through efficient hiring.", features: ["Executive Search","Permanent Staffing","Campus Hiring","Industry-Specific Recruitment"] },
    { icon: <FaPalette />, title: "Staffing Services", desc: "Flexible staffing models to optimize workforce and costs.", features: ["Temporary Staffing","Contract-to-Hire","Payroll Management","On-Demand Workforce"] },
    { icon: <FaBullhorn />, title: "HR Consulting", desc: "Comprehensive HR strategies that improve engagement.", features: ["Policy & Compliance","Performance Management","Compensation Planning","HR Tech Solutions"] },
    { icon: <FaMobileAlt />, title: "Corporate Training", desc: "Upskilling your workforce with practical training programs.", features: ["Leadership Training","Soft Skills Development","Technical Training","Customized Modules"] },
    { icon: <FaSearch />, title: "Career Counseling", desc: "Guidance to achieve professional success.", features: ["Resume Building","Interview Prep","Career Roadmap","Skill Guidance"] },
    { icon: <FaCloud />, title: "Strategic Consulting", desc: "Helping organizations stay ahead with innovative strategies.", features: ["Business Optimization","Change Management","Tech Integration","Future-Ready Strategies"] },
  ];

  const processSteps = [
    { number: "01", title: "Understanding Needs", description: "Analyze business challenges and workforce requirements." },
    { number: "02", title: "Tailored Strategy", description: "Design customized HR and business strategies." },
    { number: "03", title: "Implementation", description: "Execute recruitment, training, or consulting services." },
    { number: "04", title: "Collaboration", description: "Work closely with teams for seamless integration." },
    { number: "05", title: "Monitoring & Support", description: "Track performance and provide continuous support." },
    { number: "06", title: "Growth & Success", description: "Help your business scale and employees thrive." }
  ];

  return (
    <div className={styles.servicesPage}>
      
{/* Hero Section */}
<section className={styles.heroSection}>
  {/* Floating Circles */}
  <div className={`${styles.floatingCircle} ${styles.circle1}`}></div>
  <div className={`${styles.floatingCircle} ${styles.circle2}`}></div>
  <div className={`${styles.floatingCircle} ${styles.circle3}`}></div>
  <div className={`${styles.floatingCircle} ${styles.circle4}`}></div>

  {/* Hero Content */}
  <div className={styles.heroContent}>
    <h1>
      Empowering <span className={styles.highlight}>Businesses</span> to Hire Smarter
    </h1>
    <p>
      At <strong>PlaceSmartPeople</strong>, we connect top talent with forward-thinking companies. 
      Streamline your hiring process, discover exceptional candidates, and build high-performing teams effortlessly.
    </p>

    {/* Hero Button */}
    <div className={styles.heroButtons}>
      <Link to="/contact" className={styles.primaryBtn}>
        Get in Touch
      </Link>
    </div>
  </div>
</section>

      {/* Services Grid Section */}
      <section id="services" className={`${styles.servicesSection} ${isVisible.services ? styles.visible : ''}`}>
        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.icon}>{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <ul className={styles.featureList}>
                {service.features.map((feature, idx) => (
                  <li key={idx}><FaCheck className={styles.checkIcon} /> {feature}</li>
                ))}
              </ul>
              <a href="/contact" className={styles.learnMore}>
                Learn more <FaArrowRight className={styles.arrowIcon} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
    <section
  id="process"
  className={`${styles.processSection} ${
    isVisible.process ? styles.visible : ""
  }`}
>
  {/* Section Header */}
  <div className={styles.sectionHeader}>
    <h2>
      Our <span className={styles.highlight}>Process</span>
    </h2>
    <div className={styles.underline}></div>
    <p>How we turn your ideas into reality</p>
  </div>

  {/* Steps Grid */}
  <div className={styles.processSteps}>
    {processSteps.map((step, index) => (
      <div key={index} className={styles.processStep}>
        {/* Step Number */}
        <div className={styles.stepNumber}>
          <span>{step.number}</span>
        </div>

        {/* Step Content */}
        <div className={styles.stepContent}>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </div>
      </div>
    ))}
  </div>
</section>


      {/* CTA Section */}
      <section id="cta" className={`${styles.cta} ${isVisible.cta ? styles.visible : ''}`}>
        <div className={styles.ctaContent}>
          <h2>Ready to start your project?</h2>
          <p>Let's discuss how our services can help you achieve your goals.</p>
          <div className={styles.ctaButtons}>
          <div className={styles.ctaButtons}>
  <Link to="/contact">
    <button className={styles.primaryBtn}>Get in Touch</button>
  </Link>
  <Link to="/work">
    <button className={styles.secondaryBtn}>View Our Work</button>
  </Link>
</div>

          </div>
        </div>
      </section>
    </div>
  );
}
