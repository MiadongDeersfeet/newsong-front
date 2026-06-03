import { getCellLeaderName } from './cellReviewUtils';

export function mapCellMeetingsToBoardPosts(meetings) {
  return meetings.map((meeting) => ({
    id: `cellReview-${meeting.meetingId}`,
    category: 'cellReview',
    categoryLabel: '셀후기',
    title: meeting.title,
    author: getCellLeaderName(meeting.cellName),
    createdAt: meeting.sundayDate,
    preview:
      meeting.reviewCount > 0
        ? `후기 ${meeting.reviewCount}개 · 참여 ${meeting.participantCount}명`
        : '등록된 후기를 확인해 보세요.',
    linkTo: `/cell-reviews/${meeting.meetingId}`,
    meetingId: meeting.meetingId,
  }));
}

export function mapWorshipSetlistsToBoardPosts(setlists) {
  return setlists.map((setlist) => {
    const previewParts = [`찬양 ${setlist.songCount}곡`];
    if (setlist.newSongCount > 0) {
      previewParts.push(`새 곡 ${setlist.newSongCount}곡`);
    }
    if (setlist.attachments?.length > 0) {
      previewParts.push('악보 첨부');
    }

    return {
      id: setlist.id,
      category: 'worshipSetlist',
      categoryLabel: '찬양콘티',
      title: setlist.title,
      author: setlist.writer,
      createdAt: setlist.createdAt,
      preview: previewParts.join(' · '),
      linkTo: `/board/worship-setlists/${setlist.id}`,
    };
  });
}

export function getWorshipSetlistById(setlists, postId) {
  return setlists.find((setlist) => setlist.id === postId) ?? null;
}

export function mergeBoardPosts(
  noticePosts,
  prayerPosts,
  cellReviewPosts,
  worshipSetlistPosts = [],
) {
  return [
    ...noticePosts,
    ...prayerPosts,
    ...cellReviewPosts,
    ...worshipSetlistPosts,
  ];
}

export function sortBoardPostsByDateDesc(posts) {
  return [...posts].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );
}

export function filterBoardPostsByCategory(posts, categoryId) {
  if (categoryId === 'all') {
    return posts;
  }
  return posts.filter((post) => post.category === categoryId);
}

export function formatBoardDate(dateStr) {
  const [year, month, day] = dateStr.split('-');
  return `${year}. ${Number(month)}. ${Number(day)}.`;
}
