import { useLayoutEffect, useRef, useState } from 'react';

export default function useCardArrival() {
  const cardRef = useRef(null);
  const [intro, setIntro] = useState(null);

  useLayoutEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || window.location.hash || document.hidden) return;

    const card = cardRef.current;
    const home = card.getBoundingClientRect();
    if (home.bottom <= 0 || home.top >= window.innerHeight) return;

    const viewport = document.documentElement;
    setIntro({
      '--intro-x': ((viewport.clientWidth - home.width) / 2 - home.left) + 'px',
      '--intro-y': ((viewport.clientHeight - home.height) / 2 - home.top) + 'px'
    });

    const events = new AbortController();
    const options = { signal: events.signal };
    const finish = () => {
      events.abort();
      setIntro(null);
    };
    function onCardAnimation(event) {
      if (event.target === card) finish();
    }
    card.addEventListener('animationend', onCardAnimation, options);
    card.addEventListener('animationcancel', onCardAnimation, options);
    for (const event of ['resize', 'scroll', 'pointerdown', 'keydown', 'pagehide']) {
      window.addEventListener(event, finish, { ...options, passive: true });
    }
    motion.addEventListener('change', finish, options);
    document.addEventListener('visibilitychange', finish, options);
    return () => events.abort();
  }, []);

  return { cardRef, intro };
}
