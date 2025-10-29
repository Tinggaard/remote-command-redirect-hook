<script lang="ts">
  import { foo } from "./cmd.remote";
</script>

<svelte:boundary>
  <button onclick={async () => await foo("bar")}>trigger!</button>

  {#snippet pending()}
    loading...
  {/snippet}

  {#snippet failed(error, reset)}
    <pre>{error}</pre>

    <button onclick={reset}>Try again</button>
  {/snippet}
</svelte:boundary>
