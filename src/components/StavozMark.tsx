import Image from "next/image";
import phone from "@/assets/stavoz/stavoz-inventory-app-phone.jpg";
import styles from "./StavozMark.module.css";

// The Stavoz logo, drawn here so each box can animate on its own.
const box = (
  <>
    <path d="M38 30 L60 19 L82 30 L60 41 Z" />
    <path d="M38 30 V56 L60 67 V41 Z" />
    <path d="M82 30 V56 L60 67 V41 Z" />
  </>
);

export default function StavozMark() {
  return (
    <div className={styles.stage}>
      <div className={styles.glow} aria-hidden="true" />

      {/* a real screen from the app, in a phone frame, floating gently */}
      <div className={styles.float}>
        <div className={styles.phone}>
          <Image src={phone} alt="Stavoz on a phone: the dashboard with low stock and items to reorder" placeholder="blur" sizes="220px" priority />
        </div>

        {/* the logo as a badge: three boxes drop in, then the check pops */}
        <svg className={styles.mark} viewBox="0 0 120 120" aria-hidden="true">
          <rect width="120" height="120" rx="26" fill="#0F1E3D" />
          <g className={`${styles.box} ${styles.b1}`} transform="translate(10 43.2) scale(0.6)">{box}</g>
          <g className={`${styles.box} ${styles.b2}`} transform="translate(38 43.2) scale(0.6)">{box}</g>
          <g className={`${styles.box} ${styles.b3}`} transform="translate(24 19.2) scale(0.6)">{box}</g>
          <g className={styles.check}>
            <circle cx="92" cy="84" r="17" fill="#F2675A" stroke="#0F1E3D" strokeWidth="5" />
            <polyline points="84,84 90,90 100,78" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>

      {/* small cards that drift around, one for each part of the case study */}
      <span className={`${styles.chip} ${styles.c1}`} aria-hidden="true"><i className={styles.dot} />Synced with Shopify</span>
      <span className={`${styles.chip} ${styles.c2}`} aria-hidden="true">Order 40 by Fri</span>
      <span className={`${styles.chip} ${styles.c3}`} aria-hidden="true">✦ Ask Stavoz</span>
    </div>
  );
}