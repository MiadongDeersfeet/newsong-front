import {
  noticeBoardPosts,
  prayerBoardPosts,
  worshipSetlistMockData,
} from '../data/boardMockData';
import { cellMeetingMockData } from '../data/cellReviewMockData';
import {
  mapCellMeetingsToBoardPosts,
  mapWorshipSetlistsToBoardPosts,
  mergeBoardPosts,
  sortBoardPostsByDateDesc,
} from '../utils/boardUtils';
import { sortMeetingsByDateDesc } from '../utils/cellReviewUtils';

/**
 * 게시판 통합 목록 데이터.
 * API 연동 시 공지·기도편지·셀후기 API를 이 훅에서 합칩니다.
 */
export function useBoardData() {
  const cellReviewPosts = mapCellMeetingsToBoardPosts(
    sortMeetingsByDateDesc(cellMeetingMockData),
  );

  const worshipSetlistPosts = mapWorshipSetlistsToBoardPosts(
    worshipSetlistMockData,
  );

  const allPosts = sortBoardPostsByDateDesc(
    mergeBoardPosts(
      noticeBoardPosts,
      prayerBoardPosts,
      cellReviewPosts,
      worshipSetlistPosts,
    ),
  );

  return {
    noticePosts: noticeBoardPosts,
    prayerPosts: prayerBoardPosts,
    cellReviewPosts,
    worshipSetlistPosts,
    worshipSetlists: worshipSetlistMockData,
    allPosts,
    isLoading: false,
    error: null,
  };
}
