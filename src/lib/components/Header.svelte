<!--
  src/lib/components/Header.svelte
  Top bar: my avatar and name (the home link), then three links.

  The avatar is a DiceBear Notionists drawing (CC0, licence inside the
  SVG file), the avatar style the AnnyBest reviews use.

  WHY no hamburger menu: three short links fit a 390px phone in one row, so
  a menu button would only add a tap.
  WHY aria-current: screen readers announce the current page, and the CSS
  marks it from the same attribute, so the two can't disagree.
-->
<script lang="ts">
  import { page } from '$app/state';
  import { site } from '$lib/content/site';

  const links = [
    { href: '/', label: 'Work' },
    { href: '/about', label: 'About' },
    { href: '#contact', label: 'Contact' }
  ];

  // Work stays marked on a case study, since /work/... belongs to it.
  function isCurrent(href: string): boolean {
    const path = page.url.pathname;
    if (href === '/') return path === '/' || path.startsWith('/work/');
    if (href.startsWith('#')) return false;
    return path === href;
  }
</script>

<header class="bar">
  <a class="me" href="/">
    <img src="/avatar.svg" alt="" width="40" height="40" />
    <span>{site.name}</span>
  </a>
  <nav aria-label="Main">
    <ul>
      {#each links as link (link.href)}
        <li>
          <a href={link.href} aria-current={isCurrent(link.href) ? 'page' : undefined}>{link.label}</a>
        </li>
      {/each}
    </ul>
  </nav>
</header>

<style>
  .bar {
    max-width: var(--page-max);
    margin-inline: auto;
    padding: var(--space-4) var(--gutter);
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-3);
  }

  .me {
    display: inline-flex;
    align-items: center;
    /* The 40px avatar alone left the link 40px tall; 44px is the minimum
       tap target (Vercel, Unvibe). */
    min-height: 44px;
    gap: var(--space-3);
    color: var(--ink);
    font-weight: var(--bold);
    text-decoration: none;
  }

  .me img {
    border-radius: 50%;
    background: var(--accent-tint);
  }

  /* On phones the name hides and the avatar alone is the home link, so
     the three nav links fit. The name is still read out: the link keeps it
     as text, only visually hidden. */
  @media (max-width: 26rem) {
    .me span {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
  }

  ul {
    display: flex;
    gap: var(--space-1);
    padding: 0;
    list-style: none;
  }

  nav a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding-inline: var(--space-3);
    border-radius: var(--radius-1);
    color: var(--quiet);
    text-decoration: none;
    transition: background-color var(--duration-quick) var(--ease-out);
  }

  /* The current page sits on a white chip: shape, not colour alone. */
  nav a[aria-current='page'] {
    color: var(--ink);
    background: var(--card);
    font-weight: var(--bold);
  }

  @media (hover: hover) and (pointer: fine) {
    nav a:hover {
      color: var(--ink);
      background: var(--card);
    }
  }
</style>
