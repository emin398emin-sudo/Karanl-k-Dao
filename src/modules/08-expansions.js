/* =========================================================================
   KARANLIK DAO — MODÜL: 08-expansions.js
   Tarikat, Mağara, Gizli Alemler, Canavarlar, Kozmetikler, Dao Pusulası ve Ruh Tohumu
   ========================================================================= */

    // ---------- 11 EXPANSION SYSTEMS: SECT, CAVE, SECRET REALM, BEAST, ARTIFACT, DARK LEGACY, SYNTHESIS, COMBAT, TRIBULATION, AUCTION, LEGACY ----------
    const SECTS = [
      { id: 'crimson', name: 'Kızıl Sis Tarikatı', style: 'Dengeli / Pragmatik', desc: 'Dengeli görevler, simya desteği ve istikrarlı maaş.' },
      { id: 'skysword', name: 'Gök Kılıcı Tarikatı', style: 'Doğru Yol (Zhengdao)', desc: 'Kılıç teknikleri, İç İblis koruması ve yüksek itibar.' },
      { id: 'darkmoon', name: 'Karanlık Ay Tarikatı', style: 'Şeytani Yol (Modao)', desc: 'Yüksek ödüller, ruh özü ve yasaklı kaynaklar.' }
    ];
    const SECT_RANKS = ['Dış Çırak', 'İç Çırak', 'Çekirdek Öğrenci', 'Kıdemli', 'Tarikat Lideri'];
    const BEAST_STAGES = ['Yavru', 'Ruhani Canavar', 'Kadim Canavar', 'Kutsal Efsane', 'Göksel Hükümdar'];

    const BEAST_EGG_CATALOG = [
      { id: 'fire_fox', name: 'Ateş Tilkisi Yavrusu', cost: 45, reqRealm: 0, power: 24, qiBonus: 0.04, passive: 'Ateş Sinerjisi · Hızlı Saldırı (+%4 Qi)', humanName: 'Tilki Ruhu Hu Ling', desc: 'Kurnaz ve alev saldırılı yoldaş.' },
      { id: 'thunder_wolf', name: 'Kara Yıldırım Kurdu', cost: 60, reqRealm: 1, power: 34, qiBonus: 0, passive: 'Yırtıcı Yıldırım · Yüksek Savaş Gücü', humanName: 'Yıldırım Ruhu Lang Xuan', desc: 'Savaş odaklı yüksek saldırılı kurt.' },
      { id: 'jade_phoenix', name: 'Yeşim Anka Yavrusu', cost: 75, reqRealm: 3, power: 30, qiBonus: 0.10, passive: 'Anka Aurası · +%10 Qi Emilimi & Şifa', humanName: 'Anka Ruhu Feng Qing', desc: 'Nadir şifalı ve Qi hızlandıran Anka.' },
      { id: 'black_dragon', name: 'Siyah Ejderha Yılanı', cost: 110, reqRealm: 5, power: 48, qiBonus: 0.05, passive: 'Ejderha Pulu · Ezici Savaş & Evrim Tavanı', humanName: 'Ejderha Ruhu Long Ying', desc: 'Zor yetişir ama üst aşamalarda rakipsizdir.' },
      { id: 'ice_tiger', name: 'Buz Kristal Kaplanı', cost: 130, reqRealm: 7, power: 56, qiBonus: 0.04, passive: 'Buz Kılıcı · Kritik Savaş Gücü', humanName: 'Buz Ruhu Bai Xue', desc: 'Kılıç Yasası ile uyumlu soğuk avcı.' },
      { id: 'void_crow', name: 'Gölge Boşluk Kargası', cost: 150, reqRealm: 10, power: 62, qiBonus: 0.12, passive: 'Uzay Kanadı · +%12 Qi & Hazine Sezgisi', humanName: 'Gölge Ruhu Wu Yao', desc: 'Temel İnşası sonrası evcilleştirilebilen uzay canavarı.' }
    ];

    const MERIDIAN_DEFS = [
      { name: 'Ren', title: 'Yönetici Meridyen', cost: 20, reqRealm: 0, desc: 'Qi Emilimi +%15', effect: 'qi' },
      { name: 'Du', title: 'Omurga Meridyeni', cost: 28, reqRealm: 0, desc: 'Savaş Gücü +%10', effect: 'power' },
      { name: 'Chong', title: 'Darbe Meridyeni', cost: 36, reqRealm: 1, desc: 'Düello & Saldırı +%12', effect: 'attack' },
      { name: 'Dai', title: 'Kuşak Meridyeni', cost: 42, reqRealm: 2, desc: 'Hap Zehri Etkisi -%25', effect: 'detox' },
      { name: 'Yin Qiao', title: 'İç Denge Meridyeni', cost: 50, reqRealm: 3, desc: 'İç İblis Birikimi -%25', effect: 'demon' },
      { name: 'Yang Qiao', title: 'Hız & Beden Meridyeni', cost: 60, reqRealm: 4, desc: '+45 Güç & +%8 Qi', effect: 'body' },
      { name: 'Yin Wei', title: 'Gök Kalkanı Meridyeni', cost: 75, reqRealm: 6, desc: 'Atılım & Felaket Direnci +%10', effect: 'bt' },
      { name: 'Yang Wei', title: 'Yasa Kanalı Meridyeni', cost: 95, reqRealm: 10, desc: 'Tüm Yasalar +%5 & Güç +%12', effect: 'law' }
    ];

    const BLOODLINE_CATALOG = [
      { id: 'ancient_dragon', name: 'Kadim Ejderha Kanı', costLow: 120, costMid: 0, reqRealm: 3, lawKey: 'sword', powerMax: 0.55, qiMax: 0.10, lifespanBonus: 80, desc: 'Maks. saflıkta +%55 Savaş Gücü, +%10 Qi, +80 Yıl Ömür.' },
      { id: 'immortal_phoenix', name: 'Ölümsüz Anka Kanı', costLow: 110, costMid: 0, reqRealm: 3, lawKey: 'fire', powerMax: 0.32, qiMax: 0.45, lifespanBonus: 160, desc: 'Maks. saflıkta +%45 Qi Hızı, +%32 Savaş Gücü, +160 Yıl Ömür.' },
      { id: 'dark_demon', name: 'Karanlık İblis Kanı', costLow: 105, costMid: 0, reqRealm: 2, lawKey: 'lifeDeath', powerMax: 0.50, qiMax: 0.15, lifespanBonus: 40, demonToPower: true, desc: 'Maks. saflıkta +%50 Güç + İç İblis oranını saldırı gücüne çevirir!' },
      { id: 'nine_tail_fox', name: 'Dokuz Kuyruk Tilki Kanı', costLow: 95, costMid: 0, reqRealm: 1, lawKey: 'space', powerMax: 0.35, qiMax: 0.30, lifespanBonus: 100, desc: 'Maks. saflıkta +%35 Güç, +%30 Qi, yüksek karizma & illüzyon.' },
      { id: 'moon_elf', name: 'Ay Işığı Elf Kanı', costLow: 130, costMid: 0, reqRealm: 4, lawKey: 'time', powerMax: 0.28, qiMax: 0.60, lifespanBonus: 220, desc: 'Maks. saflıkta +%60 Qi Hızı, +%28 Güç, +220 Yıl Ömür.' },
      { id: 'thunder_titan', name: 'Gök Gürültüsü Titanı Kanı', costLow: 0, costMid: 2, reqRealm: 10, lawKey: 'sword', powerMax: 0.65, qiMax: 0.20, lifespanBonus: 140, desc: 'Temel İnşası+ için: +%65 Savaş Gücü, +%20 Qi ve yüksek felaket direnci.' }
    ];

    function ensureBloodlinesAndBeasts() {
      if (!G) return;
      if (!Array.isArray(G.bloodlines) || G.bloodlines.length === 0) {
        const curName = (G.bloodline && G.bloodline.name) ? G.bloodline.name : 'Uyuyan Kadim Soy';
        const curPur = (G.bloodline && typeof G.bloodline.purity === 'number') ? G.bloodline.purity : 10;
        const matched = BLOODLINE_CATALOG.find(b => curName.toLowerCase().includes(b.name.split(' ')[1].toLowerCase()));
        G.bloodlines = [{
          id: matched ? matched.id : 'starter_blood',
          name: curName,
          purity: curPur,
          powerMax: matched ? matched.powerMax : 0.42,
          qiMax: matched ? matched.qiMax : 0.25,
          lifespanBonus: matched ? matched.lifespanBonus : 100,
          lawKey: matched ? matched.lawKey : 'sword',
          demonToPower: matched ? !!matched.demonToPower : false,
          active: true
        }];
      }
      if (!G.bloodlines.some(b => b.active)) G.bloodlines[0].active = true;
      const primary = G.bloodlines.find(b => b.active) || G.bloodlines[0];
      G.bloodline = { name: primary.name, purity: primary.purity };

      if (!Array.isArray(G.beasts)) {
        G.beasts = [];
        if (G.beast && G.beast.name) {
          G.beasts.push({
            id: 'legacy_' + Date.now(),
            name: G.beast.name,
            stageIdx: G.beast.stageIdx || 0,
            xp: G.beast.xp || 0,
            power: G.beast.power || 25,
            qiBonus: G.beast.qiBonus || 0.04,
            humanForm: !!G.beast.humanForm,
            humanName: G.beast.humanName || ''
          });
        }
      }
      if (G.beasts.length > 0) G.beast = G.beasts[0];
    }

    function getBloodlineTotalBonuses() {
      if (!G) return { powerMult: 0, qiMult: 0, lifespan: 0 };
      ensureBloodlinesAndBeasts();
      const activeList = G.bloodlines.filter(b => b.active);
      let powerMult = 0, qiMult = 0, lifespan = 0;
      activeList.forEach((b, idx) => {
        const scale = idx === 0 ? 1.0 : 0.55;
        const ratio = clamp((b.purity || 0) / 100, 0.05, 1);
        powerMult += (b.powerMax || 0.4) * ratio * scale;
        qiMult += (b.qiMax || 0.2) * ratio * scale;
        if (b.purity >= 50) lifespan += Math.round((b.lifespanBonus || 80) * ratio * scale);
        if (b.demonToPower && b.purity >= 25) {
          powerMult += ((G.heartDemon || 0) * 0.004) * scale;
        }
      });
      return { powerMult, qiMult, lifespan };
    }

    function getMeridianTotalBonuses() {
      const m = (G && Array.isArray(G.meridians)) ? G.meridians : [];
      const count = m.filter(Boolean).length;
      const fullSet = count >= 8;
      return {
        count,
        fullSet,
        qiMult: (m[0] ? 0.15 : 0) + (m[5] ? 0.08 : 0) + (fullSet ? 0.25 : 0),
        powerMult: (m[1] ? 0.10 : 0) + (m[2] ? 0.12 : 0) + (m[7] ? 0.12 : 0) + (fullSet ? 0.25 : 0),
        flatPower: count * 14 + (m[5] ? 45 : 0),
        detoxFactor: m[3] ? 0.75 : 1.0,
        demonFactor: m[4] ? 0.75 : 1.0,
        btBonus: (m[6] ? 10 : 0) + (fullSet ? 10 : 0),
        lifespan: fullSet ? 120 : 0
      };
    }

    function renderWorldBar() {
      document.getElementById('world-event-text').textContent = (G.worldEvent && G.worldEvent.text) ? G.worldEvent.text : 'Diyarlarda sessizlik hakim.';
      const bBadge = document.getElementById('bounty-badge');
      if (G.bounty > 0) {
        bBadge.classList.remove('hidden');
        bBadge.textContent = `Başına Ödül: ${G.bounty} Taş`;
      } else {
        bBadge.classList.add('hidden');
      }

      // Populate Dao Synthesis selects
      const selA = document.getElementById('synth-tech-a');
      const selB = document.getElementById('synth-tech-b');
      if (selA && selB) {
        const eligible = G.techniques.map((t, i) => ({ ...t, idx: i })).filter(t => t.mastery >= 1);
        const opts = eligible.length
          ? eligible.map(t => `<option value="${t.idx}">${t.name} (${MASTERY_LEVELS[t.mastery]})</option>`).join('')
          : `<option value="">Önce 2 tekniği Küçük Başarı yap</option>`;
        selA.innerHTML = opts;
        selB.innerHTML = opts;
        if (eligible.length >= 2) selB.selectedIndex = 1;
      }
    }

    function synthesizeTechnique() {
      if (G.gameOver) return;
      const idxA = Number(document.getElementById('synth-tech-a').value);
      const idxB = Number(document.getElementById('synth-tech-b').value);
      const tA = G.techniques[idxA];
      const tB = G.techniques[idxB];
      if (!tA || !tB || idxA === idxB || tA.mastery < 1 || tB.mastery < 1) {
        showToast('En az Küçük Başarı seviyesinde 2 farklı teknik seçmelisin!', 'warn');
        return;
      }
      if (G.stonesLow < 25) { showToast('Dao Sentezi için 25 Alt Ruh Taşı gerekli!', 'warn'); return; }
      const customName = document.getElementById('synth-tech-name').value.trim() || `${tA.name.split(' ')[0]} ${tB.name.split(' ')[0]} Dao Sanatı`;
      G.stonesLow -= 25;
      advanceTime(4);
      G.techniques.push({
        name: customName,
        mastery: 1,
        type: 'Özgün Dao',
        powerBonus: 0.28
      });
      G.enlightenmentCount += 1;
      document.getElementById('synth-tech-name').value = '';
      SoundFX.gong();
      showToast(`Özgün tekniğin doğdu: "${customName}"!`, 'success');
      renderAll();
    }

    const FORMATION_CATALOG = [
      { id: 'qi_gather', name: 'Dokuz Gök Qi Toplama Formasyonu', color: '#2dd4bf', cost: 40, reqRealm: 2, desc: '+%18 Qi Emilimi (Turkuaz Rün Çemberi)', qiBonus: 0.18, powerBonus: 0, demonCut: 1.0 },
      { id: 'sword_kill', name: 'Öldürücü Kılıç Pusu Formasyonu', color: '#fb7185', cost: 65, reqRealm: 4, desc: '+%15 Savaş & Düello Gücü (Kızıl Kılıç Çemberi)', qiBonus: 0, powerBonus: 0.15, demonCut: 1.0 },
      { id: 'moon_veil', name: 'Ay Sisi İllüzyon Formasyonu', color: '#c084fc', cost: 75, reqRealm: 5, desc: '+%8 Qi, +%8 Güç & Gizlenme Koruması', qiBonus: 0.08, powerBonus: 0.08, demonCut: 0.9 },
      { id: 'thunder_shield', name: 'Yıldırım Kalkanı Gök Formasyonu', color: '#fbbf24', cost: 95, reqRealm: 8, desc: 'İç İblis -%20 & +%12 Savunma Gücü', qiBonus: 0.05, powerBonus: 0.12, demonCut: 0.8 }
    ];

    function getActiveFormationObj() {
      if (!G || !G.activeFormation) return null;
      return FORMATION_CATALOG.find(f => f.id === G.activeFormation) || null;
    }

    function buildFormationSvg(color = '#2dd4bf', speedSec = 22) {
      return `
        <svg viewBox="0 0 200 200" class="w-full h-full opacity-80 pointer-events-none">
          <g class="dao-spin-cw" style="animation-duration:${speedSec}s">
            <circle cx="100" cy="100" r="88" fill="none" stroke="${color}" stroke-width="1.6" stroke-dasharray="10 6"/>
            <polygon points="100,14 174,57 174,143 100,186 26,143 26,57" fill="none" stroke="${color}" stroke-width="1.2" opacity="0.75"/>
            <circle cx="100" cy="14" r="3.5" fill="${color}"/><circle cx="174" cy="57" r="3.5" fill="${color}"/>
            <circle cx="174" cy="143" r="3.5" fill="${color}"/><circle cx="100" cy="186" r="3.5" fill="${color}"/>
            <circle cx="26" cy="143" r="3.5" fill="${color}"/><circle cx="26" cy="57" r="3.5" fill="${color}"/>
          </g>
          <g class="dao-spin-ccw" style="animation-duration:${Math.max(6, Math.round(speedSec * 0.65))}s">
            <circle cx="100" cy="100" r="62" fill="none" stroke="#fef08a" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.85"/>
            <polygon points="100,40 152,130 48,130" fill="none" stroke="${color}" stroke-width="1.3" opacity="0.8"/>
            <polygon points="100,160 152,70 48,70" fill="none" stroke="#fef08a" stroke-width="1" opacity="0.65"/>
          </g>
          <circle cx="100" cy="100" r="18" fill="${color}" fill-opacity="0.16" stroke="#fef08a" stroke-width="1.4"/>
        </svg>`;
    }

    const SECT_TIERS = [
      { lv: 1, name: 'Sınır Mezhebi', reqRealm: 10, costLow: 250, costMid: 1, maxDisc: 40, taxBase: 35 },
      { lv: 2, name: 'Bölge Tarikatı', reqRealm: 12, costLow: 400, costMid: 3, maxDisc: 120, taxBase: 75 },
      { lv: 3, name: 'Büyük Eyalet Tarikatı', reqRealm: 14, costLow: 600, costMid: 6, maxDisc: 300, taxBase: 140 },
      { lv: 4, name: 'Kıta Süper Gücü', reqRealm: 18, costLow: 900, costMid: 12, maxDisc: 800, taxBase: 260 },
      { lv: 5, name: 'Ölümsüz Gök Tarikatı', reqRealm: 20, costLow: 1500, costMid: 25, maxDisc: 2000, taxBase: 500 }
    ];

    function renderSectTab() {
      const badge = document.getElementById('sect-status-badge');
      const box = document.getElementById('sect-content');
      if (!G.sect) {
        badge.textContent = 'Bağımsız Gezgin';
        const canFoundRealm = G.realmIdx >= 10;
        const locNow = getLocationObj();
        box.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">${SECTS.map(sc => `
          <div class="p-3.5 rounded-xl bg-[#0c0e13] border border-slate-800 flex flex-col justify-between gap-2.5">
            <div>
              <div class="text-xs font-bold text-amber-200">${sc.name}</div>
              <div class="text-[10px] text-teal-300 mt-0.5">${sc.style}</div>
              <p class="text-[11px] text-slate-400 mt-1.5">${sc.desc}</p>
            </div>
            <button type="button" data-join-sect="${sc.id}" class="w-full py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs transition">Katıl</button>
          </div>
        `).join('')}</div>`;

        box.innerHTML += `
          <div class="p-4 rounded-xl bg-gradient-to-r from-amber-950/40 to-[#0c0e13] border ${canFoundRealm ? 'border-amber-500/60' : 'border-slate-800'} space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="text-xs font-bold text-amber-200">🏛 Kendi Tarikatını Kur (Gerçekçi Kuruluş)</div>
                <div class="text-[11px] text-slate-400 mt-0.5">Şartlar: <strong class="${canFoundRealm ? 'text-teal-300' : 'text-rose-300'}">Temel İnşası (Aşama ≥ 10)</strong> · <strong>250 Alt Taş + 1 Orta Taş</strong>. Merkez: <span class="text-amber-300">${locNow.name}</span>.</div>
              </div>
            </div>
            ${canFoundRealm ? `
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input id="input-found-sect-name" type="text" maxlength="28" placeholder="Tarikat Adı (Örn: Karanlık Gök Mezhebi)" class="px-2.5 py-2 rounded-lg bg-[#0a0b0e] border border-slate-700 text-xs text-slate-100" />
                <select id="select-found-sect-doc" class="px-2.5 py-2 rounded-lg bg-[#0a0b0e] border border-slate-700 text-xs text-slate-200">
                  <option value="Karanlık Dao (Güç &amp; Yağma)">Karanlık Dao (+Güç &amp; Haraç)</option>
                  <option value="Kılıç &amp; Onur (Savaş &amp; İtibar)">Kılıç &amp; Onur (+Savaş &amp; Karma)</option>
                  <option value="Simya &amp; Ticaret (Zenginlik)">Simya &amp; Ticaret (+Gelir &amp; Ot)</option>
                </select>
                <button id="btn-found-sect" type="button" class="px-3 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs transition">Tarikatı Kur (250 Alt + 1 Orta Taş)</button>
              </div>
            ` : `<div class="text-[11px] text-rose-300/90">🔒 Henüz bir tarikat kuracak güce ulaşmadın. Önce <strong>Temel İnşası</strong> aşamasına yükselip sermayeni toplamalısın.</div>`}
          </div>
        `;
        const fBtn = document.getElementById('btn-found-sect');
        if (fBtn) {
          fBtn.addEventListener('click', () => {
            if (G.realmIdx < 10) { showToast('Tarikat kurmak için en az Temel İnşası aşaması gerekli!', 'warn'); return; }
            if (G.stonesLow < 250 || G.stonesMid < 1) { showToast('250 Alt Ruh Taşı ve 1 Orta Ruh Taşı gerekli!', 'warn'); return; }
            const sName = document.getElementById('input-found-sect-name').value.trim() || `${G.name} Mezhebi`;
            const sDoc = document.getElementById('select-found-sect-doc').value;
            G.stonesLow -= 250; G.stonesMid -= 1;
            advanceTime(4);
            G.sect = {
              id: 'custom', name: sName, rankIdx: 4, contrib: 500,
              tier: 1, disciples: 12, elders: 1, doctrine: sDoc,
              hq: locNow.name, lastTaxYear: G.year - 1
            };
            G.reputation = `${sName} · Kurucu Patrik`;
            if (!G.titles.includes('Tarikat Kurucusu')) G.titles.push('Tarikat Kurucusu');
            if (Array.isArray(G.aiMemory)) G.aiMemory.push(`[Yıl ${G.year}] ${locNow.name} bölgesinde "${sName}" adlı kendi tarikatını kurdu (${sDoc}).`);
            G.chronicle.unshift({
              turn: G.turn, time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
              title: `🏛 Tarikat Kuruluşu: ${sName}`,
              text: `${locNow.name} topraklarında "${sName}" sancağını diktin! 12 ilk mürit ve 1 kıdemli ile kıtada kendi gücünü inşa etmeye başladın.`,
              deltas: ['Tarikat Kuruldu', '+12 Mürit', 'Kurucu Patrik']
            });
            SoundFX.gong(); triggerFx('gold');
            showToast(`🏛 "${sName}" resmen kuruldu! Artık kendi tarikatının kurucususun.`, 'success');
            renderAll();
          });
        }
        box.querySelectorAll('button[data-join-sect]').forEach(b => b.addEventListener('click', () => {
          const sc = SECTS.find(x => x.id === b.dataset.joinSect);
          G.sect = { id: sc.id, name: sc.name, rankIdx: 0, contrib: 0 };
          G.reputation = `${sc.name} · ${SECT_RANKS[0]}`;
          SoundFX.gong();
          showToast(`${sc.name} saflarına katıldın!`, 'success');
          renderAll();
        }));
      } else if (G.sect.id === 'custom') {
        const tierIdx = clamp((G.sect.tier || 1) - 1, 0, SECT_TIERS.length - 1);
        const curTier = SECT_TIERS[tierIdx];
        const nextTier = SECT_TIERS[tierIdx + 1];
        const disc = G.sect.disciples || 12;
        const elders = G.sect.elders || 1;
        const powerPct = Math.round((curTier.lv * 6) + Math.min(elders * 2, 16));
        const annualTax = curTier.taxBase + disc * 2 + elders * 18;
        const canTax = G.year > (G.sect.lastTaxYear || 0);
        badge.textContent = `${G.sect.name} · ${curTier.name}`;
        box.innerHTML = `
          <div class="p-4 rounded-xl bg-gradient-to-r from-amber-950/35 to-[#0c0e13] border border-amber-500/45 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs space-y-0.5">
                <div class="text-sm font-bold text-amber-200">🏛 ${G.sect.name} <span class="text-teal-300 text-xs">(${curTier.name} · Kademe ${curTier.lv}/5)</span></div>
                <div class="text-slate-400">Merkez: <strong class="text-slate-200">${G.sect.hq || getLocationObj().name}</strong> · Öğreti: <strong class="text-purple-300">${G.sect.doctrine || 'Karanlık Dao'}</strong></div>
                <div class="text-slate-300">Mürit: <strong class="text-teal-300">${disc}/${curTier.maxDisc}</strong> · Kıdemli: <strong class="text-amber-300">${elders}</strong> · Savaş Gücü Desteği: <strong class="text-emerald-300">+%${powerPct}</strong></div>
              </div>
              <div class="flex flex-wrap gap-1.5">
                <button id="btn-sect-tax" type="button" ${canTax ? '' : 'disabled'} class="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-slate-950 text-xs font-bold transition">${canTax ? `Yıllık Hazine Topla (+${annualTax} Taş)` : 'Bu Yıl Toplandı'}</button>
                <button id="btn-sect-leave" type="button" class="px-2.5 py-1.5 rounded-lg bg-rose-950/70 hover:bg-rose-700 border border-rose-800/60 text-rose-200 text-xs transition">Dağıt</button>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <button id="btn-sect-recruit" type="button" ${disc >= curTier.maxDisc ? 'disabled' : ''} class="p-2.5 rounded-xl bg-[#11141d] border border-slate-800 hover:border-teal-500/60 disabled:opacity-40 text-left transition">
                <div class="font-bold text-teal-200">Mürit Topla (+12 Mürit)</div>
                <div class="text-[10px] text-slate-400 mt-0.5">45 Alt Taş · 2 Ay · Yıllık geliri artırır</div>
              </button>
              <button id="btn-sect-elder" type="button" class="p-2.5 rounded-xl bg-[#11141d] border border-slate-800 hover:border-purple-500/60 text-left transition">
                <div class="font-bold text-purple-200">Kıdemli Yetiştir (+1 Kıdemli)</div>
                <div class="text-[10px] text-slate-400 mt-0.5">110 Alt Taş · 3 Ay · +%2 Savaş Gücü</div>
              </button>
              ${nextTier ? `
                <button id="btn-sect-tier-up" type="button" ${G.realmIdx < nextTier.reqRealm ? 'disabled' : ''} class="p-2.5 rounded-xl bg-amber-950/40 border border-amber-500/50 hover:bg-amber-900/50 disabled:opacity-40 text-left transition">
                  <div class="font-bold text-amber-200">Kademe Yükselt → ${nextTier.name}</div>
                  <div class="text-[10px] text-slate-300 mt-0.5">${getRealmObj(nextTier.reqRealm).name} · ${nextTier.costLow} Alt + ${nextTier.costMid} Orta Taş</div>
                </button>
              ` : `<div class="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/40 text-amber-200 text-[11px] font-bold flex items-center justify-center">✦ Kıtanın Yüce Tarikatı</div>`}
            </div>
          </div>
        `;
        document.getElementById('btn-sect-tax').addEventListener('click', () => {
          if (!canTax) return;
          G.sect.lastTaxYear = G.year;
          G.stonesLow += annualTax;
          if (curTier.lv >= 2) G.stonesMid += Math.max(1, curTier.lv - 1);
          if ((G.sect.doctrine || '').includes('Simya')) addInventory('spirit_herb', 2);
          SoundFX.enlighten();
          showToast(`Tarikat hazinesi toplandı: +${annualTax} Alt Taş${curTier.lv >= 2 ? `, +${curTier.lv - 1} Orta Taş` : ''}!`, 'success');
          renderAll();
        });
        document.getElementById('btn-sect-recruit').addEventListener('click', () => {
          if (disc >= curTier.maxDisc) return;
          if (G.stonesLow < 45) { showToast('45 Alt Ruh Taşı gerekli!', 'warn'); return; }
          G.stonesLow -= 45; advanceTime(2);
          G.sect.disciples = Math.min(curTier.maxDisc, disc + 12);
          showToast(`${G.sect.name} saflarına +12 yeni mürit katıldı!`, 'success');
          renderAll();
        });
        document.getElementById('btn-sect-elder').addEventListener('click', () => {
          if (G.stonesLow < 110) { showToast('110 Alt Ruh Taşı gerekli!', 'warn'); return; }
          G.stonesLow -= 110; advanceTime(3);
          G.sect.elders = elders + 1;
          SoundFX.gong();
          showToast(`Yeni bir Kıdemli atandı! Tarikat savaş desteği arttı.`, 'success');
          renderAll();
        });
        const tUpBtn = document.getElementById('btn-sect-tier-up');
        if (tUpBtn && nextTier) {
          tUpBtn.addEventListener('click', () => {
            if (G.realmIdx < nextTier.reqRealm) { showToast(`En az ${getRealmObj(nextTier.reqRealm).name} gerekli!`, 'warn'); return; }
            if (G.stonesLow < nextTier.costLow || G.stonesMid < nextTier.costMid) { showToast(`${nextTier.costLow} Alt ve ${nextTier.costMid} Orta Taş gerekli!`, 'warn'); return; }
            G.stonesLow -= nextTier.costLow; G.stonesMid -= nextTier.costMid;
            advanceTime(4);
            G.sect.tier = nextTier.lv;
            G.reputation = `${G.sect.name} · ${nextTier.name} Patriği`;
            SoundFX.gong(); triggerFx('gold');
            showToast(`🏛 ${G.sect.name} artık "${nextTier.name}" kademesine yükseldi!`, 'success');
            renderAll();
          });
        }
        document.getElementById('btn-sect-leave').addEventListener('click', () => {
          G.sect = null; G.reputation = 'Bağımsız Gezgin';
          showToast('Tarikat dağıtıldı.', 'warn'); renderAll();
        });
      } else {
        const rankName = SECT_RANKS[G.sect.rankIdx];
        const nextReq = (G.sect.rankIdx + 1) * 100;
        const canPromote = G.sect.rankIdx < SECT_RANKS.length - 1 && G.sect.contrib >= nextReq;
        badge.textContent = `${G.sect.name} · ${rankName}`;
        box.innerHTML = `
          <div class="p-3.5 rounded-xl bg-[#0c0e13] border border-amber-500/30 flex flex-wrap items-center justify-between gap-3">
            <div class="text-xs space-y-0.5">
              <div class="text-slate-100 font-bold">${G.sect.name} — <span class="text-amber-300">${rankName}</span></div>
              <div class="text-slate-400">Katkı Puanı: <strong class="text-teal-300">${G.sect.contrib}</strong> ${G.sect.rankIdx < 4 ? `(Sonraki Rütbe: ${nextReq})` : '(Zirve Rütbe)'}</div>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button id="btn-sect-salary" type="button" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-600 hover:text-slate-950 text-xs font-semibold transition">Maaş Al (${12 + G.sect.rankIdx * 10} Taş)</button>
              <button id="btn-sect-promote" type="button" ${canPromote ? '' : 'disabled'} class="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 disabled:opacity-40 text-slate-950 text-xs font-bold transition">Rütbe Yükselt</button>
              <button id="btn-sect-leave" type="button" class="px-2.5 py-1.5 rounded-lg bg-rose-950/70 hover:bg-rose-700 border border-rose-800/60 text-rose-200 text-xs transition">Ayrıl</button>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button type="button" data-smis="patrol" class="p-3 rounded-xl bg-[#161922] border border-slate-800 hover:border-teal-500/50 text-left transition">
              <div class="text-xs font-bold text-slate-100">Sınır Devriyesi (2 Ay)</div>
              <div class="text-[11px] text-slate-400 mt-0.5">+35 Katkı · +16 Ruh Taşı</div>
            </button>
            <button type="button" data-smis="herb" class="p-3 rounded-xl bg-[#161922] border border-slate-800 hover:border-amber-500/50 text-left transition">
              <div class="text-xs font-bold text-slate-100">Şifalı Bitki Görevi (2 Ay)</div>
              <div class="text-[11px] text-slate-400 mt-0.5">+45 Katkı · +1 Ruhani Kan Otu</div>
            </button>
            <button type="button" data-smis="spy" class="p-3 rounded-xl bg-[#161922] border border-slate-800 hover:border-rose-500/50 text-left transition">
              <div class="text-xs font-bold text-rose-200">Casus Avı (3 Ay · Riskli)</div>
              <div class="text-[11px] text-slate-400 mt-0.5">+70 Katkı · +28 Taş · +1 Ruh Özü</div>
            </button>
          </div>
        `;
        document.getElementById('btn-sect-salary').addEventListener('click', () => {
          advanceTime(2);
          const pay = 12 + G.sect.rankIdx * 10;
          G.stonesLow += pay;
          showToast(`Tarikat maaşını aldın: +${pay} Alt Ruh Taşı.`, 'success');
          renderAll();
        });
        document.getElementById('btn-sect-promote').addEventListener('click', () => {
          if (!canPromote) return;
          G.sect.contrib -= nextReq;
          G.sect.rankIdx += 1;
          G.reputation = `${G.sect.name} · ${SECT_RANKS[G.sect.rankIdx]}`;
          SoundFX.gong();
          showToast(`Terfi ettin: ${SECT_RANKS[G.sect.rankIdx]}!`, 'success');
          renderAll();
        });
        document.getElementById('btn-sect-leave').addEventListener('click', () => {
          addNpcRelation(G.sect.name, 'Şüpheci', 'Tarikattan kendi isteğinle ayrıldın.', -18);
          G.sect = null;
          G.reputation = 'Bağımsız Gezgin';
          showToast('Tarikattan ayrıldın.', 'warn');
          renderAll();
        });
        box.querySelectorAll('button[data-smis]').forEach(b => b.addEventListener('click', () => {
          const m = b.dataset.smis;
          if (m === 'patrol') { advanceTime(2); G.sect.contrib += 35; G.stonesLow += 16; showToast('Devriye tamamlandı (+35 Katkı, +16 Taş).', 'success'); }
          else if (m === 'herb') { advanceTime(2); G.sect.contrib += 45; addInventory('spirit_herb', 1); showToast('Bitki görevi tamamlandı (+45 Katkı, +1 Kan Otu).', 'success'); }
          else { advanceTime(3); G.sect.contrib += 70; G.stonesLow += 28; G.soulEssence += 1; G.health = clamp(G.health - 10, 0, 100); showToast('Casus yakalandı (+70 Katkı, +28 Taş, +1 Ruh Özü).', 'success'); }
          renderAll();
        }));
      }

      // Cave Abode (Realistic Claiming + Region-Linked + Active Recovery Pool)
      const caveGrid = document.getElementById('cave-grid');
      if (!G.cave) G.cave = { claimed: false, qiArray: 0, garden: 0, traps: 0, pool: 0, locationName: '' };
      if ((G.cave.qiArray || 0) > 0 || (G.cave.garden || 0) > 0 || (G.cave.traps || 0) > 0) G.cave.claimed = true;

      if (!G.cave.claimed) {
        const canClaimCave = G.realmIdx >= 3;
        const curLocName = getLocationObj().name;
        caveGrid.innerHTML = `
          <div class="col-span-full p-4 rounded-xl bg-[#0c0e13] border ${canClaimCave ? 'border-teal-500/50' : 'border-slate-800'} flex flex-wrap items-center justify-between gap-3">
            <div class="text-xs space-y-1">
              <div class="font-bold text-teal-200">⛰ Kendi Mağara Malikâneni Kaz (Ruh Damarı Üzerinde)</div>
              <div class="text-[11px] text-slate-400">Başlangıçta kimsiz bir gezginsin; kendi mağara evini açmak için <strong class="${canClaimCave ? 'text-teal-300' : 'text-rose-300'}">Qi 3. Katman</strong> ve <strong>65 Alt Taş</strong> gerekir. Konum: <span class="text-amber-300">${curLocName}</span>.</div>
            </div>
            <button id="btn-claim-cave" type="button" ${canClaimCave ? '' : 'disabled'} class="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-40 text-slate-950 font-bold text-xs transition shrink-0">${canClaimCave ? 'Mağara Evini Aç (65 Taş · 2 Ay)' : '🔒 Qi 3. Katman Gerekli'}</button>
          </div>
        `;
        const clBtn = document.getElementById('btn-claim-cave');
        if (clBtn) clBtn.addEventListener('click', () => {
          if (G.realmIdx < 3) { showToast('En az Qi 3. Katman gerekli!', 'warn'); return; }
          if (G.stonesLow < 65) { showToast('65 Alt Ruh Taşı gerekli!', 'warn'); return; }
          G.stonesLow -= 65; advanceTime(2);
          G.cave.claimed = true;
          G.cave.locationName = curLocName;
          G.cave.qiArray = 1;
          SoundFX.gong(); triggerFx('gold');
          showToast(`⛰ ${curLocName} ruh damarında kendi Mağara Malikâneni açtın!`, 'success');
          renderAll();
        });
      } else {
        const caveMods = [
          { key: 'qiArray', name: 'Qi Toplama Formasyonu', reqRealm: 3, desc: 'Her seviyede +%14 kalıcı Qi emilimi (İnziva hızı).' },
          { key: 'garden', name: 'Ruhani Bitki Bahçesi', reqRealm: 4, desc: 'Yıllık bedava Kan Otu (Sv.3+: Atılım Hapı!).' },
          { key: 'traps', name: 'Öldürücü Koruma Formasyonu', reqRealm: 5, desc: 'Her seviyede +%4 Savaş Savunması & +%4 Atılım Şansı.' },
          { key: 'pool', name: 'Ruhani Arınma Havuzu', reqRealm: 4, desc: 'İstediğinde 1 ayda Sağlık %100, Hap Zehri ve İç İblis arındır.' }
        ];
        const totalCaveLv = (G.cave.qiArray || 0) + (G.cave.garden || 0) + (G.cave.traps || 0) + (G.cave.pool || 0);
        const caveRank = totalCaveLv >= 12 ? 'Ölümsüz Ruh Sarayı' : totalCaveLv >= 8 ? 'Gök Bulut Malikânesi' : totalCaveLv >= 4 ? 'Yeşim Ruh Mağarası' : 'Taş Sığınak';
        const curForm = getActiveFormationObj();
        if (!Array.isArray(G.unlockedFormations)) G.unlockedFormations = [];
        caveGrid.innerHTML = `
          <div class="col-span-full relative rounded-2xl overflow-hidden border border-teal-500/50 shadow-xl">
            <img src="${ART.bgCaveInterior}" alt="Mağara Malikânesi İçi" class="w-full h-40 sm:h-48 object-cover object-center opacity-90" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#090c12] via-[#090c12]/35 to-transparent"></div>
            <span class="dao-mote w-2 h-2 bg-teal-300" style="left:18%;bottom:18%;animation-delay:0s"></span>
            <span class="dao-mote w-1.5 h-1.5 bg-amber-300" style="left:42%;bottom:24%;animation-delay:1.1s"></span>
            <span class="dao-mote w-2 h-2 bg-teal-200" style="left:68%;bottom:14%;animation-delay:2.2s"></span>
            <span class="dao-mote w-1.5 h-1.5 bg-amber-200" style="left:82%;bottom:26%;animation-delay:0.6s"></span>
            ${curForm ? `<div class="absolute right-3 top-2 w-24 h-24 sm:w-28 sm:h-28">${buildFormationSvg(curForm.color, 20)}</div>` : ''}
            <div class="absolute bottom-2.5 inset-x-3 flex flex-wrap items-end justify-between gap-2 text-xs">
              <div>
                <div class="font-xianxia text-sm font-bold text-teal-200 drop-shadow">⛰ ${caveRank}</div>
                <div class="text-[10px] text-slate-200/90">${G.cave.locationName || getLocationObj().name} ${curForm ? `· <span style="color:${curForm.color}" class="font-bold">✦ ${curForm.name} Aktif</span>` : '· Formasyon Kurulmadı'}</div>
              </div>
              ${(G.cave.pool || 0) > 0 ? `<button id="btn-cave-heal-pool" type="button" class="px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-[11px] shadow-lg transition">💧 Arınma Havuzu (1 Ay · Tam Şifa)</button>` : ''}
            </div>
          </div>
          <div class="col-span-full p-3 rounded-xl bg-[#0a0d14] border border-purple-500/35 space-y-2">
            <div class="flex items-center justify-between text-xs">
              <strong class="text-purple-200">✦ Formasyon Kurma &amp; Rün Çemberi</strong>
              <span class="text-[10px] text-amber-300">${curForm ? curForm.desc : 'Bir formasyon kurarak mağaranı ve savaş gücünü mühürle'}</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              ${FORMATION_CATALOG.map(f => {
                const owned = G.unlockedFormations.includes(f.id);
                const active = G.activeFormation === f.id;
                const lockedR = !owned && G.realmIdx < f.reqRealm;
                return `
                  <button type="button" data-form-id="${f.id}" ${lockedR ? 'disabled' : ''} class="p-2 rounded-lg border text-left transition text-[11px] ${active ? 'bg-purple-950/60 border-amber-400 text-amber-100' : owned ? 'bg-[#121622] border-teal-600/50 hover:border-teal-400 text-slate-200' : 'bg-[#0c0e14] border-slate-800 hover:border-purple-500/60 disabled:opacity-45 text-slate-300'}">
                    <div class="flex items-center justify-between gap-1 font-bold">
                      <span>${f.name}</span>
                      <span class="text-[9px] px-1.5 py-0.5 rounded ${active ? 'bg-amber-500 text-slate-950' : owned ? 'bg-teal-900 text-teal-200' : 'bg-slate-900 text-amber-300'}">${active ? 'AKTİF ✦' : owned ? 'Kur' : lockedR ? getRealmObj(f.reqRealm).name : `${f.cost} Taş`}</span>
                    </div>
                    <div class="text-[10px] text-slate-400 mt-0.5">${f.desc}</div>
                  </button>`;
              }).join('')}
            </div>
          </div>
        ` + caveMods.map(m => {
          const lv = G.cave[m.key] || 0;
          const cost = 35 + lv * 35;
          const lockedR = lv >= 2 && G.realmIdx < Math.max(m.reqRealm, lv * 4);
          return `
            <div class="p-3 rounded-xl bg-[#0c0e13] border border-slate-800 flex flex-col justify-between gap-2">
              <div>
                <div class="flex justify-between items-center text-xs font-bold"><span class="text-slate-100">${m.name}</span><span class="text-teal-300">Sv.${lv}/4</span></div>
                <p class="text-[10px] text-slate-400 mt-1">${m.desc}</p>
              </div>
              <button type="button" data-cave-up="${m.key}" ${lv >= 4 || lockedR ? 'disabled' : ''} class="w-full py-1.5 rounded-lg bg-slate-800 hover:bg-teal-600 hover:text-slate-950 disabled:opacity-40 text-[11px] font-semibold transition">
                ${lv >= 4 ? 'Azami Seviye' : lockedR ? `🔒 ${getRealmObj(Math.max(m.reqRealm, lv * 4)).name} Gerekli` : `Geliştir (${cost} Taş · 2 Ay)`}
              </button>
            </div>
          `;
        }).join('') + build2dGridHtml('cavePlots', 8, 'Mağara Konağı İçi');
        wire2dGridHandlers(caveGrid);
        const healBtn = document.getElementById('btn-cave-heal-pool');
        if (healBtn) healBtn.addEventListener('click', () => {
          advanceTime(1);
          const cut = 15 + (G.cave.pool || 1) * 8;
          G.health = 100;
          G.pillPoison = Math.max(0, G.pillPoison - cut);
          G.heartDemon = Math.max(0, G.heartDemon - Math.round(cut * 0.8));
          SoundFX.enlighten();
          showToast(`Arınma Havuzunda yenilendin: Sağlık %100, -%${cut} Hap Zehri, -%${Math.round(cut * 0.8)} İç İblis!`, 'success');
          renderAll();
        });
        caveGrid.querySelectorAll('button[data-form-id]').forEach(btn => btn.addEventListener('click', () => {
          const f = FORMATION_CATALOG.find(x => x.id === btn.dataset.formId);
          if (!f) return;
          if (!Array.isArray(G.unlockedFormations)) G.unlockedFormations = [];
          if (!G.unlockedFormations.includes(f.id)) {
            if (G.realmIdx < f.reqRealm) { showToast(`En az ${getRealmObj(f.reqRealm).name} gerekli!`, 'warn'); return; }
            ensureRichEconomyAndCosmetics();
            const hasRune = G.mats.runeStone > 0;
            const effCost = hasRune ? Math.round(f.cost * 0.5) : f.cost;
            if (G.stonesLow < effCost) { showToast(`${effCost} Alt Ruh Taşı${hasRune ? ' (+1 Rün Taşı)' : ''} gerekli!`, 'warn'); return; }
            G.stonesLow -= effCost;
            if (hasRune) G.mats.runeStone -= 1;
            advanceTime(1);
            G.unlockedFormations.push(f.id);
          }
          G.activeFormation = f.id;
          SoundFX.gong(); triggerFx('gold');
          showToast(`✦ ${f.name} kuruldu ve aktifleştirildi!`, 'success');
          renderAll();
        }));
        caveGrid.querySelectorAll('button[data-cave-up]').forEach(b => b.addEventListener('click', () => {
          const k = b.dataset.caveUp;
          const lv = G.cave[k] || 0;
          const cost = 35 + lv * 35;
          if (lv >= 4 || G.stonesLow < cost) { showToast(`Yetersiz Ruh Taşı (${cost} gerekli)!`, 'warn'); return; }
          G.stonesLow -= cost; advanceTime(2);
          G.cave[k] = lv + 1;
          SoundFX.enlighten();
          showToast(`Mağara Malikânesi tesisi Sv.${lv + 1} oldu!`, 'success');
          renderAll();
        }));
      }

      // Estate Servants Individual Multi-Task Panel (Up to 5 Servants, Independent Roles)
      const svPanel = document.getElementById('servants-panel');
      if (svPanel) {
        if (!G.servants) G.servants = { count: 0, role: 'herbs', roles: [] };
        const sv = G.servants;
        if (!Array.isArray(sv.roles) || sv.roles.length !== sv.count) {
          const defR = sv.role === 'defense' ? 'spy' : (sv.role || 'herbs');
          sv.roles = Array.from({ length: sv.count }, (_, idx) => (sv.roles && sv.roles[idx]) || defR);
        }
        const pTierSv = typeof getMajorRealmTier === 'function' ? getMajorRealmTier(G.realmIdx) : 1;
        const roleOpts = [
          { id: 'herbs', label: '🌿 Bahçe (+1 Ot/yıl)', cls: 'bg-emerald-600 text-slate-950 border-emerald-400' },
          { id: 'stones', label: `💎 Ticaret (+${10 + pTierSv * 10} Taş/yıl)`, cls: 'bg-amber-600 text-slate-950 border-amber-400' },
          { id: 'alchemy', label: '⚗ Simya (+1 Hap/yıl)', cls: 'bg-purple-600 text-white border-purple-400' },
          { id: 'spy', label: '👁 Casusluk (-Ödül)', cls: 'bg-teal-600 text-slate-950 border-teal-400' },
          { id: 'guard', label: '🛡 Muhafız (+%3 Güç)', cls: 'bg-rose-600 text-white border-rose-400' }
        ];
        svPanel.innerHTML = sv.count === 0
          ? `<div class="text-xs text-slate-500 p-3 rounded-xl bg-[#0c0e13] border border-slate-800">Henüz malikâne hizmetkarın yok (Maksimum 5). Her hizmetkara ayrı görev atayabilirsin.</div>`
          : `<div class="space-y-2">
              <div class="text-[11px] text-amber-200 font-bold">${sv.count} / 5 Hizmetkar — Her Birine Farklı Görev Ata:</div>
              ${sv.roles.map((curRole, idx) => `
                <div class="p-2.5 rounded-xl bg-[#0c0e13] border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span class="font-bold text-slate-200 shrink-0">Hizmetkar #${idx + 1}</span>
                  <div class="flex flex-wrap gap-1">
                    ${roleOpts.map(ro => `
                      <button type="button" data-sv-idx="${idx}" data-sv-role="${ro.id}" class="px-2 py-1 rounded-lg border text-[10px] transition ${curRole === ro.id ? `${ro.cls} font-bold` : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'}">${ro.label}</button>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>`;
        svPanel.querySelectorAll('button[data-sv-role]').forEach(b => b.addEventListener('click', () => {
          const i = Number(b.dataset.svIdx);
          G.servants.roles[i] = b.dataset.svRole;
          SoundFX.click();
          showToast(`Hizmetkar #${i + 1} görevi güncellendi.`, 'info');
          renderAll();
        }));
      }

      // Secret Realm cooldown check
      const srReady = (G.year - (G.lastSecretRealmYear || -5)) >= 5;
      const srBtn = document.getElementById('btn-enter-secret-realm');
      srBtn.disabled = !srReady || G.gameOver;
      srBtn.textContent = srReady ? 'Gizli Diyara Gir (6 Ay)' : `Tekrar Açılmasına ${5 - (G.year - G.lastSecretRealmYear)} Yıl`;
    }

    function evaluateTitles() {
      if (!G.titles) G.titles = [];
      const addT = t => { if (!G.titles.includes(t)) G.titles.push(t); };
      if (G.enlightenmentCount >= 3) addT('Dao Arayışçısı');
      if (G.heartDemon >= 50) addT('Kan İblisi');
      if (G.karma >= 30) addT('Göklerin Seçilmişi');
      if (G.realmIdx >= 10) addT('Temel Ustası');
      if (G.realmIdx >= 14) addT('Altın Çekirdek Lordu');
      if (G.realmIdx >= 23) addT('Ölümsüz Aziz');
    }

    function renderDaoTab() {
      evaluateTitles();
      // Karma badge
      const k = G.karma || 0;
      const kText = k >= 20 ? `Gök Lütfu (+${k})` : k <= -20 ? `Karmik Borç (${k})` : `Dengeli (${k})`;
      document.getElementById('karma-badge').textContent = `Karma: ${kText}`;

      // Dual Path: Body & Soul
      document.getElementById('dual-path-grid').innerHTML = `
        <div class="p-3.5 rounded-xl bg-[#0c0e13] border border-amber-700/40 flex items-center justify-between gap-2">
          <div>
            <div class="text-xs font-bold text-amber-200">Beden Gelişimi · Sv.${G.bodyLevel}</div>
            <div class="text-[11px] text-slate-400">Qi mühürlense bile saf fiziksel güç (+${(G.bodyLevel - 1) * 18} Güç).</div>
          </div>
          <button id="btn-train-body" type="button" class="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs shrink-0 transition">Geliştir (${12 * G.bodyLevel} Taş)</button>
        </div>
        <div class="p-3.5 rounded-xl bg-[#0c0e13] border border-purple-700/40 flex items-center justify-between gap-2">
          <div>
            <div class="text-xs font-bold text-purple-200">Ruh Gücü · Sv.${G.soulLevel}</div>
            <div class="text-[11px] text-slate-400">Ruhsal baskı ve İç İblis direnci (+${(G.soulLevel - 1) * 18} Güç).</div>
          </div>
          <button id="btn-train-soul" type="button" class="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shrink-0 transition">Geliştir (${12 * G.soulLevel} Taş)</button>
        </div>
      `;
      document.getElementById('btn-train-body').addEventListener('click', () => {
        const c = 12 * G.bodyLevel;
        if (G.stonesLow < c) { showToast(`${c} Alt Ruh Taşı gerekli!`, 'warn'); return; }
        G.stonesLow -= c; advanceTime(2); G.bodyLevel += 1;
        SoundFX.enlighten(); showToast(`Beden Gelişimi Sv.${G.bodyLevel} oldu!`, 'success'); renderAll();
      });
      document.getElementById('btn-train-soul').addEventListener('click', () => {
        const c = 12 * G.soulLevel;
        if (G.stonesLow < c) { showToast(`${c} Alt Ruh Taşı gerekli!`, 'warn'); return; }
        G.stonesLow -= c; advanceTime(2); G.soulLevel += 1; addHeartDemon(-5);
        SoundFX.enlighten(); showToast(`Ruh Gücü Sv.${G.soulLevel} oldu!`, 'success'); renderAll();
      });

      // Titles
      document.getElementById('titles-badges').innerHTML = G.titles.length
        ? G.titles.map(t => `<span class="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-950/70 border border-amber-500/50 text-amber-200 font-semibold">${t}</span>`).join('')
        : `<span class="text-[11px] text-slate-500">Henüz ünvan kazanılmadı.</span>`;

      // 8 Meridians — Unique Real Mechanics + 8/8 Full Set Bonus
      const merInfo = getMeridianTotalBonuses();
      document.getElementById('meridian-count-badge').textContent = merInfo.fullSet
        ? '8 / 8 TAM UYANIŞ ✦'
        : `${merInfo.count} / 8 Açık (+%${Math.round(merInfo.powerMult * 100)} Güç · +%${Math.round(merInfo.qiMult * 100)} Qi)`;
      const fullSetBanner = merInfo.fullSet
        ? `<div class="col-span-full p-2.5 rounded-xl bg-amber-950/40 border border-amber-500/60 text-[11px] text-amber-200 font-semibold">✦ Doğuştan Ölümsüz Beden Aktif: Tüm 8 meridyen birleşti! Ekstra +%25 Savaş Gücü, +%25 Qi Hızı ve +120 Yıl Ömür kazanıldı.</div>`
        : `<div class="col-span-full p-2 rounded-xl bg-[#0c0e13] border border-slate-800 text-[10px] text-slate-400">Her meridyen kalıcı ve benzersiz bir güç açar. <strong class="text-amber-300">8/8 Tam Birleşim</strong> ekstra +%25 Güç, +%25 Qi ve +120 Yıl Ömür verir.</div>`;
      document.getElementById('meridians-grid').innerHTML = fullSetBanner + MERIDIAN_DEFS.map((m, i) => {
        const opened = G.meridians[i];
        const lockedRealm = !opened && G.realmIdx < m.reqRealm;
        const reqName = getRealmObj(m.reqRealm).name;
        return `
          <button type="button" data-mer-idx="${i}" ${opened || lockedRealm ? 'disabled' : ''} class="p-2.5 rounded-xl border text-left transition ${opened ? 'bg-teal-950/45 border-teal-500/60 text-teal-200' : lockedRealm ? 'bg-[#0a0c10] border-slate-800/70 opacity-60 text-slate-400' : 'bg-[#0c0e13] border-slate-800 hover:border-teal-500/50 text-slate-200'}">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-bold">${m.name}</span>
              <span class="text-[9px] px-1.5 py-0.5 rounded ${opened ? 'bg-teal-900/70 text-teal-200' : 'bg-slate-900 text-amber-300'}">${opened ? '✓ Açık' : lockedRealm ? reqName : `${m.cost} Taş`}</span>
            </div>
            <div class="text-[10px] mt-1 ${opened ? 'text-teal-300' : 'text-slate-400'}">${m.desc}</div>
          </button>
        `;
      }).join('');
      document.getElementById('meridians-grid').querySelectorAll('button[data-mer-idx]').forEach(b => b.addEventListener('click', () => {
        const idx = Number(b.dataset.merIdx);
        const m = MERIDIAN_DEFS[idx];
        if (!m || G.meridians[idx]) return;
        if (G.realmIdx < m.reqRealm) { showToast(`${m.name} Meridyeni için en az ${getRealmObj(m.reqRealm).name} aşaması gerekli!`, 'warn'); return; }
        if (G.stonesLow < m.cost) { showToast(`${m.cost} Alt Ruh Taşı gerekli!`, 'warn'); return; }
        G.stonesLow -= m.cost;
        advanceTime(1);
        G.meridians[idx] = true;
        if (m.effect === 'law' && G.laws) {
          Object.keys(G.laws).forEach(k => { G.laws[k] = Math.min(100, (G.laws[k] || 0) + 5); });
        }
        if (m.effect === 'detox') G.pillPoison = Math.max(0, G.pillPoison - 12);
        const nowCount = G.meridians.filter(Boolean).length;
        SoundFX.gong();
        triggerFx('gold');
        showToast(nowCount >= 8 ? `✦ 8/8 TAM MERİDYEN BİRLEŞİMİ! Doğuştan Ölümsüz Beden uyandı!` : `${m.name} Meridyeni açıldı (${m.desc})!`, 'success');
        renderAll();
      }));

      // Bloodline
      const rAwLv = (G.root && G.root.awakenLv) ? G.root.awakenLv : 0;
      const rAwCost = Math.round((G.root && G.root.variantId === 'five_mixed' ? 50 : 75) * (rAwLv + 1));
      document.getElementById('bloodline-panel').innerHTML = `
        <div class="p-2.5 mb-2 rounded-xl bg-[#0e121b] border border-amber-500/40 space-y-1.5 text-xs">
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-amber-200">✦ Ruh Kökü Uyandırma (Sv.${rAwLv}/3)</span>
            <button id="btn-awaken-root" type="button" ${rAwLv >= 3 ? 'disabled' : ''} class="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-slate-950 font-bold text-[10px] transition">${rAwLv >= 3 ? 'Kadim Zirve' : `Uyandır (${rAwCost} Taş)`}</button>
          </div>
          <div class="text-[10px] text-teal-300">${G.root.rootName} · Qi x${G.root.qiMult.toFixed(2)} · Savaş +%${Math.round((G.root.combatBonus || 0) * 100)}</div>
          <div class="text-[10px] text-slate-400">${G.root.perkText || ''}</div>
        </div>
        ${(() => {
          ensureBloodlinesAndBeasts();
          const blTot = getBloodlineTotalBonuses();
          const maxActive = G.realmIdx >= 10 ? 2 : 1;
          const activeCount = G.bloodlines.filter(b => b.active).length;
          const ownedHtml = G.bloodlines.map((b, idx) => {
            const purCost = b.purity < 25 ? 25 : b.purity < 50 ? 45 : b.purity < 75 ? 80 : 125;
            const tierLbl = b.purity >= 100 ? 'Saf Atasal' : b.purity >= 75 ? 'Kadim Mühür' : b.purity >= 50 ? 'Soy Sıçraması' : b.purity >= 25 ? 'Uyanmış' : 'Uyuyan';
            return `
              <div class="p-2.5 rounded-xl bg-[#0c0e13] border ${b.active ? 'border-rose-500/60' : 'border-slate-800'} space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <div class="text-xs font-bold ${b.active ? 'text-rose-200' : 'text-slate-300'}">${b.name} <span class="text-[10px] text-amber-300">(${tierLbl})</span></div>
                  <button type="button" data-toggle-bl="${idx}" class="text-[10px] px-2 py-0.5 rounded ${b.active ? 'bg-rose-700 text-white' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'} font-semibold transition">${b.active ? 'Aktif ✓' : 'Aktif Et'}</button>
                </div>
                <div class="text-[10px] text-slate-400">Saflık: <strong class="text-amber-300">%${b.purity}/100</strong> · Güç: <strong class="text-rose-300">+%${Math.round((b.powerMax || 0.4) * b.purity)}</strong> · Qi: <strong class="text-teal-300">+%${Math.round((b.qiMax || 0.2) * b.purity)}</strong></div>
                <div class="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden"><div class="h-full bg-gradient-to-r from-rose-600 to-amber-400" style="width:${b.purity}%"></div></div>
                <button type="button" data-purify-bl="${idx}" ${b.purity >= 100 ? 'disabled' : ''} class="w-full py-1.5 rounded-lg bg-rose-900/80 hover:bg-rose-700 disabled:opacity-40 text-white text-[11px] font-semibold transition">${b.purity >= 100 ? '✓ %100 Saf Atasal Kan' : `Kanı Arıt (${purCost} Taş → +%15 · Aşama Ödüllü)`}</button>
              </div>
            `;
          }).join('');
          const avail = BLOODLINE_CATALOG.filter(c => !G.bloodlines.some(o => o.id === c.id));
          const shopHtml = avail.length ? `
            <details class="p-2.5 rounded-xl bg-[#0a0c12] border border-slate-800">
              <summary class="text-[11px] font-bold text-amber-300 cursor-pointer">🩸 Yeni Kadim Kan Bağı Özü Edin (${avail.length} Farklı Soy)</summary>
              <div class="mt-2 space-y-2">
                ${avail.map(c => {
                  const locked = G.realmIdx < c.reqRealm;
                  const costTxt = c.costMid > 0 ? `${c.costMid} Orta Taş` : `${c.costLow} Alt Taş`;
                  return `
                    <div class="p-2 rounded-lg bg-[#11131a] border border-slate-800 flex items-center justify-between gap-2">
                      <div>
                        <div class="text-[11px] font-bold text-rose-200">${c.name}</div>
                        <div class="text-[10px] text-slate-400">${c.desc}</div>
                      </div>
                      <button type="button" data-acquire-bl="${c.id}" ${locked ? 'disabled' : ''} class="shrink-0 px-2.5 py-1.5 rounded-lg ${locked ? 'bg-slate-800 text-slate-500' : 'bg-amber-600 hover:bg-amber-500 text-slate-950'} font-bold text-[10px] transition">${locked ? getRealmObj(c.reqRealm).name : `Özümse (${costTxt})`}</button>
                    </div>
                  `;
                }).join('')}
              </div>
            </details>` : '';
          return `
            <div class="text-[11px] text-slate-300 flex items-center justify-between">
              <span>Aktif Kan Bağı: <strong class="text-rose-300">${activeCount}/${maxActive}</strong> ${maxActive === 1 ? '(Temel İnşasında Çift Kan Sentezi açılır)' : '(✦ Çift Kan Sentezi Açık)'}</span>
              <span class="text-amber-300 font-bold">Toplam +%${Math.round(blTot.powerMult * 100)} Güç</span>
            </div>
            <div class="space-y-2">${ownedHtml}</div>
            ${shopHtml}
          `;
        })()}
      `;
      const awBtn = document.getElementById('btn-awaken-root');
      if (awBtn) {
        awBtn.addEventListener('click', () => {
          const lv = G.root.awakenLv || 0;
          if (lv >= 3) return;
          const cost = Math.round((G.root.variantId === 'five_mixed' ? 50 : 75) * (lv + 1));
          if (G.stonesLow < cost) { showToast(`Ruh Kökü Uyandırma için ${cost} Alt Ruh Taşı gerekli!`, 'warn'); return; }
          G.stonesLow -= cost;
          advanceTime(3);
          G.root.awakenLv = lv + 1;
          const chaosBoost = G.root.variantId === 'broken_chaos' ? 2 : 1;
          G.root.qiMult = +(G.root.qiMult + 0.16 * chaosBoost).toFixed(2);
          G.root.btBonus = (G.root.btBonus || 0) + 5 * chaosBoost;
          G.root.combatBonus = +((G.root.combatBonus || 0) + 0.08 * chaosBoost).toFixed(2);
          SoundFX.gong();
          triggerFx('gold');
          showToast(`✦ ${G.root.rootName} Sv.${G.root.awakenLv} uyanışına ulaştı! Qi ve savaş gücü kalıcı arttı!`, 'success');
          renderAll();
        });
      }
      document.querySelectorAll('button[data-purify-bl]').forEach(btn => btn.addEventListener('click', () => {
        ensureBloodlinesAndBeasts();
        const b = G.bloodlines[Number(btn.dataset.purifyBl)];
        if (!b || b.purity >= 100) return;
        const purCost = b.purity < 25 ? 25 : b.purity < 50 ? 45 : b.purity < 75 ? 80 : 125;
        if (G.stonesLow < purCost) { showToast(`Kan arıtma için ${purCost} Alt Ruh Taşı gerekli!`, 'warn'); return; }
        G.stonesLow -= purCost;
        advanceTime(2);
        const prev = b.purity;
        ensureRichEconomyAndCosmetics();
        const usedEssence = G.mats.bloodEssence > 0;
        if (usedEssence) G.mats.bloodEssence -= 1;
        b.purity = Math.min(100, b.purity + (usedEssence ? 25 : 15));
        let milestoneMsg = '';
        if (prev < 50 && b.purity >= 50) { G.bodyLevel += 1; G.soulLevel += 1; milestoneMsg = ' · Soy Sıçraması (+1 Beden & Ruh)!'; }
        else if (prev < 75 && b.purity >= 75 && b.lawKey && G.laws) { G.laws[b.lawKey] = Math.min(100, (G.laws[b.lawKey] || 0) + 12); milestoneMsg = ' · Kadim Mühür (Dao Yasası +%12)!'; }
        else if (prev < 100 && b.purity >= 100) {
          if (!G.titles.includes(`${b.name} Varisi`)) G.titles.push(`${b.name} Varisi`);
          milestoneMsg = ' · ✦ SAF ATASAL KAN TAMAMLANDI!';
        }
        ensureBloodlinesAndBeasts();
        SoundFX.gong();
        triggerFx('gold');
        showToast(`${b.name} saflığı %${b.purity} oldu${milestoneMsg}`, 'success');
        renderAll();
      }));
      document.querySelectorAll('button[data-toggle-bl]').forEach(btn => btn.addEventListener('click', () => {
        ensureBloodlinesAndBeasts();
        const idx = Number(btn.dataset.toggleBl);
        const b = G.bloodlines[idx];
        if (!b) return;
        const maxActive = G.realmIdx >= 10 ? 2 : 1;
        if (b.active) {
          if (G.bloodlines.filter(x => x.active).length <= 1) { showToast('En az 1 kan bağı aktif kalmalı!', 'warn'); return; }
          b.active = false;
        } else {
          const curAct = G.bloodlines.filter(x => x.active);
          if (curAct.length >= maxActive) curAct[curAct.length - 1].active = false;
          b.active = true;
        }
        ensureBloodlinesAndBeasts();
        SoundFX.click();
        renderAll();
      }));
      document.querySelectorAll('button[data-acquire-bl]').forEach(btn => btn.addEventListener('click', () => {
        ensureBloodlinesAndBeasts();
        const cat = BLOODLINE_CATALOG.find(c => c.id === btn.dataset.acquireBl);
        if (!cat) return;
        if (G.realmIdx < cat.reqRealm) { showToast(`Bu kan bağını özümsemek için en az ${getRealmObj(cat.reqRealm).name} aşaması gerekli!`, 'warn'); return; }
        if (cat.costMid > 0) {
          if (G.stonesMid < cat.costMid) { showToast(`${cat.costMid} Orta Ruh Taşı gerekli!`, 'warn'); return; }
          G.stonesMid -= cat.costMid;
        } else {
          if (G.stonesLow < cat.costLow) { showToast(`${cat.costLow} Alt Ruh Taşı gerekli!`, 'warn'); return; }
          G.stonesLow -= cat.costLow;
        }
        advanceTime(3);
        const maxActive = G.realmIdx >= 10 ? 2 : 1;
        const canAutoAct = G.bloodlines.filter(x => x.active).length < maxActive;
        G.bloodlines.push({
          id: cat.id, name: cat.name, purity: 15,
          powerMax: cat.powerMax, qiMax: cat.qiMax, lifespanBonus: cat.lifespanBonus,
          lawKey: cat.lawKey, demonToPower: !!cat.demonToPower, active: canAutoAct
        });
        ensureBloodlinesAndBeasts();
        SoundFX.gong();
        triggerFx('gold');
        showToast(`🩸 ${cat.name} başarıyla özümsendi!`, 'success');
        renderAll();
      }));

      // Dao Laws & Ability Mechanics Engine Panel
      const lawDefs = [
        { k: 'space', n: 'Uzay Yasası', abId: 'space_teleport' },
        { k: 'time', n: 'Zaman Yasası', abId: 'time_dilation' },
        { k: 'sword', n: 'Kılıç Yasası', abId: 'sword_intent' },
        { k: 'fire', n: 'Ateş Yasası', abId: 'fire_purify' },
        { k: 'lifeDeath', n: 'Yaşam & Ölüm', abId: 'life_death_revive' }
      ];
      document.getElementById('laws-panel').innerHTML = lawDefs.map(l => {
        const ab = DAO_ABILITY_ENGINE.abilities.find(a => a.id === l.abId);
        const tier = DAO_ABILITY_ENGINE.getTier(l.abId);
        const badgeCls = tier === 2 ? 'bg-amber-500/20 text-amber-200 border-amber-400/50' : tier === 1 ? 'bg-teal-500/20 text-teal-200 border-teal-400/50' : 'bg-slate-800 text-slate-400 border-slate-700';
        const badgeTxt = tier === 2 ? 'Yüce Sv.2' : tier === 1 ? 'Aktif Sv.1' : `Kilitli (%${ab.tier1Req})`;
        const desc = tier === 2 ? ab.desc2 : ab.desc1;
        return `
          <div class="p-2.5 rounded-lg bg-[#0c0e13] border ${tier > 0 ? 'border-purple-500/40' : 'border-slate-800'} space-y-1.5">
            <div class="flex items-center justify-between gap-2 text-xs">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-slate-100 font-semibold">${l.n}: <strong class="text-purple-300">%${G.laws[l.k] || 0}</strong></span>
                <span class="text-[9px] px-1.5 py-0.5 rounded border ${badgeCls} font-bold">${ab.name} · ${badgeTxt}</span>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                ${(l.k === 'fire' && tier > 0) ? `<button type="button" id="btn-fire-purify-now" class="px-2 py-0.5 rounded bg-amber-600 hover:bg-amber-500 text-slate-950 text-[10px] font-bold">🔥 Arın (6 Taş)</button>` : ''}
                <button type="button" data-law-k="${l.k}" class="px-2 py-0.5 rounded bg-purple-900/70 hover:bg-purple-600 text-purple-100 text-[10px] font-semibold">Kavrayış (15 Taş)</button>
              </div>
            </div>
            <div class="text-[10px] ${tier > 0 ? 'text-teal-200/90' : 'text-slate-500'}">${desc}</div>
          </div>
        `;
      }).join('');
      const fpBtn = document.getElementById('btn-fire-purify-now');
      if (fpBtn) fpBtn.addEventListener('click', () => DAO_ABILITY_ENGINE.activateFirePurify());
      document.getElementById('laws-panel').querySelectorAll('button[data-law-k]').forEach(b => b.addEventListener('click', () => {
        const k = b.dataset.lawK;
        if (G.stonesLow < 15) { showToast('15 Alt Ruh Taşı gerekli!', 'warn'); return; }
        const lawGain = 10 + Math.max(0, Math.floor((getAttr('qiAffinity') - 5) / 2));
        G.stonesLow -= 15; advanceTime(2); G.laws[k] = Math.min(100, (G.laws[k] || 0) + lawGain);
        SoundFX.enlighten(); showToast(`Doğa yasası kavrayışın %${lawGain} arttı!`, 'success'); refreshActiveSceneIfSafe(); renderAll();
      }));
    }

    const COSMETIC_CATALOG = {
      robes: [
        { id: 'default_robe', name: 'Sade Gezgin Cüppesi', desc: 'Kimsiz bir gelişimcinin mütevazı kıyafeti.', border: '#f59e0b', check: () => true, reqTxt: 'Başlangıç' },
        { id: 'jade_immortal', name: 'Beyaz Yeşim Ölümsüz Cüppesi', desc: 'Temel İnşasına ulaşan seçkin ustaların zarif yeşim cüppesi.', border: '#2dd4bf', check: () => G.realmIdx >= 10, reqTxt: 'Temel İnşası (Aşama ≥ 10)' },
        { id: 'dark_moon_cloak', name: 'Karanlık Ay Pelerini', desc: 'Gizli Alem fatihlerinin giydiği yıldız işlemeli karanlık pelerin.', border: '#c084fc', check: () => (G.secretRealmsCleared || 0) >= 1, reqTxt: '1 Gizli Alem Seferi Tamamla' },
        { id: 'golden_dragon_armor', name: 'Altın Ejderha İmparator Zırhı', desc: 'Altın Çekirdek ve Tarikat Kurucularına yakışan destansı zırh.', border: '#fde047', check: () => G.realmIdx >= 14 || (G.sect && G.sect.id === 'custom'), reqTxt: 'Altın Çekirdek veya Tarikat Kur' }
      ],
      auras: [
        { id: 'teal_qi', name: 'Saf Yeşim Aurası', color: '#2dd4bf', check: () => true, reqTxt: 'Başlangıç' },
        { id: 'crimson_phoenix', name: 'Kızıl Anka Alevi', color: '#fb7185', check: () => (G.laws && G.laws.fire >= 20) || (G.bloodline && G.bloodline.purity >= 75), reqTxt: 'Ateş Yasası %20 veya Kan Saflığı %75' },
        { id: 'void_purple', name: 'Boşluk Yıldırımı', color: '#c084fc', check: () => (G.meridians || []).filter(Boolean).length >= 6, reqTxt: 'En az 6 Meridyen Aç' },
        { id: 'celestial_gold', name: 'Ebedi Altın Gök Aurası', color: '#fde047', check: () => (G.meridians || []).filter(Boolean).length >= 8 || G.realmIdx >= 18, reqTxt: '8/8 Meridyen veya Ruh Bebek' }
      ],
      slashes: [
        { id: 'gold_slash', name: 'Altın Kılıç İzi', color: '#fde047', check: () => true, reqTxt: 'Başlangıç' },
        { id: 'blood_moon_slash', name: 'Kanlı Ay Kesiği', color: '#f43f5e', check: () => (G.karma || 0) <= -30 || (G.laws && G.laws.lifeDeath >= 15), reqTxt: 'Karma ≤ -30 veya Yaşam&Ölüm %15' },
        { id: 'frost_lotus_slash', name: 'Buz Nilüferi Kesiği', color: '#38bdf8', check: () => (G.laws && G.laws.sword >= 25), reqTxt: 'Kılıç Yasası ≥ %25' }
      ]
    };

    const SECRET_REALMS_CATALOG = [
      { id: 'sr_jade_valley', name: 'Yeşim Bulut Miras Vadisi', minRealm: 4, maxRealm: 9, cooldown: 10, reqTxt: 'Qi 4–9. Katman (10 Yılda Bir)', lawKey: 'sword', desc: 'Erken aşama dahileri için kadim miras vadisi. Büyük Qi sıçraması, Canavar Çekirdeği ve Rün Taşı barındırır.' },
      { id: 'sr_flame_tomb', name: 'Kızıl Alev Simya Mezarı', minRealm: 10, maxRealm: 13, cooldown: 12, reqTxt: 'Temel İnşası (12 Yılda Bir)', lawKey: 'fire', desc: 'Kadim simya üstadının mühürlü mezarı. Kadim Kan Özü, Ateş Yasası +%20 ve nadir iksirler sunar.' },
      { id: 'sr_sword_grave', name: 'Kırık Gök Kılıç Mezarlığı', minRealm: 14, maxRealm: 17, cooldown: 15, reqTxt: 'Altın Çekirdek (15 Yılda Bir)', lawKey: 'sword', desc: 'Binlerce kırık ölümsüz kılıcın gömülü olduğu yasak diyar. Kılıç Yasası +%25 ve Yüksek Ruh Taşı kazandırır.' },
      { id: 'sr_star_vault', name: 'Ebedi Yıldız Hazinesi', minRealm: 18, maxRealm: 23, cooldown: 20, reqTxt: 'Ruh Bebek+ (20 Yılda Bir)', lawKey: 'space', desc: 'Yıldız Denizindeki en yüce gizli alem. Ölümsüzlük Yolu için devasa Qi, Uzay/Zaman Yasası ve Yüksek Taş verir.' }
    ];

    function ensureRichEconomyAndCosmetics() {
      if (!G) return;
      if (!G.mats) G.mats = { beastCore: 0, runeStone: 0, bloodEssence: 0, stonesHigh: 0 };
      if (!G.cosmetics) G.cosmetics = { robe: 'default_robe', aura: 'teal_qi', slash: 'gold_slash' };
      if (!G.secretRealmLast) G.secretRealmLast = {};
    }

    function getActiveCosmeticColors() {
      ensureRichEconomyAndCosmetics();
      const r = COSMETIC_CATALOG.robes.find(x => x.id === G.cosmetics.robe) || COSMETIC_CATALOG.robes[0];
      const a = COSMETIC_CATALOG.auras.find(x => x.id === G.cosmetics.aura) || COSMETIC_CATALOG.auras[0];
      const s = COSMETIC_CATALOG.slashes.find(x => x.id === G.cosmetics.slash) || COSMETIC_CATALOG.slashes[0];
      return { robe: r, aura: a, slash: s };
    }

    function openCosmeticsModal() {
      if (!G) return;
      ensureRichEconomyAndCosmetics();
      const body = document.getElementById('cosmetics-modal-body');
      const renderCat = (title, key, list) => `
        <div class="space-y-1.5">
          <div class="font-bold text-amber-200">${title}</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${list.map(item => {
              const unlocked = item.check();
              const equipped = G.cosmetics[key] === item.id;
              return `
                <button type="button" data-cos-cat="${key}" data-cos-id="${item.id}" ${unlocked ? '' : 'disabled'} class="p-2.5 rounded-xl border text-left transition ${equipped ? 'bg-amber-950/50 border-amber-400 text-amber-100' : unlocked ? 'bg-[#141824] border-slate-700 hover:border-teal-400 text-slate-200' : 'bg-[#0b0d12] border-slate-800/70 opacity-55 text-slate-500'}">
                  <div class="flex items-center justify-between gap-1 font-bold">
                    <span>${item.name}</span>
                    <span class="text-[9px] px-1.5 py-0.5 rounded ${equipped ? 'bg-amber-500 text-slate-950' : unlocked ? 'bg-teal-900 text-teal-200' : 'bg-slate-900 text-slate-400'}">${equipped ? 'AKTİF ✦' : unlocked ? 'Kuşan' : '🔒 Kilitli'}</span>
                  </div>
                  <div class="text-[10px] mt-0.5 ${unlocked ? 'text-slate-300' : 'text-rose-300/80'}">${unlocked ? (item.desc || 'Prestij ödülü açık.') : `Şart: ${item.reqTxt}`}</div>
                </button>`;
            }).join('')}
          </div>
        </div>`;
      const barterHtml = `
        <div class="pt-2 border-t border-slate-800 space-y-2">
          <div class="flex items-center justify-between">
            <span class="font-bold text-teal-200">⚖ Kadim Malzeme Takası (Taşsız Barter)</span>
            <span class="text-[10px] text-amber-300">Çekirdek: ${G.mats.beastCore} · Rün: ${G.mats.runeStone} · Kan Özü: ${G.mats.bloodEssence}</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button type="button" data-barter="core_to_bt" class="p-2 rounded-xl bg-[#141824] border border-slate-700 hover:border-amber-400 text-left transition">
              <div class="font-bold text-amber-200">2 Çekirdek → 1 Atılım Hapı</div>
              <div class="text-[10px] text-slate-400">Simyacı loncası takası</div>
            </button>
            <button type="button" data-barter="rune_to_soul" class="p-2 rounded-xl bg-[#141824] border border-slate-700 hover:border-purple-400 text-left transition">
              <div class="font-bold text-purple-200">2 Rün Taşı → 1 Ruh Özü</div>
              <div class="text-[10px] text-slate-400">Karanlık pazar takası</div>
            </button>
            <button type="button" data-barter="core_to_mid" class="p-2 rounded-xl bg-[#141824] border border-slate-700 hover:border-teal-400 text-left transition">
              <div class="font-bold text-teal-200">3 Çekirdek → 1 Orta Taş</div>
              <div class="text-[10px] text-slate-400">Yüksek aşama takası</div>
            </button>
          </div>
        </div>`;
      body.innerHTML = renderCat('👘 Cüppe & Portre Çerçevesi', 'robe', COSMETIC_CATALOG.robes)
        + renderCat('✨ Qi Aura Rengi', 'aura', COSMETIC_CATALOG.auras)
        + renderCat('⚔ Savaş Kesiği Teması', 'slash', COSMETIC_CATALOG.slashes)
        + barterHtml;
      body.querySelectorAll('button[data-barter]').forEach(btn => btn.addEventListener('click', () => {
        const b = btn.dataset.barter;
        if (b === 'core_to_bt') {
          if (G.mats.beastCore < 2) { showToast('2 Canavar Çekirdeği gerekli!', 'warn'); return; }
          G.mats.beastCore -= 2; addInventory('bt_pill', 1);
          showToast('⚖ Takas tamamlandı: +1 Atılım Hapı!', 'success');
        } else if (b === 'rune_to_soul') {
          if (G.mats.runeStone < 2) { showToast('2 Rün Taşı gerekli!', 'warn'); return; }
          G.mats.runeStone -= 2; G.soulEssence = (G.soulEssence || 0) + 1;
          showToast('⚖ Takas tamamlandı: +1 Ruh Özü!', 'success');
        } else if (b === 'core_to_mid') {
          if (G.mats.beastCore < 3) { showToast('3 Canavar Çekirdeği gerekli!', 'warn'); return; }
          G.mats.beastCore -= 3; G.stonesMid += 1;
          showToast('⚖ Takas tamamlandı: +1 Orta Ruh Taşı!', 'success');
        }
        SoundFX.enlighten(); openCosmeticsModal(); renderAll();
      }));
      body.querySelectorAll('button[data-cos-id]').forEach(btn => btn.addEventListener('click', () => {
        G.cosmetics[btn.dataset.cosCat] = btn.dataset.cosId;
        SoundFX.enlighten();
        showToast('👑 Kozmetik görünümün güncellendi!', 'success');
        openCosmeticsModal();
        renderAll();
      }));
      document.getElementById('modal-cosmetics').classList.remove('hidden');
      lucide.createIcons();
    }

    function renderDaoCompass() {
      const bar = document.getElementById('dao-compass-bar');
      if (!bar || !G) return;
      ensureRichEconomyAndCosmetics();
      const tips = [];
      if (G.health <= 35) tips.push({ icon: '🩸', text: `Sağlığın kritik (%${G.health})! Şifa veya Mağara Arınma Havuzuna git.`, tab: 'sect' });
      else if (G.pillPoison >= 55 || G.heartDemon >= 55) tips.push({ icon: '⚠', text: 'Hap Zehri / İç İblis çok yüksek! Arınma yapmadan atılım riskli.', tab: 'cultivate' });
      if (G.qiProgress >= 100) tips.push({ icon: '⚡', text: `Qi doldu (%${G.qiProgress})! İnzivaya gitmeden hemen Sahnede Alem Kırabilirsin.`, tab: 'scene' });
      if (Array.isArray(G.beasts) && G.beasts.some(b => b.xp >= 100 && b.stageIdx < 4)) tips.push({ icon: '🐉', text: 'Ruhani Canavarın 100 XP oldu — Evrimleştirme hazır!', tab: 'assets' });
      if (G.realmIdx >= 3 && (!G.cave || !G.cave.claimed)) tips.push({ icon: '⛰', text: 'Qi 3+ oldun: Artık kendi Mağara Malikâneni ve 2D inşa haritanı açabilirsin.', tab: 'sect' });
      if (G.realmIdx >= 10 && !G.sect) tips.push({ icon: '🏛', text: 'Temel İnşasına ulaştın! Artık kendi Tarikatını kurabilirsin.', tab: 'sect' });
      const openSr = SECRET_REALMS_CATALOG.find(sr => G.realmIdx >= sr.minRealm && G.realmIdx <= sr.maxRealm && (G.year - (G.secretRealmLast[sr.id] || -99)) >= sr.cooldown);
      if (openSr) tips.push({ icon: '🌌', text: `${openSr.name} boyut kapısı açık! Büyük fırsat için sefere çık.`, tab: 'sect' });
      if (tips.length === 0) tips.push({ icon: '🧭', text: 'Yolun açık: Canlı AI sahnelerinde ilerle, haritadan yeni bölgeler keşfet veya meslek/meridyen geliştir.', tab: 'travel' });

      const expertOn = safeStorageGet('karanlik_dao_expert_ui') === '1';
      // Progressive Disclosure: Gently hide advanced tabs (Assets & Ancient Races) at Mortal/Qi 1-2 unless Expert Mode is ON
      document.querySelectorAll('.game-tab-btn').forEach(tb => {
        const tId = tb.dataset.tab;
        const hideEarly = !expertOn && G.realmIdx < 3 && (tId === 'assets' || tId === 'races');
        tb.classList.toggle('hidden', hideEarly);
        tb.classList.add('relative');
        const oldDot = tb.querySelector('.tab-act-dot');
        if (oldDot) oldDot.remove();
        let hasAct = false;
        if (tId === 'cultivate' && G.qiProgress >= 100) hasAct = true;
        if (tId === 'assets' && Array.isArray(G.beasts) && G.beasts.some(b => b.xp >= 100 && b.stageIdx < 4)) hasAct = true;
        if (tId === 'sect' && openSr) hasAct = true;
        if (hasAct) {
          const dot = document.createElement('span');
          dot.className = 'tab-act-dot absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-400 animate-pulse';
          tb.appendChild(dot);
        }
      });

      const shown = tips.slice(0, 2);
      bar.innerHTML = `
        <div class="flex flex-wrap items-center gap-2 min-w-0 flex-1">
          <span class="px-2 py-0.5 rounded bg-teal-950 border border-teal-500/50 text-teal-200 text-[10px] font-bold uppercase shrink-0">🧭 Dao Pusulası</span>
          ${shown.map(t => `<span class="text-slate-200 text-[11px]">${t.icon} ${t.text}</span>`).join('<span class="text-slate-600 hidden sm:inline">•</span>')}
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button id="btn-toggle-expert-ui" type="button" title="Erken aşamada gizlenen gelişmiş sekmeleri aç/kapat" class="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-semibold transition">${expertOn ? 'Uzman: Açık' : 'Sade Mod'}</button>
          <button type="button" data-compass-tab="${shown[0].tab}" class="px-2.5 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-[10px] transition">Oraya Git →</button>
        </div>
      `;
      bar.querySelector('button[data-compass-tab]').addEventListener('click', (e) => {
        switchTab(e.currentTarget.dataset.compassTab);
      });
      document.getElementById('btn-toggle-expert-ui').addEventListener('click', () => {
        safeStorageSet('karanlik_dao_expert_ui', expertOn ? '0' : '1');
        SoundFX.click();
        renderDaoCompass();
      });
    }

    function renderSecretRealmsGrid() {
      const grid = document.getElementById('secret-realms-grid');
      if (!grid || !G) return;
      ensureRichEconomyAndCosmetics();
      grid.innerHTML = SECRET_REALMS_CATALOG.map(sr => {
        const lastY = G.secretRealmLast[sr.id] || -99;
        const yearsLeft = Math.max(0, sr.cooldown - (G.year - lastY));
        const tooLow = G.realmIdx < sr.minRealm;
        const tooHigh = G.realmIdx > sr.maxRealm;
        const ready = !tooLow && !tooHigh && yearsLeft === 0;
        return `
          <div class="p-3 rounded-xl bg-[#0c0e14] border ${ready ? 'border-purple-500/60' : 'border-slate-800'} flex flex-col justify-between gap-2">
            <div>
              <div class="flex items-center justify-between gap-1">
                <span class="font-bold text-purple-200">${sr.name}</span>
                <span class="text-[9px] px-1.5 py-0.5 rounded ${ready ? 'bg-teal-900 text-teal-200' : 'bg-slate-900 text-amber-300'}">${ready ? 'AÇIK ✦' : tooHigh ? 'Bariyer Reddi' : tooLow ? 'Kilitli' : `${yearsLeft} Yıl`}</span>
              </div>
              <div class="text-[10px] text-amber-300 mt-0.5">${sr.reqTxt}</div>
              <p class="text-[10px] text-slate-400 mt-1">${sr.desc}</p>
            </div>
            <button type="button" data-enter-sr="${sr.id}" ${ready ? '' : 'disabled'} class="w-full py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white font-bold text-[11px] transition">
              ${tooHigh ? 'Aşaman Çok Yüksek (Giriş Reddi)' : tooLow ? `En Az ${getRealmObj(sr.minRealm).name} Gerekli` : yearsLeft > 0 ? `Tekrar Açılmasına ${yearsLeft} Yıl` : '🌌 Gizli Aleme Gir (6 Ay · Büyük Fırsat)'}
            </button>
          </div>`;
      }).join('');

      grid.querySelectorAll('button[data-enter-sr]').forEach(btn => btn.addEventListener('click', () => {
        const sr = SECRET_REALMS_CATALOG.find(x => x.id === btn.dataset.enterSr);
        if (!sr || G.gameOver) return;
        G.secretRealmLast[sr.id] = G.year;
        G.secretRealmsCleared = (G.secretRealmsCleared || 0) + 1;
        advanceTime(6);
        const luck = getAttr('luck');
        const comp = getAttr('comprehension');
        const luckRoll = rand(1, 100) + (luck - 5) * 6 + (comp - 5) * 3;
        const tierMult = sr.minRealm >= 18 ? 4 : sr.minRealm >= 14 ? 3 : sr.minRealm >= 10 ? 2 : 1;
        const qiGain = addQiProgress(luckRoll >= 75 ? 95 : 55);
        G.mats.beastCore += tierMult;
        G.mats.runeStone += tierMult;
        let bigNote = `+${tierMult} Canavar Çekirdeği, +${tierMult} Rün Taşı, +%${qiGain} Qi`;
        if (luckRoll >= 75) {
          G.mats.bloodEssence += 1;
          if (sr.minRealm >= 14) G.mats.stonesHigh += 1;
          else G.stonesMid += tierMult;
          if (G.laws && sr.lawKey) G.laws[sr.lawKey] = Math.min(100, (G.laws[sr.lawKey] || 0) + 20);
          bigNote += ', +1 Kadim Kan Özü, Yasa +%20 (EFSANEVİ MİRAS!)';
        } else {
          G.stonesLow += 60 * tierMult;
          bigNote += `, +${60 * tierMult} Alt Taş`;
        }
        if (Array.isArray(G.aiMemory)) G.aiMemory.push(`[Yıl ${G.year}] ${sr.name} Gizli Alemine girip büyük fırsat kazandı (${bigNote}).`);
        G.chronicle.unshift({
          turn: G.turn, time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
          title: `🌌 Gizli Alem Seferi: ${sr.name}`,
          text: `${sr.name} derinliklerindeki kadim sınavı aşıp efsanevi kaynaklar ve kavrayış elde ettin! (${bigNote})`,
          deltas: ['Gizli Alem', bigNote]
        });
        SoundFX.gong(); triggerFx('gold');
        showToast(`🌌 ${sr.name} tamamlandı! ${bigNote}`, 'success');
        renderAll();
        if (LIVE_AI_ENABLED) {
          switchTab('scene');
          generateLiveAiScene(`Az önce on yılda bir açılan ${sr.name} Gizli Alemine girdim ve içeriden büyük bir miras (${bigNote}) ile çıktım; diğer tarikat dahilerinin tepkisini ve dışarıdaki gerilimi yaz.`);
        }
      }));
    }

    const PLOT_2D_DEFS = [
      { id: 'herb_field', icon: '🌿', name: 'Ruhani Bitki Tarlası', cost: 30, desc: 'Yıllık +1 Kan Otu & +%3 Qi', qi: 0.03, pow: 0 },
      { id: 'alchemy_oven', icon: '⚗️', name: 'Simya Ocağı', cost: 45, desc: 'Yıllık +1 Qi Hapı & +%2 Qi', qi: 0.02, pow: 0 },
      { id: 'sword_stele', icon: '⚔️', name: 'Kılıç Dikilitaşı', cost: 50, desc: '+%5 Savaş Gücü', qi: 0, pow: 0.05 },
      { id: 'spirit_spring', icon: '💧', name: 'Ruhani Pınar', cost: 40, desc: '+%6 Kalıcı Qi Hızı', qi: 0.06, pow: 0 },
      { id: 'formation_core', icon: '🌀', name: 'Formasyon Çekirdeği', cost: 60, desc: '+%4 Qi & +%4 Savaş Gücü', qi: 0.04, pow: 0.04 },
      { id: 'beast_nest', icon: '🐉', name: 'Canavar Yuvası', cost: 55, desc: '+%5 Güç & Pet XP Hızı', qi: 0, pow: 0.05 }
    ];

    function get2dPlotsBonuses() {
      if (!G) return { qi: 0, pow: 0 };
      const all = [...(G.cavePlots || []), ...(G.pwPlots || [])].filter(Boolean);
      let qi = 0, pow = 0;
      all.forEach(pid => {
        const d = PLOT_2D_DEFS.find(x => x.id === pid);
        if (d) { qi += d.qi; pow += d.pow; }
      });
      return { qi: Math.min(0.6, qi), pow: Math.min(0.6, pow) };
    }

    function build2dGridHtml(storageKey, maxSlots, titleText) {
      if (!Array.isArray(G[storageKey])) G[storageKey] = Array(maxSlots).fill(null);
      while (G[storageKey].length < maxSlots) G[storageKey].push(null);
      const plots = G[storageKey].slice(0, maxSlots);
      const activeTool = G.selectedPlotTool || 'spirit_spring';
      return `
        <details class="col-span-full p-3 rounded-xl bg-[#090c14] border border-teal-500/35 space-y-2.5">
          <summary class="text-xs font-bold text-teal-200 cursor-pointer flex items-center justify-between">
            <span>🗺 ${titleText} — 2D İnşa Haritası (${plots.filter(Boolean).length}/${maxSlots} Dolu)</span>
            <span class="text-[10px] text-amber-300">Karelere Tıkla &amp; İnşa Et</span>
          </summary>
          <div class="flex flex-wrap gap-1 pt-1">
            ${PLOT_2D_DEFS.map(d => `
              <button type="button" data-plot-tool="${d.id}" class="px-2 py-1 rounded-lg border text-[10px] transition ${activeTool === d.id ? 'bg-amber-500 text-slate-950 border-amber-300 font-bold' : 'bg-slate-900 border-slate-700 text-slate-300'}">${d.icon} ${d.name} (${d.cost}T)</button>
            `).join('')}
          </div>
          <div class="grid grid-cols-4 gap-1.5 pt-1">
            ${plots.map((pid, idx) => {
              const d = pid ? PLOT_2D_DEFS.find(x => x.id === pid) : null;
              return `
                <button type="button" data-plot-key="${storageKey}" data-plot-idx="${idx}" class="h-16 rounded-xl border p-1.5 flex flex-col items-center justify-center text-center transition ${d ? 'bg-teal-950/45 border-teal-400/60 hover:border-amber-400' : 'bg-[#0e131e] border-dashed border-slate-700 hover:border-teal-400'}">
                  <div class="text-base leading-none">${d ? d.icon : '＋'}</div>
                  <div class="text-[9px] mt-1 font-semibold truncate w-full ${d ? 'text-teal-200' : 'text-slate-500'}">${d ? d.name.split(' ')[0] : 'Boş Arsa'}</div>
                </button>`;
            }).join('')}
          </div>
        </details>`;
    }

    function wire2dGridHandlers(containerEl) {
      if (!containerEl) return;
      containerEl.querySelectorAll('button[data-plot-tool]').forEach(btn => btn.addEventListener('click', () => {
        G.selectedPlotTool = btn.dataset.plotTool;
        SoundFX.click();
        renderAll();
      }));
      containerEl.querySelectorAll('button[data-plot-key]').forEach(btn => btn.addEventListener('click', () => {
        const key = btn.dataset.plotKey;
        const idx = Number(btn.dataset.plotIdx);
        const toolId = G.selectedPlotTool || 'spirit_spring';
        const def = PLOT_2D_DEFS.find(x => x.id === toolId);
        if (!def) return;
        if (!Array.isArray(G[key])) G[key] = [];
        if (G[key][idx] === toolId) {
          showToast('Bu karede zaten aynı yapı kurulu.', 'info');
          return;
        }
        if (G.stonesLow < def.cost) { showToast(`${def.name} için ${def.cost} Alt Taş gerekli!`, 'warn'); return; }
        G.stonesLow -= def.cost;
        G[key][idx] = toolId;
        SoundFX.gong();
        showToast(`${def.icon} ${def.name} 2D haritaya inşa edildi (${def.desc})!`, 'success');
        renderAll();
      }));
    }

    const PW_STAGES = [
      { lv: 1, name: 'Çatlak Uzay Çekirdeği (100m)', timeRatio: 2, reqRealm: 10, costMid: 2 },
      { lv: 2, name: 'Ruhani Vadi Dünyası (10 km)', timeRatio: 3, reqRealm: 14, costMid: 4 },
      { lv: 3, name: 'Küçük Kıta Diyarı', timeRatio: 5, reqRealm: 16, costMid: 8 },
      { lv: 4, name: 'Canlı Gök Alemi', timeRatio: 7, reqRealm: 18, costMid: 14 },
      { lv: 5, name: 'Ebedi Yaratılış Dünyası', timeRatio: 10, reqRealm: 20, costMid: 22 }
    ];

    function renderPocketWorldAndClone() {
      const pw = G.pocketWorld || { unlocked: false, level: 1, veinLv: 1, herbLv: 1, lastHarvestYear: 0 };
      const pwBadge = document.getElementById('pocket-world-badge');
      const pwPanel = document.getElementById('pocket-world-panel');
      if (!pw.unlocked) {
        const hasRealm = G.realmIdx >= 14 || (G.realmIdx >= 10 && ((G.laws && G.laws.space) || 0) >= 25);
        pwBadge.textContent = 'Mühürlü · Kadim Uzay Çekirdeği';
        pwPanel.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0c0e13] border ${hasRealm ? 'border-purple-500/50' : 'border-slate-800'}">
            <div class="text-xs text-slate-300 space-y-1">
              <div class="font-bold text-purple-200">🌌 Küçük Dünya (Cep Dünyası) Mühürleme</div>
              <div class="text-[11px] text-slate-400">Gerçek bir küçük evren açmak için <strong class="${hasRealm ? 'text-teal-300' : 'text-rose-300'}">Altın Çekirdek</strong> (veya Temel İnşası + Uzay Yasası %25) ile <strong>2 Orta Taş + 2 Ruh Özü</strong> gerekir. Açıldığında <strong>Zaman Hızlandırmalı İnziva</strong> ve <strong>+%15–75 Savaş Gücü</strong> verir!</div>
            </div>
            <button id="btn-unlock-pw" type="button" ${hasRealm ? '' : 'disabled'} class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white font-bold text-xs transition shrink-0">${hasRealm ? 'Küçük Dünyayı Aç (2 Orta Taş + 2 Ruh Özü)' : '🔒 Altın Çekirdek / Uzay %25 Gerekli'}</button>
          </div>
        `;
        const uBtn = document.getElementById('btn-unlock-pw');
        if (uBtn) uBtn.addEventListener('click', () => {
          if (!hasRealm) { showToast('Altın Çekirdek veya Temel İnşası + Uzay Yasası %25 gerekli!', 'warn'); return; }
          if (G.stonesMid < 2 || (G.soulEssence || 0) < 2) { showToast('2 Orta Ruh Taşı ve 2 Ruh Özü gerekli!', 'warn'); return; }
          G.stonesMid -= 2; G.soulEssence -= 2;
          advanceTime(3);
          G.pocketWorld.unlocked = true;
          G.pocketWorld.level = 1;
          G.pocketWorld.veinLv = 1;
          if (Array.isArray(G.aiMemory)) G.aiMemory.push(`[Yıl ${G.year}] Kendi Küçük Dünyasını (Cep Dünyası) ruhuyla mühürleyip açtı!`);
          SoundFX.gong(); triggerFx('gold');
          showToast('🌌 Küçük Dünyan uyandı! Zaman Hızlandırmalı İnziva ve Dünya Bastırma Gücü aktif!', 'success');
          renderAll();
        });
      } else {
        const stObj = PW_STAGES[clamp((pw.level || 1) - 1, 0, PW_STAGES.length - 1)];
        const nextSt = PW_STAGES[pw.level];
        const canHarvest = G.year > (pw.lastHarvestYear || 0);
        pwBadge.textContent = `${stObj.name} · ${stObj.timeRatio}x Zaman`;
        const astrolabeSpeed = Math.max(5, Math.round(26 / Math.max(1, stObj.timeRatio * 0.45)));
        pwPanel.innerHTML = `
          <div class="relative rounded-2xl overflow-hidden border border-purple-500/60 shadow-xl mb-3">
            <img src="${ART.bgPocketWorld}" alt="Küçük Dünya İçi" class="w-full h-40 sm:h-48 object-cover object-center opacity-92" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#090814] via-[#090814]/30 to-transparent"></div>
            <span class="dao-mote w-2 h-2 bg-amber-300" style="left:14%;bottom:20%;animation-delay:0.2s"></span>
            <span class="dao-mote w-1.5 h-1.5 bg-purple-300" style="left:36%;bottom:28%;animation-delay:1.4s"></span>
            <span class="dao-mote w-2 h-2 bg-teal-200" style="left:60%;bottom:16%;animation-delay:2.3s"></span>
            <div class="absolute right-3 top-2 w-24 h-24 sm:w-28 sm:h-28">${buildFormationSvg('#fde047', astrolabeSpeed)}</div>
            <div class="absolute bottom-2.5 inset-x-3 flex flex-wrap items-end justify-between gap-2 text-xs">
              <div>
                <div class="font-xianxia text-sm font-bold text-amber-200 drop-shadow">🌌 ${stObj.name}</div>
                <div class="text-[10px] text-purple-100/90">Zaman Çarkı: <strong>${stObj.timeRatio}x</strong> · Güç: <strong class="text-amber-300">+%${Math.min(75, pw.level * 15)}</strong> · Qi: <strong class="text-teal-300">+%${pw.veinLv * 12}</strong></div>
              </div>
              <button id="btn-pw-time-cult" type="button" class="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-[11px] shadow-lg transition">⏳ ${stObj.timeRatio}x Zaman İnzivası (1 Ay)</button>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <button id="btn-pw-up-space" type="button" ${!nextSt || G.realmIdx < nextSt.reqRealm ? 'disabled' : ''} class="p-3 rounded-xl bg-[#0c0e13] border border-teal-700/50 hover:border-teal-400 disabled:opacity-40 text-left transition">
              <div class="font-bold text-teal-200">${nextSt ? `Dünyayı Evrimleştir → Sv.${nextSt.lv}` : '✦ Ebedi Yaratılış Dünyası'}</div>
              <div class="text-[10px] text-slate-400 mt-0.5">${nextSt ? `${nextSt.name} (${getRealmObj(nextSt.reqRealm).name} · ${nextSt.costMid} Orta Taş · ${nextSt.timeRatio}x Zaman)` : 'Azami kademe.'}</div>
            </button>
            <button id="btn-pw-up-vein" type="button" ${pw.veinLv >= 6 ? 'disabled' : ''} class="p-3 rounded-xl bg-[#0c0e13] border border-amber-700/50 hover:border-amber-400 disabled:opacity-40 text-left transition">
              <div class="font-bold text-amber-200">Ruh Damarı Besle (Sv.${pw.veinLv}/6)</div>
              <div class="text-[10px] text-slate-400 mt-0.5">Kalıcı +%12 Qi hızı (${45 * pw.veinLv} Alt Taş · 2 Ay).</div>
            </button>
            <button id="btn-pw-harvest" type="button" ${canHarvest ? '' : 'disabled'} class="p-3 rounded-xl bg-[#0c0e13] border border-emerald-700/50 hover:border-emerald-400 disabled:opacity-40 text-left transition">
              <div class="font-bold text-emerald-200">Hızlandırılmış Bahçe Hasadı</div>
              <div class="text-[10px] text-slate-400 mt-0.5">${canHarvest ? `+${2 + pw.level} Kan Otu, +${pw.level * 30} Taş${pw.level >= 3 ? ', +1 Orta Taş' : ''}` : 'Bu yıl hasat edildi.'}</div>
            </button>
          </div>
          <div class="mt-2.5">${build2dGridHtml('pwPlots', Math.min(12, 4 + pw.level * 2), 'Küçük Dünya İçi')}</div>
        `;
        wire2dGridHandlers(pwPanel);
        document.getElementById('btn-pw-time-cult').addEventListener('click', () => {
          advanceTime(1);
          const qiGain = addQiProgress(14 * stObj.timeRatio);
          SoundFX.enlighten();
          showToast(`⏳ Küçük Dünyanda ${stObj.timeRatio} aylık inzivayı dış dünyada 1 ayda tamamladın (+%${qiGain} Qi)!`, 'success');
          renderAll();
        });
        document.getElementById('btn-pw-up-space').addEventListener('click', () => {
          if (!nextSt) return;
          if (G.realmIdx < nextSt.reqRealm) { showToast(`En az ${getRealmObj(nextSt.reqRealm).name} gerekli!`, 'warn'); return; }
          if (G.stonesMid < nextSt.costMid) { showToast(`${nextSt.costMid} Orta Ruh Taşı gerekli!`, 'warn'); return; }
          G.stonesMid -= nextSt.costMid; advanceTime(3);
          G.pocketWorld.level = nextSt.lv;
          SoundFX.gong(); triggerFx('gold');
          showToast(`🌌 Küçük Dünyan evrimleşti → ${nextSt.name} (${nextSt.timeRatio}x Zaman)!`, 'success');
          renderAll();
        });
        document.getElementById('btn-pw-up-vein').addEventListener('click', () => {
          if (G.pocketWorld.veinLv >= 6) return;
          const c = 45 * G.pocketWorld.veinLv;
          if (G.stonesLow < c) { showToast(`${c} Alt Taş gerekli!`, 'warn'); return; }
          G.stonesLow -= c; advanceTime(2); G.pocketWorld.veinLv += 1;
          showToast('Küçük Dünya ruh damarı güçlendi!', 'success'); renderAll();
        });
        document.getElementById('btn-pw-harvest').addEventListener('click', () => {
          if (!canHarvest) return;
          G.pocketWorld.lastHarvestYear = G.year;
          addInventory('spirit_herb', 2 + pw.level);
          G.stonesLow += pw.level * 30;
          if (pw.level >= 3) G.stonesMid += 1;
          if (pw.level >= 5) G.soulEssence = (G.soulEssence || 0) + 1;
          showToast(`Küçük Dünya hasadı alındı (+${2 + pw.level} Kan Otu, +${pw.level * 30} Taş${pw.level >= 3 ? ', +1 Orta Taş' : ''})!`, 'success');
          renderAll();
        });
      }

      // Split-Soul Clone (Auto-grows with player realm + manual sync + combat support)
      const cl = G.clone || { unlocked: false, task: 'idle', level: 1, realmIdx: 1 };
      const clPanel = document.getElementById('clone-panel');
      if (!cl.unlocked) {
        const canCloneRealm = G.realmIdx >= 5;
        clPanel.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0c0e13] border ${canCloneRealm ? 'border-purple-500/40' : 'border-slate-800'}">
            <div class="text-xs text-slate-300">Ruhunu bölerek seninle birlikte gelişen bir Dış Beden Klonu yarat (<strong class="${canCloneRealm ? 'text-teal-300' : 'text-rose-300'}">Qi 5. Katman+</strong> · 60 Alt Taş · -%10 Sağlık). Her yıl senin aşamana yetişecek şekilde otomatik güçlenir!</div>
            <button id="btn-create-clone" type="button" ${canCloneRealm ? '' : 'disabled'} class="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white font-bold text-xs transition shrink-0">${canCloneRealm ? 'Klon Oluştur (60 Taş)' : '🔒 Qi 5. Katman Gerekli'}</button>
          </div>
        `;
        const cBtn = document.getElementById('btn-create-clone');
        if (cBtn) cBtn.addEventListener('click', () => {
          if (G.realmIdx < 5) { showToast('Ruh bölme için en az Qi 5. Katman gerekli!', 'warn'); return; }
          if (G.stonesLow < 60) { showToast('60 Alt Ruh Taşı gerekli!', 'warn'); return; }
          G.stonesLow -= 60; G.health = clamp(G.health - 10, 5, 100);
          G.clone = { unlocked: true, task: 'stones', level: Math.max(1, Math.floor(G.realmIdx / 2)), realmIdx: Math.max(1, G.realmIdx - 2) };
          SoundFX.gong(); showToast('Dış Beden Klonun oluştu! Her yıl seninle birlikte güçlenecek.', 'success'); renderAll();
        });
      } else {
        if (typeof cl.realmIdx !== 'number') cl.realmIdx = Math.max(1, G.realmIdx - 2);
        const clRealmObj = getRealmObj(cl.realmIdx);
        const targetMax = Math.max(1, G.realmIdx - 1);
        const canSync = cl.realmIdx < targetMax;
        const syncCost = 25 + cl.realmIdx * 12;
        const stoneYield = 15 + cl.realmIdx * 8;
        const herbYield = 1 + Math.floor(cl.realmIdx / 5);
        const qiYield = 10 + Math.floor(cl.realmIdx * 1.5);
        clPanel.innerHTML = `
          <div class="p-3.5 rounded-xl bg-[#0c0e13] border border-purple-500/45 space-y-2.5 text-xs">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <strong class="text-purple-200">Aktif Dış Beden Klonu</strong> · <span class="text-amber-300 font-bold">${clRealmObj.name} (${clRealmObj.sub})</span>
                <div class="text-[10px] text-slate-400 mt-0.5">Her yıl senin aşamana (en fazla 1 aşama alt) otomatik yükselir ve savaş gücüne katkı sağlar.</div>
              </div>
              <button id="btn-sync-clone" type="button" ${canSync ? '' : 'disabled'} class="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white text-[11px] font-bold transition">${canSync ? `Klonu Hızla Yükselt (${syncCost} Taş)` : '✓ Seninle Senkronize'}</button>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" data-cl-task="stones" class="px-2.5 py-1 rounded-lg border ${cl.task === 'stones' ? 'bg-amber-600 text-slate-950 border-amber-400 font-bold' : 'bg-slate-800 border-slate-700 text-slate-300'}">Ruh Taşı (+${stoneYield}${cl.realmIdx >= 14 ? ' & +1 Orta' : ''}/yıl)</button>
              <button type="button" data-cl-task="herbs" class="px-2.5 py-1 rounded-lg border ${cl.task === 'herbs' ? 'bg-emerald-600 text-slate-950 border-emerald-400 font-bold' : 'bg-slate-800 border-slate-700 text-slate-300'}">Ot Topla (+${herbYield}/yıl)</button>
              <button type="button" data-cl-task="qi" class="px-2.5 py-1 rounded-lg border ${cl.task === 'qi' ? 'bg-teal-600 text-slate-950 border-teal-400 font-bold' : 'bg-slate-800 border-slate-700 text-slate-300'}">Qi Aktar (+%${qiYield}/yıl)</button>
              <button type="button" data-cl-task="combat" class="px-2.5 py-1 rounded-lg border ${cl.task === 'combat' ? 'bg-rose-600 text-white border-rose-400 font-bold' : 'bg-slate-800 border-slate-700 text-slate-300'}">⚔ Savaş Desteği (+%12 Güç)</button>
            </div>
          </div>
        `;
        clPanel.querySelectorAll('button[data-cl-task]').forEach(b => b.addEventListener('click', () => {
          G.clone.task = b.dataset.clTask; showToast('Klon görevi güncellendi.', 'info'); renderAll();
        }));
        const sBtn = document.getElementById('btn-sync-clone');
        if (sBtn) sBtn.addEventListener('click', () => {
          if (!canSync) return;
          if (G.stonesLow < syncCost) { showToast(`${syncCost} Alt Ruh Taşı gerekli!`, 'warn'); return; }
          G.stonesLow -= syncCost; advanceTime(2);
          G.clone.realmIdx = Math.min(targetMax, G.clone.realmIdx + 2);
          G.clone.level = Math.max(1, Math.floor(G.clone.realmIdx / 2) + 1);
          SoundFX.enlighten();
          showToast(`Klonun hızla yükseldi → ${getRealmObj(G.clone.realmIdx).name}!`, 'success');
          renderAll();
        });
      }
    }

    function renderAssetsTab() {
      renderPocketWorldAndClone();
      // 1. Multi-Spirit Beast System (Up to 4 Pets + Realistic Scaling & Realm Gates)
      ensureBloodlinesAndBeasts();
      const bPanel = document.getElementById('beast-panel');
      const maxBeasts = G.realmIdx >= 14 ? 4 : G.realmIdx >= 10 ? 3 : 2;
      const feedCosts = [
        { low: 18, mid: 0, item: null, xp: 16, months: 1, label: '18 Taş (1 Ay)' },
        { low: 38, mid: 0, item: 'spirit_herb', xp: 12, months: 2, label: '38 Taş + 1 Kan Otu (2 Ay)' },
        { low: 75, mid: 0, item: 'qi_pill', xp: 10, months: 3, label: '75 Taş + 1 Qi Hapı (3 Ay)' },
        { low: 0, mid: 1, item: 'soul', xp: 8, months: 4, label: '1 Orta Taş + 1 Ruh Özü (4 Ay)' },
        { low: 0, mid: 2, item: 'soul', xp: 0, months: 4, label: 'Zirve Aşama' }
      ];
      const evoReqs = [
        { reqRealm: 4, low: 50, mid: 0, pill: null, label: 'Qi 4. Katman · 50 Taş' },
        { reqRealm: 10, low: 120, mid: 0, pill: 'bt_pill', label: 'Temel İnşası · 120 Taş + 1 Atılım Hapı' },
        { reqRealm: 14, low: 0, mid: 2, pill: 'soul', label: 'Altın Çekirdek · 2 Orta Taş + 1 Ruh Özü' },
        { reqRealm: 18, low: 0, mid: 5, pill: 'soul2', label: 'Ruh Bebek · 5 Orta Taş + 2 Ruh Özü' }
      ];

      const ownedBeastsHtml = G.beasts.length ? G.beasts.map((b, bIdx) => {
        const stName = BEAST_STAGES[b.stageIdx] || 'Göksel Hükümdar';
        const fCost = feedCosts[Math.min(b.stageIdx, feedCosts.length - 1)];
        const eReq = evoReqs[b.stageIdx];
        const canEvolve = eReq && b.xp >= 100 && G.realmIdx >= eReq.reqRealm;
        const canHuaxing = b.stageIdx >= 2 && !b.humanForm;
        const bHumanName = b.humanName || (b.name.includes('Tilki') ? 'Tilki Ruhu Hu Ling' : b.name.includes('Anka') ? 'Anka Ruhu Feng Qing' : b.name.includes('Ejderha') ? 'Ejderha Ruhu Long Ying' : b.name.includes('Kaplan') ? 'Buz Ruhu Bai Xue' : b.name.includes('Karga') ? 'Gölge Ruhu Wu Yao' : 'Yıldırım Ruhu Lang Xuan');
        const alreadyBonded = (G.daoCompanions || []).includes(bHumanName);
        const qiPct = Math.round((b.qiBonus || 0) * (1 + (b.stageIdx || 0) * 0.35) * 100);
        return `
          <div class="p-3.5 rounded-xl bg-[#0c0e13] border ${b.humanForm ? 'border-rose-500/60' : 'border-teal-600/40'} space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2.5">
                ${b.humanForm ? `<img src="${ART.charBeastHuman}" alt="${bHumanName}" class="w-12 h-12 rounded-xl object-cover border-2 border-amber-500/70 shrink-0" />` : ''}
                <div class="text-xs space-y-0.5">
                  <div class="text-sm font-bold text-teal-200">${b.humanForm ? `${bHumanName} (İnsansı)` : b.name} <span class="text-amber-300 text-xs">(${stName})</span></div>
                  <div class="text-slate-400">Savaş Gücü: <strong class="text-slate-100">+${b.power}</strong> ${qiPct > 0 ? `· Qi: <strong class="text-teal-300">+%${qiPct}</strong>` : ''} · Evrim: <strong class="text-amber-300">${b.xp}/100</strong></div>
                  ${eReq ? `<div class="text-[10px] text-slate-400">Sonraki Evrim Şartı: <span class="${G.realmIdx >= eReq.reqRealm ? 'text-teal-300' : 'text-rose-300'}">${eReq.label}</span></div>` : `<div class="text-[10px] text-amber-300">✦ En Yüksek Evrim Aşaması</div>`}
                </div>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${b.stageIdx < 4 ? `<button type="button" data-feed-b="${bIdx}" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-teal-600 hover:text-slate-950 text-[11px] font-semibold transition">Besle (${fCost.label})</button>` : ''}
                ${eReq ? `<button type="button" data-evo-b="${bIdx}" ${canEvolve ? '' : 'disabled'} class="px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-slate-950 text-[11px] font-bold transition">${b.xp < 100 ? `Evrim (${b.xp}/100)` : G.realmIdx < eReq.reqRealm ? `${getRealmObj(eReq.reqRealm).name} Gerekli` : 'Evrimleştir!'}</button>` : ''}
                ${canHuaxing ? `<button type="button" data-huax-b="${bIdx}" class="px-2.5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-[11px] font-bold transition">İnsana Dönüştür (150 Taş + 1 Ruh Özü)</button>` : ''}
                ${b.humanForm ? `<button type="button" data-chat-b="${bIdx}" class="px-2.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-slate-950 text-[11px] font-bold transition">💬 Konuş</button>` : ''}
                ${b.humanForm ? `<button type="button" data-bond-b="${bIdx}" ${alreadyBonded ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white text-[11px] font-bold transition">${alreadyBonded ? '✓ Dao Yoldaşın' : 'Dao Yoldaşı Bağla'}</button>` : ''}
              </div>
            </div>
          </div>
        `;
      }).join('') : `<div class="text-xs text-slate-400">Henüz ruhani canavarın yok. Aşağıdan ilk yumurtanı seçebilirsin.</div>`;

      const availableEggs = BEAST_EGG_CATALOG.filter(e => !G.beasts.some(b => b.name === e.name));
      const eggShopHtml = (G.beasts.length < maxBeasts && availableEggs.length) ? `
        <details ${G.beasts.length === 0 ? 'open' : ''} class="p-3 rounded-xl bg-[#0a0c12] border border-slate-800">
          <summary class="text-xs font-bold text-teal-200 cursor-pointer">🥚 Yeni Ruhani Canavar Yumurtası Al (${G.beasts.length}/${maxBeasts} Yuva)</summary>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mt-2.5">
            ${availableEggs.map(e => {
              const locked = G.realmIdx < e.reqRealm;
              return `
                <div class="p-3 rounded-xl bg-[#11131a] border border-slate-800 flex flex-col justify-between gap-2">
                  <div>
                    <div class="text-xs font-bold text-teal-200">${e.name}</div>
                    <div class="text-[10px] text-amber-300 mt-0.5">${e.passive}</div>
                    <div class="text-[10px] text-slate-400 mt-0.5">${e.desc}</div>
                  </div>
                  <button type="button" data-buy-egg="${e.id}" ${locked ? 'disabled' : ''} class="w-full py-1.5 rounded-lg ${locked ? 'bg-slate-800 text-slate-500' : 'bg-teal-600 hover:bg-teal-500 text-slate-950'} font-bold text-[11px] transition">${locked ? `${getRealmObj(e.reqRealm).name} Gerekli` : `Yumurta Al (${e.cost} Taş)`}</button>
                </div>
              `;
            }).join('')}
          </div>
        </details>
      ` : `<div class="text-[11px] text-slate-400">Ruhani Canavar Yuvası: <strong>${G.beasts.length}/${maxBeasts}</strong> (Temel İnşasında 3, Altın Çekirdekte 4 yuva açılır).</div>`;

      bPanel.innerHTML = `<div class="space-y-3">${ownedBeastsHtml}${eggShopHtml}</div>`;

      bPanel.querySelectorAll('button[data-buy-egg]').forEach(btn => btn.addEventListener('click', () => {
        ensureBloodlinesAndBeasts();
        if (G.beasts.length >= maxBeasts) { showToast(`En fazla ${maxBeasts} canavar besleyebilirsin!`, 'warn'); return; }
        const e = BEAST_EGG_CATALOG.find(x => x.id === btn.dataset.buyEgg);
        if (!e) return;
        if (G.realmIdx < e.reqRealm) { showToast(`Bu yumurta için en az ${getRealmObj(e.reqRealm).name} aşaması gerekli!`, 'warn'); return; }
        if (G.stonesLow < e.cost) { showToast(`${e.cost} Alt Ruh Taşı gerekli!`, 'warn'); return; }
        G.stonesLow -= e.cost;
        G.beasts.push({ id: e.id, name: e.name, stageIdx: 0, xp: 0, power: e.power, qiBonus: e.qiBonus, humanForm: false, humanName: e.humanName });
        G.beast = G.beasts[0];
        SoundFX.enlighten();
        showToast(`${e.name} yumurtadan çıktı ve sana bağlandı!`, 'success');
        renderAll();
      }));

      bPanel.querySelectorAll('button[data-feed-b]').forEach(btn => btn.addEventListener('click', () => {
        const b = G.beasts[Number(btn.dataset.feedB)];
        if (!b || b.stageIdx >= 4) return;
        const fc = feedCosts[b.stageIdx];
        if (fc.low > 0 && G.stonesLow < fc.low) { showToast(`${fc.low} Alt Ruh Taşı gerekli!`, 'warn'); return; }
        if (fc.mid > 0 && G.stonesMid < fc.mid) { showToast(`${fc.mid} Orta Ruh Taşı gerekli!`, 'warn'); return; }
        if (fc.item === 'spirit_herb' && (G.inventory.spirit_herb || 0) < 1) { showToast('1 Ruhani Kan Otu gerekli!', 'warn'); return; }
        if (fc.item === 'qi_pill' && (G.inventory.qi_pill || 0) < 1) { showToast('1 Qi Toplama Hapı gerekli!', 'warn'); return; }
        if (fc.item === 'soul' && (G.soulEssence || 0) < 1) { showToast('1 Ruh Özü gerekli!', 'warn'); return; }
        G.stonesLow -= fc.low; G.stonesMid -= fc.mid;
        if (fc.item === 'spirit_herb') G.inventory.spirit_herb -= 1;
        if (fc.item === 'qi_pill') G.inventory.qi_pill -= 1;
        if (fc.item === 'soul') G.soulEssence -= 1;
        advanceTime(fc.months);
        b.xp = Math.min(100, b.xp + fc.xp);
        b.power += Math.round(5 + b.stageIdx * 6);
        showToast(`${b.name} beslendi (+${fc.xp} XP, Güç +${Math.round(5 + b.stageIdx * 6)})!`, 'success');
        renderAll();
      }));

      bPanel.querySelectorAll('button[data-evo-b]').forEach(btn => btn.addEventListener('click', () => {
        const b = G.beasts[Number(btn.dataset.evoB)];
        if (!b) return;
        const req = evoReqs[b.stageIdx];
        if (!req || b.xp < 100) return;
        if (G.realmIdx < req.reqRealm) { showToast(`Bu evrim için en az ${getRealmObj(req.reqRealm).name} aşamasına ulaşmalısın!`, 'warn'); return; }
        if (req.low > 0 && G.stonesLow < req.low) { showToast(`${req.low} Alt Ruh Taşı gerekli!`, 'warn'); return; }
        if (req.mid > 0 && G.stonesMid < req.mid) { showToast(`${req.mid} Orta Ruh Taşı gerekli!`, 'warn'); return; }
        if (req.pill === 'bt_pill' && (G.inventory.bt_pill || 0) < 1) { showToast('1 Atılım Hapı gerekli!', 'warn'); return; }
        if (req.pill === 'soul' && (G.soulEssence || 0) < 1) { showToast('1 Ruh Özü gerekli!', 'warn'); return; }
        if (req.pill === 'soul2' && (G.soulEssence || 0) < 2) { showToast('2 Ruh Özü gerekli!', 'warn'); return; }
        G.stonesLow -= req.low; G.stonesMid -= req.mid;
        if (req.pill === 'bt_pill') G.inventory.bt_pill -= 1;
        if (req.pill === 'soul') G.soulEssence -= 1;
        if (req.pill === 'soul2') G.soulEssence -= 2;
        advanceTime(3);
        b.stageIdx += 1;
        b.xp = 0;
        b.power = Math.round(b.power * 1.85 + 25 * b.stageIdx);
        SoundFX.gong();
        triggerFx('gold');
        showToast(`✦ ${b.name} evrimleşti → ${BEAST_STAGES[b.stageIdx]} (+${b.power} Güç)!`, 'success');
        renderAll();
      }));

      bPanel.querySelectorAll('button[data-huax-b]').forEach(btn => btn.addEventListener('click', () => {
        const b = G.beasts[Number(btn.dataset.huaxB)];
        if (!b || b.humanForm) return;
        if (G.stonesLow < 150 || (G.soulEssence || 0) < 1) { showToast('İnsana Dönüşüm (Huaxing) için 150 Alt Ruh Taşı ve 1 Ruh Özü gerekli!', 'warn'); return; }
        G.stonesLow -= 150; G.soulEssence -= 1;
        advanceTime(3);
        b.humanForm = true;
        b.power += 60;
        SoundFX.gong();
        triggerFx('gold');
        showToast(`Mucizevi Huaxing! ${b.name} artık insansı forma büründü: ${b.humanName}!`, 'success');
        renderAll();
      }));

      bPanel.querySelectorAll('button[data-chat-b]').forEach(btn => btn.addEventListener('click', () => {
        const b = G.beasts[Number(btn.dataset.chatB)];
        if (!b) return;
        openNpcChat({ name: b.humanName, role: `İnsansı Ruhani Canavar (${BEAST_STAGES[b.stageIdx]})`, archetype: 'beast', img: ART.charBeastHuman, affinity: 85 });
      }));

      bPanel.querySelectorAll('button[data-bond-b]').forEach(btn => btn.addEventListener('click', () => {
        const b = G.beasts[Number(btn.dataset.bondB)];
        if (!b || !b.humanForm) return;
        if (!Array.isArray(G.daoCompanions)) G.daoCompanions = [];
        if (G.daoCompanions.includes(b.humanName)) return;
        if ((G.gender || 'male') === 'female') { showToast('Karşı cinsiyet kuralı gereği bu karakterle yalnızca yeminli yoldaş bağı kurulabilir.', 'warn'); return; }
        const prev = G.daoCompanions.length;
        G.daoCompanions.push(b.humanName);
        G.companionLevels[b.humanName] = Math.min(4, b.stageIdx + 1);
        G.daoCompanion = b.humanName;
        addNpcRelation(b.humanName, 'Dao Yoldaşı', 'İnsana dönüşen kadim yoldaşınla Dao bağı kurdun.', 90, { gender: 'female', realmIdx: Math.min(20, 6 + b.stageIdx * 3) });
        if (prev >= 1) G.haremHarmony = clamp((G.haremHarmony || 85) - 12, 10, 100);
        SoundFX.gong(); triggerFx('gold');
        showToast(`${b.humanName} artık Dao Yoldaşın!`, 'success');
        renderAll();
      }));

      // 2. Spirit Artifact
      const aPanel = document.getElementById('artifact-panel');
      if (!G.artifact) {
        const arts = [
          { name: 'Kanlı Ay Ruh Kılıcı', cost: 35, power: 38, desc: 'Saldırı odaklı kadim kılıç hazinesi.' },
          { name: 'Yeşim Gök Kalkanı', cost: 35, power: 32, desc: 'Savunma ve Göksel Felaket direnci sunar.' }
        ];
        aPanel.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${arts.map((a, i) => `
          <div class="p-3.5 rounded-xl bg-[#0c0e13] border border-slate-800 flex flex-col justify-between gap-2.5">
            <div><div class="text-xs font-bold text-amber-200">${a.name}</div><div class="text-[11px] text-slate-400 mt-1">${a.desc}</div></div>
            <button type="button" data-buy-art="${i}" class="w-full py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs transition">Hazineyi Edin (${a.cost} Taş)</button>
          </div>
        `).join('')}</div>`;
        aPanel.querySelectorAll('button[data-buy-art]').forEach(b => b.addEventListener('click', () => {
          const a = arts[Number(b.dataset.buyArt)];
          if (G.stonesLow < a.cost) { showToast(`Yetersiz Ruh Taşı (${a.cost} gerekli)!`, 'warn'); return; }
          G.stonesLow -= a.cost;
          G.artifact = { name: a.name, spiritLv: 1, bound: false, power: a.power };
          SoundFX.enlighten();
          showToast(`${a.name} elde edildi!`, 'success');
          renderAll();
        }));
      } else {
        aPanel.innerHTML = `
          <div class="p-4 rounded-xl bg-[#0c0e13] border border-amber-500/40 flex flex-wrap items-center justify-between gap-3">
            <div class="space-y-1 text-xs">
              <div class="text-sm font-bold text-amber-200">${G.artifact.name} <span class="text-purple-300">(Silah Ruhu Sv.${G.artifact.spiritLv}/5)</span></div>
              <div class="text-slate-400">Durum: <strong class="${G.artifact.bound ? 'text-rose-300' : 'text-slate-300'}">${G.artifact.bound ? 'Kanla Bağlı (+%25 Güç)' : 'Bağsız'}</strong> · Güç: +${Math.round(G.artifact.power * (G.artifact.bound ? 1.25 : 1))}</div>
            </div>
            <div class="flex flex-wrap gap-2">
              ${!G.artifact.bound ? `<button id="btn-bind-art" type="button" class="px-3 py-1.5 rounded-lg bg-rose-900/80 hover:bg-rose-700 border border-rose-600/60 text-rose-100 text-xs font-semibold transition">Kanla Bağla (-10% Sağlık)</button>` : ''}
              <button id="btn-up-art" type="button" ${G.artifact.spiritLv >= 5 ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-slate-950 text-xs font-bold transition">${G.artifact.spiritLv >= 5 ? 'Zirve' : `Silah Ruhunu Besle (${20 * G.artifact.spiritLv} Taş)`}</button>
            </div>
          </div>
        `;
        const bindBtn = document.getElementById('btn-bind-art');
        if (bindBtn) bindBtn.addEventListener('click', () => {
          G.health = clamp(G.health - 10, 5, 100);
          G.artifact.bound = true;
          SoundFX.gong();
          showToast(`${G.artifact.name} kanınla mühürlendi!`, 'success');
          renderAll();
        });
        document.getElementById('btn-up-art').addEventListener('click', () => {
          const cost = 20 * G.artifact.spiritLv;
          if (G.artifact.spiritLv >= 5 || G.stonesLow < cost) { showToast(`Yetersiz Ruh Taşı (${cost} gerekli)!`, 'warn'); return; }
          G.stonesLow -= cost;
          G.artifact.spiritLv += 1;
          G.artifact.power += 24;
          SoundFX.enlighten();
          showToast(`Silah Ruhu Sv.${G.artifact.spiritLv} seviyesine uyandı!`, 'success');
          renderAll();
        });
      }

      // 3. Dark Legacy: Soul Puppet & Blood Altar
      document.getElementById('soul-essence-badge').textContent = `Ruh Özü: ${G.soulEssence || 0}`;
      document.getElementById('dark-legacy-panel').innerHTML = `
        <div class="p-3.5 rounded-xl bg-[#0c0e13] border border-rose-900/50 flex flex-col justify-between gap-2.5">
          <div>
            <div class="text-xs font-bold text-rose-200">Ruh Kuklası (Soul Puppet) · Sv.${G.soulPuppetLv}/5</div>
            <p class="text-[11px] text-slate-400 mt-1">Düellolardan elde edilen Ruh Özüyle savaş kuklası döv (+28 Güç/Sv). +10 İç İblis.</p>
          </div>
          <button id="btn-craft-puppet" type="button" ${G.soulPuppetLv >= 5 ? 'disabled' : ''} class="w-full py-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-700 disabled:opacity-40 border border-rose-700/60 text-rose-100 text-xs font-semibold transition">
            ${G.soulPuppetLv >= 5 ? 'Zirve Kukla' : 'Kukla Geliştir (1 Ruh Özü + 15 Taş)'}
          </button>
        </div>
        <div class="p-3.5 rounded-xl bg-[#0c0e13] border border-purple-900/50 flex flex-col justify-between gap-2.5">
          <div>
            <div class="text-xs font-bold text-purple-200">Kan Sunağı Yasaklı Ayini</div>
            <p class="text-[11px] text-slate-400 mt-1">Sağlık ve ömür feda ederek anında büyük Qi çek (-2 Yıl Ömür, -15% Sağlık → +%38 Qi, +30 Ödül Riski).</p>
          </div>
          <button id="btn-blood-altar" type="button" class="w-full py-1.5 rounded-lg bg-purple-950/80 hover:bg-purple-700 border border-purple-600/60 text-purple-100 text-xs font-semibold transition">Yasaklı Ayini Başlat</button>
        </div>
      `;
      document.getElementById('btn-craft-puppet').addEventListener('click', () => {
        if ((G.soulEssence || 0) < 1 || G.stonesLow < 15) { showToast('1 Ruh Özü ve 15 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.soulEssence -= 1;
        G.stonesLow -= 15;
        G.soulPuppetLv += 1;
        addHeartDemon(10);
        G.bounty += 25;
        SoundFX.danger();
        showToast(`Ruh Kuklası Sv.${G.soulPuppetLv} seviyesine yükseldi! Başına ödül eklendi.`, 'warn');
        renderAll();
      });
      document.getElementById('btn-blood-altar').addEventListener('click', () => {
        G.burnedLifespan += 2;
        G.health = clamp(G.health - 15, 5, 100);
        const qi = addQiProgress(38);
        addHeartDemon(12);
        G.bounty += 30;
        SoundFX.danger();
        showToast(`Kan Sunağı tamamlandı: +%${qi} Qi! Doğru Yol tarikatları izini sürüyor.`, 'warn');
        checkVitalityLimits();
        renderAll();
      });
    }

    // Legacy & Dao Companion Renderer (appended inside renderRelationsTab via hook)
    function getCompanionSynergies() {
      const list = G.daoCompanions || [];
      const harm = G.haremHarmony || 85;
      const syns = [];
      if (list.includes('Prenses Lin Xue') && list.includes('Su Yan')) {
        syns.push({
          name: 'Buz-Ateş Çift Sinerjisi',
          active: harm >= 65,
          desc: harm >= 65 ? 'Aktif: Ortak İnzivada +%25 Qi ve +3% Ateş/Kılıç Yasası!' : 'Kilitli: Uyumu %65 üzerine çıkar.'
        });
      }
      if (list.includes('Bai Mei') && list.includes('Ye Qing')) {
        syns.push({
          name: 'Zehir & Gölge Ağı',
          active: harm >= 55,
          desc: harm >= 55 ? 'Aktif: Düelloda +%18 Yoldaş hasarı ve zehir arındırma!' : 'Kilitli: Uyumu %55 üzerine çıkar.'
        });
      }
      if (list.includes('Prenses Lin Xue') && list.includes('Bai Mei')) {
        syns.push({
          name: 'Yeşim Ayaz Arınması',
          active: harm >= 55,
          desc: harm >= 55 ? 'Aktif: Ortak İnzivada ekstra -%10 İç İblis temizliği!' : 'Kilitli: Uyumu %55 üzerine çıkar.'
        });
      }
      if (G.disciple && list.includes(`${G.disciple.name} (Usta-Çırak)`)) {
        syns.push({
          name: 'Usta-Çırak Evlilik Bağı',
          active: true,
          desc: 'Aktif: Ortak İnzivada ekstra +%18 Qi ve yüksek Dao kavrayışı!'
        });
      }
      if (list.includes('Su Yan') && list.includes('Hanımefendi Su Wan')) {
        syns.push({ name: 'Anka Klanı Tam İttifakı', active: harm >= 70, desc: harm >= 70 ? 'Aktif: Ortak İnzivada +%20 Qi & +5% Ateş Yasası!' : 'Kilitli: Uyumu %70 yap.' });
      }
      if (list.includes('Prenses Lin Xue') && list.includes('Lin Shuang')) {
        syns.push({ name: 'Kuzey Buz Kardeşliği', active: harm >= 70, desc: harm >= 70 ? 'Aktif: Düelloda çifte buz kalkanı & -%10 İç İblis!' : 'Kilitli: Uyumu %70 yap.' });
      }
      if (G.beast && G.beast.humanForm && list.includes(G.beast.humanName)) {
        syns.push({
          name: 'Kadim Canavar Kan Bağı',
          active: true,
          desc: 'Aktif: Ortak İnzivada Kan Hattı Saflığı +%4 ve yüksek düello desteği!'
        });
      }
      return syns;
    }

    function openHaremCrisisModal(customDesc) {
      document.getElementById('hevent-harm-badge').textContent = `Uyum: %${clamp(G.haremHarmony || 0, 0, 100)}`;
      document.getElementById('hevent-desc').textContent = customDesc || `Birden fazla güçlü Dao Yoldaşının bir arada bulunması kıskançlık ve klan gururu sürtüşmesi doğurdu. Bu krizi nasıl çözeceksin?`;
      document.getElementById('modal-harem-event').classList.remove('hidden');
      lucide.createIcons();
    }

    let ROM_CTX = { partner: null, venue: 'bamboo', moment: 'tea' };

    function triggerRomanceNight(partnerName) {
      if (!G || G.gameOver) return;
      const romChk = isRomanceAllowedWith(partnerName);
      if (!romChk.ok) {
        showToast(romChk.reason, 'warn');
        return;
      }
      const harm = clamp(G.haremHarmony || 85, 0, 100);
      if ((G.daoCompanions || []).length > 0 && harm < 45) {
        openHaremCrisisModal('Yoldaşların arasındaki gerilim yüzünden huzurlu bir gece geçirmek zor. Önce uyumu artır.');
        return;
      }
      ROM_CTX = { partner: partnerName, venue: 'bamboo', moment: 'tea' };
      document.getElementById('rom-title').textContent = `Baş Başa Gece — ${partnerName}`;
      const pBtn = document.querySelector('#rom-venue-grid button[data-rvenue="pocket"]');
      if (pBtn) pBtn.disabled = !(G.pocketWorld && G.pocketWorld.unlocked);
      document.getElementById('modal-romance').classList.remove('hidden');
      lucide.createIcons();
    }

    function executeInteractiveRomance() {
      const partner = ROM_CTX.partner;
      if (!partner) return;
      document.getElementById('modal-romance').classList.add('hidden');
      const harm = clamp(G.haremHarmony || 85, 0, 100);
      const isBonded = (G.daoCompanions || []).includes(partner);

      advanceTime(1);
      let qiBase = ROM_CTX.venue === 'pocket' ? 24 : ROM_CTX.venue === 'spring' ? 18 : 14;
      let hdDrop = ROM_CTX.venue === 'bamboo' ? -15 : -10;
      if (ROM_CTX.venue === 'spring') G.health = clamp(G.health + 20, 0, 100);
      if (ROM_CTX.moment === 'resonance' || ROM_CTX.venue === 'pocket') {
        G.laws.sword = Math.min(100, (G.laws.sword || 0) + 3);
        G.laws.fire = Math.min(100, (G.laws.fire || 0) + 3);
      }

      const qi = addQiProgress(qiBase);
      const hd = addHeartDemon(hdDrop);
      const affGain = ROM_CTX.moment === 'tea' ? 8 : 5;
      addNpcRelation(partner, 'Müttefik', 'Unutulmaz bir gece paylaştınız.', affGain);

      // Morning Memento gift
      let mementoText = '';
      if (ROM_CTX.moment === 'secrets' || rand(1, 100) <= 55) {
        const giftId = partner.includes('Bai Mei') ? 'detox_pill' : partner.includes('Su') ? 'qi_pill' : 'spirit_herb';
        addInventory(giftId, 1);
        mementoText = ` Sabah uyandığında ${partner} başucuna 1 ${ITEMS[giftId].name} bırakmıştı.`;
      }

      // Secrecy / Rumor risk if meeting secretly outside bonded Dao Companions (and not in Pocket World)
      let rumorText = '';
      if (!isBonded && (G.daoCompanions || []).length > 0 && ROM_CTX.venue !== 'pocket' && rand(1, 100) <= 35) {
        G.haremHarmony = clamp(harm - 12, 10, 100);
        rumorText = ' Ancak gizli buluşmanın fısıltısı diğer yoldaşlarına ulaştı (-%12 Uyum)!';
      } else {
        G.haremHarmony = clamp(harm + 14, 0, 100);
      }

      SoundFX.enlighten();
      triggerFx('gold');
      let msg = `Fenerler kısılırken ${partner} ile derin ve huzurlu bir gece geçirdin (+%${qi} Qi, ${hd}% İç İblis).${mementoText}${rumorText}`;

      if (!Array.isArray(G.heirs)) G.heirs = [];
      if (!Array.isArray(G.expectingHeirs)) G.expectingHeirs = [];
      const totalPlanned = G.heirs.length + G.expectingHeirs.length;
      const alreadyExpecting = G.expectingHeirs.some(e => e.parent === partner);
      if (G.wantHeirs && !alreadyExpecting && totalPlanned < 4 && rand(1, 100) <= 22) {
        G.expectingHeirs.push({ parent: partner, monthsLeft: 9 });
        msg += ` Soyunuzdan yeni bir varis 9 ay sonra dünyaya gelecek!`;
        showToast(`${partner} ile yeni bir varis bekleniyor (9 Ay)!`, 'success');
      } else {
        showToast(`${partner} ile gece tamamlandı (+%${qi} Qi).`, 'success');
      }
      G.lastOutcome = { text: msg, deltas: ['+1 Ay', `+%${qi} Qi`, `${hd}% İç İblis`] };
      renderAll();
    }

    function renderLegacyPanel() {
      const box = document.getElementById('legacy-panel');
      if (!box) return;
      if (!Array.isArray(G.daoCompanions)) G.daoCompanions = G.daoCompanion ? [G.daoCompanion] : [];
      if (!G.companionLevels) G.companionLevels = {};
      if (typeof G.haremHarmony !== 'number') G.haremHarmony = 85;

      const companions = G.daoCompanions;
      const harm = clamp(G.haremHarmony, 0, 100);
      const harmLabel = harm >= 75 ? 'Yüksek Uyum' : harm >= 45 ? 'Dengeli' : 'Kriz / Kıskançlık';
      const harmColor = harm >= 75 ? 'text-teal-300' : harm >= 45 ? 'text-amber-300' : 'text-rose-400';
      const eligibleNew = G.npcs.find(n => !n.dead && !companions.includes(n.name) && (n.affinity || 0) >= (companions.length === 0 ? 75 : 85));
      const syns = getCompanionSynergies();
      const compStageNames = ['', 'Qi Yoğunlaştırma', 'Temel İnşası', 'Altın Çekirdek', 'Ruh Bebek'];

      const compChips = companions.length
        ? `<div class="space-y-1.5 pt-1">${companions.map(name => {
            const mc = MAIN_CHARACTERS.find(c => c.name === name) || (G.beast && G.beast.humanName === name ? { img: ART.charBeastHuman } : null);
            const lv = clamp(G.companionLevels[name] || 1, 1, 4);
            const isHead = G.headCompanion === name;
            return `
              <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-purple-950/45 border ${isHead ? 'border-amber-400/70' : 'border-purple-700/40'} text-[11px]">
                <div class="flex items-center gap-2 min-w-0">
                  ${mc ? `<img src="${mc.img}" class="w-6 h-6 rounded-full object-cover shrink-0" alt=""/>` : ''}
                  <div class="truncate">
                    <span class="font-bold text-slate-100">${isHead ? '👑 ' : ''}${name}</span>
                    <span class="text-[10px] text-teal-300 ml-1">(${compStageNames[lv]})</span>
                  </div>
                </div>
                <button type="button" data-set-head="${name}" class="px-2 py-0.5 rounded bg-slate-900 hover:bg-amber-600 hover:text-slate-950 text-[10px] text-amber-200 shrink-0 transition">
                  ${isHead ? 'Eşit Yap' : 'Baş Yoldaş'}
                </button>
              </div>
            `;
          }).join('')}</div>`
        : `<p class="text-[11px] text-slate-400">Henüz Dao Yoldaşın yok. Ana karakter kartlarından ilişkiyi +75 üzerine çıkarıp bağ kurabilirsin. Yoldaşların seninle birlikte aşama atlar ve düellolarda savaşır.</p>`;

      const synHtml = syns.length
        ? `<div class="space-y-1 pt-1">${syns.map(sy => `<div class="text-[10px] px-2 py-1 rounded-lg border ${sy.active ? 'bg-teal-950/50 border-teal-500/60 text-teal-200' : 'bg-slate-900 border-slate-800 text-slate-400'}"><strong>✦ ${sy.name}:</strong> ${sy.desc}</div>`).join('')}</div>`
        : '';

      const partnerHtml = `
        <div class="p-3.5 rounded-xl bg-[#0c0e13] border border-purple-500/45 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <div class="text-xs font-bold text-purple-200">Dao Yoldaşları (${companions.length})</div>
            ${companions.length > 0 ? `<span class="text-[10px] font-semibold ${harmColor}">Uyum: %${harm} · ${harmLabel}</span>` : ''}
          </div>
          ${compChips}
          ${synHtml}
          ${companions.length > 0 ? `
            <div class="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden">
              <div class="h-full ${harm >= 75 ? 'bg-teal-500' : harm >= 45 ? 'bg-amber-400' : 'bg-rose-500'}" style="width:${harm}%"></div>
            </div>
            <div class="grid grid-cols-2 gap-1.5 pt-1">
              <button id="btn-romance-night" type="button" class="py-1.5 px-2 rounded-lg bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 text-white font-bold text-[11px] transition">🌙 Baş Başa Gece (Yakınlaşma)</button>
              <button id="btn-dual-cult" type="button" class="py-1.5 px-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-[11px] transition">Ortak İnziva (6 Ay)</button>
              <button id="btn-balance-harmony" type="button" class="py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-amber-600 hover:text-slate-950 text-slate-200 font-semibold text-[11px] transition">Adil Paylaşım (20 Taş)</button>
              <button id="btn-upgrade-companions" type="button" class="py-1.5 px-2 rounded-lg bg-teal-950/80 hover:bg-teal-600 hover:text-slate-950 border border-teal-700/60 text-teal-200 font-semibold text-[11px] transition">Yoldaş Geliştir (25 Taş)</button>
            </div>
          ` : `
            <button id="btn-bond-companion" type="button" ${eligibleNew ? '' : 'disabled'} class="w-full py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white font-bold text-xs transition">
              ${eligibleNew ? `${eligibleNew.name} ile Dao Yoldaşı Ol` : 'İlişki +75 Gerekli'}
            </button>
          `}
        </div>
      `;

      const discBondedName = G.disciple ? `${G.disciple.name} (Usta-Çırak)` : '';
      const discAlreadyBonded = G.disciple && companions.includes(discBondedName);
      // Independent Master (Shifu) Catalog — No Sect Required, Inspect Stats, Opposite-Gender Dao Eşi Allowed
      const MASTER_CATALOG = [
        { id: 'm_han_bing', name: 'Buz Kılıcı Üstadı Han Bing', gender: 'female', realmIdx: 13, lawKey: 'sword', lawName: 'Kılıç Yasası', reqRealm: 2, img: ART.charIceSister, temperament: 'Soğukkanlı, disiplinli ve öğrencisini canı pahasına korur', bonusDesc: 'Derslerde Kılıç Yasası +%6 & Yüksek Qi aktarımı' },
        { id: 'm_yan_qing', name: 'Kızıl Alev Simyacısı Yan Qing', gender: 'female', realmIdx: 14, lawKey: 'fire', lawName: 'Ateş Yasası & Simya', reqRealm: 4, img: ART.charFlameLady, temperament: 'Tutkulu, keskin zekâlı ve nadir iksirlerin ustası', bonusDesc: 'Derslerde Ateş Yasası +%6 & Simya/Hap desteği' },
        { id: 'm_xue_mei', name: 'Gölge Ay Azizesi Xue Mei', gender: 'female', realmIdx: 15, lawKey: 'space', lawName: 'Uzay Yasası & Gölge', reqRealm: 5, img: ART.charNightLady, temperament: 'Gizemli, acımasız ve yalnızca hırslı dahileri kabul eder', bonusDesc: 'Derslerde Uzay Yasası +%6 & Yüksek Savaş sezgisi' },
        { id: 'm_chen', name: 'Kırık Kılıç Münzevisi Usta Chen', gender: 'male', realmIdx: 14, lawKey: 'sword', lawName: 'Kılıç & Beden', reqRealm: 2, img: ART.charSword, temperament: 'Sert, az konuşan kadim bir savaş münzevisi', bonusDesc: 'Derslerde +Beden direnci & Kılıç Yasası +%6' },
        { id: 'm_lin_xuan', name: 'Yıldız Gök Bilgesi Lin Xuan', gender: 'male', realmIdx: 18, lawKey: 'time', lawName: 'Zaman Yasası', reqRealm: 6, img: ART.charAlchemist, temperament: 'Bilge, mesafeli ve göklerin akışını okuyan kadim üstat', bonusDesc: 'Derslerde Zaman Yasası +%6 & Aydınlanma şansı' }
      ];

      if (!Array.isArray(G.disciplePool) || G.disciplePool.length === 0) {
        G.disciplePool = [
          { name: 'Lin Mei', gender: 'female', root: 'Buz Kılıcı Ruhu (Nadir)', trait: 'Soğukkanlı & Sadık', bonus: 'Savaş & Kılıç (+%10)', img: ART.charIce },
          { name: 'Su Qing', gender: 'female', root: 'Yeşim Lotus Simya Kökü', trait: 'Zeki & Şifacı', bonus: 'Qi & Simya Desteği', img: ART.charLotusLady },
          { name: 'Chen Mo', gender: 'male', root: 'Kara Yıldırım Kökü', trait: 'Azimli & Sert', bonus: 'Beden & Savunma', img: ART.charSword }
        ];
      }

      // Independent Master (Shifu) Panel HTML
      let masterHtml = '';
      if (G.master) {
        const mObj = MASTER_CATALOG.find(x => x.id === G.master.id) || G.master;
        const mAff = G.master.affinity || 25;
        const mRealmObj = getRealmObj(mObj.realmIdx || 13);
        const mAlreadyBonded = (G.daoCompanions || []).includes(mObj.name);
        const mRomChk = isRomanceAllowedWith({ name: mObj.name, gender: mObj.gender, realmIdx: mObj.realmIdx });
        const canMasterBond = mRomChk.ok && mAff >= 80 && !mAlreadyBonded;
        masterHtml = `
          <div class="p-3.5 rounded-xl bg-gradient-to-r from-purple-950/35 to-[#0c0e13] border border-purple-500/50 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2.5">
                <img src="${mObj.img || ART.charIceSister}" alt="${mObj.name}" class="w-11 h-11 rounded-xl object-cover border border-purple-400/60 shrink-0" />
                <div>
                  <div class="text-xs font-bold text-purple-200">🎓 Ustan (Shifu): ${mObj.gender === 'female' ? '♀' : '♂'} ${mObj.name}</div>
                  <div class="text-[10px] text-amber-300">${mRealmObj.name} (${mRealmObj.sub}) · ${mObj.lawName} · İlişki: +${mAff}/100</div>
                </div>
              </div>
              <span class="text-[9px] px-2 py-0.5 rounded-full bg-slate-900 border border-teal-500/40 text-teal-300">Tarikattan Bağımsız</span>
            </div>
            <p class="text-[11px] text-slate-400">${mObj.temperament}. ${mObj.bonusDesc}.</p>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              <button id="btn-master-lesson" type="button" class="py-1.5 px-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-[11px] transition">Ders Al (2 Ay · 15 Taş)</button>
              <button id="btn-master-gift" type="button" ${mAff < 40 ? 'disabled' : ''} class="py-1.5 px-2 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-slate-950 font-bold text-[11px] transition">${mAff >= 40 ? 'İksir / Destek İste' : 'Destek (+40 İlişki)'}</button>
              <button id="btn-master-chat" type="button" class="py-1.5 px-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-[11px] transition">💬 Ustanla Konuş</button>
              <button id="btn-master-bond" type="button" ${canMasterBond ? '' : 'disabled'} class="py-1.5 px-2 rounded-lg bg-gradient-to-r from-rose-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 disabled:opacity-40 text-white font-bold text-[11px] transition">
                ${mAlreadyBonded ? '✓ Dao Eşin (Usta)' : !mRomChk.ok ? (mObj.gender === (G.gender || 'male') ? 'Saygın Usta' : 'Aşama Uçurumu') : mAff < 80 ? `Dao Eşi (+80 · Şu an ${mAff})` : '💍 Usta ile Dao Eşi Ol'}
              </button>
            </div>
            <div class="flex justify-end">
              <button id="btn-master-leave" type="button" class="text-[10px] text-rose-300/80 hover:text-rose-200 underline">Ustadan Ayrıl</button>
            </div>
          </div>`;
      } else {
        masterHtml = `
          <div class="p-3.5 rounded-xl bg-[#0c0e13] border border-purple-500/35 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="text-xs font-bold text-purple-200">🎓 Bağımsız Usta (Shifu) Edin — Özellik Paneli &amp; Canlı AI</div>
                <div class="text-[10px] text-slate-400">Hiçbir tarikata bağlı kalmadan üstat seçebilirsin; Canlı AI açıkken seçimin doğrudan özel bir <strong>Usta-Çırak Kabul Sahnesi</strong> başlatır veya hikâye içinde organik usta arayabilirsin.</div>
              </div>
              <button id="btn-ai-seek-master" type="button" class="px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-amber-600 hover:from-purple-500 hover:to-amber-500 text-white text-[10px] font-bold transition shrink-0">✨ Canlı AI'da Usta Ara</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${MASTER_CATALOG.map(m => {
                const locked = G.realmIdx < m.reqRealm;
                const rObj = getRealmObj(m.realmIdx);
                return `
                  <div class="p-2.5 rounded-xl bg-[#11141e] border border-slate-800 flex flex-col justify-between gap-2">
                    <div class="flex items-start gap-2.5">
                      <img src="${m.img}" alt="${m.name}" class="w-10 h-10 rounded-lg object-cover border border-purple-500/40 shrink-0" />
                      <div class="text-[11px] space-y-0.5">
                        <div class="font-bold text-slate-100">${m.gender === 'female' ? '♀' : '♂'} ${m.name}</div>
                        <div class="text-[10px] text-amber-300">${rObj.name} · ${m.lawName}</div>
                        <div class="text-[10px] text-slate-400">${m.temperament}</div>
                        <div class="text-[10px] text-teal-300">${m.bonusDesc}</div>
                      </div>
                    </div>
                    <button type="button" data-pick-master="${m.id}" ${locked ? 'disabled' : ''} class="w-full py-1.5 rounded-lg ${locked ? 'bg-slate-800 text-slate-500' : 'bg-purple-600 hover:bg-purple-500 text-white'} font-bold text-[11px] transition">${locked ? `🔒 En az ${getRealmObj(m.reqRealm).name} (${getRealmObj(m.reqRealm).sub})` : 'Usta Olarak Seç (30 Taş)'}</button>
                  </div>
                `;
              }).join('')}
            </div>
          </div>`;
      }

      const discGender = (G.disciple && G.disciple.gender) ? G.disciple.gender : (G.disciple && /(Lin Mei|Su Qing|Yue|Xue|Qing|Mei)/i.test(G.disciple.name) ? 'female' : 'male');
      const discOppositeOk = G.disciple ? (discGender !== (G.gender || 'male')) : false;
      const discHtml = G.disciple
        ? `<div class="p-3.5 rounded-xl bg-[#0c0e13] border border-amber-500/40 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <div class="text-xs font-bold text-amber-200">Çırağın: ${discGender === 'female' ? '♀' : '♂'} ${G.disciple.name} (Sv.${G.disciple.level})</div>
              <span class="text-[10px] text-teal-300">${G.disciple.root || 'Ruhani Yetenek'} · ${G.disciple.level >= 4 ? 'Olgun Gelişimci' : 'Eğitimde'}</span>
            </div>
            <p class="text-[11px] text-slate-400">${G.disciple.trait ? `${G.disciple.trait} · ${G.disciple.bonus || ''}. ` : ''}Çırağın seninle birlikte büyür; Sv.4 olduğunda karşı cinsiyetteyse Usta–Çırak Dao Eşi bağı kurabilirsin.</p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
              <button id="btn-chat-disciple" type="button" class="py-1.5 px-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-xs transition">💬 Çırakla Konuş</button>
              <button id="btn-train-disciple" type="button" class="py-1.5 px-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs transition">Eğit (3 Ay · 10 Taş)</button>
              <button id="btn-marry-disciple" type="button" ${G.disciple.level < 4 || discAlreadyBonded || !discOppositeOk ? 'disabled' : ''} class="py-1.5 px-2 rounded-lg bg-gradient-to-r from-purple-600 to-rose-600 hover:from-purple-500 hover:to-rose-500 disabled:opacity-40 text-white font-bold text-xs transition">
                ${discAlreadyBonded ? '✓ Dao Eşin' : !discOppositeOk ? 'Yeminli Çırak (Aynı Cinsiyet)' : G.disciple.level >= 4 ? '💍 Usta–Çırak Dao Eşi' : 'Dao Eşi İçin Sv.4 Gerekli'}
              </button>
            </div>
          </div>`
        : `<div class="p-3.5 rounded-xl bg-[#0c0e13] border border-slate-800 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="text-xs font-bold text-amber-200">Çırak Adayları — Cinsiyet &amp; Özellik Görerek Seç</div>
                <p class="text-[10px] text-slate-400">Beğendiğin yeteneği 25 Alt Taşla çırağın yap; seninle birlikte güçlenir.</p>
              </div>
              <button id="btn-refresh-disciples" type="button" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-200 text-[10px] font-bold transition">🔄 Adayları Yenile (5 Taş)</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              ${G.disciplePool.map((cand, cIdx) => `
                <div class="p-2.5 rounded-xl bg-[#11141e] border border-slate-800 flex flex-col justify-between gap-2">
                  <div class="space-y-0.5 text-[11px]">
                    <div class="font-bold text-slate-100">${cand.gender === 'female' ? '♀' : '♂'} ${cand.name}</div>
                    <div class="text-[10px] text-teal-300">${cand.root}</div>
                    <div class="text-[10px] text-slate-400">${cand.trait}</div>
                    <div class="text-[10px] text-amber-300">✦ ${cand.bonus}</div>
                  </div>
                  <button type="button" data-pick-disc="${cIdx}" class="w-full py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-[11px] transition">Çırak Al (25 Taş)</button>
                </div>
              `).join('')}
            </div>
          </div>`;

      box.innerHTML = partnerHtml + masterHtml + discHtml;

      // Head Companion / Equality Toggle
      box.querySelectorAll('button[data-set-head]').forEach(b => b.addEventListener('click', () => {
        const nm = b.dataset.setHead;
        if (G.headCompanion === nm) {
          G.headCompanion = null;
          G.haremHarmony = clamp((G.haremHarmony || 80) + 10, 0, 100);
          showToast('Eşitlik ilkesi ilan edildi (+%10 Uyum).', 'success');
        } else {
          G.headCompanion = nm;
          addNpcRelation(nm, 'Dao Yoldaşı', 'Onu Baş Yoldaşın ilan ettin.', 12);
          if (G.daoCompanions.length >= 2) {
            G.haremHarmony = clamp((G.haremHarmony || 80) - 8, 10, 100);
            showToast(`${nm} Baş Yoldaş oldu (+%20 Düello Desteği, diğerlerinde -%8 Uyum).`, 'warn');
          } else {
            showToast(`${nm} Baş Yoldaş ilan edildi!`, 'success');
          }
        }
        renderAll();
      }));

      const btnRom = document.getElementById('btn-romance-night');
      if (btnRom) btnRom.addEventListener('click', () => {
        const partner = G.headCompanion || pick(companions);
        triggerRomanceNight(partner);
      });

      // Render Lantern Festival & Jade Letters
      const festSel = document.getElementById('festival-guest-select');
      const festBtn = document.getElementById('btn-attend-festival');
      if (festSel && festBtn) {
        const guests = MAIN_CHARACTERS.map(c => c.name);
        festSel.innerHTML = guests.map(n => `<option value="${n}">${n}</option>`).join('');
        const isFestSeason = G.seasonIdx === 0 || G.seasonIdx === 2; // İlkbahar / Sonbahar
        const alreadyThisYear = G.lastFestivalYear === G.year;
        festBtn.disabled = !isFestSeason || alreadyThisYear || G.gameOver;
        festBtn.textContent = alreadyThisYear ? 'Katılındı ✓' : isFestSeason ? 'Davet Et' : 'Mevsim Bekle';
      }

      const lBox = document.getElementById('jade-letters-box');
      const lBadge = document.getElementById('letters-count-badge');
      if (lBox && lBadge) {
        const lts = G.jadeLetters || [];
        lBadge.textContent = `${lts.length} Mektup`;
        lBox.innerHTML = lts.length
          ? lts.map(l => `<div class="p-2 rounded-lg bg-[#0a0b0e] border border-slate-800"><strong class="text-teal-300">${l.from}:</strong> ${l.text}</div>`).join('')
          : `<div class="text-slate-500">Yıllar geçtikçe yakın karakterlerden Yeşim Mektuplar gelecektir.</div>`;
      }

      // Want Heirs Toggle & 9-Month Expecting Banner
      const wBtn = document.getElementById('btn-toggle-want-heirs');
      if (wBtn) {
        wBtn.textContent = G.wantHeirs ? 'Varis İsteği: Açık ✓' : 'Varis İsteği: Kapalı';
        wBtn.className = `px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition ${G.wantHeirs ? 'bg-emerald-950/70 border-emerald-500/60 text-emerald-200' : 'bg-slate-900 border-slate-700 text-slate-400'}`;
      }
      const expBox = document.getElementById('expecting-heirs-box');
      if (expBox) {
        const exps = G.expectingHeirs || [];
        if (exps.length > 0) {
          expBox.classList.remove('hidden');
          expBox.innerHTML = exps.map(e => `⏳ <strong>${e.parent}</strong> ile beklenen varisin doğumuna <strong>${e.monthsLeft} ay</strong> kaldı.`).join('<br/>');
        } else {
          expBox.classList.add('hidden');
        }
      }

      // Render Heirs Panel (Clan Lineage only — no playable heir takeover)
      const hPanel = document.getElementById('heirs-panel');
      const hBadge = document.getElementById('heirs-count-badge');
      if (hPanel && hBadge) {
        const heirs = G.heirs || [];
        hBadge.textContent = `${heirs.length} Varis`;
        hPanel.innerHTML = heirs.length === 0
          ? `<div class="col-span-full text-xs text-slate-500">Henüz bir varisin yok. Gönüllü Dao Yoldaşınla "Baş Başa Gece" paylaştıkça soyunuzdan varisler doğabilir.</div>`
          : heirs.map((h, i) => `
              <div class="p-3 rounded-xl bg-[#0c0e13] border border-amber-500/35 space-y-1.5 text-xs">
                <div class="flex items-center justify-between gap-2">
                  <strong class="text-amber-200">${h.name}</strong>
                  <span class="text-[10px] text-teal-300">Yaş ${h.age} · Sv.${h.level}</span>
                </div>
                <div class="text-[11px] text-slate-400">Ebeveyn: ${h.parent} · Kan Saflığı %${h.bloodPurity}</div>
                <div class="text-[10px] text-purple-300 truncate">Miras Kök: ${h.rootName}</div>
                <button type="button" data-train-heir="${i}" class="w-full py-1 rounded-lg bg-slate-800 hover:bg-amber-600 hover:text-slate-950 text-slate-200 text-[11px] font-semibold transition">Varisi Eğit (12 Taş → Klan Gücü +10)</button>
              </div>
            `).join('');
        hPanel.querySelectorAll('button[data-train-heir]').forEach(b => b.addEventListener('click', () => {
          const h = G.heirs[Number(b.dataset.trainHeir)];
          if (!h) return;
          if (G.stonesLow < 12) { showToast('12 Alt Ruh Taşı gerekli!', 'warn'); return; }
          G.stonesLow -= 12;
          h.level += 1;
          G.karma += 5;
          showToast(`${h.name} Sv.${h.level} seviyesine ulaştı! Klan itibarın arttı.`, 'success');
          renderAll();
        }));
      }

      const btnDual = document.getElementById('btn-dual-cult');
      if (btnDual) btnDual.addEventListener('click', () => {
        if (harm < 40) {
          openHaremCrisisModal('Yoldaşların arasındaki gerginlik Ortak İnzivaya engel oluyor! Önce krizi çözmelisin.');
          return;
        }
        advanceTime(6);
        const activeSyns = syns.filter(x => x.active);
        const harmFactor = harm >= 75 ? 1.25 : 1.0;
        const countBonus = 1 + Math.min(companions.length - 1, 3) * 0.22 + (activeSyns.some(x => x.name.includes('Buz-Ateş')) ? 0.25 : 0);
        const qi = addQiProgress(Math.round(32 * harmFactor * countBonus));
        const extraHd = activeSyns.some(x => x.name.includes('Yeşim Ayaz')) ? -10 : 0;
        const hd = addHeartDemon(-16 + extraHd);
        if (activeSyns.some(x => x.name.includes('Buz-Ateş'))) {
          G.laws.fire = Math.min(100, (G.laws.fire || 0) + 3);
          G.laws.sword = Math.min(100, (G.laws.sword || 0) + 3);
        }
        if (activeSyns.some(x => x.name.includes('Zehir & Gölge'))) {
          G.pillPoison = Math.max(0, G.pillPoison - 10);
        }
        if (activeSyns.some(x => x.name.includes('Kadim Canavar'))) {
          G.bloodline.purity = Math.min(100, (G.bloodline.purity || 10) + 4);
        }
        G.haremHarmony = clamp(harm + 6, 0, 100);
        SoundFX.enlighten();
        triggerFx('jade');
        showToast(`Ortak Dao İnzivası (${companions.length} Yoldaş): +%${qi} Qi, ${hd}% İç İblis!`, 'success');
        renderAll();
      });

      const btnHarm = document.getElementById('btn-balance-harmony');
      if (btnHarm) btnHarm.addEventListener('click', () => {
        if (G.stonesLow < 20) { showToast('Adil kaynak paylaşımı için 20 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesLow -= 20;
        G.haremHarmony = clamp(harm + 22, 0, 100);
        SoundFX.click();
        showToast(`Kaynaklarını adil paylaştın — Yoldaş Uyumu %${G.haremHarmony} oldu!`, 'success');
        renderAll();
      });

      const btnUpComp = document.getElementById('btn-upgrade-companions');
      if (btnUpComp) btnUpComp.addEventListener('click', () => {
        if (G.stonesLow < 25) { showToast('Yoldaşlarını geliştirmek için 25 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesLow -= 25;
        companions.forEach(nm => {
          G.companionLevels[nm] = Math.min(4, (G.companionLevels[nm] || 1) + 1);
        });
        SoundFX.gong();
        showToast('Tüm Dao Yoldaşların bir üst aşamaya yükseldi! Düello destekleri güçlendi.', 'success');
        renderAll();
      });

      const btnBond = document.getElementById('btn-bond-companion');
      if (btnBond && eligibleNew) btnBond.addEventListener('click', () => {
        const romChk = isRomanceAllowedWith(eligibleNew);
        if (!romChk.ok) { showToast(romChk.reason, 'warn'); return; }
        G.daoCompanions.push(eligibleNew.name);
        G.companionLevels[eligibleNew.name] = 1;
        G.daoCompanion = eligibleNew.name;
        SoundFX.gong();
        showToast(`${eligibleNew.name} artık senin Dao Yoldaşın!`, 'success');
        renderAll();
      });

      // Master Selection & Interaction Handlers
      box.querySelectorAll('button[data-pick-master]').forEach(btn => btn.addEventListener('click', () => {
        const m = MASTER_CATALOG.find(x => x.id === btn.dataset.pickMaster);
        if (!m) return;
        if (G.realmIdx < m.reqRealm) { showToast(`Bu usta için en az ${getRealmObj(m.reqRealm).name} (${getRealmObj(m.reqRealm).sub}) gerekli!`, 'warn'); return; }
        const passedExam = getAttr('comprehension') >= 7 || G.realmIdx >= (m.reqRealm + 2);
        if (!passedExam) {
          if (G.stonesLow < 30) { showToast('Yetenek Sınavı (Kavrayış 7+) geçilemedi; kabul töreni için 30 Alt Taş gerekli!', 'warn'); return; }
          G.stonesLow -= 30;
        } else {
          showToast('✦ Yüksek Kavrayışınla Yetenek Sınavını geçtin — Usta seni 0 Taşla kabul etti!', 'success');
        }
        advanceTime(1);
        G.master = { id: m.id, name: m.name, gender: m.gender, realmIdx: m.realmIdx, lawKey: m.lawKey, lawName: m.lawName, img: m.img, affinity: 28, lastGiftYear: 0 };
        addNpcRelation(m.name, 'Usta (Shifu)', `${m.lawName} alanında bağımsız ustan oldu.`, 28, { gender: m.gender, realmIdx: m.realmIdx });
        if (Array.isArray(G.aiMemory)) G.aiMemory.push(`[Yıl ${G.year}] Tarikattan bağımsız olarak ${m.name}'i ustası (Shifu) olarak kabul etti.`);
        SoundFX.gong(); triggerFx('gold');
        showToast(`🎓 ${m.name} artık senin bağımsız ustan (Shifu)!`, 'success');
        renderAll();
        if (LIVE_AI_ENABLED) {
          switchTab('scene');
          generateLiveAiScene(`Tarikattan bağımsız olarak ${m.name} (${getRealmObj(m.realmIdx).name} · ${m.lawName}) ile karşılaşıp onun çırağı olmak için sınava giriyorum ve usta-çırak töreni başlıyor.`);
        }
      }));
      const btnSeekM = document.getElementById('btn-ai-seek-master');
      if (btnSeekM) btnSeekM.addEventListener('click', () => {
        if (!LIVE_AI_ENABLED) {
          showToast('Bu özellik için önce üstteki "✨ Canlı AI" butonundan Canlı AI modunu açmalısın!', 'warn');
          return;
        }
        switchTab('scene');
        generateLiveAiScene(`Bulunduğum ${getLocationObj().name} bölgesinde tarikattan bağımsız, gizemli ve güçlü bir münzevi usta (Shifu) izini sürüyorum; beni sınayacak bir üstatla karşılaşmak istiyorum.`);
      });

      const btnMLesson = document.getElementById('btn-master-lesson');
      if (btnMLesson && G.master) btnMLesson.addEventListener('click', () => {
        if (G.stonesLow < 15) { showToast('Ders için 15 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesLow -= 15; advanceTime(2);
        const qi = addQiProgress(22);
        if (G.master.lawKey && G.laws) G.laws[G.master.lawKey] = Math.min(100, (G.laws[G.master.lawKey] || 0) + 6);
        G.master.affinity = clamp((G.master.affinity || 25) + 12, 0, 100);
        addNpcRelation(G.master.name, 'Usta (Shifu)', 'Ustandan derin Dao eğitimi aldın.', 10, { gender: G.master.gender, realmIdx: G.master.realmIdx });
        SoundFX.enlighten();
        showToast(`${G.master.name} ile talim tamamlandı (+%${qi} Qi, Yasa +%6, +12 Usta Bağı)!`, 'success');
        renderAll();
      });

      const btnMGift = document.getElementById('btn-master-gift');
      if (btnMGift && G.master) btnMGift.addEventListener('click', () => {
        if ((G.master.affinity || 0) < 40) return;
        if (G.year <= (G.master.lastGiftYear || 0)) { showToast('Bu yıl ustanın desteğini zaten aldın.', 'info'); return; }
        G.master.lastGiftYear = G.year;
        addInventory(G.realmIdx >= 8 ? 'bt_pill' : 'qi_pill', 1);
        G.stonesLow += 25;
        SoundFX.enlighten();
        showToast(`${G.master.name} sana 1 nadir hap ve +25 Taş destek verdi!`, 'success');
        renderAll();
      });

      const btnMChat = document.getElementById('btn-master-chat');
      if (btnMChat && G.master) btnMChat.addEventListener('click', () => {
        openNpcChat({ name: G.master.name, role: `Bağımsız Ustan (${G.master.lawName})`, archetype: 'neutral', img: G.master.img || ART.charIceSister, affinity: G.master.affinity || 30 });
      });

      const btnMBond = document.getElementById('btn-master-bond');
      if (btnMBond && G.master) btnMBond.addEventListener('click', () => {
        const romChk = isRomanceAllowedWith({ name: G.master.name, gender: G.master.gender, realmIdx: G.master.realmIdx });
        if (!romChk.ok) { showToast(romChk.reason, 'warn'); return; }
        if ((G.master.affinity || 0) < 80) { showToast('Ustanla Dao Eşi olabilmek için en az +80 ilişki gerekli!', 'warn'); return; }
        if (!Array.isArray(G.daoCompanions)) G.daoCompanions = [];
        if (G.daoCompanions.includes(G.master.name)) return;
        G.daoCompanions.push(G.master.name);
        G.daoCompanion = G.master.name;
        G.companionLevels[G.master.name] = 3;
        addNpcRelation(G.master.name, 'Dao Yoldaşı', 'Usta–Çırak sınırını aşarak efsanevi Dao Eşi oldunuz.', 20, { gender: G.master.gender, realmIdx: G.master.realmIdx });
        if (!G.titles.includes('Usta–Çırak Kader Bağı')) G.titles.push('Usta–Çırak Kader Bağı');
        if (Array.isArray(G.aiMemory)) G.aiMemory.push(`[Yıl ${G.year}] Bağımsız ustası ${G.master.name} ile Usta-Çırak sınırını aşıp Dao Eşi oldu!`);
        SoundFX.gong(); triggerFx('gold');
        showToast(`💍 ${G.master.name} artık hem ustan hem de Dao Eşin!`, 'success');
        renderAll();
      });

      const btnMLeave = document.getElementById('btn-master-leave');
      if (btnMLeave && G.master) btnMLeave.addEventListener('click', () => {
        showToast(`${G.master.name} ile usta-çırak eğitimini sonlandırdın.`, 'info');
        G.master = null;
        renderAll();
      });

      // Disciple Candidate Pool & Selection
      const btnRefDisc = document.getElementById('btn-refresh-disciples');
      if (btnRefDisc) btnRefDisc.addEventListener('click', () => {
        if (G.stonesLow < 5) { showToast('Adayları yenilemek için 5 Alt Taş gerekli!', 'warn'); return; }
        G.stonesLow -= 5;
        const fNames = ['Xiao Yun', 'Lin Mei', 'Su Qing', 'Bai Xue', 'Yue Lan', 'Tang Ning', 'Hua Ling'];
        const mNames = ['Chen Mo', 'Xiao Yu', 'Gu Feng', 'Zhao Tian', 'Lu Chen', 'Han Wei'];
        const roots = ['Buz Kılıcı Kökü (Nadir)', 'Kızıl Alev Kökü', 'Yeşim Simya Kökü', 'Gölge Yıldırım Kökü', 'Gök Rüzgarı Kökü', 'Saf Toprak Kökü'];
        const traits = ['Soğukkanlı Dahi', 'Sadık & Azimli', 'Zeki & Kurnaz', 'Korkusuz Savaşçı', 'Dingin & Bilge'];
        const bonuses = ['Savaş & Kılıç (+%10)', 'Qi & Simya Desteği', 'Beden & Savunma', 'Keşif & Hazine Sezgisi'];
        G.disciplePool = [0, 1, 2].map(idx => {
          const isFem = idx < 2 ? true : Math.random() < 0.5;
          return {
            name: pick(isFem ? fNames : mNames),
            gender: isFem ? 'female' : 'male',
            root: pick(roots),
            trait: pick(traits),
            bonus: pick(bonuses),
            img: isFem ? ART.charIce : ART.charSword
          };
        });
        SoundFX.click();
        renderAll();
      });

      box.querySelectorAll('button[data-pick-disc]').forEach(btn => btn.addEventListener('click', () => {
        const cand = (G.disciplePool || [])[Number(btn.dataset.pickDisc)];
        if (!cand) return;
        if (G.stonesLow < 25) { showToast('25 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesLow -= 25;
        G.disciple = { ...cand, level: 1 };
        addNpcRelation(cand.name, 'Çırak', `${cand.root} yeteneğine sahip çırağın oldu.`, 45, { gender: cand.gender, realmIdx: Math.max(0, G.realmIdx - 2) });
        SoundFX.enlighten();
        showToast(`${cand.name} (${cand.gender === 'female' ? 'Kadın' : 'Erkek'} · ${cand.root}) çırağın olarak yemin etti!`, 'success');
        renderAll();
      }));
      const btnChatDisc = document.getElementById('btn-chat-disciple');
      if (btnChatDisc && G.disciple) btnChatDisc.addEventListener('click', () => {
        openNpcChat({
          name: G.disciple.name,
          role: `Çırağın (Sv.${G.disciple.level})`,
          archetype: 'disciple',
          img: G.avatarImg || ART.charSword,
          affinity: 70 + G.disciple.level * 5
        });
      });
      const btnTr = document.getElementById('btn-train-disciple');
      if (btnTr) btnTr.addEventListener('click', () => {
        if (G.stonesLow < 10) { showToast('10 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesLow -= 10;
        advanceTime(3);
        G.disciple.level += 1;
        const qi = addQiProgress(14);
        showToast(`${G.disciple.name} Sv.${G.disciple.level} oldu! Öğretirken +%${qi} Qi kavradın.`, 'success');
        renderAll();
      });
      const btnMarryDisc = document.getElementById('btn-marry-disciple');
      if (btnMarryDisc) btnMarryDisc.addEventListener('click', () => {
        if (!G.disciple || G.disciple.level < 4 || companions.includes(discBondedName)) return;
        const discGender = G.disciple.gender || (/(Lin Mei|Su Qing)/i.test(G.disciple.name) ? 'female' : 'male');
        if ((G.gender || 'male') === discGender) {
          showToast('Aynı cinsiyetten çırağınla Dao Eşi / evlilik bağı kurulamaz; yeminli kardeş olarak kalır.', 'warn');
          return;
        }
        const prev = G.daoCompanions.length;
        G.daoCompanions.push(discBondedName);
        G.companionLevels[discBondedName] = 2;
        G.daoCompanion = discBondedName;
        addNpcRelation(discBondedName, 'Dao Yoldaşı', 'Olgunlaşan çırağınla efsanevi Usta-Çırak evlilik bağı kurdun.', 92);
        if (prev >= 1) G.haremHarmony = clamp((G.haremHarmony || 85) - 10, 10, 100);
        SoundFX.gong();
        triggerFx('gold');
        showToast(`${G.disciple.name} ile Usta–Çırak Evlilik Bağı kuruldu!`, 'success');
        renderAll();
      });
    }

