<!--
  src/lib/components/demos/TeeDeal.svelte
  Pick a number of tees, see the cheapest total, how it's made up and what
  you save against buying singles.

  MOTION: the total uses NumberPop, so only the digits that change rise
  into place (transitions.dev Number pop-in). The minus and plus buttons
  press to 0.96 like every button.

  WHY a number input with minus and plus: typing 23 is faster than 22
  taps, and the buttons are easier with a thumb. Both change the same
  value, so they can't disagree.
-->
<script lang="ts">
  import DemoFrame from './DemoFrame.svelte';
  import NumberPop from '$lib/components/NumberPop.svelte';
  import Icon from '$lib/components/Icon.svelte';
  import { MAX_TEES, cheaperAt, naira, quote } from '$lib/demos/tee-deal';

  let quantity = $state(1);

  const result = $derived(quote(quantity));
  const better = $derived(cheaperAt(quantity));
  const saving = $derived(result.singlesTotal - result.total);

  function step(by: number) {
    quantity = Math.max(1, Math.min(MAX_TEES, quantity + by));
  }

  // If someone clears the box or types 999, pull it back into range when
  // they leave the field, instead of showing a nonsense total.
  function clamp() {
    const n = Math.floor(Number(quantity));
    quantity = Number.isFinite(n) ? Math.max(1, Math.min(MAX_TEES, n)) : 1;
  }
</script>

<DemoFrame
  heading="Try the tee deal"
  intro="1 tee for ₦16,000, 5 for ₦70,000, 10 for ₦130,000. Pick a quantity and see the cheapest way to pay."
>
  <div class="grid">
    <div class="controls">
      <label for="tees">How many tees?</label>
      <div class="stepper">
        <button type="button" class="btn quiet" onclick={() => step(-1)} disabled={quantity <= 1} aria-label="One fewer">−</button>
        <input id="tees" type="number" inputmode="numeric" min="1" max={MAX_TEES} bind:value={quantity} onblur={clamp} />
        <button type="button" class="btn quiet" onclick={() => step(1)} disabled={quantity >= MAX_TEES} aria-label="One more">+</button>
      </div>
    </div>

    <div class="result">
      <p class="total"><NumberPop value={naira(result.total)} /></p>
      <p class="parts">
        {#each result.parts as part, i (part.bundle.size)}
          {i > 0 ? ' + ' : ''}{part.count} × {part.bundle.size === 1 ? 'single' : `${part.bundle.size}-pack`}
        {/each}
      </p>
      <div aria-live="polite">
        {#if saving > 0}
          <p class="saving">You save <strong class="nums">{naira(saving)}</strong> against buying them one at a time.</p>
        {/if}
        {#if better}
          <p class="hint">
            <Icon name="check" size={22} />
            <span>Buy {better.quantity} instead and pay <strong class="nums">{naira(better.total)}</strong>, less than {result.quantity} costs.</span>
          </p>
        {/if}
      </div>
    </div>
  </div>
</DemoFrame>

<style>
  .grid {
    display: grid;
    gap: var(--space-6);
  }

  @media (min-width: 48rem) {
    .grid {
      grid-template-columns: auto minmax(0, 1fr);
      gap: var(--space-8);
      align-items: start;
    }
  }

  .controls {
    display: grid;
    gap: var(--space-3);
  }

  label {
    font-weight: var(--bold);
  }

  .stepper {
    display: flex;
    gap: var(--space-2);
  }

  .stepper .btn {
    min-width: 48px;
    padding-inline: var(--space-3);
    font-size: var(--text-heading);
    line-height: 1;
  }

  .stepper .btn:disabled {
    color: var(--quiet);
    cursor: not-allowed;
  }

  input {
    width: 5.5rem;
    min-height: 48px;
    padding: var(--space-2) var(--space-3);
    font: inherit;
    font-weight: var(--bold);
    font-variant-numeric: tabular-nums;
    text-align: center;
    color: var(--ink);
    background: var(--card);
    border: 1px solid var(--quiet);
    border-radius: var(--radius-1);
  }

  .result {
    background: var(--card);
    border-radius: var(--radius-2);
    padding: var(--space-5);
  }

  .total {
    font-family: var(--font-display);
    font-weight: var(--bold);
    font-size: var(--text-display);
    line-height: var(--leading-display);
  }

  .parts {
    margin-top: var(--space-2);
    color: var(--quiet);
  }

  .saving {
    margin-top: var(--space-4);
  }

  .hint {
    margin-top: var(--space-4);
    display: flex;
    gap: var(--space-2);
    align-items: center;
    color: var(--accent);
  }
</style>
