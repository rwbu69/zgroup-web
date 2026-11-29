<script lang="ts">
  import { siteContent } from '../../data/siteContent';
  import { animateHeroStartup } from '../../lib/animations';
  import VideoBackdrop from '../ui/VideoBackdrop.svelte';

  interface Props {
    isActive: boolean;
    isAdjacent: boolean;
  }

  let { isActive, isAdjacent }: Props = $props();
  let sectionEl = $state<HTMLElement | null>(null);
  let hasPlayedStartup = false;

  $effect(() => {
    if (isActive && sectionEl && !hasPlayedStartup) {
      hasPlayedStartup = true;
      animateHeroStartup(sectionEl);
    }
  });
</script>

<section
  bind:this={sectionEl}
  id="home"
  aria-label="Hero"
  inert={!isActive}
  class="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-black px-6 md:px-14"
>
  <div class="absolute inset-0 z-0">
    <VideoBackdrop videoName="hero" {isActive} {isAdjacent} isHero />
    <div class="absolute inset-0 bg-black/25"></div>
  </div>

  <!-- Startup Center Dot -->
  <div
    data-hero-dot
    aria-hidden="true"
    class="pointer-events-none absolute left-1/2 top-1/2 z-20 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_24px_rgba(255,255,255,0.9)]"
  ></div>

  <!-- Centered Split Headline: Unity ——— in ——— Music -->
  <div
    class="relative z-10 flex w-full max-w-[1380px] items-center justify-between gap-4 sm:gap-8 md:gap-12"
  >
    <h1
      data-hero-left
      class="shrink-0 text-4xl font-medium tracking-[-0.03em] text-white opacity-0 sm:text-6xl md:text-[7.5vw] lg:text-[7rem] leading-none"
    >
      {siteContent.hero.headlineLeft}
    </h1>

    <div
      data-hero-line-left
      style="transform: scaleX(0);"
      class="h-[1px] flex-1 origin-right bg-white/60"
    ></div>

    <span
      data-hero-center
      class="shrink-0 text-4xl font-medium tracking-[-0.03em] text-white opacity-0 sm:text-6xl md:text-[7.5vw] lg:text-[7rem] leading-none"
    >
      {siteContent.hero.headlineCenter}
    </span>

    <div
      data-hero-line-right
      style="transform: scaleX(0);"
      class="h-[1px] flex-1 origin-left bg-white/60"
    ></div>

    <span
      data-hero-right
      class="shrink-0 text-4xl font-medium tracking-[-0.03em] text-white opacity-0 sm:text-6xl md:text-[7.5vw] lg:text-[7rem] leading-none"
    >
      {siteContent.hero.headlineRight}
    </span>
  </div>
</section>
