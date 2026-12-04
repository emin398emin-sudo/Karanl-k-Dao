/* =========================================================================
   FAZ 3 (FİNAL) — XİANXİA ORTAM MÜZİĞİ, CİHAZLAR ARASI KAYIT TAŞIMA,
   HAFİF GRAFİK MODU & HATA KORUMA KATMANI
   ========================================================================= */

const XianxiaMusicEngine = (() => {
  let ctx = null;
  let playing = false;
  let timer = null;
  let droneOsc = null;
  let droneGain = null;

  // D Pentatonic Guqin / Bamboo Flute frequencies (Hz)
  const SCALE = [293.66, 329.63, 392.00, 440.00, 493.88, 587.33, 659.25, 783.99];
  const BASS  = [146.83, 164.81, 196.00, 220.00];

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function pluckNote(freq, duration = 2.4, vol = 0.045, type = 'triangle') {
    if (!ctx || !playing) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  function schedulePhrase() {
    if (!playing) return;
    const note = SCALE[Math.floor(Math.random() * SCALE.length)];
    pluckNote(note, 2.2 + Math.random() * 1.4, 0.04, 'triangle');
    if (Math.random() < 0.42) {
      setTimeout(() => {
        if (!playing) return;
        const harmony = SCALE[Math.floor(Math.random() * SCALE.length)];
        pluckNote(harmony, 2.6, 0.025, 'sine');
      }, 380 + Math.random() * 420);
    }
    if (Math.random() < 0.35) {
      const bass = BASS[Math.floor(Math.random() * BASS.length)];
      pluckNote(bass, 3.4, 0.03, 'sine');
    }
    timer = setTimeout(schedulePhrase, 1400 + Math.random() * 1900);
  }

  function start() {
    if (playing) return;
    const ac = ensureCtx();
    if (!ac) return;
    playing = true;
    // Soft ambient wind/qi drone
    droneOsc = ac.createOscillator();
    droneGain = ac.createGain();
    droneOsc.type = 'sine';
    droneOsc.frequency.setValueAtTime(146.83, ac.currentTime);
    droneGain.gain.setValueAtTime(0.012, ac.currentTime);
    droneOsc.connect(droneGain);
    droneGain.connect(ac.destination);
    droneOsc.start();
    schedulePhrase();
    updateLabel();
  }

  function stop() {
    playing = false;
    if (timer) { clearTimeout(timer); timer = null; }
    try { if (droneOsc) { droneOsc.stop(); droneOsc.disconnect(); } } catch (_) {}
    droneOsc = null;
    droneGain = null;
    updateLabel();
  }

  function toggle() {
    if (playing) stop(); else start();
  }

  function updateLabel() {
    const lbl = document.getElementById('f3-music-label');
    if (lbl) lbl.textContent = playing ? 'Guqin: Açık' : 'Guqin';
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && playing) {
      if (ctx && ctx.state === 'running') ctx.suspend();
    } else if (!document.hidden && playing) {
      if (ctx && ctx.state === 'suspended') ctx.resume();
    }
  });

  return { toggle, start, stop, isPlaying: () => playing };
})();

/* -------------------------------------------------------------------------
   CİHAZLAR ARASI KAYIT TAŞIMA (EXPORT / IMPORT KODU) & SÜRÜM KORUYUCU
   ------------------------------------------------------------------------- */
const SaveTransferGuard = (() => {
  function encodeUTF8Base64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return 'KDAO3:' + btoa(bin);
  }

  function decodeUTF8Base64(code) {
    const cleaned = (code || '').trim();
    const raw = cleaned.startsWith('KDAO3:') ? cleaned.slice(6) : cleaned;
    const bin = atob(raw);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function sanitizeLoadedState(obj) {
    if (!obj || typeof obj !== 'object') return null;
    if (!obj.mats) obj.mats = { beastCore: 0, runeStone: 0, bloodEssence: 0, stonesHigh: 0 };
    if (!obj.cosmetics) obj.cosmetics = { robe: 'default_robe', aura: 'teal_qi', slash: 'gold_slash' };
    if (!obj.secretRealmLast) obj.secretRealmLast = {};
    if (!Array.isArray(obj.meridians)) obj.meridians = Array(8).fill(false);
    if (!Array.isArray(obj.servants)) obj.servants = [];
    return obj;
  }

  function openModal() {
    const modal = document.getElementById('modal-save-transfer');
    const outBox = document.getElementById('save-export-code');
    if (!modal || !outBox) return;
    if (typeof G !== 'undefined' && G) {
      try {
        outBox.value = encodeUTF8Base64(JSON.stringify(G));
      } catch (_) {
        outBox.value = '';
      }
    } else {
      outBox.value = 'Önce bir oyun başlat veya mevcut kaydı yükle.';
    }
    modal.classList.remove('hidden');
  }

  function init() {
    document.getElementById('btn-open-save-transfer')?.addEventListener('click', openModal);
    document.getElementById('btn-close-save-transfer')?.addEventListener('click', () => {
      document.getElementById('modal-save-transfer')?.classList.add('hidden');
    });

    document.getElementById('btn-copy-save-code')?.addEventListener('click', async () => {
      const outBox = document.getElementById('save-export-code');
      if (!outBox || !outBox.value.startsWith('KDAO3:')) {
        if (typeof showToast === 'function') showToast('Kopyalanacak aktif kayıt bulunamadı.', 'warn');
        return;
      }
      try {
        await navigator.clipboard.writeText(outBox.value);
        if (typeof showToast === 'function') showToast('Kayıt kodu panoya kopyalandı! Diğer cihazda yapıştırabilirsin.', 'ok');
      } catch (_) {
        outBox.select();
        document.execCommand('copy');
        if (typeof showToast === 'function') showToast('Kayıt kodu seçildi ve kopyalandı.', 'ok');
      }
    });

    document.getElementById('btn-import-save-code')?.addEventListener('click', () => {
      const inBox = document.getElementById('save-import-code');
      if (!inBox || !inBox.value.trim()) {
        if (typeof showToast === 'function') showToast('Lütfen önce kayıt kodunu yapıştır.', 'warn');
        return;
      }
      try {
        const jsonStr = decodeUTF8Base64(inBox.value);
        const parsed = sanitizeLoadedState(JSON.parse(jsonStr));
        if (!parsed || !parsed.name) throw new Error('Geçersiz kayıt biçimi');
        if (typeof G !== 'undefined') {
          G = parsed;
          try {
            localStorage.setItem('karanlik_dao_save_v1', JSON.stringify(G));
          } catch (_) {}
          document.getElementById('screen-setup')?.classList.add('hidden');
          document.getElementById('screen-game')?.classList.remove('hidden');
          document.getElementById('top-game-controls')?.classList.remove('hidden');
          document.getElementById('top-game-controls')?.classList.add('flex');
          if (typeof renderAll === 'function') renderAll();
          document.getElementById('modal-save-transfer')?.classList.add('hidden');
          if (typeof showToast === 'function') showToast(`${G.name} kaydı başarıyla aktarıldı!`, 'ok');
        }
      } catch (err) {
        if (typeof showToast === 'function') showToast('Kayıt kodu okunamadı. Eksiksiz kopyaladığından emin ol.', 'warn');
      }
    });
  }

  return { init, openModal, sanitizeLoadedState };
})();

/* -------------------------------------------------------------------------
   HAFİF GRAFİK MODU & KÜRESEL HATA KORUMA KATMANI
   ------------------------------------------------------------------------- */
const PerformanceAndGuard = (() => {
  const LITE_KEY = 'karanlik_dao_lite_gfx';

  function applyLiteMode(enabled) {
    document.documentElement.classList.toggle('lite-gfx', enabled);
    const weather = document.getElementById('weather-canvas');
    if (weather) weather.style.display = enabled ? 'none' : '';
    const lbl = document.getElementById('lite-gfx-label');
    if (lbl) lbl.textContent = enabled ? 'Hafif: Açık' : 'Hafif Mod';
    if (enabled && typeof Map25DEngine !== 'undefined' && Map25DEngine.setMode) {
      Map25DEngine.setMode('classic');
    }
  }

  function init() {
    let lite = false;
    try { lite = localStorage.getItem(LITE_KEY) === '1'; } catch (_) {}
    applyLiteMode(lite);

    document.getElementById('btn-toggle-lite-gfx')?.addEventListener('click', () => {
      lite = !lite;
      try { localStorage.setItem(LITE_KEY, lite ? '1' : '0'); } catch (_) {}
      applyLiteMode(lite);
      if (typeof showToast === 'function') {
        showToast(lite ? 'Hafif Grafik Modu açıldı (düşük pil ve RAM tüketimi).' : 'Tam Görsel Mod aktif.', 'info');
      }
    });

    document.getElementById('btn-f3-guqin')?.addEventListener('click', () => {
      XianxiaMusicEngine.toggle();
    });

    // Global non-blocking Error Boundary
    let lastErrTs = 0;
    window.addEventListener('error', (ev) => {
      console.warn('[Karanlık Dao Guard]', ev.message);
      const now = Date.now();
      if (now - lastErrTs > 8000 && typeof showToast === 'function') {
        lastErrTs = now;
        showToast('Küçük bir arayüz aksaklığı yakalandı; oyunun koruma altında devam ediyor.', 'warn');
      }
    });
    window.addEventListener('unhandledrejection', (ev) => {
      console.warn('[Karanlık Dao Promise Guard]', ev.reason);
    });
  }

  return { init };
})();

window.addEventListener('DOMContentLoaded', () => {
  SaveTransferGuard.init();
  PerformanceAndGuard.init();
});
