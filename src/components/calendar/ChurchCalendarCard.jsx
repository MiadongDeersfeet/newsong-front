import { useMemo } from 'react';
import { DayPicker, DayButton } from '@daypicker/react';
import { ko } from '@daypicker/react/locale/ko';
import '@daypicker/react/style.css';
import '../../styles/calendar.css';
import {
  addMonths,
  formatMonthYear,
  getBirthdayDatesInMonth,
  getEventDatesInMonth,
  getToday,
} from '../../utils/calendarUtils';
import { CalendarLegend } from './CalendarLegend';
import styles from './ChurchCalendarCard.module.css';

function ChurchCalendarDayButton({ day, modifiers, ...buttonProps }) {
  const showEventDot = modifiers.hasEvent;
  const showBirthdayDot = modifiers.hasBirthday;
  const isSelected = modifiers.selected;

  return (
    <DayButton day={day} modifiers={modifiers} {...buttonProps}>
      <span className={styles.dayNumber}>{day.date.getDate()}</span>
      {(showEventDot || showBirthdayDot) && (
        <span className={styles.markers} aria-hidden="true">
          {showEventDot && (
            <span
              className={isSelected ? styles.eventDotSelected : styles.eventDot}
            />
          )}
          {showBirthdayDot && (
            <span
              className={isSelected ? styles.birthdayDotSelected : styles.birthdayDot}
            />
          )}
        </span>
      )}
    </DayButton>
  );
}

export function ChurchCalendarCard({
  events,
  birthdays,
  month,
  onMonthChange,
  selectedDate,
  onSelectDate,
}) {
  const today = getToday();

  const eventDates = useMemo(
    () => getEventDatesInMonth(events, month.getFullYear(), month.getMonth()),
    [events, month],
  );

  const birthdayDates = useMemo(
    () => getBirthdayDatesInMonth(birthdays, month.getFullYear(), month.getMonth()),
    [birthdays, month],
  );

  const handlePreviousMonth = () => {
    onMonthChange(addMonths(month, -1));
  };

  const handleNextMonth = () => {
    onMonthChange(addMonths(month, 1));
  };

  return (
    <article className={styles.card}>
      <div className={styles.monthNav}>
        <button
          type="button"
          className={styles.navButton}
          onClick={handlePreviousMonth}
          aria-label="이전 달"
        >
          ‹
        </button>
        <h2 className={styles.monthTitle}>{formatMonthYear(month)}</h2>
        <button
          type="button"
          className={styles.navButton}
          onClick={handleNextMonth}
          aria-label="다음 달"
        >
          ›
        </button>
      </div>

      <div className={`${styles.pickerWrap} church-calendar`}>
        <DayPicker
          mode="single"
          locale={ko}
          weekStartsOn={0}
          fixedWeeks
          hideNavigation
          month={month}
          onMonthChange={onMonthChange}
          selected={selectedDate}
          onSelect={(date) => date && onSelectDate(date)}
          today={today}
          modifiers={{
            hasEvent: eventDates,
            hasBirthday: birthdayDates,
          }}
          components={{
            DayButton: ChurchCalendarDayButton,
          }}
        />
      </div>

      <CalendarLegend />
    </article>
  );
}
