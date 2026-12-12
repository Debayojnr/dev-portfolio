<!--
  src/lib/components/Icon.svelte
  The site's icons: line drawings on a 24 by 24 grid, written by hand as
  SVG, the same approach as the AnnyBest shop's motion icons. No emoji, no
  icon package: each is a few path lines, so they cost nothing to load.

  MOTION: every line draws itself in once when the page loads, and again
  when the card it sits in is hovered (the .lift class from the home page).
  HOW: pathLength="100" tells the browser to treat every line as 100 units
  long, whatever its real length, so one dash value (100) hides any line
  fully and 0 shows it. Animating stroke-dashoffset from 100 to 0 draws it.

  WHY currentColor: the icon takes the text colour of whatever it sits in,
  so one icon works on white cards, the tint and the dark footer.

  WHY aria-hidden: every icon sits beside words that say the same thing.
  WHERE IT CAN BREAK: a new icon must use stroke, not fill, or the draw-in
  does nothing; and every element needs pathLength="100".
-->
<script lang="ts">
  export type IconName = 'bag' | 'house' | 'shirt' | 'mail' | 'briefcase' | 'code' | 'laptop' | 'file' | 'check' | 'layers';

  let { name, size = 24, class: className = '' }: { name: IconName; size?: number; class?: string } = $props();

  // Each icon as a list of path strings. Rounded caps and joins on the
  // svg element give them one consistent hand.
  const paths: Record<IconName, string[]> = {
    bag: ['M5 8h14l-1.2 12H6.2L5 8z', 'M9 8V6.5a3 3 0 0 1 6 0V8'],
    house: ['M3.5 11.5 12 4l8.5 7.5', 'M6 10v10h12V10', 'M10 20v-5.5h4V20'],
    shirt: ['M9 3.5 4 6.5l2 4 2-1V20h8V9.5l2 1 2-4-5-3a3 3 0 0 1-6 0z'],
    mail: ['M3.5 6h17v12h-17z', 'M4 7l8 6 8-6'],
    briefcase: ['M3.5 8h17v11.5h-17z', 'M9 8V5h6v3', 'M3.5 13h17'],
    code: ['M8 8l-4 4 4 4', 'M16 8l4 4-4 4', 'M13.5 5.5l-3 13'],
    laptop: ['M5 5.5h14v9.5H5z', 'M2.5 18.5h19'],
    file: ['M6.5 3h7.5l4 4v14h-11.5z', 'M14 3v4h4', 'M9.5 12h5', 'M9.5 16h5'],
    check: ['M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z', 'M8 12.5l2.7 2.7L16 9.5'],
    layers: ['M12 3.5l8.5 4.5-8.5 4.5L3.5 8z', 'M3.5 12l8.5 4.5 8.5-4.5', 'M3.5 16l8.5 4.5 8.5-4.5']
  };
</script>

<svg
  class="icon {className}"
  width={size}
  height={size}
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  {#each paths[name] as d, i (i)}
    <path {d} pathLength="100" style="--i: {i}" />
  {/each}
</svg>

<style>
  .icon {
    display: inline-block;
    flex: none;
  }

  /* Draw in once on load. Each line starts 60ms after the one before
     (--i), so the icon builds up stroke by stroke. "both" keeps the line
     hidden during its delay. */
  path {
    stroke-dasharray: 100;
    animation: draw-line var(--duration-reveal) var(--ease-out) both;
    animation-delay: calc(200ms + var(--i) * 60ms);
  }

  /* Redraw when the card around it is hovered with a real mouse. A new
     animation name restarts it; the old one would not replay. */
  @media (hover: hover) and (pointer: fine) {
    :global(.lift:hover) path {
      animation-name: draw-line-again;
      animation-delay: calc(var(--i) * 60ms);
    }
  }

  @keyframes draw-line {
    from {
      stroke-dashoffset: 100;
    }
    to {
      stroke-dashoffset: 0;
    }
  }

  @keyframes draw-line-again {
    from {
      stroke-dashoffset: 100;
    }
    to {
      stroke-dashoffset: 0;
    }
  }

  /* Less motion: the lines are simply there. */
  @media (prefers-reduced-motion: reduce) {
    path {
      animation: none;
    }
  }
</style>
