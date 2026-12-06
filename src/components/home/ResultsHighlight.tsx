import styles from './ResultsHighlight.module.css';

export default function ResultsHighlight() {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <h2 className={styles.title}>Our Results</h2>
        <div className={styles.badge}>
          <span className={styles.percent}>97.4%</span>
        </div>
        <p className={styles.caption}>II PU Board Examination Result, 2025–26</p>
      </div>
    </section>
  );
}
