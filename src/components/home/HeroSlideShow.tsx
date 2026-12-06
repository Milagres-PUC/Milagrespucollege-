"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './HeroSlideShow.module.css';

const slides = [
  '/images/home/slide1.jpg',
  '/images/home/hero-bg.jpg',
  '/images/home/slide3.jpg',
];

export default function HeroSlideShow() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  const showPrevious = () => {
    setCurrentSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  const showNext = () => {
    setCurrentSlide((current) => (current + 1) % slides.length);
  };

  return (
    <div className={styles.slideshow} aria-label="College photo slideshow">
      {slides.map((src, index) => (
        <div
          key={src}
          className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
          aria-hidden={index !== currentSlide}
        >
          <Image
            src={src}
            alt={`Milagres PU College campus photo ${index + 1}`}
            fill
            priority={index === 0}
            sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center top' }}
          />
        </div>
      ))}

      <div className={styles.overlay} />

      <button
        type="button"
        className={`${styles.arrow} ${styles.previous}`}
        onClick={showPrevious}
        aria-label="Previous photo"
      >
        &#8249;
      </button>

      <button
        type="button"
        className={`${styles.arrow} ${styles.next}`}
        onClick={showNext}
        aria-label="Next photo"
      >
        &#8250;
      </button>

      <div className={styles.dots}>
        {slides.map((src, index) => (
          <button
            key={src}
            type="button"
            className={`${styles.dot} ${index === currentSlide ? styles.activeDot : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Show photo ${index + 1}`}
            aria-current={index === currentSlide ? 'true' : undefined}
          />
        ))}
      </div>
    </div>
  );
}
