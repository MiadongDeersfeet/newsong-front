import { DefaultAvatar } from '../common/DefaultAvatar';
import {
  filterBirthdaysByDate,
  filterEventsByDate,
  formatEventTime,
  formatSelectedDateHeading,
  getEventTypeLabel,
} from '../../utils/calendarUtils';
import styles from './SelectedDateSchedule.module.css';

export function SelectedDateSchedule({ selectedDate, events, birthdays }) {
  const dayEvents = filterEventsByDate(events, selectedDate);
  const dayBirthdays = filterBirthdaysByDate(birthdays, selectedDate);
  const hasContent = dayEvents.length > 0 || dayBirthdays.length > 0;

  return (
    <article className={styles.card}>
      <h2 className={styles.dateTitle}>{formatSelectedDateHeading(selectedDate)}</h2>

      {!hasContent && (
        <p className={styles.empty}>등록된 일정이 없습니다.</p>
      )}

      {dayEvents.length > 0 && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>교회 일정</h3>
          <ul className={styles.list}>
            {dayEvents.map((event) => (
              <li key={event.eventId} className={styles.eventItem}>
                <div className={styles.eventHeader}>
                  <span className={styles.eventTitle}>{event.title}</span>
                  <span className={styles.badge}>{getEventTypeLabel(event.eventType)}</span>
                </div>
                {formatEventTime(event) && (
                  <p className={styles.meta}>시간 · {formatEventTime(event)}</p>
                )}
                {event.location && (
                  <p className={styles.meta}>장소 · {event.location}</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {dayBirthdays.length > 0 && (
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>생일자</h3>
          <ul className={styles.birthdayList}>
            {dayBirthdays.map((person) => (
              <li key={person.memberId} className={styles.birthdayItem}>
                <DefaultAvatar size="sm" alt={`${person.displayName} 프로필`} />
                <span className={styles.birthdayName}>{person.displayName}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
