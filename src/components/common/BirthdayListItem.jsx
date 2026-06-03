import { DefaultAvatar } from './DefaultAvatar';
import styles from './BirthdayListItem.module.css';

function formatBirthdayDisplay(person) {
  if (person.dayOfWeek) {
    return `${person.birthday} (${person.dayOfWeek})`;
  }
  return person.birthday;
}

export function BirthdayListItem({ person }) {
  return (
    <li className={styles.item}>
      <DefaultAvatar
        src={person.profileImage}
        alt={`${person.name} 프로필`}
        size="sm"
      />
      <span className={styles.name}>{person.name}</span>
      <span className={styles.date}>{formatBirthdayDisplay(person)}</span>
    </li>
  );
}
