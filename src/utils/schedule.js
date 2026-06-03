const SCHEDULE_TYPE_STYLES = {
  예배: 'worship',
  기도회: 'prayer',
};

export function getScheduleTypeStyle(type, title = '') {
  if (title === '주일예배') {
    return 'church';
  }
  return SCHEDULE_TYPE_STYLES[type] || 'default';
}

export function formatScheduleLine(schedule) {
  const parts = [schedule.title, schedule.time];
  if (schedule.description) {
    parts.push(schedule.description);
  }
  return parts.join(' · ');
}
