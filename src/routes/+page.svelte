<!--
  src/routes/+page.svelte
  The home page: a hero with who I am, then the work.

  LAYOUT (Unvibe: vary rhythm and scale, never three equal cards):
  - AnnyBest, the deepest build, gets a full-width card.
  - One Height and Solaha share the next row at different widths.

  MOTION (frequency test from the materials: animate the rare moments):
  - The hero rises in once on load, in three steps 80ms apart.
  - Cards lift 2px and their screenshot zooms 3% under a real mouse;
    a tap shrinks the card to 0.96. Nothing moves while scrolling.

  WHY each card's link covers the whole card but only the name is the
  link text: a screen reader hears "AnnyBest Varieties, link", not the
  whole card read out as one long link. The ::after on the link stretches
  its click area over the card.
-->
<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Shots from '$lib/components/Shots.svelte';
  import CopyEmail from '$lib/components/CopyEmail.svelte';
  import { projects } from '$lib/content/projects';
  import { site } from '$lib/content/site';

  const [lead, ...rest] = projects;
</script>

<Seo
  description="Web developer in Lagos building websites and web apps for small businesses: admin panels, payments and the automations behind them."
/>

<section class="hero">
  <div class="words">
    <h1 class="in" style="--step: 0">I build the websites and web apps small businesses run on.</h1>
    <p class="intro in" style="--step: 1">
      Catalogues they update themselves, admin panels, payments and the automations behind them. I work in
      TypeScript, mostly SvelteKit and Next.js, on Supabase or Cloudflare.
    </p>
    <div class="actions in" style="--step: 2">
      <CopyEmail />
      <a class="btn quiet" href="/about">Read my CV</a>
    </div>
  </div>

  <aside class="me in" style="--step: 1" aria-label="About me in short">
    <img src="/avatar.svg" alt="" width="112" height="112" />
    <p class="name">{site.fullName}</p>
    <p>{site.role} in {site.location}</p>
    <p class="open">Open to web developer roles and freelance builds.</p>
  </aside>
</section>

<section class="work" aria-labelledby="work-heading">
  <h2 id="work-heading">Work</h2>

  <article class="card lift featured">
    <Shots slug={lead.slug} alt={lead.shotAlt} eager />
    <div class="text">
      <h3>
        <span class="badge"><Icon name={lead.icon} size={26} /></span>
        <a href="/work/{lead.slug}">{lead.name}</a>
      </h3>
      <p>{lead.oneLine}</p>
      <p class="facts">{lead.status}, {lead.period}. {lead.stack.slice(0, 5).join(', ')}.</p>
    </div>
  </article>

  <div class="pair">
    {#each rest as project (project.slug)}
      <article class="card lift">
        <Shots slug={project.slug} alt={project.shotAlt} />
        <div class="text">
          <h3>
            <span class="badge"><Icon name={project.icon} size={26} /></span>
            <a href="/work/{project.slug}">{project.name}</a>
          </h3>
          <p>{project.oneLine}</p>
          <p class="facts">{project.status}, {project.period}. {project.stack.slice(0, 4).join(', ')}.</p>
        </div>
      </article>
    {/each}
  </div>
</section>

<style>
  /* ---------- Hero ---------- */
  .hero {
    padding-block: var(--space-7) var(--space-9);
    display: grid;
    gap: var(--space-7);
    align-items: end;
  }

  @media (min-width: 60rem) {
    .hero {
      grid-template-columns: minmax(0, 1fr) 18rem;
      padding-top: var(--space-9);
    }
  }

  h1 {
    font-size: var(--text-display);
    line-height: var(--leading-display);
    max-width: 18ch;
  }

  .intro {
    margin-top: var(--space-5);
    max-width: 52ch;
    color: var(--quiet);
  }

  .actions {
    margin-top: var(--space-6);
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
  }

  /* The entrance: each marked block rises in once, 80ms after the one
     before it (--step). "both" holds the start state during the delay so
     nothing flashes visible first. */
  .in {
    animation: rise var(--duration-reveal) var(--ease-out) both;
    animation-delay: calc(var(--step) * 80ms);
  }

  .me {
    background: var(--card);
    border-radius: var(--radius-3);
    padding: var(--space-5);
    display: grid;
    gap: var(--space-1);
  }

  .me img {
    border-radius: 50%;
    background: var(--accent-tint);
    margin-bottom: var(--space-3);
  }

  .me p {
    color: var(--quiet);
  }

  .me .name,
  .me .open {
    color: var(--ink);
    font-weight: var(--bold);
  }

  .open {
    margin-top: var(--space-3);
  }

  /* ---------- Work ---------- */
  .work h2 {
    font-size: var(--text-heading);
    margin-bottom: var(--space-5);
  }

  .card {
    position: relative;
    background: var(--card);
    border-radius: var(--radius-3);
    padding: var(--space-4);
    display: grid;
    gap: var(--space-5);
    transition: transform var(--duration-quick) var(--ease-out);
  }

  @media (min-width: 48rem) {
    .card {
      padding: var(--space-5);
    }
  }

  /* Hover only under a real mouse; a tap shrinks to exactly 0.96. */
  @media (hover: hover) and (pointer: fine) {
    .lift:hover {
      transform: translateY(-2px);
    }
  }
  .lift:active {
    transform: scale(var(--press-scale));
  }

  .featured {
    margin-bottom: var(--space-4);
  }

  @media (min-width: 60rem) {
    .featured {
      grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
      align-items: center;
      gap: var(--space-7);
      padding: var(--space-6);
    }
  }

  .pair {
    display: grid;
    gap: var(--space-4);
  }

  @media (min-width: 52rem) {
    .pair {
      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      align-items: start;
    }
  }

  .text {
    display: grid;
    gap: var(--space-3);
    padding: 0 var(--space-2) var(--space-2);
  }

  h3 {
    font-size: var(--text-heading);
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  /* The icon sits in a tinted square so it reads as a mark, not a stray
     line. Accent on tint is 5.47:1, past the 3:1 icons need. */
  .badge {
    display: inline-grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: var(--radius-1);
    background: var(--accent-tint);
    color: var(--accent);
    flex: none;
  }

  h3 a {
    color: var(--ink);
    text-decoration: none;
  }

  /* Stretches the link's click area over the whole card. */
  h3 a::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: var(--radius-3);
  }

  /* Keyboard focus outlines the whole card, since the click area is the
     card. */
  h3 a:focus-visible {
    outline: none;
  }
  h3 a:focus-visible::after {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  .text p {
    color: var(--quiet);
    max-width: var(--measure);
  }

  .facts {
    font-size: var(--text-small);
  }
</style>
