<script lang="ts">
  interface Props {
    videoName: string;
    isActive: boolean;
    isAdjacent?: boolean;
    isHero?: boolean;
    class?: string;
  }

  let {
    videoName,
    isActive,
    isAdjacent = false,
    isHero = false,
    class: className = '',
  }: Props = $props();

  let videoEl = $state<HTMLVideoElement | null>(null);

  const preloadMode = $derived(isHero || isActive || isAdjacent ? 'auto' : 'none');

  $effect(() => {
    if (!videoEl) return;

    if (!isActive) {
      videoEl.pause();
      return;
    }

    const startPlayback = () => {
      if (!videoEl) return;
      if (videoEl.readyState === 0) {
        videoEl.load();
      }
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Ignore autoplay restrictions if user hasn't interacted yet
        });
      }
    };

    if (isHero || videoEl.readyState >= 2) {
      startPlayback();
      return;
    }

    const timer = setTimeout(startPlayback, 360);
    return () => clearTimeout(timer);
  });
</script>

<video
  bind:this={videoEl}
  class={`pointer-events-none h-full w-full object-cover ${className}`}
  autoplay={isHero}
  loop
  muted
  playsinline
  preload={preloadMode}
  aria-hidden="true"
>
  <source src={`/videos/${videoName}.mp4`} type="video/mp4" />
</video>
