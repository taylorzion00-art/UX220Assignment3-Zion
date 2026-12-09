// Zion Taylor portfolio: small enhancements. The page works without any of this.

// 1. Skills strip: copy the list once so the scroll loops without a gap
{
  const list = document.querySelector('.marquee-track ul:not(.marquee-copy)');
  const copy = document.querySelector('.marquee-copy');
  if (list && copy) copy.innerHTML = list.innerHTML;
}

// 2. Nav: mark the section currently on screen
{
  const links = [...document.querySelectorAll('nav[aria-label="Main"] a[href^="#"]')];
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const sections = [...byId.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  const mark = (id) => {
    for (const [key, a] of byId) {
      if (key === id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  };
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) mark(e.target.id);
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }
}

// 3. Copy email button, with a message saying what happened
for (const b of document.querySelectorAll('button[data-copy]')) {
  const label = b.textContent;
  b.addEventListener('click', async () => {
    const msg = b.parentElement.querySelector('.copied');
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      b.textContent = 'Copied';
      if (msg) msg.textContent = 'Email address copied.';
    } catch (e) {
      if (msg) msg.textContent = "Copying didn't work here. Select the address and copy it instead.";
    }
    setTimeout(() => { b.textContent = label; }, 2400);
  });
}

// 4. Videos loop only while on screen, start paused for reduced motion, and have a pause button
{
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const box of document.querySelectorAll('.vbox')) {
    const v = box.querySelector('video');
    const b = box.querySelector('.vbtn');
    let wanted = !reduce;
    v.controls = false;
    b.hidden = false;
    const sync = () => {
      b.textContent = v.paused ? 'Play' : 'Pause';
      b.setAttribute('aria-label', (v.paused ? 'Play' : 'Pause') + ' the island video');
    };
    v.addEventListener('play', sync);
    v.addEventListener('pause', sync);
    v.addEventListener('error', () => { b.hidden = true; v.controls = true; });
    b.addEventListener('click', () => {
      if (v.paused) { wanted = true; v.play().catch(() => {}); }
      else { wanted = false; v.pause(); }
    });
    sync();
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.isIntersecting && wanted) v.play().catch(() => {});
          else if (!e.isIntersecting) v.pause();
        }
      }, { threshold: 0.35 }).observe(v);
    }
  }
}
