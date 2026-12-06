import { experience } from "@/data/experience";
import { skills } from "@/data/skills";
import SectionHeading from "./SectionHeading";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experience" className={`wrap ${styles.section}`}>
      <SectionHeading num="03" title="Experience" />

      {(["work", "education"] as const).map((kind) => (
        <div key={kind} className={styles.block}>
          <h3 className={styles.blockTitle}>{kind === "work" ? "Work" : "Education"}</h3>
          <div className={styles.list}>
            {experience
              .filter((job) => job.kind === kind)
              .map((job) => (
                <div key={job.role} className={styles.job}>
                  <span className={styles.when}>{job.when}</span>
                  <div>
                    <h4 className={styles.role}>{job.role}</h4>
                    <div className={styles.org}>{job.org}</div>
                    <p className={styles.text}>{job.text}</p>
                  </div>
                  <span className={styles.where}>{job.where}</span>
                </div>
              ))}
          </div>
        </div>
      ))}

      <div className={styles.skills}>
        {skills.map((s) => (
          <div key={s.group} className={styles.group}>
            <h5>{s.group}</h5>
            <p>{s.items.join(" · ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}