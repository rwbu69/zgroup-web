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
  id="members"
  aria-label="Members"
  inert={!isActive}
  class="relative flex h-dvh w-full flex-col justify-between overflow-hidden bg-white px-6 pb-8 pt-24 text-black md:px-10 md:pb-10 md:pt-24"
>
  <!-- Orange Pixel-Dither Motion Backdrop (Matches Figma 3.png) -->
  <div class="pointer-events-none absolute inset-0 z-0 opacity-90">
    <VideoBackdrop videoName="members" {isActive} {isAdjacent} />
  </div>

  <!-- Header Row -->
  <div class="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:items-start">
    <p data-anim class="text-xs font-semibold tracking-[0.16em] uppercase">
      {siteContent.members.eyebrow}
    </p>
    <p data-anim class="text-sm leading-snug text-neutral-800 md:col-span-2 md:max-w-lg md:text-base">
      {siteContent.members.subtitle}
    </p>
  </div>

  <!-- 3-Column Portrait Grid -->
  <div class="relative z-10 mt-6 grid flex-1 grid-cols-1 gap-5 sm:grid-cols-3 md:gap-7">
    {#each siteContent.members.list as member}
      <article data-anim class="flex min-h-0 flex-col justify-between">
        <div class="relative min-h-0 flex-1 overflow-hidden bg-neutral-100">
          <img
            src={member.image}
            alt={member.name}
            class="h-full w-full object-cover object-top"
            loading="lazy"
          />
        </div>
        <div class="mt-2.5 flex items-baseline justify-between gap-2 text-[11px] font-medium tracking-[0.12em] uppercase md:text-xs">
          <span class="font-semibold text-black">{member.name}</span>
          <span class="text-neutral-600">{member.role}</span>
        </div>
      </article>
    {/each}
  </div>
</section>
