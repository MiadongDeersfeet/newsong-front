import { CardHeader } from '../common/CardHeader';
import { CardLink } from '../common/CardLink';
import { BirthdayListItem } from '../common/BirthdayListItem';
import { IconCake } from '../common/icons/Icons';
import { homeCardLinks } from '../../data/homeMockData';
import styles from './HomeCard.module.css';

export function MonthlyBirthdayCard({ birthdays }) {
  const detailPath = homeCardLinks.birthdays;
  const hasBirthdays = birthdays.length > 0;

  return (
    <article className={styles.card}>
      <CardHeader
        icon={<IconCake className={styles.headerIconGold} />}
        title="이번 달 생일자"
        to={detailPath}
      />
      {hasBirthdays ? (
        <ul className={styles.list}>
          {birthdays.map((person) => (
            <BirthdayListItem key={person.id} person={person} />
          ))}
        </ul>
      ) : (
        <p className={styles.emptyText}>이번 달 생일자가 없습니다.</p>
      )}
      <footer className={styles.footer}>
        <CardLink to={detailPath} variant="gold">
          모두 보기
        </CardLink>
      </footer>
    </article>
  );
}
