import { SECTIONS } from '../data/sections';

const TRANSITION_LOCK_MS = 1050;
const WHEEL_THRESHOLD = 42;
const TOUCH_THRESHOLD = 48;

export class SectionController {
  activeIndex = $state(0);
  direction = $state<1 | -1>(1);
  isTransitioning = $state(false);
  isModalOpen = $state(false);

  private wheelDelta = 0;
  private wheelResetTimer: ReturnType<typeof setTimeout> | null = null;
  private lockTimer: ReturnType<typeof setTimeout> | null = null;
  private touchStartY = 0;

  get activeSection() {
    return SECTIONS[this.activeIndex];
  }

  initFromHash() {
    const hash = window.location.hash;
    if (!hash) return;
    const idx = SECTIONS.findIndex((s) => s.hash === hash);
    if (idx !== -1) {
      this.activeIndex = idx;
    }
  }

  goTo(index: number) {
    if (index < 0 || index >= SECTIONS.length) return;
    if (index === this.activeIndex || this.isTransitioning) return;

    this.direction = index > this.activeIndex ? 1 : -1;
    this.activeIndex = index;
    this.isTransitioning = true;

    const targetHash = SECTIONS[index].hash;
    if (window.location.hash !== targetHash) {
      history.replaceState(null, '', targetHash);
    }

    if (this.lockTimer) clearTimeout(this.lockTimer);
    this.lockTimer = setTimeout(() => {
      this.isTransitioning = false;
    }, TRANSITION_LOCK_MS);
  }

  next() {
    this.goTo(this.activeIndex + 1);
  }

  prev() {
    this.goTo(this.activeIndex - 1);
  }

  setModalOpen(open: boolean) {
    this.isModalOpen = open;
  }

  private isDesktopDeckMode(): boolean {
    return window.innerWidth >= 768 && window.innerHeight >= 640;
  }

  handleWheel = (e: WheelEvent) => {
    if (!this.isDesktopDeckMode() || this.isModalOpen) return;
    e.preventDefault();
    if (this.isTransitioning) return;

    this.wheelDelta += e.deltaY;
    if (this.wheelResetTimer) clearTimeout(this.wheelResetTimer);
    this.wheelResetTimer = setTimeout(() => {
      this.wheelDelta = 0;
    }, 140);

    if (Math.abs(this.wheelDelta) >= WHEEL_THRESHOLD) {
      const goDown = this.wheelDelta > 0;
      this.wheelDelta = 0;
      if (goDown) this.next();
      else this.prev();
    }
  };

  handleTouchStart = (e: TouchEvent) => {
    if (!this.isDesktopDeckMode() || this.isModalOpen) return;
    this.touchStartY = e.touches[0].clientY;
  };

  handleTouchEnd = (e: TouchEvent) => {
    if (!this.isDesktopDeckMode() || this.isModalOpen || this.isTransitioning) return;
    const diff = this.touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(diff) >= TOUCH_THRESHOLD) {
      if (diff > 0) this.next();
      else this.prev();
    }
  };

  handleKeyDown = (e: KeyboardEvent) => {
    if (this.isModalOpen) return;
    if (!this.isDesktopDeckMode()) return;

    switch (e.key) {
      case 'ArrowDown':
      case 'PageDown':
        e.preventDefault();
        this.next();
        break;
      case 'ArrowUp':
      case 'PageUp':
        e.preventDefault();
        this.prev();
        break;
      case 'Home':
        e.preventDefault();
        this.goTo(0);
        break;
      case 'End':
        e.preventDefault();
        this.goTo(SECTIONS.length - 1);
        break;
    }
  };
}
