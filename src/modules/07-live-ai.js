/* =========================================================================
   KARANLIK DAO — MODÜL: 07-live-ai.js
   Canlı AI Roman Motoru (Gemini API Hibrit Modu)
   ========================================================================= */

    // ---------- LIVE AI NOVEL ENGINE (GEMINI API HYBRID MODE) ----------
    const AI_KEY_STORAGE = 'karanlik_dao_gemini_key';
    const AI_PREMISE_STORAGE = 'karanlik_dao_gemini_premise';
    const AI_MODEL_STORAGE = 'karanlik_dao_gemini_model';
    const AI_LENGTH_STORAGE = 'karanlik_dao_gemini_length';
    let LIVE_AI_ENABLED = false;
    let LIVE_AI_LOADING = false;

    const AI_FALLBACK_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.8-flash', 'gemini-2.5-flash-lite'];
    function getAiConfig() {
      let savedModel = safeStorageGet(AI_MODEL_STORAGE) || 'gemini-3.5-flash-lite';
      if (savedModel === 'gemini-2.0-flash' || savedModel === 'gemini-2.5-flash' || savedModel === 'gemini-2.5-pro') {
        savedModel = 'gemini-3.5-flash-lite';
      }
      return {
        apiKey: safeStorageGet(AI_KEY_STORAGE) || '',
        model: savedModel,
        lengthMode: safeStorageGet(AI_LENGTH_STORAGE) || 'deep',
        premise: safeStorageGet(AI_PREMISE_STORAGE) || 'Hiç kimsesi olmayan bir öksüz gencin sıfırdan kendi çabalarıyla güçlenip kendi tarikatını kurması ve göklerin zirvesine yükselmesi. Karanlık, acımasız, derin karakter diyaloglu Xianxia romanı; yanlış seçimler ölüm getirebilir.'
      };
    }

    async function callGeminiWithFallback(rawKey, preferredModel, payloadBody) {
      const cleanKey = String(rawKey || '').replace(/\s+/g, '');
      const modelsToTry = [preferredModel, ...AI_FALLBACK_MODELS.filter(m => m !== preferredModel)];
      let lastResp = null;
      let lastModel = preferredModel;
      for (const m of modelsToTry) {
        lastModel = m;
        const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': cleanKey
          },
          body: JSON.stringify(payloadBody)
        });
        lastResp = resp;
        if (resp.ok) return { resp, model: m };
        if (![400, 403, 404, 429, 500, 503].includes(resp.status)) break;
      }
      return { resp: lastResp, model: lastModel };
    }

    function updateAiHeaderBadge() {
      const lbl = document.getElementById('ai-btn-label');
      if (lbl) lbl.textContent = LIVE_AI_ENABLED ? 'AI: Aktif' : 'Canlı AI';
    }

    async function generateLiveAiScene(playerDecisionText = '') {
      if (!G || G.gameOver) return;
      const cfg = getAiConfig();
      if (!cfg.apiKey) {
        showToast('Canlı AI modu için önce Gemini API anahtarını gir!', 'warn');
        LIVE_AI_ENABLED = false;
        updateAiHeaderBadge();
        return;
      }
      if (LIVE_AI_LOADING) return;
      LIVE_AI_LOADING = true;

      const titleEl = document.getElementById('scene-title');
      const bodyEl = document.getElementById('scene-body');
      const choicesEl = document.getElementById('choices-container');
      if (titleEl) titleEl.textContent = '✨ Canlı AI roman sahnesini yazıyor...';
      if (bodyEl) bodyEl.innerHTML = '<p class="text-purple-300 animate-pulse">Göklerin kader iplikleri örülüyor; karakterinin aşamasına, ilişkilerine ve son kararına göre yeni bölüm hazırlanıyor...</p>';
      if (choicesEl) choicesEl.innerHTML = '';

      const loc = getLocationObj();
      const r = getRealmObj();
      ensureStoryQuests();
      const recentHistory = (G.chronicle || []).slice(0, 6).map(c => `[${c.time}] ${c.title}: ${c.text}`).join(' | ');
      const permMem = (G.aiMemory || []).slice(-20).join(' | ') || 'Henüz kalıcı dönüm noktası kaydedilmedi.';
      const activeQuestsTxt = (G.storyQuests || []).filter(q => !q.done).map(q => `${q.title}: ${q.desc}`).join(' ; ') || 'Yok';
      const topNpcs = (G.npcs || []).slice(0, 8).map(n => `${n.name} (${getNpcGender(n) === 'male' ? 'Erkek' : 'Kadın'}, ${getRealmObj(getNpcRealmIdx(n)).name}, ${n.dead ? 'Öldü' : `${n.status}, ${n.affinity}`}${n.mindSeed >= 80 ? ' | RUH MÜHRÜ: TAM ZİHİN KONTROLÜ' : n.mindSeed >= 40 ? ' | RUH TOHUMU: BEDEN KUKLASI (BİLİNCİ AÇIK AMA FİZİKSEL İTAAT)' : n.mindSeed > 0 ? ` | RUH TOHUMU KÖKLENİYOR %${n.mindSeed}` : ''})`).join(', ') || 'Henüz kimseyle tanışılmadı';
      const compTxt = (G.daoCompanions || []).join(', ') || 'Yok';
      const isDeep = cfg.lengthMode !== 'standard';
      const paraRule = isDeep ? '4 veya 5 uzun, edebi, diyaloglu roman paragrafı' : '2 veya 3 dolu roman paragrafı';
      const pGenderTxt = G.gender === 'female' ? 'Kadın' : 'Erkek';
      const oppGenderTxt = G.gender === 'female' ? 'erkek' : 'kadın';

      const promptText = `Sen karanlık, edebi ve acımasız bir Türkçe Xianxia (Kültivasyon) İnteraktif Roman Yöneticisisin.
ANA KURGU: ${cfg.premise}

OYUNCU DURUMU:
- İsim: ${G.name} (${G.epithet}), Irk: ${G.playerRace ? G.playerRace.name : 'İnsan'}, Cinsiyet: ${pGenderTxt}, Yaş: ${G.age}
- Aşama: ${r.name} (${r.sub}) [Büyük Aşama Seviyesi: ${getMajorRealmTier(G.realmIdx)}], Qi: %${G.qiProgress}, Savaş Gücü: ${getCombatPower()}, Sağlık: %${G.health}, İç İblis: %${G.heartDemon}, Karma: ${G.karma}
- Ruh Kökü: ${G.root.rootName} (${G.root.physique}), Tarikat: ${G.sect ? (G.sect.id === 'custom' ? `${G.sect.name} [Kurucu Patrik · Kademe ${G.sect.tier || 1} · ${G.sect.disciples || 12} Mürit · Merkez: ${G.sect.hq || loc.name}]` : `${G.sect.name} (${SECT_RANKS[G.sect.rankIdx]})`) : 'Bağımsız'}, Mağara Evi: ${(G.cave && G.cave.claimed) ? (G.cave.locationName || 'Açık') : 'Yok'}, Küçük Dünya: ${(G.pocketWorld && G.pocketWorld.unlocked) ? `Açık (Sv.${G.pocketWorld.level})` : 'Yok'}
- Konum: ${loc.name} | Eyalet: ${getLocationDomain(loc)} | Hikâye Evresi: ${loc.storyPhase || "Diyar Yolculuğu"} | Olay Yerleri: ${loc.landmarks || loc.name} | Yerel Güçler: ${loc.keyNpcs || loc.faction || "Yerel tarikatlar"} (Tehlike: ${loc.danger}), Ruh Taşı: ${G.stonesLow} Alt / ${G.stonesMid} Orta
- Prestij Kozmetik: ${getActiveCosmeticColors().robe.name} / ${getActiveCosmeticColors().aura.name}
- Kadın NPC Kıyafet Tercihleri: ${typeof Npc3DWardrobeEngine !== 'undefined' ? Npc3DWardrobeEngine.getAINpcSummary() : ''}
- Karakter Görünüşü & Kıyafet: ${typeof WardrobeEngine !== 'undefined' ? WardrobeEngine.getAIDescription() : 'Standart Xianxia gezgini'} | Nadir Malzemeler: ${G.mats ? `${G.mats.beastCore} Çekirdek, ${G.mats.runeStone} Rün, ${G.mats.bloodEssence} Kan Özü` : "Yok"}
- Dao Eşleri: ${compTxt} | Bağımsız Usta (Shifu): ${G.master ? `${G.master.name} (${G.master.lawName}, İlişki +${G.master.affinity || 25})` : "Yok"} | Çırak: ${G.disciple ? `${G.disciple.name} (${G.disciple.gender === "female" ? "Kadın" : "Erkek"}, Sv.${G.disciple.level})` : "Yok"}
- Tanınan Karakterler: ${topNpcs}
- Aktif Hikâye Görevleri: ${activeQuestsTxt}
- KALICI ROMAN HAFIZASI (Önceki Dönüm Noktaları): ${permMem}
- SON SAHNELER: ${recentHistory || 'Yolculuk yeni başlıyor.'}
- Oyuncunun Son Kararı / Hamlesi: ${playerDecisionText || 'Hikâyeyi derin, sürükleyici bir ilk bölümle başlat.'}

ZORUNLU GERÇEKÇİLİK VE ROMAN KURALLARI:
1. Türkçe, akıcı, roman kalitesinde ${paraRule} yaz. Diyaloglar, ortam tasviri, entrika ve tehlike hissi güçlü olsun.
2. CİNSİYET KURALI: Oyuncu ${pGenderTxt}. Romantik/Dao Eşi gerilimi YALNIZCA karşı cinsiyetten (${oppGenderTxt}) karakterlerle olabilir. Aynı cinsiyetten NPC'lerle kesinlikle romantizm veya Dao Eşi iması yazma (onlar yalnızca yeminli kardeş, usta, rakip veya müttefik olabilir).
3. AŞAMA HİYERARŞİSİ (GERÇEKÇİLİK): Oyuncunun aşaması ${r.name}. Kendinden 2 büyük aşama üstteki bir üstadı (örneğin Qi aşamasındayken Altın Çekirdek bir karakteri) asla kolayca etkileyemez, baştan çıkaramaz veya tehdit edemez; yüksek aşamalı karakterler düşük aşamadakilere soğuk, mesafeli veya küçümseyici davranır.
4. KALICI HAFIZA, USTA & GÖREVLER: Oyuncu hikâyede bir üstadı ustası (Shifu) olarak kabul ederse "newMaster" alanını doldur (tarikata bağlamadan bağımsız usta olur). Eğer konum Yeşim Nilüfer Vadisi veya Yeşim Ay Sarayı ise, yalnızca kadınlardan oluşan Yeşim Ay Sarayının kurallarını, Kıdemli Abla Su Ling'i, Azize Yue Qing'i ve saray kadınlarıyla yaşanan entrikaları sahneye organik biçimde işle. Ayrıca  Sahnede önemli bir karakterle tanışıldıysa, yemin/ihanet olduysa veya sır açığa çıktıysa "memoryEntry" alanına 1 kısa kalıcı özet cümlesi yaz. Hikâyeye organik yeni bir görev doğduysa "newQuest" ekle; aktif bir görev tamamlandıysa "completeQuestTitle" alanına başlığını yaz.
5. Eğer oyuncu mevcut aşamasının çok üstünde kibirli/ölümcül bir hamle yaptıysa "fatalDeath": true döndür (gerçek ölüm!).
6. Sahne için 3 veya 4 anlamlı, klişe olmayan, farklı risk/ödül dengeli karar seçeneği üret.
7. SADECE şu geçerli JSON şemasında yanıt ver:
{
  "title": "Kısa çarpıcı bölüm/sahne başlığı",
  "threat": "Düşük | Orta | Yüksek | Ölümcül",
  "body": ["1. paragraf", "2. paragraf", "3. paragraf", "4. paragraf"],
  "qiText": "Ortam atmosferi ve kader hissi (1 cümle)",
  "outcomeSummary": "Oyuncunun son kararının kısa özeti (1 cümle)",
  "memoryEntry": "Önemli bir dönüm noktası olduysa 1 cümlelik kalıcı hafıza kaydı, yoksa boş string",
  "newQuest": { "title": "", "desc": "", "rewardStones": 0, "rewardQi": 0 },
  "newMaster": { "name": "", "gender": "female|male", "realmIdx": 13, "lawKey": "sword", "lawName": "" },
  "triggerDuel": { "name": "", "realmIdx": 1, "archetype": "body|spirit|assassin", "reason": "", "lethal": false, "rewardStones": 0 },
  "opportunity": { "title": "", "desc": "", "qiBurst": 0, "allowBreakthrough": false, "riskText": "" },
  "completeQuestTitle": "",
  "deltas": { "stonesLow": 0, "qiGain": 10, "healthDelta": 0, "karmaDelta": 0, "heartDemonDelta": 0, "newNpcName": "", "newNpcGender": "female|male", "newNpcRealmIdx": 1, "newNpcNote": "", "newNpcAff": 0, "fatalDeath": false, "deathReason": "" },
  "choices": [
    { "tag": "Etiket", "tone": "teal|amber|rose|purple", "text": "Seçenek açıklaması" }
  ]
}`;

      try {
        const { resp } = await callGeminiWithFallback(cfg.apiKey, cfg.model, {
          contents: [{ role: 'user', parts: [{ text: promptText }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.85 }
        });
        if (!resp.ok) {
          let detail = `HTTP ${resp.status}`;
          try {
            const errJson = await resp.json();
            if (errJson && errJson.error && errJson.error.message) detail = `${resp.status}: ${errJson.error.message}`;
          } catch (e) {}
          throw new Error(detail);
        }
        const data = await resp.json();
        const rawText = (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0].text) || '';
        const cleanedJson = rawText.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
        const parsed = JSON.parse(cleanedJson);

        const d = parsed.deltas || {};
        const deltaBadges = [];
        if (d.stonesLow) { G.stonesLow = Math.max(0, G.stonesLow + Number(d.stonesLow)); deltaBadges.push(`${d.stonesLow > 0 ? '+' : ''}${d.stonesLow} Taş`); }
        if (d.qiGain && Number(d.qiGain) > 0) { const qg = addQiProgress(Number(d.qiGain)); deltaBadges.push(`+%${qg} Qi`); }
        if (d.healthDelta) { G.health = clamp(G.health + Number(d.healthDelta), 0, 100); deltaBadges.push(`${d.healthDelta > 0 ? '+' : ''}${d.healthDelta}% Sağlık`); }
        if (d.karmaDelta) { G.karma += Number(d.karmaDelta); deltaBadges.push(`${d.karmaDelta > 0 ? '+' : ''}${d.karmaDelta} Karma`); }
        if (d.heartDemonDelta && Number(d.heartDemonDelta) > 0) { const hd = addHeartDemon(Number(d.heartDemonDelta)); deltaBadges.push(`+${hd}% İç İblis`); }
        if (d.newNpcName) {
          addNpcRelation(d.newNpcName, (d.newNpcAff || 0) < 0 ? 'Düşman' : 'Tanıdık', d.newNpcNote || 'Canlı AI hikâyesinde tanışıldı.', Number(d.newNpcAff || 10), {
            gender: (d.newNpcGender === 'male' || d.newNpcGender === 'female') ? d.newNpcGender : undefined,
            realmIdx: (typeof d.newNpcRealmIdx === 'number') ? clamp(d.newNpcRealmIdx, 0, 23) : undefined
          });
          deltaBadges.push(`Tanışıldı: ${d.newNpcName}`);
        }
        if (parsed.newMaster && parsed.newMaster.name && String(parsed.newMaster.name).trim()) {
          const nm = String(parsed.newMaster.name).trim();
          const mg = parsed.newMaster.gender === 'male' ? 'male' : 'female';
          const mr = clamp(Number(parsed.newMaster.realmIdx) || 13, 8, 20);
          const mlk = ['sword', 'fire', 'space', 'time', 'lifeDeath'].includes(parsed.newMaster.lawKey) ? parsed.newMaster.lawKey : 'sword';
          const mln = String(parsed.newMaster.lawName || 'Kadim Dao Sanatı').trim();
          G.master = { id: 'ai_master_' + Date.now(), name: nm, gender: mg, realmIdx: mr, lawKey: mlk, lawName: mln, img: mg === 'female' ? ART.charIceSister : ART.charSword, affinity: 35, lastGiftYear: 0 };
          addNpcRelation(nm, 'Usta (Shifu)', 'Canlı AI hikâyesinde bağımsız ustan oldu.', 35, { gender: mg, realmIdx: mr });
          deltaBadges.push(`Yeni Usta: ${nm}`);
        }
        if (parsed.memoryEntry && String(parsed.memoryEntry).trim()) {
          if (!Array.isArray(G.aiMemory)) G.aiMemory = [];
          const memLine = `[Yıl ${G.year}] ${String(parsed.memoryEntry).trim()}`;
          if (!G.aiMemory.includes(memLine)) {
            G.aiMemory.push(memLine);
            if (G.aiMemory.length > 25) G.aiMemory = G.aiMemory.slice(-25);
          }
        }
        if (parsed.newQuest && parsed.newQuest.title && String(parsed.newQuest.title).trim()) {
          ensureStoryQuests();
          const qt = String(parsed.newQuest.title).trim();
          if (!G.storyQuests.some(q => q.title === qt)) {
            const rs = Math.max(0, Number(parsed.newQuest.rewardStones) || 30);
            const rq = Math.max(0, Number(parsed.newQuest.rewardQi) || 15);
            G.storyQuests.unshift({
              id: 'ai_q_' + Date.now(),
              title: qt,
              desc: String(parsed.newQuest.desc || 'Hikâye akışında doğan özel görev.').trim(),
              source: 'Canlı AI',
              done: false,
              rewardStones: rs,
              rewardQi: rq,
              rewardText: `+${rs} Taş, +%${rq} Qi`
            });
            deltaBadges.push(`Yeni Görev: ${qt}`);
          }
        }
        if (parsed.completeQuestTitle && String(parsed.completeQuestTitle).trim()) {
          ensureStoryQuests();
          const targetT = String(parsed.completeQuestTitle).trim().toLowerCase();
          const matchedQ = G.storyQuests.find(q => !q.done && q.title.toLowerCase().includes(targetT));
          if (matchedQ) {
            matchedQ.done = true;
            if (matchedQ.rewardStones) G.stonesLow += matchedQ.rewardStones;
            if (matchedQ.rewardQi) addQiProgress(matchedQ.rewardQi);
            deltaBadges.push(`Görev Tamamlandı: ${matchedQ.title}`);
            showToast(`📜 Görev Tamamlandı: ${matchedQ.title}!`, 'success');
          }
        }

        if (playerDecisionText) {
          G.lastOutcome = { text: parsed.outcomeSummary || `"${playerDecisionText}" kararın kaderin akışını değiştirdi.`, deltas: deltaBadges.length ? deltaBadges : ['Canlı AI Akışı'] };
          G.chronicle.unshift({ turn: G.turn, time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`, title: parsed.title || 'Canlı AI Sahnesi', text: G.lastOutcome.text, deltas: G.lastOutcome.deltas });
          G.turn += 1;
          advanceTime(1);
        }

        if (d.fatalDeath) {
          LIVE_AI_LOADING = false;
          triggerGameOver('Kaderin Sonu (Ölüm)', d.deathReason || 'Yanlış ve kibirli seçiminin bedelini hayatınla ödedin.', false);
          return;
        }

        G.currentScene = {
          id: 'live_ai_' + Date.now(),
          title: parsed.title || 'Kimsizlerin Göğü',
          threat: parsed.threat || 'Orta',
          arcName: '✨ Canlı AI Roman Modu',
          arcStepLabel: `Bölüm ${G.turn}`,
          isLiveAi: true,
          aiDuel: (parsed.triggerDuel && parsed.triggerDuel.name && String(parsed.triggerDuel.name).trim()) ? { ...parsed.triggerDuel, resolved: false } : null,
          aiOpportunity: (parsed.opportunity && parsed.opportunity.title && String(parsed.opportunity.title).trim()) ? { ...parsed.opportunity, claimed: false } : null,
          qiText: parsed.qiText || `${loc.name} atmosferinde gerilim yükseliyor.`,
          body: Array.isArray(parsed.body) && parsed.body.length ? parsed.body : ['Karanlık diyarlarda yeni bir sayfa açıldı.'],
          choices: (Array.isArray(parsed.choices) && parsed.choices.length ? parsed.choices : [{ tag: 'İlerle', tone: 'teal', text: 'Temkinli biçimde ileri adım at.' }]).map(ch => ({
            tag: ch.tag || 'Karar',
            tone: ['teal', 'amber', 'rose', 'purple'].includes(ch.tone) ? ch.tone : 'teal',
            text: ch.text,
            isLiveAiChoice: true,
            run: () => {
              generateLiveAiScene(ch.text);
              return null;
            }
          }))
        };
        LIVE_AI_LOADING = false;
        SoundFX.enlighten();
        renderAll();
      } catch (err) {
        LIVE_AI_LOADING = false;
        const isNetBlock = /Failed to fetch|NetworkError|Load failed/i.test(String(err.message || ''));
        const humanMsg = isNetBlock
          ? 'Canvas önizleme penceresi dış API bağlantısını engelledi! Dosyayı indirip doğrudan Chrome/Safari tarayıcısında açarsan Canlı AI anahtarın sorunsuz çalışır.'
          : `Canlı AI hatası: ${err.message}`;
        const stEl = document.getElementById('ai-status-msg');
        if (stEl) {
          stEl.textContent = humanMsg;
          stEl.className = 'text-[11px] text-rose-300 bg-rose-950/50 border border-rose-700/50 rounded-lg p-2';
        }
        showToast(humanMsg, 'danger');
        LIVE_AI_ENABLED = false;
        updateAiHeaderBadge();
        G.currentScene = buildScene();
        renderAll();
      }
    }

    function renderChronicleTab() {
      const clues = G.clues || [];
      const cGrid = document.getElementById('clues-grid');
      const solveBtn = document.getElementById('btn-solve-clues');
      if (cGrid && solveBtn) {
        solveBtn.disabled = clues.length < 3 || G.secretSolved;
        solveBtn.textContent = G.secretSolved ? 'Sır Çözüldü ✓' : `Sırrı Birleştir (${Math.min(clues.length, 3)}/3)`;
        cGrid.innerHTML = clues.length
          ? clues.map(c => `<div class="p-2.5 rounded-xl bg-[#0c0e13] border border-amber-500/30 text-xs"><div class="font-bold text-amber-200">${c.title}</div><div class="text-[11px] text-slate-400 mt-0.5">${c.desc}</div></div>`).join('')
          : `<div class="col-span-full text-xs text-slate-500">Henüz gizli bir sır veya ipucu keşfedilmedi. Sahnelerde inceleme ve kritik kararlarla ipuçları toplayabilirsin.</div>`;
      }
      document.getElementById('chronicle-count').textContent = `${G.chronicle.length} Kayıt`;
      const list = document.getElementById('chronicle-list');
      if (G.chronicle.length === 0) {
        list.innerHTML = `<div class="text-xs text-slate-500">Henüz tamamlanmış bir sahne yok.</div>`;
        return;
      }
      list.innerHTML = G.chronicle.map(c => `
        <div class="p-3.5 rounded-xl bg-[#0c0e13] border border-slate-800/90 space-y-1.5">
          <div class="flex items-center justify-between text-[11px]">
            <strong class="text-amber-300">Sahne ${c.turn} — ${c.title}</strong>
            <span class="text-slate-500">${c.time}</span>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed">${c.text}</p>
          <div class="flex flex-wrap gap-1 pt-0.5">
            ${c.deltas.map(d => `<span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700/70 text-slate-300">${d}</span>`).join('')}
          </div>
        </div>
      `).join('');
    }

    function renderStatusPanel() {
      const r = getRealmObj();
      const loc = getLocationObj();
      const effectiveLifespan = Math.max(20, r.lifespanCap + ((G.ascensionTier || 0) * 10000) + Math.max(0, (getAttr('vitality') - 5) * 4) - G.burnedLifespan);
      const remainLife = Math.max(0, +(effectiveLifespan - G.age).toFixed(1));
      const lifePct = clamp((G.age / effectiveLifespan) * 100, 0, 100);
      const bottleneckTxt = G.qiProgress >= 100 ? (r.major ? 'Büyük Dar Boğaz (Hazır)' : 'Atılıma Hazır') : (r.bottleneck ? 'Yaklaşıyor' : 'Yok');

      const invSummary = Object.entries(G.inventory)
        .filter(([, q]) => q > 0)
        .map(([k, q]) => `${ITEMS[k].name} ×${q}`)
        .join(', ') || 'Özel eşya yok';
      ensureRichEconomyAndCosmetics();
      const rareMatTxt = `Canavar Çekirdeği: ${G.mats.beastCore} · Rün Taşı: ${G.mats.runeStone} · Kan Özü: ${G.mats.bloodEssence} · Yüksek Taş: ${G.mats.stonesHigh}`;

      document.getElementById('status-panel-content').innerHTML = `
        <!-- 1. Name, Portrait & Lifespan -->
        <div class="p-3 rounded-xl bg-[#0c0e13] border border-slate-800/90 space-y-2">
          <div class="flex items-center gap-2.5">
            <img src="${G.avatarImg || ART.charSword}" alt="${G.name}" class="w-11 h-11 rounded-xl object-cover border border-amber-500/50 shrink-0" />
            <div class="flex-1 min-w-0">
              <div class="flex justify-between items-center gap-1">
                <span class="text-slate-100 font-bold truncate">${G.name} <span class="text-[10px] font-normal text-purple-300">(${G.playerRace ? G.playerRace.name : 'İnsan'} · ${G.gender === 'female' ? '♀' : '♂'})</span></span>
                <span class="text-[11px] font-bold shrink-0 ${remainLife < 15 ? 'text-rose-400' : 'text-amber-300'}">${remainLife} yıl kaldı</span>
              </div>
              ${G.ascensionTier > 0 ? `<div class="text-[10px] font-bold text-amber-300 mt-0.5">✦ Üst Ölümsüz Diyar · Katman ${G.ascensionTier} (Güç x${Math.pow(2.5, G.ascensionTier).toFixed(1)})</div>` : ''}
              <div class="text-[11px] text-slate-400">Yaş: ${G.age} / Ömür: ${effectiveLifespan} yıl</div>
            </div>
          </div>
          <div class="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
            <div class="h-full ${lifePct > 75 ? 'bg-rose-500' : 'bg-amber-500'}" style="width:${lifePct}%"></div>
          </div>
        </div>

        <!-- 2. Spiritual Root, Physique & Innate Attributes -->
        <div class="p-3 rounded-xl bg-[#0c0e13] border border-slate-800/90 space-y-1.5">
          <div class="text-slate-400 font-medium">Ruh Kökü, Fizik &amp; Nitelikler</div>
          <div class="text-teal-300 font-semibold">${G.root.rootName} (${G.root.quality})</div>
          <div class="text-[11px] text-slate-400">Fizik: ${G.root.physique} ${(G.root.awakenLv || 0) > 0 ? `<span class="text-amber-300 font-bold">· Uyanış Sv.${G.root.awakenLv}/3</span>` : ''}</div>
          ${G.root.perkText ? `<div class="text-[10px] text-teal-300/95 bg-teal-950/35 border border-teal-700/40 rounded-lg px-2 py-1">✦ Kök Özelliği: ${G.root.perkText}</div>` : ''}
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-1 pt-1 text-[10px]">
            ${ATTRIBUTE_DEFS.map(a => {
              const v = getAttr(a.id);
              return `<div class="px-1.5 py-1 rounded ${v > 10 ? 'bg-purple-950/60 border-purple-500/60' : 'bg-slate-900 border-slate-800'} border flex justify-between"><span class="text-slate-400 truncate">${a.name.split(' ')[0]}</span><strong class="${v > 10 ? 'text-purple-200' : 'text-amber-300'}">${v > 10 ? '★ ' : ''}${v}/10</strong></div>`;
            }).join('')}
          </div>
        </div>

        <!-- 3. Cultivation Stage -->
        <div class="p-3 rounded-xl bg-[#0c0e13] border border-slate-800/90 space-y-1.5">
          <div class="flex justify-between items-center">
            <span class="text-slate-400 font-medium">Gelişim Aşaması</span>
            <span class="text-[11px] text-teal-300 font-bold">%${G.qiProgress}</span>
          </div>
          <div class="text-amber-200 font-semibold">${r.name} ${r.sub}</div>
          <div class="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
            <div class="h-full bg-gradient-to-r from-teal-500 to-amber-400" style="width:${Math.min(100, G.qiProgress)}%"></div>
          </div>
          <div class="flex justify-between text-[11px] text-slate-400">
            <span>Dar Boğaz: <strong class="${G.qiProgress >= 100 ? 'text-amber-300' : 'text-slate-300'}">${bottleneckTxt}</strong></span>
            <span>Savaş Gücü: <strong class="text-slate-200">${getCombatPower()}</strong></span>
          </div>
        </div>

        <!-- 4. Body, Soul & Heart Demons -->
        <div class="p-3 rounded-xl bg-[#0c0e13] border border-slate-800/90 space-y-1.5">
          <div class="text-slate-400 font-medium">Beden, Ruh &amp; İç İblis Durumu</div>
          <div class="grid grid-cols-3 gap-1.5 text-center text-[11px]">
            <div class="p-1.5 rounded-lg bg-slate-900 border border-slate-800">
              <div class="text-slate-400">Sağlık</div>
              <div class="font-bold ${G.health < 45 ? 'text-rose-400' : 'text-emerald-300'}">%${G.health}</div>
            </div>
            <div class="p-1.5 rounded-lg bg-slate-900 border border-slate-800">
              <div class="text-slate-400">Hap Zehri</div>
              <div class="font-bold ${G.pillPoison > 30 ? 'text-rose-400' : 'text-amber-300'}">%${G.pillPoison}</div>
            </div>
            <div class="p-1.5 rounded-lg bg-slate-900 border border-slate-800">
              <div class="text-slate-400">İç İblis</div>
              <div class="font-bold ${G.heartDemon > 45 ? 'text-purple-400' : 'text-slate-200'}">%${G.heartDemon}</div>
            </div>
          </div>
          <div class="text-[11px] text-slate-300">Meridyen: <strong>${G.meridianState}</strong>${G.foundationCrack ? ' · <span class="text-rose-400 font-bold">Temel Çatlağı!</span>' : ''}</div>
          ${G.wounds.length > 0 ? `<div class="text-[11px] text-rose-300">Aktif Yaralar: ${G.wounds.join(', ')}</div>` : `<div class="text-[11px] text-emerald-400/80">Aktif kalıcı yara yok.</div>`}
        </div>

        <!-- 5. Techniques & Comprehension -->
        <div class="p-3 rounded-xl bg-[#0c0e13] border border-slate-800/90 space-y-1">
          <div class="text-slate-400 font-medium">Teknikler &amp; Kavrayış</div>
          <ul class="space-y-1 text-[11px]">
            ${G.techniques.map(t => `<li class="flex justify-between gap-2"><span class="text-slate-200">${t.name}</span><span class="text-teal-300 font-medium">${MASTERY_LEVELS[t.mastery]}</span></li>`).join('')}
          </ul>
          <div class="text-[11px] text-amber-300/90 pt-1 border-t border-slate-800/70">Yan Meslek: ${G.profession.name} (Sv.${Math.floor(G.professionLevel)}) · Aydınlanma: ${G.enlightenmentCount}</div>
        </div>

        <!-- 6. Inventory & Wealth -->
        <div class="p-3 rounded-xl bg-[#0c0e13] border border-slate-800/90 space-y-1">
          <div class="text-slate-400 font-medium">Envanter &amp; Servet</div>
          <div class="text-amber-200 font-semibold">${G.stonesLow} Alt · ${G.stonesMid} Orta · ${G.stonesHigh} Üst Ruh Taşı</div>
          ${G.equipped && (G.equipped.weapon || G.equipped.armor || G.equipped.treasure)
            ? `<div class="text-[10px] text-teal-300 pt-0.5">Kuşanılan: ${[G.equipped.weapon, G.equipped.armor, G.equipped.treasure].filter(Boolean).map(e => `${e.name} (Sv.${e.level})`).join(' · ')}</div>`
            : ''}
          <div class="text-[11px] text-slate-400 leading-snug">${invSummary}</div><div class="text-[10px] text-amber-300/90 mt-1">✦ ${rareMatTxt}</div>
        </div>

        <!-- 7. Reputation, Karma, Titles, Dao Companions & Relationships -->
        <div class="p-3 rounded-xl bg-[#0c0e13] border border-slate-800/90 space-y-1.5">
          <div class="flex items-center justify-between gap-1">
            <span class="text-slate-400 font-medium">İtibar, Karma &amp; Bağlar</span>
            <span class="text-[10px] font-semibold ${(G.karma || 0) >= 0 ? 'text-teal-300' : 'text-rose-300'}">Karma: ${(G.karma || 0) >= 0 ? '+' : ''}${G.karma || 0}</span>
          </div>
          <div class="text-slate-200 font-medium">${G.reputation}</div>
          ${(G.titles && G.titles.length) ? `<div class="text-[10px] text-amber-300 truncate">Ünvanlar: ${G.titles.slice(0, 3).join(', ')}</div>` : ''}
          ${(G.daoCompanions && G.daoCompanions.length) ? `<div class="text-[10px] text-purple-300">Dao Yoldaşları (${G.daoCompanions.length} · Uyum %${G.haremHarmony || 85}): ${G.daoCompanions.join(', ')}</div>` : ''}
          <ul class="space-y-1 text-[11px] pt-1">
            ${G.npcs.slice(0, 5).map(n => {
              const aff = typeof n.affinity === 'number' ? n.affinity : statusToDefaultAffinity(n.status);
              const meta = n.dead ? { label: 'Öldü', cls: 'bg-slate-900 text-slate-500 border-slate-700' } : getRelationMeta(aff);
              return `
                <li class="flex items-center justify-between gap-2">
                  <span class="text-slate-300 truncate" title="${n.note}">${n.name}</span>
                  <span class="px-1.5 py-0.5 rounded text-[10px] border shrink-0 ${meta.cls}">${meta.label} (${aff >= 0 ? '+' : ''}${aff})</span>
                </li>
              `;
            }).join('')}
          </ul>
        </div>

        <!-- 8. Location & Time -->
        <div class="p-3 rounded-xl bg-[#0c0e13] border border-slate-800/90 space-y-0.5">
          <div class="text-slate-400 font-medium">Konum &amp; Zaman</div>
          <div class="text-slate-100 font-semibold">${loc.name}</div>
          <div class="text-[11px] text-slate-400">Yıl ${G.year}, ${SEASONS[G.seasonIdx]} · Ortam Qi: ${loc.qiDensity}</div>
        </div>
      `;
    }

    function copyStatusMarkdown() {
      if (!G) return;
      const r = getRealmObj();
      const loc = getLocationObj();
      const effectiveLifespan = Math.max(20, r.lifespanCap + ((G.ascensionTier || 0) * 10000) + Math.max(0, (getAttr('vitality') - 5) * 4) - G.burnedLifespan);
      const md = [
        '**[DURUM PANELİ]**',
        `* **İsim & Yaş / Kalan Ömür:** ${G.name} | Yaş: ${G.age} / Ömür: ${effectiveLifespan} yıl`,
        `* **Ruh Kökü & Fizik:** ${G.root.rootName} (${G.root.quality}) | ${G.root.physique}`,
        `* **Gelişim Aşaması:** ${r.name} ${r.sub} - %${G.qiProgress} İlerleme | Dar Boğaz: ${G.qiProgress >= 100 ? 'Atılıma Hazır' : 'Yok'}`,
        `* **Beden, Ruh & İç İblis Durumu:** Sağlık %${G.health}, Meridyen: ${G.meridianState}, Hap Zehri: %${G.pillPoison}, İç İblis: %${G.heartDemon}${G.wounds.length ? ', Yaralar: ' + G.wounds.join(', ') : ''}`,
        `* **Teknikler & Kavrayış:** ${G.techniques.map(t => `${t.name} (${MASTERY_LEVELS[t.mastery]})`).join(', ')} | Yan Meslek: ${G.profession.name} Sv.${Math.floor(G.professionLevel)}`,
        `* **Envanter & Servet:** ${G.stonesLow} Alt Ruh Taşı, ${Object.entries(G.inventory).map(([k, q]) => `${ITEMS[k].name} x${q}`).join(', ') || 'Yok'}`,
        `* **İtibar & İlişkiler:** ${G.reputation} | ${G.npcs.map(n => `${n.name} (${n.status})`).join(', ')}`,
        `* **Konum & Zaman:** ${loc.name}, Yıl ${G.year} ${SEASONS[G.seasonIdx]}, Ortam Qi: ${loc.qiDensity}`
      ].join('\n');

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(md).then(() => showToast('Durum Paneli panoya kopyalandı!', 'success')).catch(() => fallbackCopy(md));
      } else {
        fallbackCopy(md);
      }
    }

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast('Durum Paneli kopyalandı!', 'success'); } catch (e) {}
      ta.remove();
    }

