import { boardCategoryFilters } from '../../data/boardMockData';
import styles from './BoardCategoryFilter.module.css';

export function BoardCategoryFilter({ selectedCategory, onCategoryChange }) {
  return (
    <div className={styles.wrapper} role="tablist" aria-label="게시판 카테고리">
      <div className={styles.scroll}>
        {boardCategoryFilters.map((filter) => {
          const isSelected = selectedCategory === filter.id;

          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={isSelected ? styles.buttonActive : styles.button}
              onClick={() => onCategoryChange(filter.id)}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
