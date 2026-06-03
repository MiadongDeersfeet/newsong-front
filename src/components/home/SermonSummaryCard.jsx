import { CardHeader } from '../common/CardHeader';
import { CardLink } from '../common/CardLink';
import { IconBook } from '../common/icons/Icons';
import styles from './HomeCard.module.css';

export function SermonSummaryCard({ summary }) {
  const detailPath = summary.detailPath;

  return (
    <article className={`${styles.card} ${styles.cardMint}`}>
      <CardHeader
        icon={<IconBook className={styles.headerIconGreen} />}
        title={summary.title}
        to={detailPath}
      />
      <p className={styles.previewText}>{summary.preview}</p>
      <footer className={styles.footer}>
        <CardLink to={detailPath}>전체 보기</CardLink>
      </footer>
    </article>
  );
}
