import { animate, createSpring, createTimeline, stagger, waapi } from 'animejs';

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Hero opening story:
 * 1. Center dot pulses in
 * 2. Dot expands into "in" + left/right hairlines shoot outward
 * 3. "Unity" and "Music" glide into their respective positions
 */
export function animateHeroStartup(container: HTMLElement) {
  const dot = container.querySelector<HTMLElement>('[data-hero-dot]');
  const centerWord = container.querySelector<HTMLElement>('[data-hero-center]');
  const leftWord = container.querySelector<HTMLElement>('[data-hero-left]');
  const rightWord = container.querySelector<HTMLElement>('[data-hero-right]');
  const leftLine = container.querySelector<HTMLElement>('[data-hero-line-left]');
  const rightLine = container.querySelector<HTMLElement>('[data-hero-line-right]');

  if (prefersReducedMotion()) {
    if (dot) dot.style.opacity = '0';
    [centerWord, leftWord, rightWord].forEach((el) => {
      if (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
    });
    [leftLine, rightLine].forEach((el) => {
      if (el) el.style.transform = 'scaleX(1)';
    });
    return;
  }

  const tl = createTimeline({ defaults: { ease: 'outExpo' } });

  if (dot) {
    tl.add(dot, {
      scale: [0, 1.4, 1],
      opacity: [0, 1],
      duration: 420,
    });
    tl.add(
      dot,
      {
        scale: [1, 0],
        opacity: [1, 0],
        duration: 280,
      },
      '+=120'
    );
  }

  if (centerWord) {
    tl.add(
      centerWord,
      {
        opacity: [0, 1],
        scale: [0.82, 1],
        duration: 560,
      },
      '-=180'
    );
  }

  if (leftLine && rightLine) {
    tl.add(
      [leftLine, rightLine],
      {
        scaleX: [0, 1],
        duration: 780,
      },
      '-=380'
    );
  }

  if (leftWord) {
    tl.add(
      leftWord,
      {
        opacity: [0, 1],
        translateX: [40, 0],
        duration: 780,
      },
      '-=560'
    );
  }

  if (rightWord) {
    tl.add(
      rightWord,
      {
        opacity: [0, 1],
        translateX: [-40, 0],
        duration: 780,
      },
      '-=780'
    );
  }
}

const enteredSections = new WeakSet<HTMLElement>();

/**
 * Deliberate storytelling entrance for Sections 2–7 (plays once per section).
 */
export function animateSectionEntrance(container: HTMLElement) {
  if (enteredSections.has(container)) return;
  enteredSections.add(container);

  const targets = container.querySelectorAll<HTMLElement>('[data-anim]');
  const lines = container.querySelectorAll<HTMLElement>('[data-anim-line]');

  if (prefersReducedMotion()) {
    targets.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    lines.forEach((el) => {
      el.style.transform = 'scaleX(1)';
    });
    return;
  }

  if (targets.length > 0) {
    waapi.animate(targets, {
      opacity: [0, 1],
      translateY: [28, 0],
      duration: 880,
      delay: stagger(135, { start: 220 }),
      ease: 'outExpo',
    });
  }

  if (lines.length > 0) {
    const tl = createTimeline();
    tl.add(lines, {
      scaleX: [0, 1],
      duration: 920,
      delay: stagger(115, { start: 280 }),
      ease: 'outExpo',
    });
  }
}

/**
 * FLIP animation for the unified Navbar links traveling between Hero 2-column grid
 * and the top-right floating pill.
 */
export function animateNavFlip(
  links: (HTMLElement | null)[],
  firstRects: (DOMRect | null)[]
) {
  if (prefersReducedMotion()) return;

  links.forEach((el, i) => {
    const first = firstRects[i];
    if (!el || !first) return;
    const last = el.getBoundingClientRect();
    const dx = first.left - last.left;
    const dy = first.top - last.top;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;

    waapi.animate(el, {
      translateX: [dx, 0],
      translateY: [dy, 0],
      duration: 780,
      ease: 'outExpo',
    });
  });
}

/**
 * Liquid spring capsule animation inside the floating pill Navbar.
 */
export function animateLiquidPill(
  capsule: HTMLElement,
  left: number,
  width: number,
  immediate = false
) {
  if (immediate || prefersReducedMotion()) {
    capsule.style.transform = `translateX(${left}px)`;
    capsule.style.width = `${width}px`;
    return;
  }

  animate(capsule, {
    translateX: left,
    width: width,
    scaleX: [1, 1.14, 1],
    duration: 680,
    ease: createSpring({ stiffness: 210, damping: 24, mass: 1 }),
  });
}

/**
 * Smoothly hides or restores the center title & opposite album in MusicShowcase
 * without unmounting the stage.
 */
export async function animateShowcaseSiblings(
  elements: (HTMLElement | null)[],
  show: boolean,
  side: 'left' | 'right'
): Promise<void> {
  const valid = elements.filter((el): el is HTMLElement => el !== null);
  if (valid.length === 0) return;

  if (prefersReducedMotion()) {
    valid.forEach((el) => {
      el.style.opacity = show ? '1' : '0';
      el.style.transform = 'none';
    });
    return;
  }

  const shiftX = side === 'left' ? 40 : -40;
  const anim = waapi.animate(valid, {
    opacity: show ? [0, 1] : [1, 0],
    translateX: show ? [shiftX, 0] : [0, shiftX],
    duration: show ? 520 : 380,
    ease: show ? 'outExpo' : 'inOutQuad',
  });
  await anim;
}

/**
 * Directional slide-out reveal for the Music Showcase tracklist panel.
 */
export function animateTracklistReveal(panel: HTMLElement, side: 'left' | 'right') {
  const rows = panel.querySelectorAll<HTMLElement>('[data-track-row]');
  if (prefersReducedMotion()) {
    panel.style.opacity = '1';
    return;
  }

  const fromX = side === 'left' ? -56 : 56;
  waapi.animate(panel, {
    opacity: [0, 1],
    translateX: [fromX, 0],
    duration: 640,
    ease: 'outExpo',
  });

  if (rows.length > 0) {
    waapi.animate(rows, {
      opacity: [0, 1],
      translateX: [fromX * 0.5, 0],
      duration: 520,
      delay: stagger(65, { start: 160 }),
      ease: 'outExpo',
    });
  }
}

/**
 * True reverse collapse: slides the tracklist back into the anchored album.
 */
export async function animateTracklistCollapse(
  panel: HTMLElement,
  side: 'left' | 'right'
): Promise<void> {
  if (prefersReducedMotion()) return;

  const toX = side === 'left' ? -56 : 56;
  const rows = panel.querySelectorAll<HTMLElement>('[data-track-row]');

  if (rows.length > 0) {
    waapi.animate(rows, {
      opacity: [1, 0],
      translateX: [0, toX * 0.35],
      duration: 240,
      delay: stagger(25),
      ease: 'inQuad',
    });
  }

  const anim = waapi.animate(panel, {
    opacity: [1, 0],
    translateX: [0, toX],
    duration: 380,
    delay: 60,
    ease: 'inExpo',
  });

  await anim;
}

/**
 * Smooth pair transition when switching between >2 albums.
 */
export function animateAlbumPairSwitch(cards: (HTMLElement | null)[], direction: 1 | -1) {
  const valid = cards.filter((el): el is HTMLElement => el !== null);
  if (prefersReducedMotion() || valid.length === 0) return;
  waapi.animate(valid, {
    opacity: [0, 1],
    translateX: [direction * 44, 0],
    duration: 680,
    delay: stagger(110),
    ease: 'outExpo',
  });
}

/**
 * Seamless continuous horizontal marquee for the non-clickable Gallery filmstrip.
 */
export function animateGalleryMarquee(track: HTMLElement) {
  if (prefersReducedMotion()) return null;
  return animate(track, {
    translateX: ['0%', '-50%'],
    duration: 32000,
    ease: 'linear',
    loop: true,
  });
}
