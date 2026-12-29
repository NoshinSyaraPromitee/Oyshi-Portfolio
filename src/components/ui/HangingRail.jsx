import ArrowButton from './ArrowButton';
import useHangRail from '../../hooks/useHangRail';
import { responsive } from '../../utils/cld';
import { fallback } from '../../utils/fallback';

export default function HangingRail({ title, photos, onOpen }) {
  const { track, edges, slide, handlers } = useHangRail(photos.length);

  return (
    <div className="rail">
      <div className="rail__head">
        {title}
        <div className="rail__arrows">
          <ArrowButton dir="left" label="Previous photos" onClick={() => slide(-1)} disabled={edges.start} />
          <ArrowButton dir="right" label="More photos" onClick={() => slide(1)} disabled={edges.end} />
        </div>
      </div>
      <div className="rail__track" ref={track} {...handlers}>
        <div className="rail__line">
          {photos.map((p, i) => (
            <button key={`${p.src}-${i}`} className="rail__print" onClick={() => onOpen(i)} aria-label={`Open ${p.title || 'photo'}`}>
              <span className="rail__paper">
                <img {...responsive(p.src, '320px')} alt={p.title || ''} loading="lazy" draggable="false" onError={fallback()} />
                {p.title && <span className="rail__name">{p.title}</span>}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}