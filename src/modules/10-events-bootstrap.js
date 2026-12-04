/* =========================================================================
   KARANLIK DAO — MODÜL: 10-events-bootstrap.js
   Tüm Arayüz Olay Dinleyicileri ve Başlatma Akışı
   ========================================================================= */

    // ---------- EVENT LISTENERS ----------
    window.addEventListener('DOMContentLoaded', () => {
      renderSetup();
      lucide.createIcons();

      document.getElementById('input-name').addEventListener('input', renderSetup);
      document.getElementById('input-epithet').addEventListener('input', renderSetup);
      document.getElementById('input-age').addEventListener('change', renderSetup);
      document.getElementById('btn-gen-lore').addEventListener('click', () => {
        const o = ORIGINS.find(x => x.id === setupChoice.originId);
        const tp = TURNING_POINTS.find(x => x.id === setupChoice.turningPointId);
        const oa = DAO_OATHS.find(x => x.id === setupChoice.oathId);
        const nm = document.getElementById('input-name').value.trim() || 'Lin Feng';
        document.getElementById('input-backstory').value = `${nm}, ${o.name} kökeninden gelmektedir. ${tp.desc} O günden beri kalbinde "${oa.name}" yeminiyle karanlık Dao yolunda yürümektedir.`;
        SoundFX.click();
      });

      document.getElementById('btn-rand-attrs').addEventListener('click', () => {
        SoundFX.click();
        ATTRIBUTE_DEFS.forEach(a => { setupChoice.attrs[a.id] = rand(2, 10); });
        renderSetup();
        showToast('Nitelikler rastgele dağıtıldı.', 'info');
      });

      document.getElementById('btn-randomize').addEventListener('click', () => {
        SoundFX.click();
        const names = ['Lin Feng', 'Shen Wuyou', 'Mo Han', 'Gu Chen', 'Ye Qing', 'Su Yan', 'Xiao Ling'];
        document.getElementById('input-name').value = pick(names);
        setupChoice.originId = pick(ORIGINS).id;
        const pickedTier = pick(ROOT_DESTINIES);
        setupChoice.rootId = pickedTier.id;
        setupChoice.specificRootId = Math.random() < 0.35 ? 'random' : pick(pickedTier.variants).id;
        setupChoice.philosophyId = pick(PHILOSOPHIES).id;
        setupChoice.locationId = pick(LOCATIONS.filter(l => l.starter)).id;
        setupChoice.professionId = pick(PROFESSIONS).id;
        ATTRIBUTE_DEFS.forEach(a => { setupChoice.attrs[a.id] = rand(2, 10); });
        renderSetup();
        showToast('Rastgele bir kader ve nitelikler belirlendi.', 'info');
      });

      document.getElementById('btn-start-game').addEventListener('click', startNewGame);

      document.getElementById('btn-load-save').addEventListener('click', () => {
        const raw = safeStorageGet(SAVE_KEY);
        if (!raw) return;
        try {
          G = JSON.parse(raw); migrateSaveState();
          if (!Array.isArray(G.recentSceneIds)) G.recentSceneIds = [];
          if (!G.story) G.story = { arcIdx: 0, step: 0, cycle: 1, choice1: null, choice2: null, lastSummary: '', bridgeNote: '', activeSideId: null, sideProgress: { lost_furnace: 0, ghost_caravan: 0, sword_shadow: 0, blood_cub: 0 } };
          if (!G.story.sideProgress) G.story.sideProgress = { lost_furnace: 0, ghost_caravan: 0, sword_shadow: 0, blood_cub: 0 };
          if (!G.professions) {
            G.professions = { alchemy: { level: 1, xp: 0 }, formation: { level: 1, xp: 0 }, forging: { level: 1, xp: 0 }, taming: { level: 1, xp: 0 } };
          }
          G.npcs.forEach(n => {
            if (typeof n.affinity !== 'number') n.affinity = statusToDefaultAffinity(n.status);
          });
          if (!G.cave) G.cave = { qiArray: 0, garden: 0, traps: 0, lastHarvestYear: 0 };
          if (typeof G.soulEssence !== 'number') G.soulEssence = 0;
          if (typeof G.soulPuppetLv !== 'number') G.soulPuppetLv = 0;
          if (typeof G.bounty !== 'number') G.bounty = 0;
          if (!G.worldEvent) G.worldEvent = { text: 'Diyarlarda fırtına öncesi sessizlik hakim.', qiMod: 1.0 };
          if (!G.pocketWorld) G.pocketWorld = { unlocked: false, level: 1, veinLv: 1, herbLv: 1, lastHarvestYear: 0 };
          if (!Array.isArray(G.meridians)) G.meridians = [false, false, false, false, false, false, false, false];
          if (typeof G.bodyLevel !== 'number') G.bodyLevel = 1;
          if (typeof G.soulLevel !== 'number') G.soulLevel = 1;
          if (!G.bloodline) G.bloodline = { name: 'Kadim Ejderha Soyu', purity: 10 };
          if (!G.laws) G.laws = { sword: 0, fire: 0, time: 0, space: 0, lifeDeath: 0 };
          if (typeof G.karma !== 'number') G.karma = 0;
          if (!G.clone) G.clone = { unlocked: false, task: 'idle', level: 1 };
          if (!Array.isArray(G.titles)) G.titles = [];
          if (!Array.isArray(G.clues)) G.clues = [];
          if (!Array.isArray(G.daoCompanions)) {
            G.daoCompanions = G.daoCompanion ? [G.daoCompanion] : [];
          }
          if (typeof G.haremHarmony !== 'number') G.haremHarmony = 85;
          if (!G.companionLevels) G.companionLevels = {};
          if (!Array.isArray(G.heirs)) G.heirs = [];
          if (typeof G.wantHeirs !== 'boolean') G.wantHeirs = false;
          if (!Array.isArray(G.expectingHeirs)) G.expectingHeirs = [];
          if (!Array.isArray(G.jadeLetters)) G.jadeLetters = [];
          if (!G.keepsakes) G.keepsakes = {};
          if (!G.equipped) G.equipped = { weapon: null, armor: null, treasure: null };
          if (!Array.isArray(G.equipBag)) G.equipBag = [];
          if (!Array.isArray(G.marketStock) || G.marketStock.length === 0) refreshDynamicMarket(true);
          if (!G.servants) G.servants = { count: 0, role: 'herbs' };
          // Rebuild currentScene choices (functions aren't JSON serialized)
          G.currentScene = buildScene();
          openGameScreen();
          renderAll();
          showToast('Kayıtlı yolculuğa dönüldü.', 'success');
        } catch (e) {
          showToast('Kayıt dosyası okunamadı.', 'danger');
        }
      });

      // Tabs
      document.querySelectorAll('.game-tab-btn').forEach(b => {
        b.addEventListener('click', () => { SoundFX.click(); switchTab(b.dataset.tab); });
      });

      // Free Action
      const runCustomOrFree = (val) => {
        const txt = String(val || '').trim();
        if (!txt) return;
        if (LIVE_AI_ENABLED && G && !G.gameOver) {
          document.getElementById('free-action-input').value = '';
          generateLiveAiScene(txt);
        } else {
          executeFreeAction(txt);
        }
      };
      document.getElementById('btn-free-action').addEventListener('click', () => {
        runCustomOrFree(document.getElementById('free-action-input').value);
      });
      document.getElementById('free-action-input').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') runCustomOrFree(e.target.value);
      });

      // Seclusion buttons
      document.querySelectorAll('.seclude-btn').forEach(b => {
        b.addEventListener('click', () => runSeclusion(Number(b.dataset.seclude)));
      });

      document.getElementById('btn-purge-poison').addEventListener('click', () => {
        if (G.gameOver) return;
        SoundFX.click();
        advanceTime(6);
        G.pillPoison = clamp(G.pillPoison - 18, 0, 100);
        G.lastOutcome = { text: '6 ay boyunca meridyenlerini temizleyerek hap tortularını ter ve nefesle dışarı attın.', deltas: ['+6 Ay', '-18% Hap Zehri'] };
        showToast('Meridyenler arındırıldı (-%18 Hap Zehri).', 'success');
        renderAll();
      });

      document.getElementById('btn-calm-heart').addEventListener('click', () => {
        if (G.gameOver) return;
        SoundFX.click();
        advanceTime(6);
        G.heartDemon = clamp(G.heartDemon - 16, 0, 100);
        G.lastOutcome = { text: '6 aylık Dao tefekkürüyle karanlık fısıltıları bastırdın ve zihnini berraklaştırdın.', deltas: ['+6 Ay', '-16% İç İblis'] };
        showToast('İç İblisler yatıştırıldı (-%16).', 'success');
        renderAll();
      });

      // Breakthrough
      document.getElementById('chk-use-bt-pill').addEventListener('change', renderCultivateTab);
      document.getElementById('btn-attempt-breakthrough').addEventListener('click', () => attemptBreakthrough(false));
      document.getElementById('btn-burn-lifespan-bt').addEventListener('click', () => attemptBreakthrough(true));

      // Audio toggle
      document.getElementById('btn-audio-toggle').addEventListener('click', () => {
        const on = SoundFX.toggle();
        document.getElementById('audio-label').textContent = on ? 'Ses Açık' : 'Ses Kapalı';
        document.getElementById('audio-icon').setAttribute('data-lucide', on ? 'volume-2' : 'volume-x');
        lucide.createIcons();
      });

      // Save Manager Modal (3 slots + JSON Export)
      document.getElementById('btn-save-game').addEventListener('click', () => { if (G) openSavesModal(); });
      document.getElementById('btn-close-saves').addEventListener('click', () => document.getElementById('modal-saves').classList.add('hidden'));
      document.getElementById('btn-export-json').addEventListener('click', () => {
        if (!G) return;
        const txt = JSON.stringify({ ...G, currentScene: null }, null, 2);
        fallbackCopy(txt);
        showToast('Karakter verisi JSON olarak panoya kopyalandı!', 'success');
      });

      // Codex & Achievements
      document.getElementById('btn-open-cosmetics').addEventListener('click', () => { if (G) openCosmeticsModal(); else showToast('Önce bir oyuna başla!', 'warn'); });
      document.getElementById('btn-close-cosmetics').addEventListener('click', () => document.getElementById('modal-cosmetics').classList.add('hidden'));
      document.getElementById('btn-open-codex').addEventListener('click', () => { if (G) openCodexModal(); });
      document.getElementById('btn-open-ai-story').addEventListener('click', () => {
        if (!G) { showToast('Önce bir oyuna başla!', 'warn'); return; }
        const cfg = getAiConfig();
        document.getElementById('ai-api-key-input').value = cfg.apiKey;
        document.getElementById('ai-model-select').value = cfg.model;
        const lenSel = document.getElementById('ai-length-select');
        if (lenSel) lenSel.value = cfg.lengthMode || 'deep';
        document.getElementById('ai-premise-input').value = cfg.premise;
        document.getElementById('chk-ai-mode-enabled').checked = LIVE_AI_ENABLED;
        const memBox = document.getElementById('ai-memory-preview');
        if (memBox) {
          const mems = (G && Array.isArray(G.aiMemory)) ? G.aiMemory : [];
          memBox.innerHTML = mems.length
            ? mems.map(m => `<div class="border-b border-slate-800/80 py-0.5">• ${m}</div>`).join('')
            : 'Henüz kalıcı hikâye kaydı yok. Canlı AI ile oynadıkça kritik olaylar, yeminler ve düşmanlıklar otomatik işlenir.';
        }
        document.getElementById('modal-ai-story').classList.remove('hidden');
        lucide.createIcons();
      });
      document.getElementById('btn-close-ai-story').addEventListener('click', () => document.getElementById('modal-ai-story').classList.add('hidden'));
      document.getElementById('btn-clear-ai-memory').addEventListener('click', () => {
        if (G) G.aiMemory = [];
        const memBox = document.getElementById('ai-memory-preview');
        if (memBox) memBox.textContent = 'Kalıcı roman hafızası temizlendi.';
        showToast('Kalıcı roman hafızası sıfırlandı.', 'info');
      });
      document.getElementById('btn-disable-ai-mode').addEventListener('click', () => {
        LIVE_AI_ENABLED = false;
        updateAiHeaderBadge();
        document.getElementById('modal-ai-story').classList.add('hidden');
        G.currentScene = buildScene();
        showToast('Çevrimdışı standart hikâye moduna dönüldü.', 'info');
        renderAll();
      });
      document.getElementById('btn-save-ai-settings').addEventListener('click', () => {
        const key = document.getElementById('ai-api-key-input').value.trim();
        const model = document.getElementById('ai-model-select').value;
        const lengthMode = (document.getElementById('ai-length-select') || {}).value || 'deep';
        const premise = document.getElementById('ai-premise-input').value.trim();
        if (!key) { showToast('Lütfen geçerli bir Gemini API anahtarı gir!', 'warn'); return; }
        safeStorageSet(AI_KEY_STORAGE, key);
        safeStorageSet(AI_MODEL_STORAGE, model);
        safeStorageSet(AI_LENGTH_STORAGE, lengthMode);
        if (premise) safeStorageSet(AI_PREMISE_STORAGE, premise);
        LIVE_AI_ENABLED = true;
        document.getElementById('chk-ai-mode-enabled').checked = true;
        updateAiHeaderBadge();
        document.getElementById('modal-ai-story').classList.add('hidden');
        switchTab('scene');
        generateLiveAiScene('');
      });
      document.getElementById('btn-test-ai-key').addEventListener('click', async () => {
        const key = document.getElementById('ai-api-key-input').value.trim();
        const model = document.getElementById('ai-model-select').value;
        const stEl = document.getElementById('ai-status-msg');
        if (!key) { showToast('Önce API anahtarını yapıştır!', 'warn'); return; }
        if (stEl) {
          stEl.textContent = 'Bağlantı test ediliyor...';
          stEl.className = 'text-[11px] text-amber-300 bg-amber-950/40 border border-amber-700/40 rounded-lg p-2';
        }
        try {
          const { resp, model: usedModel } = await callGeminiWithFallback(key, model, {
            contents: [{ role: 'user', parts: [{ text: 'Sadece OK yaz.' }] }]
          });
          if (!resp.ok) {
            let detail = `HTTP ${resp.status}`;
            try {
              const errJson = await resp.json();
              if (errJson && errJson.error && errJson.error.message) detail = `${resp.status}: ${errJson.error.message}`;
            } catch (e) {}
            throw new Error(detail);
          }
          if (stEl) {
            stEl.textContent = `✓ Bağlantı başarılı! Çalışan model: ${usedModel}. Şimdi "Kaydet & Canlı AI Sahnesi Başlat" butonuna basabilirsin.`;
            stEl.className = 'text-[11px] text-teal-200 bg-teal-950/50 border border-teal-600/50 rounded-lg p-2';
          }
          showToast(`API anahtarı doğrulandı (${usedModel})!`, 'success');
        } catch (err) {
          const isNetBlock = /Failed to fetch|NetworkError|Load failed/i.test(String(err.message || ''));
          const humanMsg = isNetBlock
            ? 'Canvas önizleme penceresi dış API bağlantısını engelledi! Dosyayı indirip Chrome/Safari tarayıcısında açarak dene.'
            : `Test hatası: ${err.message}`;
          if (stEl) {
            stEl.textContent = humanMsg;
            stEl.className = 'text-[11px] text-rose-300 bg-rose-950/50 border border-rose-700/50 rounded-lg p-2';
          }
          showToast(humanMsg, 'danger');
        }
      });
      document.getElementById('btn-open-cheat').addEventListener('click', () => {
        if (!G) { showToast('Önce bir oyuna başla!', 'warn'); return; }
        document.getElementById('modal-cheat').classList.remove('hidden');
        lucide.createIcons();
      });
      document.getElementById('btn-close-cheat').addEventListener('click', () => document.getElementById('modal-cheat').classList.add('hidden'));
      document.querySelectorAll('button[data-cheat]').forEach(btn => btn.addEventListener('click', () => {
        if (!G) return;
        const c = btn.dataset.cheat;
        if (c === 'low100') { G.stonesLow += 100; showToast('⚡ +100 Alt Ruh Taşı eklendi!', 'success'); }
        else if (c === 'low1000') { G.stonesLow += 1000; showToast('⚡ +1000 Alt Ruh Taşı eklendi!', 'success'); }
        else if (c === 'mid50') { G.stonesMid += 50; showToast('⚡ +50 Orta Ruh Taşı eklendi!', 'success'); }
        else if (c === 'high10') { G.stonesHigh += 10; showToast('⚡ +10 Üst Ruh Taşı eklendi!', 'success'); }
        else if (c === 'qi100') { G.qiProgress = 100; showToast('⚡ Qi %100 yapıldı!', 'success'); }
        else if (c === 'realmUp') {
          if (G.realmIdx < REALMS.length - 1) {
            G.realmIdx += 1; G.qiProgress = 0; G.health = 100;
            showToast(`⚡ Aşama atlandı: ${getRealmObj().name} (${getRealmObj().sub})!`, 'success');
          }
        }
        else if (c === 'fullHeal') { G.health = 100; G.pillPoison = 0; G.heartDemon = 0; G.wounds = []; G.meridianState = 'Sağlam'; showToast('⚡ Tam şifa, zehir ve iç iblis sıfırlandı!', 'success'); }
        else if (c === 'resetBurn') { G.burnedLifespan = 0; showToast('⚡ Yanan ömür tamamen geri yüklendi!', 'success'); }
        else if (c === 'attrAll1') {
          if (!G.attrs) G.attrs = {};
          ATTRIBUTE_DEFS.forEach(a => { G.attrs[a.id] = Math.min(15, (G.attrs[a.id] || 5) + 1); });
          showToast('⚡ Tüm nitelikler +1 artırıldı (15 sınırına kadar)!', 'success');
        }
        else if (c === 'laws15') {
          Object.keys(G.laws).forEach(k => { G.laws[k] = Math.min(100, (G.laws[k] || 0) + 15); });
          showToast('⚡ Tüm Doğa Yasaları +%15 artırıldı!', 'success');
        }
        else if (c === 'soul10') { G.soulEssence = (G.soulEssence || 0) + 10; showToast('⚡ +10 Ruh Özü eklendi!', 'success'); }
        else if (c === 'btPills') { addInventory('bt_pill', 3); showToast('⚡ +3 Atılım Hapı eklendi!', 'success'); }
        else if (c === 'rareElixir') { const id = pick(RARE_ATTR_ITEMS); addInventory(id, 1); showToast(`⚡ ${ITEMS[id].name} çantana eklendi!`, 'success'); }
        else if (c === 'immortalGear') { const eq = generateProceduralEquipment(5); G.equipBag.push(eq); showToast(`⚡ Ölümsüz Ekipman eklendi: ${eq.name}!`, 'success'); }
        else if (c === 'npcAff25') { (G.npcs || []).forEach(n => { if (!n.dead) { n.affinity = clamp((n.affinity || 0) + 25, -100, 100); n.status = getRelationMeta(n.affinity).label; } }); showToast('⚡ Tüm NPC ilişkileri +25 artırıldı!', 'success'); }
        else if (c === 'raceAff25') { ensureRaceState(); ANCIENT_RACES.forEach(rc => { G.races[rc.id].relation = clamp(G.races[rc.id].relation + 25, -100, 100); }); showToast('⚡ Tüm Kadim Irk ilişkileri +25 artırıldı!', 'success'); }
        else if (c === 'karmaPlus') { G.karma += 50; showToast('⚡ +50 Karma eklendi!', 'success'); }
        SoundFX.enlighten();
        refreshActiveSceneIfSafe();
        renderAll();
      }));
      const sideDrawerBtn = document.getElementById('btn-toggle-side-drawer');
      if (sideDrawerBtn) {
        sideDrawerBtn.addEventListener('click', () => {
          const bar = document.getElementById('side-stories-bar');
          if (bar) bar.classList.toggle('hidden');
          SoundFX.click();
        });
      }
      document.getElementById('btn-trigger-dynamic-scene').addEventListener('click', () => {
        if (!G || G.gameOver) return;
        G.story.dynamicActive = true;
        G.currentScene = generateDynamicContextScene();
        SoundFX.click();
        renderAll();
      });

      document.getElementById('btn-refresh-market').addEventListener('click', () => {
        if (!G || G.gameOver) return;
        if (G.stonesLow < 5) { showToast('Tezgahları yenilemek için 5 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesLow -= 5;
        refreshDynamicMarket(false);
      });

      document.getElementById('btn-return-main-story').addEventListener('click', () => {
        if (!G || !G.story) return;
        G.story.dynamicActive = false;
        G.story.activeSideId = null;
        G.currentScene = buildScene();
        SoundFX.click();
        renderAll();
      });
      document.getElementById('btn-solve-clues').addEventListener('click', () => {
        if (!G || (G.clues || []).length < 3 || G.secretSolved) return;
        G.secretSolved = true;
        G.stonesMid += 2;
        addInventory('bt_pill', 1);
        triggerEnlightenment('Tüm ipuçları birleşti! Kayıp Ölümsüz Mezarının mührünü çözdün ve kadim mirası aldın!');
        SoundFX.gong();
        triggerFx('gold');
        showToast('Büyük Sır Çözüldü! +2 Orta Ruh Taşı, +1 Atılım Hapı ve Aydınlanma!', 'success');
        renderAll();
      });
      document.getElementById('btn-close-codex').addEventListener('click', () => document.getElementById('modal-codex').classList.add('hidden'));
      document.getElementById('btn-close-bio').addEventListener('click', () => document.getElementById('modal-npc-bio').classList.add('hidden'));
      document.getElementById('btn-toggle-want-heirs').addEventListener('click', () => {
        G.wantHeirs = !G.wantHeirs;
        showToast(G.wantHeirs ? 'Varis İsteği açıldı (Yakınlaşmalarda %22 şansla 9 aylık süreç başlar).' : 'Varis İsteği kapatıldı.', 'info');
        renderAll();
      });

      document.getElementById('btn-attend-festival').addEventListener('click', () => {
        const guest = document.getElementById('festival-guest-select').value;
        if (!guest) return;
        G.lastFestivalYear = G.year;
        addNpcRelation(guest, 'Müttefik', 'Fener Festivalinde birlikte dilek feneri uçurdunuz.', 16);
        G.haremHarmony = clamp((G.haremHarmony || 80) + 18, 0, 100);
        addHeartDemon(-10);
        SoundFX.gong();
        triggerFx('gold');
        showToast(`${guest} ile Fener Festivali gecesi (+16 İlişki, +%18 Uyum, -10% İç İblis)!`, 'success');
        renderAll();
      });

      document.getElementById('btn-bio-keepsake').addEventListener('click', () => {
        const ch = findCastCharacter(activeBioCharId);
        if (!ch) return;
        if (G.stonesLow < 40) { showToast('Yeşim Saç İğnesi / Kalp Mührü için 40 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesLow -= 40;
        if (!G.keepsakes) G.keepsakes = {};
        G.keepsakes[ch.id] = true;
        addNpcRelation(ch.name, 'Dao Yoldaşı', 'Ona özel Yeşim Saç İğnesi / Kalp Mührü hediye ettin.', 26);
        SoundFX.gong();
        triggerFx('gold');
        showToast(`${ch.name} özel hatıra hediyeni kalbine yakın saklayacak (+26 İlişki)!`, 'success');
        openNpcBioModal(ch.id);
        renderAll();
      });

      // Romance Modal Venue & Moment pickers
      document.getElementById('btn-close-romance').addEventListener('click', () => document.getElementById('modal-romance').classList.add('hidden'));
      document.querySelectorAll('#rom-venue-grid button').forEach(b => b.addEventListener('click', () => {
        ROM_CTX.venue = b.dataset.rvenue;
        document.querySelectorAll('#rom-venue-grid button').forEach(x => {
          const act = x.dataset.rvenue === ROM_CTX.venue;
          x.className = `p-2.5 rounded-xl border text-left transition ${act ? 'bg-rose-950/35 border-rose-500/70 text-rose-100' : 'bg-[#0c0e13] border-slate-800 text-slate-300'}`;
        });
      }));
      document.querySelectorAll('#rom-moment-grid button').forEach(b => b.addEventListener('click', () => {
        ROM_CTX.moment = b.dataset.rmoment;
        document.querySelectorAll('#rom-moment-grid button').forEach(x => {
          const act = x.dataset.rmoment === ROM_CTX.moment;
          x.className = `p-2.5 rounded-xl border text-left transition ${act ? 'bg-teal-950/35 border-teal-500/70 text-teal-100' : 'bg-[#0c0e13] border-slate-800 text-slate-300'}`;
        });
      }));
      document.getElementById('btn-confirm-romance').addEventListener('click', executeInteractiveRomance);

      const forgeBtn = document.getElementById('btn-forge-custom-artifact');
      if (forgeBtn) forgeBtn.addEventListener('click', forgeCustomArtifact);
      const coalBtn = document.getElementById('btn-launch-coalition-war');
      if (coalBtn) coalBtn.addEventListener('click', launchCoalitionWar);
      const banqBtn = document.getElementById('btn-grand-banquet');
      if (banqBtn) {
        banqBtn.addEventListener('click', () => {
          if (!G || G.gameOver) return;
          if (G.stonesLow < 45) { showToast('Büyük Ziyafet için 45 Alt Ruh Taşı gerekli!', 'warn'); return; }
          G.stonesLow -= 45;
          advanceTime(1);
          G.haremHarmony = clamp((G.haremHarmony || 85) + 25, 0, 100);
          G.karma += 10;
          const guests = new Set([...(G.daoCompanions || []), ...(G.dynamicCast || []).map(k => k.name)]);
          guests.forEach(nm => addNpcRelation(nm, 'Müttefik', 'Büyük Ziyafet ve Av Şölenine katıldı.', 12));
          ensureRaceState();
          ANCIENT_RACES.forEach(rc => {
            if (G.races[rc.id].stance === 'Müttefik') G.races[rc.id].relation = clamp(G.races[rc.id].relation + 10, -100, 100);
          });
          addClue('Ziyafet Fısıltısı', 'Şölen sırasında müttefik elçiler kadim bir hazine damarının yerini fısıldadı.');
          SoundFX.gong();
          triggerFx('gold');
          showToast('🍷 Büyük Ziyafet tamamlandı! +%25 Uyum, tüm eş/akrabalara +12 ve müttefik ırklara +10 ilişki!', 'success');
          refreshActiveSceneIfSafe();
          renderAll();
        });
      }
      const sealAncBtn = document.getElementById('btn-seal-ancestor');
      if (sealAncBtn) {
        sealAncBtn.addEventListener('click', () => {
          if (!G) return;
          const bestTech = (G.techniques || []).slice().sort((a, b) => (b.powerBonus || 0) - (a.powerBonus || 0))[0] || { name: 'Ata Kılıç Sanatı', tier: 'Yer Seviyesi', type: 'Saldırı', mastery: 1, powerBonus: 0.2 };
          const heirloom = (G.equipped && (G.equipped.weapon || G.equipped.treasure || G.equipped.armor)) || null;
          const payload = {
            name: G.name,
            realm: getRealmObj().name,
            techName: bestTech.name,
            tech: bestTech,
            equip: heirloom,
            stonesLow: Math.max(40, Math.round(G.stonesLow * 0.25))
          };
          safeStorageSet('karanlik_dao_ancestor_v1', JSON.stringify(payload));
          SoundFX.gong();
          triggerFx('gold');
          showToast(`✦ ${G.name} için Kadim Ata Mirası mühürlendi! Yeni oyunda devralabilirsin.`, 'success');
        });
      }
      const genKinBtn = document.getElementById('btn-generate-kin');
      if (genKinBtn) {
        genKinBtn.addEventListener('click', () => {
          const sel = document.getElementById('kin-source-select');
          if (!sel || !sel.value) { showToast('Önce tanıştığın bir kadın karakter seç!', 'warn'); return; }
          const created = CHARACTER_KIN_ENGINE.generateKinFor(sel.value, false);
          if (created) renderAll();
        });
      }
      document.getElementById('btn-bio-romance').addEventListener('click', () => {
        const ch = findCastCharacter(activeBioCharId);
        if (!ch) return;
        document.getElementById('modal-npc-bio').classList.add('hidden');
        triggerRomanceNight(ch.name);
      });
      document.getElementById('btn-bio-chat').addEventListener('click', () => {
        const ch = findCastCharacter(activeBioCharId);
        if (!ch) return;
        const rec = G.npcs.find(n => n.name === ch.name);
        document.getElementById('modal-npc-bio').classList.add('hidden');
        openNpcChat({ name: ch.name, role: ch.title, archetype: ch.id, img: ch.img, affinity: rec ? rec.affinity : 5 });
      });
      document.getElementById('btn-close-npc-chat').addEventListener('click', () => document.getElementById('modal-npc-chat').classList.add('hidden'));
      document.getElementById('btn-send-npc-chat').addEventListener('click', () => sendNpcChatMessage(document.getElementById('chat-npc-input').value));
      document.getElementById('chat-npc-input').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') sendNpcChatMessage(e.target.value);
      });
      document.querySelectorAll('#chat-quick-prompts button[data-qmsg]').forEach(b => b.addEventListener('click', () => sendNpcChatMessage(b.dataset.qmsg)));
      document.getElementById('btn-do-npc-quest').addEventListener('click', () => {
        const ch = findCastCharacter(activeBioCharId);
        if (!ch) return;
        const step = G.npcQuests[ch.id] || 0;
        if (step >= ch.quests.length) return;
        const q = ch.quests[step];
        advanceTime(2);
        if (typeof q.reward === 'function') q.reward();
        else if (q.rewardKey) runDynamicQuestReward(q.rewardKey);
        G.npcQuests[ch.id] = step + 1;
        addNpcRelation(ch.name, 'Müttefik', `${q.title} görevini birlikte tamamladınız.`, 22);
        SoundFX.gong();
        triggerFx('gold');
        showToast(`${ch.name} — ${q.title} tamamlandı!`, 'success');
        openNpcBioModal(ch.id);
        renderAll();
      });
      document.getElementById('btn-bio-gift').addEventListener('click', () => {
        const ch = findCastCharacter(activeBioCharId);
        if (!ch) return;
        if (G.stonesLow < 15) { showToast('15 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesLow -= 15;
        advanceTime(1);
        const pTier = getMajorRealmTier(G.realmIdx);
        const nTier = getMajorRealmTier(getNpcRealmIdx(ch));
        if (nTier - pTier >= 2) {
          addNpcRelation(ch.name, 'Mesafeli', `${getMajorTierName(nTier)} seviyesindeki üstat 15 alt taşlık hediyeye soğuk kaldı.`, 2);
          showToast(`Aşama Uçurumu: ${ch.name} (${getMajorTierName(nTier)}) sıradan hediyeden pek etkilenmedi (+2 İlişki).`, 'warn');
        } else {
          addNpcRelation(ch.name, 'Müttefik', 'Sevdiği özel hediyeyi sundun.', 18);
          showToast(`${ch.name} hediyeni çok beğendi (+18 İlişki)!`, 'success');
        }
        openNpcBioModal(ch.id);
        renderAll();
      });
      document.getElementById('btn-bio-bond').addEventListener('click', () => {
        const ch = findCastCharacter(activeBioCharId);
        if (!ch) return;
        const romChk = isRomanceAllowedWith(ch);
        if (!romChk.ok) { showToast(romChk.reason, 'warn'); return; }
        if (!Array.isArray(G.daoCompanions)) G.daoCompanions = G.daoCompanion ? [G.daoCompanion] : [];
        if (G.daoCompanions.includes(ch.name)) return;
        const prevCount = G.daoCompanions.length;
        G.daoCompanions.push(ch.name);
        G.daoCompanion = ch.name;
        G.npcRoles[ch.id] = 'Dao Yoldaşı';
        G.companionLevels[ch.name] = Math.max(1, Math.min(4, Math.floor(G.realmIdx / 5) + 1));
        // Automatic Clan Diplomacy & Rivals on Bonding!
        if (ch.id === 'lin_xue') {
          addNpcRelation('Kuzey Buz Klanı Kalıntısı', 'Müttefik', 'Prenses Lin Xue ile bağ kurdun.', 35);
          addNpcRelation('Kan Klanı Suikastçıları', 'Kan Davalı', 'Lin Xue\'nin düşmanları artık senin de düşmanın.', -45);
        } else if (ch.id === 'su_yan') {
          addNpcRelation('Alevli Vadi Anka Klanı', 'Müttefik', 'Su Yan ile bağ kurdun.', 40);
        } else if (ch.id === 'bai_mei') {
          addNpcRelation('Zehirli Nilüfer Mezhebi', 'Müttefik', 'Bai Mei ile bağ kurdun.', 40);
          addInventory('detox_pill', 1);
        } else if (ch.id === 'ye_qing') {
          addNpcRelation('Gece Yıldızı Ağı', 'Müttefik', 'Ye Qing ile bağ kurdun.', 40);
          addInventory('talisman_mist', 1);
        }

        const iceFireClash = (ch.name === 'Su Yan' && G.daoCompanions.includes('Prenses Lin Xue')) || (ch.name === 'Prenses Lin Xue' && G.daoCompanions.includes('Su Yan'));
        if (prevCount >= 1) {
          const drop = iceFireClash ? 22 : 15;
          G.haremHarmony = clamp((G.haremHarmony || 85) - drop, 10, 100);
          showToast(`${ch.name} yeni Dao Yoldaşın oldu! Klan bağları güncellendi (Uyum: %${G.haremHarmony}).`, 'warn');
          if (G.haremHarmony < 55) {
            document.getElementById('modal-npc-bio').classList.add('hidden');
            openHaremCrisisModal(iceFireClash
              ? 'Prenses Lin Xue (Buz) ile Su Yan (Ateş) karşı karşıya geldi! İki gururlu varis arasındaki buz-ateş gerilimini çözmezsen sinerji açılmayacak.'
              : `${ch.name} ile yeni bağın mevcut yoldaşların arasında kıskançlık ve denge sarsıntısı yarattı. Nasıl müdahale edeceksin?`);
          }
        } else {
          showToast(`${ch.name} ile ilk Dao Yoldaşı bağını kurdun ve klan desteği kazandın!`, 'success');
        }
        SoundFX.gong();
        triggerFx('gold');
        openNpcBioModal(ch.id);
        renderAll();
      });

      document.querySelectorAll('#modal-harem-event button[data-hact]').forEach(b => b.addEventListener('click', () => {
        const act = b.dataset.hact;
        if (act === 'mediate') {
          advanceTime(1);
          G.haremHarmony = clamp((G.haremHarmony || 50) + 18, 0, 100);
          showToast(`Adil arabuluculuk işe yaradı (+%18 Uyum → %${G.haremHarmony}).`, 'success');
        } else if (act === 'banquet') {
          if (G.stonesLow < 25) { showToast('25 Alt Ruh Taşı gerekli!', 'warn'); return; }
          G.stonesLow -= 25;
          G.haremHarmony = clamp((G.haremHarmony || 50) + 28, 0, 100);
          showToast(`Ziyafet ve eşit hediyeler gerilimi eritti (+%28 Uyum → %${G.haremHarmony}).`, 'success');
        } else if (act === 'dominance') {
          addHeartDemon(6);
          const gain = G.realmIdx >= 6 ? 14 : -5;
          G.haremHarmony = clamp((G.haremHarmony || 50) + gain, 10, 100);
          showToast(gain > 0 ? `Güçlü Dao otoriten saygı uyandırdı (+%14 Uyum, +6 İç İblis).` : 'Aşaman henüz yeterince ezici değil (-%5 Uyum).', gain > 0 ? 'info' : 'warn');
        }
        document.getElementById('modal-harem-event').classList.add('hidden');
        renderAll();
      }));

      document.getElementById('btn-bio-role').addEventListener('click', () => {
        const ch = findCastCharacter(activeBioCharId);
        if (!ch) return;
        const roles = ['Tarikat Yardımcısı', 'Baş Rakip', 'Dao Yoldaşı Adayı'];
        const cur = G.npcRoles[ch.id];
        const nextRole = roles[(roles.indexOf(cur) + 1) % roles.length];
        G.npcRoles[ch.id] = nextRole;
        showToast(`${ch.name} artık: ${nextRole}`, 'info');
        openNpcBioModal(ch.id);
        renderAll();
      });

      // Ambient Music Toggle
      document.getElementById('btn-ambient-toggle').addEventListener('click', () => {
        const on = SoundFX.toggleAmbient();
        document.getElementById('ambient-label').textContent = on ? 'Müzik: Açık' : 'Müzik: Kapalı';
        showToast(on ? 'Ortam müziği açıldı.' : 'Ortam müziği kapatıldı.', 'info');
      });

      // Master's Whisper quick shortcut
      document.getElementById('btn-whisper-action').addEventListener('click', (e) => {
        const t = e.currentTarget.dataset.targetTab || 'cultivate';
        SoundFX.click();
        switchTab(t);
      });

      // Smart Seclusion Macros
      document.getElementById('btn-macro-full-qi').addEventListener('click', () => {
        if (G.gameOver) return;
        if (G.qiProgress >= 100) { showToast('Qi zaten %100! Atılım yapabilirsin.', 'info'); return; }
        let monthsUsed = 0;
        while (G.qiProgress < 100 && !G.gameOver && monthsUsed < 48) {
          advanceTime(3);
          addQiProgress(22);
          G.health = clamp(G.health + 10, 0, 100);
          monthsUsed += 3;
        }
        const deltas = [`+${monthsUsed} Ay`, `Qi %${G.qiProgress}`];
        let msg = `${monthsUsed} aylık kesintisiz makro inziva ile %${G.qiProgress} Qi seviyesine ulaştın.`;
        if (monthsUsed >= 12 && rand(1, 100) <= clamp(28 + (G.root.enlightenBonus || 0) + (getAttr('comprehension') - 5) * 4, 12, 82)) {
          msg += ' ' + triggerEnlightenment('Uzun makro inzivada tekniklerinin özünü kavradın!');
          deltas.push('AYDINLANMA!');
        }
        if (G.locationId === 'bone_valley') {
          const hd = addHeartDemon(Math.ceil(monthsUsed / 4));
          msg += " Kemik Vadisi'nin kirli Yin Qi'si zihnine soğuk fısıltılar taşıdı.";
          deltas.push(`+${hd}% İç İblis`);
        }
        G.lastOutcome = { text: msg, deltas };
        G.chronicle.unshift({
          turn: G.turn,
          time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
          title: `Makro İnziva (${monthsUsed} Ay)`,
          text: msg,
          deltas
        });
        triggerFx('jade');
        SoundFX.enlighten();
        showToast(`${monthsUsed} aylık kesintisiz inziva ile %${G.qiProgress} Qi seviyesine ulaştın!`, 'success');
        refreshActiveSceneIfSafe();
        renderAll();
      });

      document.getElementById('btn-macro-full-detox').addEventListener('click', () => {
        if (G.gameOver) return;
        if (G.pillPoison <= 0) { showToast('Meridyenlerin zaten tertemiz!', 'info'); return; }
        const rounds = Math.ceil(G.pillPoison / 18);
        advanceTime(rounds * 6);
        G.pillPoison = 0;
        G.chronicle.unshift({
          turn: G.turn,
          time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
          title: `Tam Detoks (${rounds * 6} Ay)`,
          text: `${rounds * 6} aylık arınma meditasyonu ile tüm Hap Zehri temizlendi.`,
          deltas: [`+${rounds * 6} Ay`, 'Hap Zehri %0']
        });
        triggerFx('jade');
        showToast(`${rounds * 6} ayda tüm Hap Zehri tamamen temizlendi!`, 'success');
        refreshActiveSceneIfSafe();
        renderAll();
      });

      // Currency Exchange
      document.getElementById('btn-ex-low-mid').addEventListener('click', () => {
        if (G.stonesLow < 100) { showToast('100 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesLow -= 100; G.stonesMid += 1; showToast('100 Alt Taş → 1 Orta Ruh Taşı çevrildi.', 'success'); renderAll();
      });
      document.getElementById('btn-ex-mid-low').addEventListener('click', () => {
        if (G.stonesMid < 1) { showToast('En az 1 Orta Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesMid -= 1; G.stonesLow += 100; showToast('1 Orta Taş → 100 Alt Ruh Taşı bozduruldu.', 'success'); renderAll();
      });
      document.getElementById('btn-ex-mid-high').addEventListener('click', () => {
        if (G.stonesMid < 100) { showToast('100 Orta Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesMid -= 100; G.stonesHigh += 1; showToast('100 Orta Taş → 1 Üst Ruh Taşı çevrildi.', 'success'); renderAll();
      });
      document.getElementById('btn-ex-high-mid').addEventListener('click', () => {
        if (G.stonesHigh < 1) { showToast('En az 1 Üst Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesHigh -= 1; G.stonesMid += 100; showToast('1 Üst Taş → 100 Orta Ruh Taşı bozduruldu.', 'success'); renderAll();
      });

      // Filter Chips (Techniques & Inventory)
      document.querySelectorAll('.tfilter-btn').forEach(b => b.addEventListener('click', () => {
        techFilter = b.dataset.tfilter;
        document.querySelectorAll('.tfilter-btn').forEach(x => {
          const act = x.dataset.tfilter === techFilter;
          x.className = `tfilter-btn px-2 py-0.5 rounded-lg text-[10px] font-semibold border ${act ? 'bg-amber-500/20 border-amber-500/60 text-amber-200' : 'bg-slate-900 border-slate-700 text-slate-300'}`;
        });
        renderCultivateTab();
      }));
      document.querySelectorAll('.ifilter-btn').forEach(b => b.addEventListener('click', () => {
        invFilter = b.dataset.ifilter;
        document.querySelectorAll('.ifilter-btn').forEach(x => {
          const act = x.dataset.ifilter === invFilter;
          x.className = `ifilter-btn px-2.5 py-1 rounded-lg font-semibold border ${act ? 'bg-amber-500/20 border-amber-500/60 text-amber-200' : 'bg-slate-900 border-slate-700 text-slate-300'}`;
        });
        renderCraftTab();
      }));

      // Keyboard Shortcuts (1-4 for Scene Choices, Space for Cultivate)
      window.addEventListener('keydown', (e) => {
        if (!G || G.gameOver) return;
        const tag = (document.activeElement && document.activeElement.tagName) || '';
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
        if (activeTab === 'scene' && ['1', '2', '3', '4'].includes(e.key)) {
          const btn = document.querySelector(`#choices-container button[data-choice-idx="${Number(e.key) - 1}"]`);
          if (btn && !btn.disabled) btn.click();
        } else if (e.code === 'Space' && !document.querySelector('.fixed:not(.hidden):not(#weather-canvas):not(#fx-overlay):not(#toast-container)')) {
          e.preventDefault();
          switchTab(activeTab === 'cultivate' ? 'scene' : 'cultivate');
        }
      });

      // Copy status
      document.getElementById('btn-copy-status').addEventListener('click', copyStatusMarkdown);

      // Mobile Status Drawer toggle
      const sidebar = document.getElementById('status-sidebar');
      document.getElementById('btn-mobile-status').addEventListener('click', () => {
        sidebar.classList.toggle('hidden');
        sidebar.classList.toggle('fixed');
        sidebar.classList.toggle('inset-0');
        sidebar.classList.toggle('z-50');
        sidebar.classList.toggle('bg-[#0a0b0e]/95');
        sidebar.classList.toggle('p-4');
        sidebar.classList.toggle('overflow-y-auto');
      });
      document.getElementById('btn-close-mobile-status').addEventListener('click', () => {
        sidebar.classList.add('hidden');
        sidebar.classList.remove('fixed', 'inset-0', 'z-50', 'bg-[#0a0b0e]/95', 'p-4', 'overflow-y-auto');
      });

      // Reset / Reincarnate modals


      document.getElementById('btn-open-reset').addEventListener('click', () => {
        document.getElementById('modal-reset').classList.remove('hidden');
      });
      document.getElementById('btn-cancel-reset').addEventListener('click', () => {
        document.getElementById('modal-reset').classList.add('hidden');
      });
      const goSetup = () => {
        document.getElementById('modal-reset').classList.add('hidden');
        document.getElementById('modal-gameover').classList.add('hidden');
        document.getElementById('screen-game').classList.add('hidden');
        document.getElementById('top-game-controls').classList.add('hidden');
        document.getElementById('screen-setup').classList.remove('hidden');
        renderSetup();
      };
      document.getElementById('btn-confirm-reset').addEventListener('click', goSetup);
      document.getElementById('btn-reincarnate').addEventListener('click', goSetup);
      document.getElementById('btn-legacy-reincarnate').addEventListener('click', () => {
        const bonusStones = 35 + (G.disciple ? G.disciple.level * 15 : 0);
        const heirloom = G.techniques[G.techniques.length - 1] ? G.techniques[G.techniques.length - 1].name : null;
        safeStorageSet('karanlik_dao_legacy_v1', JSON.stringify({ stones: bonusStones, techName: heirloom }));
        showToast('Miras mühürlendi! Yeni karakterin bu mirasla başlayacak.', 'success');
        goSetup();
      });

      // Dao Synthesis
      document.getElementById('btn-synth-tech').addEventListener('click', synthesizeTechnique);

      // Cave Garden Harvest & Secret Realm
      document.getElementById('btn-hire-servant').addEventListener('click', () => {
        if (!G.servants) G.servants = { count: 0, role: 'herbs' };
        if (G.servants.count >= 5) { showToast('Malikâne hizmetkar kapasitesi dolu (5/5).', 'info'); return; }
        if (G.stonesLow < 15) { showToast('15 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesLow -= 15;
        G.servants.count += 1;
        showToast(`Yeni malikâne hizmetkarı göreve başladı (${G.servants.count}/5).`, 'success');
        renderAll();
      });

      document.getElementById('btn-harvest-garden').addEventListener('click', () => {
        if (!G.cave || G.cave.garden < 1) { showToast('Önce Ruhani Bitki Bahçesini Sv.1 yapmalısın!', 'warn'); return; }
        if (G.year <= (G.cave.lastHarvestYear || 0)) { showToast('Bu yılın hasadını zaten aldın; yeni yılı bekle.', 'info'); return; }
        G.cave.lastHarvestYear = G.year;
        addInventory('spirit_herb', G.cave.garden);
        showToast(`Bahçenden +${G.cave.garden} Ruhani Kan Otu hasat ettin!`, 'success');
        renderAll();
      });

      document.getElementById('btn-divination').addEventListener('click', () => {
        if (G.stonesLow < 8) { showToast('Kehanet için 8 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesLow -= 8;
        G.burnedLifespan += 1;
        const msg = pick([
          'Gök Kehaneti: Önümüzdeki yıl yüksek Qi dalgası bekleniyor (+%15 Qi)!',
          'Gök Kehaneti: Yakında bir müttefikin kapını çalacak. (+15 Ruh Taşı)',
          'Gök Kehaneti: Gizli bir tehlikeyi önceden gördün ve atlattın (+%12 Qi)!'
        ]);
        G.stonesLow += 15;
        addQiProgress(12);
        SoundFX.enlighten();
        showToast(msg, 'info');
        renderAll();
      });

      document.getElementById('btn-sect-tournament').addEventListener('click', () => {
        if (G.year - (G.lastTournamentYear || -10) < 5) {
          showToast(`Turnuva 5 yılda bir düzenlenir (${5 - (G.year - G.lastTournamentYear)} yıl kaldı).`, 'info');
          return;
        }
        G.lastTournamentYear = G.year;
        openTacticalDuel({ name: 'Turnuva Finalisti: Kılıç Dehası', maxHp: 110 + G.realmIdx * 12, hp: 110 + G.realmIdx * 12, atk: 13 + G.realmIdx * 2, rewardLow: 65 });
      });

      document.getElementById('btn-demon-tide').addEventListener('click', () => {
        advanceTime(3);
        G.karma += 10;
        G.stonesMid += 1;
        G.soulEssence = (G.soulEssence || 0) + 1;
        G.health = clamp(G.health - 12, 5, 100);
        SoundFX.gong();
        showToast('Şeytani Dalga cephesinde savaştın! +1 Orta Taş, +1 Ruh Özü, +10 Karma!', 'success');
        renderAll();
      });

      document.getElementById('btn-enter-secret-realm').addEventListener('click', () => startSecretRealmDungeon());

      // Tactical Duel modal triggers
      document.getElementById('btn-start-duel').addEventListener('click', () => openTacticalDuel());
      document.querySelectorAll('#combat-actions button[data-cact]').forEach(b => {
        b.addEventListener('click', () => runCombatAction(b.dataset.cact));
      });

      // Tribulation modal triggers
      document.querySelectorAll('#modal-tribulation button[data-tact]').forEach(b => {
        b.addEventListener('click', () => handleTribulationChoice(b.dataset.tact));
      });

      // Auction House modal triggers
      document.getElementById('btn-open-auction').addEventListener('click', openAuctionModal);
      document.getElementById('btn-close-auction').addEventListener('click', () => document.getElementById('modal-auction').classList.add('hidden'));
      document.getElementById('btn-auc-bid').addEventListener('click', () => {
        if (!AUCTION || AUCTION.ended) return;
        const nextPrice = AUCTION.price + 10;
        if (G.stonesLow < nextPrice) { showToast(`Yetersiz Alt Ruh Taşı (${nextPrice} gerekli)!`, 'warn'); return; }
        AUCTION.price = nextPrice;
        AUCTION.leader = G.name;
        AUCTION.playerLeading = true;
        AUCTION.log.unshift(`Teklifini ${nextPrice} Alt Ruh Taşına çıkardın!`);
        if (rand(1, 100) <= 55) {
          // Win auction!
          G.stonesLow -= AUCTION.price;
          addInventory(AUCTION.item.id, 1);
          AUCTION.ended = true;
          AUCTION.log.unshift(`Çekiç indi! "${AUCTION.item.name}" senin oldu!`);
          SoundFX.gong();
          showToast(`Açık artırmayı kazandın: ${AUCTION.item.name}!`, 'success');
          renderAll();
        } else {
          AUCTION.price += 6;
          AUCTION.leader = 'Kızıl Klan Temsilcisi';
          AUCTION.playerLeading = false;
          AUCTION.log.unshift(`Rakip klan teklifi ${AUCTION.price} Taşa yükseltti!`);
        }
        renderAuctionModal();
      });
      document.getElementById('btn-auc-bluff').addEventListener('click', () => {
        if (!AUCTION || AUCTION.ended) return;
        if (rand(1, 100) <= 45 + (getAttr('cunning') - 5) * 12) {
          if (G.stonesLow < AUCTION.price) { showToast('Blöf tuttu ama mevcut teklifi ödeyecek taşın yok!', 'warn'); return; }
          G.stonesLow -= AUCTION.price;
          addInventory(AUCTION.item.id, 1);
          AUCTION.ended = true;
          AUCTION.log.unshift('Soğuk Qi baskınla rakipleri korkuttun! Eseri mevcut fiyattan aldın!');
          SoundFX.gong();
          showToast(`Blöf başarılı: ${AUCTION.item.name} senin!`, 'success');
          renderAll();
        } else {
          AUCTION.price += 10;
          AUCTION.log.unshift('Rakip klan blöfüne gülüp fiyatı 10 Taş daha artırdı!');
        }
        renderAuctionModal();
      });
      document.getElementById('btn-auc-ambush').addEventListener('click', () => {
        if (!AUCTION) return;
        const item = AUCTION.item;
        document.getElementById('modal-auction').classList.add('hidden');
        addHeartDemon(10);
        G.bounty += 20;
        openTacticalDuel({ name: 'Açık Artırma Kazananı (Klan Koruması)', maxHp: 95, hp: 95, atk: 14, rewardLow: 38 });
        showToast(`${item.name} için çıkışta pusu kurdun!`, 'warn');
      });
      document.getElementById('btn-auc-next').addEventListener('click', () => {
        document.getElementById('modal-auction').classList.add('hidden');
      });
    });
