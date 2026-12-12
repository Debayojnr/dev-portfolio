<!--
  src/lib/components/Footer.svelte
  The end of every page, built from the cta.gallery and footer.design picks
  in the AnnyBest materials review:

  1. Two doors (Sepura Home on cta.gallery): one card for people hiring,
     one for people who need something built. Two kinds of visitor, each
     gets their own way in, instead of one generic "Get in touch".
  2. The deep block (Lamanna's Bakery on footer.design): the email address
     itself is the headline, in display type, with a copy button.
  3. Small links, then my name across the full width on the bottom edge
     (Graza and Baggu on footer.design).

  WHY no form: no server (SOP 04). Email and links cost nothing and land
  in the inbox I already check.
-->
<script lang="ts">
  import { site } from '$lib/content/site';
  import CopyEmail from './CopyEmail.svelte';
  import Icon from './Icon.svelte';
</script>

<section class="doors" aria-label="Work with me">
  <div class="door hire">
    <span class="badge"><Icon name="briefcase" size={28} /></span>
    <h2>Hiring a web developer?</h2>
    <p>My experience, skills and education, laid out like a CV.</p>
    <a class="btn" href="/about">Read my CV</a>
  </div>
  <div class="door build">
    <span class="badge"><Icon name="code" size={28} /></span>
    <h2>Need something built?</h2>
    <p>A site your business can update itself, an admin, payments or an automation. Tell me what's slowing you down.</p>
    <a class="btn quiet" href="mailto:{site.email}">Email me</a>
  </div>
</section>

<footer id="contact">
  <div class="inner">
    <div class="mail">
      <span class="badge dark"><Icon name="mail" size={28} /></span>
      <p class="label">Write to me. I reply within a day.</p>
      <a class="address" href="mailto:{site.email}">{site.email}</a>
      <CopyEmail variant="on-dark" />
    </div>

    <ul class="links">
      <li><a href={site.github} rel="me">GitHub</a></li>
      <li><a href={site.linkedin} rel="me">LinkedIn</a></li>
      <li><a href="/about">CV</a></li>
    </ul>

    <p class="small">{site.fullName}, {site.location}</p>
  </div>

  <!-- Decoration only: the name is already in the header and line above. -->
  <p class="wordmark" aria-hidden="true">Samson</p>
</footer>

<style>
  .doors {
    max-width: var(--page-max);
    margin: var(--space-10) auto 0;
    padding-inline: var(--gutter);
    display: grid;
    gap: var(--space-4);
  }

  @media (min-width: 52rem) {
    .doors {
      grid-template-columns: 1fr 1fr;
    }
  }

  .door {
    border-radius: var(--radius-3);
    padding: var(--space-6);
    display: grid;
    gap: var(--space-4);
    align-content: start;
    justify-items: start;
  }

  .hire {
    background: var(--accent-tint);
  }

  .build {
    background: var(--card);
  }

  /* A quiet button is white, which would vanish on this white card, so
     here it takes the tint. */
  .build .btn.quiet {
    background: var(--accent-tint);
  }

  .badge {
    display: inline-grid;
    place-items: center;
    width: 52px;
    height: 52px;
    border-radius: var(--radius-1);
    color: var(--accent);
  }

  .hire .badge {
    background: var(--card);
  }

  .build .badge {
    background: var(--accent-tint);
  }

  /* On the dark footer: tint lines on a slightly lighter square. */
  .badge.dark {
    background: var(--accent);
    color: var(--card);
  }

  .door h2 {
    font-size: var(--text-heading);
  }

  .door p {
    color: var(--quiet);
    max-width: 40ch;
  }

  footer {
    margin-top: var(--space-4);
    background: var(--accent-deep);
    color: var(--accent-tint);
    border-radius: var(--radius-3) var(--radius-3) 0 0;
    /* The giant wordmark is cut off at the bottom edge on purpose. */
    overflow: hidden;
  }

  .inner {
    max-width: var(--page-max);
    margin-inline: auto;
    padding: var(--space-8) var(--gutter) var(--space-6);
  }

  .mail {
    display: grid;
    gap: var(--space-4);
    justify-items: start;
  }

  .label {
    color: var(--accent-tint);
  }

  /* The address as the headline. overflow-wrap lets it break on a phone
     instead of pushing the page sideways. */
  .address {
    font-family: var(--font-display);
    font-weight: var(--bold);
    /* On a phone the full address must fit one line: 6vw keeps it inside
       a 360px screen. min() picks whichever is smaller, so on desktop the
       heading size wins. */
    font-size: min(var(--text-heading), 6vw);
    line-height: var(--leading-heading);
    color: var(--card);
    text-decoration: none;
    overflow-wrap: anywhere;
    /* Padding grows the tap area to at least 44px without moving the text. */
    padding-block: var(--space-1);
  }

  @media (hover: hover) and (pointer: fine) {
    .address:hover {
      text-decoration: underline;
      text-decoration-thickness: 2px;
    }
  }

  .links {
    margin-top: var(--space-7);
    padding: 0;
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-5);
  }

  .links a {
    color: var(--accent-tint);
    display: inline-flex;
    min-height: 44px;
    align-items: center;
  }

  .small {
    margin-top: var(--space-4);
    font-size: var(--text-small);
    color: var(--accent-tint);
  }

  /* The name across the full width, sitting on the bottom edge. Its size
     follows the screen width (vw) so it always spans the page; the
     negative margin tucks the bottom of the letters below the edge. */
  .wordmark {
    font-family: var(--font-display);
    font-weight: var(--bold);
    /* 18vw fits the six letters of "Samson" across the width in
       Unbounded, which is a wide face; 21vw ran off the right edge. */
    font-size: 18vw;
    line-height: 0.8;
    letter-spacing: -0.04em;
    text-align: center;
    /* Tint on the deep block is 13.45:1. Indigo 600 here was 2.45:1 and
       failed Lighthouse even though the word is decorative. */
    color: var(--accent-tint);
    margin-bottom: -0.12em;
    user-select: none;
  }
</style>
