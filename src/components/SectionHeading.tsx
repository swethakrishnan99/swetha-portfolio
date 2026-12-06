import styles from "./SectionHeading.module.css";

type Props = {
  num: string;
  title: string;
  intro?: string;
};

export default function SectionHeading({ num, title, intro }: Props) {
  return (
    <div className={styles.head}>
      <span className={styles.num}>({num})</span>
      <h2 className={styles.title}>{title}</h2>
      {intro && <p className={styles.intro}>{intro}</p>}
    </div>
  );
}