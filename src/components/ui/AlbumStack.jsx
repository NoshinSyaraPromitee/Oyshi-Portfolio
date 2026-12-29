import { responsive } from '../../utils/cld';
import { fallback } from '../../utils/fallback';

export default function AlbumStack({ album, active, onSelect }) {
  const cover = album.photos.slice(0, 3).reverse();
  return (
    <button className={`stack ${active ? 'is-active' : ''}`} onClick={onSelect} aria-pressed={active}>
      <span className="stack__deck">
        {cover.map((p, i) => (
          <img key={`${p.src}-${i}`} {...responsive(p.src, '200px')} alt="" loading="lazy" onError={fallback()} />
        ))}
      </span>
      <span className="stack__label">{album.label}</span>
    </button>
  );
}