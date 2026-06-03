import { AppHeader } from '../components/layout/AppHeader';
import { ChurchMottoBanner } from '../components/home/ChurchMottoBanner';
import { QuickMenuGrid } from '../components/home/QuickMenuGrid';
import { WeeklyScheduleCard } from '../components/home/WeeklyScheduleCard';
import { SermonSummaryCard } from '../components/home/SermonSummaryCard';
import { PrayerLetterCard } from '../components/home/PrayerLetterCard';
import { MonthlyBirthdayCard } from '../components/home/MonthlyBirthdayCard';
import { useHomeData } from '../hooks/useHomeData';
import styles from './Home.module.css';

export function Home() {
  const {
    churchMotto,
    quickMenus,
    weeklySchedules,
    sermonSummary,
    latestPrayerLetter,
    monthlyBirthdays,
  } = useHomeData();

  return (
    <div className={styles.page}>
      <AppHeader />
      <main className={styles.main}>
        <ChurchMottoBanner motto={churchMotto} />
        <QuickMenuGrid menus={quickMenus} />
        <div className={styles.contentGrid}>
          <div className={styles.column}>
            <WeeklyScheduleCard schedules={weeklySchedules} />
            <MonthlyBirthdayCard birthdays={monthlyBirthdays} />
          </div>
          <div className={styles.column}>
            <SermonSummaryCard summary={sermonSummary} />
            <PrayerLetterCard letter={latestPrayerLetter} />
          </div>
        </div>
      </main>
    </div>
  );
}
