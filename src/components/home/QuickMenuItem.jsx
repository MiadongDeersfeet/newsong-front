import { Link } from 'react-router-dom';
import {
  IconCalendar,
  IconChat,
  IconDocument,
  IconEnvelopeHeart,
  IconNotice,
} from '../common/icons/Icons';
import styles from './QuickMenuItem.module.css';

const MENU_ICONS = {
  notice: IconNotice,
  'prayer-letter': IconEnvelopeHeart,
  'cell-reflections': IconDocument,
  calendar: IconCalendar,
  'declaration-room': IconChat,
};

export function QuickMenuItem({ menu }) {
  const Icon = MENU_ICONS[menu.id] || IconNotice;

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
