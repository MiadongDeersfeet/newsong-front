import { CardHeader } from '../common/CardHeader';
import { IconBook } from '../common/icons/Icons';
import styles from './HomeCard.module.css';

export function SermonSummaryCard({ summary }) {
  return (
    <article className={`${styles.card} ${styles.cardMint}`}>
      <CardHeader
        icon={<IconBook className={styles.headerIconGreen} />}
        title={summary.title}
      />
      <p className={styles.previewText}>{summary.preview}</p>
    </article>
  );
}
