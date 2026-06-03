import { DefaultAvatar } from '../common/DefaultAvatar';
import { formatReviewCreatedAt } from '../../utils/cellReviewUtils';
import styles from './CellReviewFeedCard.module.css';

export function CellReviewFeedCard({ review }) {
  return (
    <article className={styles.card}>
      <div className={styles.authorRow}>
        <DefaultAvatar
          src={review.authorProfileImage}
          alt={`${review.authorName} 프로필`}
          size="md"
        />
        <div className={styles.authorInfo}>
          <h2 className={styles.authorName}>{review.authorName}</h2>
          <time className={styles.createdAt} dateTime={review.createdAt}>
            {formatReviewCreatedAt(review.createdAt)}
          </time>
        </div>
      </div>
      <p className={styles.content}>{review.content}</p>
      {review.imageUrl && (
        <img src={review.imageUrl} alt="" className={styles.image} />
      )}
      <p className={styles.encouragement}>격려 {review.encouragementCount}</p>
    </article>
  );
}
