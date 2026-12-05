const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const tags = a => `<ul class="tags">${a.map(t => `<li>${t}</li>`).join('')}</ul>`;
const link = p => `case.html?p=${p.slug}`;
const clip = (src, poster = '') => `<video class="lazy" data-src="${src}" ${poster ? `poster="${poster}"` : ''} muted loop playsinline preload="none"></video>`;
const shot = (s, alt) => s.endsWith('.mp4') ? clip(s) : `<img src="${s}" alt="${alt}" loading="lazy">`;
const win = (p, media) => `<div class="stage"><i class="orb o1"></i><i class="orb o2"></i><div class="vframe">${media}</div></div>`;
const media = p => p.video ? clip(p.video, p.img) : `<img src="${p.img}" alt="${p.title}" loading="lazy">`;
const shotsHtml = p => p.shots.length ? `<div class="shots n${p.shots.length}">${p.shots.map((s, j) => shot(s, `${p.title} screenshot ${j + 1}`)).join('')}</div>` : '';

/* Work page: showcase + carousel */
const show = $('#showcase');
if (show) show.innerHTML = PROJECTS.map((p, i) => `
<article class="project split${i % 2 ? ' rev' : ''}" id="${p.slug}">
<div class="info ed"><p class="mono pmeta"><span>${String(i + 1).padStart(2, '0')}</span>${p.timeline}</p><h2>${p.title}</h2><p class="lead">${p.line}</p>
<dl><dt class="mono">The goal</dt><dd>${p.goal}</dd>
<dt class="mono">What it does</dt><dd><ol class="rows">${p.features.map(f => `<li>${f}</li>`).join('')}</ol></dd>
<dt class="mono">Built with</dt><dd class="tools">${p.tags.join(' / ')}</dd></dl>
<a class="textlink" href="${link(p)}">View case study <span>→</span></a></div>
${win(p, media(p))}
${p.shots.length ? `<div class="extra">${p.shots.map(x => win({ title: `${p.title} · ${x.split('/').pop().split('.')[0]}` }, shot(x, p.title))).join('')}</div>` : ''}</article>`).join('');

const ring = $('#ring');
if (ring) {
  ring.innerHTML = PROJECTS.map(p => `<article class="slide glass"><div class="art">${ART[p.slug] ? ART[p.slug]() : ''}<div class="cap"><b>${p.card[0]}</b><span>${p.card[1]}</span></div></div><h3>${p.title}</h3><p>${p.line}</p><a class="mono" href="#${p.slug}">See project ↓</a></article>`).join('');
  const slides = $$('.slide', ring), n = slides.length; let at = 0, x0 = null, dragged = false;
  const go = i => {
    at = (i + n) % n;
    slides.forEach((s, k) => {
      let d = k - at; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
      const a = Math.abs(d);
      s.style.transform = `translateX(${d * 62}%) translateZ(${-a * 180}px) rotateY(${-Math.sign(d) * 28}deg)`;
      s.style.opacity = a > 2 ? 0 : 1 - a * .3; s.style.zIndex = 10 - a;
      s.style.pointerEvents = a > 2 ? 'none' : 'auto'; s.inert = a > 2;
      s.classList.toggle('active', !d);
    });
    $('#count').textContent = `${at + 1}/${n}`;
  };
  $('#prev').onclick = () => go(at - 1); $('#after').onclick = () => go(at + 1);
  $('.carousel').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(at - 1); if (e.key === 'ArrowRight') go(at + 1); });
  ring.addEventListener('pointerdown', e => { x0 = e.clientX; dragged = false; });
  addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) { dragged = true; go(at + (dx < 0 ? 1 : -1)); } });
  ring.addEventListener('click', e => {
    const k = slides.indexOf(e.target.closest('.slide'));
    if (dragged || (k > -1 && k !== at)) { e.preventDefault(); if (!dragged) go(k); }
  });
  go(0);
}

/* Case study template */
const box = $('#case');
if (box) {
  const i = Math.max(0, PROJECTS.findIndex(p => p.slug === new URLSearchParams(location.search).get('p')));
  const p = PROJECTS[i], next = PROJECTS[(i + 1) % PROJECTS.length];
  document.title = `${p.title} · Nurina Damia`;
  const cm = p.video ? `<video src="${p.video}" poster="${p.img}" controls muted playsinline preload="metadata"></video>` : `<img src="${p.img}" alt="${p.title}">`;
  const block = (t, h) => `<section class="story reveal"><p class="mono">${t}</p><div>${h}</div></section>`;
  box.innerHTML = `<section class="intro"><a class="back mono" href="work.html">← All projects</a><p class="mono">Case study</p><h1>${p.title}</h1><p class="lead">${p.line}</p></section>
  <div class="project">${win(p, cm)}</div>
  <div class="meta glass card reveal"><div><p class="mono">Role</p>${p.role}</div><div><p class="mono">Timeline</p>${p.timeline}</div><div><p class="mono">Stack</p>${tags(p.tags)}</div></div>
  ${block('Problem', `<p>${p.problem}</p>`)}${block('What I built', `<ul class="feat">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>`)}${block('Solution', `<p>${p.solution}</p>${p.download ? `<p class="actions" style="margin-top:1.2rem"><a class="btn" href="${p.download}" download>Download dataset (.xlsx)</a></p>` : ''}`)}
  ${block('Impact', `<div class="grid">${p.impact.map(x => `<div class="glass card"><h3>${x}</h3></div>`).join('')}</div>`)}
  ${p.shots.length ? `<div class="project">${shotsHtml(p)}</div>` : ''}
  <section class="next"><a class="btn" href="work.html">← Back</a><a class="big" href="${link(next)}">Next project →</a><p class="mono">${next.title}</p></section>`;
}

/* Contact form: static hosting, so it opens the visitor's email app */
const form = $('#form');
if (form) form.onsubmit = e => {
  e.preventDefault(); const d = new FormData(form);
  location.href = `mailto:nurinadamia37@gmail.com?subject=${encodeURIComponent('Portfolio: ' + d.get('name'))}&body=${encodeURIComponent(d.get('message') + '\n\nReply to: ' + d.get('email'))}`;
};

/* Cursor + 3D tilt */
if (fine && !calm) {
  const c = $('.cursor');
  addEventListener('pointermove', e => {
    c.style.opacity = 1; c.style.translate = `${e.clientX}px ${e.clientY}px`;
    c.classList.toggle('grow', !!e.target.closest('a,button,.tilt,.slide'));
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    $$('.tilt').forEach(el => el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`);
  });
}

/* HD videos load and play only while on screen */
const vids = $$('video.lazy');
if (vids.length) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!calm) v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: '200px 0px' });
  vids.forEach(v => { if (calm) v.controls = true; io.observe(v); });
}

/* Scroll motion. Page stays fully readable if the CDN fails or motion is reduced. */
if (!calm && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis) {
    const lenis = new Lenis({ anchors: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }
  const mm = gsap.matchMedia();
  mm.add('(min-width: 821px) and (min-height: 560px)', () => {
    const w = $('.jwrap'); if (!w) return;
    const steps = $$('.step', w), slides = $$('.jslide', w); let cur = -1;
    w.classList.add('live');
    const set = i => { if (i === cur) return; cur = i;
      steps.forEach((s, k) => s.classList.toggle('on', k === i)); slides.forEach((s, k) => s.classList.toggle('on', k === i)); };
    set(0);
    ScrollTrigger.create({ trigger: w, pin: true, start: 'top 12%', end: () => '+=' + innerHeight * steps.length * .7,
      onUpdate: st => set(Math.min(steps.length - 1, Math.floor(st.progress * steps.length))) });
    return () => w.classList.remove('live');
  });
  $$('.project').forEach(p => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: p, start: 'top 78%' } });
    const h = $('.info', p), f = $('.stage', p), s = $('.shots', p);
    if (h) tl.from(h.children, { y: 40, opacity: 0, stagger: .07, duration: .7, ease: 'power3.out' });
    if (f) tl.from(f, { y: 60, scale: .9, opacity: 0, filter: 'blur(12px)', duration: 1, ease: 'power3.out' }, h ? '-=.35' : 0);
    if (s) gsap.from(s.children, { y: 30, opacity: 0, stagger: .15, duration: .9, scrollTrigger: { trigger: s, start: 'top 88%' } });
  });
  const hero = $('.hero h1');
  if (hero) gsap.from('.hero-copy > *, #heroScene', { y: 40, opacity: 0, stagger: .1, duration: 1, ease: 'power3.out' });
  $$('.reveal').forEach(el => gsap.from(el, { y: 40, opacity: 0, duration: .9, scrollTrigger: { trigger: el, start: 'top 90%' } }));
  addEventListener('load', () => ScrollTrigger.refresh());
}
