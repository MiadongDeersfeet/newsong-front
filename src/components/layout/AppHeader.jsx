import { IconBell, IconMenorah, IconUser } from '../common/icons/Icons';
import styles from './AppHeader.module.css';

export function AppHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <span className={styles.logo} aria-hidden="true">
          <IconMenorah className={styles.logoIcon} />
        </span>
        <h1 className={styles.title}>새노래교회</h1>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.iconButton} aria-label="알림">
          <IconBell className={styles.actionIcon} />
        </button>
        <button type="button" className={styles.iconButton} aria-label="내정보">
          <IconUser className={styles.actionIcon} />
        </button>
      </div>
    </header>
  );
}
