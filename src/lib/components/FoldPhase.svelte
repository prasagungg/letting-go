<script>
  import { onMount } from 'svelte';
  import { fade } from 'svelte/transition';
  import { message, currentPhase } from '../../store.js';

  let step = 0;

  onMount(() => {
    const t1 = setTimeout(() => { step = 1; }, 4000); // 4s: Hembuskan
    const t2 = setTimeout(() => { step = 2; }, 8000); // 8s: Tampilkan Kertas
    const t3 = setTimeout(() => { step = 3; }, 13000); // 13s: Mulai Melipat Kertas
    const t4 = setTimeout(() => { step = 4; }, 15500); // 15.5s: Mulai Mengambang
    const t5 = setTimeout(() => { currentPhase.set(2); }, 18000); // 18s: Lanjut ke sungai

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); };
  });
</script>

<div class="fold-phase">
  {#if step < 2}
    <div class="breathing-container" in:fade={{duration: 1000}} out:fade={{duration: 1000}}>
      <div class="puff-bunny" class:inhale={step === 0} class:exhale={step === 1}>
        <div class="p-ear left"></div>
        <div class="p-ear right"></div>
        <div class="p-body">
          <div class="p-eyes">
            <div class="p-eye"></div>
            <div class="p-eye"></div>
          </div>
          <div class="p-mouth"></div>
        </div>
        <div class="exhale-cloud" class:visible={step === 1}>❤️</div>
      </div>
    </div>
  {/if}

  {#if step === 0}
    <p in:fade={{duration: 1500}} out:fade={{duration: 1000}}>Tarik napas yang dalam...</p>
  {:else if step === 1}
    <p in:fade={{duration: 1500}} out:fade={{duration: 1000}}>Dan hembuskan perlahan...</p>
  {:else if step >= 2}
    <div class="paper-wrapper" in:fade={{duration: 1500}} class:folding={step >= 3} class:floating={step >= 4}>
      <div class="message-paper">
        <p class="handwriting">{$message}</p>
      </div>
      <svg viewBox="0 0 100 100" class="boat-icon" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50,15 50,60 75,60" fill="rgba(255,255,255,0.7)" />
        <polygon points="50,15 30,60 50,60" fill="rgba(255,255,255,0.9)" />
        <polygon points="10,60 90,60 50,80" fill="rgba(255,255,255,0.5)" />
        <polygon points="25,60 75,60 50,80" fill="#ffffff" />
      </svg>
    </div>
  {/if}
</div>

<style>
  .fold-phase {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100vh;
    width: 100vw;
  }

  .breathing-container {
    position: relative;
    width: 120px;
    height: 120px;
    margin-bottom: 2rem;
  }

  .puff-bunny {
    position: relative;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: flex-end;
  }

  .p-body {
    position: absolute;
    bottom: 0;
    width: 80px;
    height: 70px;
    background: #fdfdfd;
    border-radius: 50%;
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    transition: all 4s ease-in-out;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .p-ear {
    position: absolute;
    top: 15px;
    width: 20px;
    height: 50px;
    background: #fdfdfd;
    border-radius: 50% 50% 0 0;
    transition: all 4s ease-in-out;
  }
  .p-ear.left { left: 25px; transform: rotate(-15deg); }
  .p-ear.right { right: 25px; transform: rotate(15deg); }

  .p-ear::after {
    content: '';
    position: absolute;
    top: 8px; left: 5px;
    width: 10px; height: 30px;
    background: #ffb6c1;
    border-radius: 50% 50% 0 0;
  }

  .p-eyes {
    display: flex;
    justify-content: space-between;
    width: 40px;
    margin-top: -10px;
  }
  .p-eye {
    width: 12px; height: 6px;
    border-bottom: 2px solid #555;
    border-radius: 50%;
    transition: all 4s ease-in-out;
  }

  .p-mouth {
    margin-top: 5px;
    width: 8px; height: 4px;
    border-bottom: 2px solid #555;
    border-radius: 50%;
    transition: all 4s ease-in-out;
  }

  /* Inhale state */
  .inhale .p-body {
    width: 110px;
    height: 100px;
    transform: translateY(-10px);
  }
  .inhale .p-ear.left { transform: rotate(-25deg); left: 15px; top: -10px; }
  .inhale .p-ear.right { transform: rotate(25deg); right: 15px; top: -10px; }
  .inhale .p-eye {
    border-bottom: none;
    border-top: 2px solid #555;
  }

  /* Exhale state */
  .exhale .p-body {
    width: 75px;
    height: 65px;
  }
  .exhale .p-mouth {
    width: 12px; height: 12px;
    background: #ffb6c1;
    border: none;
  }

  .exhale-cloud {
    position: absolute;
    top: 40px;
    font-size: 1.5rem;
    opacity: 0;
    pointer-events: none;
  }
  .exhale-cloud.visible {
    animation: blowAway 4s ease-out forwards;
  }

  @keyframes blowAway {
    0% { transform: translateY(0) scale(0.5); opacity: 0; }
    20% { opacity: 1; }
    100% { transform: translateY(50px) scale(1.5); opacity: 0; }
  }

  p {
    font-family: var(--font-serif);
    font-size: 1.8rem;
    color: var(--text-primary);
    text-align: center;
    text-shadow: 0 2px 10px rgba(0,0,0,0.5);
  }

  .paper-wrapper {
    position: relative;
    width: 350px;
    height: 350px;
    display: flex;
    justify-content: center;
    align-items: center;
    perspective: 1000px;
  }

  .message-paper {
    position: absolute;
    width: 350px;
    height: 250px;
    background: #fdfdfd;
    padding: 2.5rem 2rem;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    clip-path: polygon(0% 0%, 50% 0%, 100% 0%, 100% 100%, 50% 100%, 0% 100%);
    transition: clip-path 2.5s ease-in-out, width 2.5s ease-in-out, height 2.5s ease-in-out, opacity 0.5s ease-in-out 2.2s, background 2.5s ease;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .folding .message-paper {
    width: 250px;
    height: 250px;
    /* Morphing polygon into the silhouette of the boat */
    clip-path: polygon(50% 15%, 50% 15%, 50% 15%, 90% 60%, 50% 80%, 10% 60%);
    background: #e0e0e0;
    opacity: 0;
  }

  .handwriting {
    font-family: 'Playfair Display', serif;
    font-size: 1.4rem;
    color: #333;
    text-align: center;
    line-height: 1.6;
    font-style: italic;
    white-space: pre-wrap;
    transition: opacity 1.5s ease;
    text-shadow: none;
  }

  .folding .handwriting {
    opacity: 0;
  }

  .boat-icon {
    position: absolute;
    width: 250px;
    height: 250px;
    opacity: 0;
    transition: opacity 1.5s ease-in-out 1.8s;
  }

  .folding .boat-icon {
    opacity: 0.9;
  }

  .floating {
    animation: float 3s ease-in-out infinite;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-15px); }
  }
</style>
