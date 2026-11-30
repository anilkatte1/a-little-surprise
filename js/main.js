/* =====================================================================
   Birthday site — scenes, animations, music and interactions.
   Words and photos live in content.js; you shouldn't need to edit this.
   Test helpers (add to the URL):
     ?preview        skip the countdown
     ?scene=world    jump straight to a scene (countdown, gate, ready,
                     party, wish, letter, world, finale)
   ===================================================================== */
(() => {
  'use strict';
  const C = window.BIRTHDAY;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const params = new URLSearchParams(location.search);
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
  };
  const PASTELS = ['#ee6f93', '#f9b8c9', '#ffe08a', '#a6e5cd', '#cdbcff', '#bfe0ff'];
  const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.2C1.1 8.4 3.2 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.8 0 5.9 3.9 4.5 7.3C19.5 16.4 12 21 12 21z" fill="currentColor"/></svg>';

  /* ---------------- fill text from content.js ---------------- */
  const getPath = (p) => p.split('.').reduce((o, k) => (o == null ? undefined : o[k]), C);
  $$('[data-text]').forEach((el) => {
    const v = getPath(el.dataset.text);
    if (v != null) el.textContent = v;
  });
  document.title = `For ${C.name} 🎀`;

  /* ---------------- the cat ---------------- */
  function catSVG(opts) {
    const has = (o) => opts.includes(o);
    const ink = '#5b4660', fur = '#fffaf5', pink = '#ffb3c4';
    const happy = has('heart') || has('pray');
    const eyes = has('sleep')
      ? `<path d="M70 100 Q78 107 86 100 M114 100 Q122 107 130 100" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`
      : happy
        ? `<path d="M69 102 Q78 91 87 102 M113 102 Q122 91 131 102" stroke="${ink}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`
        : `<g class="cat-eyes"><ellipse cx="78" cy="99" rx="7.5" ry="9.5" fill="${ink}"/><ellipse cx="122" cy="99" rx="7.5" ry="9.5" fill="${ink}"/><circle cx="80.5" cy="95" r="3" fill="#fff"/><circle cx="124.5" cy="95" r="3" fill="#fff"/></g>`;
    const hat = has('hat') ? `
      <g transform="rotate(-16 100 52)">
        <path d="M76 58 L102 8 L126 58 Z" fill="#f9b8c9" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M86 40 L118 40 M94 25 L111 25" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
        <circle cx="102" cy="8" r="7.5" fill="#ffe08a" stroke="${ink}" stroke-width="3"/>
      </g>` : '';
    const heart = has('heart') ? `
      <path d="M100 190 C66 170 74 140 100 154 C126 140 134 170 100 190 Z" fill="#ee6f93" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M86 158 Q82 164 86 170" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
      <ellipse cx="78" cy="170" rx="12" ry="10" fill="${fur}" stroke="${ink}" stroke-width="3.5"/>
      <ellipse cx="122" cy="170" rx="12" ry="10" fill="${fur}" stroke="${ink}" stroke-width="3.5"/>` : '';
    const pray = has('pray') ? `
      <ellipse cx="93" cy="150" rx="10" ry="13" fill="${fur}" stroke="${ink}" stroke-width="3.5"/>
      <ellipse cx="107" cy="150" rx="10" ry="13" fill="${fur}" stroke="${ink}" stroke-width="3.5"/>` : '';
    const wave = has('wave') ? `
      <g class="cat-wave"><ellipse cx="164" cy="126" rx="12" ry="15" fill="${fur}" stroke="${ink}" stroke-width="3.5" transform="rotate(-25 164 126)"/></g>` : '';
    const zz = has('sleep') ? `<g class="cat-zz"><text x="150" y="40" font-family="Nunito, sans-serif" font-weight="800" font-size="26" fill="#9b84e8">z</text><text x="166" y="22" font-family="Nunito, sans-serif" font-weight="800" font-size="18" fill="#9b84e8">z</text></g>` : '';
    return `<svg viewBox="0 0 200 200" aria-hidden="true" stroke-linecap="round">
      <g class="cat-tail"><path d="M138 172 C178 170 186 132 166 116" stroke="${ink}" stroke-width="20" fill="none"/><path d="M138 172 C178 170 186 132 166 116" stroke="${fur}" stroke-width="12.5" fill="none"/></g>
      <ellipse cx="100" cy="162" rx="46" ry="33" fill="${fur}" stroke="${ink}" stroke-width="3.5"/>
      <ellipse cx="82" cy="192" rx="13" ry="8" fill="${fur}" stroke="${ink}" stroke-width="3.5"/>
      <ellipse cx="118" cy="192" rx="13" ry="8" fill="${fur}" stroke="${ink}" stroke-width="3.5"/>
      <path d="M50 84 L46 34 Q47 28 54 32 L90 58 Z" fill="${fur}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M150 84 L154 34 Q153 28 146 32 L110 58 Z" fill="${fur}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/>
      <ellipse cx="100" cy="102" rx="63" ry="50" fill="${fur}" stroke="${ink}" stroke-width="3.5"/>
      <path d="M57 70 L55 45 L77 61 Z M143 70 L145 45 L123 61 Z" fill="${pink}"/>
      ${eyes}
      <ellipse cx="64" cy="116" rx="10" ry="6" fill="${pink}" opacity=".8"/>
      <ellipse cx="136" cy="116" rx="10" ry="6" fill="${pink}" opacity=".8"/>
      <path d="M95.5 109 L104.5 109 L100 114.5 Z" fill="#f28aa5" stroke="#f28aa5" stroke-width="2" stroke-linejoin="round"/>
      <path d="M91 118 Q95.5 123.5 100 118 Q104.5 123.5 109 118" stroke="${ink}" stroke-width="3" fill="none"/>
      <path d="M52 108 L32 104 M52 115 L33 119 M148 108 L168 104 M148 115 L167 119" stroke="${ink}" stroke-width="2.5" opacity=".55"/>
      ${hat}${pray}${heart}${wave}${zz}
    </svg>`;
  }
  $$('[data-cat]').forEach((el) => { el.innerHTML = catSVG(el.dataset.cat.split(' ')); });

  /* ---------------- confetti layer ---------------- */
  const fx = (() => {
    const cv = $('#fx'), ctx = cv.getContext('2d');
    let parts = [], running = false, dpr = 1;
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
    size(); addEventListener('resize', size);
    function heartPath(c, s) {
      c.beginPath(); c.moveTo(0, s * .3);
      c.bezierCurveTo(0, 0, -s * .5, 0, -s * .5, s * .3);
      c.bezierCurveTo(-s * .5, s * .6, 0, s * .8, 0, s);
      c.bezierCurveTo(0, s * .8, s * .5, s * .6, s * .5, s * .3);
      c.bezierCurveTo(s * .5, 0, 0, 0, 0, s * .3); c.fill();
    }
    function add(x, y, n, opt = {}) {
      if (reduceMotion) n = Math.ceil(n / 3);
      for (let i = 0; i < n; i++) {
        const a = opt.angle != null ? opt.angle + rand(-opt.spread, opt.spread) : rand(0, Math.PI * 2);
        const v = rand(opt.minV || 4, opt.maxV || 11);
        parts.push({
          x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (opt.up || 3),
          g: .22, rot: rand(0, 6.28), vr: rand(-.25, .25), s: rand(6, 11),
          c: pick(opt.colors || [...PASTELS, '#fff']), shape: pick(['r', 'r', 'c', 'h']), life: 0, max: rand(90, 150),
        });
      }
      if (!running) { running = true; requestAnimationFrame(tick); }
    }
    function tick() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      parts = parts.filter((p) => p.life < p.max && p.y < innerHeight + 40);
      for (const p of parts) {
        p.life++; p.vx *= .985; p.vy = p.vy * .985 + p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, p.x * dpr, p.y * dpr); ctx.rotate(p.rot);
        ctx.globalAlpha = Math.min(1, (p.max - p.life) / 30);
        ctx.fillStyle = p.c;
        if (p.shape === 'r') ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        else if (p.shape === 'c') { ctx.beginPath(); ctx.arc(0, 0, p.s / 3, 0, 6.28); ctx.fill(); }
        else heartPath(ctx, p.s * 1.1);
        ctx.restore();
      }
      if (parts.length) requestAnimationFrame(tick); else { running = false; ctx.clearRect(0, 0, cv.width, cv.height); }
    }
    return {
      burst(x = innerWidth / 2, y = innerHeight / 2, n = 80) { add(x, y, n); },
      cannons() {
        add(0, innerHeight * .75, 70, { angle: -Math.PI / 3.2, spread: .45, minV: 10, maxV: 20, up: 0 });
        add(innerWidth, innerHeight * .75, 70, { angle: -Math.PI + Math.PI / 3.2, spread: .45, minV: 10, maxV: 20, up: 0 });
      },
      rain(ms = 2500) {
        const end = Date.now() + ms;
        const drop = () => { add(rand(0, innerWidth), -10, 6, { angle: Math.PI / 2, spread: .5, minV: 1, maxV: 3, up: 0 }); if (Date.now() < end) setTimeout(drop, 90); };
        drop();
      },
    };
  })();

  /* ---------------- soft floating background ---------------- */
  (() => {
    const cv = $('#bg'), ctx = cv.getContext('2d');
    let w, h, dpr, dots = [];
    const make = () => ({ x: rand(0, w), y: rand(0, h), r: rand(2, 5), vy: rand(.12, .4), vx: rand(-.15, .15), c: pick(PASTELS), heart: Math.random() < .35, a: rand(.35, .8) });
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = Array.from({ length: reduceMotion ? 10 : 26 }, make);
    };
    size(); addEventListener('resize', size);
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.y -= d.vy; d.x += d.vx;
        if (d.y < -10) { Object.assign(d, make(), { y: h + 10 }); }
        ctx.globalAlpha = d.a; ctx.fillStyle = d.c;
        if (d.heart) {
          const s = d.r * 2.6; ctx.save(); ctx.translate(d.x, d.y - s / 2); ctx.beginPath(); ctx.moveTo(0, s * .3);
          ctx.bezierCurveTo(0, 0, -s * .5, 0, -s * .5, s * .3); ctx.bezierCurveTo(-s * .5, s * .6, 0, s * .8, 0, s);
          ctx.bezierCurveTo(0, s * .8, s * .5, s * .6, s * .5, s * .3); ctx.bezierCurveTo(s * .5, 0, 0, 0, 0, s * .3); ctx.fill(); ctx.restore();
        } else { ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.28); ctx.fill(); }
      }
      if (!reduceMotion) requestAnimationFrame(draw);
    };
    draw();
  })();

  /* ---------------- balloons ---------------- */
  function releaseBalloons(n = 16) {
    const box = $('#balloons');
    for (let i = 0; i < n; i++) {
      const b = document.createElement('div');
      const c = pick(PASTELS), s = rand(.75, 1.2);
      b.className = 'balloon';
      b.innerHTML = '<i></i>';
      b.style.cssText = `left:${rand(2, 90)}%;background:${c};--bc:${c};width:${52 * s}px;height:${64 * s}px;animation-duration:${rand(6, 10)}s;animation-delay:${rand(0, 1.6)}s;--sway:${rand(-70, 70)}px;--rot:${rand(-12, 12)}deg`;
      b.addEventListener('animationend', () => b.remove());
      box.appendChild(b);
    }
  }

  /* ---------------- little hearts wherever she taps ---------------- */
  let lastHeart = 0;
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('input, canvas, .scratch')) return;
    const now = Date.now(); if (now - lastHeart < 90) return; lastHeart = now;
    const h = document.createElement('span');
    h.className = 'tap-heart';
    h.innerHTML = HEART;
    h.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;color:${pick(['#ee6f93', '#f9b8c9', '#cdbcff', '#ff9fb8'])};--dx:${rand(-24, 24)}px;--rot:${rand(-25, 25)}deg`;
    h.addEventListener('animationend', () => h.remove());
    $('#tapHearts').appendChild(h);
  }, { passive: true });

  /* ---------------- music ---------------- */
  const music = (() => {
    const btn = $('#musicBtn');
    let audio = null, audioFailed = !C.music, ctx = null, master = null, synthOn = false, timer = null;
    let started = false, muted = false, ducked = false, nextLoop = 0, idx = 0;
    if (C.music) {
      audio = new Audio(C.music);
      audio.loop = true; audio.preload = 'auto'; audio.volume = .65;
      audio.addEventListener('error', () => { audioFailed = true; if (started && !synthOn) startSynth(); });
    }
    // Public-domain "Happy Birthday" as a soft music box (used when no MP3 is provided)
    const BEAT = .5;
    const MEL = [[67, .75], [67, .25], [69, 1], [67, 1], [72, 1], [71, 2],
      [67, .75], [67, .25], [69, 1], [67, 1], [74, 1], [72, 2],
      [67, .75], [67, .25], [79, 1], [76, 1], [72, 1], [71, 1], [69, 1],
      [77, .75], [77, .25], [76, 1], [72, 1], [74, 1], [72, 3]];
    const EVENTS = [];
    let t = 0;
    for (const [m, d] of MEL) { EVENTS.push({ t, m, v: .2, len: 1.6 }); t += d; }
    [48, 43, 43, 48, 48, 41, 43, 48].forEach((m, i) => EVENTS.push({ t: 1 + i * 3, m, v: .11, len: 2.4 }));
    EVENTS.sort((a, b) => a.t - b.t);
    const LOOP = 28;
    const freq = (m) => 440 * Math.pow(2, (m - 69) / 12);

    function prime() {
      if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = .8; master.connect(ctx.destination);
    }
    function note(time, m, v, len) {
      const f = freq(m);
      [[f, 'sine', v], [f * 2, 'triangle', v * .18], [f * 3, 'sine', v * .06]].forEach(([fr, type, vol]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type; o.frequency.value = fr;
        g.gain.setValueAtTime(0, time); g.gain.linearRampToValueAtTime(vol, time + .008);
        g.gain.exponentialRampToValueAtTime(.0008, time + len);
        o.connect(g); g.connect(master); o.start(time); o.stop(time + len + .05);
      });
    }
    function schedule() {
      while (true) {
        const ev = EVENTS[idx];
        const when = nextLoop + ev.t * BEAT;
        if (when > ctx.currentTime + .35) break;
        if (when >= ctx.currentTime - .05) note(when, ev.m, ev.v, ev.len);
        idx++;
        if (idx >= EVENTS.length) { idx = 0; nextLoop += LOOP * BEAT; }
      }
    }
    function startSynth() {
      prime(); if (!ctx) return;
      synthOn = true; idx = 0; nextLoop = ctx.currentTime + .15;
      clearInterval(timer); timer = setInterval(schedule, 90); schedule();
    }
    function setPaused(p) {
      if (audio && !audioFailed) { p ? audio.pause() : audio.play().catch(() => {}); }
      if (synthOn && ctx) { p ? ctx.suspend() : ctx.resume(); }
    }
    function play() {
      if (started) return; started = true; btn.hidden = false;
      if (audio && !audioFailed) audio.play().catch(() => { audioFailed = true; startSynth(); });
      else startSynth();
    }
    btn.addEventListener('click', () => {
      muted = !muted; btn.classList.toggle('muted', muted);
      btn.setAttribute('aria-label', muted ? 'Play music' : 'Mute music');
      if (!ducked) setPaused(muted);
    });
    document.addEventListener('visibilitychange', () => {
      if (!started || muted || ducked) return;
      setPaused(document.hidden);
    });
    return {
      prime, play,
      duck(on) { if (!started) return; ducked = on; if (!muted) setPaused(on); },
    };
  })();

  /* ---------------- modal + lightbox ---------------- */
  const modal = $('#modal');
  let lastFocus = null;
  function openModal(title, body) {
    lastFocus = document.activeElement;
    $('#modalTitle').textContent = title;
    const b = $('#modalBody'); b.innerHTML = '';
    if (typeof body === 'string') { const p = document.createElement('p'); p.style.margin = '0'; p.textContent = body; b.appendChild(p); }
    else b.appendChild(body);
    modal.hidden = false; $('#modalClose').focus();
  }
  function closeModal() { modal.hidden = true; if (lastFocus) lastFocus.focus({ preventScroll: true }); }
  $('#modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  const lightbox = $('#lightbox');
  function openLight(src, cap) { $('#lightImg').src = src; $('#lightImg').alt = cap || ''; $('#lightCap').textContent = cap || ''; lightbox.hidden = false; }
  lightbox.addEventListener('click', () => { lightbox.hidden = true; });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!lightbox.hidden) lightbox.hidden = true; else if (!modal.hidden) closeModal();
  });

  /* ---------------- scenes ---------------- */
  const STORY = ['gate', 'ready', 'party', 'pop', 'wish', 'letter'];
  const bar = $('#storyBar');
  bar.innerHTML = STORY.map(() => '<i></i>').join('');
  const hooks = {};
  let current = null;
  function go(name) {
    const next = $(`#s-${name}`);
    if (!next || current === name) return;
    if (current) { $(`#s-${current}`).classList.remove('active'); hooks[`leave_${current}`]?.(); }
    current = name;
    next.classList.add('active');
    const si = STORY.indexOf(name);
    bar.classList.toggle('show', si >= 0);
    $$('i', bar).forEach((el, i) => el.classList.toggle('on', i <= si));
    updateDarkUI();
    hooks[name]?.();
  }
  function updateDarkUI() {
    const dark = current === 'finale' || (current === 'party' && $('#s-party').classList.contains('is-dark'));
    document.body.classList.toggle('is-dark-ui', dark);
  }

  /* ---------- countdown ---------- */
  const unlockTime = Date.parse(C.unlockAt);
  hooks.countdown = () => {
    const pad = (n) => String(n).padStart(2, '0');
    const tick = () => {
      const left = unlockTime - Date.now();
      if (left <= 0) { clearInterval(iv); fx.cannons(); setTimeout(() => go('gate'), 900); return; }
      const s = Math.floor(left / 1000);
      $('#cdD').textContent = pad(Math.floor(s / 86400));
      $('#cdH').textContent = pad(Math.floor(s / 3600) % 24);
      $('#cdM').textContent = pad(Math.floor(s / 60) % 60);
      $('#cdS').textContent = pad(s % 60);
    };
    const iv = setInterval(tick, 1000); tick();
  };

  /* ---------- gate ---------- */
  const norm = (s) => String(s).trim().toLowerCase().replace(/\s+/g, '');
  hooks.gate = () => {
    if (!C.passcode || store.get('pr_unlocked') === '1') { $('#gateForm').hidden = true; $('#tapOpen').hidden = false; }
    else setTimeout(() => { try { $('#code').focus({ preventScroll: true }); } catch { /* ignore */ } }, 700);
  };
  let tries = 0;
  $('#gateForm').addEventListener('submit', (e) => {
    e.preventDefault();
    music.prime();
    const input = $('#code');
    if (norm(input.value) === norm(C.passcode)) {
      store.set('pr_unlocked', '1');
      input.blur();
      fx.burst(innerWidth / 2, innerHeight / 2, 60);
      setTimeout(() => go('ready'), 500);
    } else {
      tries++;
      input.classList.remove('shake'); void input.offsetWidth; input.classList.add('shake');
      $('#gateMsg').textContent = tries >= 2 ? C.passcodeHint : 'Hmm, not quite. Try again 🐾';
      input.select();
    }
  });
  $('#tapOpen').addEventListener('click', () => { music.prime(); go('ready'); });

  /* ---------- ready ---------- */
  let noCount = 0;
  const noBtn = $('#noBtn'), yesBtn = $('#yesBtn');
  function runAway(e) {
    e?.preventDefault();
    noCount++;
    const maxX = Math.min(140, innerWidth / 2 - 70), maxY = 130;
    let x = rand(-maxX, maxX), y = rand(-maxY, maxY);
    if (Math.abs(x) < 50) x += x < 0 ? -60 : 60;
    noBtn.style.transform = `translate(${x}px, ${y}px) scale(${Math.max(.65, 1 - noCount * .06)})`;
    yesBtn.style.transform = `scale(${Math.min(1.35, 1 + noCount * .07)})`;
    $('#noMsg').textContent = C.ready.noLines[(noCount - 1) % C.ready.noLines.length];
  }
  noBtn.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') runAway(); });
  noBtn.addEventListener('pointerdown', runAway);
  noBtn.addEventListener('click', runAway);
  yesBtn.addEventListener('click', () => { music.prime(); fx.burst(innerWidth / 2, innerHeight * .55, 50); setTimeout(() => go('party'), 350); });

  /* ---------- party room ---------- */
  const party = $('#s-party');
  let partyStep = 0, partyBuilt = false, noteTimer = null;
  function buildParty() {
    partyBuilt = true;
    $('#stars').innerHTML = Array.from({ length: 46 }, () => `<i style="left:${rand(0, 100)}%;top:${rand(0, 100)}%;animation-delay:${rand(0, 3)}s;opacity:${rand(.3, 1)}"></i>`).join('');
    const lights = $('#lights');
    const n = Math.max(8, Math.min(16, Math.round(innerWidth / 44)));
    let html = '<svg viewBox="0 0 100 70" preserveAspectRatio="none"><path d="M0 10 Q50 78 100 10" fill="none" stroke="#8d84a6" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>';
    for (let i = 0; i < n; i++) {
      const x = (i + .5) / n, y = 10 + 136 * x * (1 - x);
      html += `<span class="bulb" style="left:${x * 100}%;top:${y}px;--c:${PASTELS[i % PASTELS.length]}"></span>`;
    }
    lights.innerHTML = html;
    const bunting = $('#bunting');
    const fn = Math.max(8, Math.min(14, Math.floor(innerWidth / 38)));
    bunting.innerHTML = Array.from({ length: fn }, (_, i) => {
      const x = (i + .5) / fn, y = 52 + 90 * x * (1 - x);
      return `<span class="flag" style="--c:${PASTELS[(i + 2) % PASTELS.length]};--y:${y}px;transition-delay:${i * 50}ms"></span>`;
    }).join('');
    $('#partyDots').innerHTML = C.party.steps.map(() => '<i></i>').join('');
  }
  function setPartyStep(s) {
    partyStep = s;
    $('#partyBtn').textContent = C.party.steps[s] || '';
    $$('#partyDots i').forEach((el, i) => el.classList.toggle('on', i === s));
  }
  function setDarkCopy(tag, title, text) {
    const box = $('#darkCopy');
    box.style.opacity = 0;
    setTimeout(() => {
      $('.script-tag', box).textContent = tag; $('.title', box).textContent = title;
      const p = $('.lead', box); p.textContent = text || ''; p.hidden = !text;
      box.style.opacity = 1;
    }, 400);
  }
  function spawnNote() {
    const n = document.createElement('span');
    n.className = 'note';
    n.textContent = pick(['♪', '♫', '♬', '♩']);
    n.style.cssText = `left:${rand(8, 88)}%;color:${pick(['#9b84e8', '#ee6f93', '#7cc8ad', '#f3b744'])};--dx:${rand(-60, 60)}px;--rot:${rand(-30, 30)}deg;font-size:${rand(18, 30)}px`;
    n.addEventListener('animationend', () => n.remove());
    $('#notes').appendChild(n);
  }
  hooks.party = () => {
    if (!partyBuilt) buildParty();
    if (partyStep === 0) setPartyStep(0);
    if (partyStep >= 2 && !noteTimer && !reduceMotion) noteTimer = setInterval(spawnNote, 650);
  };
  hooks.leave_party = () => { clearInterval(noteTimer); noteTimer = null; };
  $('#partyBtn').addEventListener('click', async () => {
    const btn = $('#partyBtn');
    btn.disabled = true;
    switch (partyStep) {
      case 0: { // lights on
        const bulbs = $$('.bulb');
        for (const b of bulbs) { b.classList.add('on'); await wait(reduceMotion ? 0 : 70); }
        party.classList.remove('is-dark'); updateDarkUI();
        setDarkCopy('much better!', 'Now let’s set the mood…');
        break;
      }
      case 1: // music
        music.play();
        if (!reduceMotion) { for (let i = 0; i < 5; i++) setTimeout(spawnNote, i * 160); noteTimer = setInterval(spawnNote, 650); }
        setDarkCopy('♪ ♪ ♪', 'Ooh, I love this song.', 'Something’s still missing…');
        break;
      case 2: // decorate
        $('#bunting').classList.add('down');
        party.classList.add('decorated');
        $('#darkCopy').hidden = true;
        $('#partyCard').hidden = false;
        fx.burst(innerWidth / 2, innerHeight * .45, 50);
        break;
      case 3: // balloons
        releaseBalloons(reduceMotion ? 6 : 20);
        fx.cannons();
        break;
      case 4:
        go('pop');
        break;
    }
    await wait(600);
    btn.disabled = false;
    if (partyStep < 4) setPartyStep(partyStep + 1);
  });

  /* ---------- pop the balloons ---------- */
  let popBuilt = false, popAudio = null;
  function popSound() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      popAudio = popAudio || new AC();
      if (popAudio.state === 'suspended') popAudio.resume();
      const t = popAudio.currentTime, len = .18;
      const buf = popAudio.createBuffer(1, popAudio.sampleRate * len, popAudio.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 4);
      const src = popAudio.createBufferSource(); src.buffer = buf;
      const f = popAudio.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1400; f.Q.value = .7;
      const g = popAudio.createGain(); g.gain.setValueAtTime(.9, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
      src.connect(f); f.connect(g); g.connect(popAudio.destination); src.start(t);
    } catch { /* no audio, no problem */ }
  }
  function buildPop() {
    popBuilt = true;
    const P = C.pop, words = (P.words || []).slice(0, 4);
    const field = $('#popField');
    const COLS = [['#6fa8e8', '#cfe4ff'], ['#ef8fa8', '#ffd9e3'], ['#6cc49a', '#cdf1de'], ['#9b84e8', '#ddd2ff']];
    const WORD_COLS = ['#d24d76', '#d24d76', '#d24d76', '#d24d76'];
    const SPOTS = [[25, 4], [75, 0], [27, 52], [73, 48]]; // left %, top %
    let popped = 0;
    $('#popCount').textContent = `0 / ${words.length}`;
    words.forEach((w, i) => {
      const b = document.createElement('button');
      b.className = 'pb';
      b.setAttribute('aria-label', `Pop balloon ${i + 1}`);
      b.style.cssText = `left:${SPOTS[i][0]}%;top:${SPOTS[i][1]}%;--c:${COLS[i][0]};--c2:${COLS[i][1]};--wc:${WORD_COLS[i]};--d:${-i * .7}s`;
      b.innerHTML = '<span class="pb-string"></span><span class="pb-body"></span><span class="pb-bow"></span><span class="pb-q">?</span><span class="pb-word"></span>';
      $('.pb-word', b).textContent = w;
      b.addEventListener('click', () => {
        if (b.classList.contains('popping') || b.classList.contains('popped')) return;
        b.classList.add('popping');
        setTimeout(() => {
          b.classList.add('popped'); b.setAttribute('aria-label', w);
          popSound();
          if (navigator.vibrate) navigator.vibrate(25);
          const r = $('.pb-body', b).getBoundingClientRect();
          fx.burst(r.left + r.width / 2, r.top + r.height / 2, 45);
          popped++;
          $('#popCount').textContent = `${popped} / ${words.length}`;
          if (popped === words.length) setTimeout(allPopped, 1100);
        }, 110);
      });
      field.appendChild(b);
    });
    function allPopped() {
      $('#popHead').hidden = true; field.hidden = true;
      const s = $('#popSentence'); s.innerHTML = '';
      words.forEach((w, i) => {
        const sp = document.createElement('span');
        sp.textContent = w; sp.style.color = WORD_COLS[i]; sp.style.animationDelay = `${.25 + i * .35}s`;
        s.appendChild(sp);
      });
      $('#popDone').hidden = false;
      setTimeout(() => { fx.cannons(); releaseBalloons(reduceMotion ? 4 : 10); }, 400 + words.length * 350);
    }
  }
  hooks.pop = () => { if (!popBuilt) buildPop(); };
  $('#popNext').addEventListener('click', () => go('wish'));

  /* ---------- wish + cake ---------- */
  let wishBuilt = false, candlesLeft = 0, micStream = null, micRAF = 0;
  function buildCandles() {
    const n = Math.max(1, Math.min(9, C.candles | 0 || 5));
    const box = $('#candles'); box.innerHTML = '';
    for (let i = 0; i < n; i++) {
      const c = document.createElement('button');
      c.className = 'candle'; c.setAttribute('aria-label', `Blow out candle ${i + 1}`); c.disabled = true;
      c.style.height = `${42 + (i % 2) * 6}px`;
      c.innerHTML = '<span class="flame"></span>';
      c.addEventListener('click', () => blowOut(c));
      box.appendChild(c);
    }
    candlesLeft = n;
  }
  function blowOut(c) {
    if (c.classList.contains('out')) return;
    c.classList.add('out'); c.classList.remove('wobble');
    const s = document.createElement('span'); s.className = 'smoke'; c.appendChild(s);
    setTimeout(() => s.remove(), 1500);
    candlesLeft--;
    if (candlesLeft <= 0) allOut();
  }
  function allOut() {
    stopMic();
    setTimeout(() => {
      fx.cannons(); fx.rain(2200); releaseBalloons(reduceMotion ? 4 : 12);
      if (navigator.vibrate) navigator.vibrate([40, 60, 40]);
      $('#blowHead').hidden = true; $('#blowActions').hidden = true;
      $('#wishDone').hidden = false; $('#wishNext').hidden = false;
    }, 500);
  }
  hooks.wish = () => { if (!wishBuilt) { wishBuilt = true; buildCandles(); } };
  hooks.leave_wish = () => stopMic();

  // hold to wish
  (() => {
    const btn = $('#holdBtn'), ring = $('#holdRing');
    const FULL = 283, NEED = 2000;
    let start = 0, raf = 0, prog = 0, done = false;
    const draw = () => { ring.style.strokeDashoffset = FULL * (1 - prog); };
    const loop = (t) => {
      prog = Math.min(1, (t - start) / NEED); draw();
      if (prog >= 1) { finish(); return; }
      raf = requestAnimationFrame(loop);
    };
    const down = (e) => {
      if (done) return; e.preventDefault();
      try { btn.setPointerCapture(e.pointerId); } catch { /* keyboard or synthetic */ }
      btn.classList.add('holding'); start = performance.now() - prog * NEED;
      raf = requestAnimationFrame(loop);
    };
    const up = () => {
      if (done) return; cancelAnimationFrame(raf); btn.classList.remove('holding');
      const back = () => { prog = Math.max(0, prog - .05); draw(); if (prog > 0 && !btn.classList.contains('holding')) requestAnimationFrame(back); };
      back();
    };
    function finish() {
      done = true; btn.classList.remove('holding');
      if (navigator.vibrate) navigator.vibrate(30);
      const r = btn.getBoundingClientRect(); fx.burst(r.left + r.width / 2, r.top + r.height / 2, 40);
      setTimeout(() => {
        btn.hidden = true; $('#wishHead').hidden = true;
        $('#blowHead').hidden = false; $('#blowActions').hidden = false;
        $$('.candle').forEach((c) => { c.disabled = false; });
      }, 450);
    }
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('lostpointercapture', up);
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
    btn.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); down({ preventDefault() {}, pointerId: undefined }); } });
    btn.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') up(); });
  })();

  $('#blowBtn').addEventListener('click', async () => {
    $('#blowBtn').disabled = true;
    const lit = $$('.candle:not(.out)');
    lit.forEach((c) => c.classList.add('wobble'));
    await wait(500);
    for (const c of lit) { blowOut(c); await wait(140); }
  });
  $('#micBtn').addEventListener('click', async () => {
    const msg = $('#micMsg');
    if (!navigator.mediaDevices?.getUserMedia) { msg.textContent = 'Mic isn’t available here — tap the flames or press Blow.'; return; }
    try {
      music.duck(true);
      micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false } });
    } catch {
      music.duck(false);
      msg.textContent = 'Mic is blocked — tap the flames or press Blow instead.';
      return;
    }
    msg.textContent = 'Listening… now blow! 💨';
    $('#micBtn').disabled = true;
    const AC = window.AudioContext || window.webkitAudioContext;
    const actx = new AC();
    const src = actx.createMediaStreamSource(micStream);
    const an = actx.createAnalyser(); an.fftSize = 1024; src.connect(an);
    const data = new Float32Array(an.fftSize);
    let blowMs = 0, last = performance.now(), sinceOut = 0;
    const loop = (t) => {
      const dt = t - last; last = t;
      an.getFloatTimeDomainData(data);
      let sum = 0; for (let i = 0; i < data.length; i++) sum += data[i] * data[i];
      const rms = Math.sqrt(sum / data.length);
      const lit = $$('.candle:not(.out)');
      lit.forEach((c) => c.classList.toggle('wobble', rms > .035));
      if (rms > .09) { blowMs += dt; sinceOut += dt; } else { blowMs = Math.max(0, blowMs - dt * .5); }
      if (blowMs > 160 && sinceOut > 170 && lit.length) { blowOut(lit[Math.floor(Math.random() * lit.length)]); sinceOut = 0; }
      if (micStream) micRAF = requestAnimationFrame(loop); else actx.close();
    };
    micRAF = requestAnimationFrame(loop);
  });
  function stopMic() {
    cancelAnimationFrame(micRAF);
    if (micStream) { micStream.getTracks().forEach((t) => t.stop()); micStream = null; music.duck(false); }
  }
  $('#wishNext').addEventListener('click', () => go('letter'));

  /* ---------- envelope + letter ---------- */
  let letterOpened = false, typing = null;
  $('#envelope').addEventListener('click', () => {
    if (letterOpened) return; letterOpened = true;
    $('#envelope').classList.add('open');
    setTimeout(() => { $('#letter').hidden = false; typeLetter(); }, 1350);
  });
  function typeLetter() {
    const L = C.letter;
    const greet = $('#letterGreeting'), body = $('#letterBody'), sign = $('#letterSign');
    greet.textContent = ''; body.innerHTML = ''; sign.innerHTML = '';
    const finishAll = () => {
      greet.textContent = L.greeting; greet.classList.remove('caret');
      body.innerHTML = ''; L.paragraphs.forEach((t) => { const p = document.createElement('p'); p.textContent = t; body.appendChild(p); });
      sign.innerHTML = ''; sign.append(L.signoff); const f = document.createElement('span'); f.className = 'from'; f.textContent = `— ${C.from}`; sign.appendChild(f);
      $('#tapSkip').hidden = true; $('#letterNext').hidden = false;
      typing = null;
    };
    if (reduceMotion) { finishAll(); return; }
    let cancelled = false;
    typing = () => { cancelled = true; finishAll(); };
    (async () => {
      const typeInto = async (el, text, speed) => {
        el.classList.add('caret');
        for (let i = 0; i < text.length; i++) {
          if (cancelled) return false;
          el.textContent = text.slice(0, i + 1);
          const ch = text[i];
          await wait(ch === ',' ? speed * 6 : ch === '.' || ch === '—' ? speed * 10 : speed);
        }
        el.classList.remove('caret'); return true;
      };
      await wait(500);
      if (!(await typeInto(greet, L.greeting, 45))) return;
      for (const t of L.paragraphs) {
        const p = document.createElement('p'); body.appendChild(p);
        if (!(await typeInto(p, t, 26))) return;
        $('#letterPaper').scrollTop = 1e6;
        await wait(250);
      }
      if (!cancelled) finishAll();
    })();
  }
  $('#letterPaper').addEventListener('click', () => { if (typing) typing(); });
  $('#letterNext').addEventListener('click', () => go('world'));

  /* ---------- memory page ---------- */
  let worldBuilt = false;
  hooks.world = () => {
    $('#s-world').scrollTop = 0;
    if (!worldBuilt) { worldBuilt = true; buildWorld(); }
    setTimeout(() => fx.cannons(), 400);
  };

  function buildWorld() {
    const root = $('#s-world');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { root, threshold: .12 });
    $$('.reveal', root).forEach((el) => io.observe(el));

    buildHeroPhoto();
    buildAlbum();
    buildReel();
    buildTimeline(io);
    buildWrapped();
    buildWishes();
    buildOpenWhen();
    buildJar();
    buildQuiz();
    buildGifts();
    buildPoster();

    // secret: tap the hero cat 5 times
    let taps = 0, tapTimer = 0;
    $('#heroCat').addEventListener('click', () => {
      taps++; clearTimeout(tapTimer); tapTimer = setTimeout(() => { taps = 0; }, 2500);
      const cat = $('#heroCat'); cat.classList.remove('shake'); void cat.offsetWidth; cat.classList.add('shake');
      if (taps >= 5) {
        taps = 0;
        const wrap = document.createElement('div');
        wrap.innerHTML = `<div class="modal-cat">${catSVG(['heart'])}</div>`;
        const p = document.createElement('p'); p.style.margin = '0'; p.textContent = C.secret.message; wrap.appendChild(p);
        openModal(C.secret.title, wrap); fx.burst(innerWidth / 2, innerHeight / 2, 70);
      }
    });
    $('#toFinale').addEventListener('click', () => go('finale'));
  }

  function buildAlbum() {
    const box = $('#polaroids');
    const photos = C.photos;
    if (!photos.length) { $('#sec-gallery').hidden = true; return; }
    let order = photos.map((_, i) => i);
    const tilt = photos.map(() => rand(-7, 7));
    const els = photos.map((ph, i) => {
      const f = document.createElement('figure');
      f.className = 'polaroid';
      const img = document.createElement('img'); img.src = ph.src; img.alt = ph.caption || ''; img.loading = 'lazy'; img.draggable = false;
      const cap = document.createElement('figcaption'); cap.textContent = ph.caption || '';
      f.append(img, cap); f.dataset.i = i; box.appendChild(f);
      return f;
    });
    function layout() {
      order.forEach((idx, d) => {
        const el = els[idx];
        el.style.zIndex = String(photos.length - d);
        el.style.opacity = d < 4 ? '1' : '0';
        el.style.transform = d === 0 ? `rotate(${tilt[idx] * .4}deg)` : `translate(${d * 5}px, ${d * 7}px) rotate(${tilt[idx]}deg) scale(${1 - d * .04})`;
        el.style.pointerEvents = d === 0 ? 'auto' : 'none';
      });
      $('#photoCount').textContent = `${order[0] + 1} / ${photos.length}`;
    }
    function next(dir = 1) {
      const top = els[order[0]];
      top.style.transform = `translate(${dir * innerWidth}px, -30px) rotate(${dir * 30}deg)`;
      top.style.opacity = '0';
      setTimeout(() => { order.push(order.shift()); layout(); }, 280);
    }
    function prev() { order.unshift(order.pop()); layout(); }
    let sx = 0, sy = 0, dx = 0, dragging = null, moved = false;
    box.addEventListener('pointerdown', (e) => {
      const el = e.target.closest('.polaroid'); if (!el || el !== els[order[0]]) return;
      dragging = el; sx = e.clientX; sy = e.clientY; dx = 0; moved = false;
      el.classList.add('dragging'); el.setPointerCapture(e.pointerId);
    });
    box.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      dx = e.clientX - sx; const dy = e.clientY - sy;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
      dragging.style.transform = `translate(${dx}px, ${dy * .2}px) rotate(${dx / 14}deg)`;
    });
    const end = () => {
      if (!dragging) return;
      const el = dragging; dragging = null; el.classList.remove('dragging');
      if (Math.abs(dx) > 70) next(Math.sign(dx));
      else if (!moved) { const ph = photos[+el.dataset.i]; openLight(ph.src, ph.caption); layout(); }
      else layout();
    };
    box.addEventListener('pointerup', end);
    box.addEventListener('pointercancel', end);
    $('#nextPhoto').addEventListener('click', () => next(1));
    $('#prevPhoto').addEventListener('click', prev);
    layout();
  }

  function buildHeroPhoto() {
    if (!C.hero?.photo) return;
    $('#heroPhoto').src = C.hero.photo;
    $('#heroPhoto').alt = C.name;
    $('#heroPop').hidden = false;
    $('#heroArt').classList.add('has-photo');
  }

  /* ---------- video reel + story-style viewer ----------
     Each video in content.js can have:
       start / end      play only this part (seconds)
       music            an MP3 to play behind the video
       musicStart       where the song starts (seconds)
       videoVolume      0 = mute the video's own sound, 1 = full (default 1, or 0.25 when music is set) */
  function buildReel() {
    const V = C.videos || [];
    const reel = $('#reel');
    if (!V.length) { $('#sec-videos').hidden = true; return; }
    const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
    V.forEach((v, i) => {
      const b = document.createElement('button');
      b.className = 'reel-card';
      b.setAttribute('aria-label', `Play video: ${v.caption || i + 1}`);
      b.innerHTML = '<img alt="" loading="lazy"><span class="reel-play"><svg viewBox="0 0 24 24" width="22" height="22" fill="#ee6f93"><path d="M8 5v14l11-7z"/></svg></span><span class="reel-dur" hidden></span><span class="reel-cap"></span>';
      $('img', b).src = v.poster || '';
      $('.reel-cap', b).textContent = v.caption || '';
      if (v.start != null && v.end != null) { const d = $('.reel-dur', b); d.textContent = fmt(v.end - v.start); d.hidden = false; }
      b.addEventListener('click', () => viewer.open(i));
      reel.appendChild(b);
    });
  }

  const viewer = (() => {
    const box = $('#viewer'), vid = $('#viewerVideo'), bars = $('#viewerBars');
    let idx = 0, song = null, raf = 0, lastFocus = null;
    const V = () => C.videos || [];
    function stopSong() {
      if (!song) return;
      const s = song; song = null;
      const fade = () => { s.volume = Math.max(0, s.volume - .08); if (s.volume > 0) setTimeout(fade, 40); else s.pause(); };
      fade();
    }
    function load(i) {
      idx = (i + V().length) % V().length;
      const v = V()[idx];
      stopSong();
      box.classList.remove('paused');
      $$('i', bars).forEach((el, k) => { el.classList.toggle('done', k < idx); $('b', el).style.width = k < idx ? '100%' : '0'; });
      $('#viewerCap').textContent = v.caption || '';
      vid.poster = v.poster || '';
      vid.src = v.src;
      vid.volume = v.videoVolume != null ? v.videoVolume : (v.music ? .25 : 1);
      vid.muted = vid.volume === 0;
      const start = v.start || 0;
      if (start) vid.addEventListener('loadedmetadata', () => { vid.currentTime = start; }, { once: true });
      // play() must run inside the tap itself so phones allow sound
      vid.play().catch(() => box.classList.add('paused'));
      if (v.music) {
        song = new Audio(v.music); song.loop = true; song.volume = 0;
        const s = song;
        s.addEventListener('loadedmetadata', () => { if (v.musicStart) s.currentTime = v.musicStart; }, { once: true });
        s.play().then(() => { const up = () => { if (song !== s) return; s.volume = Math.min(.8, s.volume + .05); if (s.volume < .8) setTimeout(up, 60); }; up(); }).catch(() => {});
      }
    }
    function tick() {
      const v = V()[idx];
      if (v && vid.duration) {
        const start = v.start || 0, end = Math.min(v.end || vid.duration, vid.duration);
        const p = Math.max(0, Math.min(1, (vid.currentTime - start) / (end - start)));
        const bar = $$('i', bars)[idx]; if (bar) $('b', bar).style.width = `${p * 100}%`;
        if (v.end && vid.currentTime >= v.end) next();
      }
      raf = requestAnimationFrame(tick);
    }
    function next() { if (idx >= V().length - 1) close(); else load(idx + 1); }
    function open(i) {
      lastFocus = document.activeElement;
      bars.innerHTML = V().map(() => '<i><b></b></i>').join('');
      box.hidden = false;
      music.duck(true);
      load(i);
      cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
      $('#viewerClose').focus();
    }
    function close() {
      cancelAnimationFrame(raf);
      vid.pause(); vid.removeAttribute('src'); vid.load();
      stopSong();
      box.hidden = true;
      music.duck(false);
      lastFocus?.focus({ preventScroll: true });
    }
    vid.addEventListener('ended', next);
    $('#viewerClose').addEventListener('click', close);
    $('#viewerNext').addEventListener('click', next);
    $('#viewerPrev').addEventListener('click', () => { if (vid.currentTime - (V()[idx].start || 0) > 2) load(idx); else load(Math.max(0, idx - 1)); });
    $('#viewerMid').addEventListener('click', () => {
      if (vid.paused) { vid.play().catch(() => {}); song?.play().catch(() => {}); box.classList.remove('paused'); }
      else { vid.pause(); song?.pause(); box.classList.add('paused'); }
    });
    document.addEventListener('keydown', (e) => {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') load(Math.max(0, idx - 1));
    });
    return { open, close, isOpen: () => !box.hidden };
  })();

  function buildTimeline(io) {
    const list = $('#timeline');
    (C.story || []).forEach((s) => {
      const li = document.createElement('li'); li.className = 'tl-item';
      li.innerHTML = '<div class="tl-when"></div><div class="tl-title"></div><p class="tl-text"></p>';
      $('.tl-when', li).textContent = s.when; $('.tl-title', li).textContent = s.title; $('.tl-text', li).textContent = s.text;
      if (s.photo) {
        const img = document.createElement('img'); img.className = 'tl-photo'; img.src = s.photo; img.alt = s.title; img.loading = 'lazy';
        img.addEventListener('click', () => openLight(s.photo, s.title));
        li.appendChild(img);
      }
      list.appendChild(li); io.observe(li);
    });
    if (!list.children.length) $('#sec-story').hidden = true;
  }

  function buildWrapped() {
    const W = C.wrapped || [];
    if (!W.length) { $('#sec-wrapped').hidden = true; return; }
    const colors = ['#ffe1e9', '#ece5ff', '#fff1c7', '#dff6ec', '#dcedff'];
    const bars = $('#wrapBars'); bars.innerHTML = W.map(() => '<i></i>').join('');
    let i = 0;
    const card = $('#wrapCard');
    const show = () => {
      const w = W[i];
      $('#wrapNum').textContent = `${String(i + 1).padStart(2, '0')} / ${String(W.length).padStart(2, '0')}`;
      $('#wrapLabel').textContent = w.label; $('#wrapValue').textContent = w.value; $('#wrapNote').textContent = w.note || '';
      card.style.setProperty('--bgc', colors[i % colors.length]);
      $$('i', bars).forEach((b, k) => b.classList.toggle('on', k <= i));
    };
    card.addEventListener('click', () => {
      i = (i + 1) % W.length;
      card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
      setTimeout(show, 220);
      if (i === W.length - 1) setTimeout(() => { const r = card.getBoundingClientRect(); fx.burst(r.left + r.width / 2, r.top + r.height / 3, 50); }, 300);
    });
    show();
  }

  function buildWishes() {
    const W = C.wishes || [];
    if (!W.length) { $('#sec-wishes').hidden = true; return; }
    let i = 0;
    const card = $('#wishCard');
    const set = () => {
      const n = String(i + 1).padStart(2, '0');
      $('#wishIdx').textContent = n; $('#wishIdx2').textContent = n; $('#wishText').textContent = W[i];
      $('#wishCount').textContent = `${i + 1} / ${W.length}`;
    };
    card.addEventListener('click', () => card.classList.toggle('flipped'));
    const move = (d) => {
      if (card.classList.contains('flipped')) { card.classList.remove('flipped'); setTimeout(() => { i = (i + d + W.length) % W.length; set(); }, 400); }
      else { i = (i + d + W.length) % W.length; set(); }
    };
    $('#nextWish').addEventListener('click', () => move(1));
    $('#prevWish').addEventListener('click', () => move(-1));
    set();
  }

  function buildOpenWhen() {
    const grid = $('#openWhenGrid');
    const colors = ['#ffe1e9', '#ece5ff', '#fff1c7', '#dff6ec'];
    (C.openWhen || []).forEach((ow, i) => {
      const b = document.createElement('button');
      b.className = 'ow-card'; b.style.background = colors[i % colors.length];
      b.innerHTML = `<span class="ow-seal">${HEART}</span><span></span>`;
      b.lastChild.textContent = ow.title;
      b.addEventListener('click', () => { b.classList.add('opened'); openModal(ow.title, ow.message); });
      grid.appendChild(b);
    });
    if (!grid.children.length) $('#sec-openwhen').hidden = true;
  }

  function buildJar() {
    const R = C.reasons || [];
    if (!R.length) { $('#sec-reasons').hidden = true; return; }
    let left = R.map((_, i) => i);
    const hearts = $('#jarHearts');
    const colors = ['#ee6f93', '#f9b8c9', '#cdbcff', '#ff9fb8', '#9b84e8'];
    const render = () => {
      hearts.innerHTML = left.map((_, k) => `<span style="color:${colors[k % colors.length]}">${HEART}</span>`).join('');
      $('#jarCount').textContent = left.length ? `${left.length} reasons left in the jar` : 'The jar is empty… but the reasons never end.';
    };
    $('#jarBtn').addEventListener('click', () => {
      const jar = $('#jarBtn'); jar.classList.remove('bump'); void jar.offsetWidth; jar.classList.add('bump');
      if (!left.length) { left = R.map((_, i) => i); render(); openModal('Refilled!', 'I found more reasons. I always will. 💛'); return; }
      const k = Math.floor(Math.random() * left.length);
      const idx = left.splice(k, 1)[0];
      render();
      openModal(`Reason #${R.length - left.length}`, R[idx]);
    });
    render();
  }

  function buildQuiz() {
    const Q = C.quiz || [];
    const box = $('#quiz');
    if (!Q.length) { $('#sec-quiz').hidden = true; return; }
    let i = 0, score = 0, locked = false;
    const rightLines = ['Correct! You know me too well 😼', 'Yesss! 🎉', 'Of course you knew that.', 'Bestie level: expert'];
    function render() {
      locked = false;
      const q = Q[i];
      box.innerHTML = `<div class="quiz-top"><span>Question ${i + 1} of ${Q.length}</span><span>Score: ${score}</span></div><p class="quiz-q"></p><div class="quiz-opts"></div><p class="quiz-feedback" aria-live="polite"></p>`;
      $('.quiz-q', box).textContent = q.q;
      q.options.forEach((o, k) => {
        const b = document.createElement('button'); b.className = 'quiz-opt';
        b.innerHTML = `<b>${'ABCD'[k] || k + 1}</b><span></span>`; b.lastChild.textContent = o;
        b.addEventListener('click', () => answer(k, b));
        $('.quiz-opts', box).appendChild(b);
      });
    }
    function answer(k, b) {
      if (locked) return; locked = true;
      const q = Q[i], fb = $('.quiz-feedback', box), opts = $$('.quiz-opt', box);
      if (k === q.answer) { score++; b.classList.add('right'); fb.textContent = pick(rightLines); const r = b.getBoundingClientRect(); fx.burst(r.left + r.width / 2, r.top, 25); }
      else { b.classList.add('wrong'); opts[q.answer]?.classList.add('right'); fb.textContent = `Nope! It was "${q.options[q.answer]}" 😹`; }
      setTimeout(() => { i++; i < Q.length ? render() : end(); }, 1500);
    }
    function end() {
      const ratio = score / Q.length;
      const line = ratio === 1 ? 'Perfect score! Nobody knows me like you do.' : ratio >= .5 ? 'Pretty good! You definitely know me.' : 'Hmm… we need more time together. Lots more. 😼';
      box.innerHTML = `<div class="quiz-end"><div class="sticker">${catSVG(ratio >= .5 ? ['hat', 'heart'] : ['hat'])}</div><p class="quiz-score">${score} / ${Q.length}</p><p class="quiz-feedback"></p><button class="btn ghost">Play again</button></div>`;
      $('.quiz-feedback', box).textContent = line;
      $('.btn', box).addEventListener('click', () => { i = 0; score = 0; render(); });
      if (ratio >= .5) fx.cannons();
    }
    render();
  }

  function buildGifts() {
    const row = $('#giftRow');
    const colors = ['#ee6f93', '#9b84e8', '#7cc8ad'];
    (C.gifts || []).forEach((g, i) => {
      const b = document.createElement('button');
      b.className = 'gift'; b.style.setProperty('--c', colors[i % colors.length]);
      b.innerHTML = '<span class="g-box"></span><span class="g-lid"></span><span class="g-bow"></span><span class="g-label"></span>';
      $('.g-label', b).textContent = g.label;
      b.addEventListener('click', () => {
        b.classList.remove('shake-it'); void b.offsetWidth; b.classList.add('shake-it');
        setTimeout(() => {
          b.classList.add('opened');
          const r = b.getBoundingClientRect(); fx.burst(r.left + r.width / 2, r.top + 30, 35);
          setTimeout(() => openModal(g.label, g.message), 350);
        }, 500);
      });
      row.appendChild(b);
    });
    $('#scratchOpen').addEventListener('click', openScratch);
  }

  function openScratch() {
    const wrap = document.createElement('div');
    wrap.innerHTML = '<div class="scratch"><p></p><canvas></canvas></div><p class="small muted" style="font-family:var(--f-body);margin-top:10px">Use your finger to scratch</p>';
    $('p', wrap).textContent = C.scratch.reveal;
    openModal(C.scratch.title, wrap);
    const cv = $('canvas', wrap), box = $('.scratch', wrap);
    const r = box.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = r.width * dpr; cv.height = r.height * dpr;
    const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
    const g = ctx.createLinearGradient(0, 0, r.width, r.height);
    g.addColorStop(0, '#d9ccff'); g.addColorStop(.5, '#f9b8c9'); g.addColorStop(1, '#ffe08a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, r.width, r.height);
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.arc(rand(0, r.width), rand(0, r.height), rand(1, 3), 0, 6.28); ctx.fill(); }
    ctx.fillStyle = '#fff'; ctx.font = '800 20px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('Scratch here ✨', r.width / 2, r.height / 2);
    ctx.globalCompositeOperation = 'destination-out';
    let down = false, revealed = false, strokes = 0;
    const scratchAt = (e) => {
      const b = cv.getBoundingClientRect();
      ctx.beginPath(); ctx.arc(e.clientX - b.left, e.clientY - b.top, 22, 0, 6.28); ctx.fill();
      if (++strokes % 8 === 0) check();
    };
    const check = () => {
      if (revealed) return;
      const d = ctx.getImageData(0, 0, cv.width, cv.height).data;
      let clear = 0; for (let i = 3; i < d.length; i += 32) if (d[i] === 0) clear++;
      if (clear / (d.length / 32) > .5) {
        revealed = true; cv.style.opacity = '0'; setTimeout(() => cv.remove(), 600);
        fx.cannons();
      }
    };
    cv.addEventListener('pointerdown', (e) => { down = true; cv.setPointerCapture(e.pointerId); scratchAt(e); });
    cv.addEventListener('pointermove', (e) => { if (down) scratchAt(e); });
    cv.addEventListener('pointerup', () => { down = false; check(); });
  }

  function buildPoster() {
    $('#posterImg').src = C.card.photo;
    $('#flipCard').addEventListener('click', () => $('#flipCard').classList.toggle('flipped'));
    $('#saveCard').addEventListener('click', savePoster);
  }
  async function savePoster() {
    const msg = $('#saveMsg');
    msg.textContent = 'Making your poster…';
    try {
      await Promise.all(['600 64px Fraunces', '700 150px Caveat', '800 34px Nunito'].map((f) => document.fonts.load(f).catch(() => {})));
      const img = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = C.card.photo; });
      const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const c = cv.getContext('2d');
      const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#fff6ef'); g.addColorStop(1, '#ffe1e9');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      const fx0 = 70, fy0 = 70, fw = W - 140, fh = 960, rr = 36;
      c.save(); c.beginPath(); c.roundRect ? c.roundRect(fx0, fy0, fw, fh, rr) : c.rect(fx0, fy0, fw, fh); c.clip();
      const sc = Math.max(fw / img.width, fh / img.height), iw = img.width * sc, ih = img.height * sc;
      c.drawImage(img, fx0 + (fw - iw) / 2, fy0 + (fh - ih) / 2, iw, ih); c.restore();
      c.textAlign = 'center'; c.fillStyle = '#4a3a4f';
      c.font = '600 64px Fraunces, Georgia, serif'; c.fillText(C.card.frontLine, W / 2, 1125);
      c.fillStyle = '#ee6f93'; c.font = '700 150px Caveat, cursive'; c.fillText(C.name, W / 2, 1255);
      c.fillStyle = '#7f6c83'; c.font = '800 34px Nunito, sans-serif'; c.fillText(C.birthdayText, W / 2, 1310);
      const blob = await new Promise((res) => cv.toBlob(res, 'image/png'));
      const file = new File([blob], `Happy-Birthday-${C.name}.png`, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: `Happy Birthday ${C.name}` }).catch(() => {});
        msg.textContent = '';
      } else {
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name;
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        msg.textContent = 'Saved! Check your downloads.';
      }
    } catch (err) {
      msg.textContent = 'Couldn’t save the poster here — try taking a screenshot instead.';
    }
  }

  /* ---------- finale ---------- */
  let fwRAF = 0;
  hooks.finale = () => {
    if (C.whatsappNumber) {
      const wa = $('#waBtn');
      wa.href = `https://wa.me/${C.whatsappNumber}?text=${encodeURIComponent(C.whatsappMessage || '')}`;
      wa.hidden = false;
    }
    startFireworks();
    setTimeout(() => fx.rain(2500), 1200);
  };
  hooks.leave_finale = () => cancelAnimationFrame(fwRAF);
  $('#replayBtn').addEventListener('click', () => go('world'));
  function startFireworks() {
    const cv = $('#fireworks'), c = cv.getContext('2d');
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const resize = () => { cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize();
    const W = () => cv.clientWidth, H = () => cv.clientHeight;
    let rockets = [], sparks = [], nextAt = 0;
    const COLORS = ['#ff8fb1', '#ffd36e', '#a6e5cd', '#cdbcff', '#9fd3ff', '#ffffff', '#ff6f91'];
    const loop = (t) => {
      c.clearRect(0, 0, W(), H());
      if (t > nextAt) {
        rockets.push({ x: rand(W() * .15, W() * .85), y: H() + 10, vy: -rand(8, 11), ty: rand(H() * .12, H() * .45), c: pick(COLORS) });
        nextAt = t + rand(reduceMotion ? 1600 : 450, reduceMotion ? 2400 : 1000);
      }
      rockets = rockets.filter((r) => {
        r.y += r.vy; r.vy *= .99;
        c.fillStyle = r.c; c.beginPath(); c.arc(r.x, r.y, 2.4, 0, 6.28); c.fill();
        if (r.y <= r.ty || r.vy > -1.5) {
          const n = reduceMotion ? 24 : 56, heart = Math.random() < .3;
          for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2;
            let vx, vy;
            if (heart) { const s = .3; vx = 16 * Math.pow(Math.sin(a), 3) * s; vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s; }
            else { const v = rand(2, 5.5); vx = Math.cos(a) * v; vy = Math.sin(a) * v; }
            sparks.push({ x: r.x, y: r.y, px: r.x, py: r.y, vx, vy, life: 0, max: rand(55, 85), c: Math.random() < .8 ? r.c : pick(COLORS) });
          }
          return false;
        }
        return true;
      });
      sparks = sparks.filter((s) => {
        s.px = s.x; s.py = s.y; s.vx *= .975; s.vy = s.vy * .975 + .04; s.x += s.vx; s.y += s.vy; s.life++;
        c.globalAlpha = Math.max(0, 1 - s.life / s.max);
        c.strokeStyle = s.c; c.lineWidth = 2.8; c.beginPath(); c.moveTo(s.px, s.py); c.lineTo(s.x, s.y); c.stroke();
        c.globalAlpha = 1;
        return s.life < s.max;
      });
      fwRAF = requestAnimationFrame(loop);
    };
    cancelAnimationFrame(fwRAF);
    fwRAF = requestAnimationFrame(loop);
  }

  /* ---------------- start ---------------- */
  const jump = params.get('scene');
  if (jump && $(`#s-${jump}`)) go(jump);
  else if (!params.has('preview') && Date.now() < unlockTime) go('countdown');
  else go('gate');
})();
