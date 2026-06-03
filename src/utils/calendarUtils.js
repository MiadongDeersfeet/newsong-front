const WEEKDAY_LABELS = ['일', '월', '화', '수', '목', '금', '토'];

const EVENT_TYPE_LABELS = {
  WORSHIP: '예배',
  CELL_MEETING: '셀모임',
  PRAYER_MEETING: '기도회',
};

export function parseLocalDate(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function toMonthDayKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}-${day}`;
}

export function isSameLocalDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function getToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function formatMonthYear(date) {
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월`;
}

export function formatSelectedDateHeading(date) {
  const weekday = WEEKDAY_LABELS[date.getDay()];
  return `${date.getMonth() + 1}월 ${date.getDate()}일 ${weekday}요일`;
}

export function getEventTypeLabel(eventType) {
  return EVENT_TYPE_LABELS[eventType] || eventType;
}

export function formatEventTime(event) {
  if (!event.startTime) {
    return '';
  }
  if (event.endTime) {
    return `${event.startTime} – ${event.endTime}`;
  }
  return event.startTime;
}

export function filterEventsByDate(events, date) {
  const key = toDateKey(date);
  return events.filter((event) => event.eventDate === key);
}

export function filterBirthdaysByDate(birthdays, date) {
  const monthDay = toMonthDayKey(date);
  return birthdays.filter((person) => person.birthdayMonthDay === monthDay);
}

function getMonthPrefix(year, monthIndex) {
  const month = String(monthIndex + 1).padStart(2, '0');
  return `${year}-${month}`;
}

export function getEventDatesInMonth(events, year, monthIndex) {
  const prefix = getMonthPrefix(year, monthIndex);
  const uniqueKeys = new Set(
    events.filter((event) => event.eventDate.startsWith(prefix)).map((event) => event.eventDate),
  );
  return [...uniqueKeys].map(parseLocalDate);
}

export function getBirthdayDatesInMonth(birthdays, year, monthIndex) {
  const month = String(monthIndex + 1).padStart(2, '0');
  return birthdays
    .filter((person) => person.birthdayMonthDay.startsWith(`${month}-`))
    .map((person) => parseLocalDate(`${year}-${person.birthdayMonthDay}`));
}

export function addMonths(date, amount) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}
