import { useMemo, useState } from 'react';
import { BoardCategoryFilter } from '../components/board/BoardCategoryFilter';
import { BoardPostList } from '../components/board/BoardPostList';
import { useBoardData } from '../hooks/useBoardData';
import { filterBoardPostsByCategory } from '../utils/boardUtils';
import styles from './Board.module.css';

export function Board() {
  const { allPosts } = useBoardData();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visiblePosts = useMemo(
    () => filterBoardPostsByCategory(allPosts, selectedCategory),
    [allPosts, selectedCategory],
  );

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <h1 className={styles.title}>게시판</h1>
        <p className={styles.subtitle}>공지, 기도편지, 셀후기를 한곳에서 확인합니다</p>
      </header>

      <div className={styles.stickyBar}>
        <BoardCategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </div>

      <main className={styles.main}>
        <BoardPostList posts={visiblePosts} />
      </main>
    </div>
  );
}
