<!--
  src/lib/components/demos/DemoFrame.svelte
  The card every live demo sits in: a heading, one line saying what it is,
  then the demo itself.

  WHY the accent tint background: the demo is the one part of a case study
  you can touch, so it gets the one coloured block on the page. Everything
  else is white cards on the slate page.

  The <noscript> line: the demos need JavaScript. Everything else on the
  site works without it, so if it's off we say so instead of showing
  buttons that do nothing.
-->
<script lang="ts">
  import type { Snippet } from 'svelte';

  let { heading, intro, children }: { heading: string; intro: string; children: Snippet } = $props();
</script>

<section class="demo" aria-label={heading}>
  <h2>{heading}</h2>
  <p class="intro">{intro}</p>
  <noscript><p class="intro">This demo needs JavaScript turned on.</p></noscript>
  <div class="body">
    {@render children()}
  </div>
</section>

<style>
  .demo {
    margin-top: var(--space-9);
    background: var(--accent-tint);
    border-radius: var(--radius-3);
    padding: var(--space-6) var(--space-5);
  }

  @media (min-width: 48rem) {
    .demo {
      padding: var(--space-7);
    }
  }

  h2 {
    font-size: var(--text-heading);
  }

  .intro {
    margin-top: var(--space-3);
    max-width: var(--measure);
    color: var(--quiet);
  }

  .body {
    margin-top: var(--space-6);
  }
</style>
