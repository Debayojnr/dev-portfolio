<!--
  src/lib/components/Seo.svelte
  The title and description each page gives to browsers, search engines
  and link previews (WhatsApp, LinkedIn, X).

  WHY a component: every page needs the same four tags. Writing them once
  means no page can forget the description or get the format wrong.

  WHAT'S MISSING ON PURPOSE: a canonical URL and share image. Both need the
  final domain, which isn't registered yet. They get added at SOP 15
  (deployment). WHERE IT CAN BREAK: shared links show no picture until then.
-->
<script lang="ts">
  import { site } from '$lib/content/site';

  let { title, description }: { title?: string; description: string } = $props();

  // "AnnyBest Varieties, Adebayo Samson" on case studies; just my name and
  // role on the home page. The page name comes first because browser tabs
  // cut long titles from the end.
  const fullTitle = $derived(title ? `${title}, ${site.name}` : `${site.name}, ${site.role}`);
</script>

<svelte:head>
  <title>{fullTitle}</title>
  <meta name="description" content={description} />
  <meta property="og:title" content={fullTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:type" content="website" />
</svelte:head>
