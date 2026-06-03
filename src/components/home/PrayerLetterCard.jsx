import { CardHeader } from '../common/CardHeader';
import { CardLink } from '../common/CardLink';
import { IconEnvelopeHeart } from '../common/icons/Icons';
import styles from './HomeCard.module.css';

export function PrayerLetterCard({ letter }) {
  return (
    <article className={styles.card}>
      <CardHeader
        icon={<IconEnvelopeHeart className={styles.headerIconBlue} />}
        title="새 기도편지"
      />
      <p className={styles.meta}>
        {letter.date} · {letter.writer}
      </p>
      <p className={styles.previewText}>{letter.preview}</p>
      <footer className={styles.footer}>
        <CardLink href="/prayer-letters">전체 보기</CardLink>
      </footer>
    </article>
  );
}
