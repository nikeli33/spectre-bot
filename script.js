
document.addEventListener('DOMContentLoaded', () => {

  /* ── CUSTOM CURSOR LOGIC ── */
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  const interactives = document.querySelectorAll('.interactive, a, button, .feature-card, .scanner-card, .price-card');
  
  if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
      setTimeout(() => {
        cursorRing.style.left = e.clientX + 'px';
        cursorRing.style.top = e.clientY + 'px';
      }, 50);
    });

    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }

  /* ── SCROLL ANIMATIONS (INTERSECTION OBSERVER) ── */
  const observerOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    scrollObserver.observe(el);
  });

  /* ── NAV HIDE ON SCROLL DOWN ── */
  let lastScrollY = window.scrollY;
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100 && window.scrollY > lastScrollY) {
      navbar.classList.add('hidden');
    } else {
      navbar.classList.remove('hidden');
    }
    lastScrollY = window.scrollY;
  });

  /* ── DATA LINES (BACKGROUND EFFECTS) ── */
  const isMobile = window.innerWidth <= 768;
  const lineContainer = document.getElementById('dataLines');
  for (let i = 0; i < (isMobile ? 6 : 28); i++) {
    const line = document.createElement('div');
    line.className = 'data-line' + (Math.random() > 0.7 ? ' red' : '');
    line.style.left = (Math.random() * 100) + '%';
    line.style.animationDuration = (6 + Math.random() * 10) + 's';
    line.style.animationDelay = (-Math.random() * 20) + 's';
    line.style.opacity = (0.1 + Math.random() * 0.5);
    line.style.height = (150 + Math.random() * 400) + 'px';
    lineContainer.appendChild(line);
  }

  /* ── PARTICLES (BACKGROUND EFFECTS) ── */
  const particleContainer = document.getElementById('particles');
  for (let i = 0; i < (isMobile ? 12 : 80); i++) {
    const p = document.createElement('div');
    p.className = 'particle' + (Math.random() > 0.8 ? ' red' : '');
    p.style.left = (Math.random() * 100) + '%';
    p.style.top = (Math.random() * 100) + '%';
    const size = Math.random() * 3 + 1;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.animationDuration = (8 + Math.random() * 18) + 's, ' + (2 + Math.random() * 4) + 's';
    p.style.animationDelay = (-Math.random() * 20) + 's';
    particleContainer.appendChild(p);
  }

  /* ── MOUSE PARALLAX CONTROLS ── */
  document.addEventListener('mousemove', e => {
    if (window.innerWidth <= 768) return;
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    document.querySelector('.ambient-light').style.transform = `translate(${x * 30 - 15}px, ${y * 30 - 15}px)`;
    document.querySelector('.cyber-grid').style.transform = `
      perspective(1200px)
      rotateX(82deg)
      translateX(${x * 20 - 10}px)
      translateY(${y * 40}px)
    `;
    
    // Slight parallax for floating Japanese characters
    document.querySelectorAll('.jp-bg').forEach((jp, index) => {
      const factor = (index + 1) * 15;
      jp.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });

  /* ── RANDOM GLITCH FLASH ── */
  const signalGlitch = document.querySelector('.signal-glitch');
  setInterval(() => {
    if (Math.random() > 0.85) {
      signalGlitch.style.opacity = '0.15';
      signalGlitch.style.transform = 'translateX(3px)';
      setTimeout(() => {
        signalGlitch.style.opacity = '';
        signalGlitch.style.transform = '';
      }, 100);
    }
  }, 6000);

  /* ── TERMINAL TYPEWRITER EFFECT ── */
  const terminalObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('typed')) {
        entry.target.classList.add('typed');
        const lines = Array.from(document.querySelectorAll('.type-line'));
        
        lines.forEach((line, index) => {
          setTimeout(() => {
            line.classList.add('visible');
            // Random scroll to bottom effect simulating real terminal output
            const termWrap = document.getElementById('terminal-body');
            termWrap.scrollTop = termWrap.scrollHeight;
          }, index * (300 + Math.random() * 400)); // random typing delay
        });
      }
    });
  }, { threshold: 0.5 });
  
  terminalObserver.observe(document.getElementById('terminal-wrap'));

  /* ── CYBER CITY CANVAS (PRICING BACKGROUND) ── */
  const canvas = document.getElementById('city-canvas');
  if (canvas && !isMobile) {
    const ctx = canvas.getContext('2d');
    let width, height;
    const buildings = [];

    const resizeCanvas = () => {
      // Get dimensions from parent section
      width = canvas.parentElement.offsetWidth;
      height = canvas.parentElement.offsetHeight;
      canvas.width = width;
      // We only need the bottom portion for the city skyline
      canvas.height = height;
      generateCity();
    };

    const generateCity = () => {
      buildings.length = 0;
      let x = 0;
      while (x < width) {
        let bWidth = 20 + Math.random() * 80;
        let bHeight = 50 + Math.random() * (height / 1.5);
        let gap = Math.random() * 10;
        let layer = Math.floor(Math.random() * 3); // 0: back, 1: mid, 2: front

        buildings.push({
          x: x,
          width: bWidth,
          height: bHeight,
          layer: layer,
          windows: generateWindows(bWidth, bHeight),
          antennae: Math.random() > 0.7 ? Math.random() * 50 : 0
        });
        x += bWidth + gap;
      }
    };

    const generateWindows = (w, h) => {
      let winArr = [];
      let cols = Math.floor(w / 10);
      let rows = Math.floor(h / 15);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (Math.random() > 0.6) {
            winArr.push({ x: c * 10 + 2, y: r * 15 + 2, active: Math.random() > 0.2 });
          }
        }
      }
      return winArr;
    };

    let time = 0;
    const animateCity = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Draw background fog/glow
      let gradient = ctx.createLinearGradient(0, height - 300, 0, height);
      gradient.addColorStop(0, "rgba(5, 7, 9, 0)");
      gradient.addColorStop(1, "rgba(0, 212, 245, 0.05)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Sort buildings by layer (back to front)
      buildings.sort((a, b) => a.layer - b.layer);

      buildings.forEach(b => {
        // Base color based on layer depth
        let lightness = 5 + (b.layer * 4);
        ctx.fillStyle = `rgb(${lightness}, ${lightness + 2}, ${lightness + 4})`;
        
        let y = height - b.height;
        ctx.fillRect(b.x, y, b.width, b.height);

        // Antennae
        if (b.antennae > 0) {
          ctx.strokeStyle = `rgb(${lightness}, ${lightness + 2}, ${lightness + 4})`;
          ctx.beginPath();
          ctx.moveTo(b.x + b.width / 2, y);
          ctx.lineTo(b.x + b.width / 2, y - b.antennae);
          ctx.stroke();
          
          // Flash on top of antenna
          if (Math.sin(time + b.x) > 0.95) {
             ctx.fillStyle = "rgba(232, 37, 58, 0.8)";
             ctx.beginPath();
             ctx.arc(b.x + b.width / 2, y - b.antennae, 2, 0, Math.PI * 2);
             ctx.fill();
          }
        }

        // Draw windows
        let windowBaseCol = (b.layer === 2) ? "rgba(0, 212, 245" : "rgba(232, 37, 58";
        
        b.windows.forEach(win => {
          if (win.active) {
            // Random flicker
            let opacity = 0.3 + (Math.sin(time * 5 + win.x * 10) * 0.2);
            ctx.fillStyle = `${windowBaseCol}, ${opacity})`;
            ctx.fillRect(b.x + win.x, y + win.y, 6, 8);
          }
        });
      });

      requestAnimationFrame(animateCity);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animateCity();
  }
});

  /* ── COOKIE BANNER ── */
  const cookieBanner = document.getElementById('no-cookie-banner');
  const cookieBtn = document.getElementById('cookie-ok');
  if (cookieBanner && cookieBtn) {
    if (!localStorage.getItem('cookieAcknowledge')) {
      setTimeout(() => { cookieBanner.classList.add('show'); }, 1000);
    }
    cookieBtn.addEventListener('click', () => {
      localStorage.setItem('cookieAcknowledge', 'true');
      cookieBanner.classList.remove('show');
    });
  }
