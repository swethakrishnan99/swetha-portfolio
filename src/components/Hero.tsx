import Image from "next/image";
import styles from "./Hero.module.css";
import photo from "@/assets/swetha.jpg";
import logo from "@/assets/stavoz/logo.svg";
import Typing from "./Typing";
import Clock from "./Clock";

export default function Hero() {
  return (
    <section className={`wrap ${styles.hero}`}>
      <div className={styles.text}>
        <p className={styles.label}>
          Swetha <b>//</b> Developer <b>//</b> Project coordinator
        </p>
        <h1 className={styles.title}>
          Hi, I'm Swetha.<br />
          <span>I build for business.</span>
        </h1>
                <Typing />
        <p className={styles.lead}>
          Front-end developer with <b>full-stack projects</b> and an <b>MBA in Information Systems</b>.
          I build software that fits how a business really works.
        </p>
        <div className={styles.cta}>
          <a href="#roles" className={styles.primary}>What I bring →</a>
          <a href="#contact" className={styles.secondary}>Get in touch</a>
          {/* my résumé PDF lives in /public, so it's served at the site's root */}
          <a href="/Swetha_Krishnan_Resume.pdf" download className={styles.secondary}>Download résumé ↓</a>
        </div>
                <div className={styles.status}>
          <span>LOC <b>Toronto, ON</b></span>
          <span>OPEN TO <b>Developer &amp; coordinator roles</b></span>
          <span>LOCAL <Clock /></span>
        </div>
      </div>

      <div className={styles.portrait}>
        <div className={styles.halo} aria-hidden="true" />
        <div className={styles.frame} aria-hidden="true" />
        <div className={styles.photo}>
          <Image src={photo} alt="Portrait of Swetha" priority placeholder="blur" sizes="370px" />
        </div>
        <div className={`${styles.chip} ${styles.chipTop}`}>
          <Image src={logo} alt="" width={32} height={32} className={styles.chipLogo} />
          <div><b>Building Stavoz</b><span>stavoz.app</span></div>
        </div>
        <div className={`${styles.chip} ${styles.chipBottom}`}>
          <span className={styles.chipIcon}>🎓</span>
          <div><b>MBA · Info Systems</b><span>IBU Toronto</span></div>
        </div>
      </div>
    </section>
  );
}