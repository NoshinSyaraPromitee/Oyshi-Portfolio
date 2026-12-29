import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import MediaTile from './MediaTile';
import Lightbox from './Lightbox';
import useLightbox from '../../hooks/useLightbox';
import { useContent } from '../../content/ContentContext';

export default function PhotoSection({ name, title, cols }) {
  const items = useContent(name) || [];
  const lightbox = useLightbox(items);
  if (!items.length) return null;

  return (
    <section className="section" id={name}>
      <div className="container">
        <SectionTitle title={title} />
        <div className="photo-grid" style={{ '--cols': cols }}>
          {items.map((item, i) => (
            <Reveal key={`${item.src}-${i}`} delay={(i % cols) * 100}>
              <MediaTile item={item} onOpen={() => lightbox.open(i)} />
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox {...lightbox} />
    </section>
  );
}