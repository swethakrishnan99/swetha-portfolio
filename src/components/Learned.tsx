import { learned } from "@/data/learned";
import SectionHeading from "./SectionHeading";
import styles from "./Learned.module.css";

export default function Learned() {
  return (
    <section id="learned" className={`wrap ${styles.section}`}>
      <SectionHeading num="04" title="What I learned" />
      <div className={styles.grid}>
        {learned.map((item) => (
          <article key={item.title} className={styles.card}>
            <h4 className={styles.title}>{item.title}</h4>
            <p className={styles.text}>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}