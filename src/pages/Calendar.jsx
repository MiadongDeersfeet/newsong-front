import { useState } from 'react';
import { ChurchCalendarCard } from '../components/calendar/ChurchCalendarCard';
import { SelectedDateSchedule } from '../components/calendar/SelectedDateSchedule';
import { useCalendarData } from '../hooks/useCalendarData';
import { getToday } from '../utils/calendarUtils';
import styles from './Calendar.module.css';

export function Calendar() {
  const { events, birthdays } = useCalendarData();
  const today = getToday();
  const [month, setMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState(today);

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <h1 className={styles.title}>새노래 캘린더</h1>
        <p className={styles.subtitle}>함께 기억하고 기도하는 일정</p>
      </header>

      <main className={styles.main}>
        <ChurchCalendarCard
          events={events}
          birthdays={birthdays}
          month={month}
          onMonthChange={setMonth}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />
        <SelectedDateSchedule
          selectedDate={selectedDate}
          events={events}
          birthdays={birthdays}
        />
      </main>
    </div>
  );
}
