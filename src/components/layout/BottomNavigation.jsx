import { NavLink } from 'react-router-dom';
import {
  IconBoard,
  IconCalendar,
  IconHome,
  IconRooms,
  IconUser,
} from '../common/icons/Icons';
import { bottomNavItems } from '../../data/homeMockData';
import styles from './BottomNavigation.module.css';

const NAV_ICONS = {
  home: IconHome,
  board: IconBoard,
  calendar: IconCalendar,
  room: IconRooms,
  profile: IconUser,
};

export function BottomNavigation() {
  return (
    <nav className={styles.nav} aria-label="주요 메뉴">
      <ul className={styles.list}>
        {bottomNavItems.map((item) => {
          const Icon = NAV_ICONS[item.icon];

          return (
            <li key={item.id} className={styles.item}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.active : ''}`
                }
                end={item.id === 'home'}
              >
                {({ isActive }) => (
                  <>
                    {isActive && <span className={styles.activeBar} aria-hidden="true" />}
                    <Icon className={styles.icon} />
                    <span className={styles.label}>{item.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
