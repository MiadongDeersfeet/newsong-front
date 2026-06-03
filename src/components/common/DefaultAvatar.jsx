import styles from './DefaultAvatar.module.css';

/**
 * 프로필 이미지 없을 때 카카오톡·인스타그램 스타일 기본 아바타
 * (연한 회색 배경 + 실루엣 아이콘)
 */
export function DefaultAvatar({ src, alt = '프로필', size = 'sm', className = '' }) {
  const sizeClass = styles[size] ?? styles.sm;
  const classes = `${styles.avatar} ${sizeClass} ${className}`.trim();

  if (src) {
    return <img src={src} alt={alt} className={`${classes} ${styles.photo}`} />;
  }

  return (
    <span className={`${classes} ${styles.placeholder}`} role="img" aria-label={alt}>
      <svg className={styles.silhouette} viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="9" r="3.75" fill="currentColor" />
        <path
          d="M5 20.5c.6-3.2 3.2-5.5 7-5.5s6.4 2.3 7 5.5"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}
