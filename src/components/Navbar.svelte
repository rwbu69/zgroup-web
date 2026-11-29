<script lang="ts">
  import { tick } from 'svelte';
  import { SECTIONS } from '../data/sections';
  import { siteContent } from '../data/siteContent';
  import { animateLiquidPill } from '../lib/animations';

  interface Props {
    activeIndex: number;
    onNavigate: (index: number) => void;
  }

  let { activeIndex, onNavigate }: Props = $props();
  let mobileMenuOpen = $state(false);
  let capsuleEl = $state<HTMLSpanElement | null>(null);
  let linkRefs: (HTMLAnchorElement | null)[] = [];

  const currentSection = $derived(SECTIONS[activeIndex]);
  const isHero = $derived(activeIndex === 0);
  const isLight = $derived(currentSection?.theme === 'light');
  const col1 = SECTIONS.map((s, idx) => ({ ...s, idx })).filter((s) => s.navColumn === 1);
  const col2 = SECTIONS.map((s, idx) => ({ ...s, idx })).filter((s) => s.navColumn === 2);

  let prevIsHero = true;

  function selectSection(idx: number) {
    mobileMenuOpen = false;
    onNavigate(idx);
  }

  $effect(() => {
    const idx = activeIndex;
    const heroNow = isHero;
    const wasHero = prevIsHero;
    prevIsHero = heroNow;

    if (!heroNow && capsuleEl) {
      tick().then(() => {
        const target = linkRefs[idx];
        if (target && capsuleEl) {
          animateLiquidPill(capsuleEl, target.offsetLeft, target.offsetWidth, wasHero);
        }
      });
    }
  });
</script>

<header
  class="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between px-6 py-5 md:px-10 md:py-7"
>
  <div class="pointer-events-auto flex items-start gap-12 md:gap-20">
    <!-- Placeholder Logo Mark -->
    <button
      type="button"
      onclick={() => selectSection(0)}
      aria-label="Go to Home"
      class={`relative h-10 w-10 shrink-0 cursor-pointer overflow-hidden rounded-sm border transition-colors duration-500 hover:scale-105 ${
        isLight ? 'border-black/15 bg-white shadow-sm' : 'border-white/20 bg-white'
      }`}
    >
      <img
        src={siteContent.hero.logoImage}
        alt="Logo placeholder"
        class="h-full w-full object-cover object-top"
      />
    </button>

    <!-- Hero 2-Column Nav: Slides right & fades out when leaving Hero -->
    <nav
      aria-label="Hero Navigation"
      inert={!isHero}
      class={`hidden gap-12 transition-all sm:flex md:gap-16 ${
        isHero
          ? 'translate-x-0 opacity-100 duration-500 delay-200 ease-[cubic-bezier(0.16,1,0.36,1)]'
          : 'pointer-events-none translate-x-12 opacity-0 duration-300 ease-in'
      }`}
    >
      {#each [col1, col2] as column}
        <ul class="flex flex-col gap-1">
          {#each column as item}
            {@const active = item.idx === activeIndex}
            <li>
              <a
                href={item.hash}
                onclick={(e) => {
                  e.preventDefault();
                  selectSection(item.idx);
                }}
                class={`inline-block text-[11px] font-medium tracking-[0.14em] transition-colors duration-300 ${
                  active ? 'text-[#F16522]' : 'text-white/75 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            </li>
          {/each}
        </ul>
      {/each}
    </nav>
  </div>

  <!-- Sections 2-7: Floating Liquid Pill (Fades in after Hero nav exits) -->
  <nav
    aria-label="Section Navigation"
    inert={isHero}
    class={`relative hidden items-center rounded-full border p-1 backdrop-blur-md transition-all md:flex ${
      isHero
        ? 'pointer-events-none -translate-x-4 opacity-0 duration-250 ease-in'
        : 'pointer-events-auto translate-x-0 opacity-100 duration-500 delay-250 ease-[cubic-bezier(0.16,1,0.36,1)]'
    } ${
      isLight
        ? 'border-black/10 bg-white/80 shadow-sm'
        : 'border-white/15 bg-black/45 shadow-lg'
    }`}
  >
    <!-- Shared Liquid Spring Capsule -->
    <span
      bind:this={capsuleEl}
      aria-hidden="true"
      class={`pointer-events-none absolute left-0 top-1 bottom-1 rounded-full transition-colors duration-500 ${
        isLight ? 'bg-black' : 'bg-white'
      }`}
    ></span>

    {#each SECTIONS as item, idx}
      {@const active = idx === activeIndex}
      <a
        bind:this={linkRefs[idx]}
        href={item.hash}
        onclick={(e) => {
          e.preventDefault();
          selectSection(idx);
        }}
        class={`relative z-10 whitespace-nowrap rounded-full px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] transition-colors duration-300 ${
          active
            ? isLight
              ? 'text-white'
              : 'text-black'
            : isLight
              ? 'text-neutral-700 hover:text-black'
              : 'text-white/80 hover:text-white'
        }`}
      >
        {item.label}
      </a>
    {/each}
  </nav>

  <!-- Compact Mobile Menu Trigger -->
  <button
    type="button"
    onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
    aria-label="Toggle navigation menu"
    class={`pointer-events-auto cursor-pointer rounded-full border px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] backdrop-blur-md transition-colors duration-300 md:hidden ${
      isLight
        ? 'border-black/15 bg-white/85 text-black'
        : 'border-white/20 bg-black/60 text-white'
    }`}
  >
    {mobileMenuOpen ? 'CLOSE' : `${String(activeIndex + 1).padStart(2, '0')} / ${String(SECTIONS.length).padStart(2, '0')} · MENU`}
  </button>
</header>

<!-- Mobile Dropdown Menu -->
{#if mobileMenuOpen}
  <div
    class="fixed inset-0 z-30 flex flex-col justify-center bg-black/92 px-8 backdrop-blur-lg md:hidden"
  >
    <ul class="space-y-4">
      {#each SECTIONS as item, idx}
        {@const active = idx === activeIndex}
        <li>
          <a
            href={item.hash}
            onclick={(e) => {
              e.preventDefault();
              selectSection(idx);
            }}
            class={`block text-2xl font-medium tracking-[0.06em] transition-colors ${
              active ? 'text-[#F16522]' : 'text-white/80 hover:text-white'
            }`}
          >
            <span class="mr-3 text-xs tracking-[0.2em] text-white/40">
              {String(idx + 1).padStart(2, '0')}
            </span>
            {item.label}
          </a>
        </li>
      {/each}
    </ul>
  </div>
{/if}

<!-- Right-edge Section Indicator Dots (Desktop) -->
<aside
  aria-label="Section Progress"
  class="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex"
>
  {#each SECTIONS as section, idx}
    {@const active = idx === activeIndex}
    <button
      type="button"
      onclick={() => selectSection(idx)}
      aria-label={`Jump to ${section.label}`}
      aria-current={active ? 'step' : undefined}
      class="group flex h-4 w-4 cursor-pointer items-center justify-center"
    >
      <span
        class={`block rounded-full transition-all duration-300 ${
          active
            ? isLight
              ? 'h-2.5 w-2.5 bg-black'
              : 'h-2.5 w-2.5 bg-white shadow-[0_0_10px_rgba(255,255,255,0.65)]'
            : isLight
              ? 'h-1.5 w-1.5 bg-black/25 group-hover:bg-black/60'
              : 'h-1.5 w-1.5 bg-white/30 group-hover:bg-white/75'
        }`}
      ></span>
    </button>
  {/each}
</aside>
