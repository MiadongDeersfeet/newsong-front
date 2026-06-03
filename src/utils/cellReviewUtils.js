const PAGE_SIZE = 5;

export function getCellReviewPageSize() {
  return PAGE_SIZE;
}

export function sortMeetingsByDateDesc(meetings) {
  return [...meetings].sort((a, b) => b.sundayDate.localeCompare(a.sundayDate));
}

export function paginateMeetings(meetings, page) {
  const start = (page - 1) * PAGE_SIZE;
  return meetings.slice(start, start + PAGE_SIZE);
}

export function getTotalPages(meetings) {
  return Math.max(1, Math.ceil(meetings.length / PAGE_SIZE));
}

export function formatSundayLabel(sundayDate) {
  const [year, month, day] = sundayDate.split('-');
  return `${year}.${month}.${day} 주일`;
}

export function formatReviewCreatedAt(isoString) {
  const date = new Date(isoString);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${month}월 ${day}일 작성`;
}

export function getMeetingById(meetings, meetingId) {
  const id = Number(meetingId);
  return meetings.find((meeting) => meeting.meetingId === id) ?? null;
}

export function getReviewsByMeetingId(feedMap, meetingId) {
  const id = Number(meetingId);
  return feedMap[id] ?? [];
}
