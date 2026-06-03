import bannerBg from '../../assets/banner-bg.png';
import styles from './ChurchMottoBanner.module.css';

export function ChurchMottoBanner({ motto }) {
  const altText = `${motto.title} — ${motto.verse}. ${motto.description}`;

  return (
    <section className={styles.banner} aria-label="교회 표어">
      <img src={bannerBg} alt={altText} className={styles.bannerImage} />
    </section>
  );
}
