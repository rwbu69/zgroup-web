<script lang="ts">
  import { onMount } from 'svelte';
  import Navbar from './components/Navbar.svelte';
  import ContactSection from './components/sections/ContactSection.svelte';
  import EventsSection from './components/sections/EventsSection.svelte';
  import GallerySection from './components/sections/GallerySection.svelte';
  import HeroSection from './components/sections/HeroSection.svelte';
  import MembersSection from './components/sections/MembersSection.svelte';
  import MusicShowcaseSection from './components/sections/MusicShowcaseSection.svelte';
  import OriginsSection from './components/sections/OriginsSection.svelte';
  import { SectionController } from './lib/sectionController.svelte';

  const controller = new SectionController();

  onMount(() => {
    controller.initFromHash();
    window.addEventListener('wheel', controller.handleWheel, { passive: false });
    window.addEventListener('touchstart', controller.handleTouchStart, { passive: true });
    window.addEventListener('touchend', controller.handleTouchEnd, { passive: true });
    window.addEventListener('keydown', controller.handleKeyDown);

    return () => {
      window.removeEventListener('wheel', controller.handleWheel);
      window.removeEventListener('touchstart', controller.handleTouchStart);
      window.removeEventListener('touchend', controller.handleTouchEnd);
      window.removeEventListener('keydown', controller.handleKeyDown);
    };
  });
</script>

<Navbar
  activeIndex={controller.activeIndex}
  onNavigate={(idx) => controller.goTo(idx)}
/>

<main class="relative h-dvh w-full overflow-y-auto md:overflow-hidden">
  <div
    class="deck-track w-full transition-transform duration-[1050ms] ease-[cubic-bezier(0.16,1,0.36,1)] will-change-transform"
    style:--active-index={controller.activeIndex}
  >
    <HeroSection
      isActive={controller.activeIndex === 0}
      isAdjacent={Math.abs(controller.activeIndex - 0) <= 1}
    />
    <OriginsSection isActive={controller.activeIndex === 1} />
    <MembersSection
      isActive={controller.activeIndex === 2}
      isAdjacent={Math.abs(controller.activeIndex - 2) <= 1}
    />
    <EventsSection
      isActive={controller.activeIndex === 3}
      isAdjacent={Math.abs(controller.activeIndex - 3) <= 1}
    />
    <MusicShowcaseSection
      isActive={controller.activeIndex === 4}
      isAdjacent={Math.abs(controller.activeIndex - 4) <= 1}
      onExpandChange={(expanded) => controller.setModalOpen(expanded)}
    />
    <GallerySection
      isActive={controller.activeIndex === 5}
      isAdjacent={Math.abs(controller.activeIndex - 5) <= 1}
    />
    <ContactSection
      isActive={controller.activeIndex === 6}
      isAdjacent={Math.abs(controller.activeIndex - 6) <= 1}
    />
  </div>
</main>

<style>
  @media (min-width: 768px) and (min-height: 640px) {
    .deck-track {
      transform: translate3d(0, calc(var(--active-index, 0) * -100dvh), 0);
    }
  }
</style>
