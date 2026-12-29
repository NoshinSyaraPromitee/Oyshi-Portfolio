import { useState } from 'react';
import Reveal from '../ui/Reveal';
import SectionTitle from '../ui/SectionTitle';
import PhotoTile from '../ui/PhotoTile';
import Lightbox from '../ui/Lightbox';
import useLightbox from '../../hooks/useLightbox';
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

  return (
    <section className="section rapper" id="rapper">
      <div className="container">
        <div className="rapper__head">
          <SectionTitle title="Rapper" />
          {rapper.tagline && <p className="rapper__tagline">{rapper.tagline}</p>}
        </div>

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
              {cover && <img src={cover} alt="Oyshi in her rap look" onError={fallback()} />}
              {video ? (
                <span className="rapper__play">
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
                </span>
              ) : (
                <span className="rapper__soon">Video coming soon</span>
              )}
            </button>
          )}
        </Reveal>
        {video && (
          <a className="rapper__open eyebrow" href={video.open} target="_blank" rel="noreferrer">Open the video</a>
        )}

        {photos.length > 0 && (
          <div className="masonry rapper__photos">
            {photos.map((p, i) => (
              <PhotoTile key={`${p.src}-${i}`} photo={p} index={i} onOpen={() => lightbox.open(i)} />
            ))}
          </div>
        )}
      </div>
      <Lightbox {...lightbox} />
    </section>
  );
}