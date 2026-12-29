import { responsive } from '../../utils/cld';
import { fallback } from '../../utils/fallback';

export default function PhotoTile({ photo, index, onOpen }) {
  return (
    <button
      className="photo-tile"
      onClick={onOpen}
      style={{ animationDelay: `${(index % 6) * 70}ms` }}
      aria-label={`Open ${photo.title}`}
    >
      <img {...responsive(photo.src, '(max-width: 760px) 50vw, 33vw')} alt={photo.title} loading="lazy" onError={fallback()} />
    </button>
  );
}