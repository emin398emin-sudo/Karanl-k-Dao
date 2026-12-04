/* =========================================================================
   MODÜL 15 — KARAKTER GÖRÜNÜŞ & XİANXİA GARDIROP STÜDYOSU
   Saç, Göz, Yüz Mührü/Yara, Cüppe/Zırh, Pelerin, Taç, Kanat/Hale & Sırt Silahı
   ========================================================================= */

const WardrobeEngine = (() => {
  const CATALOG = {
    hairStyles: [
      { id: 'long_flow', name: 'Uzun Ölümsüz Saçı', desc: 'Rüzgârda süzülen uzun Xianxia saçı.', free: true },
      { id: 'topknot',   name: 'Yüksek Dao Topuzu', desc: 'Klasik tarikat ustası topuzu ve yan tutamlar.', free: true },
      { id: 'half_up',   name: 'Yarım Bağlı Kılıç Ustası', desc: 'Üstü bağlı, arkası omuzlara dökülen zarif stil.', free: true },
      { id: 'wild_mane', name: 'Vahşi İblis Yelesi', desc: 'Karanlık gelişimcilere özgü dağınık ve heybetli saç.', free: true },
      { id: 'braided',   name: 'Örgülü Klan Saçı', desc: 'Asil klan mirasçılarının düzenli örgülü stili.', free: true }
    ],
    hairColors: [
      { id: 'raven',   name: 'Kuzgun Siyahı',  hex: '#161925', free: true },
      { id: 'silver',  name: 'Ay Gümüşü',      hex: '#cbd5e1', free: true },
      { id: 'snow',    name: 'Kar Beyazı',     hex: '#f8fafc', free: true },
      { id: 'crimson', name: 'Kızıl Alev',     hex: '#991b1b', free: true },
      { id: 'indigo',  name: 'Gece Laciverti', hex: '#1e3a8a', free: true },
      { id: 'amber',   name: 'Altın Kehribar', hex: '#b45309', free: true },
      { id: 'void',    name: 'Boşluk Moru',    hex: '#5b21b6', free: true }
    ],
    eyeColors: [
      { id: 'amber',    name: 'Altın Kehribar', hex: '#f59e0b', free: true },
      { id: 'ice',      name: 'Buz Mavisi',     hex: '#38bdf8', free: true },
      { id: 'jade',     name: 'Yeşim Yeşili',   hex: '#10b981', free: true },
      { id: 'blood',    name: 'Kan Kırmızısı',  hex: '#f43f5e', free: true },
      { id: 'dragon',   name: 'Ejderha Altını', hex: '#fde047', free: true },
      { id: 'void_eye', name: 'Boşluk Moru',    hex: '#c084fc', free: true },
      { id: 'obsidian', name: 'Obsidyen Siyahı',hex: '#475569', free: true }
    ],
    faceMarks: [
      { id: 'none',         name: 'Sade (İşaretsiz)',      desc: 'Doğal, izsiz çehre.', free: true },
      { id: 'eye_scar',     name: 'Göz Üstü Kılıç Yarası', desc: 'Eski bir ölüm kalım düellosunun izi.', free: true },
      { id: 'lotus_seal',   name: 'Alın Nilüfer Mührü',    desc: 'Alnın ortasında parlayan kızıl/altın nilüfer.', free: true },
      { id: 'demon_rune',   name: 'Şeytani Alev Rünü',     desc: 'Karanlık Qi ile titreşen kadim alın rünü.', free: true },
      { id: 'thunder_mark', name: 'Gök Yıldırımı İşareti', desc: 'Gök Cezasından sağ çıkanların şimşek mührü.', free: true },
      { id: 'gold_tear',    name: 'Altın Gözyaşı Mührü',   desc: 'Göz altında zarif ölümsüzlük damlası.', free: true }
    ],
    outfits: [
      { id: 'wanderer_robe',  name: 'Gezgin Keten Cüppesi',      primary: '#263042', accent: '#d97706', sash: '#92400e', check: () => true, reqTxt: 'Başlangıç (Ücretsiz)' },
      { id: 'shadow_garb',    name: 'Gece Siyahı Suikastçı Giysisi', primary: '#131620', accent: '#64748b', sash: '#dc2626', check: () => true, reqTxt: 'Başlangıç (Ücretsiz)' },
      { id: 'cloud_sect_robe',name: 'Mavi Bulut Tarikat Cüppesi', primary: '#162f42', accent: '#38bdf8', sash: '#e2e8f0', check: () => true, reqTxt: 'Başlangıç (Ücretsiz)' },
      { id: 'border_armor',   name: 'Kızıl Sınır Savaşçı Zırhı', primary: '#3b151e', accent: '#f59e0b', sash: '#7f1d1d', check: () => true, reqTxt: 'Başlangıç (Ücretsiz)' },
      { id: 'jade_immortal',  name: 'Beyaz Yeşim Ölümsüz Cüppesi', primary: '#dce8e6', accent: '#14b8a6', sash: '#0f766e', check: () => (G && G.realmIdx >= 10), reqTxt: 'Temel İnşası (Aşama ≥ 10)' },
      { id: 'dark_moon_robe', name: 'Karanlık Ay Yıldız Cüppesi', primary: '#1b1130', accent: '#c084fc', sash: '#a855f7', check: () => (G && (G.secretRealmsCleared || 0) >= 1), reqTxt: '1 Gizli Alem Tamamla' },
      { id: 'dragon_emperor', name: 'Altın Ejderha İmparator Zırhı', primary: '#2d1f0a', accent: '#fde047', sash: '#f59e0b', check: () => (G && (G.realmIdx >= 14 || (G.sect && G.sect.id === 'custom'))), reqTxt: 'Altın Çekirdek veya Tarikat Kur' },
      { id: 'phoenix_flame',  name: 'Kanlı Anka Alev Cüppesi',   primary: '#450a18', accent: '#fb7185', sash: '#fde047', check: () => (G && ((G.laws && G.laws.fire >= 20) || (G.bloodline && G.bloodline.purity >= 75))), reqTxt: 'Ateş Yasası %20 veya Kan Saflığı %75' },
      { id: 'void_sovereign', name: 'Ebedi Boşluk Hükümdar Zırhı', primary: '#0f0a1f', accent: '#818cf8', sash: '#e879f9', check: () => (G && G.realmIdx >= 18), reqTxt: 'Ruh Bebek (Aşama ≥ 18)' }
    ],
    cloaks: [
      { id: 'none',          name: 'Pelerinsiz',            hex: 'transparent', check: () => true, reqTxt: 'Ücretsiz' },
      { id: 'mist_cloak',    name: 'Gece Sisi Pelerini',    hex: '#1e293b', check: () => true, reqTxt: 'Ücretsiz' },
      { id: 'jade_shawl',    name: 'Yeşim İpek Şal',        hex: '#0d9488', check: () => true, reqTxt: 'Ücretsiz' },
      { id: 'blood_cloak',   name: 'Kanlı Ay Pelerini',     hex: '#881337', check: () => (G && ((G.karma || 0) <= -25 || G.realmIdx >= 6)), reqTxt: 'Karma ≤ -25 veya Qi 6' },
      { id: 'phoenix_shawl', name: 'Altın Anka Şalı',       hex: '#d97706', check: () => (G && G.realmIdx >= 10), reqTxt: 'Temel İnşası (Aşama ≥ 10)' },
      { id: 'star_mantle',   name: 'Yıldız Galaksi Pelerini', hex: '#4c1d95', check: () => (G && G.realmIdx >= 14), reqTxt: 'Altın Çekirdek (Aşama ≥ 14)' }
    ],
    headpieces: [
      { id: 'ribbon',        name: 'Sade Kumaş Kurdele',    hex: '#94a3b8', check: () => true, reqTxt: 'Ücretsiz' },
      { id: 'jade_pin',      name: 'Yeşim Saç Tokası',      hex: '#2dd4bf', check: () => true, reqTxt: 'Ücretsiz' },
      { id: 'iron_band',     name: 'Savaşçı Alın Bandı',    hex: '#64748b', check: () => true, reqTxt: 'Ücretsiz' },
      { id: 'crescent_crown',name: 'Ay Işığı Hilal Tacı',   hex: '#c084fc', check: () => (G && (G.secretRealmsCleared || 0) >= 1), reqTxt: '1 Gizli Alem Tamamla' },
      { id: 'dragon_crown',  name: 'Altın Ejderha Tacı',    hex: '#fde047', check: () => (G && (G.realmIdx >= 12 || (G.sect && G.sect.id === 'custom'))), reqTxt: 'Aşama ≥ 12 veya Tarikat Lideri' },
      { id: 'immortal_lotus',name: 'Ölümsüz Nilüfer Tacı',  hex: '#38bdf8', check: () => (G && ((G.meridians || []).filter(Boolean).length >= 8 || G.realmIdx >= 18)), reqTxt: '8/8 Meridyen veya Ruh Bebek' }
    ],
    backEffects: [
      { id: 'none',          name: 'Sade (Efektsiz)',       hex: 'transparent', check: () => true, reqTxt: 'Ücretsiz' },
      { id: 'qi_mist',       name: 'İnce Qi Sisi',          hex: '#2dd4bf', check: () => true, reqTxt: 'Ücretsiz' },
      { id: 'dao_halo',      name: 'Altın Dao Halesi',      hex: '#fbbf24', check: () => (G && G.realmIdx >= 6), reqTxt: 'Qi 6. Katman (Aşama ≥ 6)' },
      { id: 'phoenix_wings', name: 'Kızıl Anka Ateş Kanatları', hex: '#fb7185', check: () => (G && ((G.laws && G.laws.fire >= 15) || (G.bloodline && G.bloodline.purity >= 70))), reqTxt: 'Ateş Yasası %15 veya Kan Saflığı %70' },
      { id: 'shadow_wings',  name: 'Karanlık İblis Kanatları', hex: '#9333ea', check: () => (G && ((G.karma || 0) <= -30 || (G.soulSeeds && Object.keys(G.soulSeeds).length > 0))), reqTxt: 'Karma ≤ -30 veya Ruh Tohumu Ek' },
      { id: 'star_ring',     name: 'Ebedi Gök Yıldız Halkası', hex: '#fde047', check: () => (G && G.realmIdx >= 14), reqTxt: 'Altın Çekirdek (Aşama ≥ 14)' }
    ],
    weapons: [
      { id: 'steel_sword',   name: 'Sınır Çelik Kılıcı',     shape: 'sword', hex: '#cbd5e1', check: () => true, reqTxt: 'Ücretsiz' },
      { id: 'jade_sword',    name: 'Yeşim Ruh Kılıcı',       shape: 'sword', hex: '#2dd4bf', check: () => true, reqTxt: 'Ücretsiz' },
      { id: 'spirit_fan',    name: 'Ruhani Demir Yelpaze',   shape: 'fan',   hex: '#38bdf8', check: () => true, reqTxt: 'Ücretsiz' },
      { id: 'blood_blade',   name: 'Kanlı Ay Şeytan Kılıcı', shape: 'sword', hex: '#f43f5e', check: () => (G && ((G.karma || 0) <= -20 || (G.laws && G.laws.sword >= 15))), reqTxt: 'Karma ≤ -20 veya Kılıç Yasası %15' },
      { id: 'dragon_spear',  name: 'Altın Ejderha Mızrağı',  shape: 'spear', hex: '#fbbf24', check: () => (G && G.realmIdx >= 10), reqTxt: 'Temel İnşası (Aşama ≥ 10)' },
      { id: 'thunder_twins', name: 'Gök Yıldırımı İkiz Kılıç', shape: 'sword', hex: '#c084fc', check: () => (G && ((G.meridians || []).filter(Boolean).length >= 6 || G.realmIdx >= 12)), reqTxt: '6 Meridyen veya Aşama ≥ 12' },
      { id: 'void_blade',    name: 'Ölümsüz Boşluk Kılıcı',  shape: 'sword', hex: '#818cf8', check: () => (G && G.realmIdx >= 16), reqTxt: 'Altın Çekirdek Zirve (Aşama ≥ 16)' }
    ]
  };

  let activeCat = 'face'; // 'face' | 'clothes' | 'gear'

  function ensureAppearance() {
    if (typeof G === 'undefined' || !G) return null;
    if (!G.appearance) {
      G.appearance = {
        hairStyle: 'long_flow',
        hairColor: 'raven',
        eyeColor: 'amber',
        faceMark: 'none',
        outfit: 'wanderer_robe',
        cloak: 'mist_cloak',
        headpiece: 'jade_pin',
        backEffect: 'qi_mist',
        weapon: 'jade_sword'
      };
    }
    return G.appearance;
  }

  function getResolved() {
    const ap = ensureAppearance() || {
      hairStyle: 'long_flow', hairColor: 'raven', eyeColor: 'amber', faceMark: 'none',
      outfit: 'wanderer_robe', cloak: 'mist_cloak', headpiece: 'jade_pin', backEffect: 'qi_mist', weapon: 'jade_sword'
    };
    return {
      hairStyle:  CATALOG.hairStyles.find(x => x.id === ap.hairStyle)   || CATALOG.hairStyles[0],
      hairColor:  CATALOG.hairColors.find(x => x.id === ap.hairColor)   || CATALOG.hairColors[0],
      eyeColor:   CATALOG.eyeColors.find(x => x.id === ap.eyeColor)     || CATALOG.eyeColors[0],
      faceMark:   CATALOG.faceMarks.find(x => x.id === ap.faceMark)     || CATALOG.faceMarks[0],
      outfit:     CATALOG.outfits.find(x => x.id === ap.outfit)         || CATALOG.outfits[0],
      cloak:      CATALOG.cloaks.find(x => x.id === ap.cloak)           || CATALOG.cloaks[0],
      headpiece:  CATALOG.headpieces.find(x => x.id === ap.headpiece)   || CATALOG.headpieces[0],
      backEffect: CATALOG.backEffects.find(x => x.id === ap.backEffect) || CATALOG.backEffects[0],
      weapon:     CATALOG.weapons.find(x => x.id === ap.weapon)         || CATALOG.weapons[0]
    };
  }

  function getAIDescription() {
    const r = getResolved();
    const parts = [
      `${r.hairColor.name} ${r.hairStyle.name.toLowerCase()}`,
      `${r.eyeColor.name.toLowerCase()} gözler`
    ];
    if (r.faceMark.id !== 'none') parts.push(r.faceMark.name.toLowerCase());
    parts.push(r.outfit.name);
    if (r.cloak.id !== 'none') parts.push(r.cloak.name);
    if (r.headpiece.id !== 'ribbon') parts.push(r.headpiece.name);
    if (r.backEffect.id !== 'none') parts.push(r.backEffect.name);
    parts.push(`sırtında ${r.weapon.name}`);
    return parts.join(', ');
  }

  function renderSvgPortrait(sizeClass = 'w-full h-full') {
    const r = getResolved();
    const hc = r.hairColor.hex;
    const ec = r.eyeColor.hex;
    const op = r.outfit.primary;
    const oa = r.outfit.accent;
    const os = r.outfit.sash;

    // Back Effect SVG
    let backSvg = '';
    if (r.backEffect.id === 'dao_halo' || r.backEffect.id === 'star_ring') {
      backSvg = `<circle cx="100" cy="86" r="58" fill="none" stroke="${r.backEffect.hex}" stroke-width="3" stroke-dasharray="10 6" opacity="0.85"/>
                 <circle cx="100" cy="86" r="46" fill="none" stroke="${r.backEffect.hex}" stroke-width="1.2" opacity="0.45"/>`;
    } else if (r.backEffect.id === 'phoenix_wings' || r.backEffect.id === 'shadow_wings') {
      backSvg = `<path d="M92,118 C45,88 22,52 14,32 C34,54 56,58 76,84 C52,72 30,74 18,92 C44,96 64,104 88,128 Z" fill="${r.backEffect.hex}" opacity="0.72"/>
                 <path d="M108,118 C155,88 178,52 186,32 C166,54 144,58 124,84 C148,72 170,74 182,92 C156,96 136,104 112,128 Z" fill="${r.backEffect.hex}" opacity="0.72"/>`;
    } else if (r.backEffect.id === 'qi_mist') {
      backSvg = `<ellipse cx="100" cy="128" rx="68" ry="52" fill="${r.backEffect.hex}" opacity="0.14"/>`;
    }

    // Back Weapon SVG
    let weaponSvg = '';
    if (r.weapon.shape === 'spear') {
      weaponSvg = `<line x1="150" y1="22" x2="54" y2="195" stroke="#94a3b8" stroke-width="4"/>
                   <polygon points="154,14 140,34 158,38" fill="${r.weapon.hex}"/>`;
    } else if (r.weapon.shape === 'fan') {
      weaponSvg = `<path d="M128,118 L178,58 A62,62 0 0,1 186,126 Z" fill="${r.weapon.hex}" opacity="0.85" stroke="#e2e8f0" stroke-width="1.2"/>`;
    } else {
      weaponSvg = `<line x1="146" y1="30" x2="64" y2="188" stroke="${r.weapon.hex}" stroke-width="5" stroke-linecap="round"/>
                   <line x1="132" y1="42" x2="152" y2="54" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>`;
    }

    // Cloak SVG
    const cloakSvg = r.cloak.id !== 'none'
      ? `<path d="M52,130 Q100,112 148,130 L170,218 L30,218 Z" fill="${r.cloak.hex}" opacity="0.92"/>`
      : '';

    // Back Hair SVG
    let backHairSvg = '';
    if (r.hairStyle.id === 'long_flow' || r.hairStyle.id === 'half_up') {
      backHairSvg = `<path d="M62,72 Q52,132 48,196 L152,196 Q148,132 138,72 Z" fill="${hc}"/>`;
    } else if (r.hairStyle.id === 'wild_mane') {
      backHairSvg = `<path d="M54,64 L40,115 L52,135 L36,188 L164,188 L148,135 L160,115 L146,64 Z" fill="${hc}"/>`;
    } else if (r.hairStyle.id === 'braided') {
      backHairSvg = `<rect x="60" y="92" width="12" height="92" rx="6" fill="${hc}"/><rect x="128" y="92" width="12" height="92" rx="6" fill="${hc}"/>`;
    }

    // Topknot / Crown Hair
    const topHairSvg = (r.hairStyle.id === 'topknot' || r.hairStyle.id === 'half_up')
      ? `<circle cx="100" cy="40" r="14" fill="${hc}"/>`
      : '';

    // Headpiece SVG
    let headSvg = '';
    if (r.headpiece.id === 'dragon_crown' || r.headpiece.id === 'immortal_lotus') {
      headSvg = `<polygon points="84,46 92,26 100,38 108,26 116,46" fill="${r.headpiece.hex}" stroke="#0a0b0e" stroke-width="1"/>`;
    } else if (r.headpiece.id === 'crescent_crown') {
      headSvg = `<path d="M88,36 A14,14 0 1,0 112,36 A10,10 0 1,1 88,36 Z" fill="${r.headpiece.hex}"/>`;
    } else if (r.headpiece.id === 'jade_pin') {
      headSvg = `<line x1="76" y1="38" x2="124" y2="38" stroke="${r.headpiece.hex}" stroke-width="3.2" stroke-linecap="round"/><circle cx="126" cy="38" r="3.5" fill="${r.headpiece.hex}"/>`;
    } else if (r.headpiece.id === 'iron_band') {
      headSvg = `<rect x="70" y="56" width="60" height="6" rx="3" fill="${r.headpiece.hex}"/>`;
    }

    // Face Mark SVG
    let markSvg = '';
    if (r.faceMark.id === 'eye_scar') {
      markSvg = `<line x1="112" y1="70" x2="120" y2="94" stroke="#f43f5e" stroke-width="2" stroke-linecap="round"/>`;
    } else if (r.faceMark.id === 'lotus_seal') {
      markSvg = `<polygon points="100,61 104,70 100,74 96,70" fill="#fb7185"/>`;
    } else if (r.faceMark.id === 'demon_rune') {
      markSvg = `<path d="M95,64 L100,73 L105,64 M100,62 L100,74" stroke="#c084fc" stroke-width="1.8" fill="none"/>`;
    } else if (r.faceMark.id === 'thunder_mark') {
      markSvg = `<polyline points="102,60 97,68 103,68 98,75" stroke="#38bdf8" stroke-width="1.8" fill="none"/>`;
    } else if (r.faceMark.id === 'gold_tear') {
      markSvg = `<circle cx="117" cy="91" r="2.2" fill="#fde047"/>`;
    }

    return `
      <svg viewBox="0 0 200 220" class="${sizeClass}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="wBg" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stop-color="${oa}" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#070910" stop-opacity="1"/>
          </radialGradient>
        </defs>
        <rect width="200" height="220" rx="14" fill="url(#wBg)"/>
        ${backSvg}
        ${weaponSvg}
        ${cloakSvg}
        ${backHairSvg}
        <!-- Robe / Armor Torso -->
        <path d="M58,132 Q100,118 142,132 L156,220 L44,220 Z" fill="${op}" stroke="${oa}" stroke-width="1.5"/>
        <!-- Crossed Xianxia Collar -->
        <path d="M78,125 L100,158 L122,125" fill="none" stroke="${oa}" stroke-width="4" stroke-linecap="round"/>
        <!-- Belt / Sash -->
        <rect x="64" y="172" width="72" height="12" rx="4" fill="${os}"/>
        <circle cx="100" cy="178" r="5" fill="${oa}"/>
        <!-- Neck & Face -->
        <rect x="91" y="106" width="18" height="22" rx="6" fill="#e8c3a3"/>
        <ellipse cx="100" cy="84" rx="28" ry="33" fill="#f2d2b6"/>
        <!-- Front Hair & Bangs -->
        ${topHairSvg}
        <path d="M70,82 Q72,46 100,46 Q128,46 130,82 Q122,62 100,60 Q78,62 70,82 Z" fill="${hc}"/>
        <!-- Glowing Eyes -->
        <ellipse cx="87" cy="84" rx="4.5" ry="2.8" fill="#0f172a"/>
        <ellipse cx="113" cy="84" rx="4.5" ry="2.8" fill="#0f172a"/>
        <circle cx="87" cy="84" r="2.2" fill="${ec}"/>
        <circle cx="113" cy="84" r="2.2" fill="${ec}"/>
        <!-- Brows & Lips -->
        <path d="M80,77 Q87,74 93,77" stroke="${hc}" stroke-width="2" fill="none"/>
        <path d="M107,77 Q113,74 120,77" stroke="${hc}" stroke-width="2" fill="none"/>
        <path d="M94,102 Q100,105 106,102" stroke="#b97a6b" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        ${markSvg}
        ${headSvg}
      </svg>`;
  }

  function renderSidebarPreview() {
    const host = document.getElementById('wardrobe-sidebar-slot');
    if (!host || typeof G === 'undefined' || !G) return;
    const r = getResolved();
    host.innerHTML = `
      <div class="p-2.5 rounded-xl bg-[#0c0f17] border border-amber-500/35 flex items-center gap-3">
        <div class="w-16 h-16 rounded-xl overflow-hidden border border-amber-500/40 shrink-0">${renderSvgPortrait('w-full h-full')}</div>
        <div class="min-w-0 flex-1">
          <div class="text-[11px] font-bold text-amber-200 truncate">${r.outfit.name}</div>
          <div class="text-[10px] text-slate-400 truncate">${r.weapon.name} · ${r.hairColor.name}</div>
          <div class="flex gap-1.5 mt-1.5">
            <button type="button" id="btn-sb-open-wardrobe" class="px-2 py-0.5 rounded bg-amber-600/90 hover:bg-amber-500 text-slate-950 font-bold text-[10px]">Gardırop</button>
            <button type="button" id="btn-sb-open-3d" class="px-2 py-0.5 rounded bg-indigo-900/90 hover:bg-indigo-700 text-indigo-100 font-semibold text-[10px]">3D Gör</button>
          </div>
        </div>
      </div>`;
    document.getElementById('btn-sb-open-wardrobe')?.addEventListener('click', openModal);
    document.getElementById('btn-sb-open-3d')?.addEventListener('click', () => {
      if (typeof Showcase3DEngine !== 'undefined') Showcase3DEngine.open();
    });
  }

  function renderModal() {
    if (typeof G === 'undefined' || !G) return;
    const ap = ensureAppearance();
    const preview = document.getElementById('wardrobe-svg-preview');
    const summary = document.getElementById('wardrobe-summary-line');
    const body = document.getElementById('wardrobe-options-body');
    if (!preview || !body) return;

    preview.innerHTML = renderSvgPortrait('w-full h-full');
    if (summary) summary.textContent = getAIDescription();

    const makeSwatchSection = (title, field, list) => `
      <div class="space-y-1.5">
        <div class="text-xs font-bold text-amber-200">${title}</div>
        <div class="flex flex-wrap gap-1.5">
          ${list.map(item => {
            const active = ap[field] === item.id;
            return `<button type="button" data-w-field="${field}" data-w-id="${item.id}" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] transition ${active ? 'bg-amber-950/60 border-amber-400 text-amber-100 font-bold' : 'bg-[#121622] border-slate-700 text-slate-300 hover:border-teal-400'}">
              <span class="w-3 h-3 rounded-full border border-white/30 inline-block" style="background:${item.hex}"></span>
              <span>${item.name}</span>
            </button>`;
          }).join('')}
        </div>
      </div>`;

    const makeCardSection = (title, field, list) => `
      <div class="space-y-1.5">
        <div class="text-xs font-bold text-amber-200">${title}</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${list.map(item => {
            const unlocked = item.free || (typeof item.check === 'function' ? item.check() : true);
            const active = ap[field] === item.id;
            const swatch = item.primary || item.hex;
            return `<button type="button" data-w-field="${field}" data-w-id="${item.id}" ${unlocked ? '' : 'disabled'} class="p-2.5 rounded-xl border text-left transition ${active ? 'bg-amber-950/50 border-amber-400 text-amber-100' : unlocked ? 'bg-[#131724] border-slate-700 hover:border-teal-400 text-slate-200' : 'bg-[#0a0c12] border-slate-800/80 opacity-55 text-slate-500'}">
              <div class="flex items-center justify-between gap-1 text-xs font-bold">
                <span class="inline-flex items-center gap-1.5 truncate">
                  ${swatch && swatch !== 'transparent' ? `<span class="w-3 h-3 rounded-full border border-white/30 shrink-0" style="background:${swatch}"></span>` : ''}
                  <span class="truncate">${item.name}</span>
                </span>
                <span class="text-[9px] px-1.5 py-0.5 rounded shrink-0 ${active ? 'bg-amber-500 text-slate-950' : unlocked ? 'bg-teal-900 text-teal-200' : 'bg-slate-900 text-slate-400'}">${active ? 'AKTİF' : unlocked ? 'Seç' : '🔒'}</span>
              </div>
              <div class="text-[10px] mt-0.5 ${unlocked ? 'text-slate-400' : 'text-rose-300/80'}">${unlocked ? (item.desc || item.reqTxt || 'Açık') : `Şart: ${item.reqTxt}`}</div>
            </button>`;
          }).join('')}
        </div>
      </div>`;

    if (activeCat === 'face') {
      body.innerHTML =
        makeCardSection('Saç Stili', 'hairStyle', CATALOG.hairStyles) +
        makeSwatchSection('Saç Rengi', 'hairColor', CATALOG.hairColors) +
        makeSwatchSection('Göz Rengi', 'eyeColor', CATALOG.eyeColors) +
        makeCardSection('Yüz Detayı / Alın Mührü', 'faceMark', CATALOG.faceMarks);
    } else if (activeCat === 'clothes') {
      body.innerHTML =
        makeCardSection('Cüppe & Zırh', 'outfit', CATALOG.outfits) +
        makeCardSection('Pelerin & Şal', 'cloak', CATALOG.cloaks) +
        makeCardSection('Taç & Saç Tokası', 'headpiece', CATALOG.headpieces);
    } else {
      body.innerHTML =
        makeCardSection('Sırt Silahı & Uçan Kılıç Tasarımı', 'weapon', CATALOG.weapons) +
        makeCardSection('Kanat & İlahi Hale Efekti', 'backEffect', CATALOG.backEffects);
    }

    body.querySelectorAll('button[data-w-field]').forEach(btn => {
      btn.addEventListener('click', () => {
        const field = btn.dataset.wField;
        const id = btn.dataset.wId;
        ap[field] = id;
        if (typeof SoundFX !== 'undefined') SoundFX.click();
        renderModal();
        renderSidebarPreview();
        if (typeof Showcase3DEngine !== 'undefined' && Showcase3DEngine.syncVisuals) {
          Showcase3DEngine.syncVisuals();
        }
      });
    });

    document.querySelectorAll('[data-wardrobe-tab]').forEach(t => {
      const isAct = t.dataset.wardrobeTab === activeCat;
      t.className = isAct
        ? 'flex-1 py-1.5 px-2.5 rounded-lg text-xs font-bold bg-amber-500 text-slate-950 transition'
        : 'flex-1 py-1.5 px-2.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition';
    });
  }

  function openModal() {
    if (typeof G === 'undefined' || !G) {
      if (typeof showToast === 'function') showToast('Gardırop için önce bir karakterle oyuna başla.', 'info');
      return;
    }
    ensureAppearance();
    renderModal();
    document.getElementById('modal-wardrobe')?.classList.remove('hidden');
  }

  function init() {
    document.getElementById('btn-open-wardrobe')?.addEventListener('click', openModal);
    document.getElementById('btn-close-wardrobe')?.addEventListener('click', () => {
      document.getElementById('modal-wardrobe')?.classList.add('hidden');
    });
    document.getElementById('btn-wardrobe-open-3d')?.addEventListener('click', () => {
      document.getElementById('modal-wardrobe')?.classList.add('hidden');
      if (typeof Showcase3DEngine !== 'undefined') Showcase3DEngine.open();
    });
    document.querySelectorAll('[data-wardrobe-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.wardrobeTab;
        renderModal();
      });
    });

    // Periodically sync sidebar preview when game starts/loads
    setInterval(() => {
      const slot = document.getElementById('wardrobe-sidebar-slot');
      if (slot && typeof G !== 'undefined' && G && !slot.dataset.boundName) {
        slot.dataset.boundName = G.name || '1';
        renderSidebarPreview();
      }
    }, 1200);
  }

  return { init, openModal, getResolved, getAIDescription, renderSvgPortrait, renderSidebarPreview, CATALOG };
})();

window.addEventListener('DOMContentLoaded', () => {
  WardrobeEngine.init();
});
