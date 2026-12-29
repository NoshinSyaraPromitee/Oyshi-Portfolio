import { fallback } from '../../utils/fallback';

export default function MediaTile({ item, onOpen }) {
  return (
    <button className="media-tile" onClick={onOpen} aria-label={`Open ${item.title || 'photo'}`}>
      <img src={item.src} alt={item.title} loading="lazy" onError={fallback()} />
      <span className="media-tile__caption">
        {item.label && <small>{item.label}</small>}
        {item.title}
      </span>
    </button>
  );
}