/* ============================================
   TEHREEM.AI — Portfolio
   Shared behavior across pages
   ============================================ */

(function(){

  /* ---------- Mobile nav ---------- */
  const burger = document.querySelector('.nav-burger');
  const mobileMenu = document.querySelector('.nav-mobile');
  if(burger && mobileMenu){
    burger.addEventListener('click', () => {
      mobileMenu.classList.toggle('is-open');
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileMenu.classList.remove('is-open'));
    });
  }

  /* ---------- Active nav link ---------- */
  const page = (document.body.getAttribute('data-page') || 'home');
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    if(a.getAttribute('data-nav') === page) a.classList.add('is-active');
  });

  /* ---------- Nav theme (light/dark) follows section under it ---------- */
  const nav = document.querySelector('.nav');
  const sections = Array.from(document.querySelectorAll('[data-theme]'));
  function updateNavTheme(){
    if(!nav || !sections.length) return;
    const navH = nav.offsetHeight;
    let current = sections[0];
    for(const sec of sections){
      const rect = sec.getBoundingClientRect();
      if(rect.top <= navH + 1) current = sec;
      else break;
    }
    const theme = current.getAttribute('data-theme');
    nav.classList.toggle('is-light', theme === 'light');
  }
  document.addEventListener('scroll', () => requestAnimationFrame(updateNavTheme), {passive:true});
  window.addEventListener('resize', updateNavTheme);
  updateNavTheme();

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && reveals.length){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, {threshold:0.1, rootMargin:'0px 0px -40px 0px'});
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Hero terminal typing sequence (home page only) ---------- */
  const termBody = document.querySelector('#hero-terminal');
  if(termBody){
    const lines = [
      {html:'<span class="dim">$</span> whoami', pause:500},
      {html:'syeda-tehreem · AI Engineer &amp; Full-Stack Developer', pause:500},
      {html:'<span class="dim">$</span> cat current_role.txt', pause:600},
      {html:'<span class="ok">●</span> ML Engineering Intern @ FlyRank AI <span class="dim">· Chicago, Remote</span>', pause:500},
      {html:'<span class="dim">$</span> ls projects/', pause:600},
      {html:'hifazat/&nbsp;&nbsp;ddos-detection/&nbsp;&nbsp;autolux/&nbsp;&nbsp;langgraph-agent/', pause:500},
      {html:'<span class="dim">$</span> cat status.json | grep open', pause:600},
      {html:'<span class="ok">"open_to"</span>: ["internships", "freelance", "research"]', pause:0},
    ];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function typeLine(el, html, speed, done){
      if(reduceMotion){ el.innerHTML = html; el.classList.add('shown'); done(); return; }
      const hasTag = /<[^>]+>/.test(html);
      el.classList.add('shown');
      if(hasTag){ el.innerHTML = html; done(); return; }
      const tmp = document.createElement('div');
      tmp.innerHTML = html;
      const text = tmp.textContent;
      let i = 0;
      const interval = setInterval(() => {
        el.textContent = text.slice(0, i+1);
        i++;
        if(i >= text.length){ clearInterval(interval); done(); }
      }, speed);
    }

    function run(idx){
      if(idx >= lines.length) return;
      const lineEl = document.createElement('div');
      lineEl.className = 'terminal-line';
      // Add cursor on last line
      if(idx === lines.length - 1){
        const cursor = document.createElement('span');
        cursor.className = 'tcursor';
        lineEl.appendChild(cursor);
      }
      termBody.appendChild(lineEl);

      typeLine(lineEl, lines[idx].html, 22, () => {
        if(idx === lines.length - 1 && !lineEl.querySelector('.tcursor')){
          const cursor = document.createElement('span');
          cursor.className = 'tcursor';
          lineEl.appendChild(cursor);
        }
        setTimeout(() => run(idx+1), lines[idx].pause);
      });
    }
    // Slight delay before starting
    setTimeout(() => run(0), 300);
  }

  /* ---------- Project filter (work page) ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projCards = document.querySelectorAll('.proj-card[data-category]');
  if(filterBtns.length && projCards.length){
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const filter = btn.getAttribute('data-filter');
        projCards.forEach(card => {
          const cats = card.getAttribute('data-category') || '';
          if(filter === 'all' || cats.includes(filter)){
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* ---------- Contact form ---------- */
  const form = document.querySelector('.contact-form');
  if(form){
    const btn = form.querySelector('.btn');
    const note = form.querySelector('.form-note');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if(btn){
        btn.textContent = 'Sending…';
        btn.style.opacity = '0.7';
        setTimeout(() => {
          btn.textContent = 'Message Sent ✓';
          btn.style.opacity = '1';
        }, 800);
      }
      if(note){
        setTimeout(() => {
          note.textContent = '✓ message queued — usually replies within 24 hours.';
          note.style.color = 'var(--signal)';
        }, 800);
      }
    });
  }

})();
