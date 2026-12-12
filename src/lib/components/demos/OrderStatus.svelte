<!--
  src/lib/components/demos/OrderStatus.svelte
  Walk one AnnyBest order through its life. The buttons under "The owner
  can" are exactly what the real admin would offer at that moment, worked
  out by the real allowedNextStatuses function.

  Two kinds of move, kept apart on purpose:
  - Owner moves: clicked in the admin, filtered by the rules.
  - System moves: only Paystack causes them (a payment arriving). In the
    real store no button exists for these. Here they're shown separately so
    you can feed the order a payment and see what changes.

  MOTION: the status line is keyed on the status, so each change replaces
  it and the new one rises in (Svelte's fly transition, skipped on first
  load and when less motion is asked for). Each new history line does the
  same. That's the "order going through" moment the materials say is
  worth animating.

  The days slider exists because one rule depends on time: a delivered
  order can be refunded for 7 days, then the option disappears.
-->
<script lang="ts">
  import { fly } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';
  import DemoFrame from './DemoFrame.svelte';
  import { LABELS, RETURN_WINDOW_SECONDS, allowedNextStatuses, type OrderStatus } from '$lib/demos/order-status';

  const DAY = 24 * 60 * 60;

  let status = $state<OrderStatus>('pending_payment');
  let paymentConfirmed = $state(false);
  let paymentMatches = $state(false);
  let daysSinceDelivery = $state(0);
  let history = $state<string[]>(['Order placed: Waiting for payment']);

  // The real function wants timestamps. We fake "now" and "deliveredAt"
  // from the slider: delivered N days before now.
  const NOW = 1_800_000_000;
  const allowed = $derived(
    allowedNextStatuses({
      status,
      paymentConfirmed,
      paymentMatches,
      deliveredAt: status === 'delivered' ? NOW - daysSinceDelivery * DAY : null,
      now: NOW
    })
  );

  // 0 when the visitor asked for less motion, so the line just swaps.
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const enter = { y: 10, duration: reduce ? 0 : 240, easing: cubicOut };

  function move(next: OrderStatus) {
    status = next;
    history = [...history, `Owner: ${LABELS[next]}`];
  }

  // The payment buttons only show while the order is waiting for payment,
  // so this never runs on a paid order. The real store gets the same effect
  // a different way: markPaid writes nothing unless the order is still in
  // the status it was read in.
  function payment(exact: boolean) {
    paymentConfirmed = true;
    paymentMatches = exact;
    status = exact ? 'paid' : 'needs_attention';
    history = [
      ...history,
      exact ? 'Paystack: paid the exact total, so Paid' : 'Paystack: paid the wrong amount, so Needs attention'
    ];
  }

  function reset() {
    status = 'pending_payment';
    paymentConfirmed = false;
    paymentMatches = false;
    daysSinceDelivery = 0;
    history = ['Order placed: Waiting for payment'];
  }

  const windowDays = RETURN_WINDOW_SECONDS / DAY;
</script>

<DemoFrame
  heading="Try the order rules"
  intro="One order, the real rules table. Feed it a payment, then see which moves the owner is allowed to make at each step."
>
  <div class="grid">
    <div class="panel">
      <p class="label">Status</p>
      <div class="now" aria-live="polite">
        {#key status}
          <p in:fly={enter}>{LABELS[status]}</p>
        {/key}
      </div>

      {#if status === 'pending_payment'}
        <div class="group">
          <p class="label">Paystack can</p>
          <div class="buttons">
            <button type="button" class="btn" onclick={() => payment(true)}>Send the exact amount</button>
            <button type="button" class="btn quiet" onclick={() => payment(false)}>Send the wrong amount</button>
          </div>
        </div>
      {/if}

      {#if status === 'delivered'}
        <div class="group">
          <label for="days">Days since delivery: <strong class="nums">{daysSinceDelivery}</strong></label>
          <input id="days" type="range" min="0" max="14" bind:value={daysSinceDelivery} />
          <p class="note">Refunds for faulty items are allowed for {windowDays} days after delivery.</p>
        </div>
      {/if}

      <div class="group">
        <p class="label">The owner can</p>
        {#if allowed.length}
          <div class="buttons">
            {#each allowed as next (next)}
              <button type="button" class="btn quiet" onclick={() => move(next)}>{LABELS[next]}</button>
            {/each}
          </div>
        {:else}
          <p class="note">Nothing. This order is finished, or only Paystack can move it now.</p>
        {/if}
      </div>
    </div>

    <div class="panel">
      <p class="label">What happened</p>
      <ol>
        {#each history as line, i (i)}
          <li in:fly={enter}>{line}</li>
        {/each}
      </ol>
      <button type="button" class="btn quiet reset" onclick={reset}>Start again</button>
    </div>
  </div>
</DemoFrame>

<style>
  .grid {
    display: grid;
    gap: var(--space-4);
  }

  @media (min-width: 52rem) {
    .grid {
      grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
      align-items: start;
    }
  }

  .panel {
    background: var(--card);
    border-radius: var(--radius-2);
    padding: var(--space-5);
  }

  .label {
    font-size: var(--text-small);
    color: var(--quiet);
  }

  .now {
    /* Clips the rising line so it comes up from below the box edge. */
    overflow: hidden;
    font-family: var(--font-display);
    font-weight: var(--bold);
    font-size: var(--text-heading);
    line-height: var(--leading-heading);
  }

  .group {
    margin-top: var(--space-6);
  }

  .buttons {
    margin-top: var(--space-3);
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }

  /* The quiet buttons sit on a white panel here, so they take the tint
     to stay visible as buttons. */
  .panel .btn.quiet {
    background: var(--accent-tint);
  }
  @media (hover: hover) and (pointer: fine) {
    .panel .btn.quiet:hover {
      background: var(--page);
    }
  }

  label {
    display: block;
  }

  input[type='range'] {
    width: 100%;
    max-width: 20rem;
    min-height: 44px;
    accent-color: var(--accent);
  }

  .note {
    margin-top: var(--space-2);
    color: var(--quiet);
    font-size: var(--text-small);
  }

  ol {
    margin-top: var(--space-3);
    padding-left: var(--space-5);
    display: grid;
    gap: var(--space-2);
  }

  li::marker {
    color: var(--accent);
    font-weight: var(--bold);
  }

  .reset {
    margin-top: var(--space-5);
  }
</style>
