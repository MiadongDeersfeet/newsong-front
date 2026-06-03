import { IconChurch, IconPrayer, IconWorship } from './icons/Icons';
import { getScheduleTypeStyle, formatScheduleLine } from '../../utils/schedule';
import styles from './ScheduleListItem.module.css';

const ICON_MAP = {
  worship: IconWorship,
  prayer: IconPrayer,
  church: IconChurch,
  default: IconWorship,
};

const STYLE_MAP = {
  worship: styles.iconWorship,
  prayer: styles.iconPrayer,
  church: styles.iconChurch,
  default: styles.iconDefault,
};

export function ScheduleListItem({ schedule }) {
  const typeStyle = getScheduleTypeStyle(schedule.type, schedule.title);
  const Icon = ICON_MAP[typeStyle] || ICON_MAP.default;
  const iconClass = STYLE_MAP[typeStyle] || STYLE_MAP.default;

  return (
    <li className={styles.item}>
      <span className={`${styles.iconBadge} ${iconClass}`}>
        <Icon className={styles.icon} />
      </span>
      <span className={styles.text}>{formatScheduleLine(schedule)}</span>
    </li>
  );
}
