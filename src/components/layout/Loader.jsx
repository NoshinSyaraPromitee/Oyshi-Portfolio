import { useEffect, useState } from 'react';
import { RuntimeLoader, useRive } from '@rive-app/react-canvas';
import riveEngine from '@rive-app/canvas/rive.wasm?url';
import { useContent, useContentReady } from '../../content/ContentContext';

/* The Rive engine comes from our own site, so the browser can cache it with everything else. */
RuntimeLoader.setWasmUrl(riveEngine);

/* The full opening plays once per visit; a reload gets a short one. */
const seen = () => {
  try {
    if (sessionStorage.getItem('opened')) return true;
    sessionStorage.setItem('opened', '1');
  } catch {
    /* storage blocked: play the full opening */
  }
  return false;
};
const MIN_TIME = seen() ? 300 : 3000;
const MAX_TIME = 8000;

export default function Loader() {
  const profile = useContent('profile');
  const ready = useContentReady();
  const [pageLoaded, setPageLoaded] = useState(document.readyState === 'complete');
  const [minDone, setMinDone] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [gone, setGone] = useState(false);
  const { rive, RiveComponent } = useRive({ src: '/animation/film.riv', autoplay: true });

  useEffect(() => {
    const onLoad = () => setPageLoaded(true);
    window.addEventListener('load', onLoad, { once: true });
    const min = setTimeout(() => setMinDone(true), MIN_TIME);
    const max = setTimeout(() => setTimedOut(true), MAX_TIME);
    return () => {
      window.removeEventListener('load', onLoad);
      clearTimeout(min);
      clearTimeout(max);
    };
  }, []);

  const hiding = timedOut || (pageLoaded && ready && minDone);

  useEffect(() => {
    document.body.style.overflow = hiding ? '' : 'hidden';
    if (!hiding) return;
    document.documentElement.classList.add('is-ready');
    const t = setTimeout(() => setGone(true), 900);
    return () => clearTimeout(t);
  }, [hiding]);

  if (gone) return null;

  return (
    <div className={`loader ${hiding ? 'loader--hide' : ''}`} aria-hidden="true">
      <i className="curtain__drape curtain__drape--left" />
      <i className="curtain__drape curtain__drape--right" />
      <i className="loader__beam loader__beam--left" />
      <i className="loader__beam loader__beam--right" />
      <div className="loader__stage">
        <div className={`loader__clapper ${rive ? 'is-on' : ''}`}>
          <RiveComponent />
        </div>
        <p className="loader__name">{profile.fullName}</p>
      </div>
    </div>
  );
}