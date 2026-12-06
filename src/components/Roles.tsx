import { roles } from "@/data/roles";
import SectionHeading from "./SectionHeading";
import styles from "./Roles.module.css";

export default function Roles() {
  return (
    <section id="roles" className={`wrap ${styles.section}`}>
      <SectionHeading
        num="01"
        title="What I bring to your team"
        intro="Four roles, backed by real work."
      />
      <div className={styles.grid}>
        {roles.map((role) => (
          <article key={role.name} className={styles.card}>
            <span className={styles.name}>{role.name}</span>
            <h3 className={styles.title}>{role.title}</h3>
            <ul className={styles.points}>
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <a href={role.proof.href} className={styles.proof}>
              {role.proof.label} →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}