import styles from './HeroSection.module.css';
import HeroSlideShow from './HeroSlideShow';

export default function HeroSection() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.bgWrapper}>
        <HeroSlideShow />
        <div className={styles.overlay}></div>
      </div>



      <div className={`container ${styles.heroContent}`}>
        <h1 className={styles.heroTitle}>
          CREATE<br />BRIGHT FUTURES<br />TODAY
        </h1>
        <p className={styles.heroSubtitle}>Better Education for better world</p>

      </div>

      <div className={styles.scholarshipCards}>
        <div className={`${styles.card} ${styles.cardRed}`}>
          <h3>Scholarship Facility</h3>
          <p>For better education please go through with english</p>
        </div>
        <div className={`${styles.card} ${styles.cardBlue}`}>
          <h3>Mentorship & Support</h3>
          <p>Comprehensive guidance for holistic student development</p>
        </div>
        <div className={`${styles.card} ${styles.cardYellow}`}>
          <h3>Quality Infrastructure</h3>
          <p>Modern classrooms and facilities to foster effective learning</p>
        </div>
      </div>
    </section>
  );
}
