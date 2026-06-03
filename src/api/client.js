const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

/**
 * Spring Boot API 연동 시 이 파일의 fetch 래퍼를 사용합니다.
 * 현재는 실제 요청을 보내지 않으며, 홈 화면은 목업 데이터를 사용합니다.
 */
export async function apiClient(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json();
}
