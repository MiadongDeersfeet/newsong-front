import { IconBell } from '../common/icons/Icons';
import { DefaultAvatar } from '../common/DefaultAvatar';
import churchLogo from '../../assets/church-logo.png';
import styles from './AppHeader.module.css';

export function AppHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <img src={churchLogo} alt="새노래교회 로고" className={styles.logo} />
        <h1 className={styles.title}>새노래교회</h1>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.iconButton} aria-label="알림">
          <IconBell className={styles.actionIcon} />
        </button>
        <button type="button" className={styles.profileButton} aria-label="내정보">
          <DefaultAvatar size="md" alt="내 프로필" />
        </button>
      </div>
    </header>
  );
}
