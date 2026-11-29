<script lang="ts">
  import { tick } from 'svelte';
  import { siteContent } from '../../data/siteContent';
  import {
    animateAlbumPairSwitch,
    animateSectionEntrance,
    animateShowcaseSiblings,
    animateTracklistCollapse,
    animateTracklistReveal,
  } from '../../lib/animations';
  import VideoBackdrop from '../ui/VideoBackdrop.svelte';

  interface Props {
    isActive: boolean;
    isAdjacent: boolean;
    onExpandChange?: (expanded: boolean) => void;
  }

  let { isActive, isAdjacent, onExpandChange }: Props = $props();
  let sectionEl = $state<HTMLElement | null>(null);
  let leftCardEl = $state<HTMLButtonElement | null>(null);
  let rightCardEl = $state<HTMLButtonElement | null>(null);
  let centerTitleEl = $state<HTMLDivElement | null>(null);
  let trackPanelEl = $state<HTMLDivElement | null>(null);

  const releases = siteContent.works.releases;
  let pairIndex = $state(0);
  let selectedSide = $state<'left' | 'right' | null>(null);
  let isBusy = $state(false);
  let hasEntered = false;

  const totalPairs = Math.ceil(releases.length / 2);
  const leftRelease = $derived(releases[pairIndex * 2]);
  const rightRelease = $derived(releases[pairIndex * 2 + 1] ?? releases[0]);
  const activeRelease = $derived(
    selectedSide === 'left' ? leftRelease : selectedSide === 'right' ? rightRelease : null
  );

  $effect(() => {
    if (isActive && sectionEl && !hasEntered) {
      hasEntered = true;
      animateSectionEntrance(sectionEl);
    }
  });

  $effect(() => {
    onExpandChange?.(selectedSide !== null);
  });

  async function openAlbum(side: 'left' | 'right') {
    if (isBusy || selectedSide !== null) return;
    isBusy = true;
    selectedSide = side;

    const opposite = side === 'left' ? rightCardEl : leftCardEl;
    animateShowcaseSiblings([centerTitleEl, opposite], false, side);

    await tick();
    if (trackPanelEl) {
      animateTracklistReveal(trackPanelEl, side);
    }
    isBusy = false;
  }

  async function closeAlbum() {
    if (isBusy || !selectedSide) return;
    isBusy = true;
    const side = selectedSide;
    const opposite = side === 'left' ? rightCardEl : leftCardEl;

    if (trackPanelEl) {
      await animateTracklistCollapse(trackPanelEl, side);
    }

    selectedSide = null;
    await animateShowcaseSiblings([centerTitleEl, opposite], true, side);
    isBusy = false;
  }

  async function selectPair(targetIdx: number) {
    if (selectedSide || isBusy || targetIdx === pairIndex) return;
    const dir: 1 | -1 = targetIdx > pairIndex ? 1 : -1;
    pairIndex = targetIdx;
    await tick();
    animateAlbumPairSwitch([leftCardEl, rightCardEl], dir);
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && selectedSide) {
      closeAlbum();
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<section
  bind:this={sectionEl}
  id="works"
  aria-label="Music Showcase"
  inert={!isActive}
  class="relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden bg-black px-6 pt-20 pb-8 text-white md:px-14 md:py-16"
>
  <div class="pointer-events-none absolute inset-0 z-0">
    <VideoBackdrop videoName="music-showcase" {isActive} {isAdjacent} />
    <div class="absolute inset-0 bg-black/40"></div>
  </div>

  <!-- Persistent Single-Stage Container (Albums stay locked at 400px, zero unmount/re-fade) -->
  <div
    class="relative z-10 flex w-full max-w-[1320px] flex-col items-center justify-between gap-6 md:flex-row md:gap-10"
  >
    <!-- Left Album (Always mounted, locked 400px) -->
    <button
      bind:this={leftCardEl}
      type="button"
      data-anim
      disabled={selectedSide === 'right'}
      onclick={() => openAlbum('left')}
      class={`flex w-full max-w-[400px] shrink-0 flex-col text-left focus:outline-none ${
        selectedSide === 'right' ? 'pointer-events-none' : 'cursor-pointer'
      }`}
    >
      <div class="relative aspect-square w-full overflow-hidden border border-white/15 bg-neutral-900">
        <img
          src={leftRelease.cover}
          alt={leftRelease.title}
          class="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div class="mt-3 flex w-full items-baseline justify-between text-xs tracking-[0.14em] uppercase">
        <span class="font-medium text-white">{leftRelease.title}</span>
        <span class="tabular-nums text-white/70">{leftRelease.year}</span>
      </div>
    </button>

    <!-- Center Title + Editorial Dash Switcher -->
    <div
      bind:this={centerTitleEl}
      data-anim
      class={`order-first flex flex-col items-center gap-5 text-center md:order-none md:px-4 ${
        selectedSide ? 'pointer-events-none' : ''
      }`}
    >
      <h2 class="whitespace-pre-line text-3xl font-medium leading-[1.05] tracking-[-0.02em] text-white md:text-4xl">
        {siteContent.works.title}
      </h2>

      {#if totalPairs > 1}
        <div class="flex items-center gap-3" role="tablist" aria-label="Album pairs">
          {#each Array.from({ length: totalPairs }) as _, idx}
            {@const active = idx === pairIndex}
            <button
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Album set ${idx + 1}`}
              onclick={() => selectPair(idx)}
              class="group cursor-pointer py-2 focus:outline-none"
            >
              <span
                class={`block h-[2px] transition-all duration-500 ${
                  active
                    ? 'w-8 bg-[#F16522]'
                    : 'w-4 bg-white/30 group-hover:w-6 group-hover:bg-white/65'
                }`}
              ></span>
            </button>
          {/each}
        </div>
      {/if}
    </div>

    <!-- Right Album (Always mounted, locked 400px) -->
    <button
      bind:this={rightCardEl}
      type="button"
      data-anim
      disabled={selectedSide === 'left'}
      onclick={() => openAlbum('right')}
      class={`flex w-full max-w-[400px] shrink-0 flex-col text-left focus:outline-none ${
        selectedSide === 'left' ? 'pointer-events-none' : 'cursor-pointer'
      }`}
    >
      <div class="relative aspect-square w-full overflow-hidden border border-white/15 bg-neutral-900">
        <img
          src={rightRelease.cover}
          alt={rightRelease.title}
          class="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
      <div class="mt-3 flex w-full items-baseline justify-between text-xs tracking-[0.14em] uppercase">
        <span class="font-medium text-white">{rightRelease.title}</span>
        <span class="tabular-nums text-white/70">{rightRelease.year}</span>
      </div>
    </button>

    <!-- Directional Overlay Tracklist Panel (Bounded cleanly within viewport, always shows BACK button) -->
    {#if activeRelease && selectedSide}
      <div
        class={`pointer-events-none fixed inset-0 z-20 flex items-center px-6 md:absolute md:inset-y-0 md:px-0 ${
          selectedSide === 'left'
            ? 'justify-end md:left-[440px] md:right-0'
            : 'justify-start md:left-0 md:right-[440px]'
        }`}
      >
        <div
          bind:this={trackPanelEl}
          class={`pointer-events-auto flex w-full flex-col justify-center rounded-sm bg-black/85 p-6 backdrop-blur-md md:bg-transparent md:p-0 md:backdrop-blur-none ${
            selectedSide === 'right' ? 'md:items-end md:text-right' : 'md:items-start md:text-left'
          }`}
        >
          <div class="flex w-full items-center justify-between gap-4 border-b border-white/15 pb-4">
            <h3 class="text-2xl font-bold tracking-tight sm:text-4xl">
              {activeRelease.title}
            </h3>
            <button
              type="button"
              onclick={closeAlbum}
              disabled={isBusy}
              class="shrink-0 cursor-pointer rounded-full border border-white/30 px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-white uppercase transition hover:border-white hover:bg-white hover:text-black disabled:opacity-50"
            >
              ← BACK
            </button>
          </div>

          <p class="mt-4 max-w-xl text-sm leading-relaxed text-white/75 md:text-base">
            {activeRelease.description}
          </p>

          <ul class="mt-6 w-full space-y-2 border-t border-white/10 pt-4">
            {#each activeRelease.tracks as track}
              <li
                data-track-row
                class="flex items-center justify-between border-b border-white/10 py-2 text-sm text-white/90"
              >
                <span>{track.title}</span>
                <span class="tabular-nums text-xs text-white/45">{track.duration}</span>
              </li>
            {/each}
          </ul>

          <div class="mt-6 flex flex-wrap gap-2.5">
            {#each activeRelease.links as link}
              <a
                href={link.href}
                onclick={(e) => e.preventDefault()}
                class="border border-white/25 px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition hover:border-[#F16522] hover:bg-[#F16522] hover:text-black"
              >
                {link.label}
              </a>
            {/each}
          </div>
        </div>
      </div>
    {/if}
  </div>
</section>
