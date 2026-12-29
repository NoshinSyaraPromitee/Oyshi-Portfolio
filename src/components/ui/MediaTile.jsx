import { responsive } from '../../utils/cld';
import { fallback } from '../../utils/fallback';

export default function MediaTile({ item, onOpen }) {
  return (
    <button className="media-tile" onClick={onOpen} aria-label={`Open ${item.title || 'photo'}`}>
      <img {...responsive(item.src, '(max-width: 760px) 50vw, 33vw')} alt={item.title} draggable="false" loading="lazy" onError={fallback()} />
      <span className="media-tile__caption">
        {item.label && <small>{item.label}</small>}
        {item.title}
      </span>
    </button>
  );
}