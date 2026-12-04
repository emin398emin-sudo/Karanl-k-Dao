/* =========================================================================
   KARANLIK DAO — MODÜL: 04-cultivation-craft.js
   İnziva, Alem Kırma, Envanter, Simya/Üretim ve Dao Yasaları Motoru
   ========================================================================= */

    // ---------- BREAKTHROUGH & SECLUSION MECHANICS ----------
    function calcBreakthroughChance(usePill = false, burnLife = false) {
      const r = getRealmObj();
      const loc = getLocationObj();
      const effectiveCap = Math.max(20, r.lifespanCap - G.burnedLifespan);
      const ageRatio = G.age / effectiveCap;

      // Early realms (Qi Yoğunlaştırma) are much smoother; major & high realms remain challenging
      let base;
      if (G.realmIdx <= 4) base = 88;
      else if (G.realmIdx <= 8) base = 82;
      else if (G.realmIdx === 9) base = 68; // Qi 9 -> Temel İnşası
      else base = r.major ? 58 : 76;

      const penaltyScale = G.realmIdx <= 5 ? 0.55 : 0.85;
      base += Math.round((G.root.btBonus || 0) * (G.root.btBonus < 0 && G.realmIdx <= 5 ? 0.4 : 1));
      base += Math.round((loc.qiMult - 1) * 18);
      base -= Math.round(G.pillPoison * 0.3 * penaltyScale);
      base -= Math.round(G.heartDemon * 0.28 * penaltyScale);
      base -= Math.round(G.wounds.length * 8 * penaltyScale);
      if (G.meridianState !== 'Sağlam') base -= Math.round(10 * penaltyScale);
      if (G.foundationCrack) base -= 12;
      if (ageRatio > 0.8) base -= 14;
      base += clamp((getAttr('qiAffinity') - 5) * 2 + (getAttr('comprehension') - 5) * 2 + (getAttr('luck') - 5), -15, 25);
      base += ((G.cave && G.cave.traps) ? G.cave.traps * 4 : 0);
      base += ((G.buildings && G.buildings.skyBarrier) ? G.buildings.skyBarrier * 5 : 0);
      const formLv = (G.professions && G.professions.formation) ? G.professions.formation.level : 1;
      base += (formLv - 1) * 3;
      base += clamp(Math.round((G.karma || 0) * 0.15), -10, 12);
      if (usePill && (G.inventory.bt_pill || 0) > 0) base += 24;
      if (burnLife) base += 20;

      return clamp(Math.round(base), 15, 98);
    }

    function attemptBreakthrough(burnLife = false) {
      if (G.gameOver) return;
      if (G.qiProgress < 100) {
        showToast('Atılım için Qi ilerlemen %100 olmalıdır!', 'warn');
        return;
      }
      if (G.realmIdx >= REALMS.length - 1) {
        ascendToImmortalRealm();
        return;
      }

      const usePill = document.getElementById('chk-use-bt-pill').checked && (G.inventory.bt_pill || 0) > 0;
      const chance = calcBreakthroughChance(usePill, burnLife);
      const r = getRealmObj();

      // Trigger 3-Wave Heavenly Tribulation Mini-Trial on Major Realm Breakthroughs!
      if (r.major) {
        if (usePill) { addInventory('bt_pill', -1); G.pillPoison = clamp(G.pillPoison + 12, 0, 100); }
        if (burnLife) { G.burnedLifespan += 6; }
        startTribulationTrial();
        return;
      }

      if (usePill) {
        addInventory('bt_pill', -1);
        G.pillPoison = clamp(G.pillPoison + 12, 0, 100);
      }
      if (burnLife) {
        G.burnedLifespan += 6;
      }

      advanceTime(r.major ? 6 : 3);
      const roll = rand(1, 100);

      // Heart Demon Tribulation check on Major Breakthroughs
      if (r.major && G.heartDemon >= 45 && rand(1, 100) <= G.heartDemon) {
        SoundFX.danger();
        G.health = clamp(G.health - 28, 0, 100);
        G.qiProgress = 65;
        G.foundationCrack = true;
        addWound('İç İblis Sarsıntısı');
        G.lastOutcome = {
          text: `Büyük atılım sırasında bastırdığın İç İblisler göksel felaketle birleşti! Halüsinasyonlar içinde meridyenlerin ters döndü; temelinde çatlak oluştu.`,
          deltas: ['ATILIM BAŞARISIZ', 'İç İblis Felaketi!', 'Temel Çatlağı', '-28% Sağlık']
        };
        showToast('İç İblisler atılımını bozdu! Qi Ters Tepmesi!', 'danger');
      } else if (roll <= chance) {
        SoundFX.gong();
        const prevIdx = G.realmIdx;
        const carryQi = Math.round(Math.max(0, G.qiProgress - 100) * 0.75);
        G.realmIdx += 1;
        G.qiProgress = carryQi;
        G.health = clamp(G.health + 30, 0, 100);
        const nextR = getRealmObj();
        const newlyUnlocked = LOCATIONS.filter(l => l.minRealmIdx > prevIdx && l.minRealmIdx <= G.realmIdx);
        const unlockDeltas = newlyUnlocked.map(l => `YENİ BÖLGE AÇILDI: ${l.name}`);
        const unlockText = newlyUnlocked.length
          ? ` Ayrıca yeni bölgelere erişim açıldı: ${newlyUnlocked.map(l => l.name).join(', ')}!`
          : '';
        const carryTxt = carryQi > 0 ? ` Taşan birikimin yeni aşamaya +%${carryQi} Qi olarak aktarıldı!` : '';
        G.lastOutcome = {
          text: `Gök ve yerin Qi\'si meridyenlerine doldu! Dar boğazı parçalayarak "${nextR.name} — ${nextR.sub}" aşamasına yükseldin! Ömür sınırın ${nextR.lifespanCap} yıla çıktı.${carryTxt}${unlockText}`,
          deltas: [`YENİ AŞAMA: ${nextR.name} (${nextR.sub})`, ...(carryQi > 0 ? [`+%${carryQi} Taşan Qi Aktarıldı`] : []), `Ömür Sınırı: ${nextR.lifespanCap} Yıl`, '+%30 Sağlık', ...unlockDeltas]
        };
        showToast(`Atılım Başarılı! ${nextR.name} (${nextR.sub})`, 'success');
        newlyUnlocked.forEach(l => showToast(`Yeni Bölge Açıldı: ${l.name}`, 'warn'));
      } else {
        SoundFX.danger();
        const dmg = G.realmIdx <= 5 ? 14 : 22;
        G.health = clamp(G.health - dmg, 0, 100);
        G.qiProgress = Math.max(65, G.qiProgress - 20);
        if (G.realmIdx > 5) G.meridianState = 'Zedelenmiş';
        if (r.major) G.foundationCrack = true;
        G.lastOutcome = {
          text: `Atılım başarısız oldu (Şans %${chance}, Zar ${roll})! Qi dalgalanması seni sarstı ancak birikiminin çoğunu korudun.`,
          deltas: ['ATILIM BAŞARISIZ', `-${dmg}% Sağlık`, `Qi: %${G.qiProgress}`]
        };
        showToast('Atılım Başarısız! Kısa bir dinlenmeyle tekrar deneyebilirsin.', 'danger');
      }

      G.chronicle.unshift({
        turn: G.turn,
        time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
        title: 'Aşama Atılımı Denemesi',
        text: G.lastOutcome.text,
        deltas: G.lastOutcome.deltas
      });
      checkVitalityLimits();
      refreshActiveSceneIfSafe();
      renderAll();
    }

    function runSeclusion(months) {
      if (G.gameOver) return;
      SoundFX.click();
      const timeFactor = DAO_ABILITY_ENGINE.getSeclusionTimeFactor();
      const realMonths = Math.max(1, Math.round(months * timeFactor));
      advanceTime(realMonths);
      const baseGain = months === 3 ? 22 : months === 12 ? 52 : 95;
      const qiGain = addQiProgress(baseGain);
      const healAmt = months === 3 ? 12 : months === 12 ? 25 : 40;
      G.health = clamp(G.health + healAmt, 0, 100);
      const deltas = [`+${realMonths} Ay${realMonths < months ? ` (⏳ ${months} Ay Eşdeğeri)` : ''}`, `+%${qiGain} Qi`, `+%${healAmt} Sağlık`];
      let msg = realMonths < months
        ? `Zaman Hızlandırma Formasyonu ile ${months} aylık inzivayı yalnızca ${realMonths} ayda tamamladın!`
        : `${months} aylık inzivada nefesini gök ve yerin ritmine uydurdun.`;

      if (months >= 12 && rand(1, 100) <= clamp(28 + (G.root.enlightenBonus || 0) + (getAttr('comprehension') - 5) * 4, 12, 82)) {
        msg += ' ' + triggerEnlightenment('Uzun sessizlikte tekniklerinin özünü kavradın!');
        deltas.push('AYDINLANMA!');
      }
      if (G.locationId === 'bone_valley') {
        const hd = addHeartDemon(Math.ceil(months / 4));
        msg += ' Kemik Vadisi\'nin kirli Yin Qi\'si zihnine soğuk fısıltılar taşıdı.';
        deltas.push(`+${hd}% İç İblis`);
      }

      G.lastOutcome = { text: msg, deltas };
      G.chronicle.unshift({
        turn: G.turn,
        time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
        title: `İnziva (${months} Ay)`,
        text: msg,
        deltas
      });
      showToast(`İnziva tamamlandı: +%${qiGain} Qi`, 'success');
      refreshActiveSceneIfSafe();
      renderAll();
    }

    // ---------- INVENTORY & CRAFTING ----------
    function useItem(itemId) {
      if (G.gameOver || !(G.inventory[itemId] > 0)) return;
      SoundFX.click();
      addInventory(itemId, -1);
      let msg = '';
      let deltas = [];

      const alchLv = (G.professions && G.professions.alchemy) ? G.professions.alchemy.level : 1;
      const alchPoisonMult = clamp(1 - (alchLv - 1) * 0.075, 0.7, 1.0);
      const rootPoisonMult = ((G.root && G.root.variantId === 'poison_miasma') ? 0.5 : (G.root && G.root.variantId === 'water_wood') ? 0.65 : 1.0) * alchPoisonMult;
      if (itemId === 'qi_pill') {
        const g = addQiProgress(24);
        G.pillPoison = clamp(G.pillPoison + Math.round(9 * rootPoisonMult), 0, 100);
        msg = `Qi Toplama Hapını yuttun. Sıcak enerji meridyenlerine yayıldı ancak tortu bıraktı.`;
        deltas = [`+%${g} Qi`, '+9% Hap Zehri'];
      } else if (itemId === 'blood_pill') {
        G.health = clamp(G.health + 32, 0, 100);
        G.pillPoison = clamp(G.pillPoison + 7, 0, 100);
        if (G.wounds.length > 0) G.wounds.shift();
        msg = `Kan Yenileme Hapı yaralarını hızla kapattı.`;
        deltas = ['+%32 Sağlık', '1 Yara İyileşti', '+7% Hap Zehri'];
      } else if (itemId === 'detox_pill') {
        G.pillPoison = clamp(G.pillPoison - 22, 0, 100);
        msg = `Arındırıcı Yeşim Hapı meridyenlerindeki kara tortuyu temizledi.`;
        deltas = ['-22% Hap Zehri'];
      } else if (ITEMS[itemId] && ITEMS[itemId].attrKey) {
        const k = ITEMS[itemId].attrKey;
        if (!G.attrs) G.attrs = { comprehension: 5, luck: 5, willpower: 5, vitality: 5, qiAffinity: 5, cunning: 5, charisma: 5 };
        G.attrs[k] = Math.min(15, (G.attrs[k] || 5) + 1);
        const aDef = ATTRIBUTE_DEFS.find(a => a.id === k);
        const brokeCap = G.attrs[k] > 10 ? ' (★ ÖLÜMLÜ 10 SINIRI AŞILDI!)' : '';
        msg = `${ITEMS[itemId].name} özünü bedenine çektin! "${aDef ? aDef.name : k}" niteliğin kalıcı olarak ${G.attrs[k]}/10 seviyesine yükseldi!${brokeCap}`;
        deltas = [`KALICI +1 ${aDef ? aDef.name.toUpperCase() : k}`];
        SoundFX.gong();
        triggerFx('gold');
      } else if (itemId === 'forbidden_pill') {
        G.burnedLifespan += 5;
        const g = addQiProgress(48);
        const hd = addHeartDemon(14);
        G.pillPoison = clamp(G.pillPoison + 14, 0, 100);
        msg = `Kan Yakıcı Yasaklı Hap damarlarını alevlendirdi! 5 yıllık ömrün kül oldu ama Qi seviyen hızla fırladı.`;
        deltas = ['-5 Yıl Ömür', `+%${g} Qi`, `+${hd}% İç İblis`, '+14% Hap Zehri'];
      }

      G.lastOutcome = { text: msg, deltas };
      showToast(msg, itemId === 'forbidden_pill' ? 'warn' : 'success');
      checkVitalityLimits();
      renderAll();
    }

    function gainProfessionXp(profId, xpAmount) {
      if (!G.professions) G.professions = { alchemy: { level: 1, xp: 0 }, formation: { level: 1, xp: 0 }, forging: { level: 1, xp: 0 }, taming: { level: 1, xp: 0 } };
      const p = G.professions[profId];
      if (!p || p.level >= 5) return false;
      p.xp += xpAmount;
      let leveled = false;
      while (p.xp >= 100 && p.level < 5) {
        p.xp -= 100;
        p.level += 1;
        leveled = true;
      }
      if (profId === G.profession.id) G.professionLevel = p.level;
      return leveled;
    }

    function trainProfession(profId, deepMode = false) {
      if (G.gameOver) return;
      const pObj = PROFESSIONS.find(x => x.id === profId);
      const pState = G.professions[profId];
      if (!pObj || !pState) return;
      if (pState.level >= 5) { showToast(`${pObj.name} zaten en üst seviyede (Dao Zanaatkarı)!`, 'info'); return; }
      const baseCost = 10 + pState.level * 5;
      const cost = deepMode ? Math.round(baseCost * 2.4) : baseCost;
      const months = deepMode ? 6 : 2;
      if (G.stonesLow < cost) { showToast(`${deepMode ? 'Derin Ustalık' : 'Pratik'} için ${cost} Alt Ruh Taşı gerekli!`, 'warn'); return; }
      G.stonesLow -= cost;
      advanceTime(months);
      const baseXp = clamp(50 + (getAttr('comprehension') - 5) * 5 + (profId === G.profession.id ? 18 : 0), 32, 120);
      const xpGain = deepMode ? Math.round(baseXp * 2.6) : baseXp;
      const leveled = gainProfessionXp(profId, xpGain);
      SoundFX.enlighten();
      showToast(leveled ? `✦ ${pObj.name} seviye atladı! (Sv.${pState.level} · ${PROF_RANKS[pState.level - 1]})` : `${pObj.name} çalışması tamamlandı (+${xpGain} XP).`, 'success');
      refreshActiveSceneIfSafe();
      renderAll();
    }

    function getTechTrainMeta(tech) {
      const comp = getAttr('comprehension');
      const disc = clamp((comp - 5) * 0.05, 0, 0.35);
      const cost = Math.max(5, Math.round((10 + (tech.mastery || 0) * 12) * (1 - disc)));
      const months = comp >= 12 ? 1 : comp >= 8 ? 2 : 3;
      const chance = clamp(68 + (comp - 5) * 5 - (tech.mastery || 0) * 8, 35, 96);
      return { cost, months, chance, comp };
    }

    function trainTechnique(idx) {
      if (G.gameOver) return;
      const tech = G.techniques[idx];
      if (!tech) return;
      if (tech.mastery >= 4) { showToast(`"${tech.name}" zaten Dao Niyeti zirvesinde!`, 'info'); return; }
      const meta = getTechTrainMeta(tech);
      if (G.stonesLow < meta.cost) { showToast(`Teknik çalışmak için ${meta.cost} Alt Ruh Taşı gerekli!`, 'warn'); return; }
      G.stonesLow -= meta.cost;
      advanceTime(meta.months);
      if (rand(1, 100) <= meta.chance) {
        const doubleLeapChance = meta.comp >= 9 && tech.mastery <= 2 ? clamp(15 + (meta.comp - 9) * 7, 15, 55) : 0;
        const jump = (doubleLeapChance > 0 && rand(1, 100) <= doubleLeapChance) ? 2 : 1;
        tech.mastery = Math.min(4, tech.mastery + jump);
        if (tech.type === 'Yasaklı') addHeartDemon(6);
        SoundFX.enlighten();
        if (jump === 2) {
          triggerFx('gold');
          showToast(`✦ DAHİ KAVRAYIŞ! "${tech.name}" çift kademe atlayıp ${MASTERY_LEVELS[tech.mastery]} oldu!`, 'success');
        } else {
          showToast(`"${tech.name}" → ${MASTERY_LEVELS[tech.mastery]} seviyesine yükseldi! (${meta.months} Ay)`, 'success');
        }
      } else {
        const qi = addQiProgress(12);
        SoundFX.click();
        showToast(`Tam atılım olmadı ama Qi kavrayışın arttı (+%${qi} Qi · ${meta.months} Ay).`, 'info');
      }
      refreshActiveSceneIfSafe();
      renderAll();
    }

    function learnTechnique(techId) {
      if (G.gameOver) return;
      const t = TECHNIQUE_CATALOG.find(x => x.id === techId);
      if (!t) return;
      if (G.techniques.some(k => k.name === t.name)) { showToast('Bu tekniği zaten biliyorsun.', 'info'); return; }
      if (G.realmIdx < t.minRealm) {
        const req = getRealmObj(t.minRealm);
        showToast(`Gereken aşama: ${req.name} (${req.sub})`, 'warn');
        return;
      }
      if (G.stonesLow < t.costLow) { showToast(`Yetersiz Alt Ruh Taşı (${t.costLow} gerekli)!`, 'danger'); return; }
      G.stonesLow -= t.costLow;
      advanceTime(2);
      G.techniques.push({ name: t.name, mastery: 0, type: t.type, powerBonus: t.powerBonus || 0, qiBonus: t.qiBonus || 0 });
      if (t.type === 'Yasaklı') addHeartDemon(10);
      SoundFX.gong();
      showToast(`Yeni teknik öğrenildi: ${t.name}!`, 'success');
      renderAll();
    }

    function interactNpc(idx, action) {
      if (G.gameOver) return;
      const npc = G.npcs[idx];
      if (!npc || npc.dead) return;
      SoundFX.click();
      if (action === 'chat') {
        const mc = MAIN_CHARACTERS.find(c => c.name === npc.name);
        openNpcChat({
          name: npc.name,
          role: `${npc.status} (${npc.affinity >= 0 ? '+' : ''}${npc.affinity})`,
          archetype: mc ? mc.id : ((npc.affinity || 0) < -10 ? 'hostile' : 'neutral'),
          img: mc ? mc.img : '',
          affinity: npc.affinity || 0
        });
        return;
      }
      const pTier = getMajorRealmTier(G.realmIdx);
      const nRealmIdx = getNpcRealmIdx(npc);
      const nTier = getMajorRealmTier(nRealmIdx);
      const realmGap = nTier - pTier;

      if (action === 'romance') {
        const chk = isRomanceAllowedWith(npc);
        if (!chk.ok) { showToast(chk.reason, 'warn'); return; }
        triggerRomanceNight(npc.name);
        return;
      }
      if (action === 'gift') {
        if (G.stonesLow < 12) { showToast('Hediye için 12 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesLow -= 12;
        advanceTime(1);
        if (realmGap >= 2) {
          npc.affinity = clamp(npc.affinity + 1, -100, 100);
          npc.status = getRelationMeta(npc.affinity).label;
          npc.note = `${getMajorTierName(nTier)} seviyesindeki üstat sıradan 12 alt taşa soğuk bir bakış attı.`;
          showToast(`Aşama Uçurumu: ${npc.name} (${getMajorTierName(nTier)}) 12 alt ruh taşından etkilenmedi (+1 İlişki).`, 'warn');
        } else {
          const gain = Math.max(8, 14 + (getAttr('cunning') - 5));
          npc.affinity = clamp(npc.affinity + gain, -100, 100);
          npc.status = getRelationMeta(npc.affinity).label;
          npc.note = 'Sunduğun ruh taşları ve hediye ilişkiyi ısıttı.';
          showToast(`${npc.name} ile bağın güçlendi (+${gain} İlişki).`, 'success');
        }
      } else if (action === 'talk') {
        advanceTime(1);
        if (realmGap >= 2) {
          npc.affinity = clamp(npc.affinity + 2, -100, 100);
          npc.status = getRelationMeta(npc.affinity).label;
          const qi = addQiProgress(4);
          npc.note = 'Aşama farkı nedeniyle yalnızca kısa bir üst bakış ve tek cümlelik nasihat verdi.';
          showToast(`${npc.name} (${getMajorTierName(nTier)}) sana mesafeli yaklaştı (+2 İlişki, +%${qi} Qi).`, 'info');
        } else {
          const gain = 9 + (getAttr('comprehension') - 5) * 2;
          npc.affinity = clamp(npc.affinity + gain, -100, 100);
          npc.status = getRelationMeta(npc.affinity).label;
          const qi = addQiProgress(8);
          npc.note = 'Dao ve bölge haberleri üzerine derin bir sohbet ettiniz.';
          showToast(`${npc.name} ile Dao paylaştın (+${gain} İlişki, +%${qi} Qi).`, 'info');
        }
      } else if (action === 'favor') {
        if (npc.affinity < 35) { showToast('İyilik istemek için en az Güvenilir Müttefik (+35) olmalısın!', 'warn'); return; }
        advanceTime(1);
        npc.affinity = clamp(npc.affinity - 10, -100, 100);
        npc.status = getRelationMeta(npc.affinity).label;
        const roll = rand(1, 3);
        if (roll === 1) { addInventory('qi_pill', 1); showToast(`${npc.name} sana 1 Qi Toplama Hapı verdi (-10 İlişki).`, 'success'); }
        else if (roll === 2) { addInventory('spirit_herb', 2); showToast(`${npc.name} sana 2 Ruhani Kan Otu verdi (-10 İlişki).`, 'success'); }
        else { G.stonesLow += 25; showToast(`${npc.name} sana 25 Alt Ruh Taşı destek sundu (-10 İlişki).`, 'success'); }
      } else if (action === 'threat') {
        advanceTime(1);
        if (realmGap >= 1) {
          npc.affinity = clamp(npc.affinity - 30, -100, 100);
          npc.status = getRelationMeta(npc.affinity).label;
          G.health = clamp(G.health - 25, 1, 100);
          npc.note = 'Kendinden yüksek aşamadaki bir üstada tehdit savurmaya kalktın; ruhani baskısıyla ezildin!';
          showToast(`Aşama Farkı! ${npc.name} (${getMajorTierName(nTier)}) tek bakışla seni yere çiviledi (-25% Sağlık, -30 İlişki)!`, 'danger');
        } else {
          npc.affinity = clamp(npc.affinity - 24, -100, 100);
          npc.status = getRelationMeta(npc.affinity).label;
          const hd = addHeartDemon(7);
          G.stonesLow += 22;
          npc.note = 'Ona baskı kurup haraç aldın; öfkesi büyüyor.';
          showToast(`${npc.name} baskın altında 22 Ruh Taşı verdi (-24 İlişki, +${hd}% İç İblis).`, 'warn');
        }
      } else if (action === 'seed_plant') {
        if (G.realmIdx < 5 && (G.soulLevel || 1) < 3) {
          showToast('Yasaklı Ruh Tohumu için en az Qi 5. Katman veya Ruh Gücü Sv.3 gerekli!', 'warn');
          return;
        }
        if ((npc.mindSeed || 0) > 0) { showToast('Bu hedefte zaten Ruh Tohumu ekili.', 'info'); return; }
        if (realmGap >= 2) {
          G.health = clamp(G.health - 28, 1, 100);
          npc.affinity = clamp(npc.affinity - 50, -100, 100);
          npc.status = getRelationMeta(npc.affinity).label;
          npc.note = 'Ruh Tohumu ekmeye kalktın ama yüksek aşamalı ruhsal baskısıyla seni geri tepti!';
          SoundFX.danger();
          showToast(`Ruhsal Geri Tepme! ${npc.name} (${getMajorTierName(nTier)}) tohumu parçaladı (-28% Sağlık, Kan Davalı)!`, 'danger');
          renderAll();
          return;
        }
        if ((G.soulEssence || 0) < 1 || G.stonesLow < 25) {
          showToast('Ruh Tohumu ekmek için 1 Ruh Özü ve 25 Alt Ruh Taşı gerekli!', 'warn');
          return;
        }
        G.soulEssence -= 1;
        G.stonesLow -= 25;
        advanceTime(1);
        const hd = addHeartDemon(8);
        G.karma -= 12;
        npc.mindSeed = 18;
        npc.lastSeedCmdYear = 0;
        // Remove from Dao Companions if previously bonded (non-consensual boundary)
        if (Array.isArray(G.daoCompanions) && G.daoCompanions.includes(npc.name)) {
          G.daoCompanions = G.daoCompanions.filter(nm => nm !== npc.name);
        }
        npc.note = 'Zihnine gizlice Yasaklı Ruh Tohumu ekildi (%18). Her yıl sessizce kök salacak.';
        if (Array.isArray(G.aiMemory)) G.aiMemory.push(`[Yıl ${G.year}] ${npc.name}'in zihnine gizlice Yasaklı Ruh Tohumu ekti (Aşama 1: Gizli Köklenme).`);
        SoundFX.gong();
        showToast(`🟣 ${npc.name} hedefine Yasaklı Ruh Tohumu ekildi (%18 · +${hd}% İç İblis, -12 Karma).`, 'warn');
      } else if (action === 'seed_deepen') {
        if (!(npc.mindSeed > 0) || npc.mindSeed >= 100) return;
        if (G.stonesLow < 15) { showToast('Kökü derinleştirmek için 15 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesLow -= 15;
        advanceTime(1);
        const hd = addHeartDemon(5);
        G.karma -= 6;
        const prevS = npc.mindSeed;
        const gain = realmGap >= 1 ? 12 : 24;
        npc.mindSeed = Math.min(100, npc.mindSeed + gain);
        const stTxt = npc.mindSeed >= 80 ? 'Mutlak Zihin Mührü (Tam Kontrol)' : npc.mindSeed >= 40 ? 'Beden Kuklası (Bilinci Açık, Fiziksel İtaat)' : 'Gizli Köklenme';
        npc.note = `Ruh Tohumu %${npc.mindSeed} — ${stTxt}.`;
        if (prevS < 40 && npc.mindSeed >= 40 && Array.isArray(G.aiMemory)) {
          G.aiMemory.push(`[Yıl ${G.year}] ${npc.name} üzerindeki Ruh Tohumu Beden Kuklası aşamasına ulaştı: bilinci açık ama fiziksel komutlarına uymak zorunda.`);
        } else if (prevS < 80 && npc.mindSeed >= 80 && Array.isArray(G.aiMemory)) {
          G.aiMemory.push(`[Yıl ${G.year}] ${npc.name} üzerinde Mutlak Ruh Mührü tamamlandı: tam zihin ve beden kontrolü sağlandı.`);
        }
        SoundFX.enlighten();
        showToast(`🟣 ${npc.name} Ruh Tohumu %${npc.mindSeed} oldu (${stTxt} · +${hd}% İç İblis).`, 'warn');
      } else if (action === 'seed_cmd') {
        if ((npc.mindSeed || 0) < 40) { showToast('Fiziksel komut için Ruh Tohumu en az %40 (Beden Kuklası) olmalı!', 'warn'); return; }
        if (G.year <= (npc.lastSeedCmdYear || 0)) { showToast(`${npc.name} bu yıl zaten taktiksel komutunu yerine getirdi.`, 'info'); return; }
        npc.lastSeedCmdYear = G.year;
        advanceTime(1);
        const isFull = npc.mindSeed >= 80;
        const stonesGain = (isFull ? 55 : 32) + Math.max(0, getNpcRealmIdx(npc) * 5);
        G.stonesLow += stonesGain;
        if (isFull && rand(1, 100) <= 50) addInventory('spirit_herb', 1);
        const modeTxt = isFull ? 'tam itaatle gizli klan hazinesini ve istihbaratı' : 'bilinci açık ve öfkeli olmasına rağmen bedeni zorunlu itaat ederek kaynakları';
        showToast(`🟣 ${npc.name}, ${modeTxt} sana teslim etti (+${stonesGain} Alt Taş)!`, 'success');
      }
      renderAll();
    }

    function renderEquipAndMarket() {
      if (!G.equipped) G.equipped = { weapon: null, armor: null, treasure: null };
      if (!Array.isArray(G.equipBag)) G.equipBag = [];
      if (!Array.isArray(G.marketStock) || G.marketStock.length === 0) refreshDynamicMarket(true);

      let totalEqPow = 0;
      ['weapon', 'armor', 'treasure'].forEach(sl => {
        const eq = G.equipped[sl];
        if (eq) totalEqPow += Math.round((eq.power || 0) * (1 + ((eq.level || 1) - 1) * 0.35));
      });
      const epBadge = document.getElementById('equip-power-badge');
      if (epBadge) epBadge.textContent = `+${totalEqPow} Ekipman Gücü`;

      const slotNames = { weapon: 'Silah', armor: 'Zırh / Cüppe', treasure: 'Ruhani Hazine' };
      const setBar = document.getElementById('equip-set-bonus-bar');
      if (setBar) {
        const sb = getActiveSetBonus();
        setBar.innerHTML = sb.active
          ? `<strong class="text-amber-300">✦ Aktif Set Bonusu (${sb.name}):</strong> ${sb.desc}`
          : `<span class="text-slate-400">Set Bonusu Pasif: Aynı tema (Ejder, Kızıl/Anka, Kara/Hiçlik, Yeşim) veya 3 yuvanın tamamını doldurduğunda set pasifi açılır.</span>`;
      }
      const slotsGrid = document.getElementById('equipped-slots-grid');
      if (slotsGrid) {
        slotsGrid.innerHTML = ['weapon', 'armor', 'treasure'].map(sl => {
          const eq = G.equipped[sl];
          if (!eq) {
            return `<div class="p-3 rounded-xl bg-[#0c0e13] border border-slate-800 text-xs text-slate-500"><div class="font-bold text-slate-400">${slotNames[sl]}</div><div class="mt-1">Boş Yuva</div></div>`;
          }
          const tMeta = EQUIP_TIERS[(eq.tierIdx || 1) - 1] || EQUIP_TIERS[0];
          const upCost = 14 * (eq.level || 1) * (eq.tierIdx || 1);
          return `
            <div class="p-3 rounded-xl bg-[#0c0e13] border ${tMeta.cls.split(' ')[1]} space-y-1.5 text-xs">
              <div class="flex justify-between items-center gap-1">
                <span class="text-[10px] text-slate-400">${slotNames[sl]}</span>
                <span class="text-[10px] font-bold ${tMeta.cls.split(' ')[0]}">${eq.tierName} · Sv.${eq.level || 1}/5</span>
              </div>
              <div class="font-bold text-slate-100 truncate">${eq.infused ? '✦ ' : ''}${eq.name}</div>
              <div class="text-[11px] text-teal-300">+${Math.round(eq.power * (1 + ((eq.level || 1) - 1) * 0.35))} Güç${eq.qiBonus ? ` · +%${Math.round(eq.qiBonus * 100)} Qi` : ''}${eq.infused ? ' · Ruh İşlemeli' : ''}</div>
              <div class="flex gap-1">
                <button type="button" data-up-slot="${sl}" ${(eq.level || 1) >= 5 ? 'disabled' : ''} class="flex-1 py-1 rounded-lg bg-slate-800 hover:bg-amber-600 hover:text-slate-950 disabled:opacity-40 text-slate-200 text-[10px] font-semibold transition">
                  ${(eq.level || 1) >= 5 ? 'Zirve' : `Geliştir (${upCost})`}
                </button>
                <button type="button" data-infuse-slot="${sl}" ${eq.infused ? 'disabled' : ''} class="px-2 py-1 rounded-lg bg-purple-900/70 hover:bg-purple-600 disabled:opacity-40 text-purple-100 text-[10px] font-semibold transition">
                  ${eq.infused ? '✦ İşli' : 'Ruh Döv'}
                </button>
              </div>
            </div>
          `;
        }).join('');
        slotsGrid.querySelectorAll('button[data-up-slot]').forEach(b => b.addEventListener('click', () => {
          const sl = b.dataset.upSlot;
          const eq = G.equipped[sl];
          if (!eq || eq.level >= 5) return;
          const upCost = 14 * eq.level * (eq.tierIdx || 1);
          if (G.stonesLow < upCost) { showToast(`${upCost} Alt Ruh Taşı gerekli!`, 'warn'); return; }
          G.stonesLow -= upCost;
          eq.level += 1;
          SoundFX.enlighten();
          showToast(`${eq.name} Sv.${eq.level} seviyesine yükseltildi!`, 'success');
          renderAll();
        }));
        slotsGrid.querySelectorAll('button[data-infuse-slot]').forEach(b => b.addEventListener('click', () => {
          const sl = b.dataset.infuseSlot;
          const eq = G.equipped[sl];
          if (!eq || eq.infused) return;
          if (G.stonesLow < 25 || ((G.inventory.beast_core || 0) < 1 && (G.soulEssence || 0) < 1)) {
            showToast('Ruh Dövme için 25 Alt Taş ve 1 Canavar Çekirdeği (veya 1 Ruh Özü) gerekli!', 'warn');
            return;
          }
          G.stonesLow -= 25;
          if ((G.inventory.beast_core || 0) >= 1) addInventory('beast_core', -1);
          else G.soulEssence -= 1;
          eq.infused = true;
          eq.power = Math.round(eq.power * 1.22);
          SoundFX.gong();
          triggerFx('gold');
          showToast(`✦ ${eq.name} üzerine Ruh Dövme işlendi (+%22 kalıcı güç)!`, 'success');
          renderAll();
        }));
      }

      const bagGrid = document.getElementById('equip-bag-grid');
      if (bagGrid) {
        bagGrid.innerHTML = G.equipBag.length === 0
          ? `<div class="col-span-full text-xs text-slate-500">Ekipman sandığın boş. Dinamik olaylardan veya pazardan seviyeli ekipman bulabilirsin.</div>`
          : G.equipBag.map((eq, idx) => {
              const tMeta = EQUIP_TIERS[(eq.tierIdx || 1) - 1] || EQUIP_TIERS[0];
              return `
                <div class="p-3 rounded-xl bg-[#161922] border border-slate-800 flex items-center justify-between gap-2 text-xs">
                  <div class="min-w-0">
                    <div class="font-bold text-slate-100 truncate">${eq.name} <span class="${tMeta.cls.split(' ')[0]} text-[10px]">(${eq.tierName} Sv.${eq.level})</span></div>
                    <div class="text-[11px] text-slate-400">+${eq.power} Güç${eq.qiBonus ? ` · +%${Math.round(eq.qiBonus * 100)} Qi` : ''}</div>
                  </div>
                  <div class="flex gap-1 shrink-0">
                    <button type="button" data-equip-idx="${idx}" class="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-[11px]">Kuşan</button>
                    <button type="button" data-sell-idx="${idx}" class="px-2 py-1 rounded-lg bg-slate-800 hover:bg-amber-600 hover:text-slate-950 text-amber-200 text-[11px]">Sat (+${Math.round(eq.priceLow * 0.6)})</button>
                  </div>
                </div>
              `;
            }).join('');
        bagGrid.querySelectorAll('button[data-equip-idx]').forEach(b => b.addEventListener('click', () => {
          const idx = Number(b.dataset.equipIdx);
          const item = G.equipBag.splice(idx, 1)[0];
          if (!item) return;
          if (G.equipped[item.slot]) G.equipBag.push(G.equipped[item.slot]);
          G.equipped[item.slot] = item;
          SoundFX.click();
          showToast(`${item.name} kuşanıldı!`, 'success');
          renderAll();
        }));
        bagGrid.querySelectorAll('button[data-sell-idx]').forEach(b => b.addEventListener('click', () => {
          const idx = Number(b.dataset.sellIdx);
          const item = G.equipBag.splice(idx, 1)[0];
          if (!item) return;
          const val = Math.round(item.priceLow * 0.6);
          G.stonesLow += val;
          showToast(`${item.name} satıldı (+${val} Alt Ruh Taşı).`, 'info');
          renderAll();
        }));
      }

      const mGrid = document.getElementById('market-grid');
      if (mGrid) {
        mGrid.innerHTML = G.marketStock.map((m, idx) => {
          if (m.kind === 'equip') {
            const eq = m.data;
            const tMeta = EQUIP_TIERS[(eq.tierIdx || 1) - 1] || EQUIP_TIERS[0];
            return `
              <div class="p-3 rounded-xl bg-[#0c0e13] border border-slate-800 flex flex-col justify-between gap-2 text-xs">
                <div>
                  <div class="flex justify-between gap-1"><strong class="text-slate-100">${eq.name}</strong><span class="text-[10px] ${tMeta.cls.split(' ')[0]}">${eq.tierName}</span></div>
                  <div class="text-[11px] text-slate-400 mt-0.5">+${eq.power} Güç${eq.qiBonus ? ` · +%${Math.round(eq.qiBonus * 100)} Qi` : ''}</div>
                </div>
                <button type="button" data-buy-mkt="${idx}" class="w-full py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-[11px]">Satın Al (${getCharismaPrice(eq.priceLow)} Taş)</button>
              </div>
            `;
          } else if (m.kind === 'tech') {
            const t = m.data;
            return `
              <div class="p-3 rounded-xl bg-[#0c0e13] border border-purple-700/40 flex flex-col justify-between gap-2 text-xs">
                <div>
                  <div class="flex justify-between gap-1"><strong class="text-purple-200">${t.name}</strong><span class="text-[10px] text-amber-300">${t.tier}</span></div>
                  <div class="text-[11px] text-slate-400 mt-0.5">Tür: ${t.type} · ${t.powerBonus ? `+%${Math.round(t.powerBonus * 100)} Güç` : `+%${Math.round(t.qiBonus * 100)} Qi`}</div>
                </div>
                <button type="button" data-buy-mkt="${idx}" class="w-full py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-[11px]">Parşömeni Al (${getCharismaPrice(t.priceLow)} Taş)</button>
              </div>
            `;
          } else {
            return `
              <div class="p-3 rounded-xl bg-[#0c0e13] border border-slate-800 flex flex-col justify-between gap-2 text-xs">
                <div>
                  <strong class="text-teal-200">${m.name}</strong>
                  <div class="text-[11px] text-slate-400 mt-0.5">${m.desc}</div>
                </div>
                <button type="button" data-buy-mkt="${idx}" class="w-full py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-[11px]">Satın Al (${getCharismaPrice(m.priceLow)} Taş)</button>
              </div>
            `;
          }
        }).join('');
        mGrid.querySelectorAll('button[data-buy-mkt]').forEach(b => b.addEventListener('click', () => {
          const idx = Number(b.dataset.buyMkt);
          const m = G.marketStock[idx];
          if (!m) return;
          const rawPrice = m.kind === 'equip' ? m.data.priceLow : m.kind === 'tech' ? m.data.priceLow : m.priceLow;
          const price = getCharismaPrice(rawPrice);
          if (G.stonesLow < price) { showToast(`${price} Alt Ruh Taşı gerekli!`, 'warn'); return; }
          G.stonesLow -= price;
          if (m.kind === 'equip') {
            G.equipBag.push(m.data);
            showToast(`${m.data.name} satın alındı ve ekipman sandığına eklendi!`, 'success');
          } else if (m.kind === 'tech') {
            if (!G.techniques.some(k => k.name === m.data.name)) G.techniques.push(m.data);
            showToast(`Yeni teknik öğrenildi: ${m.data.name}!`, 'success');
          } else {
            addInventory(m.itemId, 1);
            showToast(`${m.name} çantana eklendi!`, 'success');
          }
          G.marketStock.splice(idx, 1);
          SoundFX.enlighten();
          renderAll();
        }));
      }
    }

    function craftRecipe(recipeId) {
      const rec = RECIPES.find(r => r.id === recipeId);
      if (!rec || G.gameOver) return;
      const pState = G.professions[rec.prof] || { level: 1, xp: 0 };
      if ((rec.minLevel || 1) > pState.level) {
        showToast(`Bu tarif için ${PROFESSIONS.find(p => p.id === rec.prof).name} Sv.${rec.minLevel} gerekli!`, 'warn');
        return;
      }
      if ((rec.cost.stonesLow || 0) > G.stonesLow) { showToast('Yetersiz Alt Ruh Taşı!', 'danger'); return; }
      for (const [k, v] of Object.entries(rec.cost)) {
        if (k === 'stonesLow') continue;
        if ((G.inventory[k] || 0) < v) { showToast(`Eksik malzeme: ${ITEMS[k].name}`, 'danger'); return; }
      }
      // Pay costs
      G.stonesLow -= (rec.cost.stonesLow || 0);
      for (const [k, v] of Object.entries(rec.cost)) {
        if (k !== 'stonesLow') addInventory(k, -v);
      }
      advanceTime(rec.months);
      const isSpecialty = rec.prof === G.profession.id;
      const successChance = clamp((isSpecialty ? 88 : 68) + (pState.level - 1) * 5 + (getAttr('cunning') - 5) * 4 + (getAttr('luck') - 5) * 3, 50, 98);
      if (rand(1, 100) <= successChance) {
        const critChance = clamp(10 + (pState.level - 1) * 7 + Math.max(0, (getAttr('luck') - 5) * 2), 10, 48);
        const isMasterwork = rand(1, 100) <= critChance;
        const mult = isMasterwork ? 2 : 1;
        for (const [k, v] of Object.entries(rec.output || {})) addInventory(k, v * mult);

        let specialMsg = '';
        if (rec.special === 'rare_attr_elixir') {
          const dropId = pick(RARE_ATTR_ITEMS);
          addInventory(dropId, mult);
          specialMsg = ` → ${ITEMS[dropId].name} ×${mult}!`;
        } else if (rec.special === 'space_law_boost') {
          G.laws.space = Math.min(100, (G.laws.space || 0) + 12);
          specialMsg = ' → Uzay Yasası +%12!';
        } else if (rec.special === 'forge_armor_t2' || rec.special === 'forge_weapon_t3' || rec.special === 'forge_immortal_t5') {
          const tIdx = rec.special === 'forge_immortal_t5' ? 5 : rec.special === 'forge_weapon_t3' ? 3 : 2;
          const eq = generateProceduralEquipment(tIdx);
          if (rec.special === 'forge_armor_t2') eq.slot = 'armor';
          if (rec.special === 'forge_weapon_t3') eq.slot = 'weapon';
          if (isMasterwork) { eq.power = Math.round(eq.power * 1.2); eq.name = `★ ${eq.name}`; }
          G.equipBag.push(eq);
          specialMsg = ` → "${eq.name}" (${eq.tierName})!`;
        } else if (rec.special === 'beast_power_up') {
          if (G.beast) { G.beast.power += 24 * mult; specialMsg = ` → ${G.beast.name} Gücü +${24 * mult}!`; }
          else { addInventory('beast_core', mult); specialMsg = ` → +${mult} Canavar Çekirdeği!`; }
        } else if (rec.special === 'beast_body_up') {
          G.bodyLevel += 1;
          if (G.bloodline) G.bloodline.purity = Math.min(100, (G.bloodline.purity || 15) + 8);
          specialMsg = ' → +1 Beden & Kan Hattı +%8!';
        } else if (rec.special === 'beast_evolve') {
          if (G.beast) { G.beast.power += 65; G.beast.stageIdx = Math.min(3, (G.beast.stageIdx || 0) + 1); }
          if (G.bloodline) G.bloodline.purity = Math.min(100, (G.bloodline.purity || 15) + 12);
          specialMsg = ' → Canavar Evrimi & Kan Hattı +%12!';
        }

        gainProfessionXp(rec.prof, isSpecialty ? 45 : 32);
        if (rec.prof === 'alchemy' && (rec.minLevel || 1) >= 2 && rand(1, 100) <= 35) {
          G.health = clamp(G.health - 8, 5, 100);
          G.stonesMid += 1;
          SoundFX.gong();
          showToast(`⚡ HAP FELAKETİ AŞILDI! Yıldırım iksiri kutsadı (+1 Orta Taş)${specialMsg}`, 'warn');
        } else if (isMasterwork) {
          SoundFX.gong();
          triggerFx('gold');
          showToast(`✦ USTA İŞİ KRİTİK ÜRETİM (x2 / +Kalite): ${rec.name}${specialMsg}`, 'success');
        } else {
          SoundFX.enlighten();
          showToast(`Üretim başarılı: ${rec.name}${specialMsg}`, 'success');
        }
      } else {
        gainProfessionXp(rec.prof, 12);
        SoundFX.danger();
        showToast('Üretim sırasında Qi dengesi bozuldu; malzemeler heba oldu!', 'danger');
      }
      renderAll();
    }

    // ---------- DAO LAW & ABILITY MECHANICS ENGINE ----------
    const DAO_ABILITY_ENGINE = {
      abilities: [
        {
          id: 'space_teleport',
          lawKey: 'space',
          name: 'Boşluk Işınlanması',
          tier1Req: 10,
          tier2Req: 30,
          desc1: 'Aynı veya komşu diyara 0 Ay (anlık) ışınlanma, pusu riski %0 (5 Taş).',
          desc2: 'Tüm 4 Büyük Diyar arası sınırsız mesafeye 0 Ay ışınlanma (8 Taş).'
        },
        {
          id: 'time_dilation',
          lawKey: 'time',
          name: 'Zaman Hızlandırma Formasyonu',
          tier1Req: 10,
          tier2Req: 30,
          desc1: 'İnzivada geçen gerçek yaş/ömür %50 azalır (2x Zaman Akışı).',
          desc2: 'İnzivada geçen gerçek yaş/ömür %67 azalır (3x Zaman Akışı).'
        },
        {
          id: 'sword_intent',
          lawKey: 'sword',
          name: 'Gök Kılıcı Niyeti',
          tier1Req: 10,
          tier2Req: 30,
          desc1: 'Düellolarda teknik saldırılarına +%25 Kılıç Niyeti hasarı ekler.',
          desc2: 'Düellolarda teknik saldırılarına +%45 zırh delen hasar ekler.'
        },
        {
          id: 'fire_purify',
          lawKey: 'fire',
          name: 'İlahi Alev Arındırması',
          tier1Req: 10,
          tier2Req: 30,
          desc1: '0 Ay sürede -%25 Hap Zehri yakar (6 Taş).',
          desc2: '0 Ay sürede -%45 Hap Zehri yakar ve +%10 Sağlık yeniler (6 Taş).'
        },
        {
          id: 'life_death_revive',
          lawKey: 'lifeDeath',
          name: 'Kaderi Aldatma (Ölümden Dönüş)',
          tier1Req: 10,
          tier2Req: 30,
          desc1: 'Düelloda ölümcül darbe alırsan 1 kez %35 Sağlıkla ayağa kalkarsın.',
          desc2: 'Ölümden dönüşte %55 Sağlık kazanır ve rakibe ruh şoku vurursun.'
        }
      ],
      hasSpaceAffinity() {
        if (!G) return false;
        const rootTxt = `${(G.root && G.root.rootName) || ''} ${(G.root && G.root.physique) || ''}`.toLowerCase();
        const techMatch = (G.techniques || []).some(t => /(uzay|boşluk|yıldız adım|ışın)/.test((t.name || '').toLowerCase()));
        return /(uzay|boşluk|kaos)/.test(rootTxt) || techMatch;
      },
      getTier(abilityId) {
        if (!G || !G.laws) return 0;
        const ab = this.abilities.find(a => a.id === abilityId);
        if (!ab) return 0;
        const val = G.laws[ab.lawKey] || 0;
        if (abilityId === 'space_teleport') {
          if (val >= ab.tier2Req || (val >= 20 && G.realmIdx >= 14)) return 2;
          if (val >= ab.tier1Req || this.hasSpaceAffinity()) return 1;
          return 0;
        }
        if (val >= ab.tier2Req) return 2;
        if (val >= ab.tier1Req) return 1;
        return 0;
      },
      canSpaceTeleport(targetLoc) {
        if (!G || !targetLoc || targetLoc.id === G.locationId) return { ok: false, tier: 0, cost: 0, reason: 'Mevcut konum' };
        if (G.realmIdx < (targetLoc.minRealmIdx || 0)) return { ok: false, tier: 0, cost: 0, reason: 'Bölge aşama kilidi açık değil' };
        const tier = this.getTier('space_teleport');
        if (tier === 0) return { ok: false, tier: 0, cost: 0, reason: 'Uzay Yasası ≥ %10 gerekli' };
        const curIdx = DOMAIN_ORDER.indexOf(getLocationDomain(getLocationObj()));
        const tgtIdx = DOMAIN_ORDER.indexOf(getLocationDomain(targetLoc));
        const dist = Math.abs(curIdx - tgtIdx);
        if (tier === 1 && dist > 1) return { ok: false, tier: 1, cost: 5, reason: 'Çok uzak diyar (Uzay Yasası ≥ %30 gerekli)' };
        return { ok: true, tier, cost: tier === 2 ? 8 : 5, reason: tier === 2 ? 'Sınırsız Uzay Sıçraması' : 'Kısa/Orta Mesafe Uzay Yırtığı' };
      },
      getSeclusionTimeFactor() {
        const t = this.getTier('time_dilation');
        return t === 2 ? 0.34 : t === 1 ? 0.5 : 1.0;
      },
      getSwordDmgMult() {
        const t = this.getTier('sword_intent');
        return t === 2 ? 1.45 : t === 1 ? 1.25 : 1.0;
      },
      activateFirePurify() {
        if (!G || G.gameOver) return;
        const t = this.getTier('fire_purify');
        if (t === 0) { showToast('İlahi Alev Arındırması için Ateş Yasası ≥ %10 gerekli!', 'warn'); return; }
        if (G.pillPoison <= 0) { showToast('Meridyenlerinde yakılacak Hap Zehri yok!', 'info'); return; }
        if (G.stonesLow < 6) { showToast('6 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesLow -= 6;
        const drop = t === 2 ? 45 : 25;
        G.pillPoison = clamp(G.pillPoison - drop, 0, 100);
        if (t === 2) G.health = clamp(G.health + 10, 0, 100);
        triggerFx('gold');
        SoundFX.enlighten();
        showToast(`İlahi Alevle 0 Ay içinde -%${drop} Hap Zehri yakıldı${t === 2 ? ' (+%10 Sağlık)' : ''}!`, 'success');
        renderAll();
      }
    };

    function travelTo(locId, useTeleport = false) {
      if (G.gameOver || locId === G.locationId) return;
      const target = getLocationObj(locId);
      if (G.realmIdx < (target.minRealmIdx || 0)) {
        const req = getRealmObj(target.minRealmIdx);
        showToast(`Bu bölge kilitli! Gereken aşama: ${req.name} (${req.sub})`, 'warn');
        return;
      }
      if (useTeleport) {
        const tp = DAO_ABILITY_ENGINE.canSpaceTeleport(target);
        if (!tp.ok) { showToast(tp.reason, 'warn'); return; }
        if (G.stonesLow < tp.cost) { showToast(`Uzay ışınlanması için ${tp.cost} Alt Ruh Taşı gerekli!`, 'warn'); return; }
        G.stonesLow -= tp.cost;
        G.locationId = locId;
        selectedMapLocId = locId;
        G.turn += 1;
        G.lastOutcome = {
          text: `Uzay Yasası ile boşluğu yırttın! 0 Ay (anlık) içinde ${target.name} bölgesine ışınlandın (pusu riski yok).`,
          deltas: ['⚡ 0 Ay (Işınlanma)', `-${tp.cost} Taş`, `Yeni Konum: ${target.name}`]
        };
        G.chronicle.unshift({
          turn: G.turn,
          time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
          title: `⚡ Uzay Işınlanması → ${target.name.split('—')[0].trim()}`,
          text: G.lastOutcome.text,
          deltas: G.lastOutcome.deltas
        });
        G.currentScene = buildScene();
        SoundFX.gong();
        triggerFx('gold');
        switchTab('scene');
        showToast(`⚡ Uzay yırtığından ${target.name} bölgesine anında ulaştın!`, 'success');
        renderAll();
        return;
      }
      SoundFX.click();
      const effTravelMonths = (G.root && G.root.variantId === 'mutated_wind') ? Math.max(1, target.travelMonths - 1) : target.travelMonths;
      advanceTime(effTravelMonths);
      G.locationId = locId;
      selectedMapLocId = locId;
      G.turn += 1;
      G.lastOutcome = {
        text: `${target.travelMonths} aylık zorlu yolculuğun ardından ${target.name} bölgesine ulaştın. Havadaki Qi yoğunluğu: ${target.qiDensity}.`,
        deltas: [`+${target.travelMonths} Ay`, `Yeni Konum: ${target.name}`]
      };
      G.currentScene = buildScene();
      switchTab('scene');
      showToast(`${target.name} bölgesine ulaştın.`, 'info');
      renderAll();
      const ambushChance = clamp(55 - (getAttr('cunning') - 5) * 5, 15, 70);
      if ((G.bounty || 0) >= 40 && rand(1, 100) <= ambushChance) {
        showToast('Başına konulan ödül yüzünden yolda bir Ödül Avcısı pususu çıktı!', 'danger');
        openTacticalDuel();
      }
    }

