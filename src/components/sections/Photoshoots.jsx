import { useState } from 'react';
import SectionTitle from '../ui/SectionTitle';
import AlbumStack from '../ui/AlbumStack';
import PhotoTile from '../ui/PhotoTile';
import Lightbox from '../ui/Lightbox';
import useLightbox from '../../hooks/useLightbox';
import { useContent } from '../../content/ContentContext';

export default function Photoshoots() {
  const albums = (useContent('albums') || [])
    .map((a, i) => ({ ...a, id: a.id || `album-${i}` }))
    .filter((a) => a.photos && a.photos.length);
  const [active, setActive] = useState(null);
  const current = albums.find((a) => a.id === active) || albums[0];
  const lightbox = useLightbox(current ? current.photos : []);
  if (!current) return null;

  const change = (id) => {
    lightbox.close();
    setActive(id);
    const view = document.getElementById('album-view');
    if (view && view.getBoundingClientRect().top > window.innerHeight * 0.7) view.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="section shoots" id="shoots">
      <div className="container">
        <SectionTitle title="Photoshoots" />
        <div className="stacks">
          {albums.map((a) => (
            <AlbumStack key={a.id} album={a} active={a.id === current.id} onSelect={() => change(a.id)} />
          ))}
        </div>
        <div className="album-view" id="album-view">
          <h3 key={`${current.id}-title`} className="album-view__title">{current.label}</h3>
          <div key={current.id} className="masonry">
            {current.photos.map((photo, i) => (
              <PhotoTile key={`${photo.src}-${i}`} photo={{ ...photo, title: photo.title || current.label }} index={i} onOpen={() => lightbox.open(i)} />
            ))}
          </div>
        </div>
      </div>
      <Lightbox {...lightbox} />
    </section>
  );
}