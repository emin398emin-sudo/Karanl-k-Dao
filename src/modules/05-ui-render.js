/* =========================================================================
   KARANLIK DAO — MODÜL: 05-ui-render.js
   Karakter Oluşturma, Ana Arayüz ve Klasik Dünya Haritası Çizimi
   ========================================================================= */

    // ---------- SETUP RENDERING ----------
    function renderSetup() {
      const gGrid = document.getElementById('gender-grid');
      if (gGrid) {
        gGrid.innerHTML = PLAYER_GENDERS.map(g => `
          <button type="button" data-gender-id="${g.id}" class="py-2 px-2.5 rounded-xl border text-xs font-bold transition ${setupChoice.gender === g.id ? 'bg-amber-950/45 border-amber-500/80 text-amber-100' : 'bg-[#0c0e13] border-slate-800 text-slate-400 hover:border-slate-600'}">${g.id === 'male' ? '♂ ' : '♀ '}${g.name}</button>
        `).join('');
        gGrid.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
          setupChoice.gender = b.dataset.genderId;
          const matched = PLAYER_AVATARS.filter(a => a.gender === setupChoice.gender && a.races.includes(setupChoice.playerRaceId));
          if (matched.length) setupChoice.avatarId = matched[0].id;
          SoundFX.click(); renderSetup();
        }));
      }

      const prGrid = document.getElementById('player-race-grid');
      if (prGrid) {
        prGrid.innerHTML = PLAYER_RACES.map(rc => `
          <button type="button" data-prace-id="${rc.id}" class="p-2 rounded-xl border text-left transition ${setupChoice.playerRaceId === rc.id ? 'bg-purple-950/45 border-purple-500/80 text-purple-100' : 'bg-[#0c0e13] border-slate-800 text-slate-300 hover:border-slate-600'}">
            <div class="text-[11px] font-bold truncate">${rc.name}</div>
            <div class="text-[9px] text-teal-300 truncate mt-0.5">${rc.bonus}</div>
          </button>
        `).join('');
        prGrid.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
          setupChoice.playerRaceId = b.dataset.praceId;
          const matched = PLAYER_AVATARS.filter(a => a.gender === setupChoice.gender && a.races.includes(setupChoice.playerRaceId));
          if (matched.length) setupChoice.avatarId = matched[0].id;
          SoundFX.click(); renderSetup();
        }));
      }

      const avGrid = document.getElementById('avatar-grid');
      if (avGrid) {
        let filteredAvs = PLAYER_AVATARS.filter(av => av.gender === setupChoice.gender && av.races.includes(setupChoice.playerRaceId));
        if (filteredAvs.length === 0) filteredAvs = PLAYER_AVATARS.filter(av => av.gender === setupChoice.gender);
        if (!filteredAvs.some(a => a.id === setupChoice.avatarId)) setupChoice.avatarId = filteredAvs[0].id;
        avGrid.innerHTML = filteredAvs.map(av => `
          <button type="button" data-av-id="${av.id}" class="p-1.5 rounded-xl border text-center transition ${setupChoice.avatarId === av.id ? 'bg-amber-950/40 border-amber-500/80 text-amber-100' : 'bg-[#0c0e13] border-slate-800 text-slate-400 hover:border-slate-600'}">
            <img src="${av.img}" alt="${av.name}" class="w-full h-20 sm:h-24 object-cover rounded-lg mb-1" />
            <div class="text-[10px] font-semibold truncate">${av.name}</div>
          </button>
        `).join('');
        avGrid.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
          setupChoice.avatarId = b.dataset.avId; SoundFX.click(); renderSetup();
        }));
      }

      const originGrid = document.getElementById('origin-grid');
      originGrid.innerHTML = ORIGINS.map(o => `
        <button type="button" data-origin="${o.id}" class="p-3 rounded-xl border text-left transition ${setupChoice.originId === o.id ? 'bg-amber-950/35 border-amber-500/70 text-amber-100' : 'bg-[#0c0e13] border-slate-800 text-slate-300 hover:border-slate-600'}">
          <div class="text-xs font-bold">${o.name}</div>
          <div class="text-[11px] text-slate-400 mt-1 leading-snug">${o.desc}</div>
        </button>
      `).join('');

      const rootGrid = document.getElementById('root-grid');
      rootGrid.innerHTML = ROOT_DESTINIES.map(r => `
        <button type="button" data-root="${r.id}" class="p-3 rounded-xl border text-left transition ${setupChoice.rootId === r.id ? 'bg-teal-950/40 border-teal-500/70 text-teal-100' : 'bg-[#0c0e13] border-slate-800 text-slate-300 hover:border-slate-600'}">
          <div class="text-xs font-bold">${r.name}</div>
          <div class="text-[11px] text-teal-300/90 mt-0.5">${r.variants.length} Kök Seçeneği</div>
          <div class="text-[11px] text-slate-400 mt-1 leading-snug">${r.desc}</div>
        </button>
      `).join('');

      const activeTier = ROOT_DESTINIES.find(x => x.id === setupChoice.rootId) || ROOT_DESTINIES[0];
      if (setupChoice.specificRootId !== 'random' && !activeTier.variants.some(v => v.id === setupChoice.specificRootId)) {
        setupChoice.specificRootId = 'random';
      }
      document.getElementById('specific-root-hint').textContent = `${activeTier.name} kategorisi`;

      const specGrid = document.getElementById('specific-root-grid');
      const randomCard = `
        <button type="button" data-spec-root="random" class="p-3 rounded-xl border text-left transition ${setupChoice.specificRootId === 'random' ? 'bg-amber-950/35 border-amber-500/70 text-amber-100' : 'bg-[#0c0e13] border-slate-800 text-slate-300 hover:border-slate-600'}">
          <div class="flex items-center justify-between gap-1">
            <span class="text-xs font-bold">🎲 Rastgele Gelsin (${activeTier.name})</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-amber-300">Kader</span>
          </div>
          <div class="text-[11px] text-slate-400 mt-1 leading-snug">Oyun başlarken "${activeTier.name}" havuzundan rastgele bir Ruh Kökü ve Fizik belirlenir.</div>
        </button>
      `;
      specGrid.innerHTML = randomCard + activeTier.variants.map(v => `
        <button type="button" data-spec-root="${v.id}" class="p-3 rounded-xl border text-left transition ${setupChoice.specificRootId === v.id ? 'bg-teal-950/45 border-teal-400/80 text-teal-100' : 'bg-[#0c0e13] border-slate-800 text-slate-300 hover:border-slate-600'}">
          <div class="flex items-center justify-between gap-1">
            <span class="text-xs font-bold">${v.rootName}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-teal-300 shrink-0">Qi ×${v.qiMult}</span>
          </div>
          <div class="text-[11px] text-amber-300/90 mt-0.5">Fizik: ${v.physique}</div>
          <div class="text-[11px] text-teal-300/95 mt-1 leading-snug font-medium">✦ ${v.perkText || v.desc}</div>
        </button>
      `).join('');

      specGrid.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        setupChoice.specificRootId = b.dataset.specRoot;
        SoundFX.click();
        renderSetup();
      }));

      // Render 1-10 Attributes Grid (with rare treasure cap break >10 in-game)
      const attrTotal = Object.values(setupChoice.attrs).reduce((a, b) => a + b, 0);
      document.getElementById('attr-total-badge').textContent = `Toplam: ${attrTotal} / 70`;
      const attrGrid = document.getElementById('attributes-grid');
      const scaleLabels = ['', 'Zayıf', 'Düşük', 'Sıradan', 'Orta', 'Dengeli', 'İyi', 'Yüksek', 'Üstün', 'Dahi', 'Efsanevi'];
      attrGrid.innerHTML = ATTRIBUTE_DEFS.map(a => {
        const val = setupChoice.attrs[a.id] || 5;
        return `
          <div class="p-3 rounded-xl bg-[#0c0e13] border border-slate-800 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-slate-100">${a.name}</span>
              <span class="text-[11px] font-semibold text-amber-300">${val} / 10 · ${scaleLabels[val] || 'Efsanevi'}</span>
            </div>
            <div class="grid grid-cols-5 sm:grid-cols-10 gap-1">
              ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `
                <button type="button" data-attr-key="${a.id}" data-attr-val="${n}" class="py-1 rounded-lg text-[11px] font-bold border transition ${
                  val === n
                    ? 'bg-amber-500 border-amber-400 text-slate-950'
                    : n < val
                      ? 'bg-amber-950/40 border-amber-700/50 text-amber-200 hover:border-amber-500'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600'
                }">${n}</button>
              `).join('')}
            </div>
            <div class="text-[10px] text-slate-400 leading-snug">${a.desc}</div>
          </div>
        `;
      }).join('');

      attrGrid.querySelectorAll('button[data-attr-key]').forEach(b => b.addEventListener('click', () => {
        setupChoice.attrs[b.dataset.attrKey] = Number(b.dataset.attrVal);
        SoundFX.click();
        renderSetup();
      }));

      const philGrid = document.getElementById('philosophy-grid');
      philGrid.innerHTML = PHILOSOPHIES.map(p => `
        <button type="button" data-phil="${p.id}" class="p-3 rounded-xl border text-left transition ${setupChoice.philosophyId === p.id ? 'bg-purple-950/35 border-purple-500/70 text-purple-100' : 'bg-[#0c0e13] border-slate-800 text-slate-300 hover:border-slate-600'}">
          <div class="text-xs font-bold">${p.name}</div>
          <div class="text-[11px] text-slate-400 mt-1 leading-snug">${p.desc}</div>
        </button>
      `).join('');

      const locGrid = document.getElementById('location-grid');
      locGrid.innerHTML = LOCATIONS.filter(l => l.starter).map(l => `
        <button type="button" data-loc="${l.id}" class="p-3 rounded-xl border text-left transition ${setupChoice.locationId === l.id ? 'bg-rose-950/35 border-rose-500/70 text-rose-100' : 'bg-[#0c0e13] border-slate-800 text-slate-300 hover:border-slate-600'}">
          <div class="flex items-center justify-between gap-1">
            <span class="text-xs font-bold">${l.name}</span>
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-teal-300">Qi: ${l.qiDensity}</span>
          </div>
          <div class="text-[11px] text-slate-400 mt-1 leading-snug">${l.desc}</div>
        </button>
      `).join('');

      const profGrid = document.getElementById('profession-grid');
      profGrid.innerHTML = PROFESSIONS.map(p => `
        <button type="button" data-prof="${p.id}" class="p-2.5 rounded-xl border text-left transition ${setupChoice.professionId === p.id ? 'bg-amber-950/30 border-amber-500/70 text-amber-100' : 'bg-[#0c0e13] border-slate-800 text-slate-300 hover:border-slate-600'}">
          <div class="text-xs font-bold">${p.name}</div>
          <div class="text-[10px] text-slate-400 mt-0.5">${p.desc}</div>
        </button>
      `).join('');

      // Attach listeners
      originGrid.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { setupChoice.originId = b.dataset.origin; SoundFX.click(); renderSetup(); }));
      rootGrid.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { setupChoice.rootId = b.dataset.root; SoundFX.click(); renderSetup(); }));
      philGrid.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { setupChoice.philosophyId = b.dataset.phil; SoundFX.click(); renderSetup(); }));
      locGrid.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { setupChoice.locationId = b.dataset.loc; SoundFX.click(); renderSetup(); }));
      profGrid.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { setupChoice.professionId = b.dataset.prof; SoundFX.click(); renderSetup(); }));

      // Turning Points
      const tpGrid = document.getElementById('turning-point-grid');
      if (tpGrid) {
        tpGrid.innerHTML = TURNING_POINTS.map(tp => `
          <button type="button" data-tp-id="${tp.id}" class="p-2.5 rounded-xl border text-left transition ${setupChoice.turningPointId === tp.id ? 'bg-rose-950/35 border-rose-500/70 text-rose-100' : 'bg-[#0c0e13] border-slate-800 text-slate-300 hover:border-slate-600'}">
            <div class="text-xs font-bold">${tp.name}</div>
            <div class="text-[10px] text-amber-300 mt-0.5">${tp.bonusText}</div>
            <div class="text-[11px] text-slate-400 mt-1 leading-snug">${tp.desc}</div>
          </button>
        `).join('');
        tpGrid.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
          setupChoice.turningPointId = b.dataset.tpId; SoundFX.click(); renderSetup();
        }));
      }

      // Dao Oaths
      const oathGrid = document.getElementById('oath-grid');
      if (oathGrid) {
        oathGrid.innerHTML = DAO_OATHS.map(oa => `
          <button type="button" data-oath-id="${oa.id}" class="p-2.5 rounded-xl border text-left transition ${setupChoice.oathId === oa.id ? 'bg-purple-950/40 border-purple-500/70 text-purple-100' : 'bg-[#0c0e13] border-slate-800 text-slate-300 hover:border-slate-600'}">
            <div class="text-xs font-bold">${oa.name}</div>
            <div class="text-[10px] text-slate-400 mt-0.5">${oa.desc}</div>
          </button>
        `).join('');
        oathGrid.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
          setupChoice.oathId = b.dataset.oathId; SoundFX.click(); renderSetup();
        }));
      }

      // Destiny Traits (max 2)
      const trGrid = document.getElementById('traits-grid');
      const trBadge = document.getElementById('traits-count-badge');
      if (trGrid) {
        trBadge.textContent = `${setupChoice.traits.length} / 2 Seçili`;
        trGrid.innerHTML = DESTINY_TRAITS.map(tr => {
          const picked = setupChoice.traits.includes(tr.id);
          return `
            <button type="button" data-trait-id="${tr.id}" class="p-2.5 rounded-xl border text-left transition ${picked ? 'bg-amber-950/40 border-amber-500/75 text-amber-100' : 'bg-[#0c0e13] border-slate-800 text-slate-300 hover:border-slate-600'}">
              <div class="text-xs font-bold">${picked ? '✓ ' : ''}${tr.name}</div>
              <div class="text-[10px] text-teal-300 mt-0.5">${tr.desc}</div>
            </button>
          `;
        }).join('');
        trGrid.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
          const id = b.dataset.traitId;
          if (setupChoice.traits.includes(id)) {
            setupChoice.traits = setupChoice.traits.filter(x => x !== id);
          } else if (setupChoice.traits.length < 2) {
            setupChoice.traits.push(id);
          } else {
            setupChoice.traits.shift();
            setupChoice.traits.push(id);
          }
          SoundFX.click();
          renderSetup();
        }));
      }

      // Update Preview
      const o = ORIGINS.find(x => x.id === setupChoice.originId);
      const rTier = ROOT_DESTINIES.find(x => x.id === setupChoice.rootId);
      const rSpec = setupChoice.specificRootId === 'random' ? null : rTier.variants.find(v => v.id === setupChoice.specificRootId);
      const p = PHILOSOPHIES.find(x => x.id === setupChoice.philosophyId);
      const l = LOCATIONS.find(x => x.id === setupChoice.locationId);
      const pr = PROFESSIONS.find(x => x.id === setupChoice.professionId);
      const nameVal = document.getElementById('input-name').value.trim() || 'Lin Feng';

      document.getElementById('setup-preview').innerHTML = `
        <div class="flex justify-between border-b border-slate-800/80 pb-1.5"><span class="text-slate-400">İsim &amp; Lakap:</span><strong class="text-slate-100 text-right">${nameVal} (${document.getElementById('input-epithet').value.trim() || 'Yolcu'})</strong></div>
        <div class="flex justify-between border-b border-slate-800/80 pb-1.5"><span class="text-slate-400">Başlangıç Yaşı:</span><span class="text-slate-200">${document.getElementById('input-age').value}</span></div>
        <div class="flex justify-between border-b border-slate-800/80 pb-1.5"><span class="text-slate-400">Dönüm Noktası:</span><span class="text-rose-300 text-right">${TURNING_POINTS.find(x => x.id === setupChoice.turningPointId).name}</span></div>
        <div class="flex justify-between border-b border-slate-800/80 pb-1.5"><span class="text-slate-400">Büyük Yemin:</span><span class="text-purple-300 text-right">${DAO_OATHS.find(x => x.id === setupChoice.oathId).name}</span></div>
        <div class="flex justify-between border-b border-slate-800/80 pb-1.5"><span class="text-slate-400">Irk &amp; Cinsiyet:</span><strong class="text-purple-200">${(PLAYER_RACES.find(x => x.id === setupChoice.playerRaceId) || PLAYER_RACES[0]).name} (${setupChoice.gender === 'female' ? 'Kadın' : 'Erkek'})</strong></div>
        <div class="flex justify-between border-b border-slate-800/80 pb-1.5"><span class="text-slate-400">Köken:</span><strong class="text-amber-200">${o.name}</strong></div>
        <div class="flex justify-between border-b border-slate-800/80 pb-1.5"><span class="text-slate-400">Ruh Kökü:</span><strong class="text-teal-300 text-right">${rSpec ? rSpec.rootName : `Rastgele (${rTier.name})`}</strong></div>
        <div class="flex justify-between border-b border-slate-800/80 pb-1.5"><span class="text-slate-400">Fizik:</span><span class="text-slate-200 text-right">${rSpec ? rSpec.physique : 'Başlangıçta Belirlenecek'}</span></div>
        <div class="flex justify-between border-b border-slate-800/80 pb-1.5"><span class="text-slate-400">Dao Yolu:</span><strong class="text-purple-300">${p.name}</strong></div>
        <div class="flex justify-between border-b border-slate-800/80 pb-1.5"><span class="text-slate-400">Mekan:</span><span class="text-rose-200 text-right">${l.name}</span></div>
        <div class="flex justify-between border-b border-slate-800/80 pb-1.5"><span class="text-slate-400">Yan Meslek:</span><span class="text-amber-300">${pr.name}</span></div>
        <div class="pt-1">
          <div class="text-slate-400 mb-1">Nitelikler (1–10 · Hazineyle 10+):</div>
          <div class="grid grid-cols-2 gap-1 text-[11px]">
            ${ATTRIBUTE_DEFS.map(a => `<div class="flex justify-between bg-[#0a0b0e] px-2 py-0.5 rounded border border-slate-800/80"><span class="text-slate-400 truncate">${a.name.split(' ')[0]}</span><strong class="text-amber-300">${setupChoice.attrs[a.id] || 5}/10</strong></div>`).join('')}
          </div>
        </div>
      `;

      // Check existing save & Ancestor Legacy (New Game+)
      const saved = safeStorageGet(SAVE_KEY);
      document.getElementById('btn-load-save').classList.toggle('hidden', !saved);
      const ancRaw = safeStorageGet('karanlik_dao_ancestor_v1');
      const ancBanner = document.getElementById('ancestor-legacy-banner');
      if (ancBanner) {
        if (ancRaw) {
          try {
            const anc = JSON.parse(ancRaw);
            ancBanner.classList.remove('hidden');
            document.getElementById('ancestor-legacy-desc').textContent = `Ata: ${anc.name} (${anc.realm}) · Miras: "${anc.techName}" tekniği${anc.equip ? `, "${anc.equip.name}" hazinesi` : ''} ve +${anc.stonesLow} Alt Taş!`;
          } catch (e) { ancBanner.classList.add('hidden'); }
        } else {
          ancBanner.classList.add('hidden');
        }
      }
    }

    function startNewGame() {
      const name = document.getElementById('input-name').value.trim() || 'Lin Feng';
      const origin = ORIGINS.find(x => x.id === setupChoice.originId);
      const rootTier = ROOT_DESTINIES.find(x => x.id === setupChoice.rootId);
      const chosenVariant = setupChoice.specificRootId === 'random'
        ? pick(rootTier.variants)
        : (rootTier.variants.find(v => v.id === setupChoice.specificRootId) || rootTier.variants[0]);
      const root = {
        id: rootTier.id,
        tierName: rootTier.name,
        variantId: chosenVariant.id,
        rootName: chosenVariant.rootName,
        physique: chosenVariant.physique,
        quality: chosenVariant.quality,
        qiMult: chosenVariant.qiMult,
        btBonus: chosenVariant.btBonus,
        enlightenBonus: chosenVariant.enlightenBonus || 0,
        combatBonus: chosenVariant.combatBonus || 0,
        hdResist: chosenVariant.hdResist || 0,
        desc: chosenVariant.desc,
        perkText: chosenVariant.perkText || chosenVariant.desc,
        awakenLv: 0
      };
      const philosophy = PHILOSOPHIES.find(x => x.id === setupChoice.philosophyId);
      const profession = PROFESSIONS.find(x => x.id === setupChoice.professionId);

      const inv = { qi_pill: 1 };
      if (origin.bonusItem) inv[origin.bonusItem.id] = (inv[origin.bonusItem.id] || 0) + origin.bonusItem.qty;

      const pickedAv = PLAYER_AVATARS.find(a => a.id === setupChoice.avatarId) || PLAYER_AVATARS[0];
      const epithet = document.getElementById('input-epithet').value.trim() || 'Sessiz Yolcu';
      const startAgeVal = Number(document.getElementById('input-age').value) || 16;
      const customBackstory = document.getElementById('input-backstory').value.trim();
      const tpObj = TURNING_POINTS.find(x => x.id === setupChoice.turningPointId) || TURNING_POINTS[0];
      const oathObj = DAO_OATHS.find(x => x.id === setupChoice.oathId) || DAO_OATHS[0];

      G = {
        name,
        epithet,
        avatarImg: pickedAv.img,
        gender: setupChoice.gender || 'male',
        playerRace: PLAYER_RACES.find(x => x.id === setupChoice.playerRaceId) || PLAYER_RACES[0],
        turningPoint: tpObj,
        oath: oathObj,
        traits: [...setupChoice.traits],
        backstory: customBackstory || `${origin.desc} ${tpObj.desc}`,
        npcQuests: { lin_xue: 0, master_gu: 0, shen_yan: 0, mo_sha: 0, su_yan: 0, bai_mei: 0, ye_qing: 0 },
        npcRoles: {},
        startAge: startAgeVal,
        age: startAgeVal,
        totalMonths: 0,
        year: 1,
        seasonIdx: 0,
        turn: 1,
        origin,
        root,
        attrs: { ...setupChoice.attrs },
        philosophy,
        profession,
        professionLevel: 1,
        professions: {
          alchemy: { level: profession.id === 'alchemy' ? 1 : 1, xp: profession.id === 'alchemy' ? 40 : 0 },
          formation: { level: 1, xp: profession.id === 'formation' ? 40 : 0 },
          forging: { level: 1, xp: profession.id === 'forging' ? 40 : 0 },
          taming: { level: 1, xp: profession.id === 'taming' ? 40 : 0 }
        },
        locationId: setupChoice.locationId,
        startLocationId: setupChoice.locationId,
        realmIdx: 1, // Qi Yoğunlaştırma 1. Katman
        qiProgress: 15,
        burnedLifespan: 0,
        health: 100,
        meridianState: root.variantId === 'void_cracked' ? 'Hassas (Çatlak Kök)' : 'Sağlam',
        foundationCrack: false,
        pillPoison: 0,
        heartDemon: origin.heartDemon,
        wounds: [],
        techniques: [
          { ...origin.startTech },
          { name: root.id === 'rare' ? 'Yıldırım-Buz Avucu' : 'Temel Savunma Duruşu', mastery: 0, type: 'Teknik' }
        ],
        enlightenmentCount: 0,
        stonesLow: origin.stonesLow,
        stonesMid: 0,
        stonesHigh: 0,
        inventory: inv,
        reputation: `${origin.rep} · ${philosophy.repBonus}`,
        npcs: [{ ...origin.npc, affinity: statusToDefaultAffinity(origin.npc.status), status: getRelationMeta(statusToDefaultAffinity(origin.npc.status)).label, dead: false }],
        flags: {},
        recentSceneIds: [],
        story: {
          arcIdx: 0,
          step: 0, // 0, 1, 2 within each 3-part Story Arc
          cycle: 1,
          choice1: null,
          choice2: null,
          lastSummary: '',
          bridgeNote: '',
          activeSideId: null,
          sideProgress: { lost_furnace: 0, ghost_caravan: 0, sword_shadow: 0, blood_cub: 0 }
        },
        lastTimeskip: null,
        sect: null, // { id, name, rankIdx, contrib }
        cave: { qiArray: 0, garden: 0, traps: 0, lastHarvestYear: 0 },
        lastSecretRealmYear: -5,
        beast: null, // { name, stageIdx, xp, power }
        artifact: null, // { name, spiritLv, bound, power }
        soulEssence: 0,
        soulPuppetLv: 0,
        bounty: 0,
        worldEvent: { text: 'Diyarlarda fırtına öncesi sessizlik hakim.', qiMod: 1.0 },
        daoCompanion: null,
        daoCompanions: [], // supports multiple logically bonded Dao Companions
        headCompanion: null,
        companionLevels: {},
        haremHarmony: 85,
        heirs: [],
        wantHeirs: false,
        expectingHeirs: [],
        jadeLetters: [],
        keepsakes: {},
        equipped: { weapon: null, armor: null, treasure: null },
        equipBag: [],
        marketStock: [],
        lastFestivalYear: 0,
        servants: { count: 0, role: 'herbs' },
        disciple: null, // { name, level }
        pocketWorld: { unlocked: false, level: 1, veinLv: 1, herbLv: 1, lastHarvestYear: 0 },
        meridians: [false, false, false, false, false, false, false, false],
        bodyLevel: 1,
        soulLevel: 1,
        bloodline: { name: pick(['Kadim Ejderha Soyu', 'Kızıl Anka Kanı', 'Hiçlik Gölge Soyu']), purity: 10 },
        laws: { sword: 0, fire: 0, time: 0, space: 0, lifeDeath: 0 },
        karma: 0, // +Heavenly Grace / -Karmic Debt
        clone: { unlocked: false, task: 'idle', level: 1 },
        titles: [],
        clues: [],
        secretSolved: false,
        ascendedUpperRealm: false,
        lastTournamentYear: -10,
        chronicle: [],
        lastOutcome: null,
        gameOver: false,
        currentScene: null
      };

      // Apply Legacy Reincarnation bonus if saved
      const legacyRaw = safeStorageGet('karanlik_dao_legacy_v1');
      if (legacyRaw) {
        try {
          const leg = JSON.parse(legacyRaw);
          G.stonesLow += leg.stones || 30;
          if (leg.techName && !G.techniques.some(t => t.name === leg.techName)) {
            G.techniques.push({ name: leg.techName, mastery: 1, type: 'Miras' });
          }
          safeStorageSet('karanlik_dao_legacy_v1', '');
          showToast(`Önceki hayatının mirası uyandı! (+${leg.stones || 30} Ruh Taşı)`, 'success');
        } catch (e) {}
      }

      // Apply Turning Point & Destiny Traits
      tpObj.apply();
      if (setupChoice.traits.includes('sword_heart')) { G.laws.sword = Math.min(100, (G.laws.sword || 0) + 8); }
      if (chosenVariant.startLaw) {
        Object.entries(chosenVariant.startLaw).forEach(([lk, lv]) => {
          G.laws[lk] = Math.min(100, (G.laws[lk] || 0) + lv);
        });
      }
      if (chosenVariant.startBody) G.bodyLevel += chosenVariant.startBody;
      if (chosenVariant.startSoul) G.soulLevel += chosenVariant.startSoul;
      if (chosenVariant.id === 'dragon_blood_root') { ensureRaceState(); G.races.dragon_clan.relation = 25; }
      if (chosenVariant.id === 'phoenix_nirvana_root') { ensureRaceState(); G.races.phoenix_clan.relation = 25; }
      // Apply chosen Player Race innate bonuses
      const pRaceId = G.playerRace ? G.playerRace.id : 'human';
      if (pRaceId === 'human') { G.attrs.comprehension = Math.min(15, (G.attrs.comprehension || 5) + 1); }
      else if (pRaceId === 'dragon') { G.bodyLevel += 1; G.attrs.vitality = Math.min(15, (G.attrs.vitality || 5) + 1); ensureRaceState(); G.races.dragon_clan.relation = clamp(G.races.dragon_clan.relation + 25, -100, 100); }
      else if (pRaceId === 'phoenix') { G.laws.fire = Math.min(100, (G.laws.fire || 0) + 8); G.attrs.qiAffinity = Math.min(15, (G.attrs.qiAffinity || 5) + 1); ensureRaceState(); G.races.phoenix_clan.relation = clamp(G.races.phoenix_clan.relation + 25, -100, 100); }
      else if (pRaceId === 'demon') { G.attrs.cunning = Math.min(15, (G.attrs.cunning || 5) + 1); G.soulEssence = (G.soulEssence || 0) + 1; ensureRaceState(); G.races.demon_race.relation = clamp(G.races.demon_race.relation + 25, -100, 100); }
      else if (pRaceId === 'fox') { G.attrs.charisma = Math.min(15, (G.attrs.charisma || 5) + 1); G.attrs.luck = Math.min(15, (G.attrs.luck || 5) + 1); ensureRaceState(); G.races.fox_clan.relation = clamp(G.races.fox_clan.relation + 25, -100, 100); }
      else if (pRaceId === 'moon_elf') { G.laws.time = Math.min(100, (G.laws.time || 0) + 8); G.attrs.comprehension = Math.min(15, (G.attrs.comprehension || 5) + 1); ensureRaceState(); G.races.moon_elf_clan.relation = clamp(G.races.moon_elf_clan.relation + 25, -100, 100); }
      if (setupChoice.traits.includes('golden_luck')) { G.stonesLow += 25; }
      if (setupChoice.traits.includes('herb_eyes')) { addInventory('spirit_herb', 2); gainProfessionXp('alchemy', 35); }
      if (setupChoice.traits.includes('noble_heir')) { G.stonesMid += 1; }
      if (setupChoice.traits.includes('shadow_step')) { addInventory('talisman_mist', 2); }
      // Apply Ancestor Legacy (Reincarnation / New Game+) if checked
      const ancChk = document.getElementById('chk-inherit-ancestor');
      const ancRaw2 = safeStorageGet('karanlik_dao_ancestor_v1');
      if (ancRaw2 && (!ancChk || ancChk.checked)) {
        try {
          const anc = JSON.parse(ancRaw2);
          G.stonesLow += (anc.stonesLow || 40);
          if (anc.tech && !G.techniques.some(t => t.name === anc.tech.name)) G.techniques.push({ ...anc.tech, mastery: 1 });
          if (anc.equip) G.equipBag.push({ ...anc.equip, uid: 'anc_' + Date.now() });
          if (Array.isArray(G.titles) && !G.titles.includes('Kadim Ata Varisi')) G.titles.push('Kadim Ata Varisi');
        } catch (e) {}
      }
      if (epithet) G.titles.push(epithet);
      G.chronicle.push({
        turn: 0,
        time: 'Yıl 1 · Başlangıç',
        title: `📜 Geçmiş & Yemin: ${oathObj.name}`,
        text: G.backstory,
        deltas: [tpObj.name, ...setupChoice.traits.map(id => DESTINY_TRAITS.find(t => t.id === id).name)]
      });
      refreshDynamicMarket(true);
      G.currentScene = buildScene();
      SoundFX.gong();
      openGameScreen();
      renderAll();
    }

    function openGameScreen() {
      document.getElementById('screen-setup').classList.add('hidden');
      document.getElementById('screen-game').classList.remove('hidden');
      document.getElementById('top-game-controls').classList.remove('hidden');
      document.getElementById('top-game-controls').classList.add('flex');
      document.getElementById('modal-gameover').classList.add('hidden');
      switchTab('scene');
    }

    // ---------- MAIN UI RENDERING ----------
    let activeTab = 'scene';
    function switchTab(tabName) {
      activeTab = tabName;
      ['scene', 'cultivate', 'craft', 'sect', 'assets', 'dao', 'travel', 'relations', 'races', 'chronicle'].forEach(t => {
        document.getElementById(`tab-${t}`).classList.toggle('hidden', t !== tabName);
      });
      document.querySelectorAll('.game-tab-btn').forEach(btn => {
        const active = btn.dataset.tab === tabName;
        btn.className = `game-tab-btn py-2 px-1 rounded-xl border transition flex flex-col items-center justify-center gap-1 ${
          active
            ? 'bg-amber-500/20 border-amber-500/70 text-amber-200 shadow-lg'
            : 'bg-[#111318] border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700'
        }`;
      });
    }

    function renderAll() {
      if (!G) return;
      document.getElementById('top-time-text').textContent = `Sahne ${G.turn} · Yıl ${G.year} (${SEASONS[G.seasonIdx]})`;
      renderScene();
      renderStoryQuestsPanel();
      renderDaoCompass();
      renderSecretRealmsGrid();
      if (typeof getActiveCosmeticColors === "function") { const cc = getActiveCosmeticColors(); document.querySelectorAll(".dao-portrait-live").forEach(el => { el.style.borderColor = cc.robe.border; el.style.boxShadow = `0 0 14px ${cc.aura.color}88`; }); }
      renderCultivateTab();
      renderCraftTab();
      renderWorldBar();
      renderDaoTab();
      renderSectTab();
      renderHeavenlyRanking();
      renderAssetsTab();
      renderBuildingsPanel();
      renderTravelTab();
      renderRelationsTab();
      renderFamilyTree();
      renderRacesTab();
      updateCoalitionWarUI();
      renderChronicleTab();
      renderStatusPanel();
      applyDaoTheme();
      renderMasterWhisper();
      renderMeridianSvg();
      renderWorldMapSvg();
      lucide.createIcons();
    }

    let techFilter = 'all';
    let invFilter = 'all';

    function triggerFx(type = 'gold') {
      const ov = document.getElementById('fx-overlay');
      if (!ov) return;
      ov.style.background = type === 'crimson'
        ? 'radial-gradient(circle, rgba(220,38,38,0.28) 0%, transparent 70%)'
        : type === 'jade'
          ? 'radial-gradient(circle, rgba(45,212,191,0.28) 0%, transparent 70%)'
          : 'radial-gradient(circle, rgba(212,163,83,0.32) 0%, transparent 70%)';
      ov.style.opacity = '1';
      if (type === 'crimson') {
        const gEl = document.getElementById('screen-game');
        if (gEl) { gEl.classList.remove('animate-shake'); void gEl.offsetWidth; gEl.classList.add('animate-shake'); }
      }
      setTimeout(() => { ov.style.opacity = '0'; }, 420);
    }

    function applyDaoTheme() {
      if (!G || !G.philosophy) return;
      document.documentElement.setAttribute('data-dao-theme', G.philosophy.id);
    }

    function renderMasterWhisper() {
      const txt = document.getElementById('master-whisper-text');
      const btn = document.getElementById('btn-whisper-action');
      if (!txt || !btn || !G) return;
      if (G.qiProgress >= 100) {
        txt.textContent = 'Kadim Usta Fısıltısı: Qi depon %100 doldu! Dar boğazı kırmak için Atılım odasına geç.';
        btn.textContent = 'Atılıma Git'; btn.dataset.targetTab = 'cultivate';
      } else if (G.pillPoison >= 35) {
        txt.textContent = `Kadim Usta Fısıltısı: Hap Zehri %${G.pillPoison}! İnzivadan Meridyen Arındırma yap.`;
        btn.textContent = 'Arındır'; btn.dataset.targetTab = 'cultivate';
      } else if (G.heartDemon >= 45) {
        txt.textContent = `Kadim Usta Fısıltısı: İç İblis %${G.heartDemon} seviyesinde; Zihin Sükuneti çalışmalısın.`;
        btn.textContent = 'Sükunet'; btn.dataset.targetTab = 'cultivate';
      } else if (G.health <= 50) {
        txt.textContent = 'Kadim Usta Fısıltısı: Sağlığın tehlikede! Çantadan şifa hapı kullan veya kısa inzivaya çekil.';
        btn.textContent = 'Çanta'; btn.dataset.targetTab = 'craft';
      } else if (!G.sect) {
        txt.textContent = 'Kadim Usta Fısıltısı: Bir tarikata katılarak düzenli ruh taşı maaşı ve görevler açabilirsin.';
        btn.textContent = 'Tarikat'; btn.dataset.targetTab = 'sect';
      } else {
        txt.textContent = 'Kadim Usta Fısıltısı: 8 Meridyenini açmak ve teknik çalışmak savaş gücünü hızla katlar.';
        btn.textContent = 'Yasalar'; btn.dataset.targetTab = 'dao';
      }
    }

    function renderMeridianSvg() {
      const g = document.getElementById('meridian-svg-nodes');
      if (!g || !G) return;
      const coords = [[70,56],[70,74],[70,92],[70,126],[52,72],[88,72],[52,102],[88,102]];
      g.innerHTML = coords.map(([cx, cy], i) => {
        const open = G.meridians && G.meridians[i];
        return `<circle cx="${cx}" cy="${cy}" r="${open ? 5.5 : 3.5}" fill="${open ? '#2dd4bf' : '#334155'}" stroke="${open ? '#fef08a' : '#475569'}" stroke-width="1.2"/>`;
      }).join('');
    }

    let selectedMapLocId = null;

    const RACE_HOMELAND_MAP = {
      jade_moon_palace:      { tag: '🌸 Kadın Tarikatı', color: '#f472b6' },
      northern_ice_ruin:     { tag: '❄ Buz Klanı', color: '#38bdf8' },
      flame_alchemy_ruin:    { tag: '🔥 Anka Klanı', color: '#fb923c' },
      crimson_dragon_abyss:  { tag: '🐉 Ejderha', color: '#f43f5e' },
      dark_moon_capital:     { tag: '👁 İblis Tahtı', color: '#c084fc' },
      thousand_year_forest:  { tag: '🦊 Tilki Klanı', color: '#f59e0b' },
      immortal_mist_isle:    { tag: '🌙 Ay Elf', color: '#a5b4fc' },
      central_immortal_city: { tag: '🏛 İmparatorluk', color: '#fde047' }
    };

    const MAP_COORDS = {
      jade_moon_palace:      { x: 112, y: 232, short: 'Yeşim Ay Sarayı' },
      jade_lotus_valley:     { x: 96,  y: 378, short: 'Yeşim Nilüfer Vadisi' },
      crimson_sect:          { x: 186, y: 304, short: 'Kızıl Sis Tarikatı' },
      jade_cave:             { x: 266, y: 368, short: 'Yeşim Bulut Dağı' },
      broken_sword_town:     { x: 148, y: 446, short: 'Kırık Kılıç Kasabası' },
      bone_valley:           { x: 274, y: 492, short: 'Kemik Vadisi' },
      silver_lotus_marsh:    { x: 422, y: 472, short: 'Gümüş Nilüfer Bataklığı' },
      flame_alchemy_ruin:    { x: 552, y: 416, short: 'Alevli Vadi (Anka)' },
      thousand_year_forest:  { x: 718, y: 448, short: 'Bin Yıllık Ruh Ormanı' },
      iron_hammer_citadel:   { x: 396, y: 314, short: 'Demir Çekiç Kalesi' },
      sky_sword_peak:        { x: 492, y: 214, short: 'Gök Kılıcı Zirvesi' },
      central_immortal_city: { x: 576, y: 298, short: 'Xuanhuang Başkenti' },
      northern_ice_ruin:     { x: 256, y: 162, short: 'Kuzey Buz Harabesi' },
      crimson_dragon_abyss:  { x: 632, y: 136, short: 'Kızıl Ejderha Uçurumu' },
      dark_moon_capital:     { x: 778, y: 274, short: 'Karanlık Ay Başkenti' },
      immortal_mist_isle:    { x: 874, y: 174, short: 'Ölümsüz Sis Adası' },
      star_palace_heaven:    { x: 892, y: 74,  short: 'Yıldız Gök Sarayı' }
    };

    const MAP_ROADS = [
      ['jade_lotus_valley', 'jade_moon_palace'],
      ['jade_lotus_valley', 'broken_sword_town'],
      ['jade_lotus_valley', 'crimson_sect'],
      ['jade_moon_palace', 'northern_ice_ruin'],
      ['crimson_sect', 'jade_cave'],
      ['crimson_sect', 'broken_sword_town'],
      ['broken_sword_town', 'bone_valley'],
      ['broken_sword_town', 'jade_cave'],
      ['jade_cave', 'northern_ice_ruin'],
      ['bone_valley', 'silver_lotus_marsh'],
      ['jade_cave', 'iron_hammer_citadel'],
      ['silver_lotus_marsh', 'flame_alchemy_ruin'],
      ['silver_lotus_marsh', 'iron_hammer_citadel'],
      ['iron_hammer_citadel', 'sky_sword_peak'],
      ['iron_hammer_citadel', 'central_immortal_city'],
      ['northern_ice_ruin', 'sky_sword_peak'],
      ['sky_sword_peak', 'central_immortal_city'],
      ['sky_sword_peak', 'crimson_dragon_abyss'],
      ['central_immortal_city', 'flame_alchemy_ruin'],
      ['central_immortal_city', 'crimson_dragon_abyss'],
      ['flame_alchemy_ruin', 'thousand_year_forest'],
      ['central_immortal_city', 'dark_moon_capital'],
      ['crimson_dragon_abyss', 'dark_moon_capital'],
      ['thousand_year_forest', 'dark_moon_capital'],
      ['dark_moon_capital', 'immortal_mist_isle'],
      ['crimson_dragon_abyss', 'immortal_mist_isle'],
      ['immortal_mist_isle', 'star_palace_heaven']
    ];

    function renderWorldMapSvg() {
      const svg = document.getElementById('world-map-svg');
      const panel = document.getElementById('map-selected-panel');
      if (!svg || !G) return;
      if (!selectedMapLocId || !LOCATIONS.some(l => l.id === selectedMapLocId)) {
        selectedMapLocId = G.locationId;
      }

      let html = `
        <defs>
          <radialGradient id="xianxiaSea" cx="50%" cy="48%" r="72%">
            <stop offset="0%" stop-color="#0d172a"/>
            <stop offset="65%" stop-color="#080e1c"/>
            <stop offset="100%" stop-color="#04070e"/>
          </radialGradient>
          <linearGradient id="continentBase" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#17202b"/>
            <stop offset="50%" stop-color="#1a1822"/>
            <stop offset="100%" stop-color="#141824"/>
          </linearGradient>
          <linearGradient id="northIceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#13293d" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#1e293b" stop-opacity="0.72"/>
          </linearGradient>
          <linearGradient id="swBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#112a27" stop-opacity="0.94"/>
            <stop offset="100%" stop-color="#182228" stop-opacity="0.86"/>
          </linearGradient>
          <linearGradient id="southFlameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#2b1815" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#18241f" stop-opacity="0.88"/>
          </linearGradient>
          <linearGradient id="centerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#292117" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#1f1a29" stop-opacity="0.88"/>
          </linearGradient>
          <linearGradient id="eastDemonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#261436" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#140c21" stop-opacity="0.92"/>
          </linearGradient>
          <linearGradient id="heavenIsleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#3a2c12" stop-opacity="0.96"/>
            <stop offset="100%" stop-color="#1c273b" stop-opacity="0.94"/>
          </linearGradient>
          <filter id="softGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        <rect x="0" y="0" width="1000" height="580" fill="url(#xianxiaSea)"/>
        <rect x="8" y="8" width="984" height="564" rx="10" fill="none" stroke="#d4a353" stroke-width="1.2" opacity="0.35"/>
        <rect x="14" y="14" width="972" height="552" rx="7" fill="none" stroke="#d4a353" stroke-width="0.6" stroke-dasharray="4,4" opacity="0.25"/>

        <g fill="none" stroke="#38bdf8" stroke-width="0.8" opacity="0.16">
          <path d="M 35,95 Q 55,88 75,95 T 115,95"/>
          <path d="M 55,535 Q 80,527 105,535 T 155,535"/>
          <path d="M 790,515 Q 820,506 850,515 T 910,515"/>
          <path d="M 885,375 Q 915,367 945,375"/>
          <path d="M 445,42 Q 475,34 505,42 T 565,42"/>
        </g>

        <g transform="translate(28, 36)">
          <text x="0" y="0" fill="#fde68a" font-family="Cinzel, serif" font-size="14" font-weight="800" letter-spacing="2">KADİM XUANHUANG KITASI</text>
          <text x="0" y="15" fill="#94a3b8" font-size="9.5" letter-spacing="0.8">Beş Büyük Eyalet · Yıldız Denizi &amp; Yüzen Gök Adaları</text>
        </g>

        <path d="M 82,252 C 95,185 152,118 228,94 C 312,68 418,74 512,86 C 598,64 686,78 725,134 C 742,175 712,216 704,262 C 718,312 746,356 762,414 C 774,464 745,512 686,522 C 618,534 552,494 494,518 C 428,544 352,542 276,536 C 198,530 112,512 82,456 C 56,406 68,322 82,252 Z"
              fill="url(#continentBase)" stroke="#d4a353" stroke-width="2.2" stroke-linejoin="round" opacity="0.96"/>

        <path d="M 118,225 C 148,146 218,98 312,84 C 425,74 532,88 625,78 C 685,80 722,124 714,175 C 675,204 596,202 522,196 C 428,192 332,218 242,248 C 188,256 144,248 118,225 Z"
              fill="url(#northIceGrad)" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="5,3" opacity="0.9"/>
        <text x="415" y="108" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="700" letter-spacing="1.4">KUZEY BUZ &amp; EJDERHA EYALETİ</text>

        <path d="M 86,258 C 142,248 212,256 278,278 C 318,318 334,394 338,472 C 324,522 268,534 198,526 C 122,514 82,474 72,418 C 64,362 72,302 86,258 Z"
              fill="url(#swBorderGrad)" stroke="#2dd4bf" stroke-width="1.6" stroke-linejoin="round" opacity="0.92"/>
        <text x="195" y="282" text-anchor="middle" fill="#5eead4" font-size="9.8" font-weight="700" letter-spacing="1.1">GÜNEYBATI SINIRI (BAŞLANGIÇ)</text>

        <path d="M 278,278 C 342,218 446,192 548,198 C 632,204 684,234 686,294 C 676,348 618,374 522,382 C 432,386 352,374 316,356 Z"
              fill="url(#centerGrad)" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="6,3" opacity="0.9"/>
        <text x="488" y="366" text-anchor="middle" fill="#fde68a" font-size="10" font-weight="700" letter-spacing="1.3">ORTA GÖK &amp; KILIÇ EYALETİ</text>

        <path d="M 324,364 C 412,386 526,384 654,358 C 722,366 762,418 756,474 C 734,518 656,526 574,510 C 492,518 408,540 338,526 C 324,474 328,412 324,364 Z"
              fill="url(#southFlameGrad)" stroke="#fb923c" stroke-width="1.4" stroke-dasharray="5,3" opacity="0.9"/>
        <text x="562" y="502" text-anchor="middle" fill="#fdba74" font-size="9.8" font-weight="700" letter-spacing="1.2">GÜNEY ALEV &amp; RUH DİYARI</text>

        <path d="M 738,218 C 776,198 818,214 832,256 C 842,302 824,344 786,352 C 748,354 726,318 726,274 Z"
              fill="url(#eastDemonGrad)" stroke="#c084fc" stroke-width="2" stroke-linejoin="round"/>
        <text x="782" y="368" text-anchor="middle" fill="#d8b4fe" font-size="9.5" font-weight="700" letter-spacing="1">KARANLIK AY ADASI</text>

        <g filter="url(#softGlow)">
          <path d="M 832,148 C 864,126 918,136 932,174 C 934,204 894,224 854,212 C 824,202 816,172 832,148 Z"
                fill="url(#heavenIsleGrad)" stroke="#fde047" stroke-width="2" stroke-dasharray="5,2"/>
          <path d="M 848,46 C 884,32 938,44 946,78 C 942,106 896,118 858,104 C 836,92 834,64 848,46 Z"
                fill="url(#heavenIsleGrad)" stroke="#fef08a" stroke-width="2.2"/>
        </g>
        <text x="892" y="32" text-anchor="middle" fill="#fef08a" font-size="10" font-weight="800" letter-spacing="1.3">✦ ÜST GÖKLER (YÜZEN ADALAR)</text>

        <path d="M 465,172 Q 418,242 358,284 T 328,396 Q 346,456 378,528" fill="none" stroke="#38bdf8" stroke-width="2.6" opacity="0.42" stroke-linecap="round"/>
        <path d="M 465,172 Q 418,242 358,284 T 328,396 Q 346,456 378,528" fill="none" stroke="#bae6fd" stroke-width="0.9" opacity="0.55" stroke-dasharray="6,6"/>

        <g fill="none" stroke="#94a3b8" stroke-width="1.3" opacity="0.34" stroke-linejoin="round">
          <polyline points="178,154 194,126 210,154 224,132 240,154"/>
          <polyline points="540,148 558,118 576,148 592,126 608,148"/>
          <polyline points="196,332 212,306 228,332"/>
          <polyline points="442,208 458,176 474,208 486,184 500,208"/>
          <polyline points="586,396 602,370 618,396"/>
        </g>

        <text x="726" y="395" text-anchor="middle" fill="#64748b" font-size="8.5" font-style="italic" opacity="0.7">Kan Sisi Boğazı</text>
        <text x="908" y="310" text-anchor="middle" fill="#64748b" font-size="9" font-style="italic" opacity="0.7">Yıldız Denizi</text>

        <g transform="translate(52, 526)" opacity="0.72">
          <circle cx="0" cy="0" r="22" fill="#070a12" stroke="#d4a353" stroke-width="1.2"/>
          <polygon points="0,-17 4,-3 0,-6 -4,-3" fill="#fbbf24"/>
          <polygon points="0,17 4,3 0,6 -4,3" fill="#64748b"/>
          <polygon points="-17,0 -3,-4 -6,0 -3,4" fill="#64748b"/>
          <polygon points="17,0 3,-4 6,0 3,4" fill="#64748b"/>
          <text x="0" y="-25" text-anchor="middle" fill="#fbbf24" font-size="8" font-weight="800">K</text>
          <text x="0" y="31" text-anchor="middle" fill="#94a3b8" font-size="7.5" font-weight="700">G</text>
          <text x="-28" y="3" text-anchor="middle" fill="#94a3b8" font-size="7.5" font-weight="700">B</text>
          <text x="28" y="3" text-anchor="middle" fill="#94a3b8" font-size="7.5" font-weight="700">D</text>
        </g>
      `;

      MAP_ROADS.forEach(([aId, bId]) => {
        const a = MAP_COORDS[aId], b = MAP_COORDS[bId];
        if (!a || !b) return;
        const locA = getLocationObj(aId), locB = getLocationObj(bId);
        const bothOpen = G.realmIdx >= (locA.minRealmIdx || 0) && G.realmIdx >= (locB.minRealmIdx || 0);
        const isHeavenBridge = (bId === 'immortal_mist_isle' || bId === 'star_palace_heaven');
        const mx = (a.x + b.x) / 2 + ((a.y - b.y) * 0.08);
        const my = (a.y + b.y) / 2 + ((b.x - a.x) * 0.08);
        const strokeCol = isHeavenBridge ? '#fde047' : bothOpen ? '#d4a353' : '#475569';
        html += `<path d="M ${a.x},${a.y} Q ${mx},${my} ${b.x},${b.y}" fill="none" stroke="${strokeCol}" stroke-width="${bothOpen ? '1.8' : '1.1'}" stroke-dasharray="${isHeavenBridge ? '3,3' : '5,4'}" opacity="${bothOpen ? '0.62' : '0.28'}"/>`;
      });

      LOCATIONS.forEach(l => {
        const pt = MAP_COORDS[l.id];
        if (!pt) return;
        const unlocked = G.realmIdx >= (l.minRealmIdx || 0);
        const isHere = G.locationId === l.id;
        const isSel = selectedMapLocId === l.id;
        const fill = isHere ? '#14b8a6' : l.starter ? '#10b981' : unlocked ? '#d97706' : '#1e293b';
        const stroke = isSel ? '#ffffff' : isHere ? '#fef08a' : l.starter ? '#6ee7b7' : unlocked ? '#fde68a' : '#64748b';
        const crest = RACE_HOMELAND_MAP[l.id];
        html += `
          <g class="map-loc-node cursor-pointer" data-map-loc="${l.id}">
            ${isHere ? `<circle cx="${pt.x}" cy="${pt.y}" r="22" fill="#14b8a6" opacity="0.22"/><circle cx="${pt.x}" cy="${pt.y}" r="16" fill="none" stroke="#5eead4" stroke-width="1.4" opacity="0.7"/>` : ''}
            ${(!isHere && DAO_ABILITY_ENGINE.canSpaceTeleport(l).ok) ? `<circle cx="${pt.x}" cy="${pt.y}" r="15.5" fill="none" stroke="#c084fc" stroke-width="1.6" stroke-dasharray="3,2" opacity="0.85"/>` : ''}
            ${isSel ? `<circle cx="${pt.x}" cy="${pt.y}" r="18.5" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="3,2"/>` : ''}
            <circle cx="${pt.x}" cy="${pt.y}" r="${isHere ? 11 : 9}" fill="${fill}" stroke="${stroke}" stroke-width="${isSel ? 2.4 : 1.7}"/>
            ${!unlocked ? `<text x="${pt.x}" y="${pt.y + 3.2}" text-anchor="middle" fill="#cbd5e1" font-size="8.5" font-weight="700">🔒</text>` : ''}
            ${(unlocked && l.starter && !isHere) ? `<text x="${pt.x}" y="${pt.y + 3.2}" text-anchor="middle" fill="#06281e" font-size="9" font-weight="900">★</text>` : ''}
            ${isHere ? `<circle cx="${pt.x}" cy="${pt.y}" r="4" fill="#fef08a"/>` : ''}
            <rect x="${pt.x - 62}" y="${pt.y + 13}" width="124" height="16.5" rx="4" fill="#05080f" fill-opacity="0.88" stroke="${isHere ? '#2dd4bf' : isSel ? '#fbbf24' : '#334155'}" stroke-width="0.9"/>
            <text x="${pt.x}" y="${pt.y + 24}" text-anchor="middle" fill="${isHere ? '#5eead4' : unlocked ? '#f8fafc' : '#94a3b8'}" font-size="9.2" font-weight="700">${pt.short}</text>
            ${crest ? `<rect x="${pt.x - 36}" y="${pt.y - 28}" width="72" height="14" rx="4" fill="#0f1024" fill-opacity="0.92" stroke="${crest.color}" stroke-width="0.9"/><text x="${pt.x}" y="${pt.y - 18.2}" text-anchor="middle" fill="#f8fafc" font-size="8.2" font-weight="700">${crest.tag}</text>` : ''}
          </g>
        `;
      });

      svg.innerHTML = html;

      svg.querySelectorAll('.map-loc-node').forEach(node => {
        node.addEventListener('click', () => {
          const id = node.dataset.mapLoc;
          if (selectedMapLocId === id && id !== G.locationId) {
            const locObj = getLocationObj(id);
            if (G.realmIdx >= (locObj.minRealmIdx || 0)) {
              travelTo(id);
              return;
            }
          }
          selectedMapLocId = id;
          SoundFX.click();
          renderWorldMapSvg();
        });
      });

      if (panel) {
        const sel = getLocationObj(selectedMapLocId);
        const unlocked = G.realmIdx >= (sel.minRealmIdx || 0);
        const isHere = G.locationId === sel.id;
        const reqR = getRealmObj(sel.minRealmIdx || 0);
        const tp = DAO_ABILITY_ENGINE.canSpaceTeleport(sel);
        panel.innerHTML = `
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="font-xianxia text-sm font-bold text-amber-200">${sel.name}</span>
              <span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-teal-300 border border-teal-500/30">${getLocationDomain(sel)}</span>
              ${sel.storyPhase ? `<span class="text-[10px] px-2 py-0.5 rounded-full bg-amber-950/60 text-amber-200 border border-amber-500/35">${sel.storyPhase}</span>` : ''}
              ${isHere ? '<span class="text-[10px] px-2 py-0.5 rounded-full bg-teal-950/80 text-teal-200 border border-teal-500/50 font-bold">Şu An Buradasın</span>' : ''}
              ${tp.ok ? `<span class="text-[10px] px-2 py-0.5 rounded-full bg-purple-950/80 text-purple-200 border border-purple-500/50 font-bold">⚡ ${tp.reason}</span>` : ''}
            </div>
            <div class="text-[11px] text-slate-300 leading-relaxed">${sel.desc}</div>
            ${sel.landmarks ? `<div class="text-[11px] text-teal-200/90"><strong>📍 Olay Yerleri:</strong> ${sel.landmarks}</div>` : ''}
            ${sel.keyNpcs ? `<div class="text-[11px] text-purple-200/90"><strong>👤 Bölge Karakterleri / Güçleri:</strong> ${sel.keyNpcs}</div>` : ''}
            <div class="flex flex-wrap gap-3 text-[11px] text-slate-400">
              <span>Qi: <strong class="text-teal-300">${sel.qiDensity}</strong></span>
              <span>Tehlike: <strong class="text-rose-300">${sel.danger}</strong></span>
              <span>Yolculuk: <strong class="text-amber-300">${sel.travelMonths} Ay</strong></span>
              <span>Gereken Aşama: <strong class="${unlocked ? 'text-emerald-300' : 'text-rose-400'}">${reqR.name} (${reqR.sub})</strong></span>
            </div>
          </div>
          <div class="shrink-0 flex flex-wrap gap-2">
            ${isHere
              ? `<button type="button" disabled class="w-full sm:w-auto px-4 py-2 rounded-xl bg-teal-950/50 border border-teal-700/50 text-teal-300 text-xs font-bold">Mevcut Konum</button>`
              : unlocked
                ? `${tp.ok ? `<button type="button" id="btn-map-teleport-now" class="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition shadow-lg">⚡ Uzay Işınlanması (0 Ay · ${tp.cost} Taş)</button>` : ''}
                   <button type="button" id="btn-map-travel-now" class="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 text-xs font-bold transition shadow-lg">Haritadan Seyahat Et (+${sel.travelMonths} Ay)</button>`
                : `<button type="button" disabled class="w-full sm:w-auto px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-500 text-xs font-bold">🔒 Kilitli (${reqR.name})</button>`
            }
          </div>
        `;
        const goBtn = document.getElementById('btn-map-travel-now');
        if (goBtn) goBtn.addEventListener('click', () => travelTo(sel.id, false));
        const tpBtn = document.getElementById('btn-map-teleport-now');
        if (tpBtn) tpBtn.addEventListener('click', () => travelTo(sel.id, true));
      }
    }

    function openCodexModal() {
      const achs = [
        { name: 'İlk Atılım', ok: G.realmIdx >= 2, desc: 'Qi Yoğunlaştırma 2. Katmana ulaş.' },
        { name: 'Temel Ustası', ok: G.realmIdx >= 10, desc: 'Temel İnşası aşamasına yüksel.' },
        { name: 'Dao Kıvılcımı', ok: G.enlightenmentCount >= 1, desc: 'İlk kez Aydınlanma yaşa.' },
        { name: 'Meridyen Ustası', ok: (G.meridians || []).filter(Boolean).length >= 4, desc: 'En az 4 Ana Meridyeni aç.' },
        { name: 'Cep Dünyası Sahibi', ok: G.pocketWorld && G.pocketWorld.unlocked, desc: 'Eser içi Cep Dünyasını uyandır.' },
        { name: 'Tarikat Üyesi', ok: !!G.sect, desc: 'Bir tarikata katıl veya kendi tarikatını kur.' },
        { name: 'Efsanevi Yoldaş', ok: !!G.beast, desc: 'Bir Ruhani Canavar edin.' },
        { name: 'Yüzyıllık Ömür', ok: G.age >= 50, desc: '50 yaşını aşarak uzun ömür yoluna gir.' }
      ];
      document.getElementById('codex-achievements').innerHTML = achs.map(a => `
        <div class="p-2.5 rounded-xl border text-xs ${a.ok ? 'bg-amber-950/35 border-amber-500/60 text-amber-100' : 'bg-[#0a0b0e] border-slate-800 text-slate-500'}">
          <div class="font-bold">${a.ok ? '★ ' : '○ '}${a.name}</div>
          <div class="text-[10px] mt-0.5">${a.desc}</div>
        </div>
      `).join('');
      const uniqueRealms = [];
      REALMS.forEach(r => { if (!uniqueRealms.some(u => u.name === r.name)) uniqueRealms.push(r); });
      document.getElementById('codex-realms').innerHTML = uniqueRealms.map(r => `
        <div class="p-2 rounded-lg bg-[#0a0b0e] border border-slate-800">
          <div class="font-bold text-teal-300">${r.name}</div>
          <div class="text-slate-400">Ömür ~${r.lifespanCap} Yıl</div>
        </div>
      `).join('');
      document.getElementById('modal-codex').classList.remove('hidden');
      lucide.createIcons();
    }

    function openSavesModal() {
      const list = document.getElementById('save-slots-list');
      list.innerHTML = [1, 2, 3].map(slot => {
        const key = `${SAVE_KEY}_slot_${slot}`;
        const raw = safeStorageGet(key);
        let info = 'Boş Yuva';
        if (raw) {
          try {
            const d = JSON.parse(raw);
            info = `${d.name} · ${REALMS[d.realmIdx || 1].name} · Yıl ${d.year || 1}`;
          } catch (e) {}
        }
        return `
          <div class="p-3 rounded-xl bg-[#0c0e13] border border-slate-800 flex items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="text-xs font-bold text-slate-100">Kayıt Yuvası ${slot}</div>
              <div class="text-[11px] text-slate-400 truncate">${info}</div>
            </div>
            <div class="flex gap-1.5 shrink-0">
              <button type="button" data-save-slot="${slot}" class="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-[11px]">Kaydet</button>
              <button type="button" data-load-slot="${slot}" ${raw ? '' : 'disabled'} class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-amber-600 hover:text-slate-950 disabled:opacity-40 text-slate-200 font-semibold text-[11px]">Yükle</button>
            </div>
          </div>
        `;
      }).join('');
      list.querySelectorAll('button[data-save-slot]').forEach(b => b.addEventListener('click', () => {
        const slot = b.dataset.saveSlot;
        const copy = { ...G, currentScene: null };
        safeStorageSet(`${SAVE_KEY}_slot_${slot}`, JSON.stringify(copy));
        safeStorageSet(SAVE_KEY, JSON.stringify(copy));
        showToast(`Yuva ${slot} kaydedildi!`, 'success');
        openSavesModal();
      }));
      list.querySelectorAll('button[data-load-slot]').forEach(b => b.addEventListener('click', () => {
        const raw = safeStorageGet(`${SAVE_KEY}_slot_${b.dataset.loadSlot}`);
        if (!raw) return;
        try {
          G = JSON.parse(raw); migrateSaveState();
          G.currentScene = buildScene();
          document.getElementById('modal-saves').classList.add('hidden');
          renderAll();
          showToast(`Yuva ${b.dataset.loadSlot} yüklendi!`, 'success');
        } catch (e) {}
      }));
      document.getElementById('modal-saves').classList.remove('hidden');
      lucide.createIcons();
    }

    // Seasonal Weather Particle Canvas
    (function initWeatherCanvas() {
      const cv = document.getElementById('weather-canvas');
      if (!cv) return;
      const ctx = cv.getContext('2d');
      let w = 0, h = 0;
      const pts = Array.from({ length: 28 }, () => ({
        x: Math.random() * 1200,
        y: Math.random() * 800,
        r: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.4,
        vy: Math.random() * 0.5 + 0.25
      }));
      function resize() { w = cv.width = window.innerWidth; h = cv.height = window.innerHeight; }
      window.addEventListener('resize', resize);
      resize();
      function loop() {
        ctx.clearRect(0, 0, w, h);
        const sIdx = G ? G.seasonIdx : 0;
        const col = sIdx === 0 ? 'rgba(45,212,191,0.55)' : sIdx === 1 ? 'rgba(251,191,36,0.45)' : sIdx === 2 ? 'rgba(244,63,94,0.5)' : 'rgba(226,232,240,0.55)';
        ctx.fillStyle = col;
        for (const p of pts) {
          p.x += p.vx; p.y += p.vy;
          if (p.y > h) { p.y = -5; p.x = Math.random() * w; }
          if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        }
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
    })();

    function renderScene() {
      const s = G.currentScene;
      const loc = getLocationObj();

      // Last outcome
      const outBox = document.getElementById('last-outcome-box');
      if (G.lastOutcome) {
        outBox.classList.remove('hidden');
        document.getElementById('last-outcome-text').textContent = G.lastOutcome.text;
        document.getElementById('last-outcome-time').textContent = `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`;
        document.getElementById('last-outcome-deltas').innerHTML = G.lastOutcome.deltas.map(d => {
          const isBad = /-|Yara|İblis|Zehir|BAŞARISIZ|Kan Davalı|Çatlağı|Ters/.test(d);
          const isGreat = /AYDINLANMA|YENİ AŞAMA|Müttefik|İyileşti/.test(d);
          const cls = isGreat ? 'bg-amber-950/80 border-amber-500/60 text-amber-200'
            : isBad ? 'bg-rose-950/70 border-rose-700/60 text-rose-200'
            : 'bg-teal-950/70 border-teal-700/60 text-teal-200';
          return `<span class="text-[11px] px-2 py-0.5 rounded-md border ${cls}">${d}</span>`;
        }).join('');
      } else {
        outBox.classList.add('hidden');
      }

      // Timeskip interlude box
      const tsBox = document.getElementById('timeskip-box');
      if (G.lastTimeskip) {
        tsBox.classList.remove('hidden');
        document.getElementById('timeskip-title').textContent = G.lastTimeskip.title;
        document.getElementById('timeskip-duration').textContent = G.lastTimeskip.duration;
        document.getElementById('timeskip-text').textContent = G.lastTimeskip.text;
        document.getElementById('timeskip-deltas').innerHTML = G.lastTimeskip.deltas.map(d =>
          `<span class="text-[11px] px-2 py-0.5 rounded-md border bg-purple-950/70 border-purple-500/50 text-amber-200">${d}</span>`
        ).join('');
      } else {
        tsBox.classList.add('hidden');
      }

      // Inline Quick Breakthrough Bar (No Seclusion Mandatory!)
      const btBar = document.getElementById('scene-quick-bt-bar');
      if (btBar) {
        if (G.qiProgress >= 100 && !G.gameOver) {
          const rCur = getRealmObj();
          const isMaj = !!rCur.major;
          btBar.classList.remove('hidden');
          btBar.innerHTML = `
            <div class="p-3 rounded-xl bg-gradient-to-r from-amber-950/60 via-teal-950/50 to-purple-950/50 border border-amber-400/70 flex flex-wrap items-center justify-between gap-2 text-xs shadow-lg">
              <div>
                <div class="font-bold text-amber-200">⚡ Qi Doldu (%${G.qiProgress}) — İnzivasız Sahnede Alem Kırmaya Hazırsın!</div>
                <div class="text-[10px] text-slate-300">${isMaj ? 'Büyük Aşama Dar Boğazı! Şimdi kırarak bir üst büyük aleme geçebilirsin.' : 'Hemen burada nefesini toplayıp bir üst katmana yüksel.'}</div>
              </div>
              <button id="btn-scene-bt-now" type="button" class="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition shrink-0">⚡ Sahnede Alem Kır</button>
            </div>`;
          document.getElementById('btn-scene-bt-now').addEventListener('click', () => {
            const beforeIdx = G.realmIdx;
            attemptBreakthrough(false);
            if (G.realmIdx > beforeIdx && LIVE_AI_ENABLED && !G.gameOver) {
              const nr = getRealmObj();
              if (Array.isArray(G.aiMemory)) G.aiMemory.push(`[Yıl ${G.year}] Hikâye akışının ortasında alem kırıp ${nr.name} (${nr.sub}) aşamasına yükseldi!`);
              generateLiveAiScene(`Sahnede ruhani baskımı serbest bırakıp anında alem kırdım ve ${nr.name} (${nr.sub}) aşamasına yükseldim! Çevredeki herkesin tepkisini ve yeni gücümün etkisini yaz.`);
            }
          });
        } else {
          btBar.classList.add('hidden');
          btBar.innerHTML = '';
        }
      }

      // Live AI Opportunity (Kader Fırsatı) & Real Tactical Duel Cards
      const spCards = document.getElementById('scene-special-cards');
      if (spCards) {
        let spHtml = '';
        if (s && s.aiOpportunity && !s.aiOpportunity.claimed) {
          const opp = s.aiOpportunity;
          spHtml += `
            <div class="p-3.5 rounded-xl bg-gradient-to-r from-teal-950/60 to-amber-950/40 border border-teal-400/60 flex flex-wrap items-center justify-between gap-2.5 text-xs">
              <div class="space-y-0.5">
                <div class="font-bold text-teal-200">✨ Kader Fırsatı (Jiyuan): ${opp.title}</div>
                <div class="text-[11px] text-slate-300">${opp.desc || 'Nadir bir gelişim fırsatı önünde belirdi!'}</div>
                ${opp.riskText ? `<div class="text-[10px] text-amber-300">Risk/Not: ${opp.riskText}</div>` : ''}
              </div>
              <button id="btn-claim-ai-opp" type="button" class="px-3.5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-black text-xs transition shrink-0">✨ Fırsatı Yakala</button>
            </div>`;
        }
        if (s && s.aiDuel && !s.aiDuel.resolved) {
          const dl = s.aiDuel;
          const dRealm = getRealmObj(clamp(Number(dl.realmIdx) || G.realmIdx, 0, REALMS.length - 1));
          const archLbl = dl.archetype === 'body' ? '🛡 Zırhlı / Beden (Ruh & Zehir Zayıf)' : dl.archetype === 'spirit' ? '🔮 Ruhani / İllüzyon (Kılıç & Pet Zayıf)' : '🗡 Gölge Suikastçısı (Formasyon & Savunma Zayıf)';
          spHtml += `
            <div class="p-3.5 rounded-xl bg-gradient-to-r from-rose-950/70 to-[#140c14] border border-rose-500/70 flex flex-wrap items-center justify-between gap-2.5 text-xs shadow-lg">
              <div class="space-y-0.5">
                <div class="font-bold text-rose-200">⚔ Gerçek Düello Çatışması: ${dl.name} <span class="text-amber-300">(${dRealm.name})</span></div>
                <div class="text-[11px] text-slate-300">${dl.reason || 'Kılıçlar çekildi; sonuç gerçek savaş gücünle belirlenecek!'}</div>
                <div class="text-[10px] text-amber-300">${archLbl} ${dl.lethal ? '· ☠ ÖLÜMCÜL DÜELLO' : ''}</div>
              </div>
              <button id="btn-start-ai-duel" type="button" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs transition shrink-0">⚔ Düelloya Gir</button>
            </div>`;
        }
        spCards.innerHTML = spHtml;
        const oppBtn = document.getElementById('btn-claim-ai-opp');
        if (oppBtn && s && s.aiOpportunity) {
          oppBtn.addEventListener('click', () => {
            const opp = s.aiOpportunity;
            opp.claimed = true;
            const qb = addQiProgress(clamp(Number(opp.qiBurst) || 35, 15, 95));
            SoundFX.gong(); triggerFx('gold');
            if (Array.isArray(G.aiMemory)) G.aiMemory.push(`[Yıl ${G.year}] "${opp.title}" kader fırsatını yakalayıp +%${qb} Qi kazandı.`);
            showToast(`✨ ${opp.title} yakalandı (+%${qb} Qi)!${opp.allowBreakthrough && G.qiProgress >= 100 ? ' Hemen sahnede alem kırabilirsin!' : ''}`, 'success');
            renderAll();
          });
        }
        const duelBtn = document.getElementById('btn-start-ai-duel');
        if (duelBtn && s && s.aiDuel) {
          duelBtn.addEventListener('click', () => {
            const dl = s.aiDuel;
            const eIdx = clamp(Number(dl.realmIdx) || G.realmIdx, 0, REALMS.length - 1);
            const eRealm = getRealmObj(eIdx);
            const pTier = getMajorRealmTier(G.realmIdx);
            const maxLoot = (pTier + 1) * 55;
            const rew = clamp(Number(dl.rewardStones) || (30 + eIdx * 6), 15, maxLoot);
            const eHp = Math.round(eRealm.power * 2.9 + 55);
            const eAtk = clamp(10 + Math.floor(eIdx * 0.9), 10, 34);
            openTacticalDuel({
              name: dl.name || 'Bilinmeyen Rakip',
              realmIdx: eIdx,
              archetype: ['body', 'spirit', 'assassin'].includes(dl.archetype) ? dl.archetype : 'body',
              lethal: !!dl.lethal,
              maxHp: eHp,
              hp: eHp,
              atk: eAtk,
              rewardLow: rew,
              onVictory: () => {
                dl.resolved = true;
                addNpcRelation(dl.name, dl.lethal ? 'Öldü' : 'Yenildi', 'Taktiksel düelloda yenildi.', -40);
                if (Array.isArray(G.aiMemory)) G.aiMemory.push(`[Yıl ${G.year}] Gerçek düelloda ${dl.name} (${eRealm.name}) rakibini alt etti.`);
                showToast(`⚔ Zafer! ${dl.name} yenildi (+${rew} Taş)!`, 'success');
                if (LIVE_AI_ENABLED) generateLiveAiScene(`Gerçek taktiksel düelloda ${dl.name} (${eRealm.name}) rakibini yendim ve ${rew} ruh taşı ganimet aldım. Savaşın yankısını ve sonraki olayı yaz.`);
              },
              onFlee: () => {
                dl.resolved = true;
                if (Array.isArray(G.aiMemory)) G.aiMemory.push(`[Yıl ${G.year}] ${dl.name} (${eRealm.name}) ile olan düellodan geri çekildi.`);
                if (LIVE_AI_ENABLED) generateLiveAiScene(`${dl.name} (${eRealm.name}) ile olan zorlu düellodan taktiksel olarak geri çekilip izimi kaybettirdim.`);
              }
            });
          });
        }
      }

      // Update Novel Saga & Branching Side Stories Bar
      const sagaLbl = document.getElementById('saga-progress-label');
      const retBtn = document.getElementById('btn-return-main-story');
      const sideBar = document.getElementById('side-stories-bar');
      if (sagaLbl && sideBar) {
        const mainArc = getActiveMainArc();
        sagaLbl.textContent = G.story.dynamicActive
          ? `Aktif Dinamik Olay: ${s.title}`
          : G.story.activeSideId
            ? `Aktif Yan Hikaye: ${s.arcName}`
            : `Ana Roman (Kitap ${G.story.arcIdx + 1}/${STORY_ARCS.length}): ${mainArc.name}`;
        retBtn.classList.toggle('hidden', !(G.story.activeSideId || G.story.dynamicActive));
        const objLine = document.getElementById('saga-objective-line');
        if (objLine) {
          const ARC_MIN_REALM = [0, 1, 3, 5, 8, 10, 14, 18];
          const nextArcIdx = Math.min(STORY_ARCS.length - 1, G.story.arcIdx + 1);
          const nextReqR = getRealmObj(ARC_MIN_REALM[nextArcIdx] || 0);
          objLine.textContent = s.isRealmGate
            ? `🔒 Aşama Hedefi: Bu bölümü açmak için ${getRealmObj(ARC_MIN_REALM[G.story.arcIdx] || 0).name} (${getRealmObj(ARC_MIN_REALM[G.story.arcIdx] || 0).sub}) olmalısın.`
            : `İlerleme: Kitap ${G.story.arcIdx + 1}/${STORY_ARCS.length} · Sonraki Kitap Eşiği: ${nextReqR.name} (${nextReqR.sub}) · Qi: %${G.qiProgress}`;
        }
        sideBar.innerHTML = SIDE_STORIES.map(ss => {
          const prog = (G.story.sideProgress && G.story.sideProgress[ss.id]) || 0;
          const done = prog >= ss.steps.length;
          const active = G.story.activeSideId === ss.id;
          return `
            <button type="button" data-side-id="${ss.id}" ${done ? 'disabled' : ''} class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border shrink-0 transition ${
              active
                ? 'bg-purple-600 border-purple-400 text-white'
                : done
                  ? 'bg-slate-900/60 border-slate-800 text-emerald-400/70'
                  : 'bg-[#0c0e13] border-slate-700 text-slate-300 hover:border-amber-500/60 hover:text-amber-200'
            }">${done ? '✓ ' : '✦ '}${ss.short}</button>
          `;
        }).join('');
        sideBar.querySelectorAll('button[data-side-id]').forEach(b => b.addEventListener('click', () => {
          G.story.dynamicActive = false;
          G.story.activeSideId = b.dataset.sideId;
          G.currentScene = buildScene();
          SoundFX.click();
          renderAll();
        }));
      }

      document.getElementById('scene-badge').textContent = `${s.arcName ? s.arcName.toUpperCase() + ' · ' + s.arcStepLabel.toUpperCase() : 'SAHNE ' + G.turn} · ${loc.name.toUpperCase()}`;
      const bImg = document.getElementById('scene-banner-img');
      if (bImg) bImg.src = getRegionBackdrop(loc.id);
      document.getElementById('scene-title').textContent = s.title;
      document.getElementById('scene-qi-badge').textContent = `Qi: ${loc.qiDensity}`;
      document.getElementById('scene-threat-badge').textContent = `Tehlike: ${s.threat}`;
      document.getElementById('scene-body').innerHTML = s.body.map(p => `<p>${p}</p>`).join('');
      // Visual Direct In-Scene Character Dialogue
      const dlgBox = document.getElementById('scene-dialogue-box');
      if (dlgBox && s) {
        const fullTxt = `${s.title || ''} ${(s.body || []).join(' ')}`;
        const allCast = getAllCastCharacters();
        let speaker = allCast.find(c => fullTxt.includes(c.name));
        if (!speaker) {
          const raceMatch = ANCIENT_RACES.find(rc => fullTxt.includes(rc.leader) || fullTxt.includes(rc.name));
          if (raceMatch) speaker = { id: raceMatch.id, name: raceMatch.leader, title: raceMatch.leaderTitle, img: raceMatch.leaderImg };
        }
        if (!speaker && G.daoCompanions && G.daoCompanions.length > 0) {
          const compName = G.headCompanion || G.daoCompanions[0];
          const foundC = allCast.find(c => c.name === compName);
          const foundR = ANCIENT_RACES.find(rc => rc.leader === compName);
          if (foundC) speaker = foundC;
          else if (foundR) speaker = { id: foundR.id, name: foundR.leader, title: 'Dao Eşin', img: foundR.leaderImg };
        }
        if (speaker) {
          const rec = (G.npcs || []).find(n => n.name === speaker.name);
          const aff = rec ? (rec.affinity || 0) : 10;
          const isBonded = (G.daoCompanions || []).includes(speaker.name);
          const isSlave = rec && rec.status === 'Ruh Kölesi';
          const line = isSlave
            ? `"Emrin nedir, ${G.name}? Ruh mührün emrettiği an kılıcımı çekmeye hazırım."`
            : isBonded
              ? `"${G.name}, ${loc.name.split('—')[0].trim()} havası gergin. Nasıl bir karar verirsen ver, sırtın bana emanet."`
              : aff >= 40
                ? `"${G.name}, burada karşılaştığımıza sevindim. Önündeki fırsatı akıllıca değerlendir."`
                : aff <= -25
                  ? `"Yine karşıma çıktın, ${G.name}... Bu sefer bu geçitten kolay sıyrılamayacaksın."`
                  : `"${G.name}, ${getRealmObj().name} auran dikkat çekiyor. Bakalım bu durumdan nasıl çıkacaksın."`;
          dlgBox.classList.remove('hidden');
          dlgBox.innerHTML = `
            <div class="flex items-start gap-3">
              <img src="${speaker.img || ART.charIce}" alt="${speaker.name}" class="w-14 h-14 rounded-xl object-cover border-2 border-amber-500/60 shrink-0 shadow-md" />
              <div class="flex-1 min-w-0 space-y-1">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="font-xianxia text-xs sm:text-sm font-bold text-amber-200 truncate">${speaker.name}</span>
                    <span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-900 border border-purple-500/40 text-purple-200 shrink-0">${isBonded ? '💍 Dao Eşin' : isSlave ? '⛓ Ruh Kölesi' : (speaker.title || 'Sahne Karakteri')}</span>
                  </div>
                  <button type="button" id="btn-scene-direct-chat" class="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-[10px] shrink-0 transition">💬 Cevap Ver</button>
                </div>
                <p class="text-xs sm:text-[13px] text-slate-100 italic leading-relaxed">${line}</p>
              </div>
            </div>
          `;
          const chatBtn = document.getElementById('btn-scene-direct-chat');
          if (chatBtn) {
            chatBtn.addEventListener('click', () => {
              openNpcChat({ name: speaker.name, role: speaker.title || 'Gelişimci', archetype: speaker.id || 'default', img: speaker.img || ART.charIce, affinity: aff });
            });
          }
        } else {
          dlgBox.classList.add('hidden');
        }
      }

      document.getElementById('scene-qi-text').textContent = s.qiText;

      const cBox = document.getElementById('choices-container');
      const toneStyles = {
        amber: 'text-amber-300 bg-amber-950/60 border-amber-700/50',
        rose: 'text-rose-300 bg-rose-950/60 border-rose-700/50',
        teal: 'text-teal-300 bg-teal-950/60 border-teal-700/50',
        purple: 'text-purple-300 bg-purple-950/60 border-purple-700/50'
      };

      cBox.innerHTML = s.choices.map((ch, idx) => `
        <button type="button" data-choice-idx="${idx}" ${G.gameOver ? 'disabled' : ''} class="choice-btn w-full p-3.5 rounded-xl bg-[#161922] border border-slate-800 text-left flex items-start gap-3">
          <span class="w-6 h-6 rounded-lg bg-slate-900 border border-slate-700 text-amber-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
          <div class="flex-1 min-w-0">
            <div class="flex flex-wrap items-center gap-1.5 mb-1">
              <span class="inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${toneStyles[ch.tone] || toneStyles.amber}">${ch.tag}</span>
              <span class="text-[10px] text-slate-400">${ch.tone === 'rose' ? '⚡ Yüksek Ödül / Risk' : ch.tone === 'purple' ? '☯ İç İblis / Ganimet' : ch.tone === 'teal' ? '🤝 İlişki / İtibar' : '🛡 Dengeli / Güvenli'}</span>
            </div>
            <div class="text-xs sm:text-sm text-slate-100 leading-snug">${ch.text}</div>
          </div>
        </button>
      `).join('');

      cBox.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          if (G.gameOver) return;
          SoundFX.click();
          const idx = Number(btn.dataset.choiceIdx);
          const outcome = G.currentScene.choices[idx].run();
          if (outcome !== null) finalizeTurn(outcome);
        });
      });
    }

    function renderCultivateTab() {
      const loc = getLocationObj();
      const rate = Math.round(G.root.qiMult * loc.qiMult * Math.max(0.35, 1 - G.pillPoison * 0.007) * 100);
      document.getElementById('cult-rate-badge').textContent = `Net Qi Emilim Verimi: %${rate}`;

      const btPillCount = G.inventory.bt_pill || 0;
      document.getElementById('bt-pill-count').textContent = btPillCount;
      const usePill = document.getElementById('chk-use-bt-pill').checked && btPillCount > 0;
      const chance = calcBreakthroughChance(usePill, false);
      document.getElementById('bt-chance-badge').textContent = `Tahmini Şans: %${chance}`;

      const r = getRealmObj();
      document.getElementById('bt-factors').innerHTML = `
        <div class="p-2.5 rounded-xl bg-[#0c0e13] border border-slate-800"><div class="text-slate-400">Qi İlerlemesi</div><div class="font-bold text-teal-300 mt-0.5">%${G.qiProgress} / 100</div></div>
        <div class="p-2.5 rounded-xl bg-[#0c0e13] border border-slate-800"><div class="text-slate-400">Dar Boğaz</div><div class="font-bold ${r.major ? 'text-rose-300' : 'text-amber-300'} mt-0.5">${r.major ? 'Büyük Aşama' : r.bottleneck ? 'Orta Dar Boğaz' : 'Yok'}</div></div>
        <div class="p-2.5 rounded-xl bg-[#0c0e13] border border-slate-800"><div class="text-slate-400">Hap Zehri</div><div class="font-bold ${G.pillPoison > 30 ? 'text-rose-300' : 'text-slate-200'} mt-0.5">%${G.pillPoison}</div></div>
        <div class="p-2.5 rounded-xl bg-[#0c0e13] border border-slate-800"><div class="text-slate-400">İç İblis Riski</div><div class="font-bold ${G.heartDemon > 40 ? 'text-purple-300' : 'text-slate-200'} mt-0.5">%${G.heartDemon}</div></div>
      `;

      const canBt = G.qiProgress >= 100 && !G.gameOver;
      document.getElementById('btn-attempt-breakthrough').disabled = !canBt;
      document.getElementById('btn-burn-lifespan-bt').disabled = !canBt;

      // Render Known Techniques (Trainable)
      const knownGrid = document.getElementById('known-techniques-grid');
      knownGrid.innerHTML = G.techniques.map((t, idx) => {
        const maxed = t.mastery >= 4;
        const cost = 10 + t.mastery * 12;
        return `
          <div class="p-3 rounded-xl bg-[#161922] border border-slate-800 flex items-center justify-between gap-2.5">
            <div>
              <div class="text-xs font-bold text-slate-100">${t.name}</div>
              <div class="text-[11px] text-teal-300 mt-0.5">${MASTERY_LEVELS[t.mastery]} · <span class="text-slate-400">${t.type}</span></div>
            </div>
            <button type="button" data-train-tech="${idx}" ${maxed || G.gameOver ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-teal-600 hover:text-slate-950 disabled:opacity-40 text-slate-200 text-[11px] font-semibold shrink-0 transition">
              ${maxed ? 'Zirve' : `Çalış (${cost} Taş)`}
            </button>
          </div>
        `;
      }).join('');
      knownGrid.querySelectorAll('button[data-train-tech]').forEach(b => b.addEventListener('click', () => trainTechnique(Number(b.dataset.trainTech))));

      // Render Learnable Techniques
      const learnGrid = document.getElementById('learn-techniques-grid');
      learnGrid.innerHTML = TECHNIQUE_CATALOG.filter(t => techFilter === 'all' || t.type === techFilter).map(t => {
        const owned = G.techniques.some(k => k.name === t.name);
        const locked = G.realmIdx < t.minRealm;
        const req = getRealmObj(t.minRealm);
        return `
          <div class="p-3 rounded-xl bg-[#0c0e13] border ${owned ? 'border-teal-700/50 opacity-65' : 'border-slate-800'} flex flex-col justify-between gap-2">
            <div>
              <div class="flex items-center justify-between gap-1">
                <span class="text-xs font-bold text-slate-100">${t.name}</span>
                <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-amber-300 shrink-0">${t.tier}</span>
              </div>
              <div class="text-[11px] text-slate-400 mt-1">${t.desc}</div>
            </div>
            <div class="flex items-center justify-between gap-2 pt-1">
              <span class="text-[10px] ${locked ? 'text-rose-300' : 'text-slate-400'}">${locked ? `Gereken: ${req.name} ${req.sub}` : `Maliyet: ${t.costLow} Alt Taş`}</span>
              <button type="button" data-learn-tech="${t.id}" ${owned || locked || G.gameOver ? 'disabled' : ''} class="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold text-[11px] transition">
                ${owned ? 'Öğrenildi' : 'Öğren'}
              </button>
            </div>
          </div>
        `;
      }).join('');
      learnGrid.querySelectorAll('button[data-learn-tech]').forEach(b => b.addEventListener('click', () => learnTechnique(b.dataset.learnTech)));
    }

    function runIncomeContract(kind) {
      if (!G || G.gameOver) return;
      SoundFX.click();
      const scale = 1 + G.realmIdx * 0.22;
      const chaMult = 1 + Math.max(0, (getAttr('charisma') - 5) * 0.08);
      const luckBonus = Math.max(0, (getAttr('luck') - 5) * 4);
      if (kind === 'mine') {
        advanceTime(2);
        const gain = Math.round((35 + getAttr('vitality') * 4) * scale);
        G.stonesLow += gain;
        showToast(`⛏ Maden kazısından +${gain} Alt Ruh Taşı çıkardın! (+2 Ay)`, 'success');
      } else if (kind === 'bounty') {
        advanceTime(2);
        const gain = Math.round((68 + rand(10, 35)) * scale);
        G.stonesLow += gain;
        let extra = '';
        if (rand(1, 100) <= 22 + luckBonus) { G.stonesMid += 1; extra = ' ve +1 Orta Ruh Taşı!'; }
        if (rand(1, 100) <= 35) G.health = clamp(G.health - 10, 5, 100);
        showToast(`⚔ Ödül avı kontratı tamamlandı: +${gain} Alt Taş${extra} (+2 Ay)`, 'success');
      } else if (kind === 'trade') {
        advanceTime(2);
        const maxProf = Math.max(...Object.values(G.professions || { alchemy: { level: 1 } }).map(p => p.level || 1));
        const gain = Math.round((48 + maxProf * 16) * scale * chaMult);
        G.stonesLow += gain;
        showToast(`⚗ Meslek & Karizma ticaretiyle +${gain} Alt Ruh Taşı kazandın! (+2 Ay)`, 'success');
      } else if (kind === 'escort') {
        advanceTime(3);
        const gain = Math.round((90 + rand(15, 45)) * scale * (1 + luckBonus * 0.01));
        G.stonesLow += gain;
        G.karma += 5;
        showToast(`🛡 Kervan muhafızlığı bitti: +${gain} Alt Ruh Taşı, +5 Karma! (+3 Ay)`, 'success');
      }
      refreshActiveSceneIfSafe();
      renderAll();
    }

    function renderIncomeMethods() {
      const box = document.getElementById('income-methods-grid');
      if (!box || !G) return;
      const scale = 1 + G.realmIdx * 0.22;
      const contracts = [
        { id: 'mine', title: '⛏ Ruh Taşı Madeni Kazısı', time: '2 Ay', est: `~${Math.round((35 + getAttr('vitality') * 4) * scale)} Alt Taş`, desc: 'Güvenli madencilik; Canlılık ve aşama ile artar.' },
        { id: 'bounty', title: '⚔ Lonca Ödül Avı Kontratı', time: '2 Ay', est: `~${Math.round(85 * scale)} Alt Taş + Orta Taş Şansı`, desc: 'Canavar/haydut avı; yüksek kazanç, hafif yara riski.' },
        { id: 'trade', title: '⚗ Meslek & Ticaret Kervanı', time: '2 Ay', est: `~${Math.round(70 * scale * (1 + Math.max(0, (getAttr('charisma') - 5) * 0.08)))} Alt Taş`, desc: 'Yan meslek seviyen ve Karizma ile katlanır.' },
        { id: 'escort', title: '🛡 Ruh Damarı Kervan Muhafızlığı', time: '3 Ay', est: `~${Math.round(115 * scale)} Alt Taş +5 Karma`, desc: 'Uzun yol muhafızlığı; büyük servet ve itibar getirir.' }
      ];
      box.innerHTML = contracts.map(c => `
        <div class="p-3 rounded-xl bg-[#0c0e13] border border-slate-800 flex flex-col justify-between gap-2">
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-emerald-200">${c.title}</span>
              <span class="text-[10px] text-amber-300 font-semibold">${c.time}</span>
            </div>
            <div class="text-[11px] text-teal-300 font-semibold mt-0.5">Tahmini Kazanç: ${c.est}</div>
            <div class="text-[10px] text-slate-400 mt-0.5">${c.desc}</div>
          </div>
          <button type="button" data-income="${c.id}" class="w-full py-1.5 rounded-lg bg-emerald-900/70 hover:bg-emerald-600 text-emerald-100 text-[11px] font-bold transition">Kontratı Üstlen</button>
        </div>
      `).join('');
      box.querySelectorAll('button[data-income]').forEach(b => b.addEventListener('click', () => runIncomeContract(b.dataset.income)));
    }

    const ITEM_SELL_BASE = {
      qi_pill: 14, blood_pill: 14, detox_pill: 16, bt_pill: 38, forbidden_pill: 45,
      talisman_mist: 18, formation_disk: 24, poison_vial: 22, spirit_herb: 15,
      beast_core: 28, spirit_blade: 40
    };

    function getItemSellPrice(itemId) {
      const it = ITEMS[itemId];
      const base = (it && it.attrKey) ? 85 : (ITEM_SELL_BASE[itemId] || 15);
      const chaMult = 1 + clamp((getAttr('charisma') - 5) * 0.04, 0, 0.35);
      return Math.max(5, Math.round(base * chaMult));
    }

    function sellInventoryItem(itemId) {
      if (!G || G.gameOver || !(G.inventory[itemId] > 0)) return;
      const it = ITEMS[itemId];
      const price = getItemSellPrice(itemId);
      addInventory(itemId, -1);
      G.stonesLow += price;
      SoundFX.click();
      showToast(`${it ? it.name : itemId} satıldı (+${price} Alt Ruh Taşı).`, 'info');
      renderAll();
    }

    function forgeCustomArtifact() {
      if (!G || G.gameOver) return;
      if (G.stonesLow < 55) { showToast('Özel eser dövmek için 55 Alt Ruh Taşı gerekli!', 'warn'); return; }
      const slot = document.getElementById('forge-slot-select').value || 'weapon';
      const theme = document.getElementById('forge-theme-select').value || 'Altın Ejder';
      const cat = document.getElementById('forge-catalyst-select').value || 'none';
      if (cat === 'core' && (G.inventory.beast_core || 0) < 1) { showToast('En az 1 Canavar Çekirdeği gerekli!', 'warn'); return; }
      if (cat === 'essence' && (G.soulEssence || 0) < 1) { showToast('En az 1 Ruh Özü gerekli!', 'warn'); return; }

      G.stonesLow -= 55;
      if (cat === 'core') addInventory('beast_core', -1);
      if (cat === 'essence') G.soulEssence -= 1;
      advanceTime(2);

      const forgeLv = (G.professions && G.professions.forging) ? G.professions.forging.level : 1;
      const baseTier = clamp(Math.floor((forgeLv + 1) / 2) + (G.realmIdx >= 14 ? 1 : 0) + (cat !== 'none' ? 1 : 0), 1, 5);
      const tier = EQUIP_TIERS[baseTier - 1];
      const rawName = (document.getElementById('forge-name-input').value || '').trim();
      const defaultNouns = { weapon: 'Kılıcı', armor: 'Zırhı', treasure: 'Mührü' };
      const finalName = rawName ? (rawName.includes(theme.split(' ')[0]) ? rawName : `${theme} ${rawName}`) : `${theme} Kadim ${defaultNouns[slot]}`;
      let pow = Math.round((slot === 'weapon' ? 32 : slot === 'armor' ? 24 : 20) * tier.mult);
      const infused = cat === 'essence';
      if (infused) pow = Math.round(pow * 1.22);

      const forged = {
        uid: 'forge_' + Date.now() + '_' + rand(100, 999),
        name: finalName,
        slot,
        tierIdx: baseTier,
        tierName: tier.name,
        level: 1,
        power: pow,
        qiBonus: slot === 'treasure' ? +(0.10 * baseTier).toFixed(2) : 0,
        infused,
        priceLow: Math.round(50 * Math.pow(tier.mult, 1.3))
      };

      G.equipBag.push(forged);
      gainProfessionXp('forging', 45);
      document.getElementById('forge-name-input').value = '';
      G.chronicle.unshift({
        turn: G.turn,
        time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
        title: `🔨 Özel Eser Dövüldü: ${finalName}`,
        text: `Atölyede "${finalName}" (${tier.name}${infused ? ' · Ruh İşlemeli' : ''}) eserini kendi ellerinle dövdün!`,
        deltas: ['+2 Ay', `+${pow} Güç`, 'Dövme +45 XP']
      });
      SoundFX.gong();
      triggerFx('gold');
      showToast(`🔨 Özel eser dövüldü: "${finalName}" (${tier.name})! Sandığından kuşanabilirsin.`, 'success');
      refreshActiveSceneIfSafe();
      renderAll();
    }

    function renderCraftTab() {
      renderIncomeMethods();
      document.getElementById('wealth-badges').innerHTML = `
        <span class="px-2.5 py-1 rounded-lg bg-amber-950/60 border border-amber-700/50 text-amber-200">Alt Ruh Taşı: <strong>${G.stonesLow}</strong></span>
        <span class="px-2.5 py-1 rounded-lg bg-teal-950/60 border border-teal-700/50 text-teal-200">Orta: <strong>${G.stonesMid}</strong></span>
        <span class="px-2.5 py-1 rounded-lg bg-purple-950/60 border border-purple-700/50 text-purple-200">Üst: <strong>${G.stonesHigh}</strong></span>
      `;

      const invEntries = Object.entries(G.inventory).filter(([id, q]) => {
        if (q <= 0) return false;
        if (invFilter === 'all') return true;
        const tp = ITEMS[id].type;
        if (invFilter === 'Hap') return tp.includes('Hap');
        if (invFilter === 'Savaş') return ['Tılsım', 'Formasyon', 'Zehir', 'Silah'].includes(tp);
        return tp === 'Malzeme';
      });
      const invGrid = document.getElementById('inventory-grid');
      if (invEntries.length === 0) {
        invGrid.innerHTML = `<div class="col-span-full text-xs text-slate-500 p-4 rounded-xl bg-[#0c0e13] border border-slate-800">Çantan boş. Keşif yaparak veya yan mesleğinle eşya üretebilirsin.</div>`;
      } else {
        invGrid.innerHTML = invEntries.map(([id, qty]) => {
          const it = ITEMS[id];
          const sellP = getItemSellPrice(id);
          return `
            <div class="p-3.5 rounded-xl bg-[#161922] border border-slate-800 flex items-center justify-between gap-3">
              <div>
                <div class="text-xs font-bold text-slate-100">${it.name} <span class="text-amber-300">×${qty}</span></div>
                <div class="text-[11px] text-slate-400 mt-0.5">${it.desc}</div>
              </div>
              <div class="flex flex-col sm:flex-row items-end sm:items-center gap-1.5 shrink-0">
                ${it.usable ? `<button type="button" data-use-item="${id}" class="px-2.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-[11px]">Kullan</button>` : `<span class="text-[10px] px-2 py-1 rounded bg-slate-900 text-slate-400">${it.type}</span>`}
                <button type="button" data-sell-item="${id}" class="px-2.5 py-1.5 rounded-lg bg-amber-950/70 hover:bg-amber-600 hover:text-slate-950 border border-amber-600/50 text-amber-200 font-bold text-[11px] transition">Sat (+${sellP})</button>
              </div>
            </div>
          `;
        }).join('');
        invGrid.querySelectorAll('button[data-use-item]').forEach(b => b.addEventListener('click', () => useItem(b.dataset.useItem)));
        invGrid.querySelectorAll('button[data-sell-item]').forEach(b => b.addEventListener('click', () => sellInventoryItem(b.dataset.sellItem)));
      }

      renderEquipAndMarket();
      document.getElementById('prof-subtitle').textContent = `Tüm 4 yan mesleği pratik yaparak ve üretimle Sv.5 (Dao Zanaatkarı) seviyesine çıkarabilirsin. Ana eğilimin: ${G.profession.name}.`;
      const mainProfLv = (G.professions && G.professions[G.profession.id]) ? G.professions[G.profession.id].level : 1;
      document.getElementById('prof-rank-badge').textContent = `${G.profession.name} · Sv.${mainProfLv} (${PROF_RANKS[mainProfLv - 1]})`;

      const profPassives = {
        alchemy: lv => `Pasif: -%${(lv - 1) * 8} Hap Zehri`,
        formation: lv => `Pasif: +%${(lv - 1) * 3} Atılım Şansı`,
        forging: lv => `Pasif: +%${(lv - 1) * 5} Savaş/Ekipman Gücü`,
        taming: lv => `Pasif: +%${(lv - 1) * 15} Canavar Gücü`
      };
      const profGrid = document.getElementById('professions-progress-grid');
      profGrid.innerHTML = PROFESSIONS.map(p => {
        const st = (G.professions && G.professions[p.id]) ? G.professions[p.id] : { level: 1, xp: 0 };
        const maxed = st.level >= 5;
        const cost = 10 + st.level * 5;
        const deepCost = Math.round(cost * 2.4);
        return `
          <div class="p-3 rounded-xl bg-[#0c0e13] border ${p.id === G.profession.id ? 'border-teal-600/50' : 'border-slate-800'} space-y-2">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold text-slate-100">${p.name} <span class="text-teal-300">Sv.${st.level}/5</span></span>
                <span class="text-[10px] text-amber-300 font-semibold">${PROF_RANKS[st.level - 1]}</span>
              </div>
              <div class="text-[10px] text-teal-300/90 mt-0.5">${profPassives[p.id](st.level)} · XP: ${maxed ? 'MAX' : `${st.xp}/100`}</div>
            </div>
            <div class="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div class="h-full bg-teal-500" style="width:${maxed ? 100 : st.xp}%"></div>
            </div>
            <div class="flex gap-1.5">
              <button type="button" data-train-prof="${p.id}" data-deep="0" ${maxed || G.gameOver ? 'disabled' : ''} class="flex-1 py-1 rounded-lg bg-slate-800 hover:bg-teal-600 hover:text-slate-950 disabled:opacity-40 text-slate-200 text-[10px] font-semibold transition">
                ${maxed ? 'Zirve' : `Pratik 2 Ay (${cost})`}
              </button>
              <button type="button" data-train-prof="${p.id}" data-deep="1" ${maxed || G.gameOver ? 'disabled' : ''} class="flex-1 py-1 rounded-lg bg-teal-950/70 hover:bg-teal-500 hover:text-slate-950 disabled:opacity-40 border border-teal-700/50 text-teal-200 text-[10px] font-bold transition">
                ${maxed ? 'Dao Ustası' : `Derin 6 Ay (${deepCost})`}
              </button>
            </div>
          </div>
        `;
      }).join('');
      profGrid.querySelectorAll('button[data-train-prof]').forEach(b => b.addEventListener('click', () => trainProfession(b.dataset.trainProf, b.dataset.deep === '1')));

      if (typeof window._recipeFilter === 'undefined') window._recipeFilter = 'all';
      document.querySelectorAll('.rfilter-btn').forEach(fb => {
        const active = fb.dataset.rfilter === window._recipeFilter;
        fb.className = `rfilter-btn px-2 py-0.5 rounded border text-[10px] transition ${active ? 'bg-amber-500/20 border-amber-500/60 text-amber-200 font-bold' : 'bg-slate-900 border-slate-700 text-slate-300'}`;
        fb.onclick = () => { window._recipeFilter = fb.dataset.rfilter; renderCraftTab(); };
      });
      const shownRecipes = RECIPES.filter(r => window._recipeFilter === 'all' || r.prof === window._recipeFilter);
      const rGrid = document.getElementById('craft-recipes-grid');
      rGrid.innerHTML = shownRecipes.map(rec => {
        const pLv = (G.professions && G.professions[rec.prof]) ? G.professions[rec.prof].level : 1;
        const locked = (rec.minLevel || 1) > pLv;
        return `
          <div class="p-3.5 rounded-xl bg-[#161922] border ${locked ? 'border-slate-800/60 opacity-65' : rec.prof === G.profession.id ? 'border-teal-700/50' : 'border-slate-800'} flex flex-col justify-between gap-2.5">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold text-slate-100">${rec.name}</span>
                <span class="text-[10px] text-amber-300 shrink-0">${rec.months} Ay</span>
              </div>
              <div class="text-[11px] text-slate-400 mt-1">${rec.desc}</div>
            </div>
            <button type="button" data-craft="${rec.id}" ${locked ? 'disabled' : ''} class="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-amber-600 hover:text-slate-950 disabled:opacity-40 text-slate-200 text-xs font-semibold transition">${locked ? `🔒 Sv.${rec.minLevel} Gerekli` : 'Üret'}</button>
          </div>
        `;
      }).join('');
      rGrid.querySelectorAll('button[data-craft]').forEach(b => b.addEventListener('click', () => craftRecipe(b.dataset.craft)));
    }

    function renderTravelTab() {
      const tGrid = document.getElementById('travel-grid');
      tGrid.innerHTML = DOMAIN_ORDER.map(dom => {
        const locs = LOCATIONS.filter(l => getLocationDomain(l) === dom);
        const unlockedCount = locs.filter(l => G.realmIdx >= (l.minRealmIdx || 0)).length;
        return `
          <div class="space-y-2.5">
            <div class="flex items-center justify-between border-b border-slate-800/90 pb-1.5">
              <h4 class="font-xianxia text-xs sm:text-sm font-bold text-amber-300 tracking-wide">${dom}</h4>
              <span class="text-[11px] text-slate-400">${unlockedCount} / ${locs.length} Bölge Açık</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${locs.map(l => {
                const here = l.id === G.locationId;
                const locked = G.realmIdx < (l.minRealmIdx || 0);
                const reqRealm = getRealmObj(l.minRealmIdx || 0);
                return `
                  <div class="p-3.5 rounded-xl border ${here ? 'bg-teal-950/25 border-teal-500/60' : locked ? 'bg-[#0e1017] border-slate-800/70 opacity-70' : 'bg-[#161922] border-slate-800'} flex flex-col justify-between gap-2.5">
                    <div>
                      <div class="flex items-center justify-between gap-2">
                        <h5 class="text-xs sm:text-sm font-bold ${locked ? 'text-slate-400' : 'text-slate-100'}">${l.name}</h5>
                        ${here
                          ? '<span class="text-[10px] px-2 py-0.5 rounded-full bg-teal-600 text-slate-950 font-bold shrink-0">Buradasın</span>'
                          : locked
                            ? '<span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-amber-300/90 font-semibold shrink-0">Kilitli</span>'
                            : `<span class="text-[10px] text-amber-300 shrink-0">${l.travelMonths} Ay</span>`
                        }
                      </div>
                      <div class="flex flex-wrap gap-1.5 mt-1 text-[11px]">
                        <span class="text-teal-300">Qi: ${l.qiDensity}</span>
                        <span class="text-slate-600">•</span>
                        <span class="text-rose-300">${l.danger}</span>
                        ${l.faction ? `<span class="text-slate-600">•</span><span class="text-purple-300">${l.faction}</span>` : ''}
                      </div>
                      <p class="text-[11px] text-slate-400 mt-1.5 leading-relaxed">${l.desc}</p>
                    </div>
                    <div class="flex gap-1.5">
                      <button type="button" data-travel="${l.id}" ${here || locked || G.gameOver ? 'disabled' : ''} class="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-600 hover:text-slate-950 disabled:opacity-40 disabled:cursor-not-allowed text-slate-200 text-xs font-semibold transition">
                        ${here ? 'Mevcut Konum' : locked ? `Gereken: ${reqRealm.name} (${reqRealm.sub})` : 'Yola Çık'}
                      </button>
                      ${(!here && !locked && DAO_ABILITY_ENGINE.canSpaceTeleport(l).ok)
                        ? `<button type="button" data-teleport="${l.id}" class="px-2.5 py-1.5 rounded-lg bg-purple-700 hover:bg-purple-500 text-white text-xs font-bold transition shrink-0">⚡ Işınlan (0 Ay)</button>`
                        : ''}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('');
      tGrid.querySelectorAll('button[data-travel]').forEach(b => b.addEventListener('click', () => travelTo(b.dataset.travel, false)));
      tGrid.querySelectorAll('button[data-teleport]').forEach(b => b.addEventListener('click', () => travelTo(b.dataset.teleport, true)));
    }

    let activeBioCharId = null;

