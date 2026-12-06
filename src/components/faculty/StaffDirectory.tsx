import Image from 'next/image';
import { principal, teachers, supportingStaff, StaffMember } from '@/data/staff';
import Reveal from '@/components/common/Reveal';
import styles from './StaffDirectory.module.css';

function Card({ person }: { person: StaffMember }) {
  return (
    <div className={styles.card}>
      <div className={styles.photo}>
        <Image src={person.photo} alt={person.name} fill sizes="(max-width: 600px) 45vw, 220px" style={{ objectFit: 'cover', objectPosition: 'center top' }} />
      </div>
      <p className={styles.name}>{person.name}</p>
    </div>
  );
}

export default function StaffDirectory() {
  return (
    <>
      <div className={styles.principalWrap}>
        <div className={styles.principalCard}>
          <div className={styles.principalPhoto}>
            <Image src={principal.photo} alt={principal.name} fill priority sizes="(max-width: 600px) 80vw, 320px" style={{ objectFit: 'cover', objectPosition: 'center top' }} />
          </div>
          <h2 className={styles.principalName}>{principal.name}</h2>
          <p className={styles.principalRole}>Principal</p>
        </div>
      </div>

      <h2 className={styles.heading}>Teaching Staff</h2>
      <div className={styles.grid}>
        {teachers.map((p, i) => <Reveal key={p.name} delay={(i % 4) * 100}><Card person={p} /></Reveal>)}
      </div>

      <h2 className={styles.heading}>Supporting Staff</h2>
      <div className={styles.grid}>
        {supportingStaff.map((p, i) => <Reveal key={p.name} delay={i * 100}><Card person={p} /></Reveal>)}
      </div>
    </>
  );
}
