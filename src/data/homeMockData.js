export const churchMotto = {
  title: '독수리같이 새 힘을 주시리니',
  verse: '이사야 40:31',
  description:
    '오직 여호와를 앙망하는 자는 새 힘을 얻으리니 독수리가 날개 치며 올라감 같을 것이요',
};

export const quickMenus = [
  { id: 'meditation', label: '매일묵상', path: '/meditations', color: 'green' },
  { id: 'prayer-letter', label: '기도편지', path: '/prayer-letters', color: 'blue' },
  { id: 'sermon-summary', label: '말씀요약', path: '/sermons', color: 'yellow' },
  { id: 'calendar', label: '교회캘린더', path: '/calendar', color: 'green' },
  { id: 'declaration-room', label: '말씀선포방', path: '/rooms', color: 'indigo' },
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

export const sermonSummary = {
  title: '금주 목사님 말씀 요약',
  preview:
    '믿음은 보이지 않는 것을 믿는 것입니다. 하나님의 약속은 반드시 이루어지며, 그분의 때는 가장 완전합니다.',
};

export const latestPrayerLetter = {
  date: '2026년 6월 1일',
  writer: '이지혜 집사',
  preview:
    '지난 한 주도 하나님이 함께하심을 경험했습니다. 기도해 주셔서 감사합니다.',
};

export const monthlyBirthdays = [
  { id: 1, name: '김민수', birthday: '6.05' },
  { id: 2, name: '이하은', birthday: '6.18' },
  { id: 3, name: '박지훈', birthday: '6.29' },
];

export const bottomNavItems = [
  { id: 'home', label: '홈', path: '/', icon: 'home' },
  { id: 'board', label: '게시판', path: '/board', icon: 'board' },
  { id: 'calendar', label: '캘린더', path: '/calendar', icon: 'calendar' },
  { id: 'room', label: '모임방', path: '/rooms', icon: 'room' },
  { id: 'profile', label: '내정보', path: '/profile', icon: 'profile' },
];
