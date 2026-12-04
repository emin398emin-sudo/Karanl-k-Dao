/* =========================================================================
   KARANLIK DAO — MODÜL: 01-audio-data.js
   Ses Motoru, 24 Aşama, Başlangıç Seçenekleri, 17 Bölge ve Eşya/Tarif Verileri
   ========================================================================= */

/* =========================================================================
       KARANLIK DAO — XIANXIA CULTIVATION SIMULATION ENGINE
       ========================================================================= */

    // ---------- AUDIO ENGINE (Web Audio API, no external files) ----------
    const SoundFX = (() => {
      let ctx = null;
      let enabled = true;

      function init() {
        if (!ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) ctx = new AudioCtx();
        }
        if (ctx && ctx.state === 'suspended') ctx.resume();
      }

      function playTone(freq, duration, type = 'sine', vol = 0.06, slideTo = null) {
        if (!enabled) return;
        try {
          init();
          if (!ctx) return;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + duration);
          gain.gain.setValueAtTime(vol, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + duration);
        } catch (e) {}
      }

      let ambInterval = null;
      let ambOn = false;
      const pentatonic = [220, 261.63, 293.66, 329.63, 392.0, 440];

      return {
        toggleAmbient() {
          ambOn = !ambOn;
          if (ambInterval) { clearInterval(ambInterval); ambInterval = null; }
          if (ambOn) {
            const chime = () => {
              if (!ambOn) return;
              const f = pentatonic[Math.floor(Math.random() * pentatonic.length)];
              playTone(f, 2.2, 'sine', 0.025, f * 0.99);
            };
            chime();
            ambInterval = setInterval(chime, 3400);
          }
          return ambOn;
        },
        toggle() {
          enabled = !enabled;
          return enabled;
        },
        isEnabled() { return enabled; },
        click() { playTone(320, 0.09, 'triangle', 0.04, 240); },
        gong() {
          playTone(110, 1.8, 'sine', 0.11, 98);
          playTone(220, 1.4, 'triangle', 0.05, 214);
          playTone(330, 0.9, 'sine', 0.03);
        },
        danger() {
          playTone(145, 0.35, 'sawtooth', 0.06, 85);
          setTimeout(() => playTone(110, 0.45, 'sawtooth', 0.05, 65), 140);
        },
        enlighten() {
          playTone(440, 0.6, 'sine', 0.05);
          setTimeout(() => playTone(554.37, 0.7, 'sine', 0.05), 110);
          setTimeout(() => playTone(659.25, 1.0, 'sine', 0.06), 220);
        }
      };
    })();

    // ---------- REALMS & CULTIVATION LADDER ----------
    const REALMS = [
      { id: 0, name: 'Ölümlü', sub: 'Beden Terbiyesi', lifespanCap: 75, power: 10, bottleneck: false, qiReq: 100 },
      { id: 1, name: 'Qi Yoğunlaştırma', sub: '1. Katman', lifespanCap: 100, power: 22, bottleneck: false, qiReq: 100 },
      { id: 2, name: 'Qi Yoğunlaştırma', sub: '2. Katman', lifespanCap: 100, power: 34, bottleneck: false, qiReq: 100 },
      { id: 3, name: 'Qi Yoğunlaştırma', sub: '3. Katman', lifespanCap: 100, power: 48, bottleneck: true, qiReq: 100 },
      { id: 4, name: 'Qi Yoğunlaştırma', sub: '4. Katman', lifespanCap: 105, power: 64, bottleneck: false, qiReq: 100 },
      { id: 5, name: 'Qi Yoğunlaştırma', sub: '5. Katman', lifespanCap: 105, power: 82, bottleneck: false, qiReq: 100 },
      { id: 6, name: 'Qi Yoğunlaştırma', sub: '6. Katman', lifespanCap: 110, power: 105, bottleneck: true, qiReq: 100 },
      { id: 7, name: 'Qi Yoğunlaştırma', sub: '7. Katman', lifespanCap: 115, power: 132, bottleneck: false, qiReq: 100 },
      { id: 8, name: 'Qi Yoğunlaştırma', sub: '8. Katman', lifespanCap: 120, power: 165, bottleneck: false, qiReq: 100 },
      { id: 9, name: 'Qi Yoğunlaştırma', sub: '9. Katman (Zirve)', lifespanCap: 125, power: 205, bottleneck: true, major: true, qiReq: 100 },
      { id: 10, name: 'Temel İnşası', sub: 'Erken Aşama', lifespanCap: 200, power: 380, bottleneck: false, qiReq: 100 },
      { id: 11, name: 'Temel İnşası', sub: 'Orta Aşama', lifespanCap: 210, power: 490, bottleneck: false, qiReq: 100 },
      { id: 12, name: 'Temel İnşası', sub: 'Geç Aşama', lifespanCap: 220, power: 620, bottleneck: true, qiReq: 100 },
      { id: 13, name: 'Temel İnşası', sub: 'Zirve', lifespanCap: 230, power: 780, bottleneck: true, major: true, qiReq: 100 },
      { id: 14, name: 'Altın Çekirdek', sub: 'Erken Aşama', lifespanCap: 500, power: 1450, bottleneck: false, qiReq: 100 },
      { id: 15, name: 'Altın Çekirdek', sub: 'Orta Aşama', lifespanCap: 520, power: 1850, bottleneck: false, qiReq: 100 },
      { id: 16, name: 'Altın Çekirdek', sub: 'Geç Aşama', lifespanCap: 550, power: 2350, bottleneck: true, qiReq: 100 },
      { id: 17, name: 'Altın Çekirdek', sub: 'Zirve', lifespanCap: 580, power: 3000, bottleneck: true, major: true, qiReq: 100 },
      { id: 18, name: 'Ruh Bebek (Nascent Soul)', sub: 'Erken Aşama', lifespanCap: 1200, power: 5800, bottleneck: false, qiReq: 100 },
      { id: 19, name: 'Ruh Bebek (Nascent Soul)', sub: 'Zirve', lifespanCap: 1500, power: 8200, bottleneck: true, major: true, qiReq: 100 },
      { id: 20, name: 'Ruh Dönüşümü (Soul Transformation)', sub: 'Erken Aşama', lifespanCap: 2500, power: 14500, bottleneck: false, qiReq: 100 },
      { id: 21, name: 'Ruh Dönüşümü (Soul Transformation)', sub: 'Zirve', lifespanCap: 3200, power: 21000, bottleneck: true, major: true, qiReq: 100 },
      { id: 22, name: 'Boşluk Birleşimi (Void Integration)', sub: 'Gök Sınırı', lifespanCap: 5000, power: 36000, bottleneck: true, major: true, qiReq: 100 },
      { id: 23, name: 'Ölümsüzlük Yolu', sub: 'Ölümsüz Yükseliş', lifespanCap: 10000, power: 75000, bottleneck: false, qiReq: 100 }
    ];

    const MASTERY_LEVELS = ['Başlangıç', 'Küçük Başarı', 'Büyük Başarı', 'Zirve', 'Dao Niyeti'];
    const SEASONS = ['İlkbahar', 'Yaz', 'Sonbahar', 'Kış'];

    // ---------- SETUP OPTIONS ----------
    const ORIGINS = [
      {
        id: 'fallen_noble',
        name: 'Düşmüş Soylu Klan',
        desc: 'Klanın bir gecede ateşe verildi. Aile mührü, 38 Alt Ruh Taşı ve kılıç yadigarıyla intikam yoluna çıktın.',
        stonesLow: 38,
        rep: 'Klan Varisi (Sürgün)',
        startTech: { name: 'Kırık Yeşim Kılıç Sanatı', mastery: 1, type: 'Saldırı' },
        bonusItem: { id: 'detox_pill', qty: 1 },
        heartDemon: 10,
        npc: { name: 'Kıdemli Mo (Kan Klanı)', status: 'Kan Davalı', note: 'Klanının yıkımında parmağı var.' }
      },
      {
        id: 'poor_peasant',
        name: 'Fakir Dağ Köylüsü',
        desc: 'Açlık ve dağ ayazıyla yoğruldun. Kimsenin dikkatini çekmezsin; zihnin temiz, şifalı ot bilgin güçlü.',
        stonesLow: 12,
        rep: 'Dağ Gezgini',
        startTech: { name: 'Yaban Nefesi Toplama', mastery: 1, type: 'Gelişim' },
        bonusItem: { id: 'spirit_herb', qty: 3 },
        heartDemon: 2,
        npc: { name: 'İhtiyar Otçu Bai', status: 'Müttefik', note: 'Sana ilk şifalı otları ve hayatta kalmayı öğretti.' }
      },
      {
        id: 'sect_servant',
        name: 'Dış Tarikat Hizmetkarı',
        desc: 'Tarikatın en alt basamağında hor görülerek büyüdün. Gizlice nefes tekniklerini ezberledin ve fırsat kolluyorsun.',
        stonesLow: 20,
        rep: 'Dış Avlu Hizmetkarı',
        startTech: { name: 'Temel Qi Yönlendirme', mastery: 1, type: 'Gelişim' },
        bonusItem: { id: 'qi_pill', qty: 2 },
        heartDemon: 6,
        npc: { name: 'Kıdemli Çırak Zhao', status: 'Şüpheci', note: 'Hizmetkarlardan haraç kesen 4. Katman çırak.' }
      },
      {
        id: 'exiled_bloodline',
        name: 'Sürgün Kan Hattı',
        desc: 'Yasaklı bir kadim kan bağının son taşıyıcısısın. Hızlı ve tehlikelisin ama gölge avcıları peşinde.',
        stonesLow: 24,
        rep: 'Aranan Sürgün',
        startTech: { name: 'Gölge Adımı (Kaçış)', mastery: 1, type: 'Hareket' },
        bonusItem: { id: 'talisman_mist', qty: 2 },
        heartDemon: 12,
        npc: { name: 'Gölge Müfettişi Wei', status: 'Kan Davalı', note: 'Kan hattının izini süren gizemli gözcü.' }
      },
      {
        id: 'alchemy_orphan',
        name: 'Kayıp Simya Çırağı',
        desc: 'Ustan gizemli bir patlamada kayboldu. Yanında kalan son iksir şişeleri ve nadir ot koklama yeteneğiyle yola çıktın.',
        stonesLow: 26,
        rep: 'Gezgin Simyacı',
        startTech: { name: 'Alev Kontrol Nefesi', mastery: 1, type: 'Gelişim' },
        bonusItem: { id: 'blood_pill', qty: 2 },
        heartDemon: 5,
        npc: { name: 'Usta Gu', status: 'Saygılı / Borçlu', note: 'Eski ustanın simya notlarını merak ediyor.' }
      },
      {
        id: 'border_merc',
        name: 'Sınır Muhafızı Yetimi',
        desc: 'Canavar saldırılarının eksik olmadığı sınır garnizonunda büyüdün. Zehir, tuzak ve kılıç senin günlük hayatın.',
        stonesLow: 28,
        rep: 'Sınır Savaşçısı',
        startTech: { name: 'Sınır Kılıcı Duruşu', mastery: 1, type: 'Saldırı' },
        bonusItem: { id: 'poison_vial', qty: 2 },
        heartDemon: 7,
        npc: { name: 'Yüzbaşı Gao', status: 'Müttefik', note: 'Sınır kalesindeki eski silah arkadaşın.' }
      }
    ];

    const ROOT_DESTINIES = [
      {
        id: 'humble',
        name: 'Sıradan / Zorlu',
        quality: 'Düşük-Orta Kalite',
        desc: 'Mütevazı başlar ama pasif dirençler ve Kök Evrimi ile zirveye taşınabilir.',
        variants: [
          {
            id: 'five_mixed',
            rootName: 'Beş Element Karışık (Sahte Kök)',
            physique: 'Sıradan Ölümlü Bedeni',
            quality: 'Düşük Kalite',
            qiMult: 0.85, btBonus: -3, enlightenBonus: 4, combatBonus: 0.02,
            perkText: 'Tüm elementlere uyum: Kök Uyandırmada %30 daha ucuz ve tüm tekniklerle sinerji.',
            desc: 'Başlangıçta yavaş Qi emilimi ama gizli Beş Element dengesine evrilebilir.'
          },
          {
            id: 'fire_earth',
            rootName: 'Ateş-Toprak Çift Kökü',
            physique: 'Demir Deri Fiziği',
            quality: 'Orta-Düşük Kalite',
            qiMult: 0.94, btBonus: 2, enlightenBonus: 2, combatBonus: 0.1,
            perkText: 'Düelloda alınan hasarı kalıcı -%12 azaltır.',
            desc: 'Sağlam dayanıklılık ve toprak savunması; zorlu dövüşlerde kolay yıkılmaz.'
          },
          {
            id: 'water_wood',
            rootName: 'Su-Ahşap Çift Kökü',
            physique: 'Şifalı Damar Fiziği',
            quality: 'Orta-Düşük Kalite',
            qiMult: 0.96, btBonus: 4, enlightenBonus: 5, combatBonus: 0.04,
            perkText: 'Haplardan gelen Hap Zehrini -%35 azaltır ve her tur +%4 şifa verir.',
            desc: 'Simya, şifa ve hap zehrine karşı güçlü doğal direnç sağlar.'
          },
          {
            id: 'metal_fire',
            rootName: 'Metal-Ateş Çift Kökü',
            physique: 'Keskin Bilek Fiziği',
            quality: 'Orta Kalite',
            qiMult: 0.98, btBonus: 3, enlightenBonus: 4, combatBonus: 0.14,
            startLaw: { sword: 6 },
            perkText: 'Kılıç Yasası +%6 ile başlar; düello saldırılarına +%12 keskinlik ekler.',
            desc: 'Kılıç sanatları ve silah dövmede yüksek saldırı keskinliği.'
          }
        ]
      },
      {
        id: 'rare',
        name: 'Şanslı / Nadir',
        quality: 'Üstün / Nadir',
        desc: 'Hızlı Qi emilimi, element pasifleri ve yüksek savaş sinerjisi.',
        variants: [
          {
            id: 'heaven_fire',
            rootName: 'Tek Element Cennet Kökü (Saf Ateş)',
            physique: 'Gök Alevi Bedeni',
            quality: 'Cennet Kalitesi',
            qiMult: 1.48, btBonus: 14, enlightenBonus: 6, combatBonus: 0.16,
            startLaw: { fire: 10 },
            perkText: 'Ateş Yasası +%10 (0 Ay Alev Arındırması açık!) + düelloda yanık hasarı.',
            desc: 'Muazzam Qi emilimi, yakıcı saldırılar ve anlık hap zehri yakma.'
          },
          {
            id: 'heaven_sword',
            rootName: 'Tek Element Cennet Kökü (Saf Metal)',
            physique: 'Doğuştan Kılıç Kalbi',
            quality: 'Cennet Kalitesi',
            qiMult: 1.45, btBonus: 12, enlightenBonus: 10, combatBonus: 0.22,
            startLaw: { sword: 12 },
            perkText: 'Kılıç Yasası +%12 (Gök Kılıcı Niyeti açık!) + zırh delen kritik.',
            desc: 'Kılıç tekniklerinde rakipsiz keskinlik ve hızlı Aydınlanma.'
          },
          {
            id: 'mutated_lightning',
            rootName: 'Mutasyonlu Yıldırım Kökü',
            physique: 'Gök Gürültüsü Damarı',
            quality: 'Mutasyonlu Nadir',
            qiMult: 1.42, btBonus: 15, enlightenBonus: 8, combatBonus: 0.22,
            perkText: 'Düellolarda +%22 şimşek patlama hasarı ve Gök Felaketi direnci.',
            desc: 'Şimşek hızı, göksel felaketlere yüksek direnç ve patlayıcı güç.'
          },
          {
            id: 'mutated_ice',
            rootName: 'Mutasyonlu Buz Kökü',
            physique: 'Ebedi Ayaz Bedeni',
            quality: 'Mutasyonlu Nadir',
            qiMult: 1.4, btBonus: 12, enlightenBonus: 8, combatBonus: 0.14,
            hdResist: 0.25,
            perkText: 'İç İblis birikimi -%25; düelloda rakip saldırısını -%15 dondurur.',
            desc: 'Buz gibi berrak zihin; İç İblisleri bastırır ve rakipleri yavaşlatır.'
          },
          {
            id: 'mutated_wind',
            rootName: 'Mutasyonlu Rüzgar Kökü',
            physique: 'Bulut Adımı Fiziği',
            quality: 'Mutasyonlu Nadir',
            qiMult: 1.38, btBonus: 10, enlightenBonus: 10, combatBonus: 0.12,
            perkText: 'Dünya haritasında tüm yolculuk süreleri -1 Ay kısalır + %18 sıyrılma.',
            desc: 'Eşsiz seyahat hızı, gizlenme ve savaşta sıyrılma esnekliği.'
          },
          {
            id: 'poison_miasma',
            rootName: 'Bin Zehir Miasma Kökü',
            physique: 'Zehre Bağışık Beden',
            quality: 'Mutasyonlu Nadir',
            qiMult: 1.32, btBonus: 8, enlightenBonus: 8, combatBonus: 0.16,
            perkText: 'Hap Zehri -%50 azalır; düelloda her tur rakibe otomatik zehir vurur.',
            desc: 'Zehri ilaca çeviren korkulan kök; simya ve suikastta eşsizdir.'
          },
          {
            id: 'star_astral',
            rootName: 'Yıldız & Gök Nehri Kökü',
            physique: 'Yıldız Özü Bedeni',
            quality: 'Göksel Nadir',
            qiMult: 1.44, btBonus: 13, enlightenBonus: 14, combatBonus: 0.16,
            startLaw: { space: 6, time: 6 },
            perkText: 'Uzay +%6 ve Zaman +%6 Yasası ile başlar; yüksek Aydınlanma şansı.',
            desc: 'Yıldız ışığından doğrudan Qi çeker; göksel tekniklerde ustadır.'
          }
        ]
      },
      {
        id: 'flawed',
        name: 'Gizemli / Kusurlu',
        quality: 'Kusurlu / Gizemli',
        desc: 'Karanlık, yasaklı veya çatlak ama eşsiz özel mekanikler açan kökler.',
        variants: [
          {
            id: 'void_cracked',
            rootName: 'Çatlak Boşluk Kökü (Kusurlu)',
            physique: 'Kara Ayna Ruhu',
            quality: 'Gizemli / Kusurlu',
            qiMult: 1.05, btBonus: 0, enlightenBonus: 22, combatBonus: 0.1,
            startLaw: { space: 10 },
            perkText: 'Uzay Yasası +%10 (Boşluk Işınlanması baştan açık!) + %22 Aydınlanma.',
            desc: 'Meridyenleri hassas olsa da boşluğu yırtma ve Dao kavrayışında eşsizdir.'
          },
          {
            id: 'dark_yin',
            rootName: 'Karanlık Yin / Gölge Kökü',
            physique: 'Hayalet Meridyen Bedeni',
            quality: 'Gizemli',
            qiMult: 1.2, btBonus: 5, enlightenBonus: 10, combatBonus: 0.16,
            startLaw: { lifeDeath: 8 },
            perkText: 'Kemik Vadisi/Yin bölgelerinde +%20 Qi + düelloda gölge kritik.',
            desc: 'Kirli Yin bölgelerinde ekstra güç ve karanlık sanat avantajı.'
          },
          {
            id: 'blood_cursed',
            rootName: 'Kan Yiyen Lanetli Kök',
            physique: 'Kadim Kan Hattı',
            quality: 'Yasaklı / Gizemli',
            qiMult: 1.3, btBonus: 6, enlightenBonus: 6, combatBonus: 0.24,
            perkText: 'Düelloda her saldırıda +%8 Can Çalma (Lifesteal) + yüksek güç.',
            desc: 'Savaşlarda rakibin kanıyla iyileşen yırtıcı, yasaklı bir kök.'
          },
          {
            id: 'broken_chaos',
            rootName: 'Uyanmamış Kaos Kökü (Kırık)',
            physique: 'Eski Kaos Kalıntısı',
            quality: 'Kusurlu / Efsanevi',
            qiMult: 1.0, btBonus: 5, enlightenBonus: 18, combatBonus: 0.18,
            perkText: 'Kök Uyandırma ile her kademede x2 güçlenir; tüm yasalara uyum sağlar.',
            desc: 'Başlangıçta uykudadır; uyandırıldığında tüm elementlerin üstüne çıkar.'
          },
          {
            id: 'soul_devour_root',
            rootName: 'Ruh Yutan Karanlık Kök',
            physique: 'Ölümsüz Ruh Denizi',
            quality: 'Yasaklı / Gizemli',
            qiMult: 1.25, btBonus: 6, enlightenBonus: 12, combatBonus: 0.18,
            startSoul: 2,
            startLaw: { lifeDeath: 10 },
            perkText: '+2 Ruh Gelişimi & Yaşam-Ölüm +%10 ile başlar; her düello zaferinde +1 ekstra Ruh Özü.',
            desc: 'Ruh saldırılarında yıkıcıdır ve yenilen düşmanların ruh özünü emer.'
          }
        ]
      },
      {
        id: 'mythic',
        name: 'Kadim / Efsanevi',
        quality: 'Efsanevi / Göksel',
        desc: 'On bin yılda bir doğan, doğrudan Doğa Yasası veya Kadim Irk bağıyla gelen zirve kökler.',
        variants: [
          {
            id: 'spatial_void',
            rootName: 'Uzay-Boşluk Mutasyon Kökü',
            physique: 'Boşluk Yürüyen Bedeni',
            quality: 'Efsanevi Uzay',
            qiMult: 1.52, btBonus: 14, enlightenBonus: 14, combatBonus: 0.18,
            startLaw: { space: 14 },
            perkText: 'Uzay Yasası +%14 (0 Ay Işınlanma açık!) + düelloda %20 boşluk sıyrılması.',
            desc: 'Mesafeleri hiçe sayar; ilk günden diyarlar arası boşluk yırtığı açabilir.'
          },
          {
            id: 'time_sand',
            rootName: 'Kadim Zaman Kumu Kökü',
            physique: 'Ebedi Kum Saati Fiziği',
            quality: 'Efsanevi Zaman',
            qiMult: 1.5, btBonus: 14, enlightenBonus: 16, combatBonus: 0.14,
            startLaw: { time: 14 },
            perkText: 'Zaman Yasası +%14 (İnzivada 2x Zaman Hızlandırma baştan açık!).',
            desc: 'Zamanı bükerek ömrünün yarısını harcamadan hızla aşama atlar.'
          },
          {
            id: 'dragon_blood_root',
            rootName: 'Kadim Ejderha Kanı Kökü',
            physique: 'Ejderha Pulu Bedeni',
            quality: 'Efsanevi Soy',
            qiMult: 1.48, btBonus: 15, enlightenBonus: 10, combatBonus: 0.28,
            startBody: 2,
            startLaw: { sword: 10 },
            perkText: '+2 Beden, -%18 alınan hasar ve Kadim Ejderha Soyuyla +25 başlangıç ilişkisi.',
            desc: 'Gerçek Ejderha kanı taşır; bedeni silah gibi serttir.'
          },
          {
            id: 'phoenix_nirvana_root',
            rootName: 'Anka Nirvana Alevi Kökü',
            physique: 'Yeniden Doğuş Bedeni',
            quality: 'Efsanevi Soy',
            qiMult: 1.54, btBonus: 16, enlightenBonus: 12, combatBonus: 0.2,
            startLaw: { fire: 14 },
            perkText: 'Ateş Yasası +%14, düelloda her tur +%6 yenilenme ve Anka Klanıyla +25 ilişki.',
            desc: 'Küllerinden doğan Anka alevi; yaraları hızla sarar ve zehri yakar.'
          }
        ]
      }
    ];

    const ATTRIBUTE_DEFS = [
      { id: 'comprehension', name: 'Kavrayış', desc: 'Aydınlanma, teknik ustalığı ve Dao sezgisini artırır.' },
      { id: 'luck', name: 'Şans / Kader', desc: 'Ganimet, nadir ot/hap bulma ve şanslı kurtuluş oranını artırır.' },
      { id: 'willpower', name: 'Zihin Direnci', desc: 'İç İblis birikimini azaltır ve felaketlere direnci artırır.' },
      { id: 'vitality', name: 'Beden Dayanıklılığı', desc: 'Alınan savaş hasarını ve Hap Zehri etkisini azaltır.' },
      { id: 'qiAffinity', name: 'Qi Uyumu', desc: 'İnzivada Qi emilim hızını ve atılım şansını yükseltir.' },
      { id: 'cunning', name: 'Kurnazlık & Sezgi', desc: 'Tuzak, kaçış, serbest eylem ve yan meslek başarısını artırır.' },
      { id: 'charisma', name: 'Karizma & Çekicilik', desc: 'NPC yakınlığı, romantizm/harem uyumu, ırk diplomasisi ve ticaret gelirini artırır.' }
    ];

    const PHILOSOPHIES = [
      {
        id: 'righteous',
        name: 'Doğru Yol (Zhengdao)',
        desc: 'Dengeli gelişim, düşük İç İblis riski ve tarikat nezdinde güven. Ancak acımasız dünyada fırsatları kaçırabilirsin.',
        hdMod: 0.75,
        repBonus: 'Saygın',
        color: 'teal'
      },
      {
        id: 'demonic',
        name: 'Şeytani / Çıkarcı Yol (Modao)',
        desc: 'Yağma, yasaklı haplar ve acımasız hız. Güç hızla gelir ama İç İblisler ve kan davaları peşini bırakmaz.',
        hdMod: 1.35,
        repBonus: 'Korkulan',
        color: 'rose'
      },
      {
        id: 'loner',
        name: 'Yalnız Gezgin (Sanxiu)',
        desc: 'Kimseden medet ummayan kurnazlık. Tuzak, kaçış ve yan mesleklerde verimli; ancak arkanda klan koruması yok.',
        hdMod: 1.0,
        repBonus: 'Bağımsız',
        color: 'amber'
      }
    ];

    const LOCATIONS = [
      // 1. GÜNEYBATI ÖLÜMLÜ SINIRI (BAŞLANGIÇ BÖLGELERİ)
      {
        id: 'jade_lotus_valley',
        name: 'Yeşim Nilüfer Vadisi — Kadın Tarikatı Etekleri',
        domain: 'Güneybatı Ölümlü Sınırı',
        storyPhase: 'Bölüm I · Başlangıç (Yeşim Ay Etekleri)',
        faction: 'Yeşim Ay Sarayı Komşuluğu (Sınır Köyü)',
        landmarks: 'Yeşim Köprüsü, Tarikat İksir Pazar Yeri, Yasak Vadi Sınırı, Sınır Köyü',
        keyNpcs: 'Kıdemli Abla Su Ling, Azize Yue Qing, Yeşim Ay Devriyeleri',
        qiDensity: 'Orta-Yüksek (Ay Sisi)',
        qiMult: 1.22,
        danger: 'Düşük-Orta',
        dangerVal: 2,
        travelMonths: 2,
        minRealmIdx: 0,
        starter: true,
        desc: 'Yalnızca kadın gelişimcileri kabul eden köklü Yeşim Ay Sarayının hemen eteklerindeki sınır vadisi. Erkekler içeri alınmaz ama vadi pazarında ve sınır devriyelerinde tarikatın kadın müritleri, Kıdemli Abla Su Ling ve Azize Yue Qing ile derin hikâye etkileşimleri kurabilirsin.'
      },
      {
        id: 'jade_moon_palace',
        name: 'Yeşim Ay Sarayı — Yalnızca Kadın Tarikatı',
        domain: 'Güneybatı Ölümlü Sınırı',
        storyPhase: 'Bölüm II · Yasak Tarikat Entrikaları',
        faction: 'Yeşim Ay Sarayı (Sadece Kadınlar)',
        landmarks: 'Ay Işığı Terası, Buz Nilüfer Havuzu, Büyük Rahibe Divanı, Yasak Kütüphane',
        keyNpcs: 'Azize Yue Qing, Kıdemli Abla Su Ling, Saray Büyükleri',
        qiDensity: 'Yüksek (Saf Ay/Buz)',
        qiMult: 1.52,
        danger: 'Orta-Yüksek',
        dangerVal: 3,
        travelMonths: 2,
        minRealmIdx: 2,
        starter: false,
        desc: 'Sadece kadınlardan oluşan seçkin buz ve ay tarikatı. Yabancı erkeklere normalde kapalıdır; ancak Yeşim Nilüfer Vadisinde itibar kazanıp özel davet, gizli görev veya kurtarma hikâyesiyle saray entrikalarına dahil olabilirsin.'
      },
      {
        id: 'broken_sword_town',
        name: 'Kırık Kılıç Sınır Kasabası',
        domain: 'Güneybatı Ölümlü Sınırı',
        storyPhase: 'Bölüm I · Başlangıç (Öksüz & Sınır)',
        faction: 'Kanunsuz Sınır Loncası',
        landmarks: 'Kara Pazar Hanı, Eski Dilenci Sokağı, Kırık Kılıç Meydanı',
        keyNpcs: 'Sınır Tüccarları, Gece Kaçakçıları',
        qiDensity: 'Düşük-Orta',
        qiMult: 0.98,
        danger: 'Orta',
        dangerVal: 2,
        travelMonths: 2,
        minRealmIdx: 0,
        starter: true,
        desc: 'Kimsiz öksüzlerin ve sürgünlerin sığındığı sınır kasabası. Kara pazar entrikaları, lonca kontratları ve Kara Kılıç baskını burada başlar.'
      },
      {
        id: 'crimson_sect',
        name: 'Kızıl Sis Tarikatı — Dış Avlu',
        domain: 'Güneybatı Ölümlü Sınırı',
        storyPhase: 'Bölüm I · Başlangıç (Tarikat Sınavı)',
        faction: 'Kızıl Sis Tarikatı',
        landmarks: 'Dış Avlu Taş Meydanı, Yasaklı Kütüphane, Kıdemli Zhao Köşkü',
        keyNpcs: 'Kıdemli Çırak Zhao, Usta Gu (Simya Ocağı)',
        qiDensity: 'Orta',
        qiMult: 1.15,
        danger: 'Düşük-Orta',
        dangerVal: 2,
        travelMonths: 2,
        minRealmIdx: 0,
        starter: true,
        desc: 'Sınırın en köklü alt tarikatı. Dış Avlu sınavları, hizmetkar haracı ve Yasaklı Kütüphane mührünün sırrı bu dağ eteklerindedir.'
      },
      {
        id: 'jade_cave',
        name: 'Yeşim Bulut Sıradağları — Issız Mağara',
        domain: 'Güneybatı Ölümlü Sınırı',
        storyPhase: 'Bölüm I · Başlangıç (Dağ İnzivası)',
        faction: 'Bağımsız Dağ Keşişleri',
        landmarks: 'Yeşim Şelalesi, Kadim İskelet Mağarası, Şifalı Ot Yaylası',
        keyNpcs: 'İhtiyar Otçu Bai, Gezgin Keşişler',
        qiDensity: 'Orta-Yüksek',
        qiMult: 1.25,
        danger: 'Orta',
        dangerVal: 2,
        travelMonths: 2,
        minRealmIdx: 0,
        starter: true,
        desc: 'Sisli zirveler arasında saklı kadim keşiş mağaraları. Kimsiz bir yolcunun ilk temiz Qi damarını ve unutulmuş miras parşömenini bulacağı yer.'
      },
      {
        id: 'bone_valley',
        name: 'Kemik Vadisi — Kadim Savaş Madeni',
        domain: 'Güneybatı Ölümlü Sınırı',
        storyPhase: 'Bölüm I · Başlangıç (Yin & Gölge)',
        faction: 'Gölge Maden Yağmacıları',
        landmarks: 'Terk Edilmiş Ruh Madeni, Bin Kemik Çukuru, Yin Sis Sunakları',
        keyNpcs: 'Gölge Avcıları, Ye Qing (Gece İzi)',
        qiDensity: 'Yüksek (Kirli Yin)',
        qiMult: 1.4,
        danger: 'Orta-Yüksek',
        dangerVal: 3,
        travelMonths: 3,
        minRealmIdx: 0,
        starter: true,
        desc: 'Yüzyıllar önceki bir tarikat savaşının mezarı. Kirli Yin Qi\'si tehlikelidir ama cesur gelişimciler için nadir ruh taşları ve ölü ustaların kalıntıları barındırır.'
      },

      // 2. GÜNEY ALEV VE RUH DİYARI
      {
        id: 'flame_alchemy_ruin',
        name: 'Alevli Vadi — Anka Simya Harabesi',
        domain: 'Güney Alev ve Ruh Diyarı',
        storyPhase: 'Bölüm II · Alev & Simya',
        faction: 'Anka Kuşu Klanı',
        landmarks: 'Sönmeyen Köz Ocağı, Anka Yuvası Kapısı, Kızıl Lotus Krateri',
        keyNpcs: 'Su Yan, Anka Prensesi Feng Ling, Hanımefendi Su Wan',
        qiDensity: 'Yüksek (Saf Ateş)',
        qiMult: 1.55,
        danger: 'Yüksek',
        dangerVal: 4,
        travelMonths: 3,
        minRealmIdx: 4,
        starter: false,
        desc: 'Eski simya tarikatının lavlar altındaki harabeleri ve Anka Kuşu Klanının güneydeki kalesi. Nadir ateş otları ve simya kazanları buradadır.'
      },
      {
        id: 'silver_lotus_marsh',
        name: 'Gümüş Nilüfer Bataklığı — Zehirli Vadi',
        domain: 'Güney Alev ve Ruh Diyarı',
        storyPhase: 'Bölüm II · Zehir & Şifa',
        faction: 'Zehirli Nilüfer Mezhebi',
        landmarks: 'Mor Nilüfer Gölü, Zehirli Buhar Köprüsü, Bai Mei\'nin Bahçesi',
        keyNpcs: 'Bai Mei, Zehir Ustaları',
        qiDensity: 'Yüksek (Zehir/Ahşap)',
        qiMult: 1.65,
        danger: 'Yüksek',
        dangerVal: 4,
        travelMonths: 3,
        minRealmIdx: 6,
        starter: false,
        desc: 'Zehirli sislerle kaplı kadim bataklık. Bir damlası öldüren zehirlerle ölümden döndüren iksir otları yan yana yetişir.'
      },
      {
        id: 'thousand_year_forest',
        name: 'Bin Yıllık Ruh Ormanı — Ay Köşkü',
        domain: 'Güney Alev ve Ruh Diyarı',
        storyPhase: 'Bölüm IV · Kadim Irklar',
        faction: 'Dokuz Kuyruklu Tilki Klanı',
        landmarks: 'Ay Köşkü Sarayı, İllüzyon Çemberi, Canavar Kralları Ağacı',
        keyNpcs: 'Tilki Kraliçesi Hu Yao, Canavar Kralları',
        qiDensity: 'Çok Yüksek (Kadim)',
        qiMult: 2.3,
        danger: 'Çok Yüksek',
        dangerVal: 6,
        travelMonths: 5,
        minRealmIdx: 14,
        starter: false,
        desc: 'Kıtanın güneydoğusunu kaplayan kadim ruh ormanı. Dokuz Kuyruklu Tilki Klanının illüzyon diyarı ve bin yıllık ruhani canavarların yuvası.'
      },

      // 3. ORTA GÖK VE KILIÇ EYALETİ (KITA MERKEZİ)
      {
        id: 'iron_hammer_citadel',
        name: 'Demir Çekiç Kalesi — Silah Dövme Şehri',
        domain: 'Orta Gök ve Kılıç Eyaleti',
        storyPhase: 'Bölüm III · Dövme & Ticaret',
        faction: 'Büyük Demirci Loncası',
        landmarks: 'Yıldırım Örs Meydanı, Yeraltı Lav Fırınları, Zırh Pazarı',
        keyNpcs: 'Büyük Demirci Ustaları, Silah Tüccarları',
        qiDensity: 'Yüksek (Metal/Ateş)',
        qiMult: 1.75,
        danger: 'Orta-Yüksek',
        dangerVal: 4,
        travelMonths: 4,
        minRealmIdx: 8,
        starter: false,
        desc: 'Kıtanın en güçlü ruhani silah ve hazinelerinin dövüldüğü devasa kale şehir. Büyük klanlar ordularını burada kuşandırır.'
      },
      {
        id: 'sky_sword_peak',
        name: 'Gök Kılıcı Zirvesi — Bulut Tarikatı',
        domain: 'Orta Gök ve Kılıç Eyaleti',
        storyPhase: 'Bölüm III · Büyük Tarikatlar',
        faction: 'Gök Kılıcı Tarikatı',
        landmarks: 'Kırık Kılıç Anıtı, Bulutlar Üstü Arena, Kılıç Mezarlığı',
        keyNpcs: 'Shen Yan, Kılıç Kıdemlileri',
        qiDensity: 'Çok Yüksek (Kılıç)',
        qiMult: 1.95,
        danger: 'Yüksek',
        dangerVal: 5,
        travelMonths: 4,
        minRealmIdx: 10,
        starter: false,
        desc: 'Bulutları yaran devasa kılıç biçimli dağ zirvesi. Büyük Kılıç Tarikatının merkezi ve Kılıç Yasası aydınlanmasının kutsal mekanı.'
      },
      {
        id: 'central_immortal_city',
        name: 'Xuanhuang İmparatorluk Şehri — Merkez',
        domain: 'Orta Gök ve Kılıç Eyaleti',
        storyPhase: 'Bölüm III · Tarikat Kurma & Gök Listesi',
        faction: 'On Büyük Tarikat Konseyi',
        landmarks: 'Gök Listesi Dikilitaşı, Büyük İmparatorluk Müzayedesi, Tarikat Kuruluş Divanı',
        keyNpcs: 'Gök Listesi Rakipleri, Büyük Müzayede Ustaları',
        qiDensity: 'Çok Yüksek (Saf Merkez)',
        qiMult: 2.05,
        danger: 'Yüksek',
        dangerVal: 5,
        travelMonths: 4,
        minRealmIdx: 10,
        starter: false,
        desc: 'Xuanhuang Kıtasının kalbi! Tüm tarikatların, tüccarların ve Gök Listesi dahilerinin toplandığı, kendi tarikatının adını kıtaya duyuracağın başkent.'
      },

      // 4. KUZEY BUZ VE EJDERHA EYALETİ
      {
        id: 'northern_ice_ruin',
        name: 'Kuzey Buz Klanı Harabesi — Donmuş Vadi',
        domain: 'Kuzey Buz ve Ejderha Eyaleti',
        storyPhase: 'Bölüm II · Kuzey İntikamı',
        faction: 'Kuzey Buz Klanı Kalıntısı',
        landmarks: 'Donmuş Mühür Tapınağı, Buz Kılıcı Geçidi, Yıkık Klan Salonu',
        keyNpcs: 'Prenses Lin Xue, Lin Shuang, Kan Klanı Takipçileri',
        qiDensity: 'Yüksek (Saf Buz)',
        qiMult: 1.6,
        danger: 'Yüksek',
        dangerVal: 4,
        travelMonths: 3,
        minRealmIdx: 5,
        starter: false,
        desc: 'Kan Klanı tarafından yakılıp donmuş sessizliğe gömülen Kuzey Buz Klanının eski yurdu. Lin Xue ve ablası Lin Shuang\'ın intikam hikâyesi burada düğümlenir.'
      },
      {
        id: 'crimson_dragon_abyss',
        name: 'Kızıl Ejderha Uçurumu — Yasak Bölge',
        domain: 'Kuzey Buz ve Ejderha Eyaleti',
        storyPhase: 'Bölüm IV · Kadim Ejderha Soyu',
        faction: 'Kadim Ejderha Soyu',
        landmarks: 'Ejderha İncisi Meclisi, Gök Pulu Uçurumu, Kadim Kan Havuzu',
        keyNpcs: 'Ejderha Leydisi Long Yan, Kadim Ejderha Muhafızları',
        qiDensity: 'Olağanüstü (Ejderha)',
        qiMult: 2.35,
        danger: 'Ölümcül',
        dangerVal: 6,
        travelMonths: 5,
        minRealmIdx: 14,
        starter: false,
        desc: 'Kuzeydoğu uçurumlarında kadim ejderha kanı damarlarının aktığı yasak bölge. Yalnızca Altın Çekirdek ve üstü ustalar buranın baskısına dayanabilir.'
      },

      // 5. DOĞU KARANLIK AY EYALETİ
      {
        id: 'dark_moon_capital',
        name: 'Karanlık Ay Başkenti — Gölge Tahtı',
        domain: 'Doğu Karanlık Ay Eyaleti',
        storyPhase: 'Bölüm IV · İblis Entrikası',
        faction: 'Karanlık İblis Irkı',
        landmarks: 'Kanlı Ay Sarayı, Gölge Suikast Loncası, Ruh Özü Kara Pazarı',
        keyNpcs: 'İblis Kraliçesi Mo Li, Mo Sha',
        qiDensity: 'Çok Yüksek (Karanlık)',
        qiMult: 2.25,
        danger: 'Ölümcül',
        dangerVal: 6,
        travelMonths: 5,
        minRealmIdx: 14,
        starter: false,
        desc: 'Kan Sisi Boğazının doğusunda yükselen karanlık imparatorluk. İblis düklerinin entrikaları, suikast kontratları ve yasaklı ruh tekniklerinin merkezi.'
      },

      // 6. ÜST GÖKLER VE ÖLÜMSÜZLÜK SINIRI (YÜZEN ADALAR)
      {
        id: 'immortal_mist_isle',
        name: 'Ölümsüz Sis Adası — Gümüş Ağaç Tapınağı',
        domain: 'Üst Gökler ve Ölümsüzlük Sınırı',
        storyPhase: 'Bölüm V · Gök Kapısı',
        faction: 'Ay Işığı Elf Soyu',
        landmarks: 'Gümüş Ağaç Tapınağı, Zaman Pınarı, Gök Geçidi Köprüsü',
        keyNpcs: 'Ay Rahibesi Yue Xin, Ölümsüz Gözcüler',
        qiDensity: 'Göksel',
        qiMult: 2.75,
        danger: 'Ölümcül',
        dangerVal: 7,
        travelMonths: 6,
        minRealmIdx: 18,
        starter: false,
        desc: 'Yıldız Denizi üzerinde süzülen efsanevi ada. Ay Işığı Elf Soyunun tapınağı ve Üst Gökler\'e açılan kadim Gök Kapısı buradadır.'
      },
      {
        id: 'star_palace_heaven',
        name: 'Yıldız Yolu Gök Sarayı — Ebedi Zirve',
        domain: 'Üst Gökler ve Ölümsüzlük Sınırı',
        storyPhase: 'Final · Ölümsüzlük Yükselişi',
        faction: 'Yıldız Sarayı Yüce Konseyi',
        landmarks: 'Yıldız Yolu Merdiveni, Gök Felaketi Sunağı, Ölümsüzlük Kapısı',
        keyNpcs: 'Yüce Konsey Patrikleri',
        qiDensity: 'Ebedi Göksel',
        qiMult: 3.3,
        danger: 'Kıyamet',
        dangerVal: 8,
        travelMonths: 8,
        minRealmIdx: 20,
        starter: false,
        desc: 'Xuanhuang Kıtasının bulutlar üstündeki en yüce noktası. Ölümsüzlük Yolu\'na yükselmek ve göklerin yasasını yeniden yazmak isteyenlerin son durağı.'
      }
    ];

    const DOMAIN_ORDER = [
      'Güneybatı Ölümlü Sınırı',
      'Güney Alev ve Ruh Diyarı',
      'Orta Gök ve Kılıç Eyaleti',
      'Kuzey Buz ve Ejderha Eyaleti',
      'Doğu Karanlık Ay Eyaleti',
      'Üst Gökler ve Ölümsüzlük Sınırı'
    ];

    function getLocationDomain(l) {
      if (l && l.domain) return l.domain;
      return 'Güneybatı Ölümlü Sınırı';
    }

    const TECHNIQUE_CATALOG = [
      { id: 'tech_iron_body', name: 'Demir Kemik Beden Sanatı', tier: 'Ruh Seviyesi', type: 'Savunma', costLow: 45, minRealm: 1, powerBonus: 0.12, desc: 'Beden direncini güçlendirir ve savaşlarda alınan hasarı azaltır.' },
      { id: 'tech_crimson_sword', name: 'Kızıl Sis Dokuz Kılıcı', tier: 'Ruh Seviyesi', type: 'Saldırı', costLow: 65, minRealm: 2, powerBonus: 0.18, desc: 'Ardışık dokuz keskin Qi dalgası savuran ölümcül kılıç tekniği.' },
      { id: 'tech_ghost_step', name: 'Hayalet Gölge Adımı', tier: 'Ruh Seviyesi', type: 'Hareket', costLow: 55, minRealm: 2, powerBonus: 0.1, desc: 'Kaçış, pusu ve üst aşama rakiplerden sıyrılmada büyük hız verir.' },
      { id: 'tech_jade_breath', name: 'Yeşim Lotus Nefes Meditasyonu', tier: 'Yer Seviyesi', type: 'Gelişim', costLow: 120, minRealm: 4, qiBonus: 0.16, desc: 'İnzivada Qi emilimini belirgin biçimde hızlandırır ve hap zehrini yumuşatır.' },
      { id: 'tech_thunder_palm', name: 'Gök Gürültüsü Yırtıcı Avuç', tier: 'Yer Seviyesi', type: 'Saldırı', costLow: 155, minRealm: 6, powerBonus: 0.25, desc: 'Yıldırım Qi\'siyle rakibin savunma formasyonunu parçalayan saldırı sanatı.' },
      { id: 'tech_void_mirror', name: 'Kara Ayna Zihin Kalkanı', tier: 'Yer Seviyesi', type: 'Zihin', costLow: 140, minRealm: 6, hdBonus: 0.2, desc: 'İç İblis fısıltılarına ve ruhsal saldırılara karşı zihni korur.' },
      { id: 'tech_blood_siphon', name: 'Yasaklı Kan Emici Mührü', tier: 'Yasaklı Sanat', type: 'Yasaklı', costLow: 195, minRealm: 8, powerBonus: 0.32, desc: 'Çok yüksek saldırı gücü verir ancak her çalışmada İç İblis biriktirir.' },
      { id: 'tech_heaven_sword', name: 'Gök Yaran Ölümsüz Kılıç Niyeti', tier: 'Gök Seviyesi', type: 'Saldırı', costLow: 360, minRealm: 10, powerBonus: 0.4, desc: 'Temel İnşası ve üstü ustaların rakiplerini aşama farkına rağmen devirmesini sağlayan kadim sanat.' }
    ];

    const PROF_RANKS = ['Çırak', 'Kalfa', 'Usta', 'Büyük Usta', 'Dao Zanaatkarı'];

    function getRelationMeta(affinity) {
      const a = clamp(Math.round(affinity), -100, 100);
      if (a <= -60) return { label: 'Kan Davalı', cls: 'bg-rose-950 text-rose-300 border-rose-700/70' };
      if (a <= -25) return { label: 'Düşman', cls: 'bg-red-950/80 text-red-300 border-red-800/60' };
      if (a <= -5) return { label: 'Şüpheci / Mesafeli', cls: 'bg-orange-950/70 text-orange-300 border-orange-800/60' };
      if (a <= 14) return { label: 'Nötr / Tanıdık', cls: 'bg-slate-800 text-slate-300 border-slate-700' };
      if (a <= 34) return { label: 'Saygılı / Borçlu', cls: 'bg-sky-950/70 text-sky-300 border-sky-700/60' };
      if (a <= 59) return { label: 'Güvenilir Müttefik', cls: 'bg-teal-950/80 text-teal-300 border-teal-700/60' };
      if (a <= 84) return { label: 'Kan Kardeşi / Sırdaş', cls: 'bg-amber-950/80 text-amber-200 border-amber-600/60' };
      return { label: 'Dao Yoldaşı', cls: 'bg-purple-950/80 text-purple-200 border-purple-500/70' };
    }

    const PROFESSIONS = [
      { id: 'alchemy', name: 'Simya', icon: 'flask-conical', desc: 'Hap üretimi (Hap Zehri yönetimi)' },
      { id: 'formation', name: 'Tılsım & Formasyon', icon: 'shield', desc: 'Tuzak, gizlenme ve savunma' },
      { id: 'forging', name: 'Silah Dövme', icon: 'hammer', desc: 'Ruhani silah ve zırh işleme' },
      { id: 'taming', name: 'Canavar Terbiyesi', icon: 'paw-print', desc: 'Ruhani canavar bağı ve keşif' }
    ];

    // ---------- ITEMS & RECIPES ----------
    const ITEMS = {
      qi_pill: {
        name: 'Qi Toplama Hapı',
        type: 'Hap',
        desc: '+%24 Qi ilerlemesi verir. Dikkat: +%9 Hap Zehri biriktirir.',
        usable: true
      },
      blood_pill: {
        name: 'Kan Yenileme Hapı',
        type: 'Hap',
        desc: '+%32 Sağlık iyileştirir ve hafif yaraları kapatır. +%7 Hap Zehri.',
        usable: true
      },
      detox_pill: {
        name: 'Arındırıcı Yeşim Hapı',
        type: 'Hap',
        desc: 'Meridyenlerdeki Hap Zehrini -%22 temizler.',
        usable: true
      },
      bt_pill: {
        name: 'Atılım / Temel Hapı',
        type: 'Hap',
        desc: 'Aşama atlama sırasında kullanılır (+%22 Atılım Şansı).',
        usable: false
      },
      forbidden_pill: {
        name: 'Kan Yakıcı Yasaklı Hap',
        type: 'Yasaklı Hap',
        desc: '-5 Yıl Ömür yakar; +%48 Qi ilerlemesi ve +%14 İç İblis verir.',
        usable: true
      },
      talisman_mist: {
        name: 'Karanlık Sis Tılsımı',
        type: 'Tılsım',
        desc: 'Üst aşama tehditlerden kaçışta veya pusularda hayat kurtarır.',
        usable: false
      },
      formation_disk: {
        name: 'Sekiz Trigram Tuzak Diski',
        type: 'Formasyon',
        desc: 'Savaşta veya inzivada üst aşama düşmanları yavaşlatır/zayıflatır.',
        usable: false
      },
      poison_vial: {
        name: 'Kara Akrep Zehri',
        type: 'Zehir',
        desc: 'Kurnaz çatışmalarda rakibin gücünü kırar.',
        usable: false
      },
      spirit_herb: {
        name: 'Ruhani Kan Otu',
        type: 'Malzeme',
        desc: 'Simya ve zehir üretiminde kullanılan nadir bitki.',
        usable: false
      },
      beast_core: {
        name: 'Canavar Çekirdeği (Alt)',
        type: 'Malzeme',
        desc: 'Tılsım, dövme veya yüksek değerli takas malzemesi.',
        usable: false
      },
      spirit_blade: {
        name: 'Sertleştirilmiş Ruh Kılıcı',
        type: 'Silah',
        desc: 'Çatışmalarda saldırı gücünü artırır (+%18).',
        usable: false
      },
      elixir_comprehension: {
        name: '★ Aydınlanma Lotus Çiçeği',
        type: 'Nadir Hazine (Hap)',
        desc: 'Çok nadir doğa mucizesi! Kalıcı olarak +1 Kavrayış kazandırır.',
        usable: true,
        attrKey: 'comprehension'
      },
      elixir_luck: {
        name: '★ Gök Kaderi Yeşim Tüyü',
        type: 'Nadir Hazine (Hap)',
        desc: 'Efsanevi şans hazinesi! Kalıcı olarak +1 Şans / Kader kazandırır.',
        usable: true,
        attrKey: 'luck'
      },
      elixir_willpower: {
        name: '★ Berrak Ayna Ruh İncisi',
        type: 'Nadir Hazine (Hap)',
        desc: 'Ruhu çelikleştirir! Kalıcı olarak +1 Zihin Direnci kazandırır.',
        usable: true,
        attrKey: 'willpower'
      },
      elixir_vitality: {
        name: '★ Kadim Ejderha İliği Damlası',
        type: 'Nadir Hazine (Hap)',
        desc: 'Kemikleri yeniden döver! Kalıcı olarak +1 Beden Dayanıklılığı kazandırır.',
        usable: true,
        attrKey: 'vitality'
      },
      elixir_qi: {
        name: '★ Saf Gök Damarı Kristali',
        type: 'Nadir Hazine (Hap)',
        desc: 'Ruh kökünü besler! Kalıcı olarak +1 Qi Uyumu kazandırır.',
        usable: true,
        attrKey: 'qiAffinity'
      },
      elixir_cunning: {
        name: '★ Dokuz Kuyruklu Sezgi Taşı',
        type: 'Nadir Hazine (Hap)',
        desc: 'Sezgileri keskinleştirir! Kalıcı olarak +1 Kurnazlık & Sezgi kazandırır (10 sınırını aşabilir).',
        usable: true,
        attrKey: 'cunning'
      },
      elixir_charisma: {
        name: '★ Ölümsüz Lotus Çekicilik İksiri',
        type: 'Nadir Hazine (Hap)',
        desc: 'İlahi bir aura yayar! Kalıcı olarak +1 Karizma & Çekicilik kazandırır (10 sınırını aşabilir).',
        usable: true,
        attrKey: 'charisma'
      }
    };

    const RARE_ATTR_ITEMS = ['elixir_comprehension', 'elixir_luck', 'elixir_willpower', 'elixir_vitality', 'elixir_qi', 'elixir_cunning', 'elixir_charisma'];

    function tryRareAttributeDrop(baseChance = 10) {
      if (!G || G.gameOver) return null;
      const luckBonus = Math.round((getAttr('luck') - 5) * 2);
      const chance = clamp(baseChance + luckBonus, 4, 28);
      if (rand(1, 100) <= chance) {
        const dropId = pick(RARE_ATTR_ITEMS);
        addInventory(dropId, 1);
        SoundFX.enlighten();
        triggerFx('gold');
        showToast(`NADİR ŞANS HAZİNESİ BULUNDU: ${ITEMS[dropId].name}!`, 'warn');
        return ITEMS[dropId].name;
      }
      return null;
    }

    const RECIPES = [
      {
        id: 'craft_qi_pill',
        prof: 'alchemy',
        name: 'Qi Toplama Hapı Üret',
        cost: { stonesLow: 8, spirit_herb: 1 },
        output: { qi_pill: 1 },
        months: 1,
        desc: '1 Ruhani Kan Otu + 8 Alt Ruh Taşı → 1 Qi Toplama Hapı'
      },
      {
        id: 'craft_detox_pill',
        prof: 'alchemy',
        name: 'Arındırıcı Yeşim Hapı Üret',
        cost: { stonesLow: 12, spirit_herb: 1 },
        output: { detox_pill: 1 },
        months: 2,
        desc: '1 Ruhani Kan Otu + 12 Alt Ruh Taşı → 1 Arındırıcı Hap'
      },
      {
        id: 'craft_talisman',
        prof: 'formation',
        name: 'Karanlık Sis Tılsımı Çiz',
        cost: { stonesLow: 10 },
        output: { talisman_mist: 1 },
        months: 1,
        desc: '10 Alt Ruh Taşı → 1 Karanlık Sis Tılsımı'
      },
      {
        id: 'craft_formation',
        prof: 'formation',
        name: 'Tuzak Formasyon Diski Hazırla',
        cost: { stonesLow: 18, beast_core: 1 },
        output: { formation_disk: 1 },
        months: 2,
        desc: '1 Canavar Çekirdeği + 18 Alt Ruh Taşı → 1 Formasyon Diski'
      },
      {
        id: 'craft_blade',
        prof: 'forging',
        name: 'Ruh Kılıcı Döv',
        cost: { stonesLow: 25, beast_core: 1 },
        output: { spirit_blade: 1 },
        months: 3,
        desc: '1 Canavar Çekirdeği + 25 Alt Ruh Taşı → 1 Ruh Kılıcı'
      },
      {
        id: 'craft_poison',
        prof: 'taming',
        name: 'Kara Akrep Zehri Damıt',
        cost: { stonesLow: 9, spirit_herb: 1 },
        output: { poison_vial: 1 },
        months: 1,
        minLevel: 1,
        desc: '1 Ruhani Kan Otu + 9 Alt Ruh Taşı → 1 Kara Akrep Zehri'
      },
      {
        id: 'craft_bt_pill',
        prof: 'alchemy',
        name: 'Atılım / Temel Hapı Üret',
        cost: { stonesLow: 22, spirit_herb: 2, beast_core: 1 },
        output: { bt_pill: 1 },
        months: 3,
        minLevel: 2,
        desc: '[Simya Sv.2] 2 Ruhani Kan Otu + 1 Canavar Çekirdeği + 22 Taş → 1 Atılım Hapı'
      },
      {
        id: 'craft_blood_pill',
        prof: 'alchemy',
        name: 'Kan Yenileme Hapı Üret',
        cost: { stonesLow: 14, spirit_herb: 1 },
        output: { blood_pill: 1 },
        months: 1,
        minLevel: 2,
        desc: '[Simya Sv.2] 1 Ruhani Kan Otu + 14 Alt Ruh Taşı → 1 Kan Yenileme Hapı'
      },
      {
        id: 'craft_immortal_rejuv',
        prof: 'alchemy',
        name: 'Ölümsüz Yenilenme İksiri',
        cost: { stonesLow: 45, spirit_herb: 2, beast_core: 1 },
        output: { bt_pill: 1, detox_pill: 1 },
        months: 3,
        minLevel: 4,
        desc: '[Simya Sv.4] 2 Kan Otu + 1 Çekirdek + 45 Taş → 1 Atılım + 1 Arındırıcı Hap'
      },
      {
        id: 'craft_attr_elixir',
        prof: 'alchemy',
        name: '★ Sınır Aşan Kadim Nitelik İksiri',
        cost: { stonesLow: 95, spirit_herb: 3, beast_core: 2 },
        output: {},
        special: 'rare_attr_elixir',
        months: 4,
        minLevel: 5,
        desc: '[Simya Sv.5] 3 Kan Otu + 2 Çekirdek + 95 Taş → 10 Sınırını Aşan Rastgele Nitelik İksiri!'
      },
      {
        id: 'craft_sky_shield_form',
        prof: 'formation',
        name: 'Gök Kalkanı Büyük Formasyonu',
        cost: { stonesLow: 42, beast_core: 1 },
        output: { formation_disk: 2, talisman_mist: 2 },
        months: 3,
        minLevel: 4,
        desc: '[Formasyon Sv.4] 1 Çekirdek + 42 Taş → 2 Formasyon Diski + 2 Sis Tılsımı'
      },
      {
        id: 'craft_space_rift_talisman',
        prof: 'formation',
        name: '★ Uzay Yırtığı Kadim Tılsımı',
        cost: { stonesLow: 80, beast_core: 2 },
        output: { talisman_mist: 2 },
        special: 'space_law_boost',
        months: 3,
        minLevel: 5,
        desc: '[Formasyon Sv.5] 2 Çekirdek + 80 Taş → Uzay Yasası +%12 + 2 Sis Tılsımı!'
      },
      {
        id: 'craft_spirit_armor_plate',
        prof: 'forging',
        name: 'Ruhani Savunma Zırhı Döv',
        cost: { stonesLow: 36, beast_core: 1 },
        output: {},
        special: 'forge_armor_t2',
        months: 2,
        minLevel: 2,
        desc: '[Dövme Sv.2] 1 Çekirdek + 36 Taş → Seviyeli Ruhani Zırh (Ekipman Sandığına)'
      },
      {
        id: 'craft_ancient_warblade',
        prof: 'forging',
        name: 'Kadim Savaş Kılıcı Döv',
        cost: { stonesLow: 65, beast_core: 2 },
        output: {},
        special: 'forge_weapon_t3',
        months: 3,
        minLevel: 3,
        desc: '[Dövme Sv.3] 2 Çekirdek + 65 Taş → Yer/Gök Seviyesi Savaş Silahı'
      },
      {
        id: 'craft_immortal_treasure_forge',
        prof: 'forging',
        name: '★ Ölümsüz Hazine Dövümü',
        cost: { stonesLow: 120, beast_core: 3 },
        output: {},
        special: 'forge_immortal_t5',
        months: 4,
        minLevel: 5,
        desc: '[Dövme Sv.5] 3 Çekirdek + 120 Taş → Tier 5 Ölümsüz Hazine!'
      },
      {
        id: 'craft_beast_feed',
        prof: 'taming',
        name: 'Ruh Bağı Canavar Yemi Hazırla',
        cost: { stonesLow: 24, spirit_herb: 1 },
        output: {},
        special: 'beast_power_up',
        months: 2,
        minLevel: 2,
        desc: '[Terbiye Sv.2] 1 Kan Otu + 24 Taş → Ruhani Canavar Gücü +24 (veya +1 Çekirdek)'
      },
      {
        id: 'craft_beast_blood_brew',
        prof: 'taming',
        name: 'Canavar Kanı Beden İksiri',
        cost: { stonesLow: 42, beast_core: 1, spirit_herb: 1 },
        output: {},
        special: 'beast_body_up',
        months: 2,
        minLevel: 3,
        desc: '[Terbiye Sv.3] 1 Çekirdek + 1 Kan Otu + 42 Taş → +1 Beden Gelişimi + Kan Hattı +%8'
      },
      {
        id: 'craft_beast_evolution',
        prof: 'taming',
        name: '★ Kadim Canavar Evrim İksiri',
        cost: { stonesLow: 95, beast_core: 2, spirit_herb: 2 },
        output: {},
        special: 'beast_evolve',
        months: 4,
        minLevel: 5,
        desc: '[Terbiye Sv.5] 2 Çekirdek + 2 Kan Otu + 95 Taş → Canavar Evrimi (+65 Güç, Kan Hattı +%12)!'
      }
    ];

