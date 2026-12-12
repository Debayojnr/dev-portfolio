<!--
  src/routes/+layout.svelte
  The frame around every page: fonts, global styles, skip link, header,
  the page, then the footer.

  WHY only four font files: Unbounded and Onest, each in Regular and Bold.
  Andrew's rule is Regular and Bold only, so nothing else is loaded.
  WHERE IT CAN BREAK: a font-weight like 500 or 600 anywhere makes the
  browser fake it from these files and it looks smudged. Use the --regular
  and --bold tokens only.
-->
<script lang="ts">
  import '@fontsource/unbounded/400.css';
  import '@fontsource/unbounded/700.css';
  import '@fontsource/onest/400.css';
  import '@fontsource/onest/700.css';
  import '$lib/styles/tokens.css';
  import '$lib/styles/base.css';

  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';

  let { children } = $props();
</script>

<a class="skip btn" href="#main">Skip to content</a>

<Header />

<main id="main">
  {@render children()}
</main>

<Footer />

<style>
  /* Off screen until a keyboard user tabs to it. */
  .skip {
    position: absolute;
    left: var(--space-4);
    top: var(--space-4);
    z-index: 10;
    transform: translateY(-200%);
  }
  .skip:focus-visible {
    transform: none;
  }

  main {
    max-width: var(--page-max);
    margin-inline: auto;
    padding-inline: var(--gutter);
  }
</style>
