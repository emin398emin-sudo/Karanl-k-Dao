/* =========================================================================
   KARANLIK DAO — MODÜL: 09-combat-social.js
   Taktiksel Sıra Tabanlı Düello, Gök Cezası, Büyük Müzayede ve NPC Diyalog Motoru
   ========================================================================= */

    // ---------- TACTICAL TURN-BASED COMBAT ENGINE ----------
    let COMBAT = null;

    function triggerCombatVfx(target, vfxType) {
      const cardId = target === 'enemy' ? 'combat-e-card' : 'combat-p-card';
      const vfxId = target === 'enemy' ? 'combat-e-vfx' : 'combat-p-vfx';
      const card = document.getElementById(cardId);
      const vfx = document.getElementById(vfxId);
      if (card) {
        card.classList.remove('animate-hit-shake');
        void card.offsetWidth;
        card.classList.add('animate-hit-shake');
      }
      if (!vfx) return;
      if (vfxType === 'slash') {
        vfx.innerHTML = `<svg viewBox="0 0 120 120" class="w-24 h-24 animate-slash-fx"><path d="M 14,104 Q 62,56 108,14" stroke="${(typeof getActiveCosmeticColors === 'function' ? getActiveCosmeticColors().slash.color : '#fde047')}" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M 22,108 Q 66,62 112,24" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>`;
      } else if (vfxType === 'spirit') {
        vfx.innerHTML = `<div class="w-20 h-20 rounded-full border-4 border-purple-400 bg-purple-500/30 animate-burst-fx"></div>`;
      } else if (vfxType === 'fire') {
        vfx.innerHTML = `<div class="w-20 h-20 rounded-full border-4 border-amber-400 bg-rose-500/35 animate-burst-fx"></div>`;
      } else if (vfxType === 'bt') {
        vfx.innerHTML = `<div class="w-24 h-24 rounded-full border-4 border-amber-300 bg-teal-400/35 animate-burst-fx"></div>`;
      }
      setTimeout(() => { if (vfx) vfx.innerHTML = ''; }, 560);
    }

    function openTacticalDuel(customEnemy = null) {
      if (G.gameOver) return;
      const r = getRealmObj();
      const pPow = getCombatPower();
      const scaledHp = Math.round(Math.max(r.power * 2.8 + 50, pPow * 1.55));
      const scaledAtk = clamp(11 + Math.floor(G.realmIdx * 0.75), 11, 28);
      const enemy = customEnemy || (G.bounty > 0
        ? { name: 'Karanlık Ödül Avcısı', realmIdx: Math.min(23, G.realmIdx + 1), archetype: 'assassin', maxHp: Math.round(scaledHp * 1.15), hp: Math.round(scaledHp * 1.15), atk: scaledAtk + 3, rewardLow: 42 + G.realmIdx * 5, bountyHunter: true }
        : { name: pick(['Kan Kurdu Alfa', 'Kızıl Tarikat Haydutu', 'Serseri Kılıç Ustası', 'Gölge Yağmacısı']), realmIdx: G.realmIdx, archetype: pick(['body', 'spirit', 'assassin']), maxHp: scaledHp, hp: scaledHp, atk: scaledAtk, rewardLow: 30 + G.realmIdx * 5 });
      if (typeof enemy.realmIdx !== 'number') enemy.realmIdx = G.realmIdx;
      if (!enemy.archetype) enemy.archetype = 'body';
      COMBAT = {
        enemy,
        turn: 1,
        defending: false,
        staggered: false,
        log: [`${enemy.name} (${getRealmObj(enemy.realmIdx).name}) ile taktiksel düello başladı!`]
      };
      document.getElementById('modal-combat').classList.remove('hidden');
      renderCombatModal();
      lucide.createIcons();
    }

    function renderCombatModal() {
      if (!COMBAT) return;
      document.getElementById('combat-turn-badge').textContent = `Tur ${COMBAT.turn}`;
      document.getElementById('combat-p-name').textContent = G.name;
      const pImg = document.getElementById('combat-p-img');
      if (pImg) pImg.src = G.avatarImg || ART.charSword;
      const eImg = document.getElementById('combat-e-img');
      if (eImg) eImg.src = (COMBAT.enemy && COMBAT.enemy.img) ? COMBAT.enemy.img : ART.charShadow;
      document.getElementById('combat-p-hp').textContent = `%${G.health}`;
      document.getElementById('combat-p-hp-bar').style.width = `${G.health}%`;

      const extras = [];
      const actF = typeof getActiveFormationObj === 'function' ? getActiveFormationObj() : null;
      if (actF) extras.push(`✦ ${actF.name.split(' ')[0]}`);
      if (Array.isArray(G.beasts) && G.beasts.length) extras.push(`${G.beasts.length} Pet`);
      else if (G.beast) extras.push(G.beast.name);
      if (G.clone && G.clone.unlocked) extras.push('Klon');
      if (G.soulPuppetLv > 0) extras.push(`Kukla Sv.${G.soulPuppetLv}`);
      document.getElementById('combat-p-extra').textContent = extras.length ? `Sinerji: ${extras.join(' · ')}` : `Savaş Gücü: ${getCombatPower()}`;

      document.getElementById('combat-e-name').textContent = COMBAT.enemy.name;
      const archEl = document.getElementById('combat-e-arch');
      if (archEl) {
        const aMap = { body: '🛡 Zırhlı (Ruh/Zehir +%35)', spirit: '🔮 Ruhani (Kılıç/Pet +%35)', assassin: '🗡 Suikastçı (Savunma Açığı)' };
        archEl.textContent = `${getRealmObj(COMBAT.enemy.realmIdx || G.realmIdx).name} · ${aMap[COMBAT.enemy.archetype] || ''}`;
      }
      const pBanner = document.getElementById('combat-pressure-banner');
      if (pBanner) {
        const gap = getMajorRealmTier(COMBAT.enemy.realmIdx || G.realmIdx) - getMajorRealmTier(G.realmIdx);
        if (gap >= 2) {
          pBanner.classList.remove('hidden');
          pBanner.textContent = `☠ ÖLÜMCÜL AŞAMA BASKISI: Rakip senden ${gap} büyük aşama üstün! Normal saldırılar ezilir; Sis Tılsımı/Kaçış veya Formasyon kullan!`;
        } else {
          pBanner.classList.add('hidden');
        }
      }
      const cBtBtn = document.getElementById('btn-combat-bt');
      if (cBtBtn) {
        if (G.qiProgress >= 100) cBtBtn.classList.remove('hidden');
        else cBtBtn.classList.add('hidden');
      }

      document.getElementById('combat-e-hp').textContent = `${Math.max(0, COMBAT.enemy.hp)} / ${COMBAT.enemy.maxHp}`;
      document.getElementById('combat-e-hp-bar').style.width = `${clamp((COMBAT.enemy.hp / COMBAT.enemy.maxHp) * 100, 0, 100)}%`;
      document.getElementById('combat-e-intent').textContent = COMBAT.staggered ? 'Sersemledi! (Bu Tur Zayıf)' : (COMBAT.turn % 3 === 0 ? 'Niyet: Ağır Qi Darbesi!' : 'Niyet: Keskin Saldırı');
      document.getElementById('combat-log').innerHTML = COMBAT.log.map(l => `<div>• ${l}</div>`).join('');
    }

    function runCombatAction(act) {
      if (!COMBAT || G.gameOver) return;
      COMBAT.defending = false;
      const gap = getMajorRealmTier(COMBAT.enemy.realmIdx || G.realmIdx) - getMajorRealmTier(G.realmIdx);
      const pressureMod = gap >= 2 ? 0.35 : 1.0;
      const arch = COMBAT.enemy.archetype || 'body';
      const baseDmg = Math.max(18, Math.round(getCombatPower() * 0.45 * pressureMod) + rand(4, 12));

      function showFloatDmg(elId, txt) {
        const el = document.getElementById(elId);
        if (!el) return;
        el.textContent = txt;
        el.classList.remove('animate-float-dmg');
        void el.offsetWidth;
        el.classList.add('animate-float-dmg');
      }

      if (act === 'breakthrough') {
        if (G.qiProgress < 100) { showToast('Alem kırmak için Qi %100 olmalı!', 'warn'); return; }
        const beforeIdx = G.realmIdx;
        if (G.pillPoison > 45 || G.heartDemon > 45) {
          G.foundationCrack = true;
          COMBAT.log.unshift('⚠ Yüksek Zehir/İç İblis altında savaş ortası atılım: Temel Çatlağı oluştu!');
        }
        attemptBreakthrough(false);
        if (G.realmIdx > beforeIdx) {
          G.health = clamp(G.health + 25, 1, 100);
          COMBAT.staggered = true;
          const shockDmg = Math.round(getCombatPower() * 0.65);
          COMBAT.enemy.hp -= shockDmg;
          triggerCombatVfx('player', 'bt');
          triggerCombatVfx('enemy', 'spirit');
          showFloatDmg('combat-e-dmg', `⚡ -${shockDmg}!`);
          COMBAT.log.unshift(`⚡ KRİZDE AYDINLANMA! Savaş ortasında ${getRealmObj().name} aşamasına çıktın! +25% Sağlık ve rakibe ${shockDmg} şok hasarı!`);
        }
      } else if (act === 'tech') {
        const swMult = DAO_ABILITY_ENGINE.getSwordDmgMult();
        const rId = G.root ? G.root.variantId : '';
        let rootMult = 1.0;
        let rootNote = '';
        if (rId === 'mutated_lightning') { rootMult = 1.22; rootNote = ' ⚡ Yıldırım!'; }
        else if (rId === 'metal_fire') { rootMult = 1.12; rootNote = ' ⚔ Metal-Ateş!'; }
        else if (rId === 'heaven_fire') { rootMult = 1.14; rootNote = ' 🔥 Gök Alevi!'; }
        const archMult = arch === 'spirit' ? 1.35 : arch === 'body' ? 0.78 : 1.0;
        if (arch === 'spirit') rootNote += ' (ZAYIFLIK +%35!)';
        else if (arch === 'body') rootNote += ' (Zırh Direnci)';
        const qiAffMult = clamp(1 + (getAttr('qiAffinity') - 5) * 0.03, 0.85, 1.35);
        const luckCritChance = clamp((getAttr('luck') - 5) * 4, 0, 35);
        const isLuckCrit = luckCritChance > 0 && rand(1, 100) <= luckCritChance;
        if (isLuckCrit) rootNote += ' 🍀 KRİTİK!';
        const finalDmg = Math.round(baseDmg * swMult * rootMult * archMult * qiAffMult * (isLuckCrit ? 1.5 : 1.0));
        COMBAT.enemy.hp -= finalDmg;
        triggerCombatVfx('enemy', (rId.includes('fire') ? 'fire' : 'slash'));
        if (rId === 'blood_cursed') { G.health = clamp(G.health + 8, 0, 100); rootNote += ' 🩸 +%8 Can!'; }
        if (rId === 'poison_miasma') { const pDot = Math.round(baseDmg * 0.25); COMBAT.enemy.hp -= pDot; rootNote += ` ☠ +${pDot} Zehir!`; }
        if (rId === 'phoenix_nirvana_root') { G.health = clamp(G.health + 6, 0, 100); }
        showFloatDmg('combat-e-dmg', `${isLuckCrit ? 'KRİTİK ' : ''}-${finalDmg}!`);
        SoundFX.click();
        COMBAT.log.unshift(`Teknik saldırın ${finalDmg} hasar vurdu!${rootNote}`);
      } else if (act === 'defend') {
        COMBAT.defending = true;
        const counterBonus = arch === 'assassin' ? Math.round(baseDmg * 0.85) : 0;
        if (counterBonus > 0) {
          COMBAT.enemy.hp -= counterBonus;
          triggerCombatVfx('enemy', 'slash');
          showFloatDmg('combat-e-dmg', `KARŞI -${counterBonus}!`);
          COMBAT.log.unshift(`Qi kalkanıyla suikastçının açığını yakaladın! Karşı darbe: ${counterBonus} hasar!`);
        } else {
          COMBAT.log.unshift('Qi kalkanı ördün (Gelen hasar %60 azalır).');
        }
      } else if (act === 'item') {
        if ((G.inventory.poison_vial || 0) > 0) {
          G.inventory.poison_vial -= 1;
          const pMult = arch === 'body' ? 1.45 : 1.1;
          const dmg = Math.round(baseDmg * pMult);
          COMBAT.enemy.hp -= dmg;
          triggerCombatVfx('enemy', 'spirit');
          showFloatDmg('combat-e-dmg', `☠ -${dmg}!`);
          COMBAT.log.unshift(`Kara Akrep Zehri fırlattın! ${dmg} hasar${arch === 'body' ? ' (Zırh Delici Zayıflık!)' : ''}!`);
        } else if ((G.inventory.talisman_mist || 0) > 0) {
          G.inventory.talisman_mist -= 1;
          const fCb = COMBAT.enemy.onFlee;
          document.getElementById('modal-combat').classList.add('hidden');
          COMBAT = null;
          showToast('Sis Tılsımıyla düellodan yara almadan kaçtın!', 'success');
          if (typeof fCb === 'function') fCb();
          renderAll();
          return;
        } else {
          const soulDmg = Math.round(baseDmg * (arch === 'body' ? 1.35 : arch === 'spirit' ? 0.75 : 1.0));
          COMBAT.enemy.hp -= soulDmg;
          triggerCombatVfx('enemy', 'spirit');
          showFloatDmg('combat-e-dmg', `🔮 -${soulDmg}!`);
          COMBAT.log.unshift(`Ruhani Baskı saldırısı ${soulDmg} hasar verdi${arch === 'body' ? ' (Zırhlı Rakibe Zayıflık +%35!)' : ''}!`);
        }
      } else if (act === 'companion') {
        const comps = G.daoCompanions || [];
        if (comps.length === 0) { showToast('Henüz bağlı bir Dao Yoldaşın yok!', 'warn'); return; }
        const dmg = Math.round(baseDmg * (0.9 + comps.length * 0.2));
        COMBAT.enemy.hp -= dmg;
        G.health = clamp(G.health + 10, 0, 100);
        triggerCombatVfx('enemy', 'fire');
        showFloatDmg('combat-e-dmg', `💍 -${dmg}!`);
        COMBAT.log.unshift(`Dao Yoldaşların (${comps[0]}) destek verdi: ${dmg} hasar & +%10 Sağlık!`);
      } else if (act === 'ally') {
        const hasAny = (Array.isArray(G.beasts) && G.beasts.length > 0) || G.beast || G.soulPuppetLv > 0 || (G.clone && G.clone.unlocked);
        if (!hasAny) { showToast('Aktif Ruhani Canavarın, Klonun veya Kuklan yok!', 'warn'); return; }
        const beastsPow = Array.isArray(G.beasts) && G.beasts.length ? G.beasts.reduce((a, b) => a + (b.power || 0), 0) : (G.beast ? G.beast.power : 0);
        const clonePow = (G.clone && G.clone.unlocked) ? Math.round((REALMS[clamp(G.clone.realmIdx || 1, 0, REALMS.length - 1)].power || 22) * 0.35) : 0;
        const allyMult = arch === 'spirit' ? 1.35 : 1.0;
        const allyDmg = Math.round((beastsPow * 0.85 + G.soulPuppetLv * Math.round(18 + getRealmObj().power * 0.04) + clonePow) * allyMult * pressureMod);
        COMBAT.enemy.hp -= allyDmg;
        triggerCombatVfx('enemy', 'slash');
        showFloatDmg('combat-e-dmg', `🐾 -${allyDmg}!`);
        COMBAT.log.unshift(`Yoldaşların/Klonun/Kuklan birlikte saldırdı: ${allyDmg} hasar${arch === 'spirit' ? ' (Ruhani Zayıflık +%35!)' : ''}!`);
      } else if (act === 'burn') {
        G.burnedLifespan += 3;
        const burst = Math.round(baseDmg * 2.1);
        COMBAT.enemy.hp -= burst;
        triggerCombatVfx('enemy', 'fire');
        showFloatDmg('combat-e-dmg', `🔥 -${burst}!`);
        COMBAT.log.unshift(`3 Yıllık yaşam özünü yaktın! Yıkıcı darbe: ${burst} hasar!`);
        SoundFX.danger();
      } else if (act === 'ultimate') {
        const ult = (G.techniques || []).find(t => t.type === 'Özgün Dao');
        if (!ult) { showToast('Önce İnziva sekmesinde Dao Sentezi ile kendi özgün tekniğini yaratmalısın!', 'warn'); return; }
        if (COMBAT.usedUltimate) { showToast('Nihai Dao Sanatını bu düelloda zaten kullandın!', 'info'); return; }
        COMBAT.usedUltimate = true;
        const ultDmg = Math.round(baseDmg * (2.2 + (ult.mastery || 1) * 0.25) * DAO_ABILITY_ENGINE.getSwordDmgMult());
        COMBAT.enemy.hp -= ultDmg;
        triggerCombatVfx('enemy', 'bt');
        showFloatDmg('combat-e-dmg', `✦ -${ultDmg}!`);
        triggerFx('gold');
        SoundFX.gong();
        COMBAT.log.unshift(`✦ NİHAİ DAO SANATI "${ult.name}" gökleri yardı! Muazzam ${ultDmg} hasar!`);
      } else if (act === 'pocket') {
        if (!G.pocketWorld || !G.pocketWorld.unlocked) { showToast('Önce Küçük Dünya Hazinesini açmalısın!', 'warn'); return; }
        const dmg = Math.round(baseDmg * 1.6 + G.pocketWorld.level * 20);
        COMBAT.enemy.hp -= dmg;
        COMBAT.defending = true;
        triggerCombatVfx('enemy', 'spirit');
        showFloatDmg('combat-e-dmg', `🌌 -${dmg}!`);
        COMBAT.log.unshift(`Rakibi Küçük Dünyana çektin! Dünya baskısı ${dmg} hasar vurdu.`);
      } else if (act === 'seal') {
        if (COMBAT.enemy.hp > COMBAT.enemy.maxHp * 0.45) { showToast('Ruh Sözleşmesi için rakibin sağlığı %45 altında olmalı!', 'warn'); return; }
        COMBAT.enemy.hp = 0;
        addNpcRelation(`${COMBAT.enemy.name} (Ruh Kölesi)`, 'Dao Yoldaşı', 'Ruh Sözleşmesi ile sana itaat ediyor.', 70);
        G.karma -= 12;
        G.soulEssence = (G.soulEssence || 0) + 1;
        COMBAT.log.unshift(`${COMBAT.enemy.name} üzerine Ruh Sözleşmesi mühürlendi! Artık emrinde.`);
      } else if (act === 'flee') {
        const fCb = COMBAT.enemy.onFlee;
        document.getElementById('modal-combat').classList.add('hidden');
        COMBAT = null;
        showToast('Düellodan geri çekildin.', 'info');
        if (typeof fCb === 'function') fCb();
        renderAll();
        return;
      }

      // Check victory
      if (COMBAT.enemy.hp <= 0) {
        const winCb = COMBAT.enemy.onVictory;
        const winStones = COMBAT.enemy.rewardLow || 25;
        G.stonesLow += winStones;
        G.soulEssence = (G.soulEssence || 0) + ((G.root && G.root.variantId === 'soul_devour_root') ? 2 : 1);
        ensureRichEconomyAndCosmetics();
        G.mats.beastCore += 1;
        if (rand(1, 100) <= 40) G.mats.runeStone += 1;
        if (COMBAT.enemy.bountyHunter) G.bounty = Math.max(0, G.bounty - 25);
        const qi = addQiProgress(14);
        SoundFX.gong();
        tryRareAttributeDrop(18);
        document.getElementById('modal-combat').classList.add('hidden');
        COMBAT = null;
        if (typeof winCb === 'function') {
          winCb();
        } else {
          showToast(`Zafer! +${winStones} Alt Ruh Taşı, +1 Ruh Özü, +%${qi} Qi!`, 'success');
        }
        renderAll();
        return;
      }

      // Enemy counterattack
      let eDmg = COMBAT.staggered ? Math.round(COMBAT.enemy.atk * 0.45) : (COMBAT.turn % 3 === 0 ? Math.round(COMBAT.enemy.atk * 1.4) : COMBAT.enemy.atk);
      COMBAT.staggered = false;
      const armorMit = (G.equipped && G.equipped.armor) ? clamp((G.equipped.armor.tierIdx || 1) * 0.05 + ((G.equipped.armor.level || 1) - 1) * 0.025, 0.05, 0.35) : 0;
      const rDefId = G.root ? G.root.variantId : '';
      const rootDefMit = rDefId === 'dragon_blood_root' ? 0.18 : rDefId === 'mutated_ice' ? 0.15 : rDefId === 'fire_earth' ? 0.12 : 0;
      const rootDodge = (rDefId === 'spatial_void' && rand(1, 100) <= 20) || (rDefId === 'mutated_wind' && rand(1, 100) <= 18);
      eDmg = rootDodge ? 0 : Math.max(3, Math.round(eDmg * clamp(1 - (getAttr('vitality') - 5) * 0.04, 0.55, 1.25) * (1 - armorMit) * (1 - rootDefMit)));
      if (COMBAT.defending) eDmg = Math.round(eDmg * 0.4);
      G.health = clamp(G.health - eDmg, 0, 100);
      showFloatDmg('combat-p-dmg', `-${eDmg}%`);
      if (eDmg > 0) triggerCombatVfx('player', 'slash');
      triggerFx('crimson');
      COMBAT.log.unshift(`${COMBAT.enemy.name} karşı saldırıya geçti: -%${eDmg} Sağlık!`);
      COMBAT.turn += 1;

      if (G.health <= 0) {
        const willSurviveChance = getAttr('willpower') >= 8 ? clamp((getAttr('willpower') - 7) * 10, 15, 50) : 0;
        if (willSurviveChance > 0 && !COMBAT.willSurvived && rand(1, 100) <= willSurviveChance) {
          COMBAT.willSurvived = true;
          G.health = 15;
          triggerFx('gold');
          COMBAT.log.unshift('🛡 SARSILMAZ İRADE! Zihin Direncin sayesinde ölümcül darbede %15 Sağlıkla ayakta kaldın!');
          renderCombatModal();
          renderStatusPanel();
          return;
        }
        const ldTier = DAO_ABILITY_ENGINE.getTier('life_death_revive');
        if (ldTier > 0 && !COMBAT.revivedOnce) {
          COMBAT.revivedOnce = true;
          G.health = ldTier === 2 ? 55 : 35;
          if (ldTier === 2) COMBAT.enemy.hp = Math.max(1, COMBAT.enemy.hp - Math.round(baseDmg * 1.1));
          triggerFx('gold');
          SoundFX.gong();
          COMBAT.log.unshift(`✦ Yaşam & Ölüm Yasası devreye girdi! Ölümü aldatıp %${G.health} Sağlıkla ayağa kalktın!`);
          renderCombatModal();
          renderStatusPanel();
          return;
        }
        document.getElementById('modal-combat').classList.add('hidden');
        COMBAT = null;
        checkVitalityLimits();
        return;
      }
      renderCombatModal();
      renderStatusPanel();
    }

    // ---------- HEAVENLY TRIBULATION 3-WAVE MINI-TRIAL ----------
    let TRIB = null;
    const TRIB_WAVES = [
      { title: '1. Dalga: Gök Yıldırımı', desc: 'Kara bulutlardan gümüş bir yıldırım doğrudan tepene iniyor! Bedenin ve meridyenlerin sınanıyor.' },
      { title: '2. Dalga: Kızıl Ateş Yağmuru', desc: 'Gökyüzü alevle yarılıyor; sahte temelleri kül eden arındırıcı ateş seni sarıyor.' },
      { title: '3. Dalga: İç İblis İllüzyonu', desc: 'Zihninin derinliklerinde geçmişin tüm pişmanlıkları ve kan davaları fısıldayarak seni pes ettirmeye çalışıyor!' }
    ];

    function startTribulationTrial() {
      TRIB = { wave: 0 };
      document.getElementById('modal-tribulation').classList.remove('hidden');
      renderTribulationModal();
    }

    function renderTribulationModal() {
      const w = TRIB_WAVES[TRIB.wave];
      document.getElementById('trib-wave-badge').textContent = `Dalga ${TRIB.wave + 1} / 3`;
      document.getElementById('trib-title').textContent = w.title;
      document.getElementById('trib-desc').textContent = w.desc;
      document.getElementById('trib-hp').textContent = `%${G.health}`;
      document.getElementById('trib-hd').textContent = `%${G.heartDemon}`;
    }

    function handleTribulationChoice(act) {
      if (!TRIB) return;
      let dmg = 16;
      if (act === 'body') {
        dmg = Math.max(4, Math.round(16 - (getAttr('vitality') - 5) * 1.6 - (G.artifact ? 4 : 0)));
      } else if (act === 'will') {
        dmg = Math.max(4, Math.round(15 - (getAttr('comprehension') - 5) * 1.4 - (getAttr('willpower') - 5) * 1.2));
      } else if (act === 'talisman') {
        if ((G.inventory.talisman_mist || 0) > 0) { addInventory('talisman_mist', -1); dmg = 3; }
        else if ((G.inventory.formation_disk || 0) > 0) { addInventory('formation_disk', -1); dmg = 2; }
        else { showToast('Tılsım veya Formasyon Diskin yok! Bedeninle karşıladın.', 'warn'); dmg = 18; }
      } else if (act === 'burn') {
        G.burnedLifespan += 4;
        dmg = 0;
      }
      G.health = clamp(G.health - dmg, 0, 100);
      SoundFX.danger();

      if (G.health <= 0) {
        document.getElementById('modal-tribulation').classList.add('hidden');
        TRIB = null;
        checkVitalityLimits();
        return;
      }

      if (TRIB.wave < 2) {
        TRIB.wave += 1;
        renderTribulationModal();
      } else {
        // Survived all 3 waves! Complete Major Breakthrough!
        document.getElementById('modal-tribulation').classList.add('hidden');
        TRIB = null;
        const prevIdx = G.realmIdx;
        const carryQi = Math.round(Math.max(0, G.qiProgress - 100) * 0.75);
        G.realmIdx += 1;
        G.qiProgress = carryQi;
        G.health = clamp(G.health + 35, 0, 100);
        const nextR = getRealmObj();
        const newlyUnlocked = LOCATIONS.filter(l => l.minRealmIdx > prevIdx && l.minRealmIdx <= G.realmIdx);
        SoundFX.gong();
        G.lastOutcome = {
          text: `Göksel Felaketin 3 dalgasını da atlattın! "${nextR.name} — ${nextR.sub}" aşamasına yükseldin!`,
          deltas: [`GÖKSEL FELAKET AŞILDI`, `YENİ AŞAMA: ${nextR.name}`, ...newlyUnlocked.map(l => `YENİ BÖLGE: ${l.name}`)]
        };
        showToast(`Göksel Felaket Aşıldı! ${nextR.name} (${nextR.sub})${carryQi > 0 ? ` · +%${carryQi} Taşan Qi!` : ''}`, 'success');
        refreshActiveSceneIfSafe();
        renderAll();
      }
    }

    // ---------- GRAND AUCTION HOUSE ----------
    let AUCTION = null;
    const AUCTION_LOT = [
      { id: 'bt_pill', name: 'Üst Kalite Atılım Hapı', desc: 'Aşama atılımlarında +%24 başarı şansı verir.', startPrice: 20 },
      { id: 'formation_disk', name: 'Kadim Sekiz Trigram Diski', desc: 'Düelloda ve Göksel Felakette hayat kurtarır.', startPrice: 22 },
      { id: 'forbidden_pill', name: 'Kan Yakıcı Yasaklı Hap', desc: 'Hızlı Qi patlaması sunan nadir yasaklı hap.', startPrice: 18 }
    ];

    function openAuctionModal() {
      const item = pick(AUCTION_LOT);
      const startP = getCharismaPrice(item.startPrice);
      const discNote = startP < item.startPrice ? ` (Karizma indirimi: ${item.startPrice} → ${startP} Taş!)` : '';
      AUCTION = {
        item,
        price: startP,
        leader: 'Altın Klan Temsilcisi',
        playerLeading: false,
        ended: false,
        log: [`Açık artırma başladı! "${item.name}" için açılış fiyatı ${startP} Alt Ruh Taşı.${discNote}`]
      };
      document.getElementById('modal-auction').classList.remove('hidden');
      renderAuctionModal();
      lucide.createIcons();
    }

    function renderAuctionModal() {
      if (!AUCTION) return;
      document.getElementById('auc-item-name').textContent = AUCTION.item.name;
      document.getElementById('auc-item-desc').textContent = AUCTION.item.desc;
      document.getElementById('auc-price').textContent = `${AUCTION.price} Alt Taş`;
      document.getElementById('auc-leader').textContent = AUCTION.leader;
      document.getElementById('auc-log').innerHTML = AUCTION.log.map(l => `<div>• ${l}</div>`).join('');
    }

    // ---------- DYNAMIC CONTEXTUAL NPC CHAT ENGINE (NON-CANNED TURKISH RESPONSES) ----------
    let CHAT_STATE = null;

    function openNpcChat(profile) {
      const loc = getLocationObj();
      const r = getRealmObj();
      const greeting = profile.archetype === 'disciple'
        ? `Ustam ${G.name}! ${loc.name.split('—')[0].trim()} havası bugün çok yoğun. Benden bir emriniz ya da konuşmak istediğiniz bir şey mi var?`
        : profile.archetype === 'beast'
          ? `*Kuyruğunu hafifçe sallayarak yanına süzülür.* ${G.name}... İnsansı formda seninle konuşmak hala büyüleyici. Aklından ne geçiyor?`
          : profile.archetype === 'lin_xue'
            ? `*Buz kılıcını hafifçe indirir.* ${G.name}... ${r.name} aşamasına yaklaştığını hissediyorum. Benimle ne konuşmak istersin?`
            : profile.archetype === 'su_yan'
              ? `*Kızıl alev közleri etrafında dans eder.* Sonunda vaktin oldu demek, ${G.name}. Söyle bakalım, aklındaki ne?`
              : profile.archetype === 'bai_mei'
                ? `*Gülümseyerek zümrüt şişeyi çevirir.* ${G.name}, bugün şifa mı arıyorsun yoksa sır mı? Dinliyorum.`
                : profile.archetype === 'ye_qing'
                  ? `*Gölgelerden sessizce adım atar.* Konuş ${G.name}. Kulaklarım sende.`
                  : profile.archetype === 'master_gu'
                    ? `*Porselen maskesinin ardından kısık sesle güler.* İlginç bir ziyaretçi... Söyle genç ${G.name}, ne soracaksın?`
                    : (profile.affinity < -10
                        ? `*Elini silahının kabzasına götürür.* Sen ha, ${G.name}? Söyleyeceğini çabuk söyle.`
                        : `${G.name}, ${loc.name.split('—')[0].trim()} içinde yollarımız yine kesişti. Ne konuşmak istersin?`);

      CHAT_STATE = {
        profile,
        messages: [{ sender: 'npc', text: greeting }],
        gainedThisChat: 0,
        usedAngles: []
      };

      document.getElementById('chat-npc-name').textContent = profile.name;
      document.getElementById('chat-npc-meta').textContent = profile.role;
      const imgEl = document.getElementById('chat-npc-img');
      if (profile.img) {
        imgEl.src = profile.img;
        imgEl.classList.remove('hidden');
      } else {
        imgEl.classList.add('hidden');
      }
      document.getElementById('modal-npc-chat').classList.remove('hidden');
      renderChatMessages();
      document.getElementById('chat-npc-input').focus();
      lucide.createIcons();
    }

    function renderChatMessages() {
      const box = document.getElementById('chat-messages');
      if (!box || !CHAT_STATE) return;
      box.innerHTML = CHAT_STATE.messages.map(m => {
        const isMe = m.sender === 'player';
        return `
          <div class="flex ${isMe ? 'justify-end' : 'justify-start'}">
            <div class="max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed border ${
              isMe
                ? 'bg-amber-950/50 border-amber-600/50 text-amber-100 rounded-br-sm'
                : 'bg-[#161922] border-slate-700/80 text-slate-200 rounded-bl-sm'
            }">
              <div class="text-[10px] font-bold mb-0.5 ${isMe ? 'text-amber-300 text-right' : 'text-teal-300'}">${isMe ? G.name : CHAT_STATE.profile.name}</div>
              <div>${m.text}</div>
              ${m.delta ? `<div class="mt-1 text-[10px] text-amber-300/90 font-semibold">${m.delta}</div>` : ''}
            </div>
          </div>
        `;
      }).join('');
      box.scrollTop = box.scrollHeight;
    }

    function extractTopicPhrase(msg) {
      const stop = new Set(['bir', 've', 'ile', 'ama', 'için', 'gibi', 'daha', 'çok', 'sen', 'ben', 'bu', 'şu', 'o', 'mi', 'mı', 'mu', 'mü', 'ne', 'nasıl', 'neden', 'hakkında', 'şey', 'var', 'yok', 'bana', 'sana', 'seni', 'beni']);
      const words = msg.replace(/[?!.,;:"']/g, '').split(/\s+/).filter(w => w.length >= 3 && !stop.has(w.toLowerCase()));
      return words.slice(0, 3).join(' ');
    }

    function generateContextualNpcReply(userMsg) {
      const p = CHAT_STATE.profile;
      const lower = userMsg.toLowerCase();
      const loc = getLocationObj();
      const r = getRealmObj();
      const tech = G.techniques[0] ? G.techniques[0].name : 'Temel Qi';
      const topic = extractTopicPhrase(userMsg);
      const isDisciple = p.archetype === 'disciple';
      const isBeast = p.archetype === 'beast';
      const isWarm = (p.affinity || 0) >= 35;

      let reply = '';
      let deltaText = '';
      let affChange = 0;

      // 0. Forward / Intimate / Suggestive Remarks — Strictly Gated by Relationship Level!
      if (/(öp|sarıl|dokun|yatağ|gece birlikte|koynum|dudak|çıplak|seviş|yakınlaş|kokun|kucağ|soyun)/.test(lower)) {
        const curAff = p.affinity || 0;
        const isBonded = (G.daoCompanions || []).includes(p.name) || (G.disciple && p.archetype === 'disciple' && (G.daoCompanions || []).includes(`${G.disciple.name} (Usta-Çırak)`));
        if (curAff < 55 && !isBonded) {
          affChange = -10;
          addHeartDemon(4);
          if (isDisciple) {
            reply = `*Hızla iki adım geri çekilir, yüzü öfke ve hayal kırıklığıyla gerilir.* "Ustam! Aramızdaki bağ henüz böyle hadsiz sözleri kaldıracak düzeyde değil! Lütfen sınırınızı bilin!"`;
          } else if (p.archetype === 'lin_xue') {
            reply = `*Etrafı bir anda dondurucu bir buz aurası kaplar, kılıcını hafifçe çeker.* "Haddini aşma ${G.name}! Aramızda bu cüreti gösterecek bir yakınlık yok. Bir daha tekrarlarsan buz kılıcımla konuşursun."`;
          } else if (p.archetype === 'su_yan') {
            reply = `*Gözlerinde yakıcı bir kıvılcım çakar.* "Bana karşı bu kadar pervasız konuşmaya cüret mi ediyorsun ${G.name}? Önce gerçek bir güven ve saygı kazan!"`;
          } else {
            reply = `*Buz gibi bir bakışla mesafe koyar.* "Bu tavrın hiç yakışık almadı ${G.name}. Aramızdaki ilişki bu kadar yakın değil; saygını kaybettin."`;
          }
        } else if (curAff < 80 && !isBonded) {
          affChange = 1;
          reply = `*Yüzü hafifçe kızarır, gözlerini kaçırıp alçak sesle mırıldanır.* "${G.name}... Kalbimde yerin büyük ama biraz fazla acele ediyorsun. Önce bağımızı biraz daha derinleştirelim..."`;
        } else {
          affChange = 3;
          if (isBeast) {
            reply = `*Gülümseyerek usulca yanına sokulur.* "Seninle ruh bağımız varken benden kaçacak halin yok, ${G.name}... Bu gece yıldızların altında yalnızca ikimiz varız."`;
          } else if (p.archetype === 'lin_xue') {
            reply = `*Buz gibi duruşu tamamen erir, elini güvenle avucuna bırakır.* "Yalnızca sana bu kadar yaklaşma izni veriyorum, ${G.name}. Yanımda olduğun sürece gökler bile soğuk gelmiyor."`;
          } else {
            reply = `*Sıcak ve derin bir bakışla sana yaklaşır.* "Aramızdaki bağ artık her türlü mesafeyi aştı, ${G.name}. Bu gece kılıçları ve entrikaları dışarıda bırakalım."`;
          }
        }
      }
      // 1. Affection / Praise / Marriage / Trust
      else if (/(seviyorum|aşık|evlen|yoldaş|güzel|harika|gurur|güveniyorum|değerli|canım|tatlı)/.test(lower)) {
        affChange = 4;
        if (isDisciple) {
          reply = `*Yüzü hafifçe kızararak başını eğer, ardından kararlı gözlerle sana bakar.* "Ustam... Bunu duymak benim için göklerden inen bir ödülden farksız. ${G.disciple && G.disciple.level >= 4 ? 'Artık kendi ayakları üzerinde duran bir gelişimciyim; isterseniz ömrüm boyunca yanınızdan ayrılmam.' : 'Daha da çok çalışıp size layık bir seviyeye ulaşacağım!'}"`;
        } else if (isBeast) {
          reply = `*Gözlerindeki altın parıltı yumuşar ve eline hafifçe dokunur.* "Kadim ruhum bin yıl uyusa bile senin sesini unutmaz, ${G.name}. Kan bağımız varken başka kime güvenebilirim ki?"`;
        } else if (p.archetype === 'lin_xue') {
          reply = `*Soğuk ifadesi bir anlığına çözülür.* "Böyle sözleri kolay kolay kabul etmem ${G.name}... Ama senin yanında buz kılıcım bile ısındığını hissediyor."`;
        } else if (p.archetype === 'su_yan') {
          reply = `*Gururla gülümser.* "Sözlerin cesur, ${G.name}. Anka kanı yalnızca dengini seçer — ve sen o dengeye hızla yaklaşıyorsun."`;
        } else {
          reply = `*Sözlerin karşısında duraksayıp içten bir bakış atar.* "${topic ? `"${topic}" konusundaki bu samimiyetin` : 'Bu açık sözlülüğün'} karanlık Dao dünyasında nadir bulunur, ${G.name}. Bunu unutmayacağım."`;
        }
      }
      // 2. Threat / Anger / Insult / Command
      else if (/(öldür|aptal|salak|sus|emrediyorum|kork|ez|defol|ihanet|nefret|vur)/.test(lower)) {
        affChange = -6;
        if (isDisciple) {
          reply = `*Geri çekilip şaşkınlıkla yutkunur.* "Ustam... Eğer bir hatam olduysa cezamı çekmeye hazırım ama neden bu kadar öfkelisiniz?"`;
        } else if (p.affinity < 0) {
          reply = `*Gözleri buz gibi kısılır, etrafındaki Qi ağırlaşır.* "Tehditlerinle beni korkutabileceğini mi sanıyorsun, ${G.name}? ${r.name} gücüne fazla güvenme!"`;
        } else {
          reply = `*Kaşlarını çatıp mesafe koyar.* "Sözlerini tart, ${G.name}. Aramızdaki saygıyı tek bir öfke anında yakıp kül etmek istemezsin."`;
        }
      }
      // 3. Training / Cultivation / Techniques / Breakthrough
      else if (/(eğitim|çalış|teknik|qi|atılım|kılıç|simya|güç|seviye|aşama|meridyen|inziva)/.test(lower)) {
        affChange = 2;
        if (isDisciple) {
          reply = `*Heyecanla kılıcını yoklar.* "Ustam, dün gece gösterdiğiniz ${tech} akışını denedim! ${G.health < 75 ? 'Ama siz yaralı görünüyorsunuz, önce kendi meridyenlerinizi dinlendirmez misiniz?' : `Şu an ${r.name} seviyenize bakıp ben de bir an önce dar boğazımı aşmak istiyorum!`}"`;
        } else if (p.archetype === 'master_gu' || p.archetype === 'bai_mei') {
          reply = `*Parmaklarının arasında hafif bir ruh alevi belirir.* "${topic ? `"${topic}" meselesine gelince:` : ''} Hızlı atılım uğruna Hap Zehrini %30'un üzerine çıkarma ${G.name}. ${G.pillPoison > 20 ? `Şu an bile meridyenlerinde %${G.pillPoison} tortu hissediyorum.` : 'Meridyenlerin şu an temiz görünüyor, bunu koru.'}"`;
        } else {
          reply = `*Seni dikkatle süzer.* "${r.name} (${r.sub}) seviyesinde ${tech} üzerine yoğunlaşman mantıklı. ${topic ? `Özellikle "${topic}" üzerine düşünmen` : 'Bu yaklaşımın'} bir sonraki dar boğazda işine yarayacaktır."`;
        }
      }
      // 4. Health / Danger / Region / Enemy / Plan
      else if (/(tehlike|düşman|bölge|plan|savaş|yardım|hazine|taş|hap|harita|gidelim|ne yapalım)/.test(lower)) {
        affChange = 2;
        const enemy = G.npcs.find(n => (n.affinity || 0) <= -25 && !n.dead);
        reply = isDisciple
          ? `*Ciddileşerek etrafa göz atar.* "${loc.name.split('—')[0].trim()} civarı hiç tekin değil Ustam. ${enemy ? `Özellikle ${enemy.name} tarafı bize kin besliyor.` : 'Gözcüler her yerde.'} ${topic ? `"${topic}" planınızı` : 'Planınızı'} uygulayacaksanız arkanızı kollamaya hazırım!"`
          : `*Düşünceli bir tavırla başını sallar.* "${loc.name.split('—')[0].trim()} şu an ${loc.danger.toLowerCase()} tehlike taşıyor. ${enemy ? `${enemy.name} gölgesi hâlâ yakınlarda.` : ''} ${G.stonesLow < 20 ? 'Üstelik kesen biraz hafif görünüyor; önce kaynak toplamamız akıllıca olur.' : 'Hazırlığın fena değil, hamleni zamanında yaparsan üstünlük kurabiliriz.'}"`;
      }
      // 5. Food / Daily / Casual / Random Personal Talk (Directly engages the user's exact words!)
      else if (/(yemek|çay|şarap|uyu|dinlen|hava|yağmur|ay|gece|sabah|nasılsın|naber|merhaba|selam)/.test(lower)) {
        affChange = 2;
        const seasonNow = SEASONS[G.seasonIdx];
        reply = isDisciple
          ? `*Gülümseyerek rahatlar.* "${seasonNow} rüzgarı bugün sert esiyor Ustam. Her gün sadece kılıç ve Qi konuşmaktansa sizinle böyle sıradan bir anı paylaşmak içimi ısıttı."`
          : isBeast
            ? `*Neşeyle başını yana eğer.* "Ölümlülerin böyle küçük anlardan keyif alması hoşuma gidiyor ${G.name}. ${seasonNow} gecesinde yanında oturmak bile bana huzur veriyor."`
            : `*Hafifçe gülümser.* "${seasonNow} mevsiminde ${loc.name.split('—')[0].trim()} sessizken soluklanmak iyi gelir. ${isWarm ? 'Seninle böyle sohbet etmek nadir bulduğum bir huzur.' : 'Fazla gevşeme yine de, bu diyarda duvarların bile kulağı vardır.'}"`;
      }
      // 6. Truly Open / Any Random Sentence — Echo & React Thoughtfully in Character!
      else {
        affChange = 1;
        const quoted = topic ? `"${topic}"` : `"${userMsg.slice(0, 32)}"`;
        if (isDisciple) {
          const opts = [
            `*Söylediğini dikkatle düşünüp başını sallar.* "Ustam, ${quoted} dediğinizde aslında çok derin bir şey sezdim. Bunu bir ders olarak aklımda tutacağım — peki bu konuda benim ne yapmamı istersiniz?"`,
            `*Merakla gözleri parlar.* "${quoted} ha? Bunu sizden duymayı hiç beklemiyordum Ustam! Ama sizin gibi ${r.name} yolunda yürüyen biri söylüyorsa altında mutlaka bir hikmet vardır."`
          ];
          reply = opts[CHAT_STATE.messages.length % opts.length];
        } else if (isBeast) {
          reply = `*Kulakları hafifçe kıpırdar, sana merakla yaklaşır.* "${quoted}... İnsanların zihni gerçekten tuhaf çalışıyor ${G.name}. Ama senin ağzından çıkınca kulağa ilginç geliyor; biraz daha anlat."`;
        } else if (p.archetype === 'lin_xue' || p.archetype === 'ye_qing') {
          reply = `*Kısa bir sessizliğin ardından gözlerinin içine bakar.* "${quoted}... Beklenmedik bir söz, ${G.name}. Bu karanlık dünyada herkes yalnızca çıkar konuşurken senin aklından bunun geçmesi ilgimi çekti."`;
        } else if (p.archetype === 'su_yan') {
          reply = `*Hafifçe kaşını kaldırıp gülümser.* "${quoted} demek? Sıradan gelişimciler gibi konuşmuyorsun ${G.name}. Bu tuhaf açık sözlülüğün hoşuma gidiyor."`;
        } else {
          reply = `*Sakince seni dinleyip başını eğer.* "${quoted} üzerine böyle düşünmen ilginç, ${G.name}. ${loc.name.split('—')[0].trim()} gibi bir yerde herkesin bakış açısı farklıdır; senin yolun seni nereye götürecek merak ediyorum."`;
        }
      }

      if (affChange > 0) {
        const rem = Math.max(0, 6 - (CHAT_STATE.gainedThisChat || 0));
        affChange = Math.min(affChange, rem);
        CHAT_STATE.gainedThisChat = (CHAT_STATE.gainedThisChat || 0) + affChange;
      }
      if (affChange !== 0) {
        p.affinity = clamp((p.affinity || 0) + affChange, -100, 100);
        const rec = G.npcs.find(n => n.name === p.name);
        if (rec) {
          rec.affinity = clamp((rec.affinity || 0) + affChange, -100, 100);
          rec.status = getRelationMeta(rec.affinity).label;
        }
        deltaText = affChange > 0 ? `+${affChange} İlişki` : `${affChange} İlişki`;
      }

      return { text: reply, delta: deltaText };
    }

    function sendNpcChatMessage(rawText) {
      const text = rawText.trim();
      if (!text || !CHAT_STATE) return;
      SoundFX.click();
      CHAT_STATE.messages.push({ sender: 'player', text });
      const res = generateContextualNpcReply(text);
      const chatArch = CHARACTER_KIN_ENGINE.detectArchetype(CHAT_STATE.name || '', CHAT_STATE.role || '');
      const raceFlavor = chatArch === 'dragon' ? '[Ejderha Soyu] '
        : chatArch === 'phoenix' ? '[Anka Klanı] '
        : chatArch === 'demon' ? '[Karanlık İblis] '
        : chatArch === 'fox' ? '[Tilki Klanı] '
        : chatArch === 'moon_elf' ? '[Ay Elf] ' : '';
      CHAT_STATE.messages.push({ sender: 'npc', text: raceFlavor + res.text, delta: res.delta });
      document.getElementById('chat-npc-input').value = '';
      renderChatMessages();
      renderStatusPanel();
      if (activeTab === 'relations') renderRelationsTab();
    }

