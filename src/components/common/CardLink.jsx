import { IconChevronRight } from './icons/Icons';
import styles from './CardLink.module.css';

export function CardLink({ href, children, variant = 'blue' }) {
  return (
    <a href={href} className={`${styles.link} ${styles[variant]}`}>
      <span>{children}</span>
      <IconChevronRight className={styles.chevron} aria-hidden="true" />
    </a>
  );
}
