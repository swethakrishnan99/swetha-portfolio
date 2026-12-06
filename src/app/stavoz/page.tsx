import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Gallery from "@/components/Gallery";
import Engineering from "@/components/Engineering";
import Timeline from "@/components/Timeline";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import StavozMark from "@/components/StavozMark";
import Learned from "@/components/Learned";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Stavoz case study · Swetha",
  description: "How I designed, built and launched Stavoz, an inventory app for small businesses.",
};

export default function StavozCaseStudy() {
  return (
    <>
      <Nav />
      <main>
        <header className={`wrap ${styles.intro}`}>
          <div>
            <Link href="/#work" className={styles.back}>← Back to projects</Link>
            <p className={styles.label}>Case study</p>
            <h1 className={styles.title}>Stavoz</h1>
            <p className={styles.lead}>
              I've counted stock on a retail floor and managed parts inventory at Best Buy.
              Small businesses do the same work with spreadsheets and guesswork. Stavoz gives
              them one place to track stock, scan barcodes and reorder on time. It syncs with
              Shopify, Square and QuickBooks, and Ask Stavoz, its AI assistant, answers
              questions about their own stock.
            </p>

            {/* links, so recruiters can try it without going back */}
            <div className={styles.links}>
              <a href="https://demo.stavoz.app" target="_blank" rel="noopener" className={styles.primary}>Try the demo ↗</a>
              <a href="https://stavoz.app" target="_blank" rel="noopener" className={styles.secondary}>Visit stavoz.app ↗</a>
              <a href="https://github.com/swethakrishnan99/stavoz" target="_blank" rel="noopener" className={styles.secondary}>GitHub</a>
            </div>

            {/* numbers from the Stavoz repo */}
            <dl className={styles.stats}>
              <div><dt>Pull requests</dt><dd>65+</dd></div>
              <div><dt>Test files</dt><dd>60+</dd></div>
              <div><dt>Security rules</dt><dd>14</dd></div>
              <div><dt>Integrations</dt><dd>3</dd></div>
            </dl>
          </div>
          <StavozMark />
        </header>
        <Reveal><Gallery /></Reveal>
        <Reveal><Engineering /></Reveal>
        <Reveal><Timeline /></Reveal>
        <Reveal><Learned /></Reveal>
      </main>
      <Footer />
    </>
  );
}