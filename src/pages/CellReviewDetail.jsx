import { Link, useParams } from 'react-router-dom';
import { CellReviewDetailHeader } from '../components/cellReview/CellReviewDetailHeader';
import { CellReviewFeedCard } from '../components/cellReview/CellReviewFeedCard';
import { useCellReviewData } from '../hooks/useCellReviewData';
import { getMeetingById, getReviewsByMeetingId } from '../utils/cellReviewUtils';
import styles from './CellReviewDetail.module.css';

export function CellReviewDetail() {
  const { meetingId } = useParams();
  const { meetings, reviewFeedMap } = useCellReviewData();
  const meeting = getMeetingById(meetings, meetingId);

  if (!meeting) {
    return (
      <div className={styles.page}>
        <div className={styles.notFound}>
          <p className={styles.notFoundText}>셀후기를 찾을 수 없습니다.</p>
          <Link to="/cell-reviews" className={styles.backButton}>
            목록으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  const reviews = getReviewsByMeetingId(reviewFeedMap, meeting.meetingId);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <CellReviewDetailHeader meeting={meeting} />
        {reviews.length > 0 ? (
          <div className={styles.feed}>
            {reviews.map((review) => (
              <CellReviewFeedCard key={review.reviewId} review={review} />
            ))}
          </div>
        ) : (
          <p className={styles.empty}>아직 등록된 셀후기가 없습니다.</p>
        )}
      </main>
    </div>
  );
}
