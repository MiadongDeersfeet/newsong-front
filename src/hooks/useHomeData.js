import {
  churchMotto,
  quickMenus,
  weeklySchedules,
  sermonSummary,
  latestPrayerLetter,
  monthlyBirthdays,
} from '../data/homeMockData';

/**
 * 홈 화면 데이터 소스.
 * API 연동 시 이 훅 내부에서 apiClient 호출로 교체하면 됩니다.
 */
export function useHomeData() {
  return {
    churchMotto,
    quickMenus,
    weeklySchedules,
    sermonSummary,
    latestPrayerLetter,
    monthlyBirthdays,
    isLoading: false,
    error: null,
  };
}
