import styles from "./Nav.module.css";
import ThemeToggle from "./ThemeToggle";
const links = [
  { href: "/#roles", label: "Roles" },
  { href: "/#work", label: "Projects" },
  { href: "/stavoz", label: "Stavoz case study" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className={styles.header}>
      <div className={`wrap ${styles.nav}`}>
        <a href="/" className={styles.brand}>
          <span className={styles.logo}>S</span>swetha.dev
        </a>
        <nav className={styles.links}>
          {links.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>
                <div className={styles.right}>
          <span className={styles.avail}>
            <span className={styles.pulse} />
            Available for work
          </span>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}