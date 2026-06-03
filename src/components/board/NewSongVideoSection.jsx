import { getYouTubeEmbedUrl, hasValidYouTubeVideo } from '../../utils/youtube';
import styles from './NewSongVideoSection.module.css';

function SongVideoBlock({ song }) {
  const embedUrl = getYouTubeEmbedUrl(song.youtubeUrl);

  return (
    <article className={styles.videoBlock}>
      <div className={styles.songHeader}>
        <h3 className={styles.songTitle}>{song.title}</h3>
        <span className={styles.newBadge}>새 곡</span>
      </div>
      {embedUrl ? (
        <div className={styles.videoWrap}>
          <iframe
            className={styles.iframe}
            src={embedUrl}
            title={`${song.title} 연습 영상`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <div className={styles.placeholder} role="status">
          <p className={styles.placeholderTitle}>연습 영상 링크 준비 중</p>
          <p className={styles.placeholderText}>
            영상이 등록되면 이곳에서 바로 확인할 수 있습니다.
          </p>
          {song.youtubeUrl && !hasValidYouTubeVideo(song.youtubeUrl) ? (
            <p className={styles.placeholderHint}>
              유효한 YouTube URL을 등록하면 영상이 표시됩니다.
            </p>
          ) : null}
        </div>
      )}
    </article>
  );
}

export function NewSongVideoSection({ songs }) {
  const newSongs = songs.filter((song) => song.isNew);

  if (newSongs.length === 0) {
    return null;
  }

  return (
    <section
      className={styles.section}
      aria-labelledby="worship-new-song-video-title"
    >
      <h2 id="worship-new-song-video-title" className={styles.sectionTitle}>
        새로 배우는 곡
      </h2>
      <div className={styles.blocks}>
        {newSongs.map((song) => (
          <SongVideoBlock key={song.order} song={song} />
        ))}
      </div>
    </section>
  );
}
