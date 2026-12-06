import { timeline } from "@/data/timeline";
import SectionHeading from "./SectionHeading";
import styles from "./Timeline.module.css";

export default function Timeline() {
  return (
    <section id="launch" className={`wrap ${styles.section}`}>
      <SectionHeading
        num="03"
        title="From idea to launch"
        intro="How I ran Stavoz as a project: the decisions, the trade-offs and what's next."
      />
      <ol className={styles.steps}>
        {timeline.map((step) => (
          <li key={step.title} className={step.status ? styles[step.status] : undefined}>
            <span className={styles.when}>{step.when}</span>
            <div>
              <h4 className={styles.title}>{step.title}</h4>
              <p className={styles.text}>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}