<!--
  src/lib/components/CopyEmail.svelte
  A button that copies my email. On success the label swaps to "Copied" and
  a tick draws itself in (beUI Copy Button + transitions.dev Success check),
  then it goes back after 2 seconds.

  WHY copy and not only a mailto link: many people read on a work laptop
  with no mail app set up, where mailto opens nothing or the wrong app.
  Copying always works. A plain mailto link sits beside it for everyone
  who does have a mail app.

  WHERE IT CAN BREAK:
  - navigator.clipboard needs a secure page (https or localhost). On plain
    http it's missing, so we fall back to opening the mail app.
  - Some browsers refuse clipboard access; the catch does the same fallback.
  - Clicking again while "Copied" shows just restarts the 2 seconds.
-->
<script lang="ts">
  import { site } from '$lib/content/site';

  let { variant = 'solid' }: { variant?: 'solid' | 'quiet' | 'on-dark' } = $props();

  let copied = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      copied = true;
      clearTimeout(timer);
      timer = setTimeout(() => (copied = false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }
</script>

<button type="button" class="btn {variant}" onclick={copy}>
  {#if copied}
    <svg class="tick" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <span>Copied</span>
  {:else}
    <span>Copy my email</span>
  {/if}
</button>
<!-- Announces the result to screen readers, since the visual swap is silent. -->
<span class="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>

<style>
  /* Fixed minimum width so the button doesn't shrink when the label
     changes from "Copy my email" to "Copied" (Vercel: no layout shift). */
  button {
    min-width: 11.5rem;
  }

  .tick path {
    stroke-dasharray: 24;
    animation: draw var(--duration-reveal) var(--ease-out) both;
  }

  /* On the dark footer: light button, dark text. Contrast 13.45. */
  .on-dark {
    color: var(--accent-deep);
    background: var(--accent-tint);
  }
  @media (hover: hover) and (pointer: fine) {
    .on-dark:hover {
      background: var(--card);
    }
  }
</style>
