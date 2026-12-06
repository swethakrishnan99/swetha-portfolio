import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.inner}`}>
        <span>© {year} Swetha · Toronto</span>
        <span>Designed &amp; built by me with Next.js</span>
      </div>
    </footer>
  );
}