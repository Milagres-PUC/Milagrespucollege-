"use client";

import { useEffect, useRef, useState } from 'react';
import styles from './ResultsHighlight.module.css';

const TARGET = 97.4;

export default function ResultsHighlight() {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(TARGET);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setValue(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1600, 1);
        setValue(TARGET * (1 - Math.pow(1 - t, 3)));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <h2 className={styles.title}>Our Results</h2>
        <div ref={ref} className={styles.badge}>
          <span className={styles.percent}>{value.toFixed(1)}%</span>
        </div>
        <p className={styles.caption}>II PU Board Examination Result, 2025–26</p>
      </div>
    </section>
  );
}
