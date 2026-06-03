import styles from './WorshipSongList.module.css';

function formatOrder(order) {
  return String(order).padStart(2, '0');
}

export function WorshipSongList({ songs }) {
  return (
    <section className={styles.section} aria-labelledby="worship-song-list-title">
      <h2 id="worship-song-list-title" className={styles.sectionTitle}>
        곡 순서
      </h2>
      <ol className={styles.list}>
        {songs.map((song, index) => (
          <li
            key={song.order}
            className={index < songs.length - 1 ? styles.row : styles.rowLast}
          >
            <span className={styles.order}>{formatOrder(song.order)}</span>
            <div className={styles.songMain}>
              <p className={styles.songTitle}>{song.title}</p>
              {song.isNew ? (
                <span className={styles.newBadge}>새 곡</span>
              ) : null}
            </div>
            <span className={styles.key}>{song.key}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
