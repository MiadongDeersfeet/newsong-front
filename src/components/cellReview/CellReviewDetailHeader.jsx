import { Link } from 'react-router-dom';
import { formatSundayLabel } from '../../utils/cellReviewUtils';
import styles from './CellReviewDetailHeader.module.css';

export function CellReviewDetailHeader({ meeting }) {
  return (
    <header className={styles.header}>
      <Link to="/cell-reviews" className={styles.backLink}>
        ‹ 셀후기 목록
      </Link>
      <span className={styles.cellName}>{meeting.cellName}</span>
      <p className={styles.date}>{formatSundayLabel(meeting.sundayDate)}</p>
      <h1 className={styles.title}>{meeting.title}</h1>
      <p className={styles.scripture}>{meeting.scripture}</p>
      <p className={styles.summary}>{meeting.summary}</p>
      <p className={styles.reviewCount}>후기 {meeting.reviewCount}개</p>
    </header>
  );
}
