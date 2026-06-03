import { Link } from 'react-router-dom';
import {
  IconBook,
  IconCalendar,
  IconChat,
  IconDocument,
  IconEnvelopeHeart,
} from '../common/icons/Icons';
import styles from './QuickMenuItem.module.css';

const MENU_ICONS = {
  meditation: IconBook,
  'prayer-letter': IconEnvelopeHeart,
  'sermon-summary': IconDocument,
  calendar: IconCalendar,
  'declaration-room': IconChat,
};

export function QuickMenuItem({ menu }) {
  const Icon = MENU_ICONS[menu.id] || IconBook;

  return (
    <li className={styles.item}>
      <Link to={menu.path} className={styles.link}>
        <span className={`${styles.iconBox} ${styles[menu.color]}`}>
          <Icon className={styles.icon} aria-hidden="true" />
        </span>
        <span className={styles.label}>{menu.label}</span>
      </Link>
    </li>
  );
}
