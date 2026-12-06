"use client";

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import styles from './AdmissionPopup.module.css';

const KEY = 'admissionPopupSeen';

export default function AdmissionPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (pathname !== '/') return;
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {}
    setOpen(true);
  }, [pathname]);

  const close = () => {
    setOpen(false);
    try { sessionStorage.setItem(KEY, '1'); } catch {}
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open]);

  if (!open) return null;

  return (
    <div className={styles.backdrop} onClick={close} role="dialog" aria-modal="true" aria-label="Admission handout">
      <div className={styles.box} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={close} aria-label="Close">&times;</button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/popup/admission-handout.jpg" alt="Milagres PU College admission handout" className={styles.img} />
      </div>
    </div>
  );
}
