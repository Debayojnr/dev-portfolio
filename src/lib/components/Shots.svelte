<!--
  src/lib/components/Shots.svelte
  A project's two real screenshots: the desktop view, with the phone view
  overlapping its bottom right corner. Shops lead with real photos (Taste,
  from the materials review); for a portfolio, the real sites are the
  photos.

  WHY both views: most people who use these sites are on phones, and
  showing the phone view proves the site was built for them, not shrunk.

  WHERE IT CAN BREAK: the phone image is positioned over the desktop one.
  On a very narrow card it would cover too much, so below 30rem it shrinks.
  Both images carry width and height so the space is reserved before
  they load (no layout shift).
-->
<script lang="ts">
  let {
    slug,
    alt,
    eager = false
  }: { slug: string; alt: string; eager?: boolean } = $props();
</script>

<figure class="shots">
  <div class="desk shot">
    <img
      src="/shots/{slug}-desktop.webp"
      {alt}
      width="788"
      height="492"
      loading={eager ? 'eager' : 'lazy'}
      fetchpriority={eager ? 'high' : 'auto'}
      decoding="async"
    />
  </div>
  <div class="phone shot">
    <img src="/shots/{slug}-phone.webp" alt="" width="300" height="560" loading="lazy" decoding="async" />
  </div>
</figure>

<style>
  .shots {
    position: relative;
    margin: 0;
    /* Room on the right and bottom for the phone to hang over. */
    padding: 0 7% 9% 0;
  }

  .desk,
  .phone {
    overflow: hidden;
  }

  .desk img {
    width: 100%;
    transition: transform var(--duration-quick) var(--ease-out);
  }

  .phone {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 24%;
    border-radius: var(--radius-1);
    /* A ring in the card colour separates the phone from the desktop shot
       behind it without a drop shadow. */
    box-shadow: 0 0 0 4px var(--card);
  }

  .phone img {
    width: 100%;
  }

  /* The card around this component adds .lift on hover; the desktop shot
     zooms 3% inside its rounded frame (materials review: card hover). */
  :global(.lift:hover) .desk img {
    transform: scale(1.03);
  }
</style>
