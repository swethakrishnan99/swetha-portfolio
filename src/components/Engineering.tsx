import { engineering } from "@/data/engineering";
import SectionHeading from "./SectionHeading";
import styles from "./Engineering.module.css";

export default function Engineering() {
  return (
    <section id="build" className={`wrap ${styles.section}`}>
      <SectionHeading
        num="02"
        title="How it's built"
        intro="The engineering decisions behind Stavoz, and why they matter to a business owner."
      />
      <div className={styles.grid}>
        {engineering.map((d) => (
          <article key={d.title} className={styles.card}>
            <code className={styles.code}>{d.code}</code>
            <h4 className={styles.title}>{d.title}</h4>
            <p className={styles.text}>{d.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}