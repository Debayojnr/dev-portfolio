<!--
  src/lib/components/NumberPop.svelte
  A number whose changed characters pop into place (transitions.dev Number
  pop-in), the same pattern as the AnnyBest cart total.

  HOW: each character gets a key made of its place counted from the right
  plus the character itself ("3-6" = the hundreds digit is 6). Svelte's
  keyed each block keeps an element whose key didn't change, so an
  unchanged digit stays still. A changed digit gets a new key, a new
  element, and its in: transition plays as it appears.

  WHY count places from the right: going from ₦90,000 to ₦130,000 adds a
  digit at the left. Counting from the left would shift every key and make
  every digit jump; from the right, only the ones that changed move.

  WHY a Svelte in: transition and not a CSS animation on every character:
  Svelte skips intro transitions on the first render, so nothing moves when
  the page loads. A CSS animation would play on every digit at load.

  Screen readers get the whole value once from the hidden copy; the moving
  characters are hidden from them so the number isn't spelled out.
-->
<script lang="ts">
  import { cubicOut } from 'svelte/easing';

  let { value }: { value: string } = $props();

  const chars = $derived([...value].map((ch, i, all) => ({ ch, key: `${all.length - i}-${ch}` })));

  // Rise from 60% below and fade in, 220ms. Returns no motion at all when
  // the visitor has asked their device for less motion.
  function pop(_node: Element) {
    const still = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    return {
      duration: still ? 0 : 220,
      easing: cubicOut,
      css: (t: number) => `transform: translateY(${(1 - t) * 60}%); opacity: ${t}`
    };
  }
</script>

<span class="nums">
  <span class="sr-only">{value}</span>
  <span aria-hidden="true" class="row">
    {#each chars as c (c.key)}
      <span class="ch" in:pop>{c.ch}</span>
    {/each}
  </span>
</span>

<style>
  .row {
    display: inline-flex;
    /* Clips the rising digit so it appears to come up from a slot. */
    overflow: hidden;
  }

  .ch {
    display: inline-block;
    white-space: pre;
  }
</style>
