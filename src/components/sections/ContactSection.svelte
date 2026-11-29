<script lang="ts">
  import { siteContent } from '../../data/siteContent';
  import { animateSectionEntrance } from '../../lib/animations';
  import VideoBackdrop from '../ui/VideoBackdrop.svelte';

  interface Props {
    isActive: boolean;
    isAdjacent: boolean;
  }

  let { isActive, isAdjacent }: Props = $props();
  let sectionEl = $state<HTMLElement | null>(null);

  $effect(() => {
    if (isActive && sectionEl) {
      animateSectionEntrance(sectionEl);
    }
  });
</script>

<section
  bind:this={sectionEl}
  id="contact"
  aria-label="Contact"
  inert={!isActive}
  class="relative flex h-dvh w-full flex-col justify-between overflow-hidden bg-black px-6 pb-8 pt-24 text-white md:px-10 md:pb-10 md:pt-24"
>
  <!-- Orange Pixel-Matrix Motion Backdrop -->
  <div class="pointer-events-none absolute inset-0 z-0">
    <VideoBackdrop videoName="events-contact" {isActive} {isAdjacent} />
  </div>

  <!-- Top-Left White-Boxed Gradient Headline -->
  <div class="relative z-10">
    <div data-anim class="inline-block bg-white px-4 py-2 md:px-5 md:py-2.5">
      <h2
        class="brand-text-gradient text-3xl font-medium tracking-[-0.03em] sm:text-5xl md:text-6xl lg:text-7xl leading-none"
      >
        {siteContent.contact.headline}
      </h2>
    </div>
  </div>

  <!-- Bottom-Left White-Boxed Email + Copyright -->
  <div class="relative z-10 flex flex-col items-start gap-5">
    <a
      data-anim
      href={`mailto:${siteContent.contact.email}`}
      class="inline-block bg-white px-4 py-2 text-2xl font-medium tracking-[-0.02em] text-black transition-colors duration-300 hover:text-[#ED2C24] sm:text-4xl md:px-5 md:py-2.5 md:text-6xl leading-none"
    >
      {siteContent.contact.email}
    </a>

    <p data-anim class="text-[10px] font-medium tracking-[0.14em] text-white/90 uppercase md:text-xs">
      {siteContent.contact.copyright}
    </p>
  </div>
</section>
