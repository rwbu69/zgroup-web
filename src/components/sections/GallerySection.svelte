<script lang="ts">
  import { siteContent } from '../../data/siteContent';
  import { animateGalleryMarquee, animateSectionEntrance } from '../../lib/animations';
  import VideoBackdrop from '../ui/VideoBackdrop.svelte';

  interface Props {
    isActive: boolean;
    isAdjacent: boolean;
  }

  let { isActive, isAdjacent }: Props = $props();
  let sectionEl = $state<HTMLElement | null>(null);
  let marqueeTrackEl = $state<HTMLDivElement | null>(null);

  const items = siteContent.gallery.items;

  $effect(() => {
    if (!isActive || !sectionEl) return;
    animateSectionEntrance(sectionEl);

    const marquee = marqueeTrackEl ? animateGalleryMarquee(marqueeTrackEl) : null;
    return () => {
      marquee?.pause();
    };
  });
</script>

<section
  bind:this={sectionEl}
  id="gallery"
  aria-label="Gallery"
  inert={!isActive}
  class="relative flex h-dvh w-full flex-col justify-between overflow-hidden bg-white pt-24 pb-12 text-black md:pt-24 md:pb-16"
>
  <!-- Full-Bleed Soft Peach/White Organic Mist Backdrop (Matches Figma 6.png) -->
  <div class="pointer-events-none absolute inset-0 z-0 opacity-90">
    <VideoBackdrop videoName="gallery" {isActive} {isAdjacent} />
  </div>

  <!-- Top-Left Editorial Intro -->
  <div class="relative z-10 max-w-md px-6 md:px-12">
    <p data-anim class="text-xs font-semibold tracking-[0.18em] text-[#F16522] uppercase">
      {siteContent.gallery.eyebrow}
    </p>
    <p data-anim class="mt-3 text-lg font-normal leading-snug tracking-tight text-neutral-900 md:text-2xl">
      {siteContent.gallery.subtitle}
    </p>
  </div>

  <!-- Seamless Kinetic Editorial Filmstrip (100% Non-Clickable) -->
  <div
    data-anim
    class="pointer-events-none relative z-10 my-auto w-full select-none overflow-hidden py-4"
  >
    <div bind:this={marqueeTrackEl} class="flex w-max items-center gap-6 md:gap-10">
      {#each [...items, ...items] as item}
        <div
          class="aspect-[4/3] w-[62vw] shrink-0 overflow-hidden bg-white shadow-[0_24px_60px_rgba(0,0,0,0.08)] sm:w-[38vw] md:w-[25vw]"
        >
          <img
            src={item.image}
            alt={item.caption}
            class="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      {/each}
    </div>
  </div>
</section>
