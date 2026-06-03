import { IconChevronRight } from './icons/Icons';
import styles from './CardHeader.module.css';

export function CardHeader({ icon, title, onClick }) {
  const Tag = onClick ? 'button' : 'div';

  return (
    <Tag
      type={onClick ? 'button' : undefined}
      className={styles.header}
      onClick={onClick}
      aria-label={onClick ? `${title} 상세 보기` : undefined}
    >
      <span className={styles.iconWrap}>{icon}</span>
      <h2 className={styles.title}>{title}</h2>
      <IconChevronRight className={styles.chevron} />
    </Tag>
  );
}
