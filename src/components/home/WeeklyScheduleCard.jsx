import { CardHeader } from '../common/CardHeader';
import { CardLink } from '../common/CardLink';
import { ScheduleListItem } from '../common/ScheduleListItem';
import { IconCalendar } from '../common/icons/Icons';
import { homeCardLinks } from '../../data/homeMockData';
import styles from './HomeCard.module.css';

export function WeeklyScheduleCard({ schedules }) {
  const detailPath = homeCardLinks.weeklySchedule;
  const hasSchedules = schedules.length > 0;

  return (
    <article className={styles.card}>
      <CardHeader
        icon={<IconCalendar className={styles.headerIconBlue} />}
        title="이번 주 일정"
        to={detailPath}
      />
      {hasSchedules ? (
        <ul className={styles.list}>
          {schedules.map((schedule) => (
            <ScheduleListItem
              key={schedule.id}
              schedule={schedule}
              to={detailPath}
            />
          ))}
        </ul>
      ) : (
        <p className={styles.emptyText}>이번 주 등록된 일정이 없습니다.</p>
      )}
      <footer className={styles.footer}>
        <CardLink to={detailPath}>전체 일정 보기</CardLink>
      </footer>
    </article>
  );
}
