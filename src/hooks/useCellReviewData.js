import { cellMeetingMockData, cellReviewFeedMockData } from '../data/cellReviewMockData';
import { sortMeetingsByDateDesc } from '../utils/cellReviewUtils';

/**
 * 셀후기 데이터 소스.
 * API 연동 시 이 훅에서 목록·피드 API 호출로 교체합니다.
 */
export function useCellReviewData() {
  return {
    meetings: sortMeetingsByDateDesc(cellMeetingMockData),
    reviewFeedMap: cellReviewFeedMockData,
    isLoading: false,
    error: null,
  };
}
