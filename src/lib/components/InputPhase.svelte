<script>
  import { message, currentPhase } from '../../store.js';
  let releasing = false;

  function handleLetGo() {
    if ($message.trim().length > 0 && !releasing) {
      releasing = true;
      
      const audio = document.getElementById('bg-music');
      if (audio) {
        audio.volume = 0.5;
        audio.play().catch(e => console.log('No audio'));
      }

      setTimeout(() => {
        currentPhase.set(1);
      }, 2500); // Wait for dissolve animation
    }
  }
</script>

<div class="input-phase {releasing ? 'releasing' : ''}">
  <div class="bunny-container" class:awake={$message.length > 0}>
    <div class="bunny-head">
      <div class="b-ear left"></div>
      <div class="b-ear right"></div>
      <div class="b-face">
        <div class="b-eyes">
          <div class="b-eye"></div>
          <div class="b-eye"></div>
        </div>
        <div class="b-nose"></div>
        <div class="b-blush left"></div>
        <div class="b-blush right"></div>
      </div>
    </div>
    <div class="b-zzz" class:hidden={$message.length > 0}>Zzz</div>
  </div>

  <div class="hanging-cat" class:awake={$message.length > 0}>
    <div class="h-cat-head">
      <div class="h-ear left"></div>
      <div class="h-ear right"></div>
      <div class="h-face">
        <div class="h-eyes">
          <div class="h-eye"></div>
          <div class="h-eye"></div>
        </div>
      </div>
    </div>
  </div>

  <div class="mascot-container" class:awake={$message.length > 0}>
    <div class="cat-head">
      <div class="ear left"></div>
      <div class="ear right"></div>
      <div class="face">
        <div class="eyes-sleep">
          <div class="eye-s"></div>
          <div class="eye-s"></div>
        </div>
        <div class="eyes-awake">
          <div class="eye-a"></div>
          <div class="eye-a"></div>
        </div>
        <div class="nose"></div>
        <div class="blush left"></div>
        <div class="blush right"></div>
      </div>
    </div>
    <div class="zzz" class:hidden={$message.length > 0}>Zzz</div>
    <div class="heart" class:visible={$message.length > 0}>❤️</div>
  </div>
  <textarea 
    bind:value={$message} 
    placeholder="Tuliskan pesan yang belum sempat tersampaikan..."
    autofocus
    disabled={releasing}
  ></textarea>
  <button on:click={handleLetGo} class:visible={$message.trim().length > 0 && !releasing}>
    Lepaskan
  </button>
</div>

<style>
  .input-phase {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
    width: 100vw;
    padding: 2rem;
  }

  /* Mascot Styles */
  .mascot-container {
    position: fixed;
    bottom: 0;
    right: 10%;
    width: 100px;
    height: 60px;
    z-index: 10;
    transition: opacity 1s ease, transform 1s ease;
  }

  .cat-head {
    position: absolute;
    bottom: -5px;
    left: 50%;
    transform: translateX(-50%);
    width: 70px;
    height: 50px;
    background: #fdfdfd;
    border-radius: 40px 40px 15px 15px;
    box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .ear {
    position: absolute;
    top: -12px;
    width: 0;
    height: 0;
    border-left: 15px solid transparent;
    border-right: 15px solid transparent;
    border-bottom: 25px solid #fdfdfd;
    transition: transform 0.4s ease;
  }
  .ear.left { left: -5px; transform: rotate(-25deg); }
  .ear.right { right: -5px; transform: rotate(25deg); }

  .ear::after {
    content: '';
    position: absolute;
    top: 6px;
    left: -6px;
    border-left: 6px solid transparent;
    border-right: 6px solid transparent;
    border-bottom: 12px solid #ffe4e1;
  }

  .face {
    position: relative;
    width: 100%;
    height: 100%;
  }

  .eyes-sleep, .eyes-awake {
    position: absolute;
    top: 20px;
    width: 100%;
    display: flex;
    justify-content: space-evenly;
    padding: 0 12px;
    transition: opacity 0.3s ease;
  }
  .eyes-awake { opacity: 0; }

  .eye-s {
    width: 12px; height: 6px;
    border-bottom: 2px solid #555;
    border-radius: 50%;
  }

  .eye-a {
    width: 8px; height: 8px;
    background: #333;
    border-radius: 50%;
  }

  .nose {
    position: absolute;
    top: 28px; left: 50%;
    transform: translateX(-50%);
    width: 6px; height: 4px;
    background: #ffb6c1;
    border-radius: 50%;
  }

  .blush {
    position: absolute;
    top: 28px;
    width: 12px; height: 6px;
    background: rgba(255, 182, 193, 0.8);
    border-radius: 50%;
    transition: opacity 0.3s ease;
  }
  .blush.left { left: 8px; }
  .blush.right { right: 8px; }

  .zzz {
    position: absolute;
    top: -15px; right: -10px;
    font-size: 0.9rem;
    font-weight: bold;
    color: #fff;
    text-shadow: 0 1px 3px rgba(0,0,0,0.3);
    animation: floatZzz 2.5s infinite ease-in-out;
    opacity: 1;
    transition: opacity 0.3s ease;
  }
  .zzz.hidden { opacity: 0; }

  @keyframes floatZzz {
    0% { transform: translateY(0) scale(0.8) rotate(-10deg); opacity: 0; }
    40% { opacity: 1; }
    100% { transform: translateY(-25px) scale(1.2) rotate(10deg); opacity: 0; }
  }

  .heart {
    position: absolute;
    top: -30px; right: 0px;
    font-size: 1.5rem;
    opacity: 0;
    transform: scale(0);
    transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    pointer-events: none;
  }
  .heart.visible {
    opacity: 1;
    transform: scale(1) translateY(-10px);
    animation: heartbeat 1.5s infinite;
  }

  @keyframes heartbeat {
    0%, 100% { transform: scale(1) translateY(-10px); }
    50% { transform: scale(1.2) translateY(-10px); }
  }

  /* Awake State Transitions */
  .mascot-container.awake .cat-head {
    transform: translateX(-50%) translateY(-10px);
  }
  .mascot-container.awake .eyes-sleep { opacity: 0; }
  .mascot-container.awake .eyes-awake { opacity: 1; }
  .mascot-container.awake .ear.left { transform: rotate(-10deg); }
  .mascot-container.awake .ear.right { transform: rotate(10deg); }
  
  .releasing .mascot-container {
    opacity: 0;
    transform: translateY(50px);
  }

  /* Bunny Styles */
  .bunny-container {
    position: fixed;
    bottom: 0;
    left: 10%;
    width: 80px;
    height: 70px;
    z-index: 10;
    transition: opacity 1s ease, transform 1s ease;
  }

  .bunny-head {
    position: absolute;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 55px;
    background: #fdfdfd;
    border-radius: 30px 30px 10px 10px;
    box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .b-ear {
    position: absolute;
    top: -30px;
    width: 16px;
    height: 40px;
    background: #fdfdfd;
    border-radius: 50% 50% 0 0;
    transition: transform 0.4s ease;
  }
  .b-ear.left { left: 5px; transform: rotate(-10deg); }
  .b-ear.right { right: 5px; transform: rotate(10deg); }
  
  .b-ear::after {
    content: '';
    position: absolute;
    top: 5px; left: 4px;
    width: 8px; height: 25px;
    background: #ffb6c1;
    border-radius: 50% 50% 0 0;
  }

  .b-face { position: relative; width: 100%; height: 100%; }

  .b-eyes {
    position: absolute;
    top: 25px; width: 100%; display: flex; justify-content: space-evenly;
  }
  .b-eye {
    width: 10px; height: 5px; border-bottom: 2px solid #555; border-radius: 50%;
    transition: height 0.2s, border 0.2s, background 0.2s;
  }

  .bunny-container.awake .b-eye {
    width: 8px; height: 8px; background: #333; border: none; border-radius: 50%;
  }
  .bunny-container.awake .bunny-head { transform: translateX(-50%) translateY(-15px); }
  .bunny-container.awake .b-ear.left { transform: rotate(-20deg); }
  .bunny-container.awake .b-ear.right { transform: rotate(20deg); }

  .b-nose {
    position: absolute; top: 32px; left: 50%; transform: translateX(-50%);
    width: 6px; height: 4px; background: #ffb6c1; border-radius: 50%;
  }

  .b-blush {
    position: absolute; top: 32px; width: 10px; height: 5px;
    background: rgba(255, 182, 193, 0.8); border-radius: 50%;
  }
  .b-blush.left { left: 5px; } .b-blush.right { right: 5px; }

  .b-zzz {
    position: absolute; top: -15px; left: -20px;
    font-size: 0.8rem; font-weight: bold; color: #fff;
    text-shadow: 0 1px 3px rgba(0,0,0,0.3);
    animation: floatZzz 3s infinite ease-in-out reverse;
    transition: opacity 0.3s ease;
  }
  .b-zzz.hidden { opacity: 0; }

  .releasing .bunny-container { opacity: 0; transform: translateY(50px); }

  /* Hanging Cat */
  .hanging-cat {
    position: fixed;
    top: 0;
    left: 50%;
    width: 70px;
    height: 60px;
    z-index: 10;
    transition: opacity 1s ease, transform 1s ease;
    animation: swing 6s infinite ease-in-out alternate;
    transform-origin: top center;
  }

  .h-cat-head {
    position: absolute;
    top: -20px;
    width: 100%;
    height: 60px;
    background: #fdfdfd;
    border-radius: 10px 10px 40px 40px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .h-ear {
    position: absolute;
    bottom: -15px;
    width: 0; height: 0;
    border-left: 15px solid transparent; border-right: 15px solid transparent;
    border-top: 25px solid #fdfdfd;
  }
  .h-ear.left { left: -5px; transform: rotate(20deg); }
  .h-ear.right { right: -5px; transform: rotate(-20deg); }
  
  .h-ear::after {
    content: ''; position: absolute; bottom: 6px; left: -6px;
    border-left: 6px solid transparent; border-right: 6px solid transparent;
    border-top: 12px solid #ffe4e1;
  }
  
  .h-face { position: relative; width: 100%; height: 100%; }

  .h-eyes {
    position: absolute; top: 30px; width: 100%; display: flex; justify-content: space-evenly;
  }
  .h-eye {
    width: 12px; height: 6px; border-top: 2px solid #555; border-radius: 50%;
    transition: height 0.2s, border 0.2s, background 0.2s;
  }

  .hanging-cat.awake .h-eye {
    width: 8px; height: 8px; background: #333; border: none; border-radius: 50%;
  }
  .hanging-cat.awake .h-cat-head { transform: translateY(15px); }

  @keyframes swing {
    0% { transform: translateX(-50%) rotate(-5deg); }
    100% { transform: translateX(-50%) rotate(5deg); }
  }
  .releasing .hanging-cat { opacity: 0; transform: translateY(-50px); }

  textarea {
    width: 100%;
    max-width: 600px;
    height: 40vh;
    background: transparent;
    border: none;
    outline: none;
    color: var(--text-primary);
    font-size: 1.5rem;
    text-align: center;
    resize: none;
    line-height: 1.5;
    text-shadow: 0 2px 4px rgba(0,0,0,0.5);
    transition: all 2.5s cubic-bezier(0.25, 1, 0.5, 1);
  }

  textarea::placeholder {
    color: rgba(255, 255, 255, 0.7);
    text-shadow: none;
  }

  button {
    margin-top: 2rem;
    padding: 1rem 3rem;
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    border-radius: 50px;
    color: var(--text-primary);
    font-size: 1.2rem;
    font-weight: 600;
    cursor: pointer;
    backdrop-filter: blur(10px);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.5s ease, transform 0.3s ease, background 0.3s ease;
  }

  button.visible {
    opacity: 1;
    pointer-events: auto;
  }

  button:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-2px);
  }

  /* Release Animation Styles */
  .releasing textarea {
    color: transparent;
    text-shadow: 0 0 20px rgba(255, 255, 255, 1);
    transform: translateY(-30px) scale(1.05);
    opacity: 0;
    filter: blur(8px);
  }

  .releasing button {
    opacity: 0;
    transform: translateY(20px);
    pointer-events: none;
  }
</style>
