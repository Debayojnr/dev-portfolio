<!--
  src/routes/about/+page.svelte
  The about page, written as a CV so a recruiter can read it as one.

  WHY a definition list for skills: each line is a label (Languages) and its
  values. <dl> says exactly that to browsers and screen readers, where a
  table would suggest columns to compare.

  The PDF in static/adebayo-samson-cv.pdf is the same content on one A4
  page, for people who need a file to attach. The download attribute
  saves it instead of opening it, and names the file. WHERE IT CAN BREAK:
  change anything on this page and the PDF goes out of date; regenerate it
  in the same change.
-->
<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import CopyEmail from '$lib/components/CopyEmail.svelte';
  import { site } from '$lib/content/site';

  const skills = [
    { label: 'Languages', value: 'TypeScript, JavaScript, HTML, CSS, SQL' },
    { label: 'Frameworks', value: 'SvelteKit, Svelte, Next.js, React, Node.js, Express' },
    { label: 'Data', value: 'PostgreSQL (Supabase), SQLite (Cloudflare D1), Drizzle ORM' },
    { label: 'Platforms', value: 'Cloudflare Workers, D1, R2 and Pages, Vercel, Supabase' },
    { label: 'Integrations', value: 'Paystack, Resend, OpenAI, Make.com' },
    { label: 'Practice', value: 'Zod validation, Vitest, Git, security reviews, ffmpeg' }
  ];
</script>

<Seo title="About" description="Adebayo Samson, web developer in Lagos. Experience, skills and education." />

<article class="cv">
  <header class="head">
    <img src="/avatar.svg" alt="" width="96" height="96" />
    <div>
      <h1>{site.fullName}</h1>
      <p class="role">{site.role}, {site.location}</p>
      <div class="actions">
        <CopyEmail />
        <a class="btn quiet" href="/adebayo-samson-cv.pdf" download="Adebayo-Samson-CV.pdf">Download CV (PDF)</a>
      </div>
    </div>
  </header>

  <section class="block">
    <h2><span class="badge"><Icon name="laptop" size={24} /></span> Summary</h2>
    <p>
      Web developer building production sites and web apps for small businesses: admin panels, payments, file uploads,
      email and the automations around them. I work in TypeScript, mainly SvelteKit and Next.js, on Supabase or
      Cloudflare.
    </p>
  </section>

  <section class="block">
    <h2><span class="badge"><Icon name="briefcase" size={24} /></span> Experience</h2>
    <h3>Freelance web developer</h3>
    <p class="dates nums">Feb 2026 to present</p>
    <ul>
      <li>
        Built and launched <a href="/work/one-height-plus">oneheightplushomes.com</a>: SvelteKit, Supabase, admin,
        enquiry emails and an automated video voiceover pipeline.
      </li>
      <li>
        Built <a href="/work/solaha">solahaclassicwears.com</a> twice, from a static page to a Next.js and Supabase site
        with a product admin.
      </li>
      <li>
        Building the <a href="/work/annybest">AnnyBest Varieties</a> online store: Next.js on Cloudflare Workers, D1, R2
        and Paystack, with about 500 automated tests.
      </li>
    </ul>
  </section>

  <section class="block">
    <h2><span class="badge"><Icon name="layers" size={24} /></span> Skills</h2>
    <dl>
      {#each skills as skill (skill.label)}
        <div>
          <dt>{skill.label}</dt>
          <dd>{skill.value}</dd>
        </div>
      {/each}
    </dl>
  </section>

  <section class="block">
    <h2><span class="badge"><Icon name="file" size={24} /></span> Education</h2>
    <h3>HND, Electrical and Electronics Engineering</h3>
    <p class="dates nums">Gateway Polytechnic, 2019 to 2024</p>
  </section>
</article>

<style>
  .head {
    padding-block: var(--space-7);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-5);
  }

  .head img {
    border-radius: 50%;
    background: var(--card);
  }

  h1 {
    font-size: var(--text-display);
    line-height: var(--leading-display);
  }

  .role {
    margin-top: var(--space-2);
    color: var(--quiet);
  }

  .actions {
    margin-top: var(--space-4);
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
  }

  /* Each part of the CV is a white card. Space between cards, never lines
     (Andrew: no dividers). */
  .block {
    background: var(--card);
    border-radius: var(--radius-3);
    padding: var(--space-6) var(--space-5);
  }

  @media (min-width: 48rem) {
    .block {
      padding: var(--space-7);
    }
  }

  .block + .block {
    margin-top: var(--space-4);
  }

  h2 {
    font-size: var(--text-heading);
    margin-bottom: var(--space-5);
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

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

  h3 {
    font-family: var(--font-body);
    font-size: var(--text-body);
    letter-spacing: 0;
  }

  .block p,
  .block li {
    max-width: var(--measure);
  }

  .dates {
    color: var(--quiet);
    font-size: var(--text-small);
  }

  ul {
    margin-top: var(--space-4);
    padding-left: var(--space-5);
    display: grid;
    gap: var(--space-3);
  }

  li::marker {
    color: var(--accent);
  }

  dl {
    display: grid;
    gap: var(--space-4);
  }

  @media (min-width: 40rem) {
    dl div {
      display: grid;
      grid-template-columns: 9rem minmax(0, 1fr);
      gap: var(--space-4);
    }
  }

  dt {
    color: var(--quiet);
  }
</style>
