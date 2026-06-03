import { AppHeader } from '../components/layout/AppHeader';
import { ChurchMottoBanner } from '../components/home/ChurchMottoBanner';
import { QuickMenuGrid } from '../components/home/QuickMenuGrid';
import { WeeklyScheduleCard } from '../components/home/WeeklyScheduleCard';
import { PrayerLetterCard } from '../components/home/PrayerLetterCard';
import { MonthlyBirthdayCard } from '../components/home/MonthlyBirthdayCard';
import { useHomeData } from '../hooks/useHomeData';
import styles from './Home.module.css';

export function Home() {
  const {
    churchMotto,
    quickMenus,
    weeklySchedules,
    latestPrayerLetter,
    monthlyBirthdays,
  } = useHomeData();

  return (
    <div className={styles.page}>
      <AppHeader />
      <main className={styles.main}>
        <ChurchMottoBanner motto={churchMotto} />
        <QuickMenuGrid menus={quickMenus} />
        <section className={styles.contentGrid} aria-label="홈 콘텐츠">
          <WeeklyScheduleCard schedules={weeklySchedules} />
          <PrayerLetterCard letter={latestPrayerLetter} />
          <MonthlyBirthdayCard birthdays={monthlyBirthdays} />
        </section>
      </main>
    </div>
  );
}
