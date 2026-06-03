import { QuickMenuItem } from './QuickMenuItem';
import styles from './QuickMenuGrid.module.css';

export function QuickMenuGrid({ menus }) {
  return (
    <nav className={styles.grid} aria-label="주요 기능 바로가기">
      <ul className={styles.list}>
        {menus.map((menu) => (
          <QuickMenuItem key={menu.id} menu={menu} />
        ))}
      </ul>
    </nav>
  );
}
