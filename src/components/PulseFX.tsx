import Image from "next/image";
import { pulsefx } from "@/data/pulsefx";
import styles from "./PulseFX.module.css";
import home from "@/assets/pulsefx/partner-home.jpg";
import login from "@/assets/pulsefx/login.jpg";
import referrals from "@/assets/pulsefx/referrals.jpg";
import client from "@/assets/pulsefx/client-dashboard.jpg";

export default function PulseFX() {
  return (
    <article className={styles.card}>
      <div className={styles.body}>
        <span className={styles.label}>{pulsefx.label}</span>
        <h3 className={styles.title}>{pulsefx.title}</h3>
        <p className={styles.summary}>{pulsefx.summary}</p>

        <div className={styles.stats}>
          {pulsefx.stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <ul className={styles.features}>
          {pulsefx.features.map((f) => <li key={f}>{f}</li>)}
        </ul>
       <p className={styles.stackLine}>{pulsefx.stack.join(" · ")}</p>
        <a href={pulsefx.demo} target="_blank" rel="noopener" className={styles.demo}>
          Try the demo ↗
        </a>
      </div>

    <div className={styles.shots}>
        <div className={styles.browser}>
          <div className={styles.bar}><i /><i /><i /><span>PulseFX client portal</span></div>
          <Image src={client} alt={pulsefx.gallery[0]} placeholder="blur" sizes="(max-width: 960px) 100vw, 560px" />
        </div>
        <div className={styles.thumbs}>
          <Image src={login} alt={pulsefx.gallery[1]} placeholder="blur" sizes="200px" />
          <Image src={home} alt={pulsefx.gallery[2]} placeholder="blur" sizes="200px" />
          <Image src={referrals} alt={pulsefx.gallery[3]} placeholder="blur" sizes="200px" />
        </div>
    </div>
    </article>
  );
}