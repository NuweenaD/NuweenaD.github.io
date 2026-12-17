document.documentElement.classList.add('js');
try { localStorage.removeItem('nd-visitor'); sessionStorage.removeItem('nd-visitor'); } catch {} // clear details saved by the old welcome card
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const tags = a => `<ul class="tags">${a.map(t => `<li>${t}</li>`).join('')}</ul>`;
const link = p => `case.html?p=${p.slug}`;
const clip = (src, poster = '') => `<video class="lazy" data-src="${src}" ${poster ? `poster="${poster}"` : ''} muted loop playsinline preload="none"></video>`;
const media = p => p.video ? clip(p.video, p.img) : `<img src="${p.img}" alt="${p.title}">`;

/* Work page: project cards */
const ring = $('#ring');
if (ring) {
  ring.innerHTML = PROJECTS.map((p, i) => `<article class="slide ${i % 2 ? 'light' : 'dark'}"><div class="note">
<div class="art"><canvas data-art="${p.slug}" aria-hidden="true"></canvas><span class="badge">${p.timeline}</span></div>
<div class="txt"><h2>${p.title}<em>${p.card[0]}</em></h2><p>${p.line}</p><a class="glow" href="${link(p)}" draggable="false" aria-label="View project: ${p.title}">View project <span class="arr" aria-hidden="true">→</span></a></div></div></article>`).join('');
  const slides = $$('.slide', ring), n = slides.length; let at = 0, x0 = null, dragged = false;
  const go = i => {
    at = (i + n) % n;
    slides.forEach((s, k) => {
      let d = k - at; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
      const a = Math.abs(d);
      s.style.transform = `translateX(${d * 88}%) translateZ(${-a * 140}px) rotateY(${-Math.sign(d) * 16}deg)`;
      s.style.opacity = a > 2 ? 0 : 1; s.style.filter = a ? `brightness(${1 - a * .3})` : ''; s.dataset.d = a;
      s.style.zIndex = 10 - a; s.style.pointerEvents = a > 2 ? 'none' : 'auto'; s.inert = a > 2;
      s.classList.toggle('active', !d);
    });
    $('#count').textContent = `${at + 1} of ${n}`;
  };
  $('#prev').onclick = () => go(at - 1); $('#after').onclick = () => go(at + 1);
  $('.carousel').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(at - 1); if (e.key === 'ArrowRight') go(at + 1); });
  ring.addEventListener('pointerdown', e => { x0 = e.clientX; dragged = false; });
  addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) { dragged = true; go(at + (dx < 0 ? 1 : -1)); } });
  ring.addEventListener('click', e => {
    const k = slides.indexOf(e.target.closest('.slide'));
    if (dragged || (k > -1 && k !== at)) { e.preventDefault(); if (!dragged) go(k); }
  });
  go(Math.max(0, PROJECTS.findIndex(p => '#' + p.slug === location.hash))); // coming back from a project lands on its card
}

/* Project page */
const box = $('#case');
if (box) {
  const i = Math.max(0, PROJECTS.findIndex(p => p.slug === new URLSearchParams(location.search).get('p')));
  const p = PROJECTS[i], next = PROJECTS[(i + 1) % PROJECTS.length];
  document.title = `${p.title} · My Portfolio · Nurina Damia`;
  const tabs = [
    ['Goal', `<p class="dept"><span class="mono">Built for</span>${p.why.dept}</p><p class="say">${p.goal}</p><dl class="why"><div><dt>Why it was needed</dt><dd>${p.why.need}</dd></div><div><dt>How it helps</dt><dd>${p.why.help}</dd></div><div><dt>Impact on the team</dt><dd>${p.why.impact}</dd></div></dl>`],
    ['What it does', `<ul class="does">${p.features.map(f => `<li>${f}</li>`).join('')}</ul>${p.download ? `<a class="btn" href="${p.download}" download>Download dataset (.xlsx)</a>` : ''}`],
    ['Built with', tags(p.tags)],
    ['Date', `<p class="say">${p.timeline}</p><p class="sub">${p.role}</p>`]
  ];
  box.innerHTML = `<article class="rn">
  <div class="cover">${media(p)}${p.video ? '<div class="loader" role="status"><i class="blob"></i><span class="mono">Loading demo</span></div>' : ''}</div>
  <a class="backbtn" href="work.html#${p.slug}"><span aria-hidden="true">‹</span>All projects</a>
  <div class="who"><img class="me" src="assets/portrait.jpg" alt="Nurina Damia">${p.video ? '<button class="btn solid" id="watch">Watch demo <span aria-hidden="true">▶</span></button>' : ''}</div>
  <h1>${p.title}</h1><p class="sub">by Nurina Damia</p><p class="bio">${p.line}</p>
  <div class="tabs" role="tablist" aria-label="Project details">${tabs.map(([t], k) => `<button role="tab" id="t${k}" aria-controls="p${k}">${t}</button>`).join('')}</div>
  <div class="panels">${tabs.map(([, h], k) => `<div role="tabpanel" id="p${k}" aria-labelledby="t${k}" tabindex="0">${h}</div>`).join('')}</div>
  <a class="nextbtn" href="${link(next)}"><span><small>Next project</small>${next.title}</span><b aria-hidden="true">→</b></a></article>`;
  const tb = $$('[role=tab]', box), pn = $$('[role=tabpanel]', box);
  const pick = k => { tb.forEach((t, j) => { t.setAttribute('aria-selected', j === k); t.tabIndex = j === k ? 0 : -1; }); pn.forEach((q, j) => q.classList.toggle('on', j === k)); };
  tb.forEach((t, k) => {
    t.onclick = () => pick(k);
    t.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const j = (k + d + tb.length) % tb.length; pick(j); tb[j].focus(); } };
  });
  pick(0);
  // skeleton + loader stay until the demo can actually play
  const cover = $('.cover', box), v = $('video', cover), done = () => cover.classList.add('ready');
  if (v) ['playing', 'loadeddata'].forEach(e => v.addEventListener(e, done, { once: true }));
  else { const im = $('img', cover); im.complete ? done() : im.addEventListener('load', done); }
  const w = $('#watch');
  if (w) {
    w.onclick = () => { if (!v.src) v.src = v.dataset.src; v.currentTime = 0; v.play().catch(() => {}); v.requestFullscreen ? v.requestFullscreen() : v.webkitEnterFullscreen && v.webkitEnterFullscreen(); };
    document.addEventListener('fullscreenchange', () => v.controls = calm || document.fullscreenElement === v);
  }
}

/* Journey: the line fills and each dot lights up as you scroll to it */
const tl = $('.tl');
if (tl) {
  const fill = $('.tl-fill', tl), items = $$('.tl-item', tl); let queued = false;
  const update = () => {
    queued = false;
    const r = tl.getBoundingClientRect(), mark = innerHeight * .6;
    fill.style.height = Math.max(0, Math.min(r.height, mark - r.top)) + 'px';
    let last = -1;
    items.forEach((it, k) => { const on = $('.tl-dot', it).getBoundingClientRect().top < mark; it.classList.toggle('on', on); if (on) last = k; });
    items.forEach((it, k) => it.classList.toggle('now', k === last));
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update); update();
}

/* About: lanyard card swings, and can be dragged */
const lan = $('.lanyard');
if (lan && !calm) {
  const card = $('.idcard', lan), wrap = lan.parentNode; let a = .3, v = 0, drag = false, run = false;
  const tick = () => {
    if (!drag) { v += -a * .025; v *= .965; a += v; }
    lan.style.transform = `rotate(${a}rad)`;
    if (drag || Math.abs(a) > .0008 || Math.abs(v) > .0008) requestAnimationFrame(tick); else run = false;
  };
  const start = () => { if (!run) { run = true; requestAnimationFrame(tick); } };
  let x0, y0;
  card.addEventListener('pointerdown', e => { drag = true; x0 = e.clientX; y0 = e.clientY; card.setPointerCapture(e.pointerId); start(); });
  card.addEventListener('pointermove', e => {
    if (!drag) return;
    const r = wrap.getBoundingClientRect(), na = Math.max(-1, Math.min(1, Math.atan2(-(e.clientX - r.left - r.width / 2), e.clientY - r.top)));
    v = na - a; a = na;
  });
  card.addEventListener('pointerup', e => { drag = false; if (Math.hypot(e.clientX - x0, e.clientY - y0) < 8) card.classList.toggle('flipped'); }); // a tap flips, a drag swings
  card.addEventListener('pointercancel', () => drag = false);
  start();
}
const idc = $('.idcard');
if (idc) idc.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); idc.classList.toggle('flipped'); } });
if (idc && calm) idc.addEventListener('click', () => idc.classList.toggle('flipped'));

/* Email buttons open the visitor's email app, and copy the address in case none is set up */
const toast = text => {
  let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = text; t.classList.add('on'); clearTimeout(t.timer); t.timer = setTimeout(() => t.classList.remove('on'), 3500);
};
$$('a[href^="mailto:"]').forEach(a => a.addEventListener('click', () => {
  const email = a.href.slice(7).split('?')[0];
  if (navigator.clipboard) navigator.clipboard.writeText(email).catch(() => {});
  toast(`Opening your email app. ${email} is copied too.`);
}));

/* Contact form: static hosting, so it opens the visitor's email app */
const form = $('#form');
if (form) form.onsubmit = e => {
  e.preventDefault(); const d = new FormData(form);
  location.href = `mailto:nrnadmia37@gmail.com?subject=${encodeURIComponent('Portfolio: ' + d.get('name'))}&body=${encodeURIComponent(d.get('message') + '\n\nReply to: ' + d.get('email'))}`;
};

/* Cursor ring (mouse only) */
if (fine && !calm) {
  const c = $('.cursor');
  addEventListener('pointermove', e => {
    c.style.opacity = 1; c.style.translate = `${e.clientX}px ${e.clientY}px`;
    c.classList.toggle('grow', !!e.target.closest('a,button,.slide,.idcard'));
  });
}

/* Demo videos load and play only while on screen */
const vids = $$('video.lazy');
if (vids.length) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!calm) v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: '200px 0px' });
  vids.forEach(v => { if (calm) v.controls = true; io.observe(v); });
}

/* Fade sections in as they scroll into view */
const rv = $$('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  rv.forEach(el => io.observe(el));
} else rv.forEach(el => el.classList.add('in'));
