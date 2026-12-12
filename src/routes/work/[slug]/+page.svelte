<!--
  src/routes/work/[slug]/+page.svelte
  One case study. The same template renders all three, filled from
  projects.ts.

  ORDER: name and one line, then the real screenshots (the site itself is
  the strongest proof), then the story with a facts card beside it, then
  the live demo, then a link to the next project.

  LAYOUT: on wide screens the facts card stays in view (position: sticky)
  while the story scrolls. On phones it sits above the story.
-->
<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import Shots from '$lib/components/Shots.svelte';
  import TeeDeal from '$lib/components/demos/TeeDeal.svelte';
  import ImageResize from '$lib/components/demos/ImageResize.svelte';
  import OrderStatus from '$lib/components/demos/OrderStatus.svelte';

  let { data } = $props();
  const project = $derived(data.project);
</script>

<Seo title={project.name} description={project.oneLine} />

<article>
  <header class="head">
    <a class="back" href="/">All work</a>
    <h1>
      <span class="badge"><Icon name={project.icon} size={32} /></span>
      {project.name}
    </h1>
    <p class="one-line">{project.oneLine}</p>
  </header>

  <div class="frame">
    <Shots slug={project.slug} alt={project.shotAlt} eager />
  </div>

  <div class="body">
    <aside aria-label="Project facts">
      <dl>
        <div>
          <dt>Status</dt>
          <dd>{project.status}</dd>
        </div>
        <div>
          <dt>Built</dt>
          <dd class="nums">{project.period}</dd>
        </div>
        {#if project.url}
          <div>
            <dt>Live</dt>
            <dd><a href={project.url}>{project.url.replace('https://', '')}</a></dd>
          </div>
        {/if}
        <div>
          <dt>Stack</dt>
          <dd>
            <ul>
              {#each project.stack as tool (tool)}
                <li>{tool}</li>
              {/each}
            </ul>
          </dd>
        </div>
      </dl>
    </aside>

    <div class="story">
      {#each project.sections as section (section.heading)}
        <section>
          <h2>{section.heading}</h2>
          {#each section.paragraphs ?? [] as paragraph, i (i)}
            <p>{paragraph}</p>
          {/each}
          {#if section.items}
            <ul>
              {#each section.items as item, i (i)}
                <li>
                  {#if item.lead}<strong>{item.lead}</strong>{' '}{/if}{item.text}
                </li>
              {/each}
            </ul>
          {/if}
        </section>
      {/each}
    </div>
  </div>

  <!--
    WHY if/else and not a lookup object: three cases read clearly as three
    lines, and TypeScript checks each name. A lookup earns its keep at ten.
  -->
  {#if project.demo === 'tee-deal'}
    <TeeDeal />
  {:else if project.demo === 'image-resize'}
    <ImageResize />
  {:else if project.demo === 'order-status'}
    <OrderStatus />
  {/if}

  <a class="next btn quiet" href="/work/{data.next.slug}">Next project: {data.next.name}</a>
</article>

<style>
  .head {
    padding-block: var(--space-6) var(--space-7);
  }

  .back {
    display: inline-flex;
    min-height: 44px;
    align-items: center;
    font-size: var(--text-small);
  }

  h1 {
    margin-top: var(--space-4);
    font-size: var(--text-display);
    line-height: var(--leading-display);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-4);
  }

  .badge {
    display: inline-grid;
    place-items: center;
    width: 56px;
    height: 56px;
    border-radius: var(--radius-2);
    background: var(--accent-tint);
    color: var(--accent);
  }

  .one-line {
    margin-top: var(--space-5);
    max-width: 52ch;
    color: var(--quiet);
  }

  .frame {
    background: var(--card);
    border-radius: var(--radius-3);
    padding: var(--space-4);
  }

  @media (min-width: 48rem) {
    .frame {
      padding: var(--space-6);
    }
  }

  .body {
    margin-top: var(--space-8);
    display: grid;
    gap: var(--space-7);
  }

  @media (min-width: 60rem) {
    .body {
      grid-template-columns: 16rem minmax(0, 1fr);
      gap: var(--space-8);
    }
    aside {
      position: sticky;
      top: var(--space-5);
      align-self: start;
    }
  }

  aside {
    background: var(--card);
    border-radius: var(--radius-2);
    padding: var(--space-5);
  }

  dl {
    display: grid;
    gap: var(--space-4);
  }

  dt {
    font-size: var(--text-small);
    color: var(--quiet);
  }

  dd {
    font-weight: var(--bold);
    overflow-wrap: anywhere;
  }

  dd ul {
    padding: 0;
    list-style: none;
    font-weight: var(--regular);
  }

  .story {
    max-width: var(--measure);
  }

  .story section + section {
    margin-top: var(--space-8);
  }

  h2 {
    font-size: var(--text-heading);
    margin-bottom: var(--space-4);
  }

  .story p + p {
    margin-top: var(--space-4);
  }

  .story ul {
    padding-left: var(--space-5);
    display: grid;
    gap: var(--space-4);
  }

  .story p + ul {
    margin-top: var(--space-4);
  }

  .story li::marker {
    color: var(--accent);
  }

  .next {
    margin-top: var(--space-8);
  }
</style>
