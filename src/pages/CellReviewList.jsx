import { useEffect, useRef, useState } from 'react';
import { CellMeetingListItem } from '../components/cellReview/CellMeetingListItem';
import { CellMeetingPagination } from '../components/cellReview/CellMeetingPagination';
import { useCellReviewData } from '../hooks/useCellReviewData';
import { getTotalPages, paginateMeetings } from '../utils/cellReviewUtils';
import styles from './CellReviewList.module.css';

export function CellReviewList() {
  const { meetings } = useCellReviewData();
  const [currentPage, setCurrentPage] = useState(1);
  const listTopRef = useRef(null);
  const totalPages = getTotalPages(meetings);
  const pageMeetings = paginateMeetings(meetings, currentPage);

  useEffect(() => {
    listTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader} ref={listTopRef}>
        <h1 className={styles.title}>셀후기</h1>
        <p className={styles.subtitle}>
        서로 돌아보아 사랑과 선행을 격려하며<br />
모이기를 폐하는 어떤 사람들의 습관과 같이 하지 말고<br />
오직 권하여 그 날이 가까움을 볼수록 더욱 그리하자.<br />
히브리서 10:24–25
        </p>
      </header>

      <main className={styles.main}>
        <ul className={styles.list}>
          {pageMeetings.map((meeting) => (
            <CellMeetingListItem key={meeting.meetingId} meeting={meeting} />
          ))}
        </ul>
        <CellMeetingPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </main>
    </div>
  );
}
