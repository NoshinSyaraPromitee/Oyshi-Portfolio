import { fallback } from '../../utils/fallback';

const small = (src) => src.replace(/w_\d+/, 'w_600');

export default function AlbumStack({ album, active, onSelect }) {
  const cover = album.photos.slice(0, 3).reverse();
  return (
    <button className={`stack ${active ? 'is-active' : ''}`} onClick={onSelect} aria-pressed={active}>
      <span className="stack__deck">
        {cover.map((p, i) => (
          <img key={`${p.src}-${i}`} src={small(p.src)} alt="" loading="lazy" onError={fallback()} />
        ))}
      </span>
      <span className="stack__label">{album.label}</span>
      <small>{album.photos.length} photos</small>
    </button>
  );
}