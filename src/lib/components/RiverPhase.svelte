<script>
  import { onMount } from 'svelte';
  import { currentPhase } from '../../store.js';

  let canvas;
  let ctx;
  let animationFrame;
  let ripples = [];
  let fireflies = [];
  let lilyPads = [];
  let leaves = [];
  let waterCurrents = [];

  onMount(() => {
    ctx = canvas.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize fireflies
    for (let i = 0; i < 60; i++) {
      fireflies.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 2 + 1,
        speedX: Math.random() * 1.5 + 0.5,
        speedY: (Math.random() - 0.5) * 1,
        opacity: Math.random(),
        pulse: Math.random() * 0.05
      });
    }

    // Initialize lily pads
    for (let i = 0; i < 15; i++) {
      lilyPads.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 20 + 15,
        speedX: Math.random() * 0.5 + 0.2,
        rotation: Math.random() * Math.PI * 2
      });
    }

    // Initialize leaves
    for (let i = 0; i < 20; i++) {
      leaves.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 8 + 4,
        speedX: Math.random() * 1 + 0.5,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.05
      });
    }
    
    // Initialize water currents
    for (let i = 0; i < 30; i++) {
      waterCurrents.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        length: Math.random() * 100 + 50,
        speedX: Math.random() * 1 + 0.5,
        opacity: Math.random() * 0.3
      });
    }

    loop();

    const timer = setTimeout(() => {
      currentPhase.set(3);
    }, 20000); // 20 seconds of river phase

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrame);
      clearTimeout(timer);
    };
  });

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function handleTouch(e) {
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    const y = e.touches ? e.touches[0].clientY : e.clientY;
    ripples.push({ x, y, radius: 0, opacity: 1 });
  }
  
  function drawMoonReflection() {
    // Draw glowing moon reflection on the water
    const gradient = ctx.createRadialGradient(
      canvas.width * 0.8, canvas.height * 0.2, 0,
      canvas.width * 0.8, canvas.height * 0.2, 150
    );
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
    gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.1)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw reflection ripples
    const time = Date.now() / 1000;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    for(let i=0; i<6; i++) {
        ctx.beginPath();
        ctx.ellipse(canvas.width * 0.8 + Math.sin(time + i)*10, canvas.height * 0.2 + i*20, 50 + i*10, 4, 0, 0, Math.PI * 2);
        ctx.fill();
    }
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawMoonReflection();

    // Draw water currents
    ctx.lineWidth = 1;
    waterCurrents.forEach(current => {
      ctx.strokeStyle = `rgba(255, 255, 255, ${current.opacity})`;
      ctx.beginPath();
      ctx.moveTo(current.x, current.y);
      ctx.lineTo(current.x + current.length, current.y);
      ctx.stroke();
      
      current.x -= current.speedX;
      if (current.x + current.length < 0) {
        current.x = canvas.width;
        current.y = Math.random() * canvas.height;
      }
    });

    // Draw Lily Pads
    lilyPads.forEach(pad => {
      ctx.save();
      ctx.translate(pad.x, pad.y);
      ctx.rotate(pad.rotation);
      
      // Draw pad
      ctx.fillStyle = 'rgba(40, 80, 50, 0.8)';
      ctx.beginPath();
      ctx.arc(0, 0, pad.size, 0.2, Math.PI * 2 - 0.2); // Leave a slice open
      ctx.lineTo(0, 0);
      ctx.fill();
      
      ctx.restore();
      
      pad.x -= pad.speedX;
      if (pad.x + pad.size < 0) {
        pad.x = canvas.width + pad.size;
        pad.y = Math.random() * canvas.height;
      }
    });

    // Draw Leaves
    leaves.forEach(leaf => {
      ctx.save();
      ctx.translate(leaf.x, leaf.y);
      ctx.rotate(leaf.rotation);
      
      ctx.fillStyle = 'rgba(200, 100, 30, 0.7)';
      ctx.beginPath();
      ctx.ellipse(0, 0, leaf.size, leaf.size/2, 0, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();
      
      leaf.x -= leaf.speedX;
      leaf.rotation += leaf.rotSpeed;
      if (leaf.x + leaf.size < 0) {
        leaf.x = canvas.width + leaf.size;
        leaf.y = Math.random() * canvas.height;
      }
    });

    // Draw Fireflies
    fireflies.forEach(firefly => {
      firefly.opacity += firefly.pulse;
      if (firefly.opacity > 1 || firefly.opacity < 0.2) firefly.pulse *= -1;

      ctx.globalAlpha = firefly.opacity;
      ctx.fillStyle = 'rgba(200, 255, 100, 0.9)'; // Yellow-green
      ctx.beginPath();
      ctx.arc(firefly.x, firefly.y, firefly.size, 0, Math.PI * 2);
      ctx.fill();
      
      // Glow effect
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'rgba(200, 255, 100, 0.8)';
      ctx.fill();
      ctx.shadowBlur = 0;
      
      firefly.x -= firefly.speedX;
      firefly.y += firefly.speedY;
      
      // Slight vertical wave
      firefly.y += Math.sin(Date.now() / 1000 + firefly.x) * 0.5;

      if (firefly.x < 0) {
        firefly.x = canvas.width;
        firefly.y = Math.random() * canvas.height;
      }
      if (firefly.y < 0) firefly.y = canvas.height;
      if (firefly.y > canvas.height) firefly.y = 0;
    });

    // Draw ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      let r = ripples[i];
      ctx.globalAlpha = r.opacity;
      ctx.strokeStyle = `rgba(255, 255, 255, ${r.opacity})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, r.radius * 2, r.radius, 0, 0, Math.PI * 2);
      ctx.stroke();

      r.radius += 1;
      r.opacity -= 0.01;

      if (r.opacity <= 0) {
        ripples.splice(i, 1);
      }
    }
    
    // Boat sway (Y axis and slight rotation)
    const time = Date.now() / 1000;
    const boatContainer = document.querySelector('.boat-container');
    if (boatContainer) {
      boatContainer.style.transform = `translateY(-50%) translateY(${Math.sin(time * 1.5) * 10}px) rotate(${Math.cos(time) * 4}deg)`;
    }
    
    ctx.globalAlpha = 1;
    animationFrame = requestAnimationFrame(loop);
  }
</script>

<div class="river-phase" on:touchstart={handleTouch} on:mousedown={handleTouch} role="presentation">
  <canvas bind:this={canvas}></canvas>
  <div class="boat-container">
    <svg viewBox="0 0 100 100" class="boat" xmlns="http://www.w3.org/2000/svg">
      <polygon points="50,15 50,60 75,60" fill="rgba(255,255,255,0.7)" />
      <polygon points="50,15 30,60 50,60" fill="rgba(255,255,255,0.9)" />
      <polygon points="10,60 90,60 50,80" fill="rgba(255,255,255,0.5)" />
      <polygon points="25,60 75,60 50,80" fill="#ffffff" />
    </svg>
  </div>
</div>

<style>
  .river-phase {
    position: relative;
    width: 100vw;
    height: 100vh;
  }

  canvas {
    display: block;
    width: 100%;
    height: 100%;
  }

  .boat-container {
    position: absolute;
    left: 20%;
    top: 50%;
    transform: translateY(-50%);
    width: 120px;
    height: 120px;
    transition: transform 0.1s linear;
  }

  .boat {
    width: 100%;
    height: 100%;
    filter: drop-shadow(-4px 4px 6px rgba(0,0,0,0.6));
    opacity: 0.9;
  }
</style>
