import { drive } from './drive';

const youtubeId = (t) => {
  const m = t.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/);
  return m ? m[1] : null;
};

const driveId = (t) => {
  const m = t.match(/\/d\/([\w-]{10,})/) || t.match(/[?&]id=([\w-]{10,})/);
  if (m) return m[1];
  return /^[\w-]{20,}$/.test(t) ? t : null;
};

/* Turns a Drive, YouTube or Facebook link into something an iframe can play. */
export const toVideo = (link) => {
  const t = (link || '').trim();
  if (!t) return null;
  const yt = youtubeId(t);
  if (yt) return { embed: `https://www.youtube.com/embed/${yt}?autoplay=1&rel=0`, open: `https://youtu.be/${yt}` };
  if (/facebook\.com|fb\.watch/.test(t)) {
    return { embed: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(t)}&show_text=false&autoplay=true`, open: t };
  }
  const id = driveId(t);
  if (id) return { embed: drive.preview(id), open: drive.view(id) };
  return null;
};