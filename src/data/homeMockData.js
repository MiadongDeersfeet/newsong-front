export const churchMotto = {
  title: '독수리같이 새 힘을 주시리니',
  verse: '이사야 40:31',
  description:
    '오직 여호와를 앙망하는 자는 새 힘을 얻으리니 독수리가 날개 치며 올라감 같을 것이요',
};

export const quickMenus = [
  { id: 'notice', label: '공지사항', path: '/notice', color: 'green' },
  { id: 'prayer-letter', label: '기도편지', path: '/prayer-letters', color: 'blue' },
  { id: 'cell-reflections', label: '셀후기', path: '/cell-reflections', color: 'yellow' },
  { id: 'calendar', label: '캘린더', path: '/calendar', color: 'teal' },
  { id: 'declaration-room', label: '선포방', path: '/rooms', color: 'indigo' },
];

export const weeklySchedules = [
  {
    id: 1,
    type: '예배',
    title: '화요예배',
    time: '19:30',
    description: '김요한 목사',
  },
  {
    id: 2,
    type: '기도회',
    title: '금요기도회',
    time: '20:00',
    description: '',
  },
  {
    id: 3,
    type: '예배',
    title: '주일예배',
    time: '11:00',
    description: '',
  },
];

export const latestPrayerLetter = {
  id: 1,
  date: '2026년 6월 1일',
  writer: '박금미 선교사',
  preview:
    '지난 한 주도 하나님이 함께하심을 경험했습니다. 기도해 주셔서 감사합니다.',
  detailPath: '/prayer-letters',
  isNew: true,
};

export const monthlyBirthdays = [
  { id: 1, name: '김철기', birthday: '6.05', dayOfWeek: '목' },
  { id: 2, name: '박총신', birthday: '6.18', dayOfWeek: '수' },
  { id: 3, name: '김대숙', birthday: '6.29', dayOfWeek: '일' },
];

export const homeCardLinks = {
  weeklySchedule: '/calendar',
  prayerLetter: '/prayer-letters',
  birthdays: '/calendar/birthdays',
};

export const bottomNavItems = [
  { id: 'home', label: '홈', path: '/', icon: 'home' },
  { id: 'board', label: '게시판', path: '/board', icon: 'board' },
  { id: 'calendar', label: '캘린더', path: '/calendar', icon: 'calendar' },
  { id: 'room', label: '모임방', path: '/rooms', icon: 'room' },
  { id: 'profile', label: '내정보', path: '/profile', icon: 'profile' },
];
