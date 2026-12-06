import styles from "./Contact.module.css";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <section id="contact" className={`wrap ${styles.section}`}>
      <p className={styles.label}>(04) <b>//</b> Contact</p>
      <h2 className={styles.title}>
        Let's build something<br />
        <span>useful.</span>
      </h2>
      <p className={styles.text}>
        Hiring a front-end or full-stack developer, a project coordinator or a forward
        deployed engineer in Toronto? I'd love to talk.
      </p>
      <CopyEmail />
      <div className={styles.cta}>
        <a className={styles.primary} href="https://www.linkedin.com/in/swethakrishnan99" target="_blank" rel="noopener">
          Message me on LinkedIn ↗
        </a>
        <a className={styles.secondary} href="https://github.com/swethakrishnan99" target="_blank" rel="noopener">
          GitHub
        </a>
        <a className={styles.secondary} href="/Swetha_Krishnan_Resume.pdf" download>
          Download résumé ↓
        </a>
      </div>
    </section>
  );
}