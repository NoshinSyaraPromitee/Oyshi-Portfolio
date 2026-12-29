import { responsive } from '../../utils/cld';
import { fallback, FIGURE } from '../../utils/fallback';

export default function Cutout({ src, alt = '', className = '', glow = true, fade = false, priority = 'auto' }) {
  return (
    <figure className={`cutout ${fade ? 'cutout--fade' : ''} ${className}`}>
      {glow && <span className="cutout__glow" aria-hidden="true" />}
      <img className="cutout__img" {...responsive(src, '(max-width: 820px) 90vw, 46rem')} alt={alt} draggable="false" fetchpriority={priority} onError={fallback(FIGURE)} />
    </figure>
  );
}