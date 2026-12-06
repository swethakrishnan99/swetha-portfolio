import styles from "./Marquee.module.css";

const tech = ["React", "TypeScript", "Next.js", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "Cloudflare", "Vitest", "Playwright", "WordPress"];

export default function Marquee() {
  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.track}>
        {[...tech, ...tech].map((name, i) => (
          <span key={i}>{name}</span>
        ))}
      </div>
    </div>
  );
}