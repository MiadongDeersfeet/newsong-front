import styles from './CalendarLegend.module.css';

export function CalendarLegend() {
  return (
    <div className={styles.legend} aria-label="캘린더 범례">
      <span className={styles.item}>
        <span className={`${styles.dot} ${styles.eventDot}`} aria-hidden="true" />
        교회 일정
      </span>
      <span className={styles.item}>
        <span className={`${styles.dot} ${styles.birthdayDot}`} aria-hidden="true" />
        생일자
      </span>
    </div>
  );
}
