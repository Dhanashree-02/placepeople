import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaAward, FaPlay, FaStar, FaUsers, FaRocket } from "react-icons/fa";
import styles from "./Hero.module.css";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [counters, setCounters] = useState({ projects: 0, satisfaction: 0, experience: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);
  const heroRef = useRef(null);

  const images = [
    "/images/hero.jfif",
    "/images/work-1.jfif",
    "/images/work-2.jfif"
  ];

  useEffect(() => {
    setIsVisible(true);

    // Auto-slide images
    const imageInterval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);

    // Intersection Observer for counter animation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);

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

    if (heroRef.current) observer.observe(heroRef.current);

    return () => {
      clearInterval(imageInterval);
      if (heroRef.current) observer.unobserve(heroRef.current);
    };
  }, [images.length, hasAnimated]);

  return (
    <section className={styles.hero} id="home" ref={heroRef}>
      <div className={styles.heroBackground}>
        <div className={styles.particles}></div>
      </div>

      <div className={`${styles.container} ${isVisible ? styles.visible : ""}`}>
        <div className={styles.content}>
          <div className={styles.badgeWrapper}>
            <div className={styles.badge}>
              <FaRocket className={styles.badgeIcon} /> New Release
            </div>
            <div className={styles.badgeDot}></div>
            <span className={styles.trustBadge}>
              <FaUsers className={styles.badgeUserIcon} /> Trusted by 2,000+ users
            </span>
          </div>

          <h1 className={styles.heading}>
            We craft <span className={styles.animatedText}>digital experiences</span> that
            <span className={styles.highlight}> transform businesses</span>
          </h1>

          <p className={styles.description}>
            From strategy to pixels, we deliver conversion-focused experiences that help
            ambitious businesses stand out and succeed in the digital landscape.
          </p>

          <div className={styles.actions}>
            <a href="#contact" className={`${styles.btn} ${styles.primary}`}>
              Start a Project <FaArrowRight className={styles.icon} />
            </a>
            <a href="#work" className={`${styles.btn} ${styles.secondary}`}>
              See our work
            </a>
          
          </div>

    

          {/* Client Logos */}
          
        </div>

        {/* Image Slider */}
        <div className={styles.media}>
          <div className={styles.imageWrapper}>
            <div className={styles.imageSlider}>
              {images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Hero Showcase ${index + 1}`}
                  className={`${styles.sliderImage} ${
                    currentImage === index ? styles.activeImage : ""
                  }`}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              ))}
            </div>

          
            <div className={styles.imageOverlay}></div>
            <div className={styles.imageDots}>
              {images.map((_, index) => (
                <span
                  key={index}
                  role="button"
                  aria-label={`Go to slide ${index + 1}`}
                  className={`${styles.dot} ${
                    currentImage === index ? styles.activeDot : ""
                  }`}
                  onClick={() => setCurrentImage(index)}
                ></span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* <div className={styles.scrollIndicator}>
        <span>Scroll to explore</span>
        <div className={styles.scrollLine}>
          <div className={styles.scrollBall}></div>
        </div>
      </div> */}

      {/* <div className={styles.shapeDivider}>
        <svg  
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className={styles.shapeFill}
          ></path>
        </svg>
      </div> */}
    </section>
  );
}
