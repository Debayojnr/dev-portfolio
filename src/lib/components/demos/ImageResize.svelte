<!--
  src/lib/components/demos/ImageResize.svelte
  Pick a photo and watch the One Height resize function shrink it, with the
  size before and after. Nothing is uploaded: the photo never leaves the
  visitor's device.

  WHY object URLs for the preview:
  URL.createObjectURL gives the browser a short local address for the file,
  so <img> can show it without reading it into a huge text string first.
  WHERE IT CAN BREAK: each URL holds the file in memory until revoked. We
  revoke the old one every time a new photo is picked, and on leaving the
  page, so trying ten photos doesn't keep ten in memory.

  MOTION: the result card rises in when a photo finishes (Svelte fly,
  skipped when less motion is asked for). The "Resizing" button shows a
  spinner while it works, so a slow phone doesn't look frozen.
-->
<script lang="ts">
  import { onDestroy } from 'svelte';
  import { fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import DemoFrame from './DemoFrame.svelte';
  import NumberPop from '$lib/components/NumberPop.svelte';
  import { dimensions, fileSize, resizeImage } from '$lib/demos/resize-image';

  type Info = { bytes: number; width: number; height: number };

  let before = $state<Info | null>(null);
  let after = $state<Info | null>(null);
  let previewUrl = $state<string | null>(null);
  let working = $state(false);
  let error = $state('');

  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  async function onPick(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    // The accept attribute filters the picker, but someone can still choose
    // "All files", so we check again here.
    if (!file.type.startsWith('image/')) {
      error = 'That file is not an image. Pick a JPG, PNG or WebP photo.';
      return;
    }

    error = '';
    working = true;
    try {
      const original = await dimensions(file);
      const resized = await resizeImage(file);
      const resizedSize = await dimensions(resized);

      before = { bytes: file.size, ...original };
      after = { bytes: resized.size, ...resizedSize };

      if (previewUrl) URL.revokeObjectURL(previewUrl);
      previewUrl = URL.createObjectURL(resized);
    } catch {
      error = "This browser couldn't read that photo. Try a JPG.";
    } finally {
      working = false;
      // Clears the input so picking the same photo again still fires.
      input.value = '';
    }
  }

  onDestroy(() => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  });

  // Percentage smaller, rounded. Can be negative: a small, already
  // compressed photo can come out slightly bigger after re-encoding at 80%.
  const saved = $derived(before && after ? Math.round((1 - after.bytes / before.bytes) * 100) : 0);
</script>

<DemoFrame
  heading="Try the photo resize"
  intro="The same function the One Height admin runs before every upload: at most 1600 pixels wide, JPEG at 80% quality. Your photo stays on your device."
>
  <!--
    The real file input is visually hidden but still focusable and
    clickable through its label, which is styled as the button. Native
    file buttons can't be styled reliably across browsers.
  -->
  <label class="btn pick" class:busy={working}>
    <input class="sr-only" type="file" accept="image/*" onchange={onPick} disabled={working} />
    {#if working}
      <span class="spinner" aria-hidden="true"></span>
      <span>Resizing…</span>
    {:else}
      <span>{before ? 'Try another photo' : 'Choose a photo'}</span>
    {/if}
  </label>

  <div aria-live="polite">
    {#if error}
      <p class="error">{error}</p>
    {/if}
  </div>

  {#if before && after && previewUrl}
    <div class="result" in:fly={{ y: 12, duration: reduce ? 0 : 260, easing: cubicOut }}>
      <dl class="compare">
        <div>
          <dt>Before</dt>
          <dd class="nums">{fileSize(before.bytes)}</dd>
          <dd class="dim nums">{before.width} × {before.height}</dd>
        </div>
        <div>
          <dt>After</dt>
          <dd class="nums">{fileSize(after.bytes)}</dd>
          <dd class="dim nums">{after.width} × {after.height}</dd>
        </div>
        <div>
          <dt>{saved >= 0 ? 'Smaller by' : 'Larger by'}</dt>
          <dd class="big"><NumberPop value={`${Math.abs(saved)}%`} /></dd>
        </div>
      </dl>
      <!-- width and height stop the page jumping while the image loads. -->
      <img class="shot" src={previewUrl} alt="Your upload after resizing" width={after.width} height={after.height} />
    </div>
  {/if}
</DemoFrame>

<style>
  /* Keyboard focus lands on the hidden input; show the ring on its label. */
  .pick:focus-within {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  .pick.busy {
    cursor: progress;
  }

  .spinner {
    width: 1em;
    height: 1em;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: spin 700ms linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(1turn);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .spinner {
      animation: none;
    }
  }

  .error {
    margin-top: var(--space-4);
    font-weight: var(--bold);
  }

  .result {
    margin-top: var(--space-6);
    background: var(--card);
    border-radius: var(--radius-2);
    padding: var(--space-5);
    display: grid;
    gap: var(--space-5);
  }

  .compare {
    display: grid;
    gap: var(--space-4);
    grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr));
  }

  dt {
    color: var(--quiet);
    font-size: var(--text-small);
  }

  dd {
    font-weight: var(--bold);
  }

  .dim {
    font-weight: var(--regular);
    color: var(--quiet);
    font-size: var(--text-small);
  }

  .big {
    font-family: var(--font-display);
    font-size: var(--text-heading);
    line-height: var(--leading-heading);
    color: var(--accent);
  }

  img {
    max-height: 24rem;
    width: auto;
    border-radius: var(--radius-1);
  }
</style>
