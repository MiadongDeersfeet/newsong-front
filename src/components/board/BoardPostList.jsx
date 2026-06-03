import { BoardPostItem } from './BoardPostItem';
import styles from './BoardPostList.module.css';

export function BoardPostList({ posts }) {
  if (posts.length === 0) {
    return <p className={styles.empty}>등록된 게시글이 없습니다.</p>;
  }

  return (
    <div className={styles.panel}>
      <ul className={styles.list}>
        {posts.map((post) => (
          <BoardPostItem key={post.id} post={post} />
        ))}
      </ul>
    </div>
  );
}
