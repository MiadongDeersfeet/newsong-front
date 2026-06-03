import { CardHeader } from '../common/CardHeader';
import { CardLink } from '../common/CardLink';
import { BirthdayListItem } from '../common/BirthdayListItem';
import { IconCake } from '../common/icons/Icons';
import styles from './HomeCard.module.css';

export function MonthlyBirthdayCard({ birthdays }) {
  return (
    <article className={styles.card}>
      <CardHeader
        icon={<IconCake className={styles.headerIconGold} />}
        title="이번 달 생일자"
      />
      <ul className={styles.list}>
        {birthdays.map((person) => (
          <BirthdayListItem key={person.id} person={person} />
        ))}
      </ul>
      <footer className={styles.footer}>
        <CardLink href="/calendar/birthdays" variant="gold">
          모두 보기
        </CardLink>
      </footer>
    </article>
  );
}
