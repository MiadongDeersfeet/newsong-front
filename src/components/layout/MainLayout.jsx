import { Outlet } from 'react-router-dom';
import { BottomNavigation } from './BottomNavigation';
import styles from './MainLayout.module.css';

export function MainLayout() {
  return (
    <div className={styles.layout}>
      <Outlet />
      <BottomNavigation />
    </div>
  );
}
