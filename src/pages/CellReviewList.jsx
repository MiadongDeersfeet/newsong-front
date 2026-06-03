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
          함께 나눈 말씀과 은혜를 돌아보세요
          <br />
          주일별 셀모임 후기를 확인할 수 있습니다.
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
