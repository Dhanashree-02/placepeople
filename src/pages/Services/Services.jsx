import React, { useState, useEffect } from "react";
import styles from "./Services.module.css";
import {
  FaLaptopCode,
  FaPalette,
  FaBullhorn,
  FaMobileAlt,
  FaSearch,
  FaCloud,
  FaArrowRight,
  FaCheck
} from "react-icons/fa";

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
    {
      icon: <FaLaptopCode />,
      title: "Recruitment Solutions",
      desc: "Connecting businesses with the right talent through efficient and tailored hiring processes.",
      features: [
        "Executive Search",
        "Permanent Staffing",
        "Campus Hiring",
        "Industry-Specific Recruitment"
      ]
    },
    {
      icon: <FaPalette />,
      title: "Staffing Services",
      desc: "Flexible staffing models designed to support your workforce needs and optimize costs.",
      features: [
        "Temporary Staffing",
        "Contract-to-Hire",
        "Payroll Management",
        "On-Demand Workforce"
      ]
    },
    {
      icon: <FaBullhorn />,
      title: "HR Consulting",
      desc: "Comprehensive HR strategies that align with business objectives and improve employee engagement.",
      features: [
        "Policy & Compliance",
        "Performance Management",
        "Compensation Planning",
        "HR Technology Solutions"
      ]
    },
    {
      icon: <FaMobileAlt />,
      title: "Corporate Training",
      desc: "Upskilling your workforce with practical training programs that drive growth and innovation.",
      features: [
        "Leadership Training",
        "Soft Skills Development",
        "Technical Training",
        "Customized Learning Modules"
      ]
    },
    {
      icon: <FaSearch />,
      title: "Career Counseling",
      desc: "Guidance for individuals to make informed career choices and achieve professional success.",
      features: [
        "Resume Building",
        "Interview Preparation",
        "Career Roadmap Planning",
        "Skill Development Guidance"
      ]
    },
    {
      icon: <FaCloud />,
      title: "Strategic Consulting",
      desc: "Helping organizations adapt to change and stay ahead with innovative business strategies.",
      features: [
        "Business Process Optimization",
        "Change Management",
        "Technology Integration",
        "Future-Ready Strategies"
      ]
    },
  ];
  
  const processSteps = [
    { number: "01", title: "Understanding Needs", description: "We analyze your business challenges and workforce requirements." },
    { number: "02", title: "Tailored Strategy", description: "We design customized HR and business strategies to match your goals." },
    { number: "03", title: "Implementation", description: "Our experts execute recruitment, training, or consulting services effectively." },
    { number: "04", title: "Collaboration", description: "We work closely with your teams to ensure seamless integration and adoption." },
    { number: "05", title: "Monitoring & Support", description: "We track performance and provide continuous support to maximize results." },
    { number: "06", title: "Growth & Success", description: "Our partnership helps your business scale and employees thrive." }
  ];

  
  return (
    <div className={styles.servicesPage}>
      {/* Header Section */}
      <section id="header" className={`${styles.header} ${isVisible.header ? styles.visible : ''}`}>
        <div className={styles.shapeDivider}>
         
        </div>
        <div className={styles.headerContent}>
          <span className={styles.badge}>Our Expertise</span>
          <h1 className={styles.title}>Our <span >Services</span></h1>
          <div className={styles.underline}></div>
          <p className={styles.subtitle}>
            We provide end-to-end digital solutions to help your business grow and stand out online.
          </p>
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
              <a href="#" className={styles.learnMore}>
                Learn more <FaArrowRight className={styles.arrowIcon} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Our Process Section */}
      <section id="process" className={`${styles.processSection} ${isVisible.process ? styles.visible : ''}`}>
        <div className={styles.sectionHeader}>
          <h2>Our <span className={styles.highlight}>Process</span></h2>
          <div className={styles.underline}></div>
          <p>How we turn your ideas into reality</p>
        </div>
        
        <div className={styles.processSteps}>
          {processSteps.map((step, index) => (
            <div key={index} className={styles.processStep}>
              <div className={styles.stepNumber}>{step.number}</div>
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
            <button className={styles.primaryBtn}>Get in Touch</button>
            <button className={styles.secondaryBtn}>View Our Work</button>
          </div>
        </div>
      </section>
    </div>
  );
}
