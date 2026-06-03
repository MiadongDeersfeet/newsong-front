import styles from './BirthdayListItem.module.css';

function getInitial(name) {
  return name.charAt(0);
}

export function BirthdayListItem({ person }) {
  return (
    <li className={styles.item}>
      <span className={styles.avatar} aria-hidden="true">
        {getInitial(person.name)}
      </span>
      <span className={styles.name}>{person.name}</span>
      <span className={styles.date}>{person.birthday}</span>
    </li>
  );
}
