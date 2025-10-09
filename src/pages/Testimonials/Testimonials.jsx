import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import styles from "./Testimonials.module.css";
import { FaQuoteLeft } from "react-icons/fa";

const items = [
  {
    quote:
      "They delivered a stunning website that actually moves our metrics. Clear process, great communication.",
    author: "A. Sharma",
    role: "CMO, FinEdge",
    avatar: "/images/avatar-1.jfif",
  },
  {
    quote:
      "Best agency experience we’ve had — fast, thoughtful and on brand from day one.",
    author: "R. Mehta",
    role: "Founder, Shopster",
    avatar: "/images/avatar-2.jfif",
  },
  {
    quote:
      "The team understood our vision perfectly and executed a flawless user experience. Highly recommend them.",
    author: "S. Iyer",
    role: "Product Manager, HealthPro",
    avatar: "/images/avatar-1.jfif",
  },
  {
    quote:
      "From design to deployment, everything was smooth. They feel like an extension of our own team.",
    author: "K. Patel",
    role: "CTO, EduNova",
    avatar: "/images/avatar-2.jfif",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className={styles.container}>
        <h2 className={styles.heading}>What Our Clients Say</h2>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={40}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          className={styles.swiper}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {items.map((t, i) => (
            <SwiperSlide key={i}>
              <div className={styles.card}>
                <div className={styles.imageWrap}>
                  <img src={t.avatar} alt={t.author} className={styles.avatar} />
                </div>

                <FaQuoteLeft className={styles.quoteIcon} />

                <p className={styles.quoteText}>“{t.quote}”</p>

                <div className={styles.authorInfo}>
                  <h4>{t.author}</h4>
                  <p>{t.role}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
