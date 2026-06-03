import { Link } from 'react-router-dom';
import { IconChevronRight } from './icons/Icons';
import styles from './CardHeader.module.css';

export function CardHeader({ icon, title, to, onClick }) {
  const showChevron = Boolean(to || onClick);
  const content = (
    <>
      <span className={styles.iconWrap}>{icon}</span>
      <h2 className={styles.title}>{title}</h2>
      {showChevron && <IconChevronRight className={styles.chevron} aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={styles.header} aria-label={`${title} 상세 보기`}>
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        className={styles.header}
        onClick={onClick}
        aria-label={`${title} 상세 보기`}
      >
        {content}
      </button>
    );
  }

  return <div className={styles.header}>{content}</div>;
}
