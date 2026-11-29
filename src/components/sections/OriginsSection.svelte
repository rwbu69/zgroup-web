<script lang="ts">
  import { siteContent } from '../../data/siteContent';
  import { animateSectionEntrance } from '../../lib/animations';

  interface Props {
    isActive: boolean;
  }

  let { isActive }: Props = $props();
  let sectionEl = $state<HTMLElement | null>(null);

  $effect(() => {
    if (isActive && sectionEl) {
      animateSectionEntrance(sectionEl);
    }
  });
</script>

<section
  bind:this={sectionEl}
  id="origins"
  aria-label="Origins"
  inert={!isActive}
  class="brand-gradient relative flex h-dvh w-full flex-col justify-between overflow-hidden px-6 pb-8 pt-24 text-white md:px-12 md:pb-12 md:pt-28"
>
  <!-- Top Bold Statement -->
  <div class="max-w-5xl">
    <h2
      data-anim
      class="text-3xl font-medium leading-[1.06] tracking-[-0.03em] sm:text-5xl md:text-[4.2vw] lg:text-[3.85rem]"
    >
      {siteContent.origins.statement}
    </h2>
  </div>

  <!-- Bottom Split: Narrative Left, 2-Up Portraits Right -->
  <div class="flex flex-col justify-between gap-8 md:flex-row md:items-end">
    <p
      data-anim
      class="max-w-md text-sm font-normal leading-relaxed text-white/90 md:text-base"
    >
      {siteContent.origins.narrative}
    </p>

    <div class="grid grid-cols-2 gap-4 self-end md:gap-5">
      {#each siteContent.origins.founders as founder}
        <div
          data-anim
          class="aspect-[4/5] w-32 overflow-hidden bg-white shadow-lg sm:w-44 md:w-48"
        >
          <img
            src={founder.image}
            alt={founder.alt}
            class="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      {/each}
    </div>
  </div>
</section>
