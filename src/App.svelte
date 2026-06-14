<script>
  import { fade } from 'svelte/transition';
  import { currentPhase } from './store.js';
  
  import InputPhase from './lib/components/InputPhase.svelte';
  import FoldPhase from './lib/components/FoldPhase.svelte';
  import RiverPhase from './lib/components/RiverPhase.svelte';
  import EndingPhase from './lib/components/EndingPhase.svelte';

  $: {
    if (typeof document !== 'undefined') {
      document.body.className = `phase-${$currentPhase}`;
    }
  }
</script>

<main>
  <!-- Global audio element -->
  <audio id="bg-music" src="/assets/bgm.mp3" loop></audio>

  {#if $currentPhase === 0}
    <div in:fade={{ duration: 1500 }} out:fade={{ duration: 1500 }} class="phase-container">
      <InputPhase />
    </div>
  {:else if $currentPhase === 1}
    <div in:fade={{ duration: 1500 }} out:fade={{ duration: 1500 }} class="phase-container">
      <FoldPhase />
    </div>
  {:else if $currentPhase === 2}
    <div in:fade={{ duration: 1500 }} out:fade={{ duration: 1500 }} class="phase-container">
      <RiverPhase />
    </div>
  {:else if $currentPhase === 3}
    <div in:fade={{ duration: 1500 }} out:fade={{ duration: 1500 }} class="phase-container">
      <EndingPhase />
    </div>
  {/if}
</main>

<style>
  main {
    position: relative;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
  }

  .phase-container {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
</style>
