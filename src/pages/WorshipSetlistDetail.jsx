import { Link, useParams } from 'react-router-dom';
import { NewSongVideoSection } from '../components/board/NewSongVideoSection';
import { WorshipAttachmentList } from '../components/board/WorshipAttachmentList';
import { WorshipSongList } from '../components/board/WorshipSongList';
import { worshipSetlistMockData } from '../data/boardMockData';
import { formatBoardDate, getWorshipSetlistById } from '../utils/boardUtils';
import styles from './WorshipSetlistDetail.module.css';

export function WorshipSetlistDetail() {
  const { postId } = useParams();
  const setlist = getWorshipSetlistById(worshipSetlistMockData, postId);

  if (!setlist) {
    return (
      <div className={styles.page}>
        <div className={styles.notFound}>
          <p className={styles.notFoundText}>찬양콘티를 찾을 수 없습니다.</p>
          <Link to="/board" className={styles.backButton}>
            게시판으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <Link to="/board" className={styles.backLink}>
          ‹ 게시판
        </Link>
        <h1 className={styles.pageTitle}>찬양콘티</h1>
      </header>

      <main className={styles.main}>
        <section className={styles.hero}>
          <span className={styles.categoryBadge}>{setlist.categoryLabel}</span>
          <h2 className={styles.title}>{setlist.title}</h2>
          <p className={styles.serviceMeta}>
            {setlist.serviceType} · {setlist.worshipDate}
          </p>
          <p className={styles.writerMeta}>
            작성자 {setlist.writer} · 작성일 {formatBoardDate(setlist.createdAt)}
          </p>
        </section>

        <WorshipSongList songs={setlist.songs} />
        <WorshipAttachmentList attachments={setlist.attachments} />
        <NewSongVideoSection songs={setlist.songs} />
      </main>
    </div>
  );
}
