<script>
  import { message } from '../../store.js';
  import { onMount } from 'svelte';
  
  let showQuote = false;

  onMount(() => {
    // Clear the message gently from memory
    const timer = setTimeout(() => {
      message.set('');
    }, 10000); // Give more time for the boat animation
    
    // Show quote after boat finishes flying
    const quoteTimer = setTimeout(() => {
      showQuote = true;
    }, 6000); // Boat animation takes about 5 seconds

    return () => { clearTimeout(timer); clearTimeout(quoteTimer); };
  });
</script>

<div class="ending-phase">
  <div class="star-boat">
    <svg viewBox="0 0 100 100" class="boat-glow" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,15 50,60 75,60" fill="rgba(255,255,255,0.7)" />
      <polygon points="50,15 30,60 50,60" fill="rgba(255,255,255,0.9)" />
      <polygon points="10,60 90,60 50,80" fill="rgba(255,255,255,0.5)" />
      <polygon points="25,60 75,60 50,80" fill="#ffffff" />
    </svg>
  </div>

  {#if showQuote}
    <div class="content">
      <p class="quote">"Pesannya sudah tersampaikan.<br>Ia mungkin telah pergi dari pandangan, tapi kini ia menjadi cahaya yang menjagamu dari kejauhan."</p>
    </div>
  {/if}
</div>

<style>
  .ending-phase {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    width: 100vw;
    background: rgba(0, 0, 0, 0.4);
    position: relative;
    overflow: hidden;
  }

  /* Star Boat Animation */
  .star-boat {
    position: absolute;
    bottom: -100px;
    left: 50%;
    transform: translateX(-50%);
    width: 150px;
    height: 150px;
    animation: flyToStars 6s cubic-bezier(0.25, 1, 0.5, 1) forwards;
  }

  .boat-glow {
    width: 100%;
    height: 100%;
    filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.8));
    animation: turnToStar 6s cubic-bezier(0.25, 1, 0.5, 1) forwards;
  }

  @keyframes flyToStars {
    0% { transform: translate(-50%, 0); }
    50% { transform: translate(-50%, -40vh); }
    100% { transform: translate(-50%, -70vh); }
  }

  @keyframes turnToStar {
    0% {
      opacity: 1;
      transform: scale(1);
      filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.8));
    }
    60% {
      opacity: 0.8;
      transform: scale(0.2);
      filter: drop-shadow(0 0 50px #ffeb3b) brightness(2);
    }
    100% {
      opacity: 0;
      transform: scale(0);
      filter: drop-shadow(0 0 100px #ffeb3b) brightness(3);
    }
  }

  .content {
    text-align: center;
    animation: rise 3s ease-out forwards;
    padding: 3rem;
    border-radius: 20px;
    background: var(--glass-bg);
    backdrop-filter: blur(10px);
    border: 1px solid var(--glass-border);
    max-width: 700px;
    z-index: 10;
  }

  p.quote {
    font-family: var(--font-serif);
    font-size: 1.5rem;
    line-height: 1.8;
    color: var(--text-primary);
    opacity: 0.9;
    text-shadow: 0 2px 4px rgba(0,0,0,0.5);
    font-style: italic;
  }

  @keyframes rise {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
</style>
