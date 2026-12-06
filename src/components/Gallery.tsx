import Image from "next/image";
import { gallery } from "@/data/gallery";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import styles from "./Gallery.module.css";

const tileSize = { wide: styles.big, phone: styles.tall, small: styles.small };
const imageSize = { wide: styles.imgWide, phone: styles.imgPhone, small: styles.imgSmall };

export default function Gallery() {
  return (
    <section id="archive" className={`wrap ${styles.section}`}>
      <SectionHeading num="01" title="Inside Stavoz" intro="Real screens from the live app. Hover a card to tilt it." />
      <div className={styles.grid}>
        {gallery.map((shot) => (
          <TiltCard key={shot.title} className={`${styles.tile} ${tileSize[shot.size]}`}>
            <span className={styles.label}>{shot.label}</span>
            <h4 className={styles.title}>{shot.title}</h4>
            {shot.text && <p className={styles.text}>{shot.text}</p>}
            <Image
              src={shot.image}
              alt={shot.alt}
              className={`${styles.img} ${imageSize[shot.size]}`}
              sizes="(max-width: 960px) 100vw, 700px"
            />
          </TiltCard>
        ))}
      </div>
    </section>
  );
}