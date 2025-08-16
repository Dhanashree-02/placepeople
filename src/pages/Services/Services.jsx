import React from "react";
import styles from "./Services.module.css";
import {
  FaLaptopCode,
  FaPalette,
  FaBullhorn,
  FaMobileAlt,
  FaSearch,
  FaCloud,
} from "react-icons/fa";

export default function Services() {
  const services = [
    {
      icon: <FaLaptopCode />,
      title: "Web Development",
      desc: "High-performing and scalable websites built with modern frameworks like React, Next.js, and Node.js.",
    },
    {
      icon: <FaPalette />,
      title: "UI/UX Design",
      desc: "Engaging user experiences and modern design systems that enhance brand identity and usability.",
    },
    {
      icon: <FaBullhorn />,
      title: "Digital Marketing",
      desc: "Boost your online presence with SEO, social media campaigns, and targeted digital strategies.",
    },
    {
      icon: <FaMobileAlt />,
      title: "App Development",
      desc: "Cross-platform mobile applications with seamless performance and beautiful user interfaces.",
    },
    {
      icon: <FaSearch />,
      title: "SEO Optimization",
      desc: "Improve search rankings and drive organic traffic with proven SEO techniques and analytics.",
    },
    {
      icon: <FaCloud />,
      title: "Cloud Solutions",
      desc: "Reliable cloud hosting, migration, and deployment strategies for maximum uptime and efficiency.",
    },
  ];

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Our Services</h1>
      <p className={styles.subtitle}>
        We provide end-to-end digital solutions to help your business grow and stand out online.
      </p>

      <div className={styles.servicesGrid}>
        {services.map((service, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.icon}>{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
