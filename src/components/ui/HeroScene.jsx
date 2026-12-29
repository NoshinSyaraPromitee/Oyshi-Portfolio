import { useEffect, useRef } from 'react';

/* The 3D film behind the hero. It loads on its own; until then, or without WebGL, the painted backdrop shows. */
export default function HeroScene() {
  const canvas = useRef(null);

  useEffect(() => {
    let stop;
    let gone = false;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    import('../../three/scene')
      .then(({ start }) => {
        if (gone) return;
        stop = start(canvas.current, { still });
        canvas.current.classList.add('is-on');
      })
      .catch((err) => console.warn('3D scene is off:', err.message));
    return () => {
      gone = true;
      if (stop) stop();
    };
  }, []);

  return <canvas ref={canvas} className="hero__film" aria-hidden="true" />;
}