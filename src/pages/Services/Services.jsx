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
      title: "Web Development",
      desc: "High-performing and scalable websites built with modern frameworks like React, Next.js, and Node.js.",
      features: ["Custom Web Applications", "E-commerce Solutions", "CMS Development", "API Integration"]
    },
    {
      icon: <FaPalette />,
      title: "UI/UX Design",
      desc: "Engaging user experiences and modern design systems that enhance brand identity and usability.",
      features: ["User Research", "Wireframing & Prototyping", "Visual Design", "Usability Testing"]
    },
    {
      icon: <FaBullhorn />,
      title: "Digital Marketing",
      desc: "Boost your online presence with SEO, social media campaigns, and targeted digital strategies.",
      features: ["Content Marketing", "Email Campaigns", "Social Media Management", "Analytics & Reporting"]
    },
    {
      icon: <FaMobileAlt />,
      title: "App Development",
      desc: "Cross-platform mobile applications with seamless performance and beautiful user interfaces.",
      features: ["iOS & Android Apps", "React Native", "Flutter Development", "App Store Optimization"]
    },
    {
      icon: <FaSearch />,
      title: "SEO Optimization",
      desc: "Improve search rankings and drive organic traffic with proven SEO techniques and analytics.",
      features: ["Keyword Research", "On-page SEO", "Technical SEO", "Link Building"]
    },
    {
      icon: <FaCloud />,
      title: "Cloud Solutions",
      desc: "Reliable cloud hosting, migration, and deployment strategies for maximum uptime and efficiency.",
      features: ["AWS & Azure Services", "Cloud Migration", "DevOps", "Serverless Architecture"]
    },
  ];

  const processSteps = [
    { number: "01", title: "Discovery", description: "We learn about your business, goals, and requirements" },
    { number: "02", title: "Strategy", description: "We create a tailored plan to achieve your objectives" },
    { number: "03", title: "Design", description: "We craft beautiful, functional designs for your project" },
    { number: "04", title: "Development", description: "We build your solution with cutting-edge technology" },
    { number: "05", title: "Testing", description: "We ensure everything works flawlessly before launch" },
    { number: "06", title: "Launch", description: "We deploy your project and provide ongoing support" }
  ];

  return (
    <div className={styles.servicesPage}>
      {/* Header Section */}
      <section id="header" className={`${styles.header} ${isVisible.header ? styles.visible : ''}`}>
        <div className={styles.shapeDivider}>
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className={styles.shapeFill}></path>
          </svg>
        </div>
        <div className={styles.headerContent}>
          <span className={styles.badge}>Our Expertise</span>
          <h1 className={styles.title}>Our <span className={styles.highlight}>Services</span></h1>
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
