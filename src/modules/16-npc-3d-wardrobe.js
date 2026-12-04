/* Karanlık Dao — Modül 16: 10 Tarzlı Naraka Canlı 2.5D + Hibrit Kadın NPC Vitrini (Tam Buton & Gardırop Entegrasyonlu) */
(function () {
  'use strict';

  const STYLES_10 = [
    { id: 'palace_hanfu', era: 'ancient', label: 'Gök Sisi Saray Hanfu', cat: 'Gündelik', img: 'assets/images/npcs/su_ling_palace_hanfu.jpg', qi: '#34d399', desc: 'altın bulut işlemeli zümrüt-yeşim saray hanfusu' },
    { id: 'phoenix_combat', era: 'ancient', label: 'Kızıl Anka Savaş Zırhı', cat: 'Savaş', img: 'assets/images/npcs/su_yan_combat.jpg', qi: '#fb7185', desc: 'kızıl-siyah altın telkari savaş zırhı ve uçan ruh kılıcı' },
    { id: 'frost_training', era: 'ancient', label: 'Buz Kristali İnziva Tuniği', cat: 'Eğitim', img: 'assets/images/npcs/lin_xue_training.jpg', qi: '#7dd3fc', desc: 'gümüş-buz işlemeli hafif eğitim tuniği ve kurdeleli ipek çorap' },
    { id: 'moon_nightwear', era: 'ancient', label: 'Ay Işığı İpek Gecelik', cat: 'Gecelik', img: 'assets/images/npcs/yue_qing_nightwear.jpg', qi: '#bae6fd', desc: 'inci beyazı yarı saydam ay ışığı ipek gecelik ve dantel çorap' },
    { id: 'dark_bride', era: 'ancient', label: 'Karanlık Tarikat Gelinliği', cat: 'Özel', img: 'assets/images/npcs/su_wan_dark_bride.jpg', qi: '#f43f5e', desc: 'kızıl-siyah altın işlemeli karanlık tarikat törensel cüppesi ve tül şal' },
    { id: 'ancient_dudou', era: 'ancient', label: 'Antik İpek Dudou & Sabahlık', cat: 'İç Giyim', img: 'assets/images/npcs/style_ancient_dudou.jpg', qi: '#fda4af', desc: 'şeftali çiçeği nakışlı ipek dudou içlik ve omuz düşümlü tül sabahlık' },
    { id: 'modern_dress', era: 'modern', label: 'Modern Saten Gece Elbisesi', cat: 'Gündelik', img: 'assets/images/npcs/bai_mei_modern_dress.jpg', qi: '#c084fc', desc: 'koyu mor-siyah yırtmaçlı modern saten gece elbisesi ve dantel çorap' },
    { id: 'modern_tactical', era: 'modern', label: 'Modern Taktik Suikastçı', cat: 'Savaş', img: 'assets/images/npcs/ye_qing_modern_tactical.jpg', qi: '#facc15', desc: 'dar siyah-altın modern taktik suikastçı kıyafeti ve enerji bıçağı' },
    { id: 'modern_academy', era: 'modern', label: 'Modern Akademi Kombini', cat: 'Eğitim', img: 'assets/images/npcs/lin_shuang_modern_academy.jpg', qi: '#e2e8f0', desc: 'fildişi kurdeleli bluz, pileli etek ve beyaz ipek dizüstü çorap' },
    { id: 'modern_sleepwear', era: 'modern', label: 'Modern Saten & Dantel Gecelik', cat: 'Gecelik', img: 'assets/images/npcs/style_modern_sleepwear.jpg', qi: '#fbcfe8', desc: 'şampanya pembesi saten sabahlık ve zarif dantel içlik seti' }
  ];

  const NPC_DEFAULTS = {
    yue_qing: { name: 'Azize Yue Qing', title: 'Ay Işığı & Buz', styleId: 'moon_nightwear', mood: 'shy', blush: 45, qi: '#7dd3fc' },
    su_yan: { name: 'Su Yan', title: 'Kızıl Anka Alevi', styleId: 'phoenix_combat', mood: 'angry', blush: 15, qi: '#fb7185' },
    lin_xue: { name: 'Prenses Lin Xue', title: 'Buz Kristali', styleId: 'frost_training', mood: 'shy', blush: 35, qi: '#93c5fd' },
    bai_mei: { name: 'Bai Mei', title: 'Mor Nilüfer', styleId: 'modern_dress', mood: 'happy', blush: 30, qi: '#c084fc' },
    ye_qing: { name: 'Ye Qing', title: 'Gece Yıldızı', styleId: 'modern_tactical', mood: 'neutral', blush: 10, qi: '#facc15' },
    su_ling: { name: 'Kıdemli Abla Su Ling', title: 'Yeşim Sisi', styleId: 'palace_hanfu', mood: 'happy', blush: 20, qi: '#34d399' },
    su_wan: { name: 'Hanımefendi Su Wan', title: 'Altın Şakayık', styleId: 'dark_bride', mood: 'closeup', blush: 40, qi: '#f43f5e' },
    lin_shuang: { name: 'Lin Shuang', title: 'Gümüş Kılıç', styleId: 'modern_academy', mood: 'happy', blush: 25, qi: '#e2e8f0' }
  };

  const MOODS = [
    { id: 'neutral', label: '✨ Doğal Süzülme', desc: 'sakin ve zarif duruşlu' },
    { id: 'shy', label: '😳 Utanma & Kızarma', desc: 'yanakları hafifçe kızarmış ve utangaç bakışlı' },
    { id: 'angry', label: '😠 Kızma & Qi Öfkesi', desc: 'kaşları çatık ve keskin Qi aurası yayan öfkeli halde' },
    { id: 'happy', label: '😊 Zarif Tebessüm', desc: 'sıcak ve büyüleyici bir tebessümle' },
    { id: 'closeup', label: '💞 Dao Eşi Yakınlaşma', desc: 'yakınlaşmış, gözleri parlayan ve yanakları al al olmuş halde' }
  ];

  function ensureStore() {
    if (!window.G) window.G = {};
    if (!window.G.npcWardrobe) window.G.npcWardrobe = {};
    return window.G.npcWardrobe;
  }

  function resolveNpcId(raw) {
    if (!raw) return 'yue_qing';
    const s = String(raw).toLowerCase();
    if (NPC_DEFAULTS[s]) return s;
    for (const k of Object.keys(NPC_DEFAULTS)) {
      if (s.includes(k.replace('_', ' ')) || s.includes(k) || NPC_DEFAULTS[k].name.toLowerCase().includes(s)) return k;
    }
    return 'yue_qing';
  }

  function getNpcState(npcId) {
    const id = resolveNpcId(npcId);
    const store = ensureStore();
    const def = NPC_DEFAULTS[id] || NPC_DEFAULTS.yue_qing;
    if (!store[id]) {
      store[id] = {
        styleId: def.styleId,
        mood: def.mood,
        blush: def.blush,
        qi: def.qi,
        era: (STYLES_10.find((s) => s.id === def.styleId) || STYLES_10[0]).era
      };
    }
    return store[id];
  }

  window.getNpcWardrobeAiSummary = function (npcId) {
    const st = getNpcState(npcId);
    const style = STYLES_10.find((s) => s.id === st.styleId) || STYLES_10[0];
    const mood = MOODS.find((m) => m.id === st.mood) || MOODS[0];
    const eraLabel = style.era === 'modern' ? 'Modern Çağ' : 'Antik Xianxia';
    return `${eraLabel} tarzında ${style.desc} giyiyor; ${mood.desc} (yüz kızarıklığı %${st.blush}).`;
  };

  function injectStyles() {
    if (document.getElementById('kdao-naraka-10tarz-css')) return;
    const css = document.createElement('style');
    css.id = 'kdao-naraka-10tarz-css';
    css.textContent = `
      #kdaoNarakaModal { position:fixed; inset:0; z-index:99999; background:rgba(4,7,14,0.94); backdrop-filter:blur(10px); display:none; align-items:center; justify-content:center; padding:10px; font-family:system-ui,-apple-system,sans-serif; color:#f1f5f9; }
      #kdaoNarakaModal.open { display:flex; }
      .kn-shell { width:100%; max-width:980px; max-height:94vh; background:#0b101d; border:1px solid rgba(212,175,55,0.4); border-radius:18px; overflow:hidden; display:flex; flex-direction:column; box-shadow:0 24px 60px rgba(0,0,0,0.8); }
      .kn-head { display:flex; align-items:center; justify-content:space-between; gap:8px; padding:10px 14px; background:#090d17; border-bottom:1px solid rgba(212,175,55,0.22); flex-wrap:wrap; }
      .kn-body { flex:1; display:grid; grid-template-columns:1fr 340px; min-height:0; overflow:hidden; }
      @media (max-width:780px) { .kn-body { grid-template-columns:1fr; overflow-y:auto; } }
      .kn-stage { position:relative; min-height:360px; display:flex; align-items:center; justify-content:center; overflow:hidden; background:radial-gradient(circle at 50% 35%, rgba(212,175,55,0.14), #05070e 75%); perspective:900px; padding:12px; }
      .kn-card { position:relative; height:min(66vh,520px); aspect-ratio:2/3; border-radius:16px; overflow:hidden; box-shadow:0 18px 45px rgba(0,0,0,0.75); transition:transform 0.25s ease-out, filter 0.3s ease; animation:knBreathe 4.2s ease-in-out infinite; }
      .kn-card img { width:100%; height:100%; object-fit:cover; display:block; pointer-events:none; }
      .kn-blush { position:absolute; top:14%; left:30%; width:40%; height:16%; border-radius:50%; background:radial-gradient(circle, rgba(244,63,94,0.58) 0%, rgba(251,113,133,0.24) 55%, transparent 75%); pointer-events:none; mix-blend-mode:screen; transition:opacity 0.3s ease; }
      .kn-aura { position:absolute; inset:0; pointer-events:none; box-shadow:inset 0 0 42px var(--qi-col, #7dd3fc); transition:box-shadow 0.35s ease; }
      .kn-mood-angry .kn-card { animation:knShake 0.45s ease-in-out infinite; filter:contrast(1.1) saturate(1.18); }
      .kn-mood-closeup .kn-card { transform:scale(1.14) translateY(3%); }
      .kn-panel { padding:12px; overflow-y:auto; background:#0d1322; border-left:1px solid rgba(148,163,184,0.16); display:flex; flex-direction:column; gap:12px; }
      .kn-grid2 { display:grid; grid-template-columns:1fr 1fr; gap:6px; }
      .kn-btn { background:#131c31; border:1px solid rgba(148,163,184,0.25); color:#e2e8f0; border-radius:10px; padding:7px 9px; font-size:11px; text-align:left; cursor:pointer; transition:all 0.15s; }
      .kn-btn:hover { border-color:rgba(212,175,55,0.65); }
      .kn-btn.active { background:rgba(212,175,55,0.22); border-color:#d4af37; color:#fef3c7; }
      #knFloatingLaunch { position:fixed; bottom:14px; right:14px; z-index:9990; background:linear-gradient(135deg,#b45309,#be123c); color:#fef3c7; border:1px solid rgba(253,230,138,0.6); border-radius:999px; padding:8px 14px; font-size:12px; font-weight:700; cursor:pointer; box-shadow:0 8px 24px rgba(0,0,0,0.55); }
      @keyframes knBreathe { 0%,100%{ transform:scale(1) translateY(0); } 50%{ transform:scale(1.018) translateY(-4px); } }
      @keyframes knShake { 0%,100%{ transform:translateX(0); } 25%{ transform:translateX(-2px); } 75%{ transform:translateX(2px); } }
    `;
    document.head.appendChild(css);
  }

  let activeNpcId = 'yue_qing';

  function renderModal() {
    const modal = document.getElementById('kdaoNarakaModal');
    if (!modal) return;
    const st = getNpcState(activeNpcId);
    const def = NPC_DEFAULTS[activeNpcId] || NPC_DEFAULTS.yue_qing;
    const style = STYLES_10.find((s) => s.id === st.styleId) || STYLES_10[0];

    const stage = modal.querySelector('#knStage');
    stage.className = `kn-stage kn-mood-${st.mood}`;
    stage.style.setProperty('--qi-col', style.qi || st.qi);

    const imgEl = modal.querySelector('#knPortraitImg');
    imgEl.src = style.img;
    imgEl.alt = `${def.name} — ${style.label}`;
    modal.querySelector('#knBlushLayer').style.opacity = String(Math.max(0, Math.min(1, st.blush / 100)));
    modal.querySelector('#knBadgeName').textContent = `${def.name} · ${style.label}`;
    modal.querySelector('#knNpcSelect').value = activeNpcId;
    modal.querySelector('#knBlushSlider').value = String(st.blush);
    modal.querySelector('#knBlushVal').textContent = `%${st.blush}`;

    modal.querySelectorAll('[data-kn-style]').forEach((b) => b.classList.toggle('active', b.dataset.knStyle === st.styleId));
    modal.querySelectorAll('[data-kn-mood]').forEach((b) => b.classList.toggle('active', b.dataset.knMood === st.mood));
  }

  function buildModal() {
    injectStyles();
    if (!document.getElementById('kdaoNarakaModal')) {
      const div = document.createElement('div');
      div.id = 'kdaoNarakaModal';
      div.innerHTML = `
        <div class="kn-shell">
          <div class="kn-head">
            <div style="display:flex;align-items:center;gap:8px;min-width:0;flex-wrap:wrap;">
              <strong style="color:#fde68a;font-size:14px;">✨ Naraka 2.5D Gardırop & Duygu Vitrini</strong>
              <select id="knNpcSelect" style="background:#131c31;border:1px solid rgba(212,175,55,0.45);color:#fef3c7;border-radius:8px;padding:4px 8px;font-size:12px;">
                ${Object.keys(NPC_DEFAULTS).map((k) => `<option value="${k}">${NPC_DEFAULTS[k].name}</option>`).join('')}
              </select>
            </div>
            <button id="knCloseBtn" type="button" style="background:#1e293b;border:1px solid #475569;color:#f8fafc;border-radius:8px;padding:5px 10px;font-size:12px;cursor:pointer;">✕ Kapat</button>
          </div>
          <div class="kn-body">
            <div id="knStage" class="kn-stage">
              <div id="knCard" class="kn-card">
                <img id="knPortraitImg" src="" alt="NPC" />
                <div id="knBlushLayer" class="kn-blush"></div>
                <div class="kn-aura"></div>
              </div>
              <div id="knBadgeName" style="position:absolute;bottom:10px;left:50%;transform:translateX(-50%);background:rgba(7,10,18,0.85);border:1px solid rgba(212,175,55,0.4);padding:5px 12px;border-radius:999px;font-size:11px;color:#fde68a;white-space:nowrap;"></div>
            </div>
            <div class="kn-panel">
              <div>
                <div style="font-size:11px;color:#fde68a;font-weight:600;margin-bottom:6px;">🏮 ANTİK XIANXIA TARZLARI (6)</div>
                <div class="kn-grid2">
                  ${STYLES_10.filter((s) => s.era === 'ancient').map((s) => `<button data-kn-style="${s.id}" type="button" class="kn-btn"><strong>${s.label}</strong><div style="font-size:10px;color:#94a3b8;">${s.cat}</div></button>`).join('')}
                </div>
              </div>
              <div>
                <div style="font-size:11px;color:#93c5fd;font-weight:600;margin-bottom:6px;">🌆 MODERN ÇAĞ TARZLARI (4)</div>
                <div class="kn-grid2">
                  ${STYLES_10.filter((s) => s.era === 'modern').map((s) => `<button data-kn-style="${s.id}" type="button" class="kn-btn"><strong>${s.label}</strong><div style="font-size:10px;color:#94a3b8;">${s.cat}</div></button>`).join('')}
                </div>
              </div>
              <div>
                <div style="font-size:11px;color:#fda4af;font-weight:600;margin-bottom:6px;">🎭 CANLI DUYGU & KIZARIKLIK</div>
                <div class="kn-grid2">
                  ${MOODS.map((m) => `<button data-kn-mood="${m.id}" type="button" class="kn-btn">${m.label}</button>`).join('')}
                </div>
                <div style="margin-top:8px;display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#fda4af;">
                  <span>Yüz Kızarması (Blush)</span><span id="knBlushVal">%20</span>
                </div>
                <input id="knBlushSlider" type="range" min="0" max="100" value="20" style="width:100%;accent-color:#f43f5e;" />
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(div);

      div.querySelector('#knCloseBtn').addEventListener('click', () => div.classList.remove('open'));
      div.querySelector('#knNpcSelect').addEventListener('change', (e) => { activeNpcId = e.target.value; renderModal(); });
      div.querySelectorAll('[data-kn-style]').forEach((b) => {
        b.addEventListener('click', () => {
          const st = getNpcState(activeNpcId);
          st.styleId = b.dataset.knStyle;
          const found = STYLES_10.find((s) => s.id === st.styleId);
          if (found) { st.era = found.era; st.qi = found.qi; }
          renderModal();
        });
      });
      div.querySelectorAll('[data-kn-mood]').forEach((b) => {
        b.addEventListener('click', () => {
          const st = getNpcState(activeNpcId);
          st.mood = b.dataset.knMood;
          if (st.mood === 'shy' || st.mood === 'closeup') st.blush = Math.max(st.blush, 70);
          renderModal();
        });
      });
      div.querySelector('#knBlushSlider').addEventListener('input', (e) => {
        const st = getNpcState(activeNpcId);
        st.blush = Number(e.target.value);
        renderModal();
      });

      const stage = div.querySelector('#knStage');
      const card = div.querySelector('#knCard');
      stage.addEventListener('pointermove', (e) => {
        const rect = stage.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        card.style.transform = `rotateY(${(nx * 10).toFixed(1)}deg) rotateX(${(-ny * 8).toFixed(1)}deg)`;
      });
      stage.addEventListener('pointerleave', () => { card.style.transform = ''; });
    }

    // Always-accessible floating Naraka Showcase button (visible even inside 3D Vitrin / Gardırop!)
    if (!document.getElementById('knFloatingLaunch')) {
      const fab = document.createElement('button');
      fab.id = 'knFloatingLaunch';
      fab.type = 'button';
      fab.textContent = '✨ Naraka NPC Vitrini';
      fab.addEventListener('click', () => openHandler());
      document.body.appendChild(fab);
    }
  }

  function openHandler(npcId) {
    buildModal();
    activeNpcId = resolveNpcId(npcId);
    const modal = document.getElementById('kdaoNarakaModal');
    if (modal) modal.classList.add('open');
    renderModal();
  }

  // Register ALL common global function aliases so existing buttons in İlişkiler & Gardırop always work
  [
    'openNpc3DWardrobe', 'openNpcWardrobe', 'openNpc3DShowcase',
    'openNpcShowcase', 'openNpcWardrobeModal', 'open3DNpcWardrobe',
    'showNpc3DWardrobe', 'openFemaleNpc3D', 'openNarakaShowcase'
  ].forEach((fnName) => { window[fnName] = openHandler; });

  // Universal click delegator: catches any existing "3D Gör & Giydir" / "3D NPC Gardırobunu Aç" button
  document.addEventListener('click', (e) => {
    const btn = e.target && e.target.closest ? e.target.closest('button, a') : null;
    if (!btn || btn.closest('#kdaoNarakaModal') || btn.id === 'knFloatingLaunch') return;
    const txt = (btn.textContent || '').toLowerCase();
    if (txt.includes('3d gör') || txt.includes('npc gardırob') || txt.includes('3d npc') || txt.includes('giydir')) {
      e.preventDefault();
      const cardEl = btn.closest('[data-npc-id], .npc-card, .card, div');
      const hint = (btn.dataset && btn.dataset.npcId) || (cardEl && cardEl.dataset && cardEl.dataset.npcId) || (cardEl ? cardEl.textContent : '');
      openHandler(hint);
    }
  }, true);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildModal);
  } else {
    buildModal();
  }
})();
