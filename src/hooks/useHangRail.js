import { useCallback, useEffect, useRef, useState } from 'react';

/*
  Sideways photo rail: native swipe on phones, drag with a mouse on computers.
  The faster it moves, the more the prints sway (--sway), like paper on a line.
*/
export default function useHangRail(count) {
  const track = useRef(null);
  const drag = useRef(null);
  const moved = useRef(false);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    let last = el.scrollLeft;
    let sway = 0;
    let speed = 0;

    const swing = () => {
      const push = el.scrollLeft - last;
      last = el.scrollLeft;
      speed = (speed + push * 0.022 - sway * 0.07) * 0.9;
      sway = Math.max(-9, Math.min(9, sway + speed));
      const resting = Math.abs(sway) < 0.03 && Math.abs(speed) < 0.03 && push === 0;
      el.style.setProperty('--sway', resting ? '0deg' : `${sway.toFixed(2)}deg`);
      frame = resting ? 0 : requestAnimationFrame(swing);
    };
    const measure = () =>
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    const onScroll = () => {
      measure();
      if (!frame) frame = requestAnimationFrame(swing);
    };

    measure();
    const size = new ResizeObserver(measure);
    size.observe(el);
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      size.disconnect();
      el.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  const slide = useCallback((dir) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: 'smooth' });
  }, []);

  const onPointerDown = (e) => {
    moved.current = false;
    if (e.pointerType === 'mouse' && e.button === 0) drag.current = { x: e.clientX, left: track.current.scrollLeft };
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    if (!e.buttons) {
      drag.current = null;
      return;
    }
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 6) moved.current = true;
    track.current.scrollLeft = drag.current.left - dx;
  };
  const stop = () => {
    drag.current = null;
  };
  /* A drag that ends on a photo must not open it. */
  const onClickCapture = (e) => {
    if (!moved.current) return;
    e.preventDefault();
    e.stopPropagation();
    moved.current = false;
  };

  const handlers = { onPointerDown, onPointerMove, onPointerUp: stop, onPointerLeave: stop, onClickCapture };
  return { track, edges, slide, handlers };
}