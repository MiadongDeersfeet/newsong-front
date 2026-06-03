import { Link } from 'react-router-dom';
import { IconChevronRight } from '../common/icons/Icons';
import { formatSundayLabel, getCellLeaderName } from '../../utils/cellReviewUtils';
import styles from './CellMeetingListItem.module.css';

export function CellMeetingListItem({ meeting }) {
  return (
    <li>
      <Link to={`/cell-reviews/${meeting.meetingId}`} className={styles.card}>
        <div className={styles.meta}>
          <span className={styles.dateChip}>{formatSundayLabel(meeting.sundayDate)}</span>
          <span className={styles.cellChip}>{getCellLeaderName(meeting.cellName)}</span>
        </div>
        <h2 className={styles.title}>{meeting.title}</h2>
        <p className={styles.scripture}>{meeting.scripture}</p>
        <p className={styles.stats}>
          후기 {meeting.reviewCount}개 · {meeting.participantCount}명 참여
        </p>
        <IconChevronRight className={styles.chevron} aria-hidden="true" />
      </Link>
    </li>
  );
}
