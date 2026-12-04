/* =========================================================================
   MODÜL 16 — 3D KADIN NPC VİTRİNİ & KİŞİYE ÖZEL GARDIROP STÜDYOSU
   Mizaca göre benzersiz tarzlar, Antik & Modern 5 kıyafet kategorisi,
   saç/göz/çorap/kanat/desen özelleştirme ve zarif stilize anime-Xianxia 3D model
   ========================================================================= */

const Npc3DWardrobeEngine = (() => {
  const PATTERNS = [
    { id: 'lotus',   name: 'Nilüfer İşleme' },
    { id: 'phoenix', name: 'Anka Altın Alev' },
    { id: 'frost',   name: 'Buz Kristali' },
    { id: 'stars',   name: 'Yıldız & Hilal' },
    { id: 'lace',    name: 'Zarif Dantel' },
    { id: 'plain',   name: 'Düz İpek / Saten' }
  ];

  const PALETTES = [
    { id: 'frost_jade',   name: 'Buz & İnci',     primary: '#dbeafe', secondary: '#38bdf8', accent: '#f8fafc', trim: '#7dd3fc' },
    { id: 'phoenix_red',  name: 'Kızıl Anka',     primary: '#9f1239', secondary: '#fb7185', accent: '#fde047', trim: '#f59e0b' },
    { id: 'lotus_purple', name: 'Mor Nilüfer',    primary: '#4c1d95', secondary: '#c084fc', accent: '#f0abfc', trim: '#e879f9' },
    { id: 'night_shadow', name: 'Gece Yıldızı',   primary: '#0f172a', secondary: '#312e81', accent: '#a78bfa', trim: '#cbd5e1' },
    { id: 'jade_mist',    name: 'Yeşim Sisi',     primary: '#115e59', secondary: '#2dd4bf', accent: '#fef3c7', trim: '#99f6e4' },
    { id: 'moon_pearl',   name: 'Ay Işığı İncisi',primary: '#f1f5f9', secondary: '#93c5fd', accent: '#e0e7ff', trim: '#c4b5fd' },
    { id: 'sakura_pink',  name: 'Kiraz Çiçeği',   primary: '#fbcfe8', secondary: '#f472b6', accent: '#fff1f2', trim: '#fda4af' },
    { id: 'crimson_gold', name: 'İmparatoriçe',   primary: '#581c2c', secondary: '#b91c1c', accent: '#fde047', trim: '#fbbf24' }
  ];

  const ERAS = [
    { id: 'ancient', name: 'Antik Xianxia' },
    { id: 'modern',  name: 'Modern Çağ' }
  ];

  const CATEGORIES = [
    { id: 'daily',     name: 'Gündelik',  ancientLabel: 'Zarif İpek Hanfu',        modernLabel: 'Şık Modern Elbise' },
    { id: 'combat',    name: 'Savaş',     ancientLabel: 'Hafif Xianxia Zırhı',     modernLabel: 'Taktiksel Savaş Kombini' },
    { id: 'training',  name: 'Eğitim',    ancientLabel: 'İnce İnziva Kıyafeti',    modernLabel: 'Modern Spor & Antrenman' },
    { id: 'nightwear', name: 'Gecelik',   ancientLabel: 'Uçuşan İpek Gecelik',     modernLabel: 'Modern Saten Sabahlık' },
    { id: 'lingerie',  name: 'İç Giyim',  ancientLabel: 'Antik İpek Dudou İçlik',  modernLabel: 'Zarif Dantel İç Çamaşırı' }
  ];

  const HAIR_STYLES = [
    { id: 'long_wave',  name: 'Uzun Dalgalı' },
    { id: 'twintails',  name: 'İkiz At Kuyruğu' },
    { id: 'high_pony',  name: 'Yüksek At Kuyruğu' },
    { id: 'noble_updo', name: 'Asil Topuz & Yan Tutam' },
    { id: 'braid_side', name: 'Zarif Örgü' }
  ];

  const HAIR_COLORS = [
    { id: 'raven',   name: 'Kuzgun Siyahı', hex: '#171923' },
    { id: 'silver',  name: 'Ay Gümüşü',     hex: '#dbe4f0' },
    { id: 'snow',    name: 'Kar Beyazı',    hex: '#f8fafc' },
    { id: 'crimson', name: 'Kızıl Alev',    hex: '#991b1b' },
    { id: 'violet',  name: 'Gece Moru',     hex: '#4c1d95' },
    { id: 'sakura',  name: 'Gül Pembesi',   hex: '#f472b6' },
    { id: 'chestnut',name: 'Kestane',       hex: '#5c2d16' },
    { id: 'iceblue', name: 'Buz Mavisi',    hex: '#60a5fa' }
  ];

  const EYE_COLORS = [
    { id: 'ice',     name: 'Buz Mavisi',    hex: '#38bdf8' },
    { id: 'amber',   name: 'Altın Kehribar',hex: '#f59e0b' },
    { id: 'jade',    name: 'Yeşim Yeşili',  hex: '#10b981' },
    { id: 'violet',  name: 'Ametist Moru',  hex: '#c084fc' },
    { id: 'rose',    name: 'Yakut Kırmızısı',hex: '#fb7185' },
    { id: 'gold',    name: 'Ejderha Altını',hex: '#fde047' },
    { id: 'sapphire',name: 'Safir Mavisi',  hex: '#2563eb' }
  ];

  const STOCKINGS = [
    { id: 'none',         name: 'Çorapsız' },
    { id: 'white_silk',   name: 'Beyaz İpek Dizüstü' },
    { id: 'black_silk',   name: 'Siyah İpek Dizüstü' },
    { id: 'lace_white',   name: 'Beyaz Dantelli' },
    { id: 'lace_black',   name: 'Siyah Dantelli' },
    { id: 'fishnet',      name: 'İnce File Çorap' },
    { id: 'ribbon_thigh', name: 'Kurdeleli İpek Çorap' }
  ];

  const WINGS = [
    { id: 'none',            name: 'Kanatsız',          hex: '#ffffff' },
    { id: 'angel_wings',     name: 'Kristal Melek Kanadı', hex: '#e0f2fe' },
    { id: 'phoenix_wings',   name: 'Kızıl Anka Kanadı', hex: '#fb7185' },
    { id: 'butterfly_wings', name: 'Karanlık Kelebek',  hex: '#c084fc' },
    { id: 'moon_halo',       name: 'Ay Işığı Halesi',   hex: '#93c5fd' },
    { id: 'star_halo',       name: 'Altın Yıldız Halesi', hex: '#fde047' }
  ];

  const ACCESSORIES = [
    { id: 'jade_pin',    name: 'Yeşim Saç Tokası', hex: '#2dd4bf' },
    { id: 'moon_crown',  name: 'Hilal Tacı',       hex: '#c4b5fd' },
    { id: 'flower_clip', name: 'Nilüfer Tokası',   hex: '#fb7185' },
    { id: 'gold_tiara',  name: 'Altın Taç',        hex: '#fde047' },
    { id: 'ribbon_bow',  name: 'İpek Kurdele',     hex: '#f472b6' }
  ];

  const POSES = [
    { id: 'graceful', name: 'Zarif Duruş' },
    { id: 'sword',    name: 'Kılıç Pozu' },
    { id: 'relaxed',  name: 'Rahat & Tatlı' }
  ];

  // Her kadın NPC'nin mizacına ve elementine özel benzersiz varsayılan tarzı!
  const SIGNATURE_PRESETS = {
    lin_xue: {
      vibe: 'Soğuk Asil Buz Prensesi',
      era: 'ancient', category: 'daily', palette: 'frost_jade', pattern: 'frost',
      hairStyle: 'long_wave', hairColor: 'snow', eyeColor: 'ice',
      stocking: 'white_silk', wing: 'moon_halo', accessory: 'moon_crown', pose: 'sword', mark: 'frost'
    },
    su_yan: {
      vibe: 'Tutkulu Kızıl Anka Azizesi',
      era: 'ancient', category: 'daily', palette: 'phoenix_red', pattern: 'phoenix',
      hairStyle: 'high_pony', hairColor: 'crimson', eyeColor: 'amber',
      stocking: 'black_silk', wing: 'phoenix_wings', accessory: 'gold_tiara', pose: 'graceful', mark: 'lotus'
    },
    bai_mei: {
      vibe: 'Gizemli & Büyüleyici Nilüfer Hanımı',
      era: 'ancient', category: 'daily', palette: 'lotus_purple', pattern: 'lotus',
      hairStyle: 'long_wave', hairColor: 'violet', eyeColor: 'violet',
      stocking: 'lace_black', wing: 'butterfly_wings', accessory: 'flower_clip', pose: 'relaxed', mark: 'tear'
    },
    ye_qing: {
      vibe: 'Çevik Gece Yıldızı Suikastçısı',
      era: 'ancient', category: 'combat', palette: 'night_shadow', pattern: 'stars',
      hairStyle: 'high_pony', hairColor: 'raven', eyeColor: 'rose',
      stocking: 'fishnet', wing: 'none', accessory: 'moon_crown', pose: 'sword', mark: 'none'
    },
    su_wan: {
      vibe: 'İhtişamlı Anka Klanı Hanımefendisi',
      era: 'ancient', category: 'daily', palette: 'crimson_gold', pattern: 'phoenix',
      hairStyle: 'noble_updo', hairColor: 'chestnut', eyeColor: 'gold',
      stocking: 'ribbon_thigh', wing: 'star_halo', accessory: 'gold_tiara', pose: 'graceful', mark: 'lotus'
    },
    lin_shuang: {
      vibe: 'Gururlu Kuzey Buz Kılıççısı',
      era: 'ancient', category: 'combat', palette: 'frost_jade', pattern: 'frost',
      hairStyle: 'braid_side', hairColor: 'iceblue', eyeColor: 'sapphire',
      stocking: 'white_silk', wing: 'none', accessory: 'jade_pin', pose: 'sword', mark: 'none'
    },
    su_ling: {
      vibe: 'Sıcak & Tatlı Kıdemli Abla',
      era: 'ancient', category: 'daily', palette: 'jade_mist', pattern: 'lotus',
      hairStyle: 'braid_side', hairColor: 'raven', eyeColor: 'jade',
      stocking: 'lace_white', wing: 'none', accessory: 'jade_pin', pose: 'relaxed', mark: 'none'
    },
    yue_qing: {
      vibe: 'Saf & Efsanevi Ay Işığı Azizesi',
      era: 'ancient', category: 'daily', palette: 'moon_pearl', pattern: 'stars',
      hairStyle: 'long_wave', hairColor: 'silver', eyeColor: 'ice',
      stocking: 'lace_white', wing: 'angel_wings', accessory: 'moon_crown', pose: 'graceful', mark: 'moon'
    }
  };

  let currentNpcKey = 'su_ling';
  let currentNpcName = 'Kıdemli Abla Su Ling';
  let activeSubTab = 'outfit'; // 'outfit' | 'hair' | 'extras'

  // Three.js state
  let renderer = null;
  let scene = null;
  let camera = null;
  let root = null;
  let rafId = null;
  let rotY = 0.25;
  let zoomZ = 4.55;
  let autoSpin = true;
  let dragging = false;
  let lastX = 0;
  let time = 0;
  let animRefs = {};

  function hashStr(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  function getDefaultPreset(key, name) {
    if (SIGNATURE_PRESETS[key]) return { ...SIGNATURE_PRESETS[key] };
    const h = hashStr(key || name || 'npc');
    return {
      vibe: 'Özgün Xianxia Gelişimcisi',
      era: 'ancient',
      category: CATEGORIES[h % 3].id,
      palette: PALETTES[h % PALETTES.length].id,
      pattern: PATTERNS[h % PATTERNS.length].id,
      hairStyle: HAIR_STYLES[h % HAIR_STYLES.length].id,
      hairColor: HAIR_COLORS[h % HAIR_COLORS.length].id,
      eyeColor: EYE_COLORS[h % EYE_COLORS.length].id,
      stocking: STOCKINGS[(h % (STOCKINGS.length - 1)) + 1].id,
      wing: WINGS[h % WINGS.length].id,
      accessory: ACCESSORIES[h % ACCESSORIES.length].id,
      pose: POSES[h % POSES.length].id,
      mark: 'none'
    };
  }

  function getNpcStyle(key, name) {
    if (typeof G !== 'undefined' && G) {
      if (!G.npcWardrobe) G.npcWardrobe = {};
      if (!G.npcWardrobe[key]) {
        G.npcWardrobe[key] = getDefaultPreset(key, name);
      }
      return G.npcWardrobe[key];
    }
    return getDefaultPreset(key, name);
  }

  function listAllFemaleNpcs() {
    const map = new Map();
    if (typeof MAIN_CAST !== 'undefined' && Array.isArray(MAIN_CAST)) {
      MAIN_CAST.filter(c => c.gender === 'female').forEach(c => {
        map.set(c.id, { key: c.id, name: c.name, title: c.title || '' });
      });
    }
    if (typeof G !== 'undefined' && G && Array.isArray(G.npcs)) {
      G.npcs.forEach(n => {
        if (n.dead) return;
        const isFem = n.gender === 'female' || /abla|azize|prenses|hanım|leydi|kraliçe|rahibe|su |yue |lin |bai |ye |mei|qing|ling|yan|wan|shuang/i.test(n.name || '');
        if (!isFem) return;
        const matchedCast = typeof MAIN_CAST !== 'undefined' ? MAIN_CAST.find(c => c.name === n.name || c.id === n.id) : null;
        const key = matchedCast ? matchedCast.id : (n.id || ('npc_' + hashStr(n.name)));
        if (!map.has(key)) map.set(key, { key, name: n.name, title: n.note || '' });
      });
    }
    return Array.from(map.values());
  }

  // Procedural Cute Anime-Xianxia Face Texture
  function createFaceTexture(eyeHex, hairHex, mark) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    // Soft luminous porcelain skin
    const skin = ctx.createRadialGradient(256, 256, 40, 256, 256, 260);
    skin.addColorStop(0, '#fde6d8');
    skin.addColorStop(1, '#f4cdb8');
    ctx.fillStyle = skin;
    ctx.fillRect(0, 0, 512, 512);

    // Soft rosy blush
    const drawBlush = (bx, by) => {
      const bg = ctx.createRadialGradient(bx, by, 4, bx, by, 38);
      bg.addColorStop(0, 'rgba(251, 113, 133, 0.36)');
      bg.addColorStop(1, 'rgba(251, 113, 133, 0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(bx, by, 38, 0, Math.PI * 2);
      ctx.fill();
    };
    drawBlush(188, 294);
    drawBlush(324, 294);

    // Expressive Anime Eyes (left & right centered at u=0.5 front of sphere)
    const drawEye = (ex, ey, flip) => {
      ctx.save();
      // White sclera
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(ex, ey, 26, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      // Gradient iris
      const ig = ctx.createLinearGradient(ex, ey - 18, ex, ey + 18);
      ig.addColorStop(0, '#0f172a');
      ig.addColorStop(0.45, eyeHex);
      ig.addColorStop(1, '#ffffff');
      ctx.fillStyle = ig;
      ctx.beginPath();
      ctx.ellipse(ex, ey + 1, 17, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      // Pupil
      ctx.fillStyle = '#090d16';
      ctx.beginPath();
      ctx.arc(ex, ey + 2, 7.5, 0, Math.PI * 2);
      ctx.fill();
      // Cute specular highlights
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex - 6, ey - 5, 5.5, 0, Math.PI * 2);
      ctx.arc(ex + 6, ey + 6, 2.8, 0, Math.PI * 2);
      ctx.fill();
      // Curved upper eyelashes
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 6.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ex - 28 * flip, ey - 4);
      ctx.quadraticCurveTo(ex, ey - 26, ex + 29 * flip, ey - 9);
      ctx.stroke();
      // Delicate eyebrow
      ctx.strokeStyle = hairHex;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(ex - 22, ey - 32);
      ctx.quadraticCurveTo(ex, ey - 38, ex + 22, ey - 31);
      ctx.stroke();
      ctx.restore();
    };
    drawEye(206, 256, 1);
    drawEye(306, 256, -1);

    // Subtle nose & sweet rosy lips
    ctx.fillStyle = 'rgba(180, 120, 105, 0.45)';
    ctx.beginPath();
    ctx.arc(256, 290, 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#e11d48';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(240, 322);
    ctx.quadraticCurveTo(256, 331, 272, 322);
    ctx.stroke();
    ctx.fillStyle = 'rgba(244, 63, 94, 0.35)';
    ctx.beginPath();
    ctx.ellipse(256, 326, 13, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Forehead mark
    if (mark === 'lotus') {
      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.moveTo(256, 184); ctx.lineTo(265, 204); ctx.lineTo(256, 214); ctx.lineTo(247, 204); ctx.closePath();
      ctx.fill();
    } else if (mark === 'moon') {
      ctx.fillStyle = '#93c5fd';
      ctx.beginPath();
      ctx.arc(256, 198, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde6d8';
      ctx.beginPath();
      ctx.arc(256, 193, 9, 0, Math.PI * 2);
      ctx.fill();
    } else if (mark === 'tear') {
      ctx.fillStyle = '#a855f7';
      ctx.beginPath();
      ctx.arc(325, 282, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  // Procedural Fabric Pattern Texture
  function createFabricTexture(pal, pattern) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 256, 256);
    g.addColorStop(0, pal.primary);
    g.addColorStop(1, pal.secondary);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = pal.accent;
    ctx.fillStyle = pal.accent;
    ctx.globalAlpha = 0.45;
    if (pattern === 'lotus') {
      for (let y = 32; y < 256; y += 64) {
        for (let x = 32; x < 256; x += 64) {
          ctx.beginPath();
          ctx.arc(x, y, 12, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (pattern === 'phoenix') {
      ctx.lineWidth = 3;
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo(0, i * 36);
        ctx.bezierCurveTo(85, i * 36 - 18, 170, i * 36 + 18, 256, i * 36);
        ctx.stroke();
      }
    } else if (pattern === 'frost') {
      ctx.lineWidth = 2;
      for (let y = 30; y < 256; y += 60) {
        for (let x = 30; x < 256; x += 60) {
          ctx.beginPath();
          ctx.moveTo(x - 10, y); ctx.lineTo(x + 10, y);
          ctx.moveTo(x, y - 10); ctx.lineTo(x, y + 10);
          ctx.stroke();
        }
      }
    } else if (pattern === 'stars') {
      for (let i = 0; i < 40; i++) {
        const sx = (i * 53) % 240 + 8;
        const sy = (i * 89) % 240 + 8;
        ctx.beginPath();
        ctx.arc(sx, sy, (i % 3) + 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (pattern === 'lace') {
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 256; i += 16) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(256, 256 - i); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(256 - i, 256); ctx.stroke();
      }
    }
    // Bottom decorative trim
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = pal.trim;
    ctx.fillRect(0, 232, 256, 12);

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  // Procedural Leg + Stocking Texture
  function createLegTexture(stockingId, pal) {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 256;
    const ctx = c.getContext('2d');
    // Skin tone base
    ctx.fillStyle = '#f6d4c0';
    ctx.fillRect(0, 0, 128, 256);

    if (stockingId !== 'none') {
      const topY = 66; // thigh-high line
      if (stockingId === 'white_silk' || stockingId === 'lace_white' || stockingId === 'ribbon_thigh') {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(0, topY, 128, 256 - topY);
      } else if (stockingId === 'black_silk' || stockingId === 'lace_black') {
        ctx.fillStyle = '#181825';
        ctx.fillRect(0, topY, 128, 256 - topY);
      } else if (stockingId === 'fishnet') {
        ctx.strokeStyle = 'rgba(20, 20, 30, 0.72)';
        ctx.lineWidth = 2;
        for (let y = topY; y < 256; y += 14) {
          for (let x = -128; x < 256; x += 14) {
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 14, y + 14); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(x + 14, y); ctx.lineTo(x, y + 14); ctx.stroke();
          }
        }
      }
      // Lace or Ribbon band at thigh top
      if (stockingId === 'lace_white' || stockingId === 'lace_black') {
        ctx.fillStyle = pal.accent;
        ctx.fillRect(0, topY - 4, 128, 10);
      } else if (stockingId === 'ribbon_thigh') {
        ctx.fillStyle = pal.secondary;
        ctx.fillRect(0, topY - 3, 128, 9);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function rebuildCharacter() {
    if (!root || typeof THREE === 'undefined') return;
    while (root.children.length > 0) root.remove(root.children[0]);
    animRefs = {};

    const st = getNpcStyle(currentNpcKey, currentNpcName);
    const pal = PALETTES.find(p => p.id === st.palette) || PALETTES[0];
    const hairCol = (HAIR_COLORS.find(h => h.id === st.hairColor) || HAIR_COLORS[0]).hex;
    const eyeCol = (EYE_COLORS.find(e => e.id === st.eyeColor) || EYE_COLORS[0]).hex;
    const wingObj = WINGS.find(w => w.id === st.wing) || WINGS[0];
    const accObj = ACCESSORIES.find(a => a.id === st.accessory) || ACCESSORIES[0];

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xf7d7c4, roughness: 0.55, metalness: 0.05 });
    const fabricTex = createFabricTexture(pal, st.pattern);
    const outfitMat = new THREE.MeshStandardMaterial({ map: fabricTex, roughness: 0.42, metalness: 0.15, side: THREE.DoubleSide });
    const sheerMat = new THREE.MeshStandardMaterial({ map: fabricTex, transparent: true, opacity: 0.68, roughness: 0.3, side: THREE.DoubleSide });
    const trimMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(pal.accent), metalness: 0.55, roughness: 0.25 });
    const hairMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(hairCol), roughness: 0.38, metalness: 0.18 });
    const legMat = new THREE.MeshStandardMaterial({ map: createLegTexture(st.stocking, pal), roughness: 0.45 });

    // 1. Floating Jade & Lotus Pedestal
    const ped = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 0.92, 0.2, 24),
      new THREE.MeshStandardMaterial({ color: 0x162032, metalness: 0.4, roughness: 0.35 })
    );
    ped.position.y = -0.1;
    root.add(ped);

    const auraRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.32, 0.025, 10, 48),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(pal.secondary), transparent: true, opacity: 0.85 })
    );
    auraRing.rotation.x = Math.PI / 2;
    auraRing.position.y = 0.02;
    root.add(auraRing);
    animRefs.auraRing = auraRing;

    // 2. Character Group (for smooth breathing animation)
    const body = new THREE.Group();
    root.add(body);
    animRefs.body = body;

    // Graceful Legs with Stockings + Delicate Shoes
    const legGeo = new THREE.CylinderGeometry(0.11, 0.068, 1.02, 16);
    const leftLeg = new THREE.Mesh(legGeo, legMat);
    leftLeg.position.set(-0.135, 0.54, 0);
    const rightLeg = new THREE.Mesh(legGeo, legMat);
    rightLeg.position.set(0.135, 0.54, 0);
    if (st.pose === 'relaxed') { rightLeg.rotation.z = -0.08; rightLeg.position.x = 0.16; }
    body.add(leftLeg, rightLeg);

    const shoeMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(pal.primary), roughness: 0.4 });
    [-0.135, st.pose === 'relaxed' ? 0.18 : 0.135].forEach(sx => {
      const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), shoeMat);
      shoe.scale.set(0.85, 0.55, 1.45);
      shoe.position.set(sx, 0.05, 0.04);
      body.add(shoe);
    });

    // Sculpted Feminine Torso (Smooth Lathe hourglass silhouette)
    const torsoPts = [
      new THREE.Vector2(0.01, 0.96),
      new THREE.Vector2(0.24, 1.02), // hips
      new THREE.Vector2(0.16, 1.24), // slender waist
      new THREE.Vector2(0.22, 1.44), // bust/chest
      new THREE.Vector2(0.17, 1.58), // shoulders
      new THREE.Vector2(0.075, 1.66) // neck base
    ];
    const torsoGeo = new THREE.LatheGeometry(torsoPts, 24);
    const isLingerie = st.category === 'lingerie';
    const isNight = st.category === 'nightwear';
    const isTraining = st.category === 'training';
    const isCombat = st.category === 'combat';

    const torsoMesh = new THREE.Mesh(torsoGeo, isLingerie ? skinMat : (isNight ? sheerMat : outfitMat));
    body.add(torsoMesh);

    // Outfit-specific sculpting (Ancient vs Modern + 5 Categories)
    if (isLingerie) {
      // Tasteful stylized silk dudou (ancient) or satin/lace top & bottom set (modern)
      const topBand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.215, 0.19, st.era === 'ancient' ? 0.28 : 0.17, 20),
        outfitMat
      );
      topBand.position.y = st.era === 'ancient' ? 1.38 : 1.43;
      const bottomBand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.225, 0.245, 0.16, 20),
        outfitMat
      );
      bottomBand.position.y = 1.03;
      body.add(topBand, bottomBand);
      // Delicate silk ribbon waist bow
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.018, 8, 24), trimMat);
      bow.rotation.x = Math.PI / 2;
      bow.position.y = 1.22;
      body.add(bow);
    } else if (isNight) {
      // Flowing sheer silk nightgown
      const gownPts = [
        new THREE.Vector2(0.21, 1.18),
        new THREE.Vector2(0.32, 0.85),
        new THREE.Vector2(0.42, st.era === 'modern' ? 0.65 : 0.35)
      ];
      const gown = new THREE.Mesh(new THREE.LatheGeometry(gownPts, 24), sheerMat);
      body.add(gown);
    } else if (isTraining) {
      // Fitted athletic / cultivation training shorts or pleated skirt
      const skirt = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, st.era === 'modern' ? 0.30 : 0.36, st.era === 'modern' ? 0.28 : 0.42, 20, 1, true),
        outfitMat
      );
      skirt.position.y = st.era === 'modern' ? 0.96 : 0.90;
      body.add(skirt);
    } else if (isCombat) {
      // Elegant light armor pauldrons + battle skirt slit
      const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.40, 0.56, 20, 1, true), outfitMat);
      skirt.position.y = 0.86;
      const belt = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.032, 8, 24), trimMat);
      belt.rotation.x = Math.PI / 2;
      belt.position.y = 1.21;
      [-0.26, 0.26].forEach(px => {
        const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), trimMat);
        pauldron.scale.set(1.2, 0.65, 1.0);
        pauldron.position.set(px, 1.56, 0);
        body.add(pauldron);
      });
      body.add(skirt, belt);
    } else {
      // Daily: Elegant Flowing Hanfu (Ancient) or Chic Dress (Modern)
      const dressPts = st.era === 'modern'
        ? [new THREE.Vector2(0.19, 1.22), new THREE.Vector2(0.36, 0.92), new THREE.Vector2(0.46, 0.68)]
        : [new THREE.Vector2(0.20, 1.22), new THREE.Vector2(0.40, 0.72), new THREE.Vector2(0.56, 0.14)];
      const dress = new THREE.Mesh(new THREE.LatheGeometry(dressPts, 28), outfitMat);
      const sash = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.035, 10, 24), trimMat);
      sash.rotation.x = Math.PI / 2;
      sash.position.y = 1.22;
      body.add(dress, sash);
    }

    // Flowing Xianxia Silk Shawl (for Ancient Daily / Nightwear)
    if (st.era === 'ancient' && (st.category === 'daily' || st.category === 'nightwear')) {
      const shawl = new THREE.Mesh(
        new THREE.TorusGeometry(0.48, 0.032, 8, 32, Math.PI * 1.45),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(pal.accent), transparent: true, opacity: 0.72 })
      );
      shawl.position.set(0, 1.38, -0.05);
      shawl.rotation.x = 0.45;
      shawl.rotation.z = -0.7;
      body.add(shawl);
      animRefs.shawl = shawl;
    }

    // Graceful Arms
    const armGeo = new THREE.CylinderGeometry(0.055, 0.042, 0.56, 12);
    const armMat = (st.era === 'ancient' && st.category === 'daily') ? outfitMat : skinMat;
    const leftArm = new THREE.Mesh(armGeo, armMat);
    leftArm.position.set(-0.26, 1.32, 0.04);
    leftArm.rotation.z = st.pose === 'graceful' ? 0.32 : 0.22;
    const rightArm = new THREE.Mesh(armGeo, armMat);
    rightArm.position.set(0.26, 1.32, st.pose === 'sword' ? 0.14 : 0.04);
    rightArm.rotation.z = st.pose === 'sword' ? -0.52 : -0.28;
    if (st.pose === 'sword') rightArm.rotation.x = -0.45;
    body.add(leftArm, rightArm);

    // Neck & Cute Stylized Anime Head
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.068, 0.16, 12), skinMat);
    neck.position.y = 1.68;
    body.add(neck);

    const headTex = createFaceTexture(eyeCol, hairCol, st.mark);
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.245, 28, 28),
      new THREE.MeshStandardMaterial({ map: headTex, roughness: 0.5, metalness: 0.04 })
    );
    head.position.y = 1.92;
    head.rotation.y = -Math.PI / 2; // align canvas center directly to +Z front
    body.add(head);

    // Sculpted Hair Styles
    const hairGroup = new THREE.Group();
    hairGroup.position.y = 1.93;
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.258, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
    hairGroup.add(cap);
    // Cute side locks framing face
    [-0.22, 0.22].forEach(lx => {
      const lock = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.44, 8), hairMat);
      lock.position.set(lx, -0.18, 0.08);
      lock.rotation.x = Math.PI;
      hairGroup.add(lock);
    });

    if (st.hairStyle === 'twintails') {
      [-0.26, 0.26].forEach(tx => {
        const tail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.85, 10), hairMat);
        tail.position.set(tx, -0.34, -0.12);
        tail.rotation.z = tx < 0 ? -0.25 : 0.25;
        tail.rotation.x = Math.PI;
        hairGroup.add(tail);
      });
    } else if (st.hairStyle === 'high_pony') {
      const pony = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.92, 10), hairMat);
      pony.position.set(0, -0.26, -0.26);
      pony.rotation.x = Math.PI - 0.28;
      hairGroup.add(pony);
    } else if (st.hairStyle === 'noble_updo') {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 14), hairMat);
      bun.position.set(0, 0.26, -0.04);
      const backShort = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.55, 10), hairMat);
      backShort.position.set(0, -0.24, -0.18);
      backShort.rotation.x = Math.PI;
      hairGroup.add(bun, backShort);
    } else {
      // Long flowing waves or braid
      const backHair = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.15, 14), hairMat);
      backHair.position.set(0, -0.52, -0.18);
      backHair.rotation.x = Math.PI - 0.1;
      hairGroup.add(backHair);
    }
    body.add(hairGroup);
    animRefs.hairGroup = hairGroup;

    // Headpiece / Hairpin / Tiara
    const accMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(accObj.hex), metalness: 0.75, roughness: 0.2 });
    if (st.accessory === 'jade_pin') {
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.58, 8), accMat);
      pin.rotation.z = Math.PI / 2 + 0.18;
      pin.position.set(0, 2.15, -0.06);
      body.add(pin);
    } else {
      const tiara = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 8, 20, Math.PI * 1.2), accMat);
      tiara.position.set(0, 2.16, 0.06);
      tiara.rotation.x = 0.5;
      tiara.rotation.z = -0.3;
      body.add(tiara);
    }

    // Wings or Immortal Halo
    if (st.wing === 'moon_halo' || st.wing === 'star_halo') {
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.56, 0.022, 10, 40),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(wingObj.hex), transparent: true, opacity: 0.8 })
      );
      halo.position.set(0, 1.75, -0.34);
      body.add(halo);
      animRefs.halo = halo;
    } else if (st.wing !== 'none') {
      const wg = new THREE.Group();
      wg.position.set(0, 1.48, -0.22);
      const wMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(wingObj.hex), transparent: true, opacity: 0.72, side: THREE.DoubleSide });
      const wGeo = new THREE.CircleGeometry(0.58, 12, 0, Math.PI * 0.78);
      const lw = new THREE.Mesh(wGeo, wMat);
      lw.position.set(-0.1, 0.1, 0);
      lw.rotation.z = 2.15;
      const rw = new THREE.Mesh(wGeo, wMat);
      rw.position.set(0.1, 0.1, 0);
      rw.rotation.y = Math.PI;
      rw.rotation.z = 2.15;
      wg.add(lw, rw);
      body.add(wg);
      animRefs.wings = wg;
    }

    // Floating Spirit Sword if Sword Pose
    if (st.pose === 'sword') {
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, 1.05, 0.015),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(pal.secondary) })
      );
      blade.position.set(0.62, 1.35, 0.15);
      blade.rotation.z = -0.22;
      body.add(blade);
      animRefs.sword = blade;
    }
  }

  function initThree() {
    const host = document.getElementById('npc3d-canvas-host');
    if (!host || typeof THREE === 'undefined') return false;
    const w = host.clientWidth || 360;
    const h = host.clientHeight || 340;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
    camera.position.set(0, 1.35, zoomZ);
    camera.lookAt(0, 1.12, 0);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xfff1f2, 0.95));
    const key = new THREE.PointLight(0xffffff, 1.4, 16);
    key.position.set(2.5, 3.8, 4.2);
    scene.add(key);
    const rim = new THREE.PointLight(0x93c5fd, 1.2, 12);
    rim.position.set(-2.8, 2.4, -2.5);
    scene.add(rim);

    root = new THREE.Group();
    scene.add(root);
    return true;
  }

  function animate() {
    rafId = requestAnimationFrame(animate);
    const modal = document.getElementById('modal-npc-3d');
    if (!modal || modal.classList.contains('hidden')) return;

    time += 0.022;
    if (autoSpin && !dragging) rotY += 0.008;

    if (renderer && scene && camera && root) {
      root.rotation.y = rotY;
      camera.position.z += (zoomZ - camera.position.z) * 0.12;
      if (animRefs.body) animRefs.body.position.y = Math.sin(time * 1.6) * 0.025;
      if (animRefs.auraRing) animRefs.auraRing.rotation.z = time * 0.6;
      if (animRefs.halo) animRefs.halo.rotation.z = -time * 0.5;
      if (animRefs.wings) {
        animRefs.wings.children[0].rotation.y = Math.sin(time * 2.4) * 0.22;
        animRefs.wings.children[1].rotation.y = Math.PI - Math.sin(time * 2.4) * 0.22;
      }
      if (animRefs.sword) animRefs.sword.position.y = 1.35 + Math.sin(time * 2.5) * 0.07;
      renderer.render(scene, camera);
    }
  }

  function renderControls() {
    const st = getNpcStyle(currentNpcKey, currentNpcName);
    const npcs = listAllFemaleNpcs();
    const sel = document.getElementById('npc3d-select');
    if (sel) {
      sel.innerHTML = npcs.map(n => `<option value="${n.key}" ${n.key === currentNpcKey ? 'selected' : ''}>${n.name}</option>`).join('');
    }
    const vibeEl = document.getElementById('npc3d-vibe');
    if (vibeEl) {
      const catObj = CATEGORIES.find(c => c.id === st.category) || CATEGORIES[0];
      const catDesc = st.era === 'modern' ? catObj.modernLabel : catObj.ancientLabel;
      vibeEl.textContent = `${st.vibe || 'Özgün Tarz'} · ${catDesc}`;
    }

    const body = document.getElementById('npc3d-controls-body');
    if (!body) return;

    const pillGroup = (title, field, list, colorKey) => `
      <div class="space-y-1.5">
        <div class="text-[11px] font-bold text-amber-200">${title}</div>
        <div class="flex flex-wrap gap-1.5">
          ${list.map(item => {
            const act = st[field] === item.id;
            const col = colorKey ? item[colorKey] : null;
            return `<button type="button" data-n-field="${field}" data-n-id="${item.id}" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] transition ${act ? 'bg-rose-950/70 border-rose-400 text-rose-100 font-bold' : 'bg-[#121622] border-slate-700 text-slate-300 hover:border-amber-400'}">
              ${col ? `<span class="w-3 h-3 rounded-full border border-white/40 inline-block" style="background:${col}"></span>` : ''}
              <span>${item.name}</span>
            </button>`;
          }).join('')}
        </div>
      </div>`;

    if (activeSubTab === 'outfit') {
      body.innerHTML =
        pillGroup('Dönem Teması', 'era', ERAS) +
        pillGroup('Kıyafet Türü', 'category', CATEGORIES) +
        pillGroup('Renk Paleti', 'palette', PALETTES, 'secondary') +
        pillGroup('Kumaş Deseni', 'pattern', PATTERNS);
    } else if (activeSubTab === 'hair') {
      body.innerHTML =
        pillGroup('Saç Stili', 'hairStyle', HAIR_STYLES) +
        pillGroup('Saç Rengi', 'hairColor', HAIR_COLORS, 'hex') +
        pillGroup('Göz Rengi', 'eyeColor', EYE_COLORS, 'hex') +
        pillGroup('Duruş Pozu', 'pose', POSES);
    } else {
      body.innerHTML =
        pillGroup('Çorap & Dizüstü', 'stocking', STOCKINGS) +
        pillGroup('Kanat & İlahi Hale', 'wing', WINGS, 'hex') +
        pillGroup('Taç & Saç Aksesuarı', 'accessory', ACCESSORIES, 'hex');
    }

    body.querySelectorAll('button[data-n-field]').forEach(btn => {
      btn.addEventListener('click', () => {
        st[btn.dataset.nField] = btn.dataset.nId;
        if (typeof SoundFX !== 'undefined') SoundFX.click();
        rebuildCharacter();
        renderControls();
      });
    });

    document.querySelectorAll('[data-npc3d-tab]').forEach(t => {
      const act = t.dataset.npc3dTab === activeSubTab;
      t.className = act
        ? 'flex-1 py-1.5 px-2 rounded-lg text-xs font-bold bg-rose-500 text-white transition'
        : 'flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition';
    });
  }

  function openForNpc(key, name) {
    const npcs = listAllFemaleNpcs();
    if (key) {
      currentNpcKey = key;
      currentNpcName = name || (npcs.find(n => n.key === key)?.name) || key;
    } else if (npcs.length) {
      currentNpcKey = npcs[0].key;
      currentNpcName = npcs[0].name;
    }
    const modal = document.getElementById('modal-npc-3d');
    if (!modal) return;
    modal.classList.remove('hidden');

    if (!renderer) {
      initThree();
    } else {
      const host = document.getElementById('npc3d-canvas-host');
      if (host) {
        const w = host.clientWidth || 360;
        const h = host.clientHeight || 340;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    }
    rebuildCharacter();
    renderControls();
    if (!rafId) animate();
  }

  function getAINpcSummary() {
    if (typeof G === 'undefined' || !G || !G.npcWardrobe) return '';
    const lines = [];
    for (const [k, st] of Object.entries(G.npcWardrobe)) {
      const cat = CATEGORIES.find(c => c.id === st.category);
      const pal = PALETTES.find(p => p.id === st.palette);
      const stk = STOCKINGS.find(s => s.id === st.stocking);
      const catTxt = st.era === 'modern' ? cat?.modernLabel : cat?.ancientLabel;
      lines.push(`${k}: ${pal?.name || ''} ${catTxt || ''} (${stk?.name || ''})`);
    }
    return lines.slice(0, 4).join('; ');
  }

  function init() {
    document.getElementById('btn-open-npc-3d')?.addEventListener('click', () => openForNpc());
    document.getElementById('btn-close-npc-3d')?.addEventListener('click', () => {
      document.getElementById('modal-npc-3d')?.classList.add('hidden');
    });
    document.getElementById('npc3d-select')?.addEventListener('change', (e) => {
      const npcs = listAllFemaleNpcs();
      const found = npcs.find(n => n.key === e.target.value);
      openForNpc(e.target.value, found ? found.name : e.target.value);
    });
    document.getElementById('btn-npc3d-reset')?.addEventListener('click', () => {
      if (typeof G !== 'undefined' && G) {
        if (!G.npcWardrobe) G.npcWardrobe = {};
        G.npcWardrobe[currentNpcKey] = getDefaultPreset(currentNpcKey, currentNpcName);
      }
      rebuildCharacter();
      renderControls();
      if (typeof showToast === 'function') showToast(`${currentNpcName} kendi imza tarzına döndürüldü.`, 'info');
    });
    document.getElementById('btn-npc3d-zoom-in')?.addEventListener('click', () => { zoomZ = Math.max(2.6, zoomZ - 0.5); });
    document.getElementById('btn-npc3d-zoom-out')?.addEventListener('click', () => { zoomZ = Math.min(6.2, zoomZ + 0.5); });
    document.getElementById('btn-npc3d-spin')?.addEventListener('click', (e) => {
      autoSpin = !autoSpin;
      e.currentTarget.textContent = autoSpin ? 'Dönüş: Açık' : 'Dönüş: Dur';
    });

    document.querySelectorAll('[data-npc3d-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSubTab = btn.dataset.npc3dTab;
        renderControls();
      });
    });

    const host = document.getElementById('npc3d-canvas-host');
    if (host) {
      host.addEventListener('mousedown', e => { dragging = true; lastX = e.clientX; });
      window.addEventListener('mousemove', e => {
        if (!dragging) return;
        rotY += (e.clientX - lastX) * 0.014;
        lastX = e.clientX;
      });
      window.addEventListener('mouseup', () => { dragging = false; });
      host.addEventListener('touchstart', e => {
        if (e.touches.length === 1) { dragging = true; lastX = e.touches[0].clientX; }
      }, { passive: true });
      host.addEventListener('touchmove', e => {
        if (dragging && e.touches.length === 1) {
          rotY += (e.touches[0].clientX - lastX) * 0.015;
          lastX = e.touches[0].clientX;
        }
      }, { passive: true });
      host.addEventListener('touchend', () => { dragging = false; });
    }
  }

  return { init, openForNpc, getNpcStyle, getAINpcSummary, SIGNATURE_PRESETS };
})();

window.addEventListener('DOMContentLoaded', () => {
  Npc3DWardrobeEngine.init();
});
