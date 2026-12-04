/* =========================================================================
   KARANLIK DAO — MODÜL: 02-state-helpers.js
   Kurulum Durumu, Ana Oyun Durumu (G) ve Yardımcı Fonksiyonlar
   ========================================================================= */

    // ---------- SETUP STATE ----------
    const ART = {
      bgMountain: "assets/images/art_18.jpg",
      bgMarket: "assets/images/art_03.jpg",
      bgSkyPeak: "assets/images/art_04.jpg",
      bgCaveInterior: "assets/images/art_16.jpg",
      bgPocketWorld: "assets/images/art_10.jpg",
      bgJadeMoon: "assets/images/art_06.jpg",
      charSword: "assets/images/art_07.jpg",
      charShadow: "assets/images/art_17.jpg",
      charIce: "assets/images/art_09.jpg",
      charAlchemist: "assets/images/art_01.jpg",
      charFlameLady: "assets/images/art_14.jpg",
      charLotusLady: "assets/images/art_11.jpg",
      charNightLady: "assets/images/art_15.jpg",
      charBeastHuman: "assets/images/art_05.jpg",
      charSuWan: "assets/images/art_08.jpg",
      charLinShuang: "assets/images/art_02.jpg",
      charDragonMale: "assets/images/art_12.jpg",
      charElfFoxMale: "assets/images/art_13.jpg"
    };

    const PLAYER_GENDERS = [
      { id: 'male', name: 'Erkek' },
      { id: 'female', name: 'Kadın' }
    ];

    const PLAYER_RACES = [
      { id: 'human', name: 'İnsan Irkı', bonus: '+1 Kavrayış, Dengeli Gelişim', raceKey: null },
      { id: 'dragon', name: 'Kadim Ejderha', bonus: '+1 Beden, +1 Canlılık, Ejderha +25', raceKey: 'dragon_clan' },
      { id: 'phoenix', name: 'Anka Kuşu', bonus: 'Ateş Yasası +%8, +1 Qi Uyumu, Anka +25', raceKey: 'phoenix_clan' },
      { id: 'demon', name: 'Karanlık İblis', bonus: '+1 Kurnazlık, +1 Ruh Özü, İblis +25', raceKey: 'demon_race' },
      { id: 'fox', name: 'Tilki Klanı', bonus: '+1 Karizma, +1 Şans, Tilki +25', raceKey: 'fox_clan' },
      { id: 'moon_elf', name: 'Ay Işığı Elf', bonus: 'Zaman Yasası +%8, +1 Kavrayış, Elf +25', raceKey: 'moon_elf_clan' }
    ];

    const PLAYER_AVATARS = [
      // Male Portraits
      { id: 'sword', name: 'Yeşim Kılıç Ustası', gender: 'male', races: ['human', 'moon_elf', 'phoenix'], img: ART.charSword },
      { id: 'dragon_male', name: 'Kadim Ejderha Lordu', gender: 'male', races: ['dragon', 'phoenix', 'demon'], img: ART.charDragonMale },
      { id: 'elf_fox_male', name: 'Gümüş Ay & Tilki Ölümsüzü', gender: 'male', races: ['fox', 'moon_elf', 'human'], img: ART.charElfFoxMale },
      { id: 'shadow', name: 'Gölge İblis Yolcusu', gender: 'male', races: ['demon', 'human', 'dragon'], img: ART.charShadow },
      { id: 'alchemist', name: 'Maskeli Simyacı', gender: 'male', races: ['human', 'fox', 'demon'], img: ART.charAlchemist },
      // Female Portraits
      { id: 'ice', name: 'Buz Kılıçlı Soylu', gender: 'female', races: ['human', 'moon_elf', 'dragon'], img: ART.charIce },
      { id: 'flame_lady', name: 'Kızıl Anka Azizesi', gender: 'female', races: ['phoenix', 'dragon', 'human'], img: ART.charFlameLady },
      { id: 'lotus_lady', name: 'Karanlık İblis Hanımı', gender: 'female', races: ['demon', 'human', 'fox'], img: ART.charLotusLady },
      { id: 'fox_lady', name: 'Dokuz Kuyruklu Tilki', gender: 'female', races: ['fox', 'moon_elf', 'phoenix'], img: ART.charBeastHuman },
      { id: 'night_lady', name: 'Ay Işığı Kılıççısı', gender: 'female', races: ['moon_elf', 'human', 'demon'], img: ART.charNightLady },
      { id: 'dragon_lady', name: 'Ejderha Pullu Savaşçı', gender: 'female', races: ['dragon', 'human', 'phoenix'], img: ART.charLinShuang },
      { id: 'matriarch_lady', name: 'Klan Hanımefendisi', gender: 'female', races: ['phoenix', 'human', 'dragon'], img: ART.charSuWan }
    ];

    const MAIN_CHARACTERS = [
      {
        id: 'lin_xue',
        name: 'Prenses Lin Xue',
        gender: 'female',
        realmIdx: 5,
        title: 'Buz Kılıçlı Varis',
        img: ART.charIce,
        bio: 'Yıkılan Kuzey Buz Klanının son varisi. Soğuk bakışlarının ardında klanını yok edenlerden intikam alma yemini saklı.',
        quests: [
          { title: '1. Donmuş Mührün İzi', desc: 'Kuzey klanının kayıp buz mührünü araştırmasına yardım et (+22 İlişki, +18 Qi).', reward: () => { addQiProgress(18); G.stonesLow += 20; } },
          { title: '2. Buz Kılıcı Uyanışı', desc: 'Soğuk vadi fırtınasında kılıcını uyandırırken onu koru (+22 İlişki, Aydınlanma!).', reward: () => { triggerEnlightenment('Lin Xue\'nin buz kılıcı aurası zihnini keskinleştirdi!'); } },
          { title: '3. İntikam Yemini', desc: 'Klanının katilini birlikte alt et (+22 İlişki, +1 Orta Taş, +1 Atılım Hapı).', reward: () => { G.stonesMid += 1; addInventory('bt_pill', 1); } }
        ]
      },
      {
        id: 'master_gu',
        name: 'Usta Gu',
        gender: 'male',
        realmIdx: 14,
        title: 'Maskeli Simyacı',
        img: ART.charAlchemist,
        bio: 'Çatlak porselen maskesinin ardında yüz yıllık bir simya dehası gizli. Sadece nadir alevler ve yasaklı iksirlerle ilgilenir.',
        quests: [
          { title: '1. Yeşim Alevi Örneği', desc: 'Ocağı için nadir ruhani ot getir (+22 İlişki, +1 Qi Hapı, +1 Arındırıcı).', reward: () => { addInventory('qi_pill', 1); addInventory('detox_pill', 1); } },
          { title: '2. Zehirli Kazan Deneyi', desc: 'Dengesiz iksir kazanını Qi\'nle dengele (+22 İlişki, Simya +50 XP).', reward: () => { gainProfessionXp('alchemy', 50); G.stonesLow += 25; } },
          { title: '3. Ölümsüz İksir Sırrı', desc: 'Usta Gu sana özel 2 Atılım Hapı verir (+22 İlişki).', reward: () => { addInventory('bt_pill', 2); } }
        ]
      },
      {
        id: 'shen_yan',
        name: 'Shen Yan',
        gender: 'male',
        realmIdx: 6,
        title: 'Gök Kılıcı Dahisi',
        img: ART.charSword,
        bio: 'Gök Kılıcı Zirvesinin gururlu genç ustası. Güçlü rakiplere derin saygı duyar; kılıç yolunda dengi bir dost arar.',
        quests: [
          { title: '1. Üç Hamlelik Sınav', desc: 'Dostane bir kılıç talimine çık (+22 İlişki, +22 Qi).', reward: () => { addQiProgress(22); } },
          { title: '2. Kırık Kılıç Anıtı', desc: 'Kadim kılıç yazıtını birlikte çöz (+22 İlişki, Kılıç Yasası +%15).', reward: () => { G.laws.sword = Math.min(100, (G.laws.sword || 0) + 15); } },
          { title: '3. Kılıç Kalbi İttifakı', desc: 'Kan kardeşi yemini et (+22 İlişki, +1 Orta Taş).', reward: () => { G.stonesMid += 1; G.stonesLow += 30; } }
        ]
      },
      {
        id: 'mo_sha',
        name: 'Mo Sha',
        gender: 'male',
        realmIdx: 10,
        title: 'Karanlık Ay Suikastçısı',
        img: ART.charShadow,
        bio: 'Gölgelerin içinden çıkan acımasız bir kontratçı. Ahlak kurallarını umursamaz; yalnızca güç ve çıkar tanır.',
        quests: [
          { title: '1. Karanlık Gözcü', desc: 'Karanlık Ay\'ın bir rakibini gözetle (+22 İlişki, +30 Taş).', reward: () => { G.stonesLow += 30; } },
          { title: '2. Gölge Kontratı', desc: 'Birlikte bir yağmacı liderini indir (+22 İlişki, +1 Ruh Özü, +1 Zehir).', reward: () => { G.soulEssence += 1; addInventory('poison_vial', 1); } },
          { title: '3. Karanlık Konsey', desc: 'Mo Sha sana gölge ağının kapılarını açar (+22 İlişki, +1 Orta Taş).', reward: () => { G.stonesMid += 1; addInventory('talisman_mist', 2); } }
        ]
      },
      {
        id: 'su_yan',
        name: 'Su Yan',
        gender: 'female',
        realmIdx: 10,
        title: 'Kızıl Alev Azizesi',
        img: ART.charFlameLady,
        bio: 'Alevli Vadi\'nin gururlu Anka varisi. Yakıcı Ateş Qi\'si ve sarsılmaz iradesiyle yalnızca kendi dengini yanında kabul eder.',
        quests: [
          { title: '1. Anka Közünün İzinde', desc: 'Alevli Vadi harabesinde sönmeyen közü bulmasına yardım et (+22 İlişki, Ateş Yasası +%10).', reward: () => { G.laws.fire = Math.min(100, (G.laws.fire || 0) + 10); G.stonesLow += 24; } },
          { title: '2. Kızıl Lotus Sınavı', desc: 'Alev fırtınasında birlikte dayanıklılık sınavına gir (+22 İlişki, +%24 Qi).', reward: () => { addQiProgress(24); G.bodyLevel += 1; } },
          { title: '3. Anka Kanı Yemini', desc: 'Su Yan seninle kadim alev sırrını paylaşır (+22 İlişki, +1 Orta Taş, Kan Hattı +%10).', reward: () => { G.stonesMid += 1; G.bloodline.purity = Math.min(100, (G.bloodline.purity || 10) + 10); } }
        ]
      },
      {
        id: 'bai_mei',
        name: 'Bai Mei',
        gender: 'female',
        realmIdx: 14,
        title: 'Zehirli Nilüfer Hanımı',
        img: ART.charLotusLady,
        bio: 'Gümüş Nilüfer Bataklığının gizemli şifacı ve zehir ustası. Bir elinde ölümden döndüren iksir, diğer elinde tek damlada öldüren zehir taşır.',
        quests: [
          { title: '1. Mor Nilüfer Hasadı', desc: 'Bataklıktaki zehirli buharın içinden nadir otları topla (+22 İlişki, +2 Ruhani Kan Otu).', reward: () => { addInventory('spirit_herb', 2); addInventory('detox_pill', 1); } },
          { title: '2. Zehir ve Panzehir Dengesi', desc: 'Bai Mei\'nin yeni panzehirini dene (+22 İlişki, Hap Zehri %0, Simya +50 XP).', reward: () => { G.pillPoison = 0; gainProfessionXp('alchemy', 50); } },
          { title: '3. Nilüfer Bahçesi Mirası', desc: 'Bai Mei sana gizli bahçesinin anahtarını verir (+22 İlişki, +2 Atılım Hapı).', reward: () => { addInventory('bt_pill', 2); } }
        ]
      },
      {
        id: 'ye_qing',
        name: 'Ye Qing',
        gender: 'female',
        realmIdx: 8,
        title: 'Gece Yıldızı Suikastçısı',
        img: ART.charNightLady,
        bio: 'Ay ışığı altında tek bir iz bırakmadan hareket eden yalnız bir kılıç ustası. İhanetleri asla affetmez ama güvendiği kişiyi canı pahasına korur.',
        quests: [
          { title: '1. Ay Işığı Takibi', desc: 'Gece yarısı bir tarikat casusunun izini birlikte sür (+22 İlişki, +1 Sis Tılsımı, +20 Taş).', reward: () => { addInventory('talisman_mist', 1); G.stonesLow += 20; } },
          { title: '2. Hilal Bıçağı Talimi', desc: 'Ye Qing ile hız ve gizlenme talimi yap (+22 İlişki, Aydınlanma!).', reward: () => { triggerEnlightenment('Ye Qing\'in ay ışığı hızındaki bıçak tekniği sezgilerini açtı!'); } },
          { title: '3. Yıldız Yemini', desc: 'Gece Yıldızı sığınağının hazinesini paylaş (+22 İlişki, +1 Orta Taş, Uzay Yasası +%12).', reward: () => { G.stonesMid += 1; G.laws.space = Math.min(100, (G.laws.space || 0) + 12); } }
        ]
      },
      {
        id: 'su_wan',
        name: 'Hanımefendi Su Wan',
        gender: 'female',
        realmIdx: 15,
        title: 'Anka Klanı Hanımı (Su Yan\'ın Annesi)',
        img: ART.charSuWan,
        relativeOf: 'Su Yan',
        element: 'fire',
        bio: 'Alevli Vadi Anka Klanının bilge ve otoriter hanımefendisi, Su Yan\'ın annesi. Klanın siyasi dengelerini tek başına ayakta tutar; yalnızca gerçek güç ve saygı gösterenleri ciddiye alır.',
        quests: [
          { title: '1. Anka Divanı Diplomasisi', desc: 'Anka Klanının rakip tarikatla yaptığı zorlu pazarlıkta ona destek ol (+22 İlişki, +30 Taş).', reward: () => { G.stonesLow += 30; G.karma += 8; } },
          { title: '2. Altın Alev Mühürlemesi', desc: 'Klan hazinesindeki dengesiz alev mührünü birlikte yatıştır (+22 İlişki, Ateş Yasası +%12).', reward: () => { G.laws.fire = Math.min(100, (G.laws.fire || 0) + 12); } },
          { title: '3. Klan Hanımının Güven Mührü', desc: 'Su Wan sana Anka Klanının yüksek otorite nişanını sunar (+22 İlişki, +1 Orta Taş, +1 Atılım Hapı).', reward: () => { G.stonesMid += 1; addInventory('bt_pill', 1); } }
        ]
      },
      {
        id: 'lin_shuang',
        name: 'Lin Shuang',
        gender: 'female',
        realmIdx: 11,
        title: 'Kuzey Buz Kılıççısı (Lin Xue\'nin Ablası)',
        img: ART.charLinShuang,
        relativeOf: 'Prenses Lin Xue',
        element: 'sword',
        bio: 'Prenses Lin Xue\'nin soğukkanlı ve koruyucu ablası. Klanın yıkımından sonra kız kardeşini korumak için gölgelerde savaşmış sert bir kılıç ustasıdır.',
        quests: [
          { title: '1. Donmuş Geçit Devriyesi', desc: 'Kuzey sınırındaki takipçileri birlikte temizle (+22 İlişki, +25 Taş).', reward: () => { G.stonesLow += 25; } },
          { title: '2. Çifte Buz Kılıcı Talimi', desc: 'Lin Shuang ile soğuk Qi uyumu çalış (+22 İlişki, Kılıç Yasası +%12).', reward: () => { G.laws.sword = Math.min(100, (G.laws.sword || 0) + 12); } },
          { title: '3. Buz Kardeşliği Yemini', desc: 'Lin Shuang senin klan koruyucusu olduğuna ikna olur (+22 İlişki, +1 Orta Taş).', reward: () => { G.stonesMid += 1; addInventory('detox_pill', 1); } }
        ]
      },
      {
        id: 'su_ling',
        name: 'Kıdemli Abla Su Ling',
        gender: 'female',
        realmIdx: 7,
        title: 'Yeşim Ay Sarayı Dış Devriye Sorumlusu',
        img: ART.charIceSister,
        bio: 'Yalnızca kadınlardan oluşan Yeşim Ay Sarayının dış sınırlarını koruyan keskin gözlü kıdemli abla. Erkek gelişimcilere karşı mesafelidir ama sözünü tutan cesur birine zamanla gizli kapıları aralar.',
        quests: [
          { title: '1. Sınır İhlali Devriyesi', desc: 'Yeşim Nilüfer Vadisine sızan yağmacıları Su Ling ile püskürt (+22 İlişki, +30 Taş).', reward: () => { G.stonesLow += 30; addQiProgress(16); } },
          { title: '2. Ay Sisi İksir Sevkiyatı', desc: 'Sarayın nadir şifalı otlarını güvenle teslim et (+22 İlişki, +2 Kan Otu, +1 Arındırıcı).', reward: () => { addInventory('spirit_herb', 2); addInventory('detox_pill', 1); } },
          { title: '3. Saray Misafir Mührü', desc: 'Su Ling sana Yeşim Ay Sarayına özel geçiş nişanı verir (+22 İlişki, +1 Orta Taş).', reward: () => { G.stonesMid += 1; } }
        ]
      },
      {
        id: 'yue_qing',
        name: 'Azize Yue Qing',
        gender: 'female',
        realmIdx: 11,
        title: 'Yeşim Ay Sarayı Çekirdek Azizesi',
        img: ART.charNightLady,
        bio: 'Yeşim Ay Sarayının en parlak genç dahisi ve geleceğin tarikat lideri adayı. Saray içi hizip savaşları arasında yalnızca gerçek güce ve saf iradeye sahip bir müttefike güvenir.',
        quests: [
          { title: '1. Buz Nilüferinin Sırrı', desc: 'Yue Qing\'in ay ışığı ritüelinde dış müdahaleyi engelle (+22 İlişki, +%25 Qi).', reward: () => { addQiProgress(25); } },
          { title: '2. Hizip Komplosu', desc: 'Saray içindeki gizli suikast planını ortaya çıkar (+22 İlişki, Kılıç Yasası +%12).', reward: () => { G.laws.sword = Math.min(100, (G.laws.sword || 0) + 12); } },
          { title: '3. Ay Işığı Yemini', desc: 'Yue Qing seninle gizli ay tekniğini paylaşır (+22 İlişki, +1 Orta Taş, +1 Atılım Hapı).', reward: () => { G.stonesMid += 1; addInventory('bt_pill', 1); } }
        ]
      }
    ];

    function getRegionBackdrop(locId) {
      if (['jade_lotus_valley', 'jade_moon_palace'].includes(locId)) return ART.bgJadeMoon;
      if (['broken_sword_town', 'dark_moon_capital', 'iron_hammer_citadel'].includes(locId)) return ART.bgMarket;
      if (['sky_sword_peak', 'flame_alchemy_ruin', 'crimson_dragon_abyss', 'immortal_mist_isle', 'star_palace_heaven'].includes(locId)) return ART.bgSkyPeak;
      return ART.bgMountain;
    }

    const TURNING_POINTS = [
      {
        id: 'clan_fire',
        name: 'Kanlı Klan Baskını',
        desc: 'Ailenin külleri arasından eski bir kılıç mührü ve intikam ateşiyle kaçtın.',
        bonusText: '+15 Ruh Taşı, +8 İç İblis, Kılıç Yasası +%5',
        apply: () => { G.stonesLow += 15; G.heartDemon += 8; G.laws.sword = 5; }
      },
      {
        id: 'ancient_corpse',
        name: 'Mağarada Kadim İskelet',
        desc: 'Yağmurdan kaçtığın mağarada ölü bir ustanın yeşim yüzüğünü ve hapını buldun.',
        bonusText: '+1 Atılım Hapı, +1 Sis Tılsımı',
        apply: () => { addInventory('bt_pill', 1); addInventory('talisman_mist', 1); }
      },
      {
        id: 'immortal_dew',
        name: 'Göksel Çiy Damlası',
        desc: 'Çocukken içtiğin parlayan bir çiy damlası bedenini ve meridyenlerini arındırdı.',
        bonusText: '+%20 Başlangıç Qi, +10 Karma, 1. Meridyen Açık',
        apply: () => { G.qiProgress += 20; G.karma += 10; G.meridians[0] = true; }
      },
      {
        id: 'betrayal',
        name: 'Usta İhaneti',
        desc: 'İlk ustan seni zehirli bir deneye kurban etmek istedi; zehrini alıp kaçtın.',
        bonusText: '+2 Kara Akrep Zehri, +1 Arındırıcı Hap, +12 İç İblis',
        apply: () => { addInventory('poison_vial', 2); addInventory('detox_pill', 1); G.heartDemon += 12; }
      }
    ];

    const DAO_OATHS = [
      { id: 'immortality', name: 'Ölümsüzlük Arayışı', desc: 'Zamanın sınırlarını aşmak.' },
      { id: 'vengeance', name: 'Kanlı İntikam', desc: 'Tüm düşmanların kökünü kazımak.' },
      { id: 'supremacy', name: 'Mutlak Güç', desc: 'Dokuz göğün zirvesine hükmetmek.' },
      { id: 'rebuild', name: 'Klanı Diriltmek', desc: 'Yıkılan soyunu yeniden yükseltmek.' }
    ];

    const DESTINY_TRAITS = [
      { id: 'sword_heart', name: 'Kılıç Sezgisi', desc: '+%15 Savaş Gücü, Kılıç Yasası +%8' },
      { id: 'golden_luck', name: 'Altın Kader', desc: '+25 Başlangıç Alt Ruh Taşı' },
      { id: 'iron_will', name: 'Demir İrade', desc: 'İç İblis birikimi %20 azalır' },
      { id: 'herb_eyes', name: 'Simya Gözü', desc: '+2 Ruhani Kan Otu, Simya +35 XP' },
      { id: 'noble_heir', name: 'Kayıp Soy Mührü', desc: '+1 Orta Sınıf Ruh Taşı' },
      { id: 'shadow_step', name: 'Gölge Doğası', desc: '+2 Karanlık Sis Tılsımı' }
    ];

    let setupChoice = {
      gender: 'male',
      playerRaceId: 'human',
      avatarId: 'sword',
      originId: 'sect_servant',
      turningPointId: 'ancient_corpse',
      oathId: 'immortality',
      traits: ['sword_heart'],
      rootId: 'humble',
      specificRootId: 'random',
      philosophyId: 'loner',
      locationId: 'crimson_sect',
      professionId: 'alchemy',
      attrs: {
        comprehension: 5,
        luck: 5,
        willpower: 5,
        vitality: 5,
        qiAffinity: 5,
        cunning: 5,
        charisma: 5
      }
    };

    // ---------- ACTIVE GAME STATE ----------
    let G = null;
    const SAVE_KEY = 'karanlik_dao_save_v1';

    function safeStorageGet(k) {
      try { return localStorage.getItem(k); } catch (e) { return null; }
    }
    function safeStorageSet(k, v) {
      try { localStorage.setItem(k, v); return true; } catch (e) { return false; }
    }

    // ---------- UTILITY HELPERS ----------
    function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
    function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
    function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

    function showToast(msg, tone = 'info') {
      const box = document.getElementById('toast-container');
      const el = document.createElement('div');
      const styles = {
        info: 'bg-slate-900/95 border-slate-700 text-slate-100',
        success: 'bg-teal-950/95 border-teal-600/70 text-teal-100',
        warn: 'bg-amber-950/95 border-amber-600/70 text-amber-100',
        danger: 'bg-rose-950/95 border-rose-600/70 text-rose-100'
      };
      el.className = `pointer-events-auto px-3.5 py-2.5 rounded-xl border text-xs font-medium shadow-xl fade-in ${styles[tone] || styles.info}`;
      el.textContent = msg;
      box.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.3s';
        setTimeout(() => el.remove(), 320);
      }, 3200);
    }

    function getRealmObj(idx = G.realmIdx) {
      return REALMS[clamp(idx, 0, REALMS.length - 1)];
    }

    function getLocationObj(id = G.locationId) {
      return LOCATIONS.find(l => l.id === id) || LOCATIONS[0];
    }

    function migrateSaveState() {
      if (!G) return;
      if (!G.attrs) G.attrs = { comprehension: 5, luck: 5, willpower: 5, vitality: 5, qiAffinity: 5, cunning: 5, charisma: 5 };
      ATTRIBUTE_DEFS.forEach(a => { if (typeof G.attrs[a.id] !== 'number') G.attrs[a.id] = 5; });
      if (!Array.isArray(G.dynamicCast)) G.dynamicCast = [];
      if (!G.buildings) G.buildings = { alchemyTower: 0, swordStele: 0, spiritVein: 0, skyBarrier: 0 };
      if (typeof G.ascensionTier !== 'number') G.ascensionTier = 0;
      if (!G.story) G.story = { arcIdx: 0, step: 0, cycle: 1, activeSideId: null, sideProgress: {} };
      if (!Array.isArray(G.story.recentDynIds)) G.story.recentDynIds = [];
      if (typeof ensureRaceState === 'function') ensureRaceState();
    }

    function getAttr(key) {
      return (G && G.attrs && typeof G.attrs[key] === 'number') ? G.attrs[key] : 5;
    }

    function getCharismaPrice(basePrice) {
      const disc = clamp((getAttr('charisma') - 5) * 0.03, 0, 0.25);
      return Math.max(1, Math.round(basePrice * (1 - disc)));
    }

    function getCombatPower() {
      const r = getRealmObj();
      let p = r.power;
      // Mastery & Dao Intent allow punching slightly above weight
      let bestMastery = 0;
      let techPowerBonus = 0;
      G.techniques.forEach(t => {
        const m = t.mastery || 0;
        if (m > bestMastery) bestMastery = m;
        if (t.powerBonus) techPowerBonus += t.powerBonus * (1 + m * 0.25);
        else if (t.type !== 'Gelişim') techPowerBonus += m * 0.04;
      });
      p *= (1 + bestMastery * 0.14 + Math.min(techPowerBonus, 2.2));
      if (Array.isArray(G.traits) && G.traits.includes('sword_heart')) p *= 1.15;
      if (G.equipped) {
        ['weapon', 'armor', 'treasure'].forEach(slot => {
          const eq = G.equipped[slot];
          if (eq) p += (eq.power || 0) * (1 + ((eq.level || 1) - 1) * 0.35);
        });
      }
      if (G.enlightenmentCount > 0) p *= (1 + Math.min(G.enlightenmentCount * 0.08, 0.35));
      if ((G.inventory.spirit_blade || 0) > 0) p *= 1.18;
      if (G.root.combatBonus) p *= (1 + G.root.combatBonus);
      if (Array.isArray(G.beasts) && G.beasts.length > 0) {
        G.beasts.forEach(b => { p += (b.power || 0); });
      } else if (G.beast) {
        p += G.beast.power;
      }
      if (G.artifact) p += G.artifact.power * (G.artifact.bound ? 1.25 : 1);
      if (G.soulPuppetLv > 0) p += G.soulPuppetLv * Math.round(28 + r.power * 0.045);
      if (G.clone && G.clone.unlocked) {
        const clIdx = clamp(typeof G.clone.realmIdx === 'number' ? G.clone.realmIdx : Math.max(1, G.realmIdx - 1), 0, REALMS.length - 1);
        const clBase = REALMS[clIdx] ? REALMS[clIdx].power : 22;
        p += Math.round(clBase * (G.clone.task === 'combat' ? 0.55 : 0.30));
        if (G.clone.task === 'combat') p *= 1.12;
      }
      if (G.disciple && G.disciple.level >= 2) {
        p += Math.round(r.power * Math.min(0.18, G.disciple.level * 0.02));
      }
      if (G.servants && Array.isArray(G.servants.roles)) {
        const guards = G.servants.roles.filter(x => x === 'guard').length;
        if (guards > 0) p *= (1 + guards * 0.03);
      }
      const merB = typeof getMeridianTotalBonuses === 'function' ? getMeridianTotalBonuses() : { flatPower: (G.meridians || []).filter(Boolean).length * 14, powerMult: 0 };
      p += merB.flatPower + ((G.bodyLevel || 1) - 1) * 18 + ((G.soulLevel || 1) - 1) * 18;
      if (merB.powerMult > 0) p *= (1 + merB.powerMult);
      const blB = typeof getBloodlineTotalBonuses === 'function' ? getBloodlineTotalBonuses() : { powerMult: 0 };
      if (blB.powerMult > 0) p *= (1 + blB.powerMult);
      if (G.sect && G.sect.id === 'custom') {
        const sTier = G.sect.tier || 1;
        const sElders = G.sect.elders || 0;
        p *= (1 + sTier * 0.06 + Math.min(sElders * 0.02, 0.16));
      }
      if (G.cave && G.cave.claimed && G.cave.traps > 0) {
        p *= (1 + G.cave.traps * 0.04);
      }
      if (G.pocketWorld && G.pocketWorld.unlocked) {
        p *= (1 + Math.min(0.75, (G.pocketWorld.level || 1) * 0.15));
      }
      const actForm = typeof getActiveFormationObj === 'function' ? getActiveFormationObj() : null;
      if (actForm && actForm.powerBonus > 0) p *= (1 + actForm.powerBonus);
      const p2dB = typeof get2dPlotsBonuses === "function" ? get2dPlotsBonuses() : { pow: 0 };
      if (p2dB.pow > 0) p *= (1 + p2dB.pow);
      const seededPuppets = (G.npcs || []).filter(n => !n.dead && (n.mindSeed || 0) >= 40);
      if (seededPuppets.length > 0) {
        const seedBonus = seededPuppets.reduce((acc, n) => acc + ((n.mindSeed || 0) >= 80 ? 0.10 : 0.06), 0);
        p *= (1 + Math.min(0.30, seedBonus));
      }
      if (G.laws) {
        const lawSum = Object.values(G.laws).reduce((a, b) => a + b, 0);
        p *= (1 + lawSum * 0.002);
      }
      if (typeof getActiveSetBonus === 'function') {
        p *= (1 + getActiveSetBonus().powerPct);
      }
      if (G.buildings && G.buildings.swordStele > 0) {
        p *= (1 + G.buildings.swordStele * 0.08);
      }
      if (G.professions) {
        const fgLv = (G.professions.forging && G.professions.forging.level) ? G.professions.forging.level : 1;
        const tmLv = (G.professions.taming && G.professions.taming.level) ? G.professions.taming.level : 1;
        if (fgLv > 1) p *= (1 + (fgLv - 1) * 0.05);
        if (G.beast && tmLv > 1) p += Math.round((G.beast.power || 20) * (tmLv - 1) * 0.15);
      }
      if (G.ascensionTier && G.ascensionTier > 0) {
        p *= Math.pow(2.5, G.ascensionTier);
      }
      // Innate attributes: Vitality & Cunning
      p *= clamp(1 + (getAttr('vitality') - 5) * 0.03 + (getAttr('cunning') - 5) * 0.025, 0.75, 1.85);
      // Wounds & meridian handicap
      p *= (0.45 + 0.55 * (G.health / 100));
      p *= (1 - G.wounds.length * 0.1);
      if (G.meridianState !== 'Sağlam') p *= 0.85;
      return Math.max(5, Math.round(p));
    }

    const WORLD_EVENTS = [
      { text: 'Kızıl Sis ve Gök Kılıcı tarikatları sınırda gergin — Ruh taşı ticareti hareketlendi.', qiMod: 1.0 },
      { text: 'Gökten düşen kadim göktaşı tüm diyarlarda Qi yoğunluğunu yükseltti (+%15 Qi)!', qiMod: 1.15 },
      { text: 'Kanlı Ay yaklaşırken Yin enerjisi güçlendi; canavarlar daha saldırgan.', qiMod: 1.08 },
      { text: 'Büyük Açık Artırma Evi yeni nadir hazineler duyurdu!', qiMod: 1.0 },
      { text: 'Eski bir Altın Çekirdek ustasının mirası bulundu; gezginler yollara döküldü.', qiMod: 1.05 }
    ];

    function advanceTime(months) {
      const prevYear = G.year;
      G.totalMonths += months;
      G.age = +(G.startAge + G.totalMonths / 12).toFixed(1);
      G.year = Math.floor(G.totalMonths / 12) + 1;
      G.seasonIdx = Math.floor((G.totalMonths % 12) / 3);
      // Passive Qi accumulation & natural sub-layer breakthrough during long time jumps (2+ months)
      if (months >= 2 && G && !G.gameOver && typeof addQiProgress === 'function') {
        const passiveBase = Math.round(months * 3.8);
        addQiProgress(passiveBase);
        let rNow = getRealmObj();
        let autoSteps = 0;
        while (G.qiProgress >= 100 && !rNow.major && G.realmIdx < REALMS.length - 1 && autoSteps < 2) {
          const overflow = Math.max(0, Math.round((G.qiProgress - 100) * 0.75));
          G.realmIdx += 1;
          G.qiProgress = overflow;
          rNow = getRealmObj();
          autoSteps += 1;
          if (typeof showToast === 'function') {
            showToast(`⚡ Zaman akışında doğal alem kırdın → ${rNow.name} (${rNow.sub})!`, 'success');
          }
          if (Array.isArray(G.chronicle)) {
            G.chronicle.unshift({
              turn: G.turn, time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
              title: `⚡ Doğal Alem Kırma: ${rNow.name} (${rNow.sub})`,
              text: `${months} aylık yolculuk ve tecrübe birikimiyle inzivaya gerek kalmadan bir üst katmana geçtin.`,
              deltas: ['Doğal Atılım', `${rNow.name} (${rNow.sub})`]
            });
          }
          if (Array.isArray(G.aiMemory)) {
            G.aiMemory.push(`[Yıl ${G.year}] Yolculuk ve zaman akışında doğal olarak ${rNow.name} (${rNow.sub}) aşamasına yükseldi.`);
          }
        }
      }
      if (Array.isArray(G.expectingHeirs) && G.expectingHeirs.length > 0 && months > 0) {
        const remaining = [];
        G.expectingHeirs.forEach(e => {
          e.monthsLeft -= months;
          if (e.monthsLeft <= 0) {
            const hName = `${G.name.split(' ')[0]} ${pick(['Xuan', 'Ling', 'Yun', 'Chen', 'Qing', 'Ming'])}`;
            G.heirs.push({
              name: hName,
              parent: e.parent,
              rootName: G.root.rootName,
              bloodPurity: Math.min(100, Math.round((G.bloodline ? G.bloodline.purity : 15) + 10)),
              age: 0,
              level: 1
            });
            G.karma += 8;
            showToast(`9 aylık bekleyiş sona erdi! ${e.parent} ile yeni varisiniz doğdu: ${hName}!`, 'success');
          } else {
            remaining.push(e);
          }
        });
        G.expectingHeirs = remaining;
      }
      const yearsPassed = G.year - prevYear;
      if (yearsPassed > 0) {
        for (let y = 0; y < yearsPassed; y++) {
          const simYear = prevYear + y + 1;
          G.worldEvent = pick(WORLD_EVENTS);
          const pTierNow = typeof getMajorRealmTier === 'function' ? getMajorRealmTier(G.realmIdx) : Math.floor(G.realmIdx / 4);
          if (G.clone && G.clone.unlocked) {
            if (typeof G.clone.realmIdx !== 'number') G.clone.realmIdx = Math.max(1, G.realmIdx - 2);
            const targetMax = Math.max(1, G.realmIdx - 1);
            if (G.clone.realmIdx < targetMax) {
              G.clone.realmIdx = Math.min(targetMax, G.clone.realmIdx + 1);
            }
            G.clone.level = Math.max(1, Math.floor(G.clone.realmIdx / 2) + 1);
            if (G.clone.task === 'stones') {
              G.stonesLow += 15 + G.clone.realmIdx * 8;
              if (G.clone.realmIdx >= 14) G.stonesMid += 1;
            } else if (G.clone.task === 'herbs') {
              addInventory('spirit_herb', 1 + Math.floor(G.clone.realmIdx / 5));
            } else if (G.clone.task === 'qi') {
              G.qiProgress = Math.min(999, G.qiProgress + 10 + Math.floor(G.clone.realmIdx * 1.5));
            }
          }
          if (G.disciple && simYear % 2 === 0) {
            const maxDiscLv = Math.max(3, G.realmIdx + 2);
            if (G.disciple.level < maxDiscLv) G.disciple.level += 1;
            G.stonesLow += G.disciple.level * 5;
          }
          if (Array.isArray(G.beasts) && G.beasts.length > 0) {
            G.beasts.forEach(b => {
              if (b.stageIdx < 4 && b.xp < 100) {
                b.xp = Math.min(100, b.xp + 8);
                b.power += Math.max(2, Math.round(b.stageIdx * 3 + pTierNow * 2));
              }
            });
          }
          if (G.servants && G.servants.count > 0) {
            if (!Array.isArray(G.servants.roles) || G.servants.roles.length !== G.servants.count) {
              const defR = G.servants.role === 'defense' ? 'spy' : (G.servants.role || 'herbs');
              G.servants.roles = Array.from({ length: G.servants.count }, (_, idx) => (G.servants.roles && G.servants.roles[idx]) || defR);
            }
            G.servants.roles.forEach(role => {
              if (role === 'stones') G.stonesLow += (10 + pTierNow * 10);
              else if (role === 'herbs') addInventory('spirit_herb', 1);
              else if (role === 'alchemy') addInventory(pTierNow >= 2 ? 'detox_pill' : 'qi_pill', 1);
              else if (role === 'spy') G.bounty = Math.max(0, (G.bounty || 0) - (6 + pTierNow * 4));
            });
          }
          if (Array.isArray(G.npcs)) {
            G.npcs.forEach(n => {
              if (!n.dead && (n.mindSeed || 0) > 0 && n.mindSeed < 100) {
                const nGap = (typeof getMajorRealmTier === 'function') ? (getMajorRealmTier(getNpcRealmIdx(n)) - getMajorRealmTier(G.realmIdx)) : 0;
                const rootStep = nGap >= 1 ? 6 : (12 + Math.min(8, (G.soulLevel || 1) * 2));
                const prevS = n.mindSeed;
                n.mindSeed = Math.min(100, n.mindSeed + rootStep);
                if (prevS < 40 && n.mindSeed >= 40) {
                  n.note = 'Ruh Tohumu kök saldı: Bilinci tamamen açık ama bedeni fiziksel komutlarına uymak zorunda!';
                  if (typeof showToast === 'function') showToast(`🟣 ${n.name} üzerinde Ruh Tohumu %40'a ulaştı — Beden Kuklası (Bilinci Açık) aktif!`, 'warn');
                } else if (prevS < 80 && n.mindSeed >= 80) {
                  n.note = 'Mutlak Ruh Mührü tamamlandı: Zihni ve bedeni tamamen gölge kontrolün altında.';
                  if (typeof showToast === 'function') showToast(`🟣 ${n.name} üzerinde Mutlak Ruh Mührü (%80+) tamamlandı — Tam Zihin Kontrolü!`, 'warn');
                }
              }
            });
          }
          if (Array.isArray(G.heirs)) {
            G.heirs.forEach(h => { h.age = +(h.age + 1).toFixed(1); });
          }
          if (typeof simulateRaceSocialLife === 'function') {
            simulateRaceSocialLife(simYear);
          }
          if (typeof simulateWorldPowerGrowth === 'function') {
            simulateWorldPowerGrowth(simYear);
          }
          if (G.buildings) {
            if (G.buildings.spiritVein > 0) G.stonesLow += G.buildings.spiritVein * 25;
            if (G.buildings.alchemyTower > 0) addInventory(G.buildings.alchemyTower >= 3 ? 'bt_pill' : 'qi_pill', 1);
            if (G.buildings.skyBarrier > 0) G.bounty = Math.max(0, (G.bounty || 0) - G.buildings.skyBarrier * 8);
          }
          const letterSender = (G.daoCompanions && G.daoCompanions.length)
            ? pick(G.daoCompanions)
            : (G.npcs.find(n => !n.dead && (n.affinity || 0) >= 40) || {}).name;
          if (letterSender && y === yearsPassed - 1) {
            if (!Array.isArray(G.jadeLetters)) G.jadeLetters = [];
            const letterTexts = [
              `Yıl ${simYear}: "${G.name}, ${SEASONS[G.seasonIdx]} rüzgarı sert esiyor. Kendine dikkat et; bir sonraki buluşmamızda sana sakladığım bir sır var."`,
              `Yıl ${simYear}: "${G.name}, yükselişinin haberleri kulağıma geliyor. Yanında olamasam da ruh bağımız seninle."`,
              `Yıl ${simYear}: "${G.name}, rakiplerin hareketlendiğini duydum. İnzivanda bile tetikte ol, dönüşünü bekliyorum."`
            ];
            G.jadeLetters.unshift({ from: letterSender, text: pick(letterTexts) });
            if (G.jadeLetters.length > 8) G.jadeLetters.pop();
          }
        }
        refreshDynamicMarket(true);
        evaluateTitles();
      }
      checkVitalityLimits();
    }

    function addInventory(itemId, qty) {
      G.inventory[itemId] = Math.max(0, (G.inventory[itemId] || 0) + qty);
      if (G.inventory[itemId] === 0) delete G.inventory[itemId];
    }

    function statusToDefaultAffinity(status) {
      if (status === 'Kan Davalı') return -75;
      if (status === 'Düşman') return -40;
      if (status === 'Şüpheci') return -15;
      if (status === 'Yatıştı') return 0;
      if (status === 'Borçlu') return 25;
      if (status === 'Müttefik') return 45;
      return 5;
    }

    function getMajorRealmTier(realmIdx) {
      const idx = Math.max(0, Number(realmIdx) || 0);
      if (idx === 0) return 0;      // Ölümlü
      if (idx <= 9) return 1;       // Qi Yoğunlaştırma
      if (idx <= 13) return 2;      // Temel İnşası
      if (idx <= 17) return 3;      // Altın Çekirdek
      if (idx <= 19) return 4;      // Ruh Bebek
      if (idx <= 21) return 5;      // Ruh Dönüşümü
      if (idx === 22) return 6;     // Boşluk Birleşimi
      return 7;                     // Ölümsüzlük Yolu
    }

    function getMajorTierName(tier) {
      return ['Ölümlü', 'Qi Yoğunlaştırma', 'Temel İnşası', 'Altın Çekirdek', 'Ruh Bebek', 'Ruh Dönüşümü', 'Boşluk Birleşimi', 'Ölümsüzlük Yolu'][clamp(tier, 0, 7)];
    }

    function getNpcRealmIdx(nameOrObj) {
      const obj = typeof nameOrObj === 'object' && nameOrObj ? nameOrObj : null;
      const name = obj ? obj.name : String(nameOrObj || '');
      if (obj && typeof obj.realmIdx === 'number') return obj.realmIdx;
      const npcRec = (G && G.npcs) ? G.npcs.find(n => n.name === name) : null;
      if (npcRec && typeof npcRec.realmIdx === 'number') return npcRec.realmIdx;
      const mc = MAIN_CHARACTERS.find(c => c.name === name);
      if (mc && typeof mc.realmIdx === 'number') return mc.realmIdx;
      const dc = (G && G.dynamicCast) ? G.dynamicCast.find(c => c.name === name) : null;
      if (dc && typeof dc.realmIdx === 'number') return dc.realmIdx;
      if (typeof ANCIENT_RACES !== 'undefined') {
        const rc = ANCIENT_RACES.find(r => r.leader === name);
        if (rc) return rc.id === 'dragon_clan' ? 16 : rc.id === 'demon_race' ? 15 : 14;
      }
      const lower = name.toLowerCase();
      if (/(ölümsüz|imparator|patrik|büyük üstat)/.test(lower)) return 18;
      if (/(altın çekirdek|kraliçe|hanımefendi|usta gu|bai mei|büyük matriark)/.test(lower)) return 14;
      if (/(temel|kıdemli|lord|general|mo sha|su yan|lin shuang)/.test(lower)) return 10;
      return Math.max(1, (G ? G.realmIdx : 1));
    }

    function getNpcGender(nameOrObj) {
      const obj = typeof nameOrObj === 'object' && nameOrObj ? nameOrObj : null;
      const name = obj ? obj.name : String(nameOrObj || '');
      if (obj && (obj.gender === 'male' || obj.gender === 'female')) return obj.gender;
      const npcRec = (G && G.npcs) ? G.npcs.find(n => n.name === name) : null;
      if (npcRec && (npcRec.gender === 'male' || npcRec.gender === 'female')) return npcRec.gender;
      const mc = MAIN_CHARACTERS.find(c => c.name === name);
      if (mc && mc.gender) return mc.gender;
      if (G && G.dynamicCast && G.dynamicCast.some(c => c.name === name)) return 'female';
      if (typeof ANCIENT_RACES !== 'undefined' && ANCIENT_RACES.some(r => r.leader === name)) return 'female';
      const lower = name.toLowerCase();
      if (/(prenses|leydi|kraliçe|hanım|rahibe|abla|anne|teyze|kuzen|lin xue|lin shuang|su yan|su wan|bai mei|ye qing|feng ling|long yan|mo li|hu yao|yue xin|azize|kadın)/.test(lower)) return 'female';
      if (/(usta gu|shen yan|mo sha|zhao|lord |prens |bey|efendi|kardeş|oğul|baba|yaşlı adam|keşiş|haydut|kıdemli)/.test(lower)) return 'male';
      return 'unknown';
    }

    function isRomanceAllowedWith(nameOrObj) {
      if (!G) return { ok: false, reason: 'Oyun aktif değil.' };
      const name = (typeof nameOrObj === 'object' && nameOrObj) ? nameOrObj.name : String(nameOrObj || '');
      if (!name || name.includes('Ruh Kölesi')) {
        return { ok: false, reason: 'Yalnızca özgür ve gönüllü karakterlerle Dao Eşi / romantik bağ kurulabilir.' };
      }
      const seededRec = (G.npcs || []).find(n => n.name === name && (n.mindSeed || 0) > 0);
      if (seededRec) {
        return { ok: false, reason: 'Ruh Tohumu ile iradesi bağlı bir karakterle Dao Eşi / romantik bağ kurulamaz; yalnızca savaş, casusluk ve taktiksel komutlar verilebilir.' };
      }
      const npcGender = getNpcGender(nameOrObj);
      const playerGender = G.gender || 'male';
      if (playerGender === 'male' && npcGender === 'male') {
        return { ok: false, reason: "Erkek karakter olarak erkek NPC'lerle Dao Eşi / romantik bağ kurulamaz (yeminli kardeş veya müttefik olabilirsin)." };
      }
      if (playerGender === 'female' && npcGender === 'female') {
        return { ok: false, reason: 'Kadın karakter olarak yalnızca karşı cinsiyetten karakterlerle Dao Eşi bağı kurulabilir.' };
      }
      const pTier = getMajorRealmTier(G.realmIdx);
      const nRealmIdx = getNpcRealmIdx(nameOrObj);
      const nTier = getMajorRealmTier(nRealmIdx);
      if (nTier - pTier >= 2) {
        const nRealmName = getMajorTierName(nTier);
        const reqTierName = getMajorTierName(nTier - 1);
        return {
          ok: false,
          reason: `Aşama Uçurumu: ${nRealmName} seviyesindeki ${name}, ${getMajorTierName(pTier)} aşamasındaki birini dengi olarak görmez. Önce en az ${reqTierName} aşamasına ulaşmalısın!`
        };
      }
      return { ok: true, reason: '' };
    }

    function ensureStoryQuests() {
      if (!G) return;
      if (!Array.isArray(G.aiMemory)) G.aiMemory = [];
      if (!Array.isArray(G.storyQuests) || G.storyQuests.length === 0) {
        G.storyQuests = [
          {
            id: 'sq_survive_qi',
            title: 'I. Sefaletten Kurtuluş',
            desc: 'Kimsiz bir genç olarak hayatta kal ve en az Qi Yoğunlaştırma 3. Katmana ulaş.',
            source: 'Ana Hikâye',
            done: false,
            check: () => G.realmIdx >= 3,
            rewardText: '+35 Alt Taş, +1 Qi Hapı',
            onComplete: () => { G.stonesLow += 35; addInventory('qi_pill', 1); }
          },
          {
            id: 'sq_meet_allies',
            title: 'II. Diyarlarda İsim Yapmak',
            desc: 'Hikâye sahnelerinde veya yolculuklarda en az 3 farklı karakterle tanışarak adını duyur.',
            source: 'Ana Hikâye',
            done: false,
            check: () => (G.npcs || []).length >= 3,
            rewardText: '+45 Alt Taş, +%20 Qi',
            onComplete: () => { G.stonesLow += 45; addQiProgress(20); }
          },
          {
            id: 'sq_found_sect',
            title: 'III. Kendi Tarikatının Temeli',
            desc: 'Temel İnşası aşamasına ulaş veya kendi tarikatını / büyük ittifakını kur.',
            source: 'Ana Hikâye',
            done: false,
            check: () => G.realmIdx >= 10 || (G.sect && G.sect.rankIdx >= 3),
            rewardText: '+1 Orta Taş, +1 Atılım Hapı',
            onComplete: () => { G.stonesMid += 1; addInventory('bt_pill', 1); }
          }
        ];
      }
      const starterDefs = {
        sq_survive_qi: { check: () => G.realmIdx >= 3, onComplete: () => { G.stonesLow += 35; addInventory('qi_pill', 1); } },
        sq_meet_allies: { check: () => (G.npcs || []).length >= 3, onComplete: () => { G.stonesLow += 45; addQiProgress(20); } },
        sq_found_sect: { check: () => G.realmIdx >= 10 || (G.sect && G.sect.rankIdx >= 3), onComplete: () => { G.stonesMid += 1; addInventory('bt_pill', 1); } }
      };
      G.storyQuests.forEach(q => {
        if (!q.check && starterDefs[q.id]) {
          q.check = starterDefs[q.id].check;
          q.onComplete = starterDefs[q.id].onComplete;
        }
        if (!q.done && typeof q.check === 'function' && q.check()) {
          q.done = true;
          if (typeof q.onComplete === 'function') q.onComplete();
          showToast(`📜 Hikâye Görevi Tamamlandı: ${q.title} (${q.rewardText || 'Ödül alındı'})!`, 'success');
        }
      });
    }

    function renderStoryQuestsPanel() {
      if (!G) return;
      ensureStoryQuests();
      const listEl = document.getElementById('story-quests-list');
      const badgeEl = document.getElementById('story-quests-badge');
      if (!listEl || !badgeEl) return;
      const active = G.storyQuests.filter(q => !q.done);
      const completed = G.storyQuests.filter(q => q.done);
      badgeEl.textContent = `${active.length} Aktif · ${completed.length} Tamamlandı`;
      const ordered = [...active, ...completed.slice(0, 2)];
      listEl.innerHTML = ordered.map(q => `
        <div class="p-2.5 rounded-xl border ${q.done ? 'bg-[#0b0e12] border-emerald-700/40 opacity-75' : 'bg-[#0c0e13] border-slate-800'} flex items-start justify-between gap-2">
          <div class="space-y-0.5">
            <div class="font-bold ${q.done ? 'text-emerald-300 line-through' : 'text-amber-200'}">${q.done ? '✓ ' : '◆ '}${q.title}</div>
            <div class="text-[11px] text-slate-400 leading-snug">${q.desc}</div>
            ${q.rewardText ? `<div class="text-[10px] text-teal-300">Ödül: ${q.rewardText}</div>` : ''}
          </div>
          <span class="shrink-0 text-[9px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300">${q.source || 'Hikâye'}</span>
        </div>
      `).join('');
    }

    function addNpcRelation(name, status, note, deltaAffinity = null, extraMeta = null) {
      const existing = G.npcs.find(n => n.name === name);
      const isDead = status === 'Öldü';
      const mc = MAIN_CHARACTERS.find(c => c.name === name);
      if (mc) {
        if (!Array.isArray(G.metCastIds)) G.metCastIds = [];
        if (!G.metCastIds.includes(mc.id)) G.metCastIds.push(mc.id);
      }
      if (existing) {
        if (isDead) {
          existing.dead = true;
          existing.status = 'Öldü';
          existing.note = note;
          return;
        }
        let delta = deltaAffinity !== null ? deltaAffinity : (status === 'Kan Davalı' ? -30 : status === 'Müttefik' ? 22 : status === 'Şüpheci' ? -12 : 10);
        if (delta > 0) {
          const pTier = getMajorRealmTier(G.realmIdx);
          const nTier = getMajorRealmTier(getNpcRealmIdx(existing));
          if (nTier - pTier >= 2) {
            delta = Math.max(1, Math.round(delta * 0.2));
          } else {
            const chaBonus = Math.max(0, Math.round((getAttr('charisma') - 5) * 1.5));
            delta += chaBonus;
          }
        }
        existing.affinity = clamp((typeof existing.affinity === 'number' ? existing.affinity : statusToDefaultAffinity(existing.status)) + delta, -100, 100);
        existing.status = getRelationMeta(existing.affinity).label;
        existing.note = note;
        if (extraMeta && extraMeta.gender) existing.gender = extraMeta.gender;
        if (extraMeta && typeof extraMeta.realmIdx === 'number') existing.realmIdx = extraMeta.realmIdx;
      } else {
        const initAff = deltaAffinity !== null ? clamp(deltaAffinity, -100, 100) : statusToDefaultAffinity(status);
        const inferredRealm = (extraMeta && typeof extraMeta.realmIdx === 'number') ? extraMeta.realmIdx : getNpcRealmIdx(name);
        const inferredGender = (extraMeta && extraMeta.gender) ? extraMeta.gender : getNpcGender(name);
        G.npcs.push({
          name,
          affinity: initAff,
          status: isDead ? 'Öldü' : getRelationMeta(initAff).label,
          dead: isDead,
          note,
          gender: inferredGender,
          realmIdx: inferredRealm,
          met: true
        });
        if (typeof showToast === 'function' && G.turn > 0) {
          const rObj = getRealmObj(inferredRealm);
          showToast(`✨ Yeni karakter tanındı: ${name} (${rObj.name})`, 'info');
        }
      }
    }

    function addWound(woundName) {
      if (!G.wounds.includes(woundName)) G.wounds.push(woundName);
    }

    function addHeartDemon(amount) {
      const mod = G.philosophy.hdMod || 1;
      const willFactor = clamp(1 - (getAttr('willpower') - 5) * 0.06, 0.35, 1.35);
      const rootResist = G.root.hdResist ? (1 - G.root.hdResist) : 1;
      const traitResist = (Array.isArray(G.traits) && G.traits.includes('iron_will')) ? 0.8 : 1;
      const techResist = (G.techniques || []).some(t => t.name.includes('Kara Ayna')) ? 0.85 : 1;
      const merDemonMod = (typeof getMeridianTotalBonuses === "function") ? getMeridianTotalBonuses().demonFactor : 1.0;
      const actual = amount > 0 ? Math.max(1, Math.round(amount * mod * 0.8 * willFactor * rootResist * traitResist * techResist * merDemonMod)) : amount;
      G.heartDemon = clamp(G.heartDemon + actual, 0, 100);
      return actual;
    }

    function addQiProgress(amount) {
      const loc = getLocationObj();
      const poisonPenalty = Math.max(0.5, 1 - G.pillPoison * clamp(0.005 - (getAttr('vitality') - 5) * 0.0003, 0.0015, 0.007));
      const woundPenalty = G.wounds.length > 0 ? 0.9 : 1;
      const crackPenalty = G.foundationCrack ? 0.85 : 1;
      const earlyBoost = G.realmIdx <= 4 ? 1.15 : G.realmIdx <= 9 ? 0.92 : G.realmIdx <= 13 ? 0.72 : G.realmIdx <= 17 ? 0.55 : 0.42;
      const attrBoost = clamp(1 + (getAttr('qiAffinity') - 5) * 0.06 + (getAttr('comprehension') - 5) * 0.03, 0.7, 2.1);
      const yinBonus = (G.root.variantId === 'dark_yin' && G.locationId === 'bone_valley') ? 1.2 : 1.0;
      const caveBonus = 1 + ((G.cave && G.cave.qiArray) ? G.cave.qiArray * 0.14 : 0);
      const worldMod = (G.worldEvent && G.worldEvent.qiMod) ? G.worldEvent.qiMod : 1.0;
      const merQ = (typeof getMeridianTotalBonuses === 'function') ? getMeridianTotalBonuses().qiMult : ((G.meridians || []).filter(Boolean).length * 0.04);
      const blQ = (typeof getBloodlineTotalBonuses === 'function') ? getBloodlineTotalBonuses().qiMult : 0;
      const beastQ = (Array.isArray(G.beasts) ? G.beasts.reduce((a, b) => a + (b.qiBonus || 0) * (1 + (b.stageIdx || 0) * 0.35), 0) : 0);
      const formQ = (typeof getActiveFormationObj === "function" && getActiveFormationObj()) ? (getActiveFormationObj().qiBonus || 0) : 0;
      const p2dQ = (typeof get2dPlotsBonuses === "function") ? get2dPlotsBonuses().qi : 0;
      const merBonus = 1 + merQ + blQ + beastQ + formQ + p2dQ;
      const pwBonus = (G.pocketWorld && G.pocketWorld.unlocked) ? (1 + G.pocketWorld.veinLv * 0.12) : 1.0;
      const veinBuildBonus = 1 + ((G.buildings && G.buildings.spiritVein) ? G.buildings.spiritVein * 0.10 : 0);
      const equipQiBonus = (G.equipped && G.equipped.treasure && G.equipped.treasure.qiBonus) ? G.equipped.treasure.qiBonus * (1 + ((G.equipped.treasure.level || 1) - 1) * 0.2) : 0;
      const techQiBonus = 1 + (G.techniques || []).reduce((acc, t) => acc + (t.qiBonus ? t.qiBonus * (1 + (t.mastery || 0) * 0.25) : 0), 0) + equipQiBonus;
      const gain = Math.max(2, Math.round(amount * G.root.qiMult * loc.qiMult * poisonPenalty * woundPenalty * crackPenalty * earlyBoost * attrBoost * yinBonus * caveBonus * worldMod * merBonus * pwBonus * veinBuildBonus * techQiBonus));
      G.qiProgress = Math.min(999, Math.max(0, G.qiProgress + gain));
      return gain;
    }

    function triggerEnlightenment(reasonText) {
      G.enlightenmentCount += 1;
      // Upgrade a technique mastery if below Dao Niyeti
      const upgradable = G.techniques.find(t => t.mastery < 4);
      let msg = `Anlık Aydınlanma (Dao Niyeti)! ${reasonText}`;
      if (upgradable) {
        upgradable.mastery += 1;
        msg += ` "${upgradable.name}" kavrayışın "${MASTERY_LEVELS[upgradable.mastery]}" seviyesine yükseldi!`;
      } else {
        G.qiProgress = clamp(G.qiProgress + 18, 0, 100);
      }
      SoundFX.enlighten();
      triggerFx('jade');
      return msg;
    }

    function checkVitalityLimits() {
      if (G.gameOver) return;
      const r = getRealmObj();
      const effectiveLifespan = Math.max(20, r.lifespanCap + ((G.ascensionTier || 0) * 10000) + Math.max(0, (getAttr('vitality') - 5) * 4) - G.burnedLifespan);
      if (G.age >= effectiveLifespan) {
        triggerGameOver('Ömrün Tükendi', `Bedenin ${G.age} yaşında zamanın ağırlığına yenik düştü. Ölümsüzlük kapısına ulaşamadan yaşam özün söndü.`);
      } else if (G.health <= 0) {
        triggerGameOver('Bedenin Parçalandı', `Aldığın ağır yaralar ve kan kaybı ruh bağını kopardı. Karanlık Dao bir yolcuyu daha yuttu.`);
      } else if (G.heartDemon >= 100) {
        triggerGameOver('İç İblis İstila Etti', `Zihnin ihanetlerin, hırsın ve karanlık fısıltıların altında çöktü. Delirmiş bir Qi Sapması içinde ruh denizin dağıldı.`);
      }
    }

    function triggerGameOver(title, reason, isAscension = false) {
      G.gameOver = true;
      if (isAscension) SoundFX.gong(); else SoundFX.danger();
      document.getElementById('gameover-title').textContent = title;
      document.getElementById('gameover-reason').textContent = reason;
      const r = getRealmObj();
      document.getElementById('gameover-stats').innerHTML = `
        <div><strong class="text-amber-300">Yolcu:</strong> ${G.name} (${G.origin.name})</div>
        <div><strong class="text-teal-300">Ulaşılan En Yüksek Aşama:</strong> ${r.name} — ${r.sub}</div>
        <div><strong class="text-slate-200">Geçen Süre:</strong> ${G.turn} Sahne · Yaş ${G.age}</div>
        <div><strong class="text-purple-300">Aydınlanma Sayısı:</strong> ${G.enlightenmentCount} · <strong>İç İblis:</strong> %${G.heartDemon}</div>
        <div><strong class="text-rose-300">Kan Davalılar:</strong> ${G.npcs.filter(n => n.status === 'Kan Davalı').length}</div>
      `;
      document.getElementById('modal-gameover').classList.remove('hidden');
      lucide.createIcons();
    }

