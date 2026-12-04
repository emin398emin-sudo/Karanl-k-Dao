/* =========================================================================
   KARANLIK DAO — MODÜL: 06-lore-geopolitics.js
   Aile/Portre, Kadim Irklar, Jeopolitik, Set Bonusları ve Gök Listesi
   ========================================================================= */

    // ---------- AUTOMATED KIN, PORTRAIT & BACKGROUND LORE ENGINE ----------
    const KIN_ARCHETYPES = {
      dragon: {
        raceName: 'Kadim Ejderha Soyu',
        homeland: 'Kızıl Ejderha Uçurumu',
        surname: 'Long',
        given: ['Xuan', 'Mei', 'Qing', 'Yao', 'Lan', 'Shu', 'Ning', 'Hua'],
        roles: [
          { rel: 'Ablası', title: 'Gök Pullu Büyük Abla', temperament: 'Gururlu ve koruyucu' },
          { rel: 'Annesi', title: 'Ejderha İncisi Matriarkı', temperament: 'Otoriter ve bilge' },
          { rel: 'Teyzesi', title: 'Kızıl Pul Kıdemli Hanımı', temperament: 'Keskin bakışlı ve stratejik' },
          { rel: 'Kuzeni', title: 'Altın Ejderha Klan Varisi', temperament: 'Ateşli ve rekabetçi' }
        ],
        portraits: [ART.charIceSister, ART.charMatriarch, ART.charFlameLady, ART.charIce],
        backdrop: ART.bgMountain,
        lawKey: 'sword',
        lawLabel: 'Kılıç Yasası',
        bioTpl: (name, rel, srcName, roleTitle, temp) =>
          `${srcName}'ın ${rel.toLowerCase()} ve Kadim Ejderha Soyunun saygın "${roleTitle}" üyesi. ${temp} mizacıyla Kızıl Ejderha Uçurumunun kadim pul mühürlerini korur; ${srcName} ile yakınlaşan yabancıları bizzat sınamadan klan meclisine kabul etmez.`,
        quests: (name, srcName) => [
          { title: '1. Ejderha Pulu Sınavı', desc: `${name} ile birlikte uçurumun kadim ejderha baskısına dayan (+22 İlişki, +1 Beden Gelişimi, Kılıç Yasası +%8).`, rewardKey: 'dragon_q1' },
          { title: '2. Kadim Ejderha İncisi', desc: `${srcName} ve ${name} için kayıp ejderha özünü mühürle (+22 İlişki, Kan Hattı +%10, +45 Taş).`, rewardKey: 'dragon_q2' },
          { title: '3. Gök Ejderhası Yemini', desc: `${name}'in güvenini tamamen kazan; sana kadim klan hazinesi ve 1 Atılım Hapı sunar (+22 İlişki).`, rewardKey: 'dragon_q3' }
        ]
      },
      phoenix: {
        raceName: 'Anka Kuşu Klanı',
        homeland: 'Alevli Vadi — Anka Yuvası',
        surname: 'Feng',
        given: ['Xue', 'Ning', 'Yan', 'Lian', 'Rou', 'Ying', 'Zhu', 'Wan'],
        roles: [
          { rel: 'Ablası', title: 'Kızıl Tüy Büyük Abla', temperament: 'Tutkulu ve kararlı' },
          { rel: 'Annesi', title: 'Anka Yuvası Matriarkı', temperament: 'Asil ve koruyucu' },
          { rel: 'Teyzesi', title: 'Sönmeyen Köz Muhafızı', temperament: 'Sakin ama yakıcı' },
          { rel: 'Kuzeni', title: 'Anka Alevi Başsimyacısı', temperament: 'Zeki ve meraklı' }
        ],
        portraits: [ART.charFlameLady, ART.charMatriarch, ART.charFox],
        backdrop: ART.bgRuins,
        lawKey: 'fire',
        lawLabel: 'Ateş Yasası',
        bioTpl: (name, rel, srcName, roleTitle, temp) =>
          `${srcName}'ın ${rel.toLowerCase()} ve Anka Kuşu Klanının "${roleTitle}" konumundaki seçkin alev ustası. ${temp} doğasıyla Yeniden Doğuş Alevini taşır; kalbini yalnızca alev sınavını geçen gerçek bir gelişimciye açar.`,
        quests: (name, srcName) => [
          { title: '1. Anka Közü Arıtması', desc: `${name}'in alev ocağını dengede tutmasına yardım et (+22 İlişki, Ateş Yasası +%10).`, rewardKey: 'phoenix_q1' },
          { title: '2. Kızıl Tüy Töreni', desc: `${srcName} ile ${name}'in klan içindeki rakibini alt et (+22 İlişki, +%25 Qi, +40 Taş).`, rewardKey: 'phoenix_q2' },
          { title: '3. Yeniden Doğuş Mührü', desc: `${name} sana saf Anka kan özü ve +1 Atılım Hapı hediye eder (+22 İlişki).`, rewardKey: 'phoenix_q3' }
        ]
      },
      demon: {
        raceName: 'Karanlık İblis Irkı',
        homeland: 'Karanlık Ay Başkenti',
        surname: 'Mo',
        given: ['Yan', 'Lan', 'Sha', 'Qing', 'Yue', 'Ying', 'Ling', 'Mei'],
        roles: [
          { rel: 'Ablası', title: 'Gölge Tahtı Düşesi', temperament: 'Kurnaz ve çekici' },
          { rel: 'Annesi', title: 'Karanlık Ay Kraliçe Annesi', temperament: 'Büyüleyici ve acımasız' },
          { rel: 'Teyzesi', title: 'Kanlı Lotus Başcasusu', temperament: 'Gizemli ve hesapçı' },
          { rel: 'Kuzeni', title: 'Gece Kılıcı Komutanı', temperament: 'Cesur ve soğukkanlı' }
        ],
        portraits: [ART.charPoisonLady, ART.charNightLady, ART.charMatriarch],
        backdrop: ART.bgMarket,
        lawKey: 'lifeDeath',
        lawLabel: 'Yaşam & Ölüm Yasası',
        bioTpl: (name, rel, srcName, roleTitle, temp) =>
          `${srcName}'ın ${rel.toLowerCase()} ve Karanlık Ay Başkentinin korkulan "${roleTitle}" figürü. ${temp} üslubuyla gölge siyasetini yönetir; güçsüzlere tahammülü yoktur ama güçlü bir müttefike sonsuz sadakat gösterir.`,
        quests: (name, srcName) => [
          { title: '1. Gölge Konseyi Entrikası', desc: `${name}'in rakip iblis dükünün komplosunu boz (+22 İlişki, Yaşam & Ölüm +%10).`, rewardKey: 'demon_q1' },
          { title: '2. Kanlı Ay Mühür Odası', desc: `${name} ile gizli ruh özü mahzenini aç (+22 İlişki, +2 Ruh Özü, +45 Taş).`, rewardKey: 'demon_q2' },
          { title: '3. Gece Tahtı İttifakı', desc: `${name} sana karanlık klan hazinesi ve +1 Ruh Gelişimi verir (+22 İlişki).`, rewardKey: 'demon_q3' }
        ]
      },
      fox: {
        raceName: 'Dokuz Kuyruklu Tilki Klanı',
        homeland: 'Bin Yıllık Ruh Ormanı — Ay Köşkü',
        surname: 'Hu',
        given: ['Ling', 'Qing', 'Xue', 'Ruo', 'Yue', 'Lan', 'Mei', 'Nian'],
        roles: [
          { rel: 'Ablası', title: 'Dokuz Kuyruk İllüzyon Ustası', temperament: 'Zarif ve esprili' },
          { rel: 'Annesi', title: 'Ay Köşkü Büyük Matriarkı', temperament: 'Bilge ve büyüleyici' },
          { rel: 'Teyzesi', title: 'Ruh Ormanı Başsimyacısı', temperament: 'Sıcakkanlı ama sır saklayan' },
          { rel: 'Kuzeni', title: 'Gümüş Kuyruk İstihbaratçısı', temperament: 'Atik ve zeki' }
        ],
        portraits: [ART.charFox, ART.charMatriarch, ART.charPoisonLady],
        backdrop: ART.bgMountain,
        lawKey: 'space',
        lawLabel: 'Uzay Yasası',
        bioTpl: (name, rel, srcName, roleTitle, temp) =>
          `${srcName}'ın ${rel.toLowerCase()} ve Dokuz Kuyruklu Tilki Klanının "${roleTitle}" üyesi. ${temp} havasıyla illüzyon ve uzay formasyonlarında ustadır; klanın gizli istihbarat ağını elinde tutar.`,
        quests: (name, srcName) => [
          { title: '1. Ay Köşkü İllüzyon Sınavı', desc: `${name}'in kurduğu dokuz katmanlı illüzyonu aş (+22 İlişki, Uzay Yasası +%10).`, rewardKey: 'fox_q1' },
          { title: '2. Bin Yıllık Şifa İksiri', desc: `${name} ile nadir orman iksiri kaynat (+22 İlişki, +2 Arındırıcı, +1 Kan Otu).`, rewardKey: 'fox_q2' },
          { title: '3. Dokuz Kuyruk Sırrı', desc: `${name} sana kadim bir sır ve +1 Orta Ruh Taşı hediye eder (+22 İlişki).`, rewardKey: 'fox_q3' }
        ]
      },
      moon_elf: {
        raceName: 'Ay Işığı Elf Soyu',
        homeland: 'Gümüş Ağaç Tapınağı',
        surname: 'Yue',
        given: ['Lan', 'Ning', 'Xue', 'Qing', 'Yao', 'Shu', 'Lian', 'Wan'],
        roles: [
          { rel: 'Ablası', title: 'Yıldız Işığı Başrahibesi', temperament: 'Dingin ve zarif' },
          { rel: 'Annesi', title: 'Gümüş Ağaç Kraliçesi', temperament: 'Asil ve öngörülü' },
          { rel: 'Teyzesi', title: 'Zaman Pınarı Muhafızı', temperament: 'Sessiz ve derin' },
          { rel: 'Kuzeni', title: 'Ay Oku Koruyucusu', temperament: 'Keskin ve sadık' }
        ],
        portraits: [ART.charNightLady, ART.charIce, ART.charMatriarch],
        backdrop: ART.bgRuins,
        lawKey: 'time',
        lawLabel: 'Zaman Yasası',
        bioTpl: (name, rel, srcName, roleTitle, temp) =>
          `${srcName}'ın ${rel.toLowerCase()} ve Ay Işığı Elf Soyunun "${roleTitle}" koruyucusu. ${temp} ruhuyla yıldızların ve Zaman Yasasının akışını okur; ölümlülerin hırsından uzak durur ama kader bağına saygı duyar.`,
        quests: (name, srcName) => [
          { title: '1. Yıldız Pınarı Meditasyonu', desc: `${name} ile ay ışığında Zaman Yasası tefekkürü yap (+22 İlişki, Zaman Yasası +%10).`, rewardKey: 'elf_q1' },
          { title: '2. Gümüş Ağaç Bariyeri', desc: `${name}'in tapınağını karanlık sızıntıdan arındır (+22 İlişki, +%25 Qi, +10 Karma).`, rewardKey: 'elf_q2' },
          { title: '3. Ebedi Ay Kutsaması', desc: `${name} sana ömür arındırması (-5 Yanan Ömür) ve +1 Atılım Hapı verir (+22 İlişki).`, rewardKey: 'elf_q3' }
        ]
      },
      sect_clan: {
        raceName: 'Kadim Tarikat & Soylu Klan',
        homeland: 'Gök Kılıcı & Kuzey Buz Diyarı',
        surname: 'Lin',
        given: ['Yue', 'Qing', 'Ruo', 'Lan', 'Ning', 'Hua', 'Xue', 'Mei'],
        roles: [
          { rel: 'Ablası', title: 'Kıdemli Kılıç Ustası', temperament: 'Soğukkanlı ve zarif' },
          { rel: 'Annesi', title: 'Soylu Klan Hanımefendisi', temperament: 'Olgun, zeki ve koruyucu' },
          { rel: 'Teyzesi', title: 'İç Avlu Kıdemlisi', temperament: 'Disiplinli ve saygın' },
          { rel: 'Kuzeni', title: 'Çekirdek Kılıç Varisi', temperament: 'Hırslı ve yetenekli' }
        ],
        portraits: [ART.charIceSister, ART.charMatriarch, ART.charNightLady, ART.charFlameLady],
        backdrop: ART.bgMountain,
        lawKey: 'sword',
        lawLabel: 'Kılıç Yasası',
        bioTpl: (name, rel, srcName, roleTitle, temp) =>
          `${srcName}'ın ${rel.toLowerCase()} ve klanın "${roleTitle}" unvanlı yetişkin ustası. ${temp} duruşuyla ailesinin onurunu omuzlar; ${srcName}'a değer veren güçlü bir gelişimciye karşı zamanla derin bir bağ geliştirir.`,
        quests: (name, srcName) => [
          { title: '1. Klan Onuru Sınavı', desc: `${name} ile birlikte klanın rakip tarikat baskısını püskürt (+22 İlişki, +40 Taş).`, rewardKey: 'sect_q1' },
          { title: '2. Kadim Miras Parşömeni', desc: `${name}'in sakladığı soy tekniğini birlikte çöz (+22 İlişki, Kılıç Yasası +%10).`, rewardKey: 'sect_q2' },
          { title: '3. Soylu Klan İttifakı', desc: `${name} sana klan mührü ve +1 Atılım Hapı hediye eder (+22 İlişki).`, rewardKey: 'sect_q3' }
        ]
      }
    };

    function runDynamicQuestReward(rewardKey) {
      if (rewardKey === 'dragon_q1') { G.bodyLevel += 1; G.laws.sword = Math.min(100, (G.laws.sword || 0) + 8); }
      else if (rewardKey === 'dragon_q2') { if (G.bloodline) G.bloodline.purity = Math.min(100, (G.bloodline.purity || 15) + 10); G.stonesLow += 45; }
      else if (rewardKey === 'dragon_q3') { addInventory('bt_pill', 1); G.stonesLow += 50; }
      else if (rewardKey === 'phoenix_q1') { G.laws.fire = Math.min(100, (G.laws.fire || 0) + 10); }
      else if (rewardKey === 'phoenix_q2') { addQiProgress(25); G.stonesLow += 40; }
      else if (rewardKey === 'phoenix_q3') { addInventory('bt_pill', 1); if (G.bloodline) G.bloodline.purity = Math.min(100, (G.bloodline.purity || 15) + 10); }
      else if (rewardKey === 'demon_q1') { G.laws.lifeDeath = Math.min(100, (G.laws.lifeDeath || 0) + 10); }
      else if (rewardKey === 'demon_q2') { G.soulEssence = (G.soulEssence || 0) + 2; G.stonesLow += 45; }
      else if (rewardKey === 'demon_q3') { G.soulLevel += 1; G.stonesLow += 50; }
      else if (rewardKey === 'fox_q1') { G.laws.space = Math.min(100, (G.laws.space || 0) + 10); }
      else if (rewardKey === 'fox_q2') { addInventory('detox_pill', 2); addInventory('spirit_herb', 1); }
      else if (rewardKey === 'fox_q3') { G.stonesMid += 1; addClue('Dokuz Kuyruk İstihbaratı', 'Tilki klanı akrabası diyarın gizli hazine yollarını paylaştı.'); }
      else if (rewardKey === 'elf_q1') { G.laws.time = Math.min(100, (G.laws.time || 0) + 10); }
      else if (rewardKey === 'elf_q2') { addQiProgress(25); G.karma += 10; }
      else if (rewardKey === 'elf_q3') { G.burnedLifespan = Math.max(0, (G.burnedLifespan || 0) - 5); addInventory('bt_pill', 1); }
      else if (rewardKey === 'sect_q1') { G.stonesLow += 40; }
      else if (rewardKey === 'sect_q2') { G.laws.sword = Math.min(100, (G.laws.sword || 0) + 10); }
      else if (rewardKey === 'sect_q3') { addInventory('bt_pill', 1); G.stonesLow += 45; }
    }

    const CHARACTER_KIN_ENGINE = {
      detectArchetype(srcName, extraNote = '') {
        const txt = `${srcName} ${extraNote}`.toLowerCase();
        if (/(ejderha|long|dragon)/.test(txt)) return 'dragon';
        if (/(anka|feng|su yan|su wan|phoenix|alev)/.test(txt)) return 'phoenix';
        if (/(iblis|mo li|karanlık ay|bai mei|zehir)/.test(txt)) return 'demon';
        if (/(tilki|hu yao|fox|kuyruk)/.test(txt)) return 'fox';
        if (/(elf|yue xin|ay rahibe|gümüş ağaç)/.test(txt)) return 'moon_elf';
        return 'sect_clan';
      },
      isEligibleFemale(name) {
        if (!name || name.includes('Ruh Kölesi')) return false;
        const lower = name.toLowerCase();
        if (/(usta gu|shen yan|mo sha|kıdemli zhao|haydut|çete|muhafız|ordusu)/.test(lower)) return false;
        return /(prenses|leydi|kraliçe|hanım|rahibe|abla|anne|teyze|kuzen|lin xue|lin shuang|su yan|su wan|bai mei|ye qing|feng ling|long yan|mo li|hu yao|yue xin|tilki)/.test(lower)
          || (G.dynamicCast || []).some(c => c.name === name);
      },
      generateKinFor(srcName, silent = false) {
        if (!G || !srcName) return null;
        if (!Array.isArray(G.dynamicCast)) G.dynamicCast = [];
        const srcRec = (G.npcs || []).find(n => n.name === srcName);
        const archKey = this.detectArchetype(srcName, srcRec ? srcRec.note : '');
        const arch = KIN_ARCHETYPES[archKey];

        // Pick an unused role for this source character if possible
        const existingForSrc = G.dynamicCast.filter(c => c.kinOf === srcName);
        if (existingForSrc.length >= 4) {
          if (!silent) showToast(`${srcName} için zaten 4 yakın akraba oluşturuldu.`, 'info');
          return null;
        }
        const usedRels = existingForSrc.map(c => c.kinRel);
        const availRoles = arch.roles.filter(r => !usedRels.includes(r.rel));
        const roleObj = pick(availRoles.length ? availRoles : arch.roles);

        // Build unique name matching surname
        const existingNames = new Set([...(G.npcs || []).map(n => n.name), ...MAIN_CHARACTERS.map(c => c.name), ...G.dynamicCast.map(c => c.name)]);
        let surname = arch.surname;
        if (archKey === 'sect_clan') {
          const parts = srcName.replace(/(Prenses|Hanımefendi|Leydi)\s+/i, '').split(' ');
          if (parts[0] && parts[0].length >= 2) surname = parts[0];
        }
        let fullName = '';
        for (let tries = 0; tries < 20; tries++) {
          const cand = `${roleObj.title.split(' ')[0]} ${surname} ${pick(arch.given)}`;
          if (!existingNames.has(cand)) { fullName = cand; break; }
        }
        if (!fullName) fullName = `${surname} ${pick(arch.given)} (${roleObj.rel})`;

        const id = 'kin_' + Date.now() + '_' + rand(100, 999);
        const img = pick(arch.portraits);
        const bio = arch.bioTpl(fullName, roleObj.rel, srcName, roleObj.title, roleObj.temperament);
        const kinChar = {
          id,
          name: fullName,
          title: `${roleObj.title} (${srcName}'ın ${roleObj.rel})`,
          img,
          backdrop: arch.backdrop,
          originTag: `${arch.raceName} · ${arch.homeland}`,
          kinOf: srcName,
          kinRel: roleObj.rel,
          raceName: arch.raceName,
          bio,
          quests: arch.quests(fullName, srcName),
          isDynamicKin: true
        };

        G.dynamicCast.push(kinChar);
        const startAff = clamp(12 + Math.max(0, (getAttr('charisma') - 5) * 3), 8, 30);
        addNpcRelation(fullName, 'Saygılı / Borçlu', `${srcName}'ın ${roleObj.rel.toLowerCase()} (${arch.raceName}). ${roleObj.temperament}.`, startAff);
        G.chronicle.unshift({
          turn: G.turn,
          time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
          title: `✦ Yeni Akraba Tanışması: ${fullName}`,
          text: `${srcName} aracılığıyla ${arch.raceName} mensubu ${roleObj.rel.toLowerCase()} ${fullName} ile tanıştın. Kişisel biyografisi ve 3 aşamalı görev zinciri İlişkiler sekmesine eklendi.`,
          deltas: [arch.raceName, `${roleObj.rel}`, `İlişki +${startAff}`]
        });
        if (!silent) {
          SoundFX.enlighten();
          triggerFx('gold');
          showToast(`✦ ${srcName}'ın ${roleObj.rel} ${fullName} (${arch.raceName}) kadroya eklendi!`, 'success');
        }
        return kinChar;
      },
      autoIntroduceKin(srcName) {
        if (!G || !this.isEligibleFemale(srcName)) return;
        if (!Array.isArray(G.dynamicCast)) G.dynamicCast = [];
        const alreadyHas = G.dynamicCast.some(c => c.kinOf === srcName);
        if (!alreadyHas && G.dynamicCast.length < 12) {
          this.generateKinFor(srcName, false);
        }
      }
    };

    function getAllCastCharacters() {
      return [...MAIN_CHARACTERS, ...((G && Array.isArray(G.dynamicCast)) ? G.dynamicCast : [])];
    }

    function findCastCharacter(charId) {
      return getAllCastCharacters().find(x => x.id === charId);
    }

    function renderMainCastGrid() {
      const grid = document.getElementById('main-cast-grid');
      if (!grid || !G) return;
      if (!G.npcQuests) G.npcQuests = { lin_xue: 0, master_gu: 0, shen_yan: 0, mo_sha: 0 };
      if (!G.npcRoles) G.npcRoles = {};
      const allCast = getAllCastCharacters();
      const kinSel = document.getElementById('kin-source-select');
      if (kinSel) {
        const metNames = new Set([...(G.npcs || []).filter(n => !n.dead).map(n => n.name), ...(G.daoCompanions || [])]);
        const candidates = [];
        const seen = new Set();
        [...metNames].forEach(nm => {
          if (!seen.has(nm) && CHARACTER_KIN_ENGINE.isEligibleFemale(nm)) {
            seen.add(nm);
            candidates.push(nm);
          }
        });
        const prevVal = kinSel.value;
        kinSel.innerHTML = candidates.length
          ? candidates.map(nm => `<option value="${nm}">${nm}</option>`).join('')
          : `<option value="">Önce bir kadın karakterle tanış</option>`;
        if (prevVal && candidates.includes(prevVal)) kinSel.value = prevVal;
      }
      const metSet = new Set([...(G.npcs || []).map(n => n.name), ...(G.daoCompanions || [])]);
      const metIds = new Set(G.metCastIds || []);
      const unlockedCast = allCast.filter(ch => metSet.has(ch.name) || metIds.has(ch.id) || (G.npcQuests && G.npcQuests[ch.id] > 0));
      const hiddenCount = Math.max(0, allCast.length - unlockedCast.length);
      const cardsHtml = unlockedCast.map(ch => {
        const npcRec = G.npcs.find(n => n.name === ch.name);
        const aff = npcRec ? npcRec.affinity : 5;
        const step = G.npcQuests[ch.id] || 0;
        const roleTag = G.npcRoles[ch.id] || ch.title;
        const chRealm = getRealmObj(getNpcRealmIdx(ch));
        const gIcon = getNpcGender(ch) === 'male' ? '♂' : '♀';
        return `
          <button type="button" data-bio-char="${ch.id}" class="p-2 rounded-xl bg-[#0c0e13] border border-slate-800 hover:border-amber-500/70 text-left transition flex flex-col gap-1.5">
            <div class="relative">
              <img src="${ch.img}" alt="${ch.name}" class="w-full h-24 sm:h-28 object-cover rounded-lg" />
              <span class="absolute top-1 left-1 text-[9px] px-1.5 py-0.5 rounded bg-black/80 text-teal-200 font-semibold">${chRealm.name}</span>
              <span class="absolute bottom-1 right-1 text-[9px] px-1.5 py-0.5 rounded bg-black/80 text-amber-300 font-bold">Görev ${step}/3</span>
            </div>
            <div class="text-xs font-bold text-slate-100 truncate">${gIcon} ${ch.name}</div>
            <div class="text-[10px] text-teal-300 truncate">${roleTag}</div>
            <div class="flex items-center justify-between text-[10px]">
              <span class="${aff >= 15 ? 'text-emerald-300' : 'text-slate-400'}">${aff >= 0 ? '+' : ''}${aff}</span>
              <span class="text-purple-300">${aff >= 80 ? 'Derin Bağlı' : aff >= 55 ? 'Çekingen' : aff >= 20 ? 'Sadık' : aff < 0 ? 'Kıskanç' : 'Mesafeli'}</span>
            </div>
          </button>
        `;
      }).join('');
      const lockedNotice = hiddenCount > 0
        ? `<div class="col-span-full p-3 rounded-xl bg-[#0c0e13] border border-dashed border-slate-700/80 text-[11px] text-slate-400 flex items-center gap-2">
            <span>🔒 <strong>${hiddenCount} keşfedilmemiş karakter</strong> — Hikâye sahnelerinde, diyarlarda keşif yaparken veya Canlı AI romanında tanıştıkça burada açılacaklar.</span>
           </div>`
        : '';
      grid.innerHTML = (cardsHtml || '') + lockedNotice;
      grid.querySelectorAll('button[data-bio-char]').forEach(b => b.addEventListener('click', () => openNpcBioModal(b.dataset.bioChar)));
    }

    function openNpcBioModal(charId) {
      const ch = findCastCharacter(charId);
      if (!ch) return;
      activeBioCharId = charId;
      if (!G.npcQuests) G.npcQuests = { lin_xue: 0, master_gu: 0, shen_yan: 0, mo_sha: 0 };
      if (!G.npcRoles) G.npcRoles = {};
      const npcRec = G.npcs.find(n => n.name === ch.name);
      const aff = npcRec ? npcRec.affinity : 5;
      const meta = getRelationMeta(aff);
      const step = G.npcQuests[charId] || 0;

      const bdEl = document.getElementById('bio-backdrop');
      if (bdEl) bdEl.src = ch.backdrop || ART.bgMountain;
      const origEl = document.getElementById('bio-origin-tag');
      if (origEl) origEl.textContent = ch.originTag || (ch.kinOf ? `${ch.kinOf}'ın Akrabası` : 'Ana Karakter · Kadim Diyarlar');
      document.getElementById('bio-img').src = ch.img;
      document.getElementById('bio-name').textContent = ch.name;
      document.getElementById('bio-title').textContent = G.npcRoles[charId] ? `${ch.title} · ${G.npcRoles[charId]}` : ch.title;
      document.getElementById('bio-aff-badge').textContent = `${meta.label} (${aff >= 0 ? '+' : ''}${aff}/100)`;
      document.getElementById('bio-story').textContent = ch.bio;

      const pTier = getMajorRealmTier(G.realmIdx);
      const cRealmIdx = getNpcRealmIdx(ch);
      const cTier = getMajorRealmTier(cRealmIdx);
      const cRealmName = getMajorTierName(cTier);
      const romCheck = isRomanceAllowedWith(ch);

      const qBtn = document.getElementById('btn-do-npc-quest');
      if (step >= ch.quests.length) {
        document.getElementById('bio-quest-step').textContent = 'Tamamlandı (3/3)';
        document.getElementById('bio-quest-title').textContent = 'Tüm Kişisel Görevler Tamamlandı!';
        document.getElementById('bio-quest-desc').textContent = `${ch.name} ile derin bir kader bağı kurdun.`;
        qBtn.disabled = true;
        qBtn.textContent = 'Tamamlandı';
      } else if (cTier - pTier >= 2) {
        const q = ch.quests[step];
        document.getElementById('bio-quest-step').textContent = `Kilitli · ${cRealmName}`;
        document.getElementById('bio-quest-title').textContent = q.title;
        document.getElementById('bio-quest-desc').textContent = `${q.desc} (Aşama Uçurumu: ${cRealmName} bir üstadın görevine eşlik etmek için en az ${getMajorTierName(cTier - 1)} aşamasına ulaşmalısın.)`;
        qBtn.disabled = true;
        qBtn.textContent = `En az ${getMajorTierName(cTier - 1)} Gerekli`;
      } else {
        const q = ch.quests[step];
        document.getElementById('bio-quest-step').textContent = `Aşama ${step + 1}/3`;
        document.getElementById('bio-quest-title').textContent = q.title;
        document.getElementById('bio-quest-desc').textContent = q.desc;
        qBtn.disabled = false;
        qBtn.textContent = 'Kişisel Görevi Yap (2 Ay)';
      }
      const bioRomBtn = document.getElementById('btn-bio-romance');
      if (bioRomBtn) {
        const isBonded = (G.daoCompanions || []).includes(ch.name);
        if (!romCheck.ok) {
          bioRomBtn.disabled = true;
          bioRomBtn.textContent = (getNpcGender(ch) === (G.gender || 'male')) ? 'Yalnızca Dost / Yeminli Kardeş' : `Aşama Uçurumu (${cRealmName})`;
        } else {
          const canRom = isBonded || aff >= 65;
          bioRomBtn.disabled = !canRom;
          bioRomBtn.textContent = canRom ? '🌙 Baş Başa Gece' : `Yakınlaşma (+65 Gerekli)`;
        }
      }

      const bondBtn = document.getElementById('btn-bio-bond');
      if (bondBtn) {
        if (!Array.isArray(G.daoCompanions)) G.daoCompanions = G.daoCompanion ? [G.daoCompanion] : [];
        const already = G.daoCompanions.includes(ch.name);
        const count = G.daoCompanions.length;
        const reqAff = count === 0 ? 75 : count === 1 ? 82 : 88;
        const reqRealmIdx = count === 0 ? 1 : count === 1 ? 4 : 10;
        const reqRealm = getRealmObj(reqRealmIdx);
        const meetsStanding = G.realmIdx >= reqRealmIdx || step >= 3;
        const meetsHarmony = count === 0 || (G.haremHarmony || 85) >= 50;

        if (already) {
          bondBtn.disabled = true;
          bondBtn.textContent = '✓ Zaten Dao Yoldaşın';
        } else if (!romCheck.ok) {
          bondBtn.disabled = true;
          bondBtn.textContent = (getNpcGender(ch) === (G.gender || 'male'))
            ? 'Dao Eşi Olamaz (Aynı Cinsiyet — Yalnızca Müttefik)'
            : `Aşama Uçurumu: ${cRealmName} İçin En Az ${getMajorTierName(cTier - 1)} Gerekli`;
        } else if (aff < reqAff) {
          bondBtn.disabled = true;
          bondBtn.textContent = `Dao Yoldaşı İçin İlişki +${reqAff} Gerekli (Şu an: ${aff})`;
        } else if (!meetsStanding) {
          bondBtn.disabled = true;
          bondBtn.textContent = `${count + 1}. Yoldaş İçin ${reqRealm.name} (${reqRealm.sub}) veya 3/3 Görev Gerekli`;
        } else if (!meetsHarmony) {
          bondBtn.disabled = true;
          bondBtn.textContent = `Önce Mevcut Yoldaşlarla Uyumu %50 Üzerine Çıkar`;
        } else {
          bondBtn.disabled = false;
          bondBtn.textContent = count === 0
            ? 'Dao Yoldaşı İlan Et (İlk Bağ)'
            : `${count + 1}. Dao Yoldaşı Olarak Bağla (-15% Uyum Dengesi)`;
        }
      }
      document.getElementById('modal-npc-bio').classList.remove('hidden');
      lucide.createIcons();
    }

    function renderRelationsTab() {
      document.getElementById('npc-count-badge').textContent = `${G.npcs.length} Tanınan Kişi/Hizip`;
      renderMainCastGrid();
      const rGrid = document.getElementById('relations-grid');
      if (G.npcs.length === 0) {
        rGrid.innerHTML = `<div class="text-xs text-slate-500">Henüz kimseyle kalıcı bir bağ kurmadın.</div>`;
        return;
      }
      rGrid.innerHTML = G.npcs.map((n, idx) => {
        const aff = typeof n.affinity === 'number' ? n.affinity : statusToDefaultAffinity(n.status);
        const meta = n.dead ? { label: 'Öldü', cls: 'bg-slate-900 text-slate-500 border-slate-700' } : getRelationMeta(aff);
        const barPct = clamp(((aff + 100) / 200) * 100, 0, 100);
        const barColor = aff >= 35 ? 'bg-teal-500' : aff >= 0 ? 'bg-amber-400' : 'bg-rose-500';
        return `
          <div class="p-4 rounded-xl bg-[#161922] border border-slate-800 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span class="text-sm font-bold text-slate-100">${n.name}</span>
                <span class="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300">${getRealmObj(getNpcRealmIdx(n)).name}</span>
                <span class="ml-1.5 text-[11px] font-semibold ${aff >= 0 ? 'text-teal-300' : 'text-rose-300'}">(${aff >= 0 ? '+' : ''}${aff} / 100)</span>
              </div>
              <span class="text-[11px] px-2.5 py-0.5 rounded-full border font-semibold ${meta.cls}">${meta.label}</span>
            </div>
            <div class="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden">
              <div class="h-full ${barColor}" style="width:${barPct}%"></div>
            </div>
            <p class="text-xs text-slate-400">${n.note}</p>
            ${!n.dead ? `
              <div class="flex flex-wrap gap-1.5 pt-1">
                <button type="button" data-npc-idx="${idx}" data-npc-act="gift" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-600 hover:text-slate-950 text-slate-200 text-[11px] font-medium transition">Hediye Sun (12 Taş)</button>
                ${(n.gender === 'female' || /abla|azize|prenses|hanım|leydi|kraliçe|rahibe|su |yue |lin |bai |ye |mei|qing|ling|yan|wan|shuang/i.test(n.name || '')) ? `<button type="button" data-npc-3d-open="${idx}" class="px-2.5 py-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-500 hover:text-white border border-rose-500/60 text-rose-200 text-[11px] font-bold transition">✨ 3D Gör &amp; Giydir</button>` : ''}
                <button type="button" data-npc-idx="${idx}" data-npc-act="chat" class="px-2.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-slate-950 text-[11px] font-bold transition">💬 Serbest Konuş</button>
                <button type="button" data-npc-idx="${idx}" data-npc-act="talk" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-teal-600 hover:text-slate-950 text-slate-200 text-[11px] font-medium transition">Dao Paylaşımı</button>
                <button type="button" data-npc-idx="${idx}" data-npc-act="favor" ${aff < 35 ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg bg-teal-950/70 hover:bg-teal-600 hover:text-slate-950 disabled:opacity-40 border border-teal-700/50 text-teal-200 text-[11px] font-medium transition">Destek İste (+35)</button>
                ${(aff >= 65 && isRomanceAllowedWith(n).ok) ? `<button type="button" data-npc-idx="${idx}" data-npc-act="romance" class="px-2.5 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-600 text-white text-[11px] font-bold transition">🌙 Baş Başa Gece</button>` : ''}
                <button type="button" data-npc-idx="${idx}" data-npc-act="threat" class="px-2.5 py-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-700 border border-rose-800/60 text-rose-200 text-[11px] font-medium transition">Baskı Kur / Haraç</button>
                ${!(n.mindSeed > 0)
                  ? `<button type="button" data-npc-idx="${idx}" data-npc-act="seed_plant" class="px-2.5 py-1.5 rounded-lg bg-purple-950/80 hover:bg-purple-700 border border-purple-500/60 text-purple-200 text-[11px] font-bold transition">🟣 Ruh Tohumu Ek (Yasaklı)</button>`
                  : `<button type="button" data-npc-idx="${idx}" data-npc-act="seed_deepen" ${n.mindSeed >= 100 ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg bg-purple-800/80 hover:bg-purple-600 disabled:opacity-40 text-white text-[11px] font-bold transition">🟣 Kökü Derinleştir (%${n.mindSeed})</button>
                     ${n.mindSeed >= 40 ? `<button type="button" data-npc-idx="${idx}" data-npc-act="seed_cmd" class="px-2.5 py-1.5 rounded-lg bg-fuchsia-700 hover:bg-fuchsia-600 text-white text-[11px] font-bold transition">⚡ ${n.mindSeed >= 80 ? 'Tam Komut Ver' : 'Fiziksel Komut (Bilinci Açık)'}</button>` : ''}`
                }
              </div>
              ${(n.mindSeed > 0) ? `
                <div class="mt-2 p-2 rounded-lg bg-purple-950/35 border border-purple-500/40 text-[10px] space-y-1">
                  <div class="flex justify-between text-purple-200 font-bold">
                    <span>🟣 Yasaklı Ruh Tohumu: ${n.mindSeed >= 80 ? 'Aşama 3 — Mutlak Zihin Kontrolü' : n.mindSeed >= 40 ? 'Aşama 2 — Beden Kuklası (Bilinci Açık)' : 'Aşama 1 — Gizli Köklenme'}</span>
                    <span>%${n.mindSeed}/100</span>
                  </div>
                  <div class="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden"><div class="h-full bg-gradient-to-r from-purple-600 to-fuchsia-400" style="width:${n.mindSeed}%"></div></div>
                </div>` : ''}
            ` : ''}
          </div>
        `;
      }).join('');
      rGrid.querySelectorAll('button[data-npc-3d-open]').forEach(b => {
        b.addEventListener('click', () => {
          const npc = G.npcs[Number(b.dataset.npc3dOpen)];
          if (!npc || typeof Npc3DWardrobeEngine === 'undefined') return;
          const mc = typeof MAIN_CAST !== 'undefined' ? MAIN_CAST.find(c => c.name === npc.name || c.id === npc.id) : null;
          Npc3DWardrobeEngine.openForNpc(mc ? mc.id : (npc.id || npc.name), npc.name);
        });
      });
      rGrid.querySelectorAll('button[data-npc-act]').forEach(b => {
        b.addEventListener('click', () => interactNpc(Number(b.dataset.npcIdx), b.dataset.npcAct));
      });
      renderLegacyPanel();
    }

    // ---------- ANCIENT RACES & CLAN GEOPOLITICS ENGINE ----------
    const ANCIENT_RACES = [
      {
        id: 'phoenix_clan',
        name: 'Anka Kuşu Klanı',
        homeland: 'Alevli Vadi — Anka Yuvası',
        leader: 'Anka Prensesi Feng Ling',
        leaderTitle: 'Kızıl Anka Varisi',
        leaderImg: ART.charFlameLady,
        accent: 'amber',
        culture: 'Yeniden Doğuş Konseyi · Saf Alev Hiyerarşisi · Anka Tüyü Töreni',
        lawKey: 'fire',
        basePower: 220,
        tributeStones: 38,
        tributeItem: 'spirit_herb',
        tributeItemName: 'Ruhani Kan Otu',
        reqText: 'Qi 4. Katman VEYA Ateş Yasası ≥ %10 VEYA Karma ≥ 15',
        checkReq: () => G.realmIdx >= 4 || (G.laws && G.laws.fire >= 10) || (G.karma || 0) >= 15,
        socialEvents: [
          'Anka Yuvasında yüz yıllık Kızıl Tüy Turnuvası düzenlendi; klan prestiji yükseldi.',
          'Anka yaşlıları Alevli Vadi damarını mühürleyip yeni ateş iksirleri kaynattı.',
          'Anka Prensesi Feng Ling komşu ejderha elçileriyle sert bir sınır görüşmesi yaptı.',
          'Klan içinde genç Anka varisleri arasında Yeniden Doğuş sınavı başladı.'
        ]
      },
      {
        id: 'dragon_clan',
        name: 'Kadim Ejderha Soyu',
        homeland: 'Kızıl Ejderha Uçurumu',
        leader: 'Ejderha Leydisi Long Yan',
        leaderTitle: 'Kadim Ejderha Prensesi',
        leaderImg: ART.charIceSister,
        accent: 'rose',
        culture: 'Ejderha İncisi Meclisi · Mutlak Güç Yasası · Gök Pulu Sınavı',
        lawKey: 'sword',
        basePower: 340,
        tributeStones: 56,
        tributeItem: 'bt_pill',
        tributeItemName: 'Atılım Hapı',
        reqText: 'Temel İnşası (Aşama ≥ 10) VEYA Savaş Gücü ≥ 180',
        checkReq: () => G.realmIdx >= 10 || getCombatPower() >= 180,
        socialEvents: [
          'Ejderha İncisi Meclisi antik hazine mahzenini açıp soy arındırma töreni yaptı.',
          'Kadim Ejderha savaşçıları İblis Irkı sınır karakollarına gövde gösterisi düzenledi.',
          'Ejderha Leydisi Long Yan yalnızca kendi dengini kabul edeceğini ilan etti.',
          'Uçurum derinliklerinde yeni bir ejderha kanı damarı keşfedildi.'
        ]
      },
      {
        id: 'demon_race',
        name: 'Karanlık İblis Irkı',
        homeland: 'Karanlık Ay Başkenti — Gölge Tahtı',
        leader: 'İblis Kraliçesi Mo Li',
        leaderTitle: 'Karanlık Ay Hükümdarı',
        leaderImg: ART.charPoisonLady,
        accent: 'purple',
        culture: 'Kanlı Taht Konseyi · Acımasız Rekabet · Gece Ayini',
        lawKey: 'lifeDeath',
        basePower: 280,
        tributeStones: 48,
        tributeItem: 'poison_vial',
        tributeItemName: 'Kara Akrep Zehri',
        reqText: 'Karma ≤ -5 VEYA İç İblis ≥ %15 VEYA Qi 5. Katman',
        checkReq: () => (G.karma || 0) <= -5 || (G.heartDemon || 0) >= 15 || G.realmIdx >= 5,
        socialEvents: [
          'Karanlık Ay Başkentinde iki iblis dükü taht konseyinde kanlı düelloya tutuştu.',
          'İblis Kraliçesi Mo Li sınır kasabalarında gizli ruh özü pazarı kurdurdu.',
          'Kanlı Ay gecesinde İblis Irkı kadim gölge formasyonlarını güçlendirdi.',
          'İblis gözcüleri Anka ve Ay Elf sınırlarına casuslar sızdırdı.'
        ]
      },
      {
        id: 'fox_clan',
        name: 'Dokuz Kuyruklu Tilki Klanı',
        homeland: 'Bin Yıllık Ruh Ormanı — Ay Köşkü',
        leader: 'Tilki Hanımı Hu Yao',
        leaderTitle: 'Dokuz Kuyruk Matriarkı',
        leaderImg: ART.charFox,
        accent: 'teal',
        culture: 'Ay Işığı Köşkü · İllüzyon & Simya · Gizli İstihbarat Ağı',
        lawKey: 'space',
        basePower: 210,
        tributeStones: 34,
        tributeItem: 'detox_pill',
        tributeItemName: 'Arındırıcı Hap',
        reqText: 'Şans ≥ 4 VEYA En Az 1 Müttefik VEYA Qi 3. Katman',
        checkReq: () => getAttr('luck') >= 4 || (G.npcs || []).some(n => !n.dead && (n.affinity || 0) >= 35) || G.realmIdx >= 3,
        socialEvents: [
          'Ay Köşkünde büyük İllüzyon ve Fener Şöleni düzenlendi; tüm diyarlardan elçiler katıldı.',
          'Tilki Hanımı Hu Yao diyarların en gizli tarikat sırlarını yeşim tabletlere kaydetti.',
          'Dokuz Kuyruklu Tilki simyacıları yeni bir arındırıcı iksir serisi üretti.',
          'Klan, İblis Irkı ile gizli bir bilgi takası anlaşması imzaladı.'
        ]
      },
      {
        id: 'moon_elf_clan',
        name: 'Ay Işığı Elf Soyu',
        homeland: 'Yeşim Bulut & Ölümsüz Sis Sınırı',
        leader: 'Ay Rahibesi Yue Xin',
        leaderTitle: 'Gümüş Ağaç Muhafızı',
        leaderImg: ART.charNightLady,
        accent: 'emerald',
        culture: 'Gümüş Ağaç Konseyi · Kadim Bilgelik · Doğa Yasası Tefekkürü',
        lawKey: 'time',
        basePower: 240,
        tributeStones: 36,
        tributeItem: 'spirit_herb',
        tributeItemName: 'Ruhani Kan Otu',
        reqText: 'Kavrayış ≥ 4 VEYA Karma ≥ 10 VEYA Zaman/Uzay Yasası ≥ %10',
        checkReq: () => getAttr('comprehension') >= 4 || (G.karma || 0) >= 10 || ((G.laws && (G.laws.time >= 10 || G.laws.space >= 10))),
        socialEvents: [
          'Gümüş Ağaç Konseyi bin yıllık yıldız haritasını inceleyip Zaman Yasası ayini yaptı.',
          'Ay Rahibesi Yue Xin orman sınırındaki ruh damarlarını huzura kavuşturdu.',
          'Ay Elfleri ölümlü tarikatlardan gelen bilge gezginlere şifa tapınağını açtı.',
          'Klan yaşlıları Karanlık İblis hareketliliğine karşı savunma bariyerini yükseltti.'
        ]
      }
    ];

    function ensureRaceState() {
      if (!G.races) G.races = {};
      ANCIENT_RACES.forEach(rc => {
        if (!G.races[rc.id]) {
          G.races[rc.id] = {
            relation: 0,
            stance: 'Tarafsız', // Tarafsız, Müttefik, Kanlı Düşman, Vasal / Boyunduruk, Yıkıldı
            power: rc.basePower,
            leaderDead: false,
            married: false,
            lastSocial: rc.socialEvents[0]
          };
        }
      });
    }

    function simulateRaceSocialLife(simYear) {
      ensureRaceState();
      const newsItems = [];
      ANCIENT_RACES.forEach(rc => {
        const st = G.races[rc.id];
        if (st.stance === 'Yıkıldı') {
          st.lastSocial = `Yıl ${simYear}: Yıkılmış topraklarda yalnızca eski ${rc.name} kalıntıları yankılanıyor.`;
          return;
        }
        st.lastSocial = `Yıl ${simYear}: ${pick(rc.socialEvents)}`;
        if (st.stance === 'Vasal / Boyunduruk') {
          G.stonesLow += rc.tributeStones;
          addInventory(rc.tributeItem, 1);
          st.lastSocial = `Yıl ${simYear}: Vasal ${rc.name} yıllık haracını sundu (+${rc.tributeStones} Taş, +1 ${rc.tributeItemName}).`;
          newsItems.push(`${rc.name} haraç ödedi (+${rc.tributeStones} Taş)`);
        } else if (st.stance === 'Müttefik') {
          G.stonesLow += Math.round(rc.tributeStones * 0.45);
          if (G.laws && rc.lawKey) G.laws[rc.lawKey] = Math.min(100, (G.laws[rc.lawKey] || 0) + 2);
          newsItems.push(`Müttefik ${rc.name} hediye gönderdi`);
        } else if (st.stance === 'Kanlı Düşman') {
          G.bounty = (G.bounty || 0) + 6;
          newsItems.push(`Düşman ${rc.name} başına ödül ekledi`);
        }
      });
      G.lastRaceNews = newsItems.length
        ? `Yıl ${simYear} Irk Raporu: ${newsItems.join(' · ')}.`
        : `Yıl ${simYear}: Kadim ırklar kendi topraklarında güç dengesini koruyor.`;
    }

    function raceAction(raceId, act) {
      if (!G || G.gameOver) return;
      ensureRaceState();
      const rc = ANCIENT_RACES.find(x => x.id === raceId);
      const st = G.races[raceId];
      if (!rc || !st) return;

      if (st.stance === 'Yıkıldı') {
        showToast(`${rc.name} zaten yıkıldı.`, 'info');
        return;
      }
      if (!rc.checkReq() && act !== 'invade' && act !== 'kill_leader') {
        showToast(`Kabul şartı sağlanmadı: ${rc.reqText}`, 'warn');
        return;
      }

      if (act === 'visit') {
        if (st.leaderDead) { showToast(`${rc.leader} artık hayatta değil.`, 'warn'); return; }
        if (G.stonesLow < 15) { showToast('Diplomatik ziyaret ve hediye için 15 Alt Ruh Taşı gerekli!', 'warn'); return; }
        G.stonesLow -= 15;
        advanceTime(1);
        const chaExtra = Math.max(0, Math.floor((getAttr('charisma') - 5) * 1.5));
        st.relation = clamp(st.relation + 18 + chaExtra, -100, 100);
        addNpcRelation(rc.leader, st.relation >= 35 ? 'Müttefik' : 'Saygılı', `${rc.name} (${rc.leaderTitle}) ile diplomatik görüşme.`, 18);
        SoundFX.enlighten();
        showToast(`${rc.leader} ile görüştün! ${rc.name} ilişkisi +18 (Toplam: ${st.relation}).`, 'success');
        CHARACTER_KIN_ENGINE.autoIntroduceKin(rc.leader);
        renderAll();
      } else if (act === 'ally') {
        if (st.stance === 'Vasal / Boyunduruk') { showToast('Bu klan zaten senin vasalın.', 'info'); return; }
        if (st.relation < 40) { showToast(`İttifak için en az +40 klan ilişkisi gerekli (Mevcut: ${st.relation}).`, 'warn'); return; }
        st.stance = 'Müttefik';
        G.karma += 8;
        if (G.laws && rc.lawKey) G.laws[rc.lawKey] = Math.min(100, (G.laws[rc.lawKey] || 0) + 6);
        G.chronicle.unshift({
          turn: G.turn,
          time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
          title: `🤝 Irk İttifakı: ${rc.name}`,
          text: `${rc.name} ile resmi ittifak yemini ettin! Yıllık diplomatik destek ve yasa paylaşımı aktif.`,
          deltas: ['Müttefik', '+8 Karma', 'Yasa +%6']
        });
        SoundFX.gong();
        showToast(`${rc.name} artık senin resmi Müttefikin!`, 'success');
        renderAll();
      } else if (act === 'marry') {
        if (st.leaderDead) { showToast(`${rc.leader} hayatta değil!`, 'warn'); return; }
        const romChk = isRomanceAllowedWith(rc.leader);
        if (!romChk.ok) { showToast(romChk.reason, 'warn'); return; }
        if (st.stance === 'Vasal / Boyunduruk' || st.stance === 'Kanlı Düşman') {
          showToast('Evlilik / Dao Eşi bağı yalnızca özgür ve yüksek yakınlıklı bir müttefikle kurulabilir!', 'warn');
          return;
        }
        if (st.relation < 65) { showToast(`${rc.leader} ile evlenmek ve haremine/Dao eşine katmak için en az +65 ilişki gerekli (Mevcut: ${st.relation}).`, 'warn'); return; }
        if (!Array.isArray(G.daoCompanions)) G.daoCompanions = [];
        if (!G.daoCompanions.includes(rc.leader)) G.daoCompanions.push(rc.leader);
        st.married = true;
        st.stance = 'Müttefik';
        st.relation = 100;
        addNpcRelation(rc.leader, 'Dao Yoldaşı', `${rc.name} ile görkemli bir törenle evlendiniz ve Dao Eşi oldunuz.`, 35);
        if (G.bloodline) G.bloodline.purity = Math.min(100, (G.bloodline.purity || 15) + 12);
        if (G.laws && rc.lawKey) G.laws[rc.lawKey] = Math.min(100, (G.laws[rc.lawKey] || 0) + 10);
        G.chronicle.unshift({
          turn: G.turn,
          time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
          title: `💍 Kadim Irk Evliliği: ${rc.leader}`,
          text: `${rc.name} ile birleşerek ${rc.leader}'i Dao Eşin ve haremin üyesi olarak kabul ettin! İlişkiler sekmesinden birlikte özel gece geçirebilirsin.`,
          deltas: ['Dao Eşi & Harem', 'Kan Hattı +%12', 'Yasa +%10']
        });
        SoundFX.gong();
        triggerFx('gold');
        showToast(`💍 ${rc.leader} ile evlendin! Artık Dao Eşin ve İlişkiler sekmesinde aktif.`, 'success');
        renderAll();
      } else if (act === 'hostile') {
        st.stance = 'Kanlı Düşman';
        st.relation = -80;
        G.karma -= 10;
        showToast(`${rc.name} ile resmi düşmanlık ilan edildi!`, 'danger');
        renderAll();
      } else if (act === 'kill_leader') {
        if (st.leaderDead) { showToast(`${rc.leader} zaten öldürüldü.`, 'info'); return; }
        const hp = Math.round(st.power * 1.45 + G.realmIdx * 18);
        const atk = clamp(12 + Math.floor(st.power / 28), 12, 28);
        openTacticalDuel({
          name: `${rc.leader} (${rc.name})`,
          img: rc.leaderImg,
          maxHp: hp,
          hp,
          atk,
          rewardLow: rc.tributeStones * 2,
          onVictory: () => {
            st.leaderDead = true;
            st.stance = 'Kanlı Düşman';
            st.relation = -100;
            st.power = Math.max(80, Math.round(st.power * 0.6));
            G.daoCompanions = (G.daoCompanions || []).filter(nm => nm !== rc.leader);
            addNpcRelation(rc.leader, 'Öldü', `${rc.name} liderini düelloda infaz ettin.`);
            G.soulEssence = (G.soulEssence || 0) + 3;
            addHeartDemon(14);
            G.karma -= 22;
            if (G.bloodline) G.bloodline.purity = Math.min(100, (G.bloodline.purity || 15) + 10);
            G.chronicle.unshift({
              turn: G.turn,
              time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
              title: `☠ Lider İnfazı: ${rc.leader}`,
              text: `${rc.leader}'i tüm klanın önünde öldürdün! ${rc.name} sarsıldı ve sana kan davası ilan etti.`,
              deltas: ['+3 Ruh Özü', 'Kan Hattı +%10', '+14 İç İblis', '-22 Karma']
            });
            showToast(`☠ ${rc.leader} öldürüldü! +3 Ruh Özü ve kadim kan özü kazandın.`, 'danger');
          }
        });
      } else if (act === 'invade') {
        if (st.stance === 'Vasal / Boyunduruk') { showToast(`${rc.name} zaten boyunduruğun altında!`, 'info'); return; }
        const allyBonus = ANCIENT_RACES.filter(x => G.races[x.id] && G.races[x.id].stance === 'Müttefik').length * 45 + (G.sect ? 40 : 0);
        const enemyHp = Math.max(120, Math.round(st.power * 1.8 - allyBonus));
        const enemyAtk = clamp(13 + Math.floor(st.power / 26), 13, 30);
        openTacticalDuel({
          name: `${rc.name} Muhafız Ordusu (İşgal)`,
          img: rc.leaderImg,
          maxHp: enemyHp,
          hp: enemyHp,
          atk: enemyAtk,
          rewardLow: rc.tributeStones * 3,
          onVictory: () => {
            st.stance = 'Vasal / Boyunduruk';
            st.relation = -60;
            st.married = false;
            G.daoCompanions = (G.daoCompanions || []).filter(nm => nm !== rc.leader);
            G.stonesLow += rc.tributeStones * 2;
            addInventory(rc.tributeItem, 2);
            G.karma -= 18;
            addHeartDemon(12);
            G.chronicle.unshift({
              turn: G.turn,
              time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
              title: `⚔ Klan İşgali & Boyunduruk: ${rc.name}`,
              text: `${rc.name} muhafız ordusunu ezdin ve klanı boyunduruğun altına aldın! Artık her yıl sana düzenli ruh taşı ve nadir hazine haracı ödeyecekler.`,
              deltas: ['Vasal Boyunduruğu', `+${rc.tributeStones * 2} Taş`, `+2 ${rc.tributeItemName}`, '-18 Karma']
            });
            showToast(`⚔ ${rc.name} işgal edildi ve Vasal Boyunduruğuna alındı! Yıllık haraç aktif.`, 'success');
          }
        });
      } else if (act === 'raze') {
        if (st.stance !== 'Vasal / Boyunduruk') { showToast('Önce klanı işgal edip boyunduruk altına almalısın!', 'warn'); return; }
        st.stance = 'Yıkıldı';
        st.leaderDead = true;
        G.stonesLow += rc.tributeStones * 5;
        G.soulEssence = (G.soulEssence || 0) + 4;
        G.karma -= 30;
        addHeartDemon(18);
        G.chronicle.unshift({
          turn: G.turn,
          time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
          title: `🔥 Klan Yıkımı: ${rc.name}`,
          text: `${rc.name} topraklarını tamamen yağmalayıp yıktın. Hazine kasaları boşaltıldı.`,
          deltas: [`+${rc.tributeStones * 5} Taş`, '+4 Ruh Özü', '+18 İç İblis', '-30 Karma']
        });
        showToast(`🔥 ${rc.name} tamamen yağmalandı (+${rc.tributeStones * 5} Taş, +4 Ruh Özü)!`, 'danger');
        renderAll();
      }
    }

    function renderRacesTab() {
      const grid = document.getElementById('races-grid');
      const news = document.getElementById('races-social-news');
      const badge = document.getElementById('races-summary-badge');
      if (!grid || !G) return;
      ensureRaceState();

      const alliedCnt = ANCIENT_RACES.filter(r => G.races[r.id].stance === 'Müttefik').length;
      const vassalCnt = ANCIENT_RACES.filter(r => G.races[r.id].stance === 'Vasal / Boyunduruk').length;
      if (badge) badge.textContent = `${alliedCnt} Müttefik · ${vassalCnt} Vasal`;
      if (news) {
        news.innerHTML = `<span class="text-amber-300 font-bold">Irkların Sosyal Gündemi:</span> ${G.lastRaceNews || 'Beş kadim ırk kendi topraklarında güç dengesini ve iç törenlerini sürdürüyor.'}`;
      }

      grid.innerHTML = ANCIENT_RACES.map(rc => {
        const st = G.races[rc.id];
        const meetsReq = rc.checkReq();
        const stanceBadge = st.stance === 'Müttefik'
          ? 'bg-emerald-950/70 text-emerald-300 border-emerald-500/50'
          : st.stance === 'Vasal / Boyunduruk'
            ? 'bg-purple-950/70 text-purple-200 border-purple-500/50'
            : st.stance === 'Kanlı Düşman'
              ? 'bg-rose-950/70 text-rose-300 border-rose-500/50'
              : st.stance === 'Yıkıldı'
                ? 'bg-slate-900 text-slate-500 border-slate-700'
                : 'bg-slate-900 text-amber-200 border-slate-700';

        return `
          <div class="p-4 rounded-2xl bg-[#0c0e13] border ${st.stance === 'Müttefik' ? 'border-emerald-500/40' : st.stance === 'Vasal / Boyunduruk' ? 'border-purple-500/50' : 'border-slate-800'} space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div class="flex items-start gap-3">
                <img src="${rc.leaderImg}" alt="${rc.leader}" class="w-14 h-14 rounded-xl object-cover border border-amber-500/40 shrink-0 ${st.leaderDead ? 'grayscale opacity-40' : ''}" />
                <div class="space-y-1">
                  <div class="flex flex-wrap items-center gap-2">
                    <h4 class="font-xianxia text-sm font-bold text-amber-200">${rc.name}</h4>
                    <span class="text-[10px] px-2 py-0.5 rounded-full border font-bold ${stanceBadge}">${st.stance}</span>
                    ${st.married ? '<span class="text-[10px] px-2 py-0.5 rounded-full bg-rose-950/70 border border-rose-500/50 text-rose-200 font-bold">💍 Dao Eşi &amp; Harem</span>' : ''}
                    ${st.leaderDead ? '<span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-900 border border-rose-700/60 text-rose-400 font-bold">☠ Lider Öldü</span>' : ''}
                  </div>
                  <div class="text-[11px] text-slate-300"><strong>Lider:</strong> ${rc.leader} (${rc.leaderTitle}) · <span class="text-teal-300">${rc.homeland}</span></div>
                  <div class="text-[10px] text-slate-400">${rc.culture}</div>
                </div>
              </div>
              <div class="flex sm:flex-col items-end gap-1 text-[11px] shrink-0">
                <span class="text-slate-300">İlişki: <strong class="${st.relation >= 40 ? 'text-emerald-300' : st.relation < 0 ? 'text-rose-400' : 'text-amber-300'}">${st.relation}</strong></span>
                <span class="text-slate-400">Klan Gücü: <strong class="text-purple-300">${st.power}</strong></span>
                <span class="text-[10px] text-amber-300/90">Haraç: +${rc.tributeStones} Taş/Yıl</span>
              </div>
            </div>

            <div class="p-2.5 rounded-xl bg-[#11141d] border border-slate-800/80 text-[11px] text-slate-300 space-y-1">
              <div><span class="text-teal-300 font-semibold">Sosyal Yaşam:</span> ${st.lastSocial}</div>
              <div><span class="${meetsReq ? 'text-emerald-300' : 'text-amber-300'} font-semibold">${meetsReq ? '✓ Kabul Şartı Sağlandı:' : '🔒 Kabul Şartı:'}</span> ${rc.reqText}</div>
            </div>

            ${st.stance !== 'Yıkıldı' ? `
              <div class="flex flex-wrap gap-1.5">
                <button type="button" data-race-id="${rc.id}" data-race-act="visit" ${!meetsReq || st.leaderDead ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg bg-teal-900/70 hover:bg-teal-600 disabled:opacity-40 text-teal-100 text-[11px] font-semibold transition">Ziyaret &amp; Hediye (15 Taş)</button>
                <button type="button" data-race-id="${rc.id}" data-race-act="ally" ${!meetsReq || st.relation < 40 || st.stance === 'Müttefik' || st.stance === 'Vasal / Boyunduruk' ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg bg-emerald-900/70 hover:bg-emerald-600 disabled:opacity-40 text-emerald-100 text-[11px] font-semibold transition">🤝 İttifak Kur (+40)</button>
                <button type="button" data-race-id="${rc.id}" data-race-act="marry" ${!meetsReq || st.leaderDead || st.married || st.relation < 65 || st.stance === 'Vasal / Boyunduruk' || st.stance === 'Kanlı Düşman' ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg bg-rose-900/70 hover:bg-rose-600 disabled:opacity-40 text-rose-100 text-[11px] font-semibold transition">💍 Evlen / Harem (+65)</button>
                <button type="button" data-race-id="${rc.id}" data-race-act="hostile" ${st.stance === 'Kanlı Düşman' ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-800 disabled:opacity-40 text-slate-200 text-[11px] font-semibold transition">Düşmanlık</button>
                <button type="button" data-race-id="${rc.id}" data-race-act="kill_leader" ${st.leaderDead ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg bg-rose-950 hover:bg-rose-700 border border-rose-700/60 disabled:opacity-40 text-rose-200 text-[11px] font-semibold transition">⚔ Lideri Öldür</button>
                <button type="button" data-race-id="${rc.id}" data-race-act="invade" ${st.stance === 'Vasal / Boyunduruk' ? 'disabled' : ''} class="px-2.5 py-1.5 rounded-lg bg-purple-900/80 hover:bg-purple-600 disabled:opacity-40 text-purple-100 text-[11px] font-semibold transition">🏰 İşgal &amp; Boyunduruk</button>
                ${st.stance === 'Vasal / Boyunduruk' ? `<button type="button" data-race-id="${rc.id}" data-race-act="raze" class="px-2.5 py-1.5 rounded-lg bg-amber-950 hover:bg-amber-700 border border-amber-700/60 text-amber-200 text-[11px] font-semibold transition">🔥 Yağmala &amp; Yık</button>` : ''}
              </div>
            ` : `<div class="text-[11px] text-slate-500 italic">Bu kadim klan tarih sahnesinden silindi.</div>`}
          </div>
        `;
      }).join('');

      grid.querySelectorAll('button[data-race-id]').forEach(btn => {
        btn.addEventListener('click', () => raceAction(btn.dataset.raceId, btn.dataset.raceAct));
      });
    }

    // ---------- EQUIPMENT SET BONUSES, BUILDINGS, FAMILY TREE, COALITION WAR & IMMORTAL ASCENSION ----------
    function getActiveSetBonus() {
      if (!G || !G.equipped) return { active: false, name: '', desc: '', powerPct: 0 };
      const list = ['weapon', 'armor', 'treasure'].map(k => G.equipped[k]).filter(Boolean);
      if (list.length < 2) return { active: false, name: '', desc: '', powerPct: 0 };
      const themes = [
        { key: 'Altın Ejder', name: 'Kadim Ejderha Seti', powerPct: 0.22, desc: '+%22 Savaş Gücü & ejderha baskısı.' },
        { key: 'Kızıl', name: 'Kızıl Anka / Sis Seti', powerPct: 0.18, desc: '+%18 Savaş Gücü & yakıcı alev uyumu.' },
        { key: 'Kara', name: 'Kara Yıldırım / Gölge Seti', powerPct: 0.20, desc: '+%20 Savaş Gücü & gölge kritik bonusu.' },
        { key: 'Yeşim', name: 'Yeşim Gök Seti', powerPct: 0.16, desc: '+%16 Savaş Gücü & arındırıcı Qi akışı.' }
      ];
      for (const th of themes) {
        if (list.filter(eq => (eq.name || '').includes(th.key)).length >= 2) {
          return { active: true, name: th.name, desc: th.desc, powerPct: th.powerPct };
        }
      }
      if (list.length === 3) {
        return { active: true, name: 'Üçlü Uyum Seti', desc: 'Tüm 3 yuva dolu: +%12 Savaş Gücü.', powerPct: 0.12 };
      }
      return { active: false, name: '', desc: '', powerPct: 0 };
    }

    const BUILDING_DEFS = [
      { id: 'alchemyTower', name: '⚗ Simya Kulesi', desc: 'Her yıl ücretsiz Qi/Atılım Hapı üretir.', baseCost: 60 },
      { id: 'swordStele', name: '⚔ Kadim Kılıç Steli', desc: 'Kalıcı +%8/Sv Savaş Gücü sağlar.', baseCost: 70 },
      { id: 'spiritVein', name: '💎 Ruh Damarı Formasyonu', desc: 'Her yıl +25/Sv Alt Ruh Taşı üretir.', baseCost: 65 },
      { id: 'skyBarrier', name: '🛡 Gök Savunma Bariyeri', desc: 'Her yıl başına ödülü azaltır ve savunma verir.', baseCost: 55 }
    ];

    function renderBuildingsPanel() {
      const box = document.getElementById('buildings-grid');
      if (!box || !G) return;
      if (!G.buildings) G.buildings = { alchemyTower: 0, swordStele: 0, spiritVein: 0, skyBarrier: 0 };
      box.innerHTML = BUILDING_DEFS.map(b => {
        const lv = G.buildings[b.id] || 0;
        const cost = b.baseCost * (lv + 1);
        return `
          <div class="p-3 rounded-xl bg-[#0c0e13] border ${lv > 0 ? 'border-teal-500/40' : 'border-slate-800'} flex flex-col justify-between gap-2 text-xs">
            <div>
              <div class="flex items-center justify-between gap-1">
                <span class="font-bold text-slate-100">${b.name}</span>
                <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-300 font-bold">Sv.${lv}/3</span>
              </div>
              <div class="text-[10px] text-slate-400 mt-1">${b.desc}</div>
            </div>
            <button type="button" data-build-id="${b.id}" ${lv >= 3 ? 'disabled' : ''} class="w-full py-1.5 rounded-lg bg-teal-900/70 hover:bg-teal-600 disabled:opacity-40 text-teal-100 text-[11px] font-bold transition">
              ${lv >= 3 ? 'Azami Seviye' : (lv === 0 ? `İnşa Et (${cost} Taş)` : `Yükselt Sv.${lv + 1} (${cost} Taş)`)}
            </button>
          </div>
        `;
      }).join('');
      box.querySelectorAll('button[data-build-id]').forEach(btn => btn.addEventListener('click', () => {
        const id = btn.dataset.buildId;
        const def = BUILDING_DEFS.find(x => x.id === id);
        const lv = G.buildings[id] || 0;
        if (!def || lv >= 3) return;
        const cost = def.baseCost * (lv + 1);
        if (G.stonesLow < cost) { showToast(`İnşa için ${cost} Alt Ruh Taşı gerekli!`, 'warn'); return; }
        G.stonesLow -= cost;
        G.buildings[id] = lv + 1;
        SoundFX.gong();
        showToast(`${def.name} Sv.${lv + 1} seviyesine inşa edildi!`, 'success');
        renderAll();
      }));
    }

    function renderFamilyTree() {
      const box = document.getElementById('family-tree-panel');
      if (!box || !G) return;
      const comps = G.daoCompanions || [];
      const heirs = G.heirs || [];
      const expecting = G.expectingHeirs || [];
      const kinList = G.dynamicCast || [];

      const compNodes = comps.length
        ? comps.map(nm => {
            const rels = kinList.filter(k => k.kinOf === nm);
            return `
              <div class="p-2.5 rounded-xl bg-[#121520] border border-rose-500/40 space-y-1.5">
                <div class="text-xs font-bold text-rose-200">💍 ${nm} ${G.headCompanion === nm ? '<span class="text-[9px] text-amber-300">(Baş Eş)</span>' : ''}</div>
                ${rels.length ? `<div class="pl-2.5 border-l border-purple-500/50 space-y-1">${rels.map(rk => `<button type="button" data-tree-char="${rk.id}" class="block text-left text-[10px] text-purple-200 hover:text-amber-300 transition">↳ ${rk.kinRel}: <strong>${rk.name}</strong> (${rk.raceName})</button>`).join('')}</div>` : '<div class="text-[10px] text-slate-500">Henüz tanıtılmış akrabası yok.</div>'}
              </div>
            `;
          }).join('')
        : `<div class="text-[11px] text-slate-500">Henüz bağlı bir Dao Eşin yok.</div>`;

      const otherKin = kinList.filter(k => !comps.includes(k.kinOf));
      const heirNodes = (heirs.length || expecting.length)
        ? [
            ...heirs.map(h => `<div class="px-2.5 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-600/40 text-[11px] text-emerald-200">👶 <strong>${h.name}</strong> (${h.age} Yaş · Anne: ${h.parent})</div>`),
            ...expecting.map(e => `<div class="px-2.5 py-1.5 rounded-lg bg-amber-950/40 border border-amber-600/40 text-[11px] text-amber-200">⏳ Beklenen Varis (${e.parent} · ${e.monthsLeft} Ay kaldı)</div>`)
          ].join('')
        : `<div class="text-[11px] text-slate-500">Henüz doğan veya beklenen varis yok.</div>`;

      box.innerHTML = `
        <div class="flex justify-center">
          <div class="px-4 py-2 rounded-xl bg-amber-950/50 border border-amber-500/60 text-center">
            <div class="text-xs font-bold text-amber-200">👑 ${G.name} ${G.ascensionTier > 0 ? `(Üst Diyar Katman ${G.ascensionTier})` : ''}</div>
            <div class="text-[10px] text-teal-300">${getRealmObj().name} (${getRealmObj().sub})</div>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="space-y-1.5">
            <div class="text-[10px] uppercase tracking-wider text-rose-300 font-bold">Dao Eşleri &amp; Akraba Dalları</div>
            ${compNodes}
            ${otherKin.length ? `<div class="pt-1 space-y-1"><div class="text-[10px] text-purple-300 font-semibold">Diğer Tanınan Akrabalar:</div>${otherKin.map(rk => `<button type="button" data-tree-char="${rk.id}" class="block text-left text-[10px] text-slate-300 hover:text-amber-300">• ${rk.name} (${rk.kinOf}'ın ${rk.kinRel})</button>`).join('')}</div>` : ''}
          </div>
          <div class="space-y-1.5">
            <div class="text-[10px] uppercase tracking-wider text-emerald-300 font-bold">Soy &amp; Varisler</div>
            ${heirNodes}
          </div>
        </div>
      `;
      box.querySelectorAll('button[data-tree-char]').forEach(b => b.addEventListener('click', () => openNpcBioModal(b.dataset.treeChar)));
    }

    function updateCoalitionWarUI() {
      const sel = document.getElementById('coalition-target-select');
      const badge = document.getElementById('coalition-power-badge');
      if (!sel || !G) return;
      ensureRaceState();
      const allies = ANCIENT_RACES.filter(r => ['Müttefik', 'Vasal / Boyunduruk'].includes(G.races[r.id].stance));
      const coalitionPow = getCombatPower() + allies.reduce((acc, r) => acc + Math.round(G.races[r.id].power * 0.65), 0) + (G.sect ? 90 : 0);
      if (badge) badge.textContent = `Koalisyon Gücü: ${coalitionPow} (${allies.length} Klan Desteği)`;
      const targets = ANCIENT_RACES.filter(r => !['Müttefik', 'Vasal / Boyunduruk', 'Yıkıldı'].includes(G.races[r.id].stance));
      const prev = sel.value;
      sel.innerHTML = targets.length
        ? targets.map(t => `<option value="${t.id}">${t.name} (Savunma Gücü: ${G.races[t.id].power})</option>`).join('')
        : `<option value="">Sefer düzenlenecek bağımsız klan kalmadı</option>`;
      if (prev && targets.some(t => t.id === prev)) sel.value = prev;
    }

    function launchCoalitionWar() {
      const sel = document.getElementById('coalition-target-select');
      if (!sel || !sel.value || !G || G.gameOver) return;
      ensureRaceState();
      const rc = ANCIENT_RACES.find(x => x.id === sel.value);
      const st = G.races[sel.value];
      if (!rc || !st) return;
      const allies = ANCIENT_RACES.filter(r => ['Müttefik', 'Vasal / Boyunduruk'].includes(G.races[r.id].stance));
      const allyBonus = allies.reduce((acc, r) => acc + Math.round(G.races[r.id].power * 0.55), 0) + (G.sect ? 80 : 0);
      const enemyHp = Math.max(100, Math.round(st.power * 2.0 - allyBonus));
      const enemyAtk = clamp(14 + Math.floor(st.power / 26), 14, 30);
      openTacticalDuel({
        name: `Koalisyon Savaşı: ${rc.name} Büyük Ordusu`,
        img: rc.leaderImg,
        maxHp: enemyHp,
        hp: enemyHp,
        atk: enemyAtk,
        rewardLow: rc.tributeStones * 4,
        onVictory: () => {
          st.stance = 'Vasal / Boyunduruk';
          st.relation = -40;
          G.stonesLow += rc.tributeStones * 3;
          G.stonesMid += 2;
          if (G.laws && rc.lawKey) G.laws[rc.lawKey] = Math.min(100, (G.laws[rc.lawKey] || 0) + 12);
          G.chronicle.unshift({
            turn: G.turn,
            time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
            title: `⚔ Büyük Koalisyon Zaferi: ${rc.name}`,
            text: `${allies.length} müttefik/vasal klanla birlikte ${rc.name} topraklarını fethettin! Ruh damarlarına el konuldu ve klan vasal haracına bağlandı.`,
            deltas: ['Vasal Boyunduruğu', `+${rc.tributeStones * 3} Taş`, '+2 Orta Taş', 'Yasa +%12']
          });
          showToast(`⚔ Büyük Koalisyon Zaferi! ${rc.name} boyunduruğuna girdi (+2 Orta Taş, Yasa +%12)!`, 'success');
        }
      });
    }

    function ascendToImmortalRealm() {
      if (!G) return;
      G.ascensionTier = (G.ascensionTier || 0) + 1;
      const ascNames = ['', 'Gerçek Ölümsüz (Üst Diyar I)', 'Altın Ölümsüz (Üst Diyar II)', 'Taiyi Ölümsüz (Üst Diyar III)', 'Dao Atası (Ebedi Gök)'];
      const title = ascNames[Math.min(G.ascensionTier, ascNames.length - 1)];
      G.qiProgress = Math.round(Math.max(0, G.qiProgress - 100) * 0.75);
      G.health = 100;
      G.pillPoison = 0;
      G.heartDemon = 0;
      G.burnedLifespan = 0;
      G.stonesHigh = (G.stonesHigh || 0) + 5;
      G.chronicle.unshift({
        turn: G.turn,
        time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
        title: `✦ ÜST ÖLÜMSÜZ DİYARA YÜKSELİŞ — ${title}`,
        text: `Gök Kapısını parçalayarak ${title} katmanına yükseldin! Tüm eşlerin, akrabaların, yapılar ve ekipmanların seninle birlikte ölümsüzlüğe taşındı; gücün 2.5 kat arttı!`,
        deltas: [`Katman ${G.ascensionTier}`, 'Güç x2.5', '+5 Üst Taş', 'Ölümsüz Yenilenme']
      });
      SoundFX.gong();
      triggerFx('gold');
      showToast(`✦ Gök Kapısı açıldı! ${title} katmanına yükseldin — macera Üst Diyarda devam ediyor!`, 'success');
      refreshActiveSceneIfSafe();
      renderAll();
    }

    // ---------- HEAVENLY RANKING (GÖK LİSTESİ) & 4-ROOM SECRET REALM MINI-DUNGEON ----------
    const HEAVENLY_RIVALS = [
      { id: 'hr_shen', name: 'Shen Yan', title: 'Gök Kılıcı Genç Dahisi', power: 160, growth: 0.08, img: ART.charSword },
      { id: 'hr_lin', name: 'Prenses Lin Xue', title: 'Buz Kılıçlı Varis', power: 220, growth: 0.085, img: ART.charIce },
      { id: 'hr_su', name: 'Su Yan', title: 'Kızıl Alev Azizesi', power: 290, growth: 0.085, img: ART.charFlameLady },
      { id: 'hr_fox', name: 'Tilki Hanımı Hu Yao', title: 'Dokuz Kuyruk Matriarkı', power: 420, growth: 0.08, img: ART.charFox },
      { id: 'hr_elf', name: 'Ay Rahibesi Yue Xin', title: 'Gümüş Ağaç Muhafızı', power: 560, growth: 0.08, img: ART.charNightLady },
      { id: 'hr_phoenix', name: 'Anka Prensesi Feng Ling', title: 'Kızıl Anka Varisi', power: 780, growth: 0.09, img: ART.charFlameLady },
      { id: 'hr_demon', name: 'İblis Kraliçesi Mo Li', title: 'Karanlık Ay Hükümdarı', power: 1150, growth: 0.09, img: ART.charPoisonLady },
      { id: 'hr_dragon', name: 'Ejderha Leydisi Long Yan', title: 'Kadim Ejderha Prensesi', power: 1650, growth: 0.095, img: ART.charIceSister },
      { id: 'hr_elder', name: 'Kılıç Atası Xuan Ming', title: 'Üst Diyar Efsanesi', power: 2800, growth: 0.10, img: ART.charShadow }
    ];

    function ensureRankerPowers() {
      if (!G.rankerPowers) G.rankerPowers = {};
      HEAVENLY_RIVALS.forEach(r => {
        if (typeof G.rankerPowers[r.id] !== 'number') G.rankerPowers[r.id] = r.power;
      });
    }

    function simulateWorldPowerGrowth(simYear) {
      ensureRankerPowers();
      HEAVENLY_RIVALS.forEach(rv => {
        const npcRec = (G.npcs || []).find(n => n.name === rv.name);
        if (npcRec && npcRec.dead) return;
        const rate = rv.growth || 0.08;
        const cur = G.rankerPowers[rv.id] || rv.power;
        const cap = Math.max(rv.power * 25, Math.round(getCombatPower() * 2.8));
        G.rankerPowers[rv.id] = Math.min(cap, Math.round(cur * (1 + rate) + 12));
      });
      ensureRaceState();
      ANCIENT_RACES.forEach(rc => {
        const st = G.races[rc.id];
        if (!st || st.stance === 'Yıkıldı') return;
        const mult = st.stance === 'Vasal / Boyunduruk' ? 1.03 : st.stance === 'Kanlı Düşman' ? 1.09 : 1.06;
        st.power = Math.min(45000, Math.round(st.power * mult + 15));
      });
      // Bonded Dao Companions also grow every 3 years alongside the player!
      if (simYear % 3 === 0 && Array.isArray(G.daoCompanions) && G.daoCompanions.length > 0) {
        if (!G.companionLevels) G.companionLevels = {};
        G.daoCompanions.forEach(nm => {
          G.companionLevels[nm] = Math.min(8, (G.companionLevels[nm] || 1) + 1);
        });
      }
    }

    function renderHeavenlyRanking() {
      const box = document.getElementById('heavenly-ranking-list');
      const badge = document.getElementById('player-rank-badge');
      if (!box || !G) return;
      if (!Array.isArray(G.defeatedRankers)) G.defeatedRankers = [];
      ensureRankerPowers();
      const myPow = getCombatPower();
      const entries = [
        ...HEAVENLY_RIVALS.map(r => {
          const livePow = G.rankerPowers[r.id] || r.power;
          return {
            ...r,
            isPlayer: false,
            effPower: G.defeatedRankers.includes(r.id) ? Math.round(livePow * 0.9) : livePow
          };
        }),
        { id: 'player', name: G.name, title: `${getRealmObj().name} (${getRealmObj().sub})`, effPower: myPow, isPlayer: true }
      ].sort((a, b) => b.effPower - a.effPower);

      const myRank = entries.findIndex(e => e.isPlayer) + 1;
      if (badge) badge.textContent = `Sıran: #${myRank} / ${entries.length}`;
      if (myRank === 1 && Array.isArray(G.titles) && !G.titles.includes('Gök Listesi 1. Sıra')) {
        G.titles.push('Gök Listesi 1. Sıra');
      }

      box.innerHTML = entries.slice(0, 10).map((e, i) => {
        const beaten = !e.isPlayer && G.defeatedRankers.includes(e.id);
        return `
          <div class="px-3 py-2 rounded-xl border text-xs flex flex-wrap items-center justify-between gap-2 ${e.isPlayer ? 'bg-amber-950/40 border-amber-500/70' : 'bg-[#0c0e13] border-slate-800'}">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="w-6 text-center font-black ${i === 0 ? 'text-amber-300' : i <= 2 ? 'text-teal-300' : 'text-slate-400'}">#${i + 1}</span>
              <div class="min-w-0">
                <div class="font-bold ${e.isPlayer ? 'text-amber-200' : 'text-slate-100'} truncate">${e.name} ${e.isPlayer ? '(Sen)' : ''} ${beaten ? '<span class="text-[9px] text-emerald-400">✓ Yenildi</span>' : ''}</div>
                <div class="text-[10px] text-slate-400 truncate">${e.title}</div>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="text-[11px] font-bold text-purple-300">Güç: ${e.effPower}</span>
              ${!e.isPlayer ? `<button type="button" data-hr-id="${e.id}" class="px-2.5 py-1 rounded-lg bg-rose-900/70 hover:bg-rose-600 text-rose-100 text-[10px] font-bold transition">⚔ Meydan Oku</button>` : ''}
            </div>
          </div>
        `;
      }).join('');

      box.querySelectorAll('button[data-hr-id]').forEach(btn => btn.addEventListener('click', () => {
        const rv = HEAVENLY_RIVALS.find(x => x.id === btn.dataset.hrId);
        if (!rv || G.gameOver) return;
        const livePow = (G.rankerPowers && G.rankerPowers[rv.id]) ? G.rankerPowers[rv.id] : rv.power;
        const hp = Math.round(livePow * 1.45 + 50);
        const atk = clamp(12 + Math.floor(Math.sqrt(livePow) * 0.65), 12, 34);
        openTacticalDuel({
          name: `Gök Listesi: ${rv.name}`,
          img: rv.img,
          maxHp: hp,
          hp,
          atk,
          rewardLow: Math.round(rv.power * 0.45),
          onVictory: () => {
            if (!G.defeatedRankers.includes(rv.id)) G.defeatedRankers.push(rv.id);
            G.karma += 12;
            G.chronicle.unshift({
              turn: G.turn,
              time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
              title: `🏆 Gök Listesi Zaferi: ${rv.name}`,
              text: `Gök Listesi rakibin ${rv.name}'i herkesin önünde yenerek diyarlardaki şöhretini yükselttin!`,
              deltas: ['Gök Listesi Zaferi', '+12 Karma']
            });
            showToast(`🏆 Gök Listesi düellosunda ${rv.name}'i yendin!`, 'success');
          }
        });
      }));
    }

    let DUNGEON = null;
    function startSecretRealmDungeon() {
      if (!G || G.gameOver) return;
      if ((G.year - (G.lastSecretRealmYear || -5)) < 5) return;
      G.lastSecretRealmYear = G.year;
      advanceTime(6);
      DUNGEON = { room: 0, stonesLow: 0, stonesMid: 0, herbs: 0, btPills: 0, essence: 0, lastNote: '' };
      document.getElementById('modal-dungeon').classList.remove('hidden');
      renderDungeonRoom();
      lucide.createIcons();
    }

    function finishDungeonRun(extraMsg = '') {
      if (!DUNGEON) return;
      G.stonesLow += DUNGEON.stonesLow;
      G.stonesMid += DUNGEON.stonesMid;
      if (DUNGEON.herbs > 0) addInventory('spirit_herb', DUNGEON.herbs);
      if (DUNGEON.btPills > 0) addInventory('bt_pill', DUNGEON.btPills);
      G.soulEssence = (G.soulEssence || 0) + DUNGEON.essence;
      const summary = `+${DUNGEON.stonesLow} Alt Taş${DUNGEON.stonesMid ? `, +${DUNGEON.stonesMid} Orta Taş` : ''}${DUNGEON.btPills ? `, +${DUNGEON.btPills} Atılım Hapı` : ''}${DUNGEON.herbs ? `, +${DUNGEON.herbs} Kan Otu` : ''}${DUNGEON.essence ? `, +${DUNGEON.essence} Ruh Özü` : ''}`;
      G.chronicle.unshift({
        turn: G.turn,
        time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
        title: '🌌 Gizli Diyar Keşfi Tamamlandı (4 Oda)',
        text: `${extraMsg ? extraMsg + ' ' : ''}Toplam ganimet: ${summary}.`,
        deltas: ['+6 Ay', summary]
      });
      document.getElementById('modal-dungeon').classList.add('hidden');
      DUNGEON = null;
      SoundFX.gong();
      showToast(`🌌 Gizli Diyar tamamlandı! ${summary}`, 'success');
      refreshActiveSceneIfSafe();
      renderAll();
    }

    function renderDungeonRoom() {
      if (!DUNGEON) return;
      const rooms = [
        {
          title: 'Kadim Tuzak Koridoru',
          desc: 'Yeşim taşlı geçidin duvarlarından bin yıllık kılıç rünleri parlıyor. Tuzakları aşmadan iç bahçeye geçemezsin.',
          choices: [
            { text: 'Formasyon bilginle rünleri sessizce çöz (+35 Alt Taş, Formasyon +35 XP)', run: () => { DUNGEON.stonesLow += 35; gainProfessionXp('formation', 35); DUNGEON.lastNote = 'Rün kilidini kusursuz çözdün (+35 Taş).'; } },
            { text: 'Kaba Qi darbesiyle duvarı kırıp gizli sandığı al (+60 Alt Taş, -%10 Sağlık)', run: () => { DUNGEON.stonesLow += 60; G.health = clamp(G.health - 10, 5, 100); DUNGEON.lastNote = 'Hafif yaralandın ama gizli sandıktan +60 Taş çıkardın!'; } },
            { text: 'Kurnazca tavan kirişlerinden süzülüp hasarsız geç (+20 Alt Taş)', run: () => { DUNGEON.stonesLow += 20; DUNGEON.lastNote = 'Hiç çizik almadan geçidi aştın (+20 Taş).'; } }
          ]
        },
        {
          title: 'Sönmeyen Simya Bahçesi',
          desc: 'Sislerin içindeki eski simya bahçesinde nadir Ruhani Kan Otları ve mühürlü bir yeşim hap şişesi duruyor.',
          choices: [
            { text: 'Nadir şifalı otları dikkatle hasat et (+2 Kan Otu, Simya +35 XP)', run: () => { DUNGEON.herbs += 2; gainProfessionXp('alchemy', 35); DUNGEON.lastNote = '2 nadir Ruhani Kan Otu topladın.'; } },
            { text: 'Mühürlü yeşim şişeyi aç (+1 Atılım Hapı, +%8 Hap Zehri)', run: () => { DUNGEON.btPills += 1; G.pillPoison = clamp(G.pillPoison + 8, 0, 100); DUNGEON.lastNote = 'Şişeden 1 Atılım Hapı çıktı!'; } },
            { text: 'Bahçenin merkezindeki şifa pınarından iç (+%25 Sağlık, +25 Alt Taş)', run: () => { G.health = clamp(G.health + 25, 0, 100); DUNGEON.stonesLow += 25; DUNGEON.lastNote = 'Şifa pınarı yaralarını kapattı (+%25 Sağlık).'; } }
          ]
        },
        {
          title: 'Dao Sunağı & Kılıç Yankısı',
          desc: 'Salonun ortasında göksel ışık saçan kadim bir Dao Sunağı yükseliyor. Havadaki Doğa Yasaları somutlaşmış gibi.',
          choices: [
            { text: 'Sunak önünde tefekkür et (+%10 rastgele Doğa Yasası, +%20 Qi)', run: () => { const k = pick(['space', 'time', 'sword', 'fire', 'lifeDeath']); G.laws[k] = Math.min(100, (G.laws[k] || 0) + 10); addQiProgress(20); DUNGEON.lastNote = 'Sunaktan derin bir Doğa Yasası sezgisi (+%10) edindin!'; } },
            { text: 'Sunağın altındaki Orta Sınıf Ruh Taşı damarını sök (+1 Orta Taş, +1 Ruh Özü)', run: () => { DUNGEON.stonesMid += 1; DUNGEON.essence += 1; DUNGEON.lastNote = 'Sunak altından +1 Orta Taş ve +1 Ruh Özü çıkardın!'; } },
            { text: 'Gizli rafı ara (Yüksek ihtimalle Sınır Aşan Nitelik Hazinesi!)', run: () => { const drop = tryRareAttributeDrop(60); DUNGEON.lastNote = drop ? `★ Gizli rafta ${drop} buldun!` : 'Raftan yalnızca +30 Alt Taş çıktı.'; if (!drop) DUNGEON.stonesLow += 30; } }
          ]
        },
        {
          title: 'Diyar Muhafızı & Büyük Hazine Odası',
          desc: 'Son kapının ardında devasa bir Kadim Taş Golem ve arkasında parlayan yüksek seviyeli bir hazine sandığı duruyor!',
          choices: [
            { text: '⚔ Diyar Muhafızıyla Taktiksel Düelloya Gir! (Zafer: +1 Orta Taş + Yüksek Seviye Ekipman)', run: () => {
              const r = getRealmObj();
              const hp = Math.round(r.power * 2.4 + 70);
              const atk = clamp(12 + Math.floor(G.realmIdx * 0.6), 12, 26);
              const snap = { ...DUNGEON };
              document.getElementById('modal-dungeon').classList.add('hidden');
              openTacticalDuel({
                name: 'Gizli Diyar Taş Muhafızı',
                img: ART.charShadow,
                maxHp: hp,
                hp,
                atk,
                rewardLow: 55,
                onVictory: () => {
                  const eq = generateProceduralEquipment(clamp(Math.floor(G.realmIdx / 5) + 2, 2, 5));
                  G.equipBag.push(eq);
                  DUNGEON = { ...snap, stonesMid: snap.stonesMid + 1, essence: snap.essence + 1 };
                  finishDungeonRun(`Taş Muhafızı devirdin ve "${eq.name}" (${eq.tierName}) kazandın!`);
                }
              });
            }, stopAfter: true },
            { text: 'Mevcut ganimetle yan geçitten güvenle çıkış yap (+1 Orta Taş)', run: () => { DUNGEON.stonesMid += 1; finishDungeonRun('Muhafızla çatışmadan yan geçitten güvenle çıktın.'); }, stopAfter: true }
          ]
        }
      ];

      const cur = rooms[DUNGEON.room];
      document.getElementById('dungeon-room-badge').textContent = `Oda ${DUNGEON.room + 1} / 4 · Kadim Gizli Diyar`;
      document.getElementById('dungeon-room-title').textContent = cur.title;
      document.getElementById('dungeon-room-desc').textContent = cur.desc;
      document.getElementById('dungeon-loot-badge').textContent = `Ganimet: ${DUNGEON.stonesLow} Alt${DUNGEON.stonesMid ? ` · ${DUNGEON.stonesMid} Orta` : ''}`;
      const logEl = document.getElementById('dungeon-log');
      if (DUNGEON.lastNote) { logEl.classList.remove('hidden'); logEl.textContent = `✦ ${DUNGEON.lastNote}`; }
      else { logEl.classList.add('hidden'); }

      const cBox = document.getElementById('dungeon-choices');
      cBox.innerHTML = cur.choices.map((ch, idx) => `
        <button type="button" data-dchoice="${idx}" class="w-full p-3 rounded-xl bg-[#0c0e13] hover:bg-purple-950/50 border border-slate-700 hover:border-amber-500/70 text-left text-xs text-slate-100 font-semibold transition">${ch.text}</button>
      `).join('');
      cBox.querySelectorAll('button[data-dchoice]').forEach(b => b.addEventListener('click', () => {
        const ch = cur.choices[Number(b.dataset.dchoice)];
        SoundFX.click();
        ch.run();
        if (!ch.stopAfter && DUNGEON) {
          DUNGEON.room += 1;
          renderDungeonRoom();
        }
      }));
    }

