import { Link } from 'react-router-dom';
import { formatBoardDate } from '../../utils/boardUtils';
import styles from './BoardPostItem.module.css';

const badgeClassByCategory = {
  notice: styles.badgeNotice,
  prayer: styles.badgePrayer,
  cellReview: styles.badgeCellReview,
  worshipSetlist: styles.badgeWorship,
};

function getSubline(post) {
  if (
    post.category === 'notice' ||
    post.category === 'prayer' ||
    post.category === 'cellReview' ||
    post.category === 'worshipSetlist'
  ) {
    return post.preview ?? null;
  }
  return null;
}

export function BoardPostItem({ post }) {
  const badgeClass = badgeClassByCategory[post.category] ?? styles.badgeNotice;
  const subline = getSubline(post);
  const itemClass =
    post.category === 'cellReview' || post.category === 'worshipSetlist'
      ? styles.itemCompact
      : styles.item;

  const content = (
    <article className={itemClass}>
      <div className={styles.titleRow}>
        <span className={`${styles.badge} ${badgeClass}`}>{post.categoryLabel}</span>
        <h2 className={styles.title}>{post.title}</h2>
      </div>
      {subline ? <p className={styles.subline}>{subline}</p> : null}
      <div className={styles.meta}>
        <span className={styles.author}>{post.author}</span>
        <time className={styles.date} dateTime={post.createdAt}>
          {formatBoardDate(post.createdAt)}
        </time>
      </div>
    </article>
  );

  if (post.linkTo) {
    return (
      <li className={styles.listItem}>
        <Link to={post.linkTo} className={styles.link}>
          {content}
        </Link>
      </li>
    );
  }

  const handleClick = () => {
    console.log('[Board] post clicked:', post.id, post.category);
  };

  return (
    <li className={styles.listItem}>
      <button type="button" className={styles.link} onClick={handleClick}>
        {content}
      </button>
    </li>
  );
}
