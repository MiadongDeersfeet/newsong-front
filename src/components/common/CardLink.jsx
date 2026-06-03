import { Link } from 'react-router-dom';
import { IconChevronRight } from './icons/Icons';
import styles from './CardLink.module.css';

export function CardLink({ to, children, variant = 'blue' }) {
  return (
    <Link to={to} className={`${styles.link} ${styles[variant]}`}>
      <span>{children}</span>
      <IconChevronRight className={styles.chevron} aria-hidden="true" />
    </Link>
  );
}
