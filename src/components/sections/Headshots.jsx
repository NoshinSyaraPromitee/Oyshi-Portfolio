import { useCallback, useEffect } from 'react';
import SectionTitle from '../ui/SectionTitle';
import MediaTile from '../ui/MediaTile';
import ArrowButton from '../ui/ArrowButton';
import Lightbox from '../ui/Lightbox';
import useLightbox from '../../hooks/useLightbox';
import useHangRail from '../../hooks/useHangRail';
import { useContent } from '../../content/ContentContext';

export default function Headshots() {
  const items = useContent('headshots') || [];
  const lightbox = useLightbox(items);
  const { track, edges, handlers } = useHangRail(items.length);

  const centre = useCallback((i, behavior = 'smooth') => {
    const el = track.current;
    const card = el?.children[i];
    if (card) el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior });
  }, [track]);

  /* Move by whole photos from the one nearest the middle. step(0) settles on it. */
  const step = (by) => {
    const el = track.current;
    const middle = el.scrollLeft + el.clientWidth / 2;
    const gaps = [...el.children].map((c) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - middle));
    centre(Math.max(0, Math.min(items.length - 1, gaps.indexOf(Math.min(...gaps)) + by)));
  };
  const drop = (e) => {
    handlers.onPointerUp();
    if (e.pointerType === 'mouse') step(0);
  };

  /* Open with photos on both sides. */
  useEffect(() => centre(Math.floor((items.length - 1) / 2), 'instant'), [centre, items.length]);

  if (!items.length) return null;

  return (
    <section className="section headshots" id="headshots">
      <div className="container headshots__head">
        <SectionTitle title="Headshots" />
        <div className="headshots__arrows">
          <ArrowButton dir="left" label="Previous headshot" onClick={() => step(-1)} disabled={edges.start} />
          <ArrowButton dir="right" label="Next headshot" onClick={() => step(1)} disabled={edges.end} />
        </div>
      </div>
      <div className="headshots__track" ref={track} {...handlers} onPointerUp={drop}>
        {items.map((item, i) => (
          <MediaTile key={`${item.src}-${i}`} item={item} onOpen={() => lightbox.open(i)} />
        ))}
      </div>
      <Lightbox {...lightbox} />
    </section>
  );
}