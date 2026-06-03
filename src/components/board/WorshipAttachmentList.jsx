import { IconChevronRight, IconDocument } from '../common/icons/Icons';
import styles from './WorshipAttachmentList.module.css';

export function WorshipAttachmentList({ attachments }) {
  if (!attachments?.length) {
    return null;
  }

  const handleClick = () => {
    console.log('[WorshipSetlist] 파일 다운로드 기능은 추후 제공됩니다.');
  };

  return (
    <section
      className={styles.section}
      aria-labelledby="worship-attachment-list-title"
    >
      <h2 id="worship-attachment-list-title" className={styles.sectionTitle}>
        첨부 악보
      </h2>
      <ul className={styles.list}>
        {attachments.map((file, index) => (
          <li
            key={file.id}
            className={index < attachments.length - 1 ? styles.row : styles.rowLast}
          >
            <button type="button" className={styles.fileButton} onClick={handleClick}>
              <span className={styles.fileIconWrap} aria-hidden="true">
                <IconDocument className={styles.fileIcon} />
                <span className={styles.fileType}>PDF</span>
              </span>
              <span className={styles.fileName}>{file.fileName}</span>
              <IconChevronRight className={styles.chevron} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
