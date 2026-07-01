/* ============================================
   GAME-STYLE BOOT LOADER
   Tehreem Ali — v2
   ============================================ */
(function () {

  const LOG_LINES = [
    'initializing Tehreem Ali runtime...',
    'loading AI modules & neural weights...',
    'mounting portfolio components...',
    'syncing project data & metrics...',
    'calibrating interactive systems...',
    'all systems online — launching...',
  ];

  const PROGRESS_STEPS = [8, 22, 42, 65, 85, 100];

  /* ---------- Build loader HTML ---------- */
  function buildLoader() {
    const loader = document.createElement('div');
    loader.id = 'page-loader';
    loader.setAttribute('aria-hidden', 'true');

    // Particles
    const particles = document.createElement('div');
    particles.className = 'loader-particles';
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('div');
      p.className = 'loader-particle';
      const x = Math.random() * 100;
      const dur = 4 + Math.random() * 8;
      const delay = Math.random() * 5;
      const size = 1 + Math.random() * 3;
      p.style.cssText = `left:${x}%;bottom:0;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;opacity:0;`;
      particles.appendChild(p);
    }
    loader.appendChild(particles);

    // Inner content
    const inner = document.createElement('div');
    inner.className = 'loader-inner';

    inner.innerHTML = `
      <div class="loader-logo">Tehreem Ali</div>
      <div class="loader-sub">AI Engineer · Full-Stack Developer</div>
      <div class="loader-log" id="loader-log">
        ${LOG_LINES.map((l, i) => `<div class="log-line" id="log-${i}"><span class="log-prefix">[sys]</span><span class="log-text">${l}</span></div>`).join('')}
      </div>
      <div class="loader-bar-wrap">
        <div class="loader-bar-track"><div class="loader-bar-fill" id="loader-bar"></div></div>
        <div class="loader-percent" id="loader-pct">0%</div>
      </div>
      <div class="loader-enter" id="loader-enter">▸ press any key or wait</div>
    `;

    loader.appendChild(inner);
    return loader;
  }

  /* ---------- Run sequence ---------- */
  function runLoader(loader) {
    const bar = loader.querySelector('#loader-bar');
    const pct = loader.querySelector('#loader-pct');
    const enterMsg = loader.querySelector('#loader-enter');
    let currentStep = 0;
    let done = false;

    function stepForward() {
      if (currentStep >= LOG_LINES.length) return;

      const lineEl = document.getElementById(`log-${currentStep}`);

      // Mark previous as done
      if (currentStep > 0) {
        const prev = document.getElementById(`log-${currentStep - 1}`);
        if (prev) {
          prev.classList.remove('active');
          prev.classList.add('done');
          prev.innerHTML = `<span class="log-prefix">[sys]</span><span class="log-text">${LOG_LINES[currentStep - 1]}</span><span class="log-ok" style="margin-left:auto;"> ✓</span>`;
        }
      }

      if (lineEl) lineEl.classList.add('active');

      // Progress bar
      const target = PROGRESS_STEPS[currentStep];
      bar.style.width = target + '%';
      pct.textContent = target + '%';

      currentStep++;

      if (currentStep < LOG_LINES.length) {
        setTimeout(stepForward, 320 + Math.random() * 220);
      } else {
        // Final step done
        setTimeout(() => {
          const last = document.getElementById(`log-${LOG_LINES.length - 1}`);
          if (last) {
            last.classList.remove('active');
            last.classList.add('done');
            last.innerHTML = `<span class="log-prefix">[sys]</span><span class="log-text">${LOG_LINES[LOG_LINES.length - 1]}</span><span class="log-ok" style="margin-left:auto;"> ✓</span>`;
          }
          enterMsg.classList.add('visible');
          done = true;

          // Auto-dismiss after 900ms more
          setTimeout(() => dismiss(loader), 900);
        }, 300);
      }
    }

    // Start after first paint
    setTimeout(stepForward, 500);

    // Skip on any key/click
    function onSkip() {
      if (!done) {
        done = true;
        // Fast-forward bar
        bar.style.transition = 'width .2s ease';
        bar.style.width = '100%';
        pct.textContent = '100%';
      }
      dismiss(loader);
    }
    document.addEventListener('keydown', onSkip, { once: true });
    document.addEventListener('click', onSkip, { once: true });
    document.addEventListener('touchstart', onSkip, { once: true });
  }

  function dismiss(loader) {
    loader.classList.add('loader-exit');
    document.body.classList.add('page-ready');
    setTimeout(() => {
      loader.remove();
    }, 700);
  }

  /* ---------- Init ---------- */
  // Respect reduced motion — skip loader
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('page-ready');
    return;
  }

  const loader = buildLoader();
  document.body.prepend(loader);
  runLoader(loader);

})();
