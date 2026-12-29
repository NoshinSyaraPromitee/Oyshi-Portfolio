import { useState } from 'react';
import Reveal from '../ui/Reveal';
import SectionTitle from '../ui/SectionTitle';
import PhotoTile from '../ui/PhotoTile';
import Icon from '../ui/Icon';
import HangingRail from '../ui/HangingRail';
import Lightbox from '../ui/Lightbox';
import useLightbox from '../../hooks/useLightbox';
import { responsive } from '../../utils/cld';
import { fallback } from '../../utils/fallback';
import { toVideo } from '../../utils/video';
import { useContent } from '../../content/ContentContext';

export default function Rapper() {
  const rapper = useContent('rapper') || {};
  const photos = rapper.photos || [];
  const video = toVideo(rapper.video);
  const [playing, setPlaying] = useState(false);
  const lightbox = useLightbox(photos);
  if (!photos.length && !video) return null;

  const cover = rapper.cover || (photos[0] && photos[0].src);
  const side = photos[0];
  const rest = photos.slice(1);

  return (
    <section className="section rapper" id="rapper">
      <div className="rapper__glow" aria-hidden="true" />
      <div className="container">
        <div className="rapper__head">
          <SectionTitle title="Rapper" />
          {rapper.tagline && <Reveal as="p" className="rapper__tagline">{rapper.tagline}</Reveal>}
        </div>

        <div className="rapper__front">
          <Reveal className="rapper__stage">
            {playing && video ? (
              <iframe src={video.embed} title="Rap performance" allow="autoplay; fullscreen; encrypted-media" allowFullScreen />
            ) : (
              <button
                className="rapper__poster"
                onClick={() => video && setPlaying(true)}
                disabled={!video}
                aria-label={video ? 'Play rap video' : 'Rap video coming soon'}
              >
                {cover && <img {...responsive(cover, '(max-width: 860px) 100vw, 60vw')} loading="lazy" alt="Oyshi recording in the studio" onError={fallback()} />}
                <span className="rapper__eq" aria-hidden="true"><i /><i /><i /><i /><i /></span>
                {video ? (
                  <span className="rapper__play">
                    <Icon name="play" size={28} />
                  </span>
                ) : (
                  <span className="rapper__soon">Video coming soon</span>
                )}
              </button>
            )}
          </Reveal>
          {side && (
            <Reveal className="rapper__side" delay={150}>
              <PhotoTile photo={side} index={0} onOpen={() => lightbox.open(0)} />
            </Reveal>
          )}
        </div>

        {video && (
          <a className="rapper__open arrow-btn" href={video.open} target="_blank" rel="noreferrer" aria-label="Open the video"><Icon name="open" /></a>
        )}

        {rest.length > 0 && (
          <div className="rapper__more">
            <HangingRail
              title={<h3 className="rapper__more-title">More rap photos</h3>}
              photos={rest}
              onOpen={(i) => lightbox.open(i + 1)}
            />
          </div>
        )}
      </div>
      <Lightbox {...lightbox} />
    </section>
  );
}