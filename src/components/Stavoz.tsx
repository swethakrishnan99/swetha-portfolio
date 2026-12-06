import Image from "next/image";
import Link from "next/link";
import { stavoz } from "@/data/stavoz";
import SectionHeading from "./SectionHeading";
import PulseFX from "./PulseFX";
import styles from "./Stavoz.module.css";
import logo from "@/assets/stavoz/logo.svg";
import dashboard from "@/assets/stavoz/stavoz-inventory-dashboard.jpg";

export default function Stavoz() {
  return (
    <section id="work" className={`wrap ${styles.section}`}>
      <SectionHeading
        num="02"
        title="Projects"
        intro="A product I designed, built and run, and a client portal I delivered."
      />

      <article className={styles.card}>
        <div className={styles.body}>
          <div className={styles.top}>
            <div className={styles.brand}>
              <Image src={logo} alt="" width={40} height={40} className={styles.logo} />
              <span>Stav<span className={styles.oz}>oz</span></span>
            </div>
            <span className={styles.live}>free beta · stavoz.app</span>
          </div>

          <h3 className={styles.title}>{stavoz.title}</h3>
          <p className={styles.summary}>{stavoz.summary}</p>

          <ul className={styles.features}>
            {stavoz.features.map((f) => <li key={f}>{f}</li>)}
          </ul>

          {/* tech as one line of text instead of boxes */}
          <p className={styles.stackLine}>{stavoz.stack.join(" · ")}</p>

          <div className={styles.links}>
            {stavoz.links.map((link) =>
              link.internal ? (
                // a page on my own site → Next.js Link
                <Link key={link.href} href={link.href} className={styles.primary}>
                  {link.label}
                </Link>
              ) : (
                // an outside website → normal <a>, opens in a new tab
                <a key={link.href} href={link.href} target="_blank" rel="noopener" className={styles.secondary}>
                  {link.label}
                </a>
              )
            )}
          </div>
        </div>

        <div className={styles.shot}>
          <div className={styles.browser}>
            <div className={styles.bar}><i /><i /><i /><span>stavoz.app</span></div>
            <Image
              src={dashboard}
              alt="Stavoz dashboard with stock value, low-stock counts and items to reorder"
              placeholder="blur"
              sizes="(max-width: 960px) 100vw, 640px"
            />
          </div>
        </div>
      </article>

      <PulseFX />
    </section>
  );
}