const YOUTUBE_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

/**
 * YouTube URL 또는 videoId에서 11자리 videoId를 추출합니다.
 * @param {string} urlOrId
 * @returns {string|null}
 */
export function extractYouTubeVideoId(urlOrId) {
  if (!urlOrId || typeof urlOrId !== 'string') {
    return null;
  }

  const trimmed = urlOrId.trim();
  if (!trimmed) {
    return null;
  }

  if (YOUTUBE_ID_PATTERN.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '');

    if (host === 'youtu.be') {
      const id = url.pathname.slice(1).split('/')[0];
      return YOUTUBE_ID_PATTERN.test(id) ? id : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (url.pathname.startsWith('/embed/')) {
        const id = url.pathname.split('/')[2];
        return YOUTUBE_ID_PATTERN.test(id) ? id : null;
      }

      const v = url.searchParams.get('v');
      return v && YOUTUBE_ID_PATTERN.test(v) ? v : null;
    }
  } catch {
    return null;
  }

  return null;
}

export function getYouTubeEmbedUrl(urlOrId) {
  const videoId = extractYouTubeVideoId(urlOrId);
  if (!videoId) {
    return null;
  }
  return `https://www.youtube.com/embed/${videoId}`;
}

export function hasValidYouTubeVideo(urlOrId) {
  return extractYouTubeVideoId(urlOrId) !== null;
}
