import { CardHeader } from '../common/CardHeader';
import { CardLink } from '../common/CardLink';
import { ScheduleListItem } from '../common/ScheduleListItem';
import { IconCalendar } from '../common/icons/Icons';
import styles from './HomeCard.module.css';

export function WeeklyScheduleCard({ schedules }) {
  return (
    <article className={styles.card}>
      <CardHeader
        icon={<IconCalendar className={styles.headerIconBlue} />}
        title="이번 주 일정"
      />
      <ul className={styles.list}>
        {schedules.map((schedule) => (
          <ScheduleListItem key={schedule.id} schedule={schedule} />
        ))}
      </ul>
      <footer className={styles.footer}>
        <CardLink href="/calendar">전체 일정 보기</CardLink>
      </footer>
    </article>
  );
}
