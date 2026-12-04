/* =========================================================================
   FAZ 2 — 2.5D CANLI XUANHUANG KITA HARİTASI & TARİKAT/MAĞARA DİORAMASI
   ========================================================================= */

const Map25DEngine = (() => {
  let canvas = null;
  let ctx = null;
  let rafId = null;
  let mode = '25d'; // '25d' | 'classic'
  let camX = 0;
  let camY = 0;
  let zoom = 1.0;
  let dragging = false;
  let dragMoved = false;
  let lastX = 0;
  let lastY = 0;
  let hoverLocId = null;
  let time = 0;
  let hitNodes = [];

  const CLOUDS = Array.from({ length: 14 }, (_, i) => ({
    x: (i * 97) % 1000,
    y: 45 + ((i * 63) % 490),
    r: 42 + (i % 4) * 24,
    speed: 0.08 + (i % 5) * 0.035,
    alpha: 0.045 + (i % 3) * 0.02
  }));

  const LEY_LINKS = [
    ['jade_lotus_valley', 'jade_moon_palace'],
    ['jade_lotus_valley', 'broken_sword_town'],
    ['jade_lotus_valley', 'crimson_sect'],
    ['crimson_sect', 'jade_cave'],
    ['broken_sword_town', 'bone_valley'],
    ['jade_cave', 'iron_hammer_citadel'],
    ['bone_valley', 'silver_lotus_marsh'],
    ['silver_lotus_marsh', 'flame_alchemy_ruin'],
    ['flame_alchemy_ruin', 'thousand_year_forest'],
    ['iron_hammer_citadel', 'sky_sword_peak'],
    ['iron_hammer_citadel', 'central_immortal_city'],
    ['sky_sword_peak', 'northern_ice_ruin'],
    ['sky_sword_peak', 'central_immortal_city'],
    ['central_immortal_city', 'crimson_dragon_abyss'],
    ['central_immortal_city', 'dark_moon_capital'],
    ['dark_moon_capital', 'immortal_mist_isle'],
    ['immortal_mist_isle', 'star_palace_heaven']
  ];

  const DOMAIN_COLORS = {
    'Güneybatı Ölümlü Sınırı': '#2dd4bf',
    'Güney Alev & Ruh Ormanı': '#fb7185',
    'Merkez Ölümsüz İmparatorluğu': '#fbbf24',
    'Kuzey Buz & Ejderha Diyarı': '#38bdf8',
    'Doğu Karanlık Ay & Göksel Adalar': '#c084fc'
  };

  function project(x, y, w, h) {
    // 2.5D tilted perspective projection around map center (500, 290)
    const nx = (x - 500) / 500;
    const ny = (y - 290) / 290;
    const persp = 1 + ny * 0.22;
    const sx = w * 0.5 + (nx * w * 0.46 * persp + camX) * zoom;
    const sy = h * 0.52 + (ny * h * 0.39 + camY) * zoom;
    return { x: sx, y: sy, scale: persp * zoom };
  }

  function getActiveAuraColor() {
    try {
      if (typeof getActiveCosmeticColors === 'function') {
        const c = getActiveCosmeticColors();
        if (c && c.aura && c.aura.color) return c.aura.color;
      }
    } catch (_) {}
    return '#2dd4bf';
  }

  function hasOpenSecretRealm() {
    if (typeof G === 'undefined' || !G || typeof SECRET_REALMS_CATALOG === 'undefined') return [];
    const yr = G.year || 1;
    const last = G.secretRealmLast || {};
    return SECRET_REALMS_CATALOG.filter(sr => {
      const prev = last[sr.id] || -999;
      return (yr - prev) >= sr.cooldown && G.realmIdx >= sr.minRealm && G.realmIdx <= sr.maxRealm;
    });
  }

  function drawMountain(x, y, s, colorTop, colorBase) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x - 28 * s, y + 10 * s);
    ctx.lineTo(x - 6 * s, y - 24 * s);
    ctx.lineTo(x + 8 * s, y - 12 * s);
    ctx.lineTo(x + 26 * s, y + 10 * s);
    ctx.closePath();
    const grad = ctx.createLinearGradient(x, y - 24 * s, x, y + 10 * s);
    grad.addColorStop(0, colorTop);
    grad.addColorStop(1, colorBase);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  function draw() {
    if (!canvas || !ctx || mode !== '25d') return;
    const tab = document.getElementById('tab-travel');
    if (tab && tab.classList.contains('hidden')) {
      rafId = requestAnimationFrame(draw);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, rect.width || 800);
    const h = Math.max(260, rect.height || 440);
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    time += 0.018;

    // Deep Xuanxia sea background
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, w * 0.7);
    bg.addColorStop(0, '#0f1b30');
    bg.addColorStop(0.6, '#080e1c');
    bg.addColorStop(1, '#04060c');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle 2.5D grid lines on sea
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.05)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx <= 1000; gx += 100) {
      const p1 = project(gx, 20, w, h);
      const p2 = project(gx, 560, w, h);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
    for (let gy = 60; gy <= 540; gy += 80) {
      const p1 = project(20, gy, w, h);
      const p2 = project(980, gy, w, h);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }

    // Floating continent slab (3D cliff thickness + top surface)
    const poly = [
      [70, 210], [180, 130], [340, 115], [560, 100], [720, 125],
      [810, 220], [785, 365], [735, 485], [540, 505], [310, 525],
      [135, 485], [65, 390]
    ];
    // Cliff shadow
    ctx.beginPath();
    poly.forEach(([px, py], i) => {
      const p = project(px, py, w, h);
      if (i === 0) ctx.moveTo(p.x, p.y + 18 * zoom);
      else ctx.lineTo(p.x, p.y + 18 * zoom);
    });
    ctx.closePath();
    ctx.fillStyle = '#05070e';
    ctx.fill();

    // Cliff rim (2.5D depth)
    ctx.beginPath();
    poly.forEach(([px, py], i) => {
      const p = project(px, py, w, h);
      if (i === 0) ctx.moveTo(p.x, p.y + 10 * zoom);
      else ctx.lineTo(p.x, p.y + 10 * zoom);
    });
    ctx.closePath();
    ctx.fillStyle = '#1b2234';
    ctx.fill();

    // Continent top surface
    ctx.beginPath();
    poly.forEach(([px, py], i) => {
      const p = project(px, py, w, h);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    const contGrad = ctx.createLinearGradient(0, h * 0.15, w, h * 0.85);
    contGrad.addColorStop(0, '#16283a');
    contGrad.addColorStop(0.45, '#1e212e');
    contGrad.addColorStop(0.75, '#261a24');
    contGrad.addColorStop(1, '#1b1429');
    ctx.fillStyle = contGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(212, 163, 83, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Floating Celestial Isle (East-North-East)
    const isle = project(882, 125, w, h);
    const bob = Math.sin(time * 1.5) * 4 * zoom;
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(isle.x, isle.y + 20 * zoom, 52 * zoom, 16 * zoom, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(isle.x, isle.y + bob, 58 * zoom, 26 * zoom, -0.15, 0, Math.PI * 2);
    const isleGrad = ctx.createRadialGradient(isle.x, isle.y + bob, 5, isle.x, isle.y + bob, 58 * zoom);
    isleGrad.addColorStop(0, '#423217');
    isleGrad.addColorStop(1, '#1c243a');
    ctx.fillStyle = isleGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.restore();

    // Decorative 2.5D Mountain Peaks
    const peaks = [
      [215, 225, '#334155', '#151c28'],
      [445, 250, '#473c2e', '#1c191f'],
      [615, 195, '#4c1d24', '#1d121a'],
      [340, 395, '#1e3a3a', '#111b22'],
      [670, 360, '#3b2048', '#171124']
    ];
    peaks.forEach(([mx, my, ct, cb]) => {
      const mp = project(mx, my, w, h);
      drawMountain(mp.x, mp.y, mp.scale * 0.85, ct, cb);
    });

    // Shimmering Spirit River
    ctx.save();
    ctx.beginPath();
    [[260, 170], [340, 270], [420, 380], [430, 475]].forEach(([rx, ry], idx) => {
      const rp = project(rx, ry, w, h);
      if (idx === 0) ctx.moveTo(rp.x, rp.y);
      else ctx.lineTo(rp.x, rp.y);
    });
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.25)';
    ctx.lineWidth = 4 * zoom;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    // Glowing Qi Ley Lines between LOCATIONS
    if (typeof MAP_COORDS !== 'undefined') {
      LEY_LINKS.forEach(([a, b]) => {
        const ca = MAP_COORDS[a];
        const cb = MAP_COORDS[b];
        if (!ca || !cb) return;
        const pa = project(ca.x, ca.y, w, h);
        const pb = project(cb.x, cb.y, w, h);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = 'rgba(212, 163, 83, 0.22)';
        ctx.lineWidth = 1.2 * zoom;
        ctx.setLineDash([4, 5]);
        ctx.lineDashOffset = -time * 12;
        ctx.stroke();
        ctx.restore();
      });
    }

    // Secret Realm Portals (if any open)
    const openRealms = hasOpenSecretRealm();
    openRealms.forEach((sr, idx) => {
      const px = 310 + idx * 140;
      const py = 260 + (idx % 2) * 110;
      const pp = project(px, py, w, h);
      ctx.save();
      const pulse = 14 + Math.sin(time * 4 + idx) * 4;
      const g = ctx.createRadialGradient(pp.x, pp.y, 2, pp.x, pp.y, pulse * zoom);
      g.addColorStop(0, 'rgba(192, 132, 252, 0.95)');
      g.addColorStop(0.5, 'rgba(168, 85, 247, 0.45)');
      g.addColorStop(1, 'rgba(168, 85, 247, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(pp.x, pp.y, pulse * zoom, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e9d5ff';
      ctx.font = `bold ${Math.max(9, Math.round(10 * zoom))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(`✦ ${sr.name}`, pp.x, pp.y - 14 * zoom);
      ctx.restore();
    });

    // Location Pins
    hitNodes = [];
    const auraColor = getActiveAuraColor();
    if (typeof LOCATIONS !== 'undefined' && typeof MAP_COORDS !== 'undefined' && typeof G !== 'undefined' && G) {
      LOCATIONS.forEach(loc => {
        const c = MAP_COORDS[loc.id];
        if (!c) return;
        const p = project(c.x, c.y, w, h);
        const isCurrent = G.locationId === loc.id;
        const isSelected = typeof selectedMapLocId !== 'undefined' && selectedMapLocId === loc.id;
        const isHover = hoverLocId === loc.id;
        const unlocked = G.realmIdx >= (loc.minRealmIdx || 0);
        const radius = (isCurrent ? 9 : isSelected || isHover ? 7.5 : 5.5) * Math.max(0.85, zoom);

        hitNodes.push({ id: loc.id, x: p.x, y: p.y, r: Math.max(16, radius + 9) });

        // Ground shadow ellipse
        ctx.beginPath();
        ctx.ellipse(p.x, p.y + 4 * zoom, radius * 1.2, radius * 0.45, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fill();

        // Active pulse ring
        if (isCurrent || isSelected) {
          const pr = radius + 6 + Math.sin(time * 3.5) * 3;
          ctx.beginPath();
          ctx.arc(p.x, p.y, pr, 0, Math.PI * 2);
          ctx.strokeStyle = isCurrent ? auraColor : '#fbbf24';
          ctx.lineWidth = 1.8;
          ctx.globalAlpha = 0.7;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        // Pin pillar (2.5D vertical beacon)
        const beaconH = isCurrent ? 18 * zoom : isSelected ? 13 * zoom : 7 * zoom;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x, p.y - beaconH);
        ctx.strokeStyle = isCurrent ? auraColor : unlocked ? '#f59e0b' : '#475569';
        ctx.lineWidth = isCurrent ? 2.5 : 1.5;
        ctx.stroke();

        // Pin orb
        ctx.beginPath();
        ctx.arc(p.x, p.y - beaconH, radius * 0.72, 0, Math.PI * 2);
        ctx.fillStyle = isCurrent ? auraColor : unlocked ? (DOMAIN_COLORS[loc.domain] || '#f59e0b') : '#334155';
        ctx.fill();
        ctx.strokeStyle = isSelected ? '#ffffff' : '#0a0b0e';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Label
        if (zoom >= 0.85 || isCurrent || isSelected || isHover) {
          ctx.font = `${isCurrent || isSelected ? '700' : '500'} ${Math.max(9, Math.round(10.5 * Math.min(1.2, zoom)))}px sans-serif`;
          ctx.textAlign = 'center';
          const label = (isCurrent ? '✦ ' : '') + (c.short || loc.name);
          const tw = ctx.measureText(label).width;
          ctx.fillStyle = 'rgba(9, 11, 16, 0.78)';
          ctx.fillRect(p.x - tw * 0.5 - 4, p.y + 7 * zoom, tw + 8, 14);
          ctx.fillStyle = isCurrent ? '#ccfbf1' : unlocked ? '#fef3c7' : '#64748b';
          ctx.fillText(label, p.x, p.y + 7 * zoom + 10.5);
        }
      });
    }

    // Drifting Xianxia Mist Clouds
    CLOUDS.forEach(cl => {
      cl.x = (cl.x + cl.speed) % 1060;
      const cp = project(cl.x - 30, cl.y, w, h);
      const cg = ctx.createRadialGradient(cp.x, cp.y, 4, cp.x, cp.y, cl.r * zoom);
      cg.addColorStop(0, `rgba(203, 213, 225, ${cl.alpha})`);
      cg.addColorStop(1, 'rgba(203, 213, 225, 0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(cp.x, cp.y, cl.r * zoom, 0, Math.PI * 2);
      ctx.fill();
    });

    rafId = requestAnimationFrame(draw);
  }

  function pickNode(clientX, clientY) {
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    let best = null;
    let bestDist = Infinity;
    for (const n of hitNodes) {
      const d = Math.hypot(n.x - x, n.y - y);
      if (d <= n.r && d < bestDist) {
        best = n;
        bestDist = d;
      }
    }
    return best;
  }

  function setMode(nextMode) {
    mode = nextMode;
    const wrap25d = document.getElementById('world-map-25d-wrap');
    const wrapClassic = document.getElementById('world-map-classic-wrap');
    const btn25d = document.getElementById('btn-map-mode-25d');
    const btnClassic = document.getElementById('btn-map-mode-classic');
    if (wrap25d && wrapClassic) {
      wrap25d.classList.toggle('hidden', mode !== '25d');
      wrapClassic.classList.toggle('hidden', mode === '25d');
    }
    if (btn25d && btnClassic) {
      btn25d.className = mode === '25d'
        ? 'px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-500 text-slate-950 transition'
        : 'px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition';
      btnClassic.className = mode === 'classic'
        ? 'px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-500 text-slate-950 transition'
        : 'px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition';
    }
    if (mode === '25d' && !rafId) {
      rafId = requestAnimationFrame(draw);
    }
  }

  function init() {
    canvas = document.getElementById('world-map-25d-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');

    const startDrag = (cx, cy) => { dragging = true; dragMoved = false; lastX = cx; lastY = cy; };
    const moveDrag = (cx, cy) => {
      if (dragging) {
        const dx = cx - lastX;
        const dy = cy - lastY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved = true;
        camX = Math.max(-240, Math.min(240, camX + dx / zoom));
        camY = Math.max(-160, Math.min(160, camY + dy / zoom));
        lastX = cx;
        lastY = cy;
      } else {
        const node = pickNode(cx, cy);
        hoverLocId = node ? node.id : null;
        canvas.style.cursor = node ? 'pointer' : 'grab';
      }
    };
    const endDrag = (cx, cy) => {
      if (dragging && !dragMoved) {
        const node = pickNode(cx, cy);
        if (node && typeof selectedMapLocId !== 'undefined') {
          selectedMapLocId = node.id;
          if (typeof renderWorldMapSvg === 'function') renderWorldMapSvg();
          if (typeof SoundFX !== 'undefined') SoundFX.click();
        }
      }
      dragging = false;
    };

    canvas.addEventListener('mousedown', e => startDrag(e.clientX, e.clientY));
    window.addEventListener('mousemove', e => { if (dragging || e.target === canvas) moveDrag(e.clientX, e.clientY); });
    window.addEventListener('mouseup', e => { if (dragging) endDrag(e.clientX, e.clientY); });

    canvas.addEventListener('touchstart', e => {
      if (e.touches.length === 1) startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    canvas.addEventListener('touchmove', e => {
      if (dragging && e.touches.length === 1) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    canvas.addEventListener('touchend', e => {
      const t = e.changedTouches[0];
      if (t) endDrag(t.clientX, t.clientY);
    });

    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      zoom = Math.max(0.75, Math.min(2.1, zoom + (e.deltaY < 0 ? 0.12 : -0.12)));
    }, { passive: false });

    document.getElementById('btn-map-mode-25d')?.addEventListener('click', () => setMode('25d'));
    document.getElementById('btn-map-mode-classic')?.addEventListener('click', () => setMode('classic'));
    document.getElementById('btn-map-zoom-in')?.addEventListener('click', () => { zoom = Math.min(2.1, zoom + 0.2); });
    document.getElementById('btn-map-zoom-out')?.addEventListener('click', () => { zoom = Math.max(0.75, zoom - 0.2); });
    document.getElementById('btn-map-reset')?.addEventListener('click', () => { camX = 0; camY = 0; zoom = 1.0; });

    setMode('25d');
  }

  return { init, setMode };
})();

/* -------------------------------------------------------------------------
   2.5D TARİKAT & MAĞARA MALİKÂNESİ DİORAMASI
   ------------------------------------------------------------------------- */
const SectDioramaEngine = (() => {
  let canvas = null;
  let ctx = null;
  let time = 0;
  let skyTheme = 'spirit'; // 'spirit' | 'night' | 'blood'

  const SKY_PALETTES = {
    spirit: { top: '#0c1c2c', mid: '#14293d', bot: '#09111c', accent: '#2dd4bf', label: 'Yeşim Sisi' },
    night:  { top: '#070812', mid: '#141530', bot: '#06070d', accent: '#c084fc', label: 'Yıldız Gecesi' },
    blood:  { top: '#1c080f', mid: '#32101a', bot: '#0c0508', accent: '#fb7185', label: 'Kanlı Ay' }
  };

  function drawIsoBlock(cx, cy, w, d, h, topCol, leftCol, rightCol) {
    // Top face
    ctx.beginPath();
    ctx.moveTo(cx, cy - h);
    ctx.lineTo(cx + w, cy + d * 0.5 - h);
    ctx.lineTo(cx, cy + d - h);
    ctx.lineTo(cx - w, cy + d * 0.5 - h);
    ctx.closePath();
    ctx.fillStyle = topCol;
    ctx.fill();
    // Left face
    ctx.beginPath();
    ctx.moveTo(cx - w, cy + d * 0.5 - h);
    ctx.lineTo(cx, cy + d - h);
    ctx.lineTo(cx, cy + d);
    ctx.lineTo(cx - w, cy + d * 0.5);
    ctx.closePath();
    ctx.fillStyle = leftCol;
    ctx.fill();
    // Right face
    ctx.beginPath();
    ctx.moveTo(cx + w, cy + d * 0.5 - h);
    ctx.lineTo(cx, cy + d - h);
    ctx.lineTo(cx, cy + d);
    ctx.lineTo(cx + w, cy + d * 0.5);
    ctx.closePath();
    ctx.fillStyle = rightCol;
    ctx.fill();
  }

  function drawPagoda(cx, cy, scale, accent) {
    const s = scale;
    // Base hall
    drawIsoBlock(cx, cy, 34 * s, 26 * s, 24 * s, '#272c3d', '#1a1e2c', '#121520');
    // Curved Xianxia roof tiers
    for (let tier = 0; tier < 2; tier++) {
      const ty = cy - 22 * s - tier * 16 * s;
      const rw = (42 - tier * 11) * s;
      ctx.beginPath();
      ctx.moveTo(cx, ty - 14 * s);
      ctx.lineTo(cx + rw, ty + 4 * s);
      ctx.lineTo(cx, ty + 14 * s);
      ctx.lineTo(cx - rw, ty + 4 * s);
      ctx.closePath();
      ctx.fillStyle = tier === 0 ? '#1f2937' : '#312e47';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    // Glowing door
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.75 + Math.sin(time * 3) * 0.2;
    ctx.fillRect(cx - 4 * s, cy + 4 * s, 8 * s, 12 * s);
    ctx.globalAlpha = 1;
  }

  function draw() {
    if (!canvas || !ctx) return;
    const tab = document.getElementById('tab-sect');
    if (tab && tab.classList.contains('hidden')) {
      requestAnimationFrame(draw);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, rect.width || 680);
    const h = Math.max(200, rect.height || 235);
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    time += 0.02;

    const pal = SKY_PALETTES[skyTheme] || SKY_PALETTES.spirit;
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, pal.top);
    grad.addColorStop(0.55, pal.mid);
    grad.addColorStop(1, pal.bot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Moon / Celestial Orb
    ctx.save();
    const mx = w * 0.82;
    const my = h * 0.24;
    const mg = ctx.createRadialGradient(mx, my, 4, mx, my, 42);
    mg.addColorStop(0, skyTheme === 'blood' ? '#fda4af' : '#fef3c7');
    mg.addColorStop(0.4, pal.accent + '66');
    mg.addColorStop(1, 'transparent');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(mx, my, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Read real game state G
    const cave = (typeof G !== 'undefined' && G && G.cave) ? G.cave : { qiLevel: 1, gardenLevel: 1, defenseLevel: 1 };
    const qiLv = cave.qiLevel || 1;
    const gardenLv = cave.gardenLevel || 1;
    const defLv = cave.defenseLevel || 1;
    const hasSect = typeof G !== 'undefined' && G && G.sect && G.sect.name;
    const servantsCount = (typeof G !== 'undefined' && G && Array.isArray(G.servants)) ? G.servants.length : 0;

    let auraCol = pal.accent;
    try {
      if (typeof getActiveCosmeticColors === 'function') {
        const c = getActiveCosmeticColors();
        if (c && c.aura && c.aura.color) auraCol = c.aura.color;
      }
    } catch (_) {}

    const cx = w * 0.5;
    const cy = h * 0.58 + Math.sin(time * 1.1) * 3;

    // Floating Jade Peak Island (inverted mountain cone + platform)
    ctx.beginPath();
    ctx.moveTo(cx - 170, cy + 8);
    ctx.lineTo(cx, cy + 92);
    ctx.lineTo(cx + 170, cy + 8);
    ctx.closePath();
    const rockGrad = ctx.createLinearGradient(cx, cy, cx, cy + 92);
    rockGrad.addColorStop(0, '#1e293b');
    rockGrad.addColorStop(1, '#090d16');
    ctx.fillStyle = rockGrad;
    ctx.fill();

    // Top Jade Terrace
    ctx.beginPath();
    ctx.ellipse(cx, cy + 6, 172, 46, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#14202c';
    ctx.fill();
    ctx.strokeStyle = auraCol + '77';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Rotating Qi Formation Ring on terrace
    ctx.save();
    ctx.translate(cx, cy + 6);
    ctx.scale(1, 0.28);
    ctx.rotate(time * (0.4 + qiLv * 0.12));
    ctx.beginPath();
    ctx.arc(0, 0, 125, 0, Math.PI * 2);
    ctx.strokeStyle = auraCol;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([12, 10]);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 95, 0, Math.PI * 2);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 8]);
    ctx.stroke();
    ctx.restore();

    // Spirit Herb Garden (Left side)
    drawIsoBlock(cx - 96, cy + 6, 36, 20, 6, '#14332a', '#0c211b', '#0a1915');
    for (let i = 0; i < Math.min(7, gardenLv + 2); i++) {
      const hx = cx - 115 + (i % 4) * 13;
      const hy = cy - 2 + Math.floor(i / 4) * 9;
      ctx.beginPath();
      ctx.arc(hx, hy - Math.sin(time * 2 + i) * 1.5, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? '#34d399' : '#fde047';
      ctx.fill();
    }

    // Main Cave Abode / Sect Pagoda (Center)
    drawPagoda(cx, cy - 4, hasSect ? 1.12 : 0.92, auraCol);

    // Alchemy Furnace / Formation Pillar (Right side)
    drawIsoBlock(cx + 92, cy + 4, 24, 16, 16 + defLv * 3, '#334155', '#1e293b', '#0f172a');
    ctx.beginPath();
    ctx.arc(cx + 92, cy - 14 - defLv * 3 + Math.sin(time * 3) * 3, 5 + defLv * 0.6, 0, Math.PI * 2);
    ctx.fillStyle = auraCol;
    ctx.fill();

    // Patrolling Servants (tiny golden spirit wisps)
    for (let s = 0; s < Math.min(6, servantsCount); s++) {
      const ang = time * 0.7 + s * (Math.PI * 2 / Math.max(1, servantsCount));
      const sx = cx + Math.cos(ang) * 78;
      const sy = cy + 6 + Math.sin(ang) * 20;
      ctx.beginPath();
      ctx.arc(sx, sy, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = '#fde047';
      ctx.fill();
    }

    // HUD Caption inside canvas
    const sectLabel = hasSect ? G.sect.name : 'Bağımsız Mağara Zirvesi';
    const infoEl = document.getElementById('diorama-status-text');
    if (infoEl) {
      infoEl.textContent = `${sectLabel} · Qi Formasyonu Sv.${qiLv} · Bahçe Sv.${gardenLv} · Savunma Sv.${defLv} · Hizmetkar: ${servantsCount}`;
    }

    requestAnimationFrame(draw);
  }

  function init() {
    canvas = document.getElementById('sect-diorama-canvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');
    document.getElementById('btn-diorama-theme')?.addEventListener('click', () => {
      const order = ['spirit', 'night', 'blood'];
      skyTheme = order[(order.indexOf(skyTheme) + 1) % order.length];
      const lbl = document.getElementById('diorama-theme-label');
      if (lbl) lbl.textContent = SKY_PALETTES[skyTheme].label;
    });
    requestAnimationFrame(draw);
  }

  return { init };
})();

window.addEventListener('DOMContentLoaded', () => {
  Map25DEngine.init();
  SectDioramaEngine.init();
});
