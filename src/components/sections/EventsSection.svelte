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
  id="events"
  aria-label="Event Portfolio"
  inert={!isActive}
  class="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-black p-4 sm:p-8 md:p-10"
>
  <!-- Framed Pixel-Matrix Video Border -->
  <div class="pointer-events-none absolute inset-0 z-0">
    <VideoBackdrop videoName="events-contact" {isActive} {isAdjacent} />
  </div>

  <!-- Crisp White Inner Ledger Card -->
  <div
    class="relative z-10 flex h-full w-full flex-col justify-between bg-white px-6 pb-6 pt-20 text-black shadow-2xl md:flex-row md:items-center md:px-14 md:py-12"
  >
    <div data-anim class="mb-6 shrink-0 md:mb-0 md:w-56 md:self-center">
      <h2 class="whitespace-pre-line text-sm font-medium leading-snug text-neutral-900 md:text-base">
        {siteContent.events.label}
      </h2>
    </div>

    <div class="flex flex-1 flex-col justify-center divide-y divide-neutral-200 md:pl-10">
      {#each siteContent.events.list as event}
        <div
          data-anim
          class="group flex items-center gap-4 py-3.5 transition-colors md:gap-6 md:py-5"
        >
          <span
            class="shrink-0 text-lg font-normal tracking-tight text-neutral-950 transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl md:text-3xl"
          >
            {event.title}
          </span>
          <div
            data-anim-line
            class="h-[1px] flex-1 origin-left bg-neutral-300 transition-colors group-hover:bg-[#F16522]/60"
          ></div>
          <span class="shrink-0 text-lg font-medium tabular-nums text-[#F16522] sm:text-2xl md:text-3xl">
            {event.year}
          </span>
        </div>
      {/each}
    </div>
  </div>
</section>
