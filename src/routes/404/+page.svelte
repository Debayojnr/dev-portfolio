<!--
  src/routes/404/+page.svelte
  The "page not found" page. Built as build/404.html, which Cloudflare
  Pages serves with a real 404 status for any address that doesn't exist.
  Plain HTML, so it works with JavaScript off.

  WHERE IT CAN BREAK: in local dev, a bad address shows SvelteKit's own
  error page instead. Visit /404 directly to see this one.
-->
<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Icon from '$lib/components/Icon.svelte';
</script>

<Seo title="Page not found" description="This page doesn't exist." />

<section class="missing">
  <span class="badge"><Icon name="file" size={40} /></span>
  <h1>This page doesn't exist.</h1>
  <p>The link may be old, or there's a typo in it.</p>
  <a class="btn" href="/">See the work</a>
</section>

<style>
  .missing {
    padding-block: var(--space-9);
    display: grid;
    gap: var(--space-5);
    justify-items: start;
  }

  .badge {
    display: inline-grid;
    place-items: center;
    width: 72px;
    height: 72px;
    border-radius: var(--radius-2);
    background: var(--card);
    color: var(--accent);
  }

  h1 {
    font-size: var(--text-display);
    line-height: var(--leading-display);
  }

  p {
    color: var(--quiet);
  }
</style>
