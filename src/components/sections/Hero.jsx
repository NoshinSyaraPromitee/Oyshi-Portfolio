import { useEffect, useRef, useState } from 'react';
import Cutout from '../ui/Cutout';
import Button from '../ui/Button';
import HeroScene from '../ui/HeroScene';
import { useContent } from '../../content/ContentContext';

const dot = (...parts) => parts.filter(Boolean).join(', ');

export default function Hero() {
  const profile = useContent('profile');
  const reel = useContent('reel') || [];
  const { firstName, lastName, fullName, tagline, looks = [] } = profile;
  const now = reel.find((r) => r.category === 'tv') || reel.find((r) => r.category !== 'intro');
  const ref = useRef(null);
  const [look, setLook] = useState(0);

  /* A new look every three seconds, unless the visitor asked for less motion. */
  useEffect(() => {
    if (looks.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setLook((i) => (i + 1) % looks.length), 3000);
    return () => clearInterval(timer);
  }, [looks.length]);

  const move = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--tilt', `${((e.clientX - r.left) / r.width - 0.5) * 2}`);
  };

  return (
    <section className="hero" id="home" ref={ref} onPointerMove={move}>
      <HeroScene />

      <h1 className="hero__name hero__name--back">
        <span>{firstName}</span>
        <span className="sr-only"> {lastName}</span>
      </h1>
      <div className="hero__figure">
        {looks.map((l, i) => (
          <div key={l.src} className={`hero__look ${i === look ? 'is-on' : ''}`} aria-hidden={i !== look}>
            <Cutout src={l.src} alt={`${fullName}, ${l.title}`} glow={false} fade priority={i ? 'low' : 'high'} />
          </div>
        ))}
      </div>
      <div className="hero__name hero__name--front" aria-hidden="true">
        <span>{lastName}</span>
      </div>
      <div className="curtain" aria-hidden="true">
        <i className="curtain__drape curtain__drape--left" />
        <i className="curtain__drape curtain__drape--right" />
      </div>

      <div className="hero__meta">
        <p className="eyebrow">{fullName}</p>
        <p className="hero__tagline">{tagline}</p>
        <div className="hero__actions">
          <Button href="#reel" icon="play">Showreel</Button>
          <Button href="#contact" variant="ghost" icon="mail">Contact Me</Button>
        </div>
      </div>

      {now && (
        <div className="hero__now">
          <small>Now streaming</small>
          <span>{dot(now.title, now.platform)}</span>
        </div>
      )}
    </section>
  );
}