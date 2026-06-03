import { mockBirthdays, mockChurchEvents } from '../data/calendarMockData';

/**
 * 캘린더 데이터 소스.
 * API 연동 시 year, month 기준으로 calendarApi 호출로 교체합니다.
 */
export function useCalendarData() {
  return {
    events: mockChurchEvents,
    birthdays: mockBirthdays,
    isLoading: false,
    error: null,
  };
}
