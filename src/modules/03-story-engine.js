/* =========================================================================
   KARANLIK DAO — MODÜL: 03-story-engine.js
   Hikâye Arkı, Süreklilik Anlatı Motoru ve Serbest Aksiyon Motoru
   ========================================================================= */

    // ---------- STORY ARC & CONTINUITY NARRATIVE ENGINE ----------
    function triggerArcTimeskip(completedArcTitle, nextArcTitle) {
      const months = rand(8, 22); // 8 months to ~1 year 10 months
      const yearsPart = Math.floor(months / 12);
      const remMonths = months % 12;
      const durLabel = yearsPart > 0
        ? (remMonths > 0 ? `${yearsPart} Yıl ${remMonths} Ay Geçti` : `${yearsPart} Yıl Geçti`)
        : `${months} Ay Geçti`;

      advanceTime(months);
      const passiveQi = addQiProgress(Math.round(months * 1.6));
      const heal = Math.min(100 - G.health, rand(15, 30));
      G.health = clamp(G.health + heal, 0, 100);
      const poisonDrop = Math.min(G.pillPoison, rand(6, 14));
      G.pillPoison = clamp(G.pillPoison - poisonDrop, 0, 100);

      const loc = getLocationObj();
      const seasonNow = SEASONS[G.seasonIdx];
      const text = `"${completedArcTitle}" olayının yankıları ${loc.name} çevresinde yavaşça yatışırken tam ${durLabel.toLowerCase()}. Mevsimler devrildi ve şimdi ${G.year}. yılın ${seasonNow} ayındasın. Bu sakin süreçte yaralarını sardın, nefesini düzenledin ve adın kulaktan kulağa yayıldı; ancak ufukta yeni bir fırtına ("${nextArcTitle}") beliriyor.`;

      const deltas = [`+${durLabel}`, `+%${passiveQi} Qi`];
      if (heal > 0) deltas.push(`+%${heal} Sağlık`);
      if (poisonDrop > 0) deltas.push(`-%${poisonDrop} Hap Zehri`);

      G.lastTimeskip = {
        title: `ZAMAN ATLAMASI — ${completedArcTitle} SONRASI`,
        duration: durLabel,
        text,
        deltas
      };
      G.story.bridgeNote = `${completedArcTitle} sonrasında geçen ${durLabel.toLowerCase()} içinde ${G.name} daha olgun ve temkinli hale geldi.`;
      G.chronicle.unshift({
        turn: G.turn,
        time: `Yıl ${G.year} · ${seasonNow}`,
        title: `⏳ Zaman Atlaması (${durLabel})`,
        text,
        deltas
      });
      SoundFX.gong();
    }

    function addClue(title, desc) {
      if (!Array.isArray(G.clues)) G.clues = [];
      if (!G.clues.some(c => c.title === title)) {
        G.clues.push({ title, desc });
        showToast(`Yeni Sır / İpucu Keşfedildi: ${title}`, 'warn');
      }
    }

    const STORY_ARCS = [
      {
        id: 'crimson_seal',
        name: 'Bölüm I: Kızıl Mühürün Gölgesi',
        steps: [
          // STEP 1: Immediate Night Encounter (0 months — happens in minutes!)
          (loc, r) => ({
            title: 'Karanlık Gece ve Kırık Yeşim Mühür',
            threat: loc.danger,
            qiText: `Ortam Qi Yoğunluğu: ${loc.qiDensity}. ${loc.desc}`,
            body: [
              (() => {
                const oId = G.origin ? G.origin.id : 'sect_servant';
                const oathName = G.oath ? G.oath.name : 'Ölümsüzlük Arayışı';
                if (oId === 'fallen_noble') return `${G.name}, yıkılan soylu klanının küllerinden doğup "${oathName}" yeminiyle ${loc.name} gölgelerine ulaştı. Tam o gece, klanını yok edenlerin işaretini taşıyan ağır yaralı bir ulak önüne sendeleyip düştü!`;
                if (oId === 'sect_servant') return `Dış avluda hor görülen bir hizmetkar olarak geçirdiğin yılların ardından "${oathName}" yeminin seni gecenin sessizliğinde ${loc.name} sınırına getirdi. Birden ağır yaralı bir ulak yanındaki taş duvara yığıldı!`;
                if (oId === 'exiled_bloodline') return `Yasaklı kan hattının izini gizleyerek "${oathName}" yolunda yürürken ${loc.name} geçidinde ağır yaralı bir ulak yoluna çıktı; peşinde meşaleli iki siyah cüppeli avcı var!`;
                return `Fakir dağ köyünden çıkıp "${oathName}" yeminiyle adım attığın ${loc.name} patikasında, ağır yaralı bir ulak sendeleyerek yanındaki taş duvara yaslandı; geride iki siyah cüppeli takipçi yaklaşıyor!`;
              })(),
              `Ulağın avucunda kan kırmızısı bir yeşim mühür parlıyor. Seni görünce kesik nefesle fısıldıyor: "Bu mühür yeraltındaki gizli ruh damarını ve kadim bir sırrı açar... Beni saklarsan şifreyi sana veririm!"`
            ],
            choices: [
              {
                tag: 'Ahlaki / İtibar',
                tone: 'teal',
                text: 'Ulağı taş oyuğuna gizle, takipçileri yanlış patikaya yönlendir ve geçit şifresini öğren.',
                run: () => {
                  G.story.choice1 = 'saved_courier';
                  G.story.lastSummary = 'Yaralı ulağı kurtardın ve yeraltı geçit şifresini öğrendin.';
                  const hd = addHeartDemon(-4);
                  G.karma += 6;
                  addNpcRelation('Ulak Shen', 'Müttefik', 'Hayatını kurtardın; mührün şifresini sana verdi.', 30);
                  addClue('Kızıl Mühür Şifresi', 'Ulak Shen\'in verdiği bu mühür yalnızca bir damarı değil, Kayıp Ölümsüz Mezarının ilk kilidini gösteriyor.');
                  return {
                    text: 'Takipçileri ters yöne savuşturup ulağın hayatını kurtardın. Ulak Shen minnetle geçit şifresini ve mührü sana teslim etti.',
                    deltas: ['Anlık', 'Ulak Shen: Müttefik', `${hd}% İç İblis`, '+6 Karma']
                  };
                }
              },
              {
                tag: 'Temkinli / Hesapçı',
                tone: 'amber',
                text: 'Müdahale etme; gölgelerde kalıp takipçilerin ulağı yakalamasını izle ve gittikleri yeri gizlice takip et.',
                run: () => {
                  G.story.choice1 = 'tailed_shadows';
                  G.story.lastSummary = 'Takipçileri gizlice izleyerek yeraltı damarının girişini buldun.';
                  return {
                    text: 'Hiç riske girmeden karanlıkta bekledin. Siyah cüppeliler mührü alıp giderken arkalarından sessizce iz sürerek gizli geçidi tespit ettin.',
                    deltas: ['Anlık', 'Gizli Giriş Keşfedildi', 'Sıfır Risk']
                  };
                }
              },
              {
                tag: 'Riskli / Kazançlı',
                tone: 'rose',
                text: 'Takipçiler varmadan mührü ulağın elinden al; karşılığında bir sargı bırakıp hemen geçide doğru koş.',
                run: () => {
                  G.story.choice1 = 'seized_seal';
                  G.story.lastSummary = 'Kızıl Mührü doğrudan kendin alıp geçide yöneldin.';
                  const hd = addHeartDemon(4);
                  addNpcRelation('Ulak Shen', 'Şüpheci', 'Mührünü zorla aldın ama canını bağışladın.', -15);
                  return {
                    text: 'Kızıl Mührü elinden çekip aldın ve takipçiler yetişmeden geçit yönüne fırladın. Mühür artık sende.',
                    deltas: ['Anlık', 'Kızıl Mühür Alındı', `+${hd}% İç İblis`]
                  };
                }
              },
              {
                tag: 'Acımasız / Şeytani',
                tone: 'purple',
                text: 'Arkadaki izleri silmek için ulağı sessizce ortadan kaldır; mührü, kesesini ve hapını al.',
                run: () => {
                  G.story.choice1 = 'killed_courier';
                  G.story.lastSummary = 'Ulağı öldürüp mührü ve tüm eşyalarını yağmaladın.';
                  G.stonesLow += 24;
                  addInventory('qi_pill', 1);
                  G.karma -= 10;
                  const hd = addHeartDemon(12);
                  addNpcRelation('Kızıl Mühür Avcıları', 'Kan Davalı', 'Ulağın cesedindeki Qi izini takip ediyorlar.', -40);
                  return {
                    text: 'Tek hamlede işini bitirdin. Üzerinden Kızıl Mühür, 24 Alt Ruh Taşı ve 1 Qi Toplama Hapı çıktı. Ancak kan kokusu peşine takıldı.',
                    deltas: ['Anlık', '+24 Ruh Taşı', '+1 Qi Hapı', `+${hd}% İç İblis`, 'Yeni Kan Davalı']
                  };
                }
              }
            ]
          }),

          // STEP 2: Minutes/Hours Later at the Underground Passage (0 months!)
          (loc, r) => {
            const c1 = G.story.choice1;
            const bridge = c1 === 'saved_courier'
              ? 'Ulak Shen\'in verdiği şifre sayesinde siyah cüppelilerden önce gizli yeraltı geçidine girdin. Mühür taş kapıyı sessizce açtı.'
              : c1 === 'tailed_shadows'
                ? 'Siyah cüppelilerin peşinden kaya yarığına süzüldün. Kapıyı yeni açmışlar; içerideki ruh damarının başında bekliyorlar.'
                : c1 === 'killed_courier'
                  ? 'Aldığın Kızıl Mühürle yeraltı geçidine indin; ancak hemen arkandan siyah cüppelilerin ayak sesleri yankılanıyor.'
                  : 'Kızıl Mühürle yeraltı geçidini açtın; tam içeri adım attığında siyah cüppeli avcıların da geçidi bulduğunu fark ettin.';
            return {
              title: 'Yeraltı Damarı: Mühürlü Geçitte Karşılaşma',
              threat: 'Orta',
              qiText: 'Mağaranın ortasındaki ruh damarından saf buhar yükseliyor; duvarlardaki eski koruma rünleri hala aktif.',
              body: [
                bridge,
                `Mağaranın merkezinde parlayan bir ruh damarı, etrafında nadir şifalı otlar ve taş sunakta mühürlü bir hap kutusu var. Siyah cüppeli liderin sesi yankılanıyor: "İçerideki Atılım Hapı ve damar bizimdir!"`
              ],
              choices: [
                {
                  tag: 'Temkinli / Hesapçı',
                  tone: 'amber',
                  text: 'Duvardaki eski koruma rününü gizlice tetikleyip siyah cüppelileri oyala; o kargaşada kenardaki şifalı otları topla.',
                  run: () => {
                    G.story.choice2 = 'triggered_array';
                    G.story.lastSummary = 'Eski rünü tetikleyip rakipleri oyaladın ve şifalı otları topladın.';
                    addInventory('spirit_herb', 2);
                    return {
                      text: 'Koruma rünü parlayıp siyah cüppelilerin önünü kesti! Kargaşadan yararlanıp 2 adet Ruhani Kan Otunu topladın.',
                      deltas: ['Anlık', '+2 Ruhani Kan Otu', 'Rakipler Oyalandı']
                    };
                  }
                },
                {
                  tag: 'Riskli / Kazançlı',
                  tone: 'rose',
                  text: 'Önce sen fırlayıp taş sunaktaki mühürlü Atılım Hapı kutusunu kap!',
                  run: () => {
                    G.story.choice2 = 'rushed_center';
                    G.story.lastSummary = 'Sunaktaki Atılım Hapı kutusunu rakiplerin gözü önünde kaptın.';
                    if (getCombatPower() >= r.power * 0.9 || getAttr('cunning') >= 4 || rand(1, 100) <= 65) {
                      addInventory('bt_pill', 1);
                      return {
                        text: 'Hızla sunağa ulaşıp mühürlü kutuyu kaptın! İçinden değerli 1 Atılım Hapı çıktı.',
                        deltas: ['Anlık', '+1 Atılım Hapı', 'Yarasız Hamle']
                      };
                    } else {
                      G.health = clamp(G.health - 15, 0, 100);
                      addInventory('bt_pill', 1);
                      return {
                        text: 'Atılım Hapı kutusunu kaptın ama kaçarken siyah cüppeli liderin Qi darbesi sırtını sıyırdı.',
                        deltas: ['Anlık', '+1 Atılım Hapı', '-15% Sağlık']
                      };
                    }
                  }
                },
                {
                  tag: 'Kurnaz / Pazarlık',
                  tone: 'teal',
                  text: 'Siyah cüppeli lidere kan dökmeden damarı paylaşmayı teklif et: hap kutusu onların, damar taşları senin olsun.',
                  run: () => {
                    G.story.choice2 = 'truce';
                    G.story.lastSummary = 'Mühür avcılarıyla gergin bir paylaşım anlaşması yaptın.';
                    G.stonesLow += 20;
                    addNpcRelation('Kızıl Mühür Avcıları', 'Nötr / Tanıdık', 'Damarı kan dökmeden paylaştınız.', 15);
                    return {
                      text: 'Lider yaralı adamlarını riske atmak istemedi ve kabul etti. Damar duvarından 20 Alt Ruh Taşı söktün.',
                      deltas: ['Anlık', '+20 Alt Ruh Taşı', 'Ateşkes Kuruldu']
                    };
                  }
                },
                {
                  tag: 'Acımasız / Şeytani',
                  tone: 'purple',
                  text: 'Karanlıktan siyah cüppeli gözcüye ölümcül bir pusu kur ve diğerlerini paniğe sürükle.',
                  run: () => {
                    G.story.choice2 = 'ambushed_cult';
                    G.story.lastSummary = 'Mühür avcılarına karanlıktan kanlı bir pusu kurdun.';
                    G.stonesLow += 28;
                    G.soulEssence = (G.soulEssence || 0) + 1;
                    G.karma -= 8;
                    const hd = addHeartDemon(9);
                    return {
                      text: 'Gözcüyü sessizce indirdin; liderleri büyük bir tuzak sanıp geri çekildi. Düşen keseden 28 Ruh Taşı ve 1 Ruh Özü aldın.',
                      deltas: ['Anlık', '+28 Ruh Taşı', '+1 Ruh Özü', `+${hd}% İç İblis`]
                    };
                  }
                }
              ]
            };
          },

          // STEP 3: Immediate Climax (0 months -> followed by natural Chapter Timeskip!)
          (loc, r) => {
            const c2 = G.story.choice2;
            const climaxIntro = c2 === 'triggered_array'
              ? 'Tetiklediğin eski rün aşırı yüklendi! Mağaranın tavanı sarsılıyor ve kırılan ruh damarından yoğun bir saf Qi dalgası taşıyor.'
              : c2 === 'rushed_center'
                ? 'Atılım Hapını kapmanın ardından siyah cüppeliler çıkışa yöneldi; tam o anda çatışmanın sarsıntısıyla mağara tavanı çökmeye başladı!'
                : c2 === 'truce'
                  ? 'Damar taşlarını sökerken taban çatladı! Ruh damarı sızıntı yapıp patlamak üzere — herkes çıkışa koşuyor.'
                  : 'Kurduğun pusunun ardından mağaranın dengesi bozuldu; ruh damarı parçalanmak üzere!';
            return {
              title: 'Bölüm Doruğu: Çöken Damar ve Son Karar',
              threat: 'Yüksek',
              qiText: 'Parçalanan ruh damarından son kez çok yoğun saf Qi fışkırıyor. Saniyeler içinde tavan çökecek!',
              body: [
                climaxIntro,
                `Çıkış kapanmadan önce son bir hamlen var: taşan saf Qi'yi son ana kadar emmeye mi çalışacaksın, yoksa hemen güvenli çıkışa mı koşacaksın?`
              ],
              choices: [
                {
                  tag: 'Riskli / Kazançlı',
                  tone: 'rose',
                  text: 'Düşen taşların altında birkaç saniye daha kalıp fışkıran saf Qi dalgasını meridyenlerine çek!',
                  run: () => {
                    const qi = addQiProgress(32);
                    G.health = clamp(G.health - 12, 0, 100);
                    return {
                      text: 'Kaya parçaları omzunu sıyırırken saf Qi dalgasını içine çektin ve tavan kapanmadan son anda dışarı fırladın!',
                      deltas: ['Anlık', `+%${qi} Qi`, '-12% Sağlık', 'Bölüm I Tamamlandı']
                    };
                  }
                },
                {
                  tag: 'Temkinli / Hesapçı',
                  tone: 'amber',
                  text: 'Açgözlülük etme; elindeki ganimetle hemen yan tünelden yarasız çık.',
                  run: () => {
                    return {
                      text: 'Hiç çizik almadan yan tünelden temiz havaya çıktın. Ölümlü dünyada hayatta kalmak her ganimetten değerlidir.',
                      deltas: ['Anlık', 'Yarasız Çıkış', 'Bölüm I Tamamlandı']
                    };
                  }
                },
                {
                  tag: 'Ahlaki / İtibar',
                  tone: 'teal',
                  text: 'Düşen taşın altında sıkışan genç çırak Han Lin\'i çekip kurtararak birlikte dışarı koş.',
                  run: () => {
                    const hd = addHeartDemon(-6);
                    G.karma += 10;
                    addInventory('detox_pill', 1);
                    addNpcRelation('Çırak Han Lin', 'Müttefik', 'Çöken mağaradan hayatını kurtardın.', 35);
                    return {
                      text: 'Han Lin\'i sırtlayıp dışarı çıkardın. Minnetle sana yanında taşıdığı 1 Arındırıcı Yeşim Hapını verdi.',
                      deltas: ['Anlık', '+1 Arındırıcı Hap', 'Han Lin: Müttefik', `${hd}% İç İblis`, 'Bölüm I Tamamlandı']
                    };
                  }
                },
                {
                  tag: 'Acımasız / Şeytani',
                  tone: 'purple',
                  text: 'Çıkıştaki destek sütununu siyah cüppelilerin üstüne devirip yere düşen son keseyi kap.',
                  run: () => {
                    G.stonesLow += 35;
                    G.karma -= 12;
                    const hd = addHeartDemon(10);
                    return {
                      text: 'Toz bulutu ardında siyah cüppelileri gömüp yere düşen 35 Alt Ruh Taşıyla geceye karıştın.',
                      deltas: ['Anlık', '+35 Ruh Taşı', `+${hd}% İç İblis`, 'Bölüm I Tamamlandı']
                    };
                  }
                }
              ]
            };
          }
        ]
      },
      {
        id: 'night_banquet',
        name: 'Bölüm II: Kara Pazarın Zehirli Ziyafeti',
        steps: [
          (loc, r) => ({
            title: 'Gece Daveti: Maskeli Simyacının Çağrısı',
            threat: 'Orta',
            qiText: 'Tütsü ve şifalı bitki kokuları sokaklara yayılmış. Bölgedeki gelişimciler gizli açık artırmaya akın ediyor.',
            body: [
              `${G.story.bridgeNote || 'Geçen ayların ardından'} adın ${loc.name} çevresindeki gizli tezgahlara ulaştı. Kapına bırakılan siyah davetiyede Maskeli Simyacının nadir bir Atılım Hapı ve kadim bir teknik parşömeni sergileyeceği yazıyor.`,
              `Kapıda silahlı muhafızlar davetiyeleri kontrol ediyor. Ziyafet salonuna nasıl gireceksin?`
            ],
            choices: [
              {
                tag: 'Temkinli / Hesapçı',
                tone: 'amber',
                text: 'Yüzünü pelerinle gizleyip arka kapıdaki hizmetkar girişinden kimliğini belli etmeden sız.',
                run: () => {
                  G.story.choice1 = 'disguised';
                  return {
                    text: 'Kimseye görünmeden gölgeli balkona yerleştin; salondaki tüm çıkışları ve şüpheli hareketleri rahatça görüyorsun.',
                    deltas: ['Anlık', 'Gizli Konum', 'Sıfır Risk']
                  };
                }
              },
              {
                tag: 'Riskli / Kazançlı',
                tone: 'rose',
                text: 'Ön kapıdan davetiye ile özgüvenle gir ve masadaki simya tüccarlarıyla doğrudan tanış.',
                run: () => {
                  G.story.choice1 = 'bold_guest';
                  addNpcRelation('Usta Gu', 'Saygılı / Borçlu', 'Ziyafete doğrudan katılman dikkatini çekti.', 15);
                  return {
                    text: 'Özgüvenli duruşun Maskeli Simyacı Usta Gu\'nun dikkatini çekti; seni ön masalara davet etti.',
                    deltas: ['Anlık', 'Ön Masa Erişimi', 'Usta Gu ile Tanıştın']
                  };
                }
              },
              {
                tag: 'Kurnaz / Bilgi',
                tone: 'teal',
                text: 'Kapıdaki nöbetçiye 8 Alt Ruh Taşı rüşvet verip içeride kimlerin pusu kurduğunu öğren.',
                run: () => {
                  G.story.choice1 = 'bribed_guard';
                  const paid = Math.min(G.stonesLow, 8);
                  G.stonesLow -= paid;
                  return {
                    text: `Nöbetçi ${paid} Alt Ruh Taşı karşılığında fısıldadı: "Bu geceki şifalı çaya dokunma, birileri salona zehir karıştıracak!"`,
                    deltas: ['Anlık', `-${paid} Ruh Taşı`, 'Zehir İstihbaratı Alındı']
                  };
                }
              },
              {
                tag: 'Acımasız / Şeytani',
                tone: 'purple',
                text: 'Ara sokakta yalnız yürüyen zengin bir tüccar çırağını bayıltıp özel loca davetiyesini ve kesesini al.',
                run: () => {
                  G.story.choice1 = 'stolen_invite';
                  G.stonesLow += 30;
                  G.karma -= 10;
                  const hd = addHeartDemon(10);
                  addNpcRelation('Altın Terazi Loncası', 'Kan Davalı', 'Çıraklarını soyup davetiyesini çaldın.', -35);
                  return {
                    text: 'Üst loca davetiyesini ve 30 Alt Ruh Taşını alıp kimse fark etmeden salona girdin.',
                    deltas: ['Anlık', '+30 Ruh Taşı', 'Üst Loca', `+${hd}% İç İblis`]
                  };
                }
              }
            ]
          }),
          (loc, r) => {
            const c1 = G.story.choice1;
            const intro = c1 === 'bribed_guard'
              ? 'Nöbetçinin uyarısı doğru çıktı! Hizmetkarların dağıttığı ruhani çayın buharında soluk mor bir zehir parıltısı var.'
              : c1 === 'disguised'
                ? 'Gölgeli balkondan bakarken bir hizmetkarın gizlice çay ibriğine mor bir toz döktüğünü net biçimde gördün!'
                : 'Ziyafetin ortasında Maskeli Simyacı yeşim kutuyu kaldırdığı an ikram edilen çaydan keskin acı bir koku yükseldi — salona zehir karıştırılmış!';
            return {
              title: 'Zehirli Çay ve Açık Artırma Komplosu',
              threat: 'Orta-Yüksek',
              qiText: 'Salondaki gelişimcilerin Qi akışı gerildi; her an meşaleler sönüp kanlı bir yağma başlayabilir.',
              body: [
                intro,
                `Birkaç saniye içinde kaos kopacak. Bu anı nasıl değerlendireceksin?`
              ],
              choices: [
                {
                  tag: 'Ahlaki / İtibar',
                  tone: 'teal',
                  text: 'Maskeli Simyacıyı yüksek sesle veya işaretle uyararak zehir komplosunu boz!',
                  run: () => {
                    G.story.choice2 = 'warned_alchemist';
                    G.karma += 8;
                    addInventory('bt_pill', 1);
                    addNpcRelation('Usta Gu', 'Müttefik', 'Zehir komplosunu bozduğun için sana borçlu.', 30);
                  addClue('Kara Pazar İhanet Mektubu', 'Bölgedeki zehir komplosunun arkasında üst diyarlı gizemli bir klanın parmağı var.');
                    return {
                      text: 'Simyacı anında koruma kalkanını açtı! Komplocular kaçarken minnet nişanesi olarak sana 1 Atılım Hapı verdi.',
                      deltas: ['Anlık', '+1 Atılım Hapı', 'Usta Gu: Müttefik', '+8 Karma']
                    };
                  }
                },
                {
                  tag: 'Temkinli / Hesapçı',
                  tone: 'amber',
                  text: 'Çaya dokunma; karmaşa başlayınca yere düşen eşyalardan birini alıp çıkışa yaklaş.',
                  run: () => {
                    G.story.choice2 = 'waited_window';
                    addInventory('detox_pill', 1);
                    return {
                      text: 'Zehirden etkilenmedin ve panikleyen bir konuğun düşürdüğü 1 Arındırıcı Hapı sessizce cebine attın.',
                      deltas: ['Anlık', '+1 Arındırıcı Hap', 'Sıfır Hasar']
                    };
                  }
                },
                {
                  tag: 'Riskli / Kazançlı',
                  tone: 'rose',
                  text: 'Meşaleler söndüğü an doğrudan kürsüdeki kadim teknik parşömenini kap!',
                  run: () => {
                    G.story.choice2 = 'grabbed_scroll';
                    const msg = triggerEnlightenment('Kürsüden kaptığın kadim teknik parşömeni zihninde yeni bir kavrayış açtı!');
                    G.health = clamp(G.health - 10, 0, 100);
                    return {
                      text: msg,
                      deltas: ['Anlık', 'AYDINLANMA!', '-10% Sağlık']
                    };
                  }
                },
                {
                  tag: 'Acımasız / Şeytani',
                  tone: 'purple',
                  text: 'Zehirden başı dönen zengin bir tüccarın kesesini ve zehir şişesini karanlıkta al.',
                  run: () => {
                    G.story.choice2 = 'looted_poisoned';
                    G.stonesLow += 38;
                    addInventory('poison_vial', 1);
                    G.karma -= 8;
                    const hd = addHeartDemon(10);
                    return {
                      text: 'Karanlıkta 38 Alt Ruh Taşı ve 1 şişe Kara Akrep Zehri ele geçirdin.',
                      deltas: ['Anlık', '+38 Ruh Taşı', '+1 Kara Akrep Zehri', `+${hd}% İç İblis`]
                    };
                  }
                }
              ]
            };
          },
          (loc, r) => ({
            title: 'Bölüm Doruğu: Karanlık Salondan Çıkış',
            threat: 'Orta',
            qiText: 'Dışarıda muhafız boruları çalıyor; salonun formasyon kubbesi kapanmak üzere.',
            body: [
              `Ziyafet tamamen kaosa sürüklendi! ${G.story.choice2 === 'warned_alchemist' ? 'Maskeli Simyacı sana gizli bir yan kapı açtı ve Kılıç Yarıklı Vadi\'nin haritasını uzattı.' : 'Gelişimciler birbirine girerken çıkış kapıları kapanmaya başladı.'}`,
              `Elindekilerle geceden nasıl ayrılacaksın?`
            ],
            choices: [
              {
                tag: 'Temkinli / Hesapçı',
                tone: 'amber',
                text: 'Arka geçitten hızla uzaklaş; izini kaybettirip elindeki haritayı güvenceye al.',
                run: () => {
                  return {
                    text: 'Yarasız biçimde geceye karıştın. Artık Kılıç Yarıklı Kadim Kalıntı\'nın yerini biliyorsun.',
                    deltas: ['Anlık', 'Yarasız Kaçış', 'Bölüm II Tamamlandı']
                  };
                }
              },
              {
                tag: 'Riskli / Kazançlı',
                tone: 'rose',
                text: 'Çıkarken devrilen simya masasından 2 Ruhani Kan Otu ve 1 Qi Hapı daha kap!',
                run: () => {
                  addInventory('spirit_herb', 2);
                  addInventory('qi_pill', 1);
                  G.health = clamp(G.health - 10, 0, 100);
                  return {
                    text: 'Uçuşan Qi oklarının arasından sıyrılıp 2 Ruhani Kan Otu ve 1 Qi Hapıyla dışarı çıktın.',
                    deltas: ['Anlık', '+2 Ruhani Kan Otu', '+1 Qi Hapı', '-10% Sağlık', 'Bölüm II Tamamlandı']
                  };
                }
              },
              {
                tag: 'Kurnaz / Meslek',
                tone: 'teal',
                text: 'Kapanan kubbenin rün düğümünü çözerek çık ve formasyon tecrübesi kazan.',
                run: () => {
                  gainProfessionXp('formation', 45);
                  return {
                    text: 'Kubbenin zayıf noktasını ustaca çözdün; Tılsım & Formasyon ustalığın belirgin biçimde arttı.',
                    deltas: ['Anlık', 'Formasyon +45 XP', 'Bölüm II Tamamlandı']
                  };
                }
              },
              {
                tag: 'Acımasız / Şeytani',
                tone: 'purple',
                text: 'Çıkışta yolunu kesen açgözlü yağmacıyı indirip kesesini al.',
                run: () => {
                  G.stonesLow += 34;
                  G.soulEssence = (G.soulEssence || 0) + 1;
                  const hd = addHeartDemon(8);
                  return {
                    text: 'Yağmacıyı etkisiz hale getirip 34 Alt Ruh Taşı ve 1 Ruh Özü aldın.',
                    deltas: ['Anlık', '+34 Ruh Taşı', '+1 Ruh Özü', `+${hd}% İç İblis`, 'Bölüm II Tamamlandı']
                  };
                }
              }
            ]
          })
        ]
      },
      {
        id: 'sword_ruin',
        name: 'Bölüm III: Kılıç Yarıklı Kadim Kalıntı',
        steps: [
          (loc, r) => ({
            title: 'Kanlı Ay Tutulması ve Açılan Vadi',
            threat: 'Orta-Yüksek',
            qiText: 'Gökyüzünde kızıl bir hale oluştu; kayalardaki yüz yıllık kılıç yarıkları saf Qi ile titreşiyor.',
            body: [
              `Edindiğin harita seni sonunda Kılıç Yarıklı Vadi\'ye getirdi. Kanlı Ay yükselirken vadinin duvarındaki kadim taş kapı ağır bir gürültüyle aralandı.`,
              `Kapının önünde hem yalnız gezginler hem de klan öğrencileri bekliyor. İçeri nasıl gireceksin?`
            ],
            choices: [
              {
                tag: 'Temkinli / Hesapçı',
                tone: 'amber',
                text: 'Önden giren acelecilerin ilk tuzakları tetiklemesini bekle, sonra güvenle arkalarından ilerle.',
                run: () => {
                  G.story.choice1 = 'patient_entry';
                  return {
                    text: 'Öndekiler ok tuzağını tüketirken sen tek bir çizik almadan iç koridora ulaştın.',
                    deltas: ['Anlık', 'Tuzaktan Korundun']
                  };
                }
              },
              {
                tag: 'Riskli / Kazançlı',
                tone: 'rose',
                text: 'İlk dalgayla içeri fırlayıp girişteki el değmemiş şifalı otları ve formasyon diskini kap!',
                run: () => {
                  G.story.choice1 = 'first_wave';
                  addInventory('spirit_herb', 2);
                  addInventory('formation_disk', 1);
                  G.health = clamp(G.health - 10, 0, 100);
                  return {
                    text: 'Hafif bir çizik pahasına 2 Ruhani Kan Otu ve 1 Tuzak Formasyon Diski aldın.',
                    deltas: ['Anlık', '+2 Ruhani Kan Otu', '+1 Formasyon Diski', '-10% Sağlık']
                  };
                }
              },
              {
                tag: 'Ahlaki / İtibar',
                tone: 'teal',
                text: 'Girişteki iki yalnız gezginle geçici ittifak kurup tuzakları birlikte aş.',
                run: () => {
                  G.story.choice1 = 'allied_entry';
                  addNpcRelation('Gezgin Kardeşler', 'Müttefik', 'Kadim kalıntıda birlikte yürüdünüz.', 25);
                  return {
                    text: 'Birlikte hareket ederek taş tuzakları kolayca aştınız ve iç salona güvenle vardınız.',
                    deltas: ['Anlık', 'Gezgin Kardeşler: Müttefik']
                  };
                }
              },
              {
                tag: 'Acımasız / Şeytani',
                tone: 'purple',
                text: 'Giriş mührünün taşını bozup arkandan gelen rakipleri dışarıda bırak.',
                run: () => {
                  G.story.choice1 = 'sabotaged_gate';
                  G.stonesLow += 22;
                  G.karma -= 8;
                  const hd = addHeartDemon(9);
                  return {
                    text: 'Rakipler kapıda mahsur kaldı; koridor kenarındaki 22 Alt Ruh Taşını rahatça topladın.',
                    deltas: ['Anlık', '+22 Ruh Taşı', `+${hd}% İç İblis`]
                  };
                }
              }
            ]
          }),
          (loc, r) => ({
            title: 'İç Salon: Kadim Kılıç Steli ve Muhafız',
            threat: 'Yüksek',
            qiText: 'Salonun merkezindeki siyah taş anıt, havadaki tüm Qi\'yi bir girdap gibi çekiyor.',
            body: [
              `İç salona ulaştığında çatlak bir taş kukla muhafızın kılıç anıtını koruduğunu gördün. Anıtın dibinde Orta Sınıf Ruh Taşları ve kadim bir kılıç yazıtı parlıyor.`,
              `${G.story.choice1 === 'allied_entry' ? 'Müttefiklerin muhafızı oyalamaya hazır bekliyor.' : 'Muhafızın taş gözleri kırmızı bir ışıkla doğrudan sana döndü.'}`
            ],
            choices: [
              {
                tag: 'Riskli / Kazançlı',
                tone: 'rose',
                text: 'Muhafızın kılıç darbelerini savuştururken anıtın üzerindeki Dao Niyetini oku!',
                run: () => {
                  G.story.choice2 = 'studied_stele';
                  const msg = triggerEnlightenment('Taş muhafızın kılıç darbeleriyle anıttaki yazıt zihninde birleşti!');
                  G.laws.sword = Math.min(100, (G.laws.sword || 0) + 10);
                  addClue('Kırık Kılıç Yazıtı', 'Kadim anıttaki koordinatlar, yüksek aşamalıların bile bilmediği gizli bir mezara işaret ediyor.');
                  return {
                    text: msg,
                    deltas: ['Anlık', 'AYDINLANMA!', 'Kılıç Yasası +%10']
                  };
                }
              },
              {
                tag: 'Temkinli / Hesapçı',
                tone: 'amber',
                text: 'Muhafızla cepheden çarpışma; etrafından dolaşıp sırtındaki enerji çekirdeğini sök.',
                run: () => {
                  G.story.choice2 = 'disabled_golem';
                  addInventory('beast_core', 2);
                  G.stonesMid += 1;
                  return {
                    text: 'Kurnaz bir hamleyle kuklayı devre dışı bıraktın! 1 Orta Ruh Taşı ve 2 Çekirdek çıkardın.',
                    deltas: ['Anlık', '+1 Orta Ruh Taşı', '+2 Canavar Çekirdeği']
                  };
                }
              },
              {
                tag: 'Savaş / Güç',
                tone: 'teal',
                text: 'Tüm tekniğini yoğunlaştırıp muhafızı parçalayarak anıtın dibindeki Atılım Hapını al.',
                run: () => {
                  G.story.choice2 = 'smashed_golem';
                  G.stonesLow += 40;
                  addInventory('bt_pill', 1);
                  G.health = clamp(G.health - 14, 0, 100);
                  return {
                    text: 'Sert bir dövüşün ardından taş kukla dağıldı! 1 Atılım Hapı ve 40 Alt Ruh Taşı aldın.',
                    deltas: ['Anlık', '+1 Atılım Hapı', '+40 Ruh Taşı', '-14% Sağlık']
                  };
                }
              },
              {
                tag: 'Acımasız / Şeytani',
                tone: 'purple',
                text: 'Anıtın çatlağındaki karanlık kılıç Qi\'sini zorla meridyenlerine çek.',
                run: () => {
                  G.story.choice2 = 'drained_stele';
                  const qi = addQiProgress(36);
                  const hd = addHeartDemon(10);
                  return {
                    text: 'Keskin ve karanlık bir enerji damarlarına doldu; Qi ilerlemen hızla yükseldi.',
                    deltas: ['Anlık', `+%${qi} Qi`, `+${hd}% İç İblis`]
                  };
                }
              }
            ]
          }),
          (loc, r) => ({
            title: 'Bölüm Doruğu: Kalıntının Kapanışı',
            threat: 'Orta',
            qiText: 'Kanlı Ay bulutların ardına çekilirken kadim taş kapı ağır ağır kapanıyor.',
            body: [
              `Kılıç Yarıklı Kalıntı kapanmak üzere. Dışarı çıktığında çıkış patikasında seni bekleyen meraklı bakışlar ve fırsatçı bir rakip çırak görüyorsun.`
            ],
            choices: [
              {
                tag: 'Temkinli / Hesapçı',
                tone: 'amber',
                text: 'Kimseyle tartışmadan hızla vadiden ayrıl ve ganimetini güvenceye al.',
                run: () => {
                  return {
                    text: 'Soğukkanlılıkla vadiden ayrıldın; tüm ganimetin güvende.',
                    deltas: ['Anlık', 'Güvenli Çıkış', 'Bölüm III Tamamlandı']
                  };
                }
              },
              {
                tag: 'Riskli / Kazançlı',
                tone: 'rose',
                text: 'Yolunu kesmeye kalkan rakip çırağa yeni kazandığın auranı gösterip haraç al!',
                run: () => {
                  G.stonesLow += 42;
                  return {
                    text: 'Kalıntıdan sağ çıkan keskin auranı gören rakip tek hamlede geri çekilip 42 Ruh Taşını bıraktı.',
                    deltas: ['Anlık', '+42 Ruh Taşı', 'Bölüm III Tamamlandı']
                  };
                }
              },
              {
                tag: 'Ahlaki / İtibar',
                tone: 'teal',
                text: 'Çıkışta yaralanmış bir gezgine yardım edip birlikte güvenli yola in.',
                run: () => {
                  const hd = addHeartDemon(-8);
                  G.karma += 8;
                  return {
                    text: 'İtibarın yükseldi, zihnindeki karanlık bulutlar dağıldı.',
                    deltas: ['Anlık', `${hd}% İç İblis`, '+8 Karma', 'Bölüm III Tamamlandı']
                  };
                }
              },
              {
                tag: 'Acımasız / Şeytani',
                tone: 'purple',
                text: 'Kapanan kapının son sis enerjisini boş tılsımlarına hapsedip karanlığa süzül.',
                run: () => {
                  addInventory('talisman_mist', 2);
                  return {
                    text: 'İki adet güçlü Karanlık Sis Tılsımı mühürledin ve kalıntıdan gölge gibi ayrıldın.',
                    deltas: ['Anlık', '+2 Sis Tılsımı', 'Bölüm III Tamamlandı']
                  };
                }
              }
            ]
          })
        ]
      },
      {
        id: 'blood_feud',
        name: 'Bölüm IV: Eski Hesaplar ve Göklerin Sınavı',
        steps: [
          (loc, r) => {
            const enemy = G.npcs.find(n => (n.affinity || 0) <= -20 && !n.dead) || G.npcs[0] || { name: 'Gölge Tarikatı Kıdemlisi' };
            return {
              title: `Kaderin Dönüşü: ${enemy.name}`,
              threat: 'Yüksek',
              qiText: `Gökyüzü kurşun rengine büründü. ${loc.name} sınırında eski bir hesap yeniden açılıyor.`,
              body: [
                `"${enemy.name}" adını taşıyan rakibin adamları bölgede izini buldu ve bir pusu ağı ördü. Bu kez kaçmak yerine bu hesabı kapatma zamanı.`
              ],
              choices: [
                {
                  tag: 'Temkinli / Hesapçı',
                  tone: 'amber',
                  text: 'Önce rakibin kampını uzaktan gözetleyip savunma açığını ve nöbet düzenini çöz.',
                  run: () => {
                    G.story.choice1 = 'scouted_foe';
                    addInventory('poison_vial', 1);
                    return {
                      text: 'Tüm savunma düzenini çözdün ve kampa sızarken bulduğun 1 şişe zehri aldın.',
                      deltas: ['Anlık', '+1 Kara Akrep Zehri', 'Taktik Üstünlük']
                    };
                  }
                },
                {
                  tag: 'Ahlaki / İtibar',
                  tone: 'teal',
                  text: 'Mevcut müttefiklerinden destek isteyip birlikte cephe kur.',
                  run: () => {
                    G.story.choice1 = 'called_allies';
                    addInventory('blood_pill', 1);
                    return {
                      text: 'Eski bağların karşılık buldu; müttefiklerin sana destek ve 1 Kan Yenileme Hapı getirdi.',
                      deltas: ['Anlık', '+1 Kan Hapı', 'Müttefik Desteği']
                    };
                  }
                },
                {
                  tag: 'Riskli / Kazançlı',
                  tone: 'rose',
                  text: 'Gece yarısı rakibin ikmal çadırına baskın düzenleyip kaynaklarını ele geçir!',
                  run: () => {
                    G.story.choice1 = 'raided_supply';
                    G.stonesLow += 45;
                    addInventory('bt_pill', 1);
                    return {
                      text: 'İkmal çadırını dağıttın! 45 Alt Ruh Taşı ve 1 Atılım Hapı artık senin.',
                      deltas: ['Anlık', '+45 Ruh Taşı', '+1 Atılım Hapı']
                    };
                  }
                },
                {
                  tag: 'Acımasız / Şeytani',
                  tone: 'purple',
                  text: 'Rakibin adamları arasına sahte emir sızdırıp birbirine düşür.',
                  run: () => {
                    G.story.choice1 = 'sowed_chaos';
                    const hd = addHeartDemon(7);
                    return {
                      text: 'Kurnaz komplon kampı içten çökertti; tek damla kanın dökülmeden rakiplerin dağıldı.',
                      deltas: ['Anlık', 'Rakip Zayıfladı', `+${hd}% İç İblis`]
                    };
                  }
                }
              ]
            };
          },
          (loc, r) => ({
            title: 'Son Yüzleşme: Gölge Tepesinde Düello',
            threat: 'Yüksek',
            qiText: 'Rüzgar uluyor; iki gelişimcinin Qi baskısı tepedeki çam ağaçlarını eğiyor.',
            body: [
              `Hazırlıkların meyvesini verdi ve rakibinle Gölge Tepesi\'nde yüz yüze geldin. Bu düellonun sonucunu sen belirleyeceksin!`
            ],
            choices: [
              {
                tag: 'Riskli / Kazançlı',
                tone: 'rose',
                text: 'Tüm tekniklerini yoğunlaştırıp doğrudan kesin darbeyi indir!',
                run: () => {
                  G.story.choice2 = 'direct_victory';
                  G.stonesMid += 1;
                  G.stonesLow += 45;
                  return {
                    text: 'Rakibinin savunmasını parçalayıp kesin zafer kazandın! 1 Orta Ruh Taşı ve 45 Alt Ruh Taşı aldın.',
                    deltas: ['Anlık', '+1 Orta Ruh Taşı', '+45 Alt Ruh Taşı', 'Düello Zaferi']
                  };
                }
              },
              {
                tag: 'Kurnaz / Taktik',
                tone: 'amber',
                text: 'Tuzak ve tılsımlarla rakibini yorup hiç yara almadan silahsızlandır.',
                run: () => {
                  G.story.choice2 = 'tactical_victory';
                  G.stonesLow += 35;
                  addInventory('detox_pill', 1);
                  return {
                    text: 'Tek bir çizik almadan rakibini diz çöktürdün ve 35 Ruh Taşı ile 1 Arındırıcı Hap aldın.',
                    deltas: ['Anlık', '+35 Alt Ruh Taşı', '+1 Arındırıcı Hap', 'Yarasız Zafer']
                  };
                }
              },
              {
                tag: 'Ahlaki / İtibar',
                tone: 'teal',
                text: 'Rakibini yendikten sonra hayatını bağışla ve bölgeden çekilmesi için yemin ettir.',
                run: () => {
                  G.story.choice2 = 'spared_foe';
                  const hd = addHeartDemon(-12);
                  G.karma += 12;
                  G.npcs.forEach(n => { if ((n.affinity || 0) <= -40) { n.affinity = 0; n.status = getRelationMeta(0).label; } });
                  return {
                    text: 'Merhametin ve gücün karşısında kan davası kapandı. Zihnindeki İç İblisler büyük ölçüde dağıldı.',
                    deltas: ['Anlık', `${hd}% İç İblis`, '+12 Karma', 'Kan Davası Kapandı']
                  };
                }
              },
              {
                tag: 'Acımasız / Şeytani',
                tone: 'purple',
                text: 'Hiçbir intikam kıvılcımı bırakma; rakibini ortadan kaldırıp tüm hazinesine el koy.',
                run: () => {
                  G.story.choice2 = 'crushed_foe';
                  G.stonesMid += 2;
                  G.soulEssence = (G.soulEssence || 0) + 1;
                  G.karma -= 15;
                  const hd = addHeartDemon(12);
                  G.npcs.forEach(n => { if ((n.affinity || 0) <= -40) { n.dead = true; n.status = 'Öldü'; } });
                  return {
                    text: 'Bölgede artık adını anan herkes titreyecek. 2 Orta Ruh Taşı ve 1 Ruh Özü elde ettin.',
                    deltas: ['Anlık', '+2 Orta Ruh Taşı', '+1 Ruh Özü', `+${hd}% İç İblis`]
                  };
                }
              }
            ]
          }),
          (loc, r) => ({
            title: 'Bölüm Doruğu: Yeni Bir Çağın Eşiğinde',
            threat: 'Düşük',
            qiText: 'Fırtına dindi; gökyüzünden süzülen berrak Qi yeni bir dönemi müjdeliyor.',
            body: [
              `Gölge Tepesi\'ndeki yüzleşmenin ardından ${loc.name} semalarında yeni bir denge kuruldu. Bir sonraki büyük döneme geçmeden önce bu sakin haftaları nasıl değerlendireceksin?`
            ],
            choices: [
              {
                tag: 'Gelişim / İnziva',
                tone: 'teal',
                text: 'Sakin bir mağarada 3 ay meditasyon yaparak yaralarını kapat ve Qi biriktir.',
                run: () => {
                  advanceTime(3);
                  const qi = addQiProgress(34);
                  G.health = 100;
                  return {
                    text: 'Üç aylık huzurlu inziva seni bir sonraki atılıma hazırladı ve sağlığını yeniledi.',
                    deltas: ['+3 Ay', `+%${qi} Qi`, 'Sağlık %100', 'Bölüm IV Tamamlandı']
                  };
                }
              },
              {
                tag: 'Meslek / Üretim',
                tone: 'amber',
                text: '2 ay atölyede çalışarak ana yan mesleğinde ustalaş.',
                run: () => {
                  advanceTime(2);
                  gainProfessionXp(G.profession.id, 75);
                  return {
                    text: 'İki aylık yoğun çalışmayla ana yan mesleğinde büyük bir sıçrama yaptın.',
                    deltas: ['+2 Ay', `${G.profession.name} +75 XP`, 'Bölüm IV Tamamlandı']
                  };
                }
              },
              {
                tag: 'Riskli / Keşif',
                tone: 'rose',
                text: 'Rakibin geride bıraktığı gizli haritayı takip edip saklı sandığı çıkar (1 Ay).',
                run: () => {
                  advanceTime(1);
                  G.stonesMid += 1;
                  addInventory('spirit_herb', 2);
                  return {
                    text: 'Harita seni gizli bir oyuğa götürdü; 1 Orta Ruh Taşı ve 2 Ruhani Kan Otu çıkardın.',
                    deltas: ['+1 Ay', '+1 Orta Ruh Taşı', '+2 Ruhani Kan Otu', 'Bölüm IV Tamamlandı']
                  };
                }
              },
              {
                tag: 'Dao Tefekkürü',
                tone: 'purple',
                text: '2 ay boyunca geçmiş savaşlarını süzüp Dao anlayışını derinleştir.',
                run: () => {
                  advanceTime(2);
                  const hd = addHeartDemon(-10);
                  const msg = triggerEnlightenment('Geçmiş bölümlerin tüm dersleri zihninde berrak bir Dao kavrayışına dönüştü!');
                  return {
                    text: msg,
                    deltas: ['+2 Ay', 'AYDINLANMA!', `${hd}% İç İblis`, 'Bölüm IV Tamamlandı']
                  };
                }
              }
            ]
          })
        ]
      },
      // BÖLÜM V: PHILOSOPHY-BRANCHED CHAPTER (Doğru Yol / Şeytani Yol / Yalnız Gezgin)
      {
        id: 'philosophy_branch',
        name: 'Bölüm V: Yolların Ayrımı ve Gri İkilem',
        steps: [
          (loc, r) => {
            const pId = G.philosophy ? G.philosophy.id : 'loner';
            const title = pId === 'righteous'
              ? 'Doğru Yol Sınavı: Sınır Köyü ve İhanet'
              : pId === 'demonic'
                ? 'Şeytani Yol Sınavı: Kan İttifakının Çağrısı'
                : 'Yalnız Gezgin Sınavı: İki Tarikatın Arasında';
            const body = pId === 'righteous'
              ? [
                  `Gök Kılıcı ve Kızıl Sis arasındaki gerilim patladı. Sınır köyüne doğru ilerleyen zehirli bir canavar sürüsü görüyorsun; ancak aynı anda vadinin öbür ucunda sahipsiz bir kadim hazine ışığı yükseldi.`,
                  `Köyü kurtarırsan hazineyi rakipler kapacak; hazineye koşarsan masum köylüler katledilecek.`
                ]
              : pId === 'demonic'
                ? [
                    `Karanlık Ay Tarikatının gizli bir kıdemlisi seni gece yarısı kan sunağına çağırdı. Rakip bir tarikatın genç varisini pusuya düşürmüşler; varisi kurban ederlerse sana yüksek pay ve yasaklı bir teknik vadediyorlar.`,
                    `Ancak varis sana dönüp fısıldıyor: "Beni serbest bırakırsan klanımın gizli hazine mührünü sana veririm!"`
                  ]
                : [
                    `İki rakip tarikat ${loc.name} vadisinde kanlı bir savaşa tutuştu. Savaş alanının ortasında iki tarafın da göz diktiği kadim bir yeşim sandık sahipsiz kaldı.`,
                    `Aynı anda yaralı bir tarikat öğrencisi sana sığınmak istiyor — onu korumak seni hedef haline getirecek.`
                  ];
            return {
              title,
              threat: 'Yüksek',
              qiText: 'Havadaki savaş ve ihanet havası zihni keskinleştiriyor. Bu kararın geri dönüşü yok.',
              body,
              choices: [
                {
                  tag: 'Gri İkilem / Fedakarlık',
                  tone: 'teal',
                  text: 'Kendi çıkarını feda edip zayıfı/köyü koru; bedelini sağlığın ve zamanınla öde.',
                  run: () => {
                    G.story.choice1 = 'sacrificed_gain';
                    G.health = clamp(G.health - 12, 5, 100);
                    G.karma += 18;
                    const hd = addHeartDemon(-10);
                    addClue('Halkın Kadim Emaneti', 'Kurtardığın yaşlı bir köylü sana nesillerdir saklanan kırık bir ölümsüzlük haritası parçası verdi.');
                    return {
                      text: 'Ganimeti geride bırakıp savunmasızları korudun. Yara aldın ama vicdanın berraklaştı ve gizli bir emanet kazandın.',
                      deltas: ['Anlık', '-12% Sağlık', '+18 Karma', `${hd}% İç İblis`, 'Yeni Sır']
                    };
                  }
                },
                {
                  tag: 'Riskli / Çıkarcı',
                  tone: 'rose',
                  text: 'Duygularını bastır; tüm odağını sahipsiz kadim hazineye/sandığa çevirip kap!',
                  run: () => {
                    G.story.choice1 = 'seized_treasure';
                    G.stonesMid += 1;
                    addInventory('bt_pill', 1);
                    G.karma -= 10;
                    const hd = addHeartDemon(9);
                    return {
                      text: 'Karanlık Dao acımasızdır. Çığlıklara kulaklarını tıkayıp 1 Orta Ruh Taşı ve 1 Atılım Hapını alarak uzaklaştın.',
                      deltas: ['Anlık', '+1 Orta Ruh Taşı', '+1 Atılım Hapı', '-10 Karma', `+${hd}% İç İblis`]
                    };
                  }
                },
                {
                  tag: 'Temkinli / Hesapçı',
                  tone: 'amber',
                  text: 'İki tarafın da birbirini tüketmesini bekle; savaş bittikten sonra bilgi ve kalan malzemeleri topla.',
                  run: () => {
                    G.story.choice1 = 'waited_battle';
                    addInventory('spirit_herb', 2);
                    G.stonesLow += 26;
                    addClue('Savaş Meydanı Mührü', 'Ölen bir kıdemlinin cüppesinden üst diyar tarikatlarının gizli planı çıktı.');
                    return {
                      text: 'Sabırla bekledin. Savaş alanı sessizleşince 26 Alt Ruh Taşı, 2 Ruhani Kan Otu ve gizli bir mühür topladın.',
                      deltas: ['Anlık', '+26 Ruh Taşı', '+2 Kan Otu', 'Yeni Sır']
                    };
                  }
                },
                {
                  tag: 'Acımasız / Şeytani',
                  tone: 'purple',
                  text: 'İki tarafı da arkadan vurup kaosu büyüt; en güçlü yaralının ruh özünü mühürle!',
                  run: () => {
                    G.story.choice1 = 'betrayed_all';
                    G.soulEssence = (G.soulEssence || 0) + 2;
                    G.stonesLow += 45;
                    G.karma -= 18;
                    const hd = addHeartDemon(14);
                    return {
                      text: 'Karanlıkta iki cepheyi de sarstın! 2 Ruh Özü ve 45 Alt Ruh Taşıyla savaş alanından ayrıldın.',
                      deltas: ['Anlık', '+2 Ruh Özü', '+45 Ruh Taşı', '-18 Karma', `+${hd}% İç İblis`]
                    };
                  }
                }
              ]
            };
          },
          (loc, r) => ({
            title: 'Bölüm V Doruğu: Büyük Yeminin Yankısı',
            threat: 'Yüksek',
            qiText: `Gökyüzünde şimşekler çakıyor. Kalbindeki "${G.oath ? G.oath.name : 'Ölümsüzlük'}" yemini seni bir sonraki büyük kapıya çağırıyor.`,
            body: [
              `Az önceki kararın tüm bölgede hızla duyuldu. Artık ne eski acemi çıraksın ne de görmezden gelinebilecek bir gezgin.`,
              `Karşında yükselen kadim kulede, kendi yolunu mühürleyecek bir karar anı bekliyor.`
            ],
            choices: [
              {
                tag: 'Yemin / Dao Niyeti',
                tone: 'teal',
                text: 'Kendi Büyük Yeminini haykırarak kulenin kadim Dao steline ruhunu bağla!',
                run: () => {
                  const msg = triggerEnlightenment(`"${G.oath ? G.oath.name : 'Dao'}" yeminin kulenin enerjisiyle yankılandı!`);
                  return { text: msg, deltas: ['Anlık', 'AYDINLANMA!', 'Bölüm V Tamamlandı'] };
                }
              },
              {
                tag: 'Riskli / Kazançlı',
                tone: 'rose',
                text: 'Kulenin kilitli hazine odasını zorla açıp kadim kaynakları al.',
                run: () => {
                  G.stonesMid += 2;
                  G.health = clamp(G.health - 12, 5, 100);
                  return { text: 'Koruma rününü göğüsleyip 2 Orta Sınıf Ruh Taşı çıkardın!', deltas: ['Anlık', '+2 Orta Ruh Taşı', '-12% Sağlık', 'Bölüm V Tamamlandı'] };
                }
              },
              {
                tag: 'Temkinli / İnziva',
                tone: 'amber',
                text: 'Kulenin sakin üst katında 3 ay boyunca tüm tecrübelerini sindir.',
                run: () => {
                  advanceTime(3);
                  const qi = addQiProgress(36);
                  return { text: 'Üç aylık derin dinginlik seni yeni aşamaya çok yaklaştırdı.', deltas: ['+3 Ay', `+%${qi} Qi`, 'Bölüm V Tamamlandı'] };
                }
              },
              {
                tag: 'Acımasız / Güç',
                tone: 'purple',
                text: 'Kulenin koruyucu ruhunu zorla bastırıp yasaklı enerjiyi em.',
                run: () => {
                  const qi = addQiProgress(40);
                  const hd = addHeartDemon(10);
                  return { text: 'Koruyucu ruhu ezip yoğun karanlık enerjiyi içine çektin.', deltas: ['Anlık', `+%${qi} Qi`, `+${hd}% İç İblis`, 'Bölüm V Tamamlandı'] };
                }
              }
            ]
          })
        ]
      },
      // BÖLÜM VI: HIGH-REALM EPIC ARC (Diyar Hükümdarı & Kadim Canavar Lordu)
      {
        id: 'realm_overlord',
        name: 'Bölüm VI: Diyar Hükümdarı ve Kadim Felaket',
        steps: [
          (loc, r) => ({
            title: 'Gökyüzü Yarılıyor: Kadim Canavar Lordu Uyandı',
            threat: 'Ölümcül',
            qiText: 'Bütün diyar titriyor; bin yıldır uyuyan bir Kadim Canavar Lordu mührünü kırdı.',
            body: [
              `${loc.name} ufuklarında kara bulutlar toplandı. Bölge tarikatları panik içinde savunma hattı kurarken, canavar lordunun ininde efsanevi bir ölümsüzlük meyvesinin olgunlaştığı fısıldanıyor.`,
              `Bu felakette hangi rolü üstleneceksin?`
            ],
            choices: [
              {
                tag: 'Kahraman / Savunma',
                tone: 'teal',
                text: 'Ön safta yer al ve diyar ustalarıyla birlikte canavar lordunu püskürt!',
                run: () => {
                  G.karma += 20;
                  G.stonesMid += 2;
                  G.health = clamp(G.health - 15, 5, 100);
                  if (!G.titles.includes('Diyar Koruyucusu')) G.titles.push('Diyar Koruyucusu');
                  return {
                    text: 'Canavar lordunu geri püskürttünüz! Adın tüm diyarda "Diyar Koruyucusu" olarak yankılandı.',
                    deltas: ['Anlık', '+2 Orta Ruh Taşı', '+20 Karma', 'Ünvan: Diyar Koruyucusu', '-15% Sağlık']
                  };
                }
              },
              {
                tag: 'Kurnaz / Sızma',
                tone: 'amber',
                text: 'Herkes cephede savaşırken sen gizlice canavar lordunun inine sızıp ölümsüz meyveyi çal!',
                run: () => {
                  const qi = addQiProgress(45);
                  addInventory('bt_pill', 1);
                  return {
                    text: 'Kimse fark etmeden inin kalbindeki ruhani meyveyi yedin ve 1 Atılım Hapı buldun!',
                    deltas: ['Anlık', `+%${qi} Qi`, '+1 Atılım Hapı', 'Sessiz Zafer']
                  };
                }
              },
              {
                tag: 'Riskli / Savaş',
                tone: 'rose',
                text: 'Canavar lordunun düşen kan özünü ve kadim çekirdeğini doğrudan savaşın ortasından kap!',
                run: () => {
                  addInventory('beast_core', 3);
                  G.bloodline.purity = Math.min(100, (G.bloodline.purity || 10) + 15);
                  G.health = clamp(G.health - 14, 5, 100);
                  return {
                    text: 'Kadim canavar kanı kendi kan hattını uyandırdı (+%15 Saflık) ve 3 Canavar Çekirdeği aldın!',
                    deltas: ['Anlık', 'Kan Hattı +%15', '+3 Çekirdek', '-14% Sağlık']
                  };
                }
              },
              {
                tag: 'Acımasız / Şeytani',
                tone: 'purple',
                text: 'Savaşta düşen üst aşama ustaların ruh özlerini toplayıp kendi karanlık gücünü besle.',
                run: () => {
                  G.soulEssence = (G.soulEssence || 0) + 3;
                  G.stonesMid += 1;
                  G.karma -= 20;
                  const hd = addHeartDemon(14);
                  return {
                    text: 'Savaş alanının karanlık ganimetini topladın: +3 Ruh Özü ve 1 Orta Ruh Taşı.',
                    deltas: ['Anlık', '+3 Ruh Özü', '+1 Orta Ruh Taşı', `+${hd}% İç İblis`]
                  };
                }
              }
            ]
          }),
          (loc, r) => ({
            title: 'Bölüm VI Doruğu: Gök Kapısına Doğru',
            threat: 'Orta',
            qiText: 'Kadim fırtına dindi. Gökyüzünde uzanan yıldız yolu seni daha büyük diyarlara çağırıyor.',
            body: [
              `Büyük felaket geride kaldı. Artık bu diyarı şekillendiren güçlü figürlerden birisin. Bir sonraki uzun zaman atlamasına girmeden önce mirasını nasıl pekiştireceksin?`
            ],
            choices: [
              {
                tag: 'Dao Kavrayışı',
                tone: 'teal',
                text: 'Yıldızların altında oturup Doğa Yasalarını incele (2 Ay).',
                run: () => {
                  advanceTime(2);
                  G.laws.space = Math.min(100, (G.laws.space || 0) + 15);
                  const qi = addQiProgress(28);
                  return { text: 'Uzay Yasasında derin bir sıçrama yaptın (+%15) ve Qi biriktirdin.', deltas: ['+2 Ay', 'Uzay Yasası +%15', `+%${qi} Qi`, 'Bölüm VI Tamamlandı'] };
                }
              },
              {
                tag: 'Servet / Hazine',
                tone: 'amber',
                text: 'Savaş sonrası enkazdan yüksek kaliteli ruh taşlarını ve şifalı otları topla.',
                run: () => {
                  G.stonesMid += 2;
                  addInventory('spirit_herb', 2);
                  return { text: 'Kesen ve çantan yeni büyük yolculuğa tamamen hazır.', deltas: ['Anlık', '+2 Orta Ruh Taşı', '+2 Kan Otu', 'Bölüm VI Tamamlandı'] };
                }
              },
              {
                tag: 'Zihin Arınması',
                tone: 'purple',
                text: 'Savaşın tüm kanlı anılarını zihninden arındırıp İç İblislerini bastır (2 Ay).',
                run: () => {
                  advanceTime(2);
                  const hd = addHeartDemon(-20);
                  G.health = 100;
                  return { text: 'Zihnin ve bedenin tamamen yenilendi.', deltas: ['+2 Ay', `${hd}% İç İblis`, 'Sağlık %100', 'Bölüm VI Tamamlandı'] };
                }
              },
              {
                tag: 'Ölümsüzlük Yemini',
                tone: 'rose',
                text: 'Gök Kapısına doğru yeni bir çağ başlat!',
                run: () => {
                  const msg = triggerEnlightenment('Göklerin enginliği karşısında ruhun yeni bir seviyeye uyandı!');
                  return { text: msg, deltas: ['Anlık', 'AYDINLANMA!', 'Bölüm VI Tamamlandı'] };
                }
              }
            ]
          })
        ]
      }
    ];

    // Add Kitap VII (Lost Immortal Tomb & Betrayal) and Kitap VIII (Heaven's Gate Multi-Ending Finale) to STORY_ARCS
    STORY_ARCS.push(
      {
        id: 'immortal_tomb',
        name: 'Bölüm VII: Kayıp Ölümsüz Mezarı ve Büyük İhanet',
        steps: [
          (loc, r) => ({
            title: 'Mühürlerin Birleşimi: Yeraltı Yıldız Kapısı',
            threat: 'Yüksek',
            qiText: 'Kadim taş kapıdaki yedi yıldız mührü, cebindeki Kızıl Mühür parçasıyla rezonansa giriyor.',
            body: [
              `Yıllardır topladığın izler seni sonunda efsanelerde adı fısıldanan Kayıp Ölümsüz Mezarının önüne getirdi. Kapı açıldığı an, uzun süredir sessiz kalan büyük tarikat elçilerinin de arkandan yetiştiğini fark ettin.`,
              `İçerideki Ölümsüz Mirası yalnızca bir kişi alabilir — ve herkesin eli kılıcında.`
            ],
            choices: [
              {
                tag: 'Kurnaz / Öncü',
                tone: 'amber',
                text: 'Kapıdaki yıldız mührünü yarım açıp dar aralıktan tek başına içeri süzül ve kapıyı arkandan kilitle!',
                run: () => {
                  G.story.choice1 = 'locked_out_rivals';
                  return { text: 'Rakipler dışarıda kapıyı zorlarken sen mezarın ilk salonuna tek başına ulaştın.', deltas: ['Anlık', 'Öncelik Kazanıldı'] };
                }
              },
              {
                tag: 'Ahlaki / İttifak',
                tone: 'teal',
                text: 'Güvendiğin müttefiklerinle (veya Prenses Lin Xue ile) omuz omuza içeri girip tuzakları paylaş.',
                run: () => {
                  G.story.choice1 = 'allied_tomb';
                  addNpcRelation('Prenses Lin Xue', 'Müttefik', 'Ölümsüz Mezarında sırt sırta yürüdünüz.', 20);
                  return { text: 'Güvenilir bir ittifakla mezarın koruma koridorlarını yarasız aştınız.', deltas: ['Anlık', 'Prenses Lin Xue +20'] };
                }
              },
              {
                tag: 'Riskli / Güç',
                tone: 'rose',
                text: 'Kapıdaki en kibirli rakip elçiye hemen meydan oku ve gözdağı vererek içeri ilk sen gir!',
                run: () => {
                  G.story.choice1 = 'intimidated_rivals';
                  G.stonesMid += 1;
                  G.health = clamp(G.health - 10, 5, 100);
                  return { text: 'Keskin auranla rakip elçiyi geri püskürttün ve düşürdüğü 1 Orta Ruh Taşını aldın.', deltas: ['Anlık', '+1 Orta Ruh Taşı', '-10% Sağlık'] };
                }
              },
              {
                tag: 'Acımasız / Şeytani',
                tone: 'purple',
                text: 'Girişteki zehirli sis tuzağını rakiplerin üstüne yönlendirip kaosta içeri dal.',
                run: () => {
                  G.story.choice1 = 'poisoned_entry';
                  G.soulEssence = (G.soulEssence || 0) + 2;
                  G.karma -= 15;
                  const hd = addHeartDemon(10);
                  return { text: 'Rakipler sisin içinde birbirine girerken sen 2 Ruh Özüyle mezarın kalbine indin.', deltas: ['Anlık', '+2 Ruh Özü', `-15 Karma`, `+${hd}% İç İblis`] };
                }
              }
            ]
          }),
          (loc, r) => ({
            title: 'Bölüm VII Doruğu: Kadim Ruhun Sınavı',
            threat: 'Ölümcül',
            qiText: 'Mezarın kalbindeki yeşim tahtta şeffaf bir Ölümsüz Ruh yankısı oturuyor.',
            body: [
              `Kadim Ölümsüzün ruh yankısı gözlerini sana dikti: "Ölümlü yolcu... Güç için neyi feda ettin, neyi korudun? Mirasımı hak edip etmediğini şimdi göreceğim."`,
              `Önünde üç kutsal emanet parlıyor: Zaman/Uzay Yasası Yazıtı, Kadim Atılım İksiri ve Kırık Gök Mührünün son parçası.`
            ],
            choices: [
              {
                tag: 'Dao Mirası',
                tone: 'teal',
                text: 'Zaman ve Uzay Yasası Yazıtını seç; göklerin sırrını ruh denizine kazı!',
                run: () => {
                  G.laws.time = Math.min(100, (G.laws.time || 0) + 20);
                  G.laws.space = Math.min(100, (G.laws.space || 0) + 20);
                  const msg = triggerEnlightenment('Ölümsüzün Zaman ve Uzay yazıtı zihninde gökleri araladı!');
                  return { text: msg, deltas: ['Anlık', 'Zaman & Uzay +%20', 'AYDINLANMA!', 'Bölüm VII Tamamlandı'] };
                }
              },
              {
                tag: 'Atılım / İksir',
                tone: 'amber',
                text: 'Kadim Atılım İksirini ve Orta Ruh Taşlarını seçerek aşama sıçramasına hazırlan.',
                run: () => {
                  addInventory('bt_pill', 2);
                  G.stonesMid += 2;
                  return { text: 'İki kadim Atılım Hapı ve 2 Orta Ruh Taşı kesene eklendi.', deltas: ['Anlık', '+2 Atılım Hapı', '+2 Orta Ruh Taşı', 'Bölüm VII Tamamlandı'] };
                }
              },
              {
                tag: 'Mühür / Güç',
                tone: 'rose',
                text: 'Kırık Gök Mührünün son parçasını al ve Gök Kapısı finaline hazırlan!',
                run: () => {
                  addClue('Kırık Gök Mührü (Tamamlandı)', 'Artık Gök Kapısını açacak anahtar elinde!');
                  const qi = addQiProgress(45);
                  return { text: 'Mühür parçaları avucunda tek bir altın ışığa dönüştü!', deltas: ['Anlık', 'Mühür Tamamlandı', `+%${qi} Qi`, 'Bölüm VII Tamamlandı'] };
                }
              },
              {
                tag: 'Acımasız / Sömürü',
                tone: 'purple',
                text: 'Kadim ruhun kalan tüm saf Qi özünü zorla emip gücüne kat!',
                run: () => {
                  const qi = addQiProgress(60);
                  G.karma -= 20;
                  const hd = addHeartDemon(14);
                  return { text: 'Kadim ruh öfkeyle dağılırken saf enerjisi damarlarını doldurdu.', deltas: ['Anlık', `+%${qi} Qi`, '-20 Karma', `+${hd}% İç İblis`, 'Bölüm VII Tamamlandı'] };
                }
              }
            ]
          })
        ]
      },
      {
        id: 'heavens_gate_finale',
        name: 'Bölüm VIII: Gök Kapısı ve Kaderin Hükmü (Final)',
        steps: [
          (loc, r) => ({
            title: 'Roman Doruğu: Gök Kapısında Son Hüküm',
            threat: 'Ölümcül',
            qiText: 'Bulutlar yarıldı. Dokuz Göğün kapısı önünde uzanıyor; tüm geçmişin, dostların ve düşmanların bu ana tanıklık ediyor.',
            body: [
              `${G.name} (${G.epithet || 'Yolcu'}), yıllar süren kanlı yolculuğun, ihanetlerin ve aydınlanmaların ardından nihayet Gök Kapısının eşiğindesin.`,
              `Kalbindeki "${G.oath ? G.oath.name : 'Ölümsüzlük'}" yemini son kez sınanıyor. Bu dünyanın efsanesini nasıl mühürleyeceksin?`
            ],
            choices: [
              {
                tag: 'Son I: Ölümsüz Yükseliş',
                tone: 'teal',
                text: 'Gök Kapısını parçalayıp Üst Ölümsüzlük Diyarına yüksel ve adını ebediyete yaz!',
                run: () => {
                  G.ascendedUpperRealm = true;
                  if (!G.titles.includes('Gök Kapısı Fatihi')) G.titles.push('Gök Kapısı Fatihi');
                  G.stonesHigh += 2;
                  const qi = addQiProgress(50);
                  return {
                    text: 'Altın ışıklar arasında Gök Kapısını aştın! Artık ölümlü kıtaların ötesinde efsanevi bir varlıksın (Yolculuğa Üst Diyarlarda devam edebilirsin).',
                    deltas: ['FİNAL I: ÖLÜMSÜZ YÜKSELİŞ', '+2 Üst Ruh Taşı', `+%${qi} Qi`, 'Ünvan: Gök Kapısı Fatihi']
                  };
                }
              },
              {
                tag: 'Son II: İblis İmparatorluğu',
                tone: 'purple',
                text: 'Göklerin kurallarını reddet; tüm diyarların korktuğu Karanlık Dao İmparatoru ol!',
                run: () => {
                  if (!G.titles.includes('Karanlık Dao İmparatoru')) G.titles.push('Karanlık Dao İmparatoru');
                  G.stonesHigh += 2;
                  G.soulEssence = (G.soulEssence || 0) + 5;
                  return {
                    text: 'Kızıl bulutlar altında tüm tarikatlar adına boyun eğdi. Karanlık Dao\'nun mutlak hakimi oldun!',
                    deltas: ['FİNAL II: İBLİS İMPARATORU', '+2 Üst Ruh Taşı', '+5 Ruh Özü']
                  };
                }
              },
              {
                tag: 'Son III: Göklerin Muhafızı',
                tone: 'amber',
                text: 'Ölümlü diyarda kalıp yeni bir altın çağ başlat; tarikatların ve klanların yüce koruyucusu ol.',
                run: () => {
                  if (!G.titles.includes('Diyarların Yüce Koruyucusu')) G.titles.push('Diyarların Yüce Koruyucusu');
                  G.karma += 40;
                  G.stonesMid += 5;
                  return {
                    text: 'Barış ve bilgelik çağını başlattın; adın bin yıl boyunca destanlarda anılacak.',
                    deltas: ['FİNAL III: YÜCE KORUYUCU', '+5 Orta Ruh Taşı', '+40 Karma']
                  };
                }
              },
              {
                tag: 'Son IV: Yalnız Ölümsüz Gezgin',
                tone: 'rose',
                text: 'Ne taht ne tarikat... Tüm bağları bırakıp uçsuz bucaksız yıldız denizine tek başına yelken aç.',
                run: () => {
                  if (!G.titles.includes('Yıldız Gezgini')) G.titles.push('Yıldız Gezgini');
                  const msg = triggerEnlightenment('Hiçbir zincire bağlı olmayan ruhun göklerle bütünleşti!');
                  return {
                    text: `${msg} Sonsuz evrende özgür bir gezgin olarak yeni ufuklara açıldın.`,
                    deltas: ['FİNAL IV: YILDIZ GEZGİNİ', 'AYDINLANMA!']
                  };
                }
              }
            ]
          })
        ]
      }
    );

    const SIDE_STORIES = [
      {
        id: 'lost_furnace',
        name: 'Yan: Kayıp Simya Ocağı',
        short: 'Kayıp Ocak',
        steps: [
          (loc) => ({
            title: 'Yan Hikaye I (1/2): Bataklıktaki Sönmeyen Alev',
            threat: 'Orta',
            qiText: 'Zehirli sisin ortasında zümrüt yeşili küçük bir alev titreşiyor.',
            body: [
              `Eski bir simyacının bataklığa gömülü bronz ocağını buldun. Ancak ocağın etrafını zehirli sarmaşıklar sarmış; yanlış bir adım ciğerlerini yakabilir.`
            ],
            choices: [
              { tag: 'Temkinli', tone: 'amber', text: 'Nefesini tutup uzun bir sopayla ocağın kapağını uzaktan aç.', run: () => { addInventory('detox_pill', 1); return { text: 'Zehirli duman dağıldıktan sonra içeriden 1 Arındırıcı Hap çıkardın.', deltas: ['Anlık', '+1 Arındırıcı Hap'] }; } },
              { tag: 'Riskli', tone: 'rose', text: 'Doğrudan zümrüt alevi şişeye hapsedip simya bilgini büyüt!', run: () => { gainProfessionXp('alchemy', 60); G.pillPoison = clamp(G.pillPoison + 6, 0, 100); return { text: 'Zümrüt alevini yakaladın! Simya ustalığın hızla yükseldi.', deltas: ['Anlık', 'Simya +60 XP', '+6% Hap Zehri'] }; } },
              { tag: 'Kurnaz', tone: 'teal', text: 'Sarmaşıkların dibindeki nadir Ruhani Kan Otlarını kesip al.', run: () => { addInventory('spirit_herb', 2); return { text: 'Hiç zehir solumadan 2 Ruhani Kan Otu topladın.', deltas: ['Anlık', '+2 Ruhani Kan Otu'] }; } },
              { tag: 'Acımasız', tone: 'purple', text: 'Ocağın zehirli tortusunu iki şişe Kara Akrep Zehrine dönüştür.', run: () => { addInventory('poison_vial', 2); return { text: 'İki şişe keskin zehir elde ettin.', deltas: ['Anlık', '+2 Kara Akrep Zehri'] }; } }
            ]
          }),
          (loc) => ({
            title: 'Yan Hikaye I (2/2): Ocağın Gerçek Sahibi',
            threat: 'Orta',
            qiText: 'Sislerin içinden çatlak porselen maskeli bir siluet belirdi: Usta Gu!',
            body: [
              `Usta Gu ocağın başında seni görünce duraksadı: "Yıllardır aradığım eski ocağımı bulmuşsun... Onu bana bırakırsan emeğini cömertçe öderim."`
            ],
            choices: [
              { tag: 'İşbirliği', tone: 'teal', text: 'Ocağı Usta Gu\'ya teslim et ve karşılığında Atılım Hapı ile dostluğunu al.', run: () => { addInventory('bt_pill', 1); addNpcRelation('Usta Gu', 'Müttefik', 'Kayıp ocağını ona geri verdin.', 25); return { text: 'Usta Gu memnuniyetle 1 Atılım Hapı verdi. Yan hikaye tamamlandı!', deltas: ['Anlık', '+1 Atılım Hapı', 'Usta Gu +25', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Pazarlık', tone: 'amber', text: 'Ocağı 40 Alt Ruh Taşı karşılığında sat.', run: () => { G.stonesLow += 40; return { text: 'Temiz bir ticaret yaptın: +40 Alt Ruh Taşı. Yan hikaye tamamlandı!', deltas: ['Anlık', '+40 Ruh Taşı', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Riskli', tone: 'rose', text: 'Ocağı kendine sakla; içindeki gizli hap tarifini çöz!', run: () => { gainProfessionXp('alchemy', 80); addInventory('qi_pill', 2); return { text: 'Usta Gu soğukça uzaklaştı ama 2 Qi Hapı ve gizli tarif senin oldu!', deltas: ['Anlık', 'Simya +80 XP', '+2 Qi Hapı', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Şeytani', tone: 'purple', text: 'Usta Gu\'ya sahte bir kopya verip gerçek ocağı gizle.', run: () => { G.stonesLow += 25; addInventory('spirit_herb', 2); addHeartDemon(6); return { text: 'Kurnazca hem 25 Taş hem de gerçek ocağın otlarını aldın.', deltas: ['Anlık', '+25 Ruh Taşı', '+2 Kan Otu', 'Yan Hikaye Bitti'] }; } }
            ]
          })
        ]
      },
      {
        id: 'ghost_caravan',
        name: 'Yan: Hayalet Kervan',
        short: 'Hayalet Kervan',
        steps: [
          (loc) => ({
            title: 'Yan Hikaye II (1/2): Sisli Geçitteki Sessiz Kervan',
            threat: 'Orta',
            qiText: 'Gece sisinde fenerleri mavi yanan, tek bir ayak sesi bile çıkarmayan bir kervan geçiyor.',
            body: [
              `Kervanın başındaki yaşlı muhafız yaralı; sandıklarından biri çatlamış ve içinden karanlık Yin Qi sızıyor. "Genç gelişimci, bu lanetli sandığı kasabaya ulaştırmamıza yardım et!"`
            ],
            choices: [
              { tag: 'Ahlaki', tone: 'teal', text: 'Kervana eşlik edip sandığın Yin mührünü kendi Qi\'nle sağlamlaştır.', run: () => { G.stonesLow += 30; G.karma += 10; return { text: 'Kervan güvenle geçti; muhafız minnetle 30 Alt Ruh Taşı ödedi.', deltas: ['Anlık', '+30 Ruh Taşı', '+10 Karma'] }; } },
              { tag: 'Temkinli', tone: 'amber', text: 'Sandığa dokunma; sadece uzaktan iz sürüp kervanın kime gittiğini öğren.', run: () => { addClue('Hayalet Kervan İzi', 'Kervan, Karanlık Ay Tarikatının gizli deposuna mal taşıyor.'); return { text: 'Önemli bir istihbarat elde ettin ve Sır Defterine işledin.', deltas: ['Anlık', 'Yeni Sır'] }; } },
              { tag: 'Riskli', tone: 'rose', text: 'Çatlak sandığın içindeki kadim Yin kristalini hızla incele!', run: () => { const qi = addQiProgress(24); G.health = clamp(G.health - 8, 5, 100); return { text: 'Soğuk Yin enerjisi elini yaktı ama Qi ilerlemeni hızlandırdı.', deltas: ['Anlık', `+%${qi} Qi`, '-8% Sağlık'] }; } },
              { tag: 'Acımasız', tone: 'purple', text: 'Kervanı pusuya düşürüp çatlak sandıktaki ganimeti al.', run: () => { G.stonesLow += 45; addHeartDemon(10); return { text: 'Kervanı dağıtıp 45 Alt Ruh Taşı aldın.', deltas: ['Anlık', '+45 Ruh Taşı', '+10 İç İblis'] }; } }
            ]
          }),
          (loc) => ({
            title: 'Yan Hikaye II (2/2): Lanetli Sandığın Sırrı',
            threat: 'Orta',
            qiText: 'Sandığın içinden eski bir ruhani harita ve bir tılsım çıktı.',
            body: [
              `Gece sona ererken Hayalet Kervanın sırrı çözüldü: sandık aslında eski bir formasyon ustasının mirasını taşıyormuş.`
            ],
            choices: [
              { tag: 'Formasyon', tone: 'teal', text: 'Ustanın formasyon şemasını inceleyip 1 Formasyon Diski al.', run: () => { addInventory('formation_disk', 1); gainProfessionXp('formation', 50); return { text: 'Formasyon bilgin gelişti ve 1 Disk kazandın. Yan hikaye tamamlandı!', deltas: ['Anlık', '+1 Formasyon Diski', 'Formasyon +50 XP', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Servet', tone: 'amber', text: 'Sandığın altın işlemeli taşlarını bozdurup 35 Alt Ruh Taşı al.', run: () => { G.stonesLow += 35; return { text: '35 Alt Ruh Taşıyla ayrıldın. Yan hikaye tamamlandı!', deltas: ['Anlık', '+35 Ruh Taşı', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Ruh Gücü', tone: 'purple', text: 'Sandıktaki Yin ruhunu mühürleyip +1 Ruh Özü elde et.', run: () => { G.soulEssence = (G.soulEssence || 0) + 1; return { text: 'Güçlü bir Ruh Özü mühürledin. Yan hikaye tamamlandı!', deltas: ['Anlık', '+1 Ruh Özü', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Arınma', tone: 'rose', text: 'Laneti tamamen yakıp yok et (+12 Karma, -8 İç İblis).', run: () => { G.karma += 12; addHeartDemon(-8); return { text: 'Bölgeyi büyük bir lanetten kurtardın. Yan hikaye tamamlandı!', deltas: ['Anlık', '+12 Karma', '-8% İç İblis', 'Yan Hikaye Bitti'] }; } }
            ]
          })
        ]
      },
      {
        id: 'sword_shadow',
        name: 'Yan: Yasaklı Kılıç Mirası',
        short: 'Kılıç Mirası',
        steps: [
          (loc) => ({
            title: 'Yan Hikaye III (1/2): Üç Rakip ve Tek Kılıç',
            threat: 'Yüksek',
            qiText: 'Kayanın ortasına saplı siyah bir kılıç keskin bir uğultu yayıyor.',
            body: [
              `Eski bir kılıç ustasının mezarında üç rakip çırak kılıcı çekmek için birbirini süzüyor. Kılıca ilk dokunan diğer ikisinin hedefi olacak.`
            ],
            choices: [
              { tag: 'Kurnaz', tone: 'amber', text: 'Önce diğerlerinin kılıcı çekmeye çalışıp yorulmasını bekle.', run: () => { G.laws.sword = Math.min(100, (G.laws.sword || 0) + 8); return { text: 'İki rakip birbirini yaralarken sen kılıcın kılıç niyetini uzaktan çözdün (+%8 Kılıç Yasası).', deltas: ['Anlık', 'Kılıç Yasası +%8'] }; } },
              { tag: 'Cesur', tone: 'rose', text: 'Öne çıkıp kılıcın kabzasını doğrudan kavra!', run: () => { const msg = triggerEnlightenment('Siyah kılıcın keskin niyeti bileğinden ruhuna aktı!'); return { text: msg, deltas: ['Anlık', 'AYDINLANMA!'] }; } },
              { tag: 'İttifak', tone: 'teal', text: 'Gök Kılıcı dahisi Shen Yan ile işbirliği yapıp diğer ikisini uzaklaştır.', run: () => { addNpcRelation('Shen Yan', 'Müttefik', 'Kılıç mirasında omuz omuza durdunuz.', 25); return { text: 'Shen Yan saygıyla kılıcını indirdi ve rakipleri geri püskürttünüz.', deltas: ['Anlık', 'Shen Yan +25'] }; } },
              { tag: 'Şeytani', tone: 'purple', text: 'Gizlice zehirli toz savurup üçünü de bayılt ve tüm keselerini topla.', run: () => { G.stonesLow += 42; addHeartDemon(10); return { text: 'Üç rakibin kesesinden 42 Alt Ruh Taşı aldın.', deltas: ['Anlık', '+42 Ruh Taşı', '+10 İç İblis'] }; } }
            ]
          }),
          (loc) => ({
            title: 'Yan Hikaye III (2/2): Kılıç Niyetinin Ödülü',
            threat: 'Orta',
            qiText: 'Kılıç parçalanıp saf bir kılıç özüne dönüştü.',
            body: [
              `Kadim siyah kılıç görevini tamamladı ve önünde iki yol bıraktı: saf kılıç özünü emmek veya kırık parçalarını dövme malzemesi olarak almak.`
            ],
            choices: [
              { tag: 'Kılıç Yasası', tone: 'teal', text: 'Saf kılıç özünü ruhuna çek (+%12 Kılıç Yasası, +20 Qi).', run: () => { G.laws.sword = Math.min(100, (G.laws.sword || 0) + 12); const qi = addQiProgress(20); return { text: 'Kılıç ustalığın yeni bir seviyeye çıktı. Yan hikaye tamamlandı!', deltas: ['Anlık', 'Kılıç Yasası +%12', `+%${qi} Qi`, 'Yan Hikaye Bitti'] }; } },
              { tag: 'Silah Dövme', tone: 'amber', text: 'Kırık gök demirini toplayıp Silah Dövme (+60 XP) ve 1 Ruh Kılıcı kazan.', run: () => { gainProfessionXp('forging', 60); addInventory('spirit_blade', 1); return { text: 'Sertleştirilmiş 1 Ruh Kılıcı elde ettin. Yan hikaye tamamlandı!', deltas: ['Anlık', '+1 Ruh Kılıcı', 'Dövme +60 XP', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Servet', tone: 'rose', text: 'Parçaları 45 Alt Ruh Taşına sat.', run: () => { G.stonesLow += 45; return { text: '45 Alt Ruh Taşı kazandın. Yan hikaye tamamlandı!', deltas: ['Anlık', '+45 Ruh Taşı', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Beden', tone: 'purple', text: 'Kılıç enerjisiyle bedenini sertleştir (+1 Beden Gelişimi).', run: () => { G.bodyLevel += 1; return { text: 'Beden Gelişimin 1 seviye arttı! Yan hikaye tamamlandı!', deltas: ['Anlık', 'Beden Gelişimi +1', 'Yan Hikaye Bitti'] }; } }
            ]
          })
        ]
      },
      {
        id: 'blood_cub',
        name: 'Yan: Kan Ayı Yavrusu',
        short: 'Canavar Yavrusu',
        steps: [
          (loc) => ({
            title: 'Yan Hikaye IV (1/2): Avcıların Elindeki Nadir Yavru',
            threat: 'Orta',
            qiText: 'Kafesteki küçük gümüş tilki yavrusundan nadir bir kadim kan hattı aurası yayılıyor.',
            body: [
              `Üç kaçak avcı, ormanda yakaladıkları nadir bir gümüş ruhani tilki yavrusunu satmaya götürüyor. Yavru yaralı ama gözlerinde zeka parlıyor.`
            ],
            choices: [
              { tag: 'Ahlaki / Kurtar', tone: 'teal', text: 'Avcılara 20 Alt Ruh Taşı ödeyip yavruyu satın al ve yaralarını sar.', run: () => { const c = Math.min(G.stonesLow, 20); G.stonesLow -= c; G.karma += 12; return { text: `Yavruyu ${c} Taşa kurtardın; elini yalayıp sana sadakatle bağlandı.`, deltas: ['Anlık', `-${c} Taş`, '+12 Karma'] }; } },
              { tag: 'Riskli / Savaş', tone: 'rose', text: 'Avcıları korkutup kaçır ve yavruyu bedelsiz kurtar!', run: () => { G.stonesLow += 15; G.health = clamp(G.health - 8, 5, 100); return { text: 'Kısa bir arbedenin ardından avcılar kaçtı; yavru güvende!', deltas: ['Anlık', '+15 Taş', '-8% Sağlık'] }; } },
              { tag: 'Kurnaz', tone: 'amber', text: 'Gece nöbetinde kafesin kilidini sessizce açıp yavruyu serbest bırak.', run: () => { G.karma += 8; addInventory('spirit_herb', 1); return { text: 'Yavru özgürlüğüne koşarken sana teşekkür olarak bir Ruhani Kan Otu getirdi.', deltas: ['Anlık', '+1 Kan Otu', '+8 Karma'] }; } },
              { tag: 'Acımasız', tone: 'purple', text: 'Avcıları indirip yavrunun nadir Canavar Çekirdeğini ve kan özünü al.', run: () => { addInventory('beast_core', 2); G.bloodline.purity = Math.min(100, (G.bloodline.purity || 10) + 10); G.karma -= 15; addHeartDemon(10); return { text: '2 Canavar Çekirdeği aldın ve kan hattın +%10 arındı.', deltas: ['Anlık', '+2 Çekirdek', 'Kan Hattı +%10', '+10 İç İblis'] }; } }
            ]
          }),
          (loc) => ({
            title: 'Yan Hikaye IV (2/2): Kadim Annenin Ödülü',
            threat: 'Düşük',
            qiText: 'Gümüş ışıklar arasında devasa bir Ruhani Tilki ağaçların arasından sana başını eğdi.',
            body: [
              `Ormanın kadim koruyucusu olan anne tilki izini buldu. Yavrusuna nasıl davrandığın kaderini belirleyecek!`
            ],
            choices: [
              { tag: 'Terbiye / Yoldaş', tone: 'teal', text: 'Canavar Terbiyesi (+60 XP) ve eğer yoldaşın yoksa Gümüş Tilki Yoldaş kazan!', run: () => { gainProfessionXp('taming', 60); if (!G.beast) G.beast = { name: 'Gümüş Ay Tilkisi', stageIdx: 0, xp: 35, power: 36 }; return { text: 'Kadim orman bağı kuruldu! Yan hikaye tamamlandı!', deltas: ['Anlık', 'Terbiye +60 XP', 'Yoldaş/Bağ', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Şifa', tone: 'amber', text: 'Anne tilkinin sunduğu kadim şifa çiyini iç (Sağlık %100, Hap Zehri %0).', run: () => { G.health = 100; G.pillPoison = 0; G.wounds = []; return { text: 'Tüm yaraların ve hap zehrin tamamen silindi. Yan hikaye tamamlandı!', deltas: ['Anlık', 'Sağlık %100', 'Zehir %0', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Hazine', tone: 'rose', text: 'Tilkinin gösterdiği gizli mağaradan 1 Orta Ruh Taşı al.', run: () => { G.stonesMid += 1; return { text: '1 Orta Sınıf Ruh Taşı elde ettin. Yan hikaye tamamlandı!', deltas: ['Anlık', '+1 Orta Ruh Taşı', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Qi', tone: 'purple', text: 'Gümüş ay ışığında 1 ay meditasyon yap (+%28 Qi).', run: () => { advanceTime(1); const qi = addQiProgress(28); return { text: 'Saf ay ışığı altında hızla Qi biriktirdin. Yan hikaye tamamlandı!', deltas: ['+1 Ay', `+%${qi} Qi`, 'Yan Hikaye Bitti'] }; } }
            ]
          })
        ]
      },
      {
        id: 'dragon_pearl_trial',
        name: 'Yan: Kadim Ejderha İncisi Sınavı',
        short: 'Ejderha Sınavı',
        steps: [
          (loc, r) => ({
            title: "Ejderha Uçurumu (1/2): Ejderha Leydisi Long Yan'ın Çağrısı",
            threat: 'Yüksek',
            qiText: 'Uçurumdan kadim ejderha baskısı yükseliyor; Ejderha Leydisi Long Yan yalnızca cesur olanları sınamakta.',
            body: [
              'Kızıl Ejderha Uçurumunun girişinde Ejderha Leydisi Long Yan altın pullu bir sunağın önünde duruyor. Kadim Ejderha İncisi dengesizleşmiş ve klan meclisi dışarıdan güçlü bir ortak arıyor.'
            ],
            choices: [
              { tag: 'Beden Sınavı', tone: 'rose', text: 'Ejderha baskısına göğüs gerip sunağa yaklaş (+1 Beden, Ejderha Soyu +15).', run: () => { ensureRaceState(); G.races.dragon_clan.relation = clamp(G.races.dragon_clan.relation + 15, -100, 100); G.bodyLevel += 1; addNpcRelation('Ejderha Leydisi Long Yan', 'Müttefik', 'Ejderha baskısına direndin.', 18); return { text: 'Long Yan dayanıklılığından etkilendi!', deltas: ['Anlık', 'Beden +1', 'Ejderha +15'] }; } },
              { tag: 'Diplomasi / Karizma', tone: 'teal', text: `Karizmanı (${getAttr('charisma')}) kullanarak Ejderha Meclisine stratejik işbirliği sun.`, run: () => { ensureRaceState(); G.races.dragon_clan.relation = clamp(G.races.dragon_clan.relation + 18, -100, 100); addNpcRelation('Ejderha Leydisi Long Yan', 'Saygılı', 'Stratejik işbirliği önerdin.', 15); return { text: 'Meclis sözlerine saygı duydu (+18 Ejderha İlişkisi).', deltas: ['Anlık', 'Ejderha +18'] }; } },
              { tag: 'Kılıç Yasası', tone: 'amber', text: 'Kılıç niyetinle uçurumun kadim ejderha yazıtını incele (+%10 Kılıç Yasası).', run: () => { G.laws.sword = Math.min(100, (G.laws.sword || 0) + 10); return { text: 'Ejderha pençesi izlerinden Kılıç Yasası (+%10) kavradın!', deltas: ['Anlık', 'Kılıç Yasası +%10'] }; } },
              { tag: 'Gizli Yağma', tone: 'purple', text: 'Dikkati dağıtıp kenardaki ejderha pulu parçasını al (+45 Taş, +8 İç İblis).', run: () => { G.stonesLow += 45; addHeartDemon(8); return { text: 'Sessizce 45 Alt Ruh Taşı değerinde ejderha pulu aldın.', deltas: ['Anlık', '+45 Taş', '+8 İç İblis'] }; } }
            ]
          }),
          (loc, r) => ({
            title: 'Ejderha Uçurumu (2/2): İncinin Mühürlenmesi',
            threat: 'Yüksek',
            qiText: 'Kadim Ejderha İncisi altın bir ışıkla parlıyor; sınavın ödülü önünde.',
            body: [
              'Ejderha Leydisi Long Yan ile birlikte incinin çalkantısını bastırdın. Klan meclisi sana özel bir ödül ve dostluk nişanı sunuyor.'
            ],
            choices: [
              { tag: 'Ejderha Hazinesi', tone: 'amber', text: 'Altın Ejder temalı seviyeli ekipman ve +20 Ejderha Soyu ilişkisi al!', run: () => { ensureRaceState(); G.races.dragon_clan.relation = clamp(G.races.dragon_clan.relation + 20, -100, 100); const eq = generateProceduralEquipment(clamp(Math.floor(G.realmIdx / 5) + 2, 2, 5)); eq.name = `Altın Ejder ${eq.name.split(' ').slice(-1)[0]}`; G.equipBag.push(eq); CHARACTER_KIN_ENGINE.autoIntroduceKin('Ejderha Leydisi Long Yan'); return { text: `Long Yan sana "${eq.name}" hediye etti! Yan hikaye tamamlandı!`, deltas: ['Anlık', `+1 ${eq.name}`, 'Ejderha +20', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Kan Hattı Özü', tone: 'rose', text: 'Ejderha kanı özünü em (Kan Hattı +%15, +1 Atılım Hapı).', run: () => { if (G.bloodline) G.bloodline.purity = Math.min(100, (G.bloodline.purity || 15) + 15); addInventory('bt_pill', 1); return { text: 'Ejderha özü damarlarında alevlendi! Yan hikaye tamamlandı!', deltas: ['Anlık', 'Kan Hattı +%15', '+1 Atılım Hapı', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Servet', tone: 'teal', text: 'Klan hazinesinden +1 Orta Ruh Taşı ve +40 Alt Taş kabul et.', run: () => { G.stonesMid += 1; G.stonesLow += 40; return { text: 'Büyük bir ödülle ayrıldın. Yan hikaye tamamlandı!', deltas: ['Anlık', '+1 Orta Taş', '+40 Alt Taş', 'Yan Hikaye Bitti'] }; } }
            ]
          })
        ]
      },
      {
        id: 'phoenix_rebirth_feast',
        name: 'Yan: Anka Yeniden Doğuş Şöleni',
        short: 'Anka Şöleni',
        steps: [
          (loc, r) => ({
            title: 'Anka Yuvası (1/2): Kızıl Tüy Töreni',
            threat: 'Orta',
            qiText: 'Alevli Vadi semalarında Anka alevleri dans ediyor; Anka Prensesi Feng Ling seni tören alanına davet etti.',
            body: [
              'Yüz yılda bir düzenlenen Anka Yeniden Doğuş Şöleninde Anka Prensesi Feng Ling ile karşılaştın. Kutsal Anka Ocağının alevi kısmen sönmüş ve töreni tamamlamak için güçlü bir dış yardım gerekiyor.'
            ],
            choices: [
              { tag: 'Ateş Yasası', tone: 'rose', text: 'Qi gücünle Anka Ocağını besle (+%12 Ateş Yasası, Anka Klanı +18).', run: () => { ensureRaceState(); G.races.phoenix_clan.relation = clamp(G.races.phoenix_clan.relation + 18, -100, 100); G.laws.fire = Math.min(100, (G.laws.fire || 0) + 12); addNpcRelation('Anka Prensesi Feng Ling', 'Müttefik', 'Anka Ocağını canlandırdın.', 20); return { text: 'Feng Ling gözlerinde sıcak bir parıltıyla teşekkür etti!', deltas: ['Anlık', 'Ateş Yasası +%12', 'Anka +18'] }; } },
              { tag: 'Simya Desteği', tone: 'teal', text: 'Simya bilginle kutsal alev iksirini dengele (Simya +55 XP, +2 Kan Otu).', run: () => { gainProfessionXp('alchemy', 55); addInventory('spirit_herb', 2); return { text: 'Anka simyacıları ustalığını alkışladı!', deltas: ['Anlık', 'Simya +55 XP', '+2 Kan Otu'] }; } },
              { tag: 'Şölen Diplomasisi', tone: 'amber', text: 'Klan yaşlılarıyla sohbet edip +35 Alt Taş ve +10 Karma kazan.', run: () => { G.stonesLow += 35; G.karma += 10; return { text: 'Şölende saygın bir yer edindin.', deltas: ['Anlık', '+35 Taş', '+10 Karma'] }; } }
            ]
          }),
          (loc, r) => ({
            title: 'Anka Yuvası (2/2): Yeniden Doğuş Kutsaması',
            threat: 'Düşük-Orta',
            qiText: 'Kızıl Anka alevi tüm vadiyi aydınlattı; şölenin zirve ödülü seni bekliyor.',
            body: [
              'Tören başarıyla tamamlandı! Anka Prensesi Feng Ling sana Anka Klanının en özel armağanlarından birini seçme hakkı tanıdı.'
            ],
            choices: [
              { tag: 'Anka Armağanı', tone: 'rose', text: 'Anka klanı dostluğu (+22), +1 Atılım Hapı ve +1 Arındırıcı Hap al.', run: () => { ensureRaceState(); G.races.phoenix_clan.relation = clamp(G.races.phoenix_clan.relation + 22, -100, 100); addInventory('bt_pill', 1); addInventory('detox_pill', 1); CHARACTER_KIN_ENGINE.autoIntroduceKin('Anka Prensesi Feng Ling'); return { text: 'Anka Klanı seni dostu ilan etti! Yan hikaye tamamlandı!', deltas: ['Anlık', 'Anka +22', '+1 Atılım Hapı', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Ömür Arındırması', tone: 'teal', text: 'Yeniden Doğuş Alevinde yıkan (Sağlık %100, Zehir %0, Yanan Ömür -4 Yıl).', run: () => { G.health = 100; G.pillPoison = 0; G.burnedLifespan = Math.max(0, (G.burnedLifespan || 0) - 4); return { text: 'Bedenin Anka aleviyle tazelendi! Yan hikaye tamamlandı!', deltas: ['Anlık', 'Sağlık %100', 'Ömür +4 Yıl', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Kızıl Ekipman', tone: 'amber', text: 'Kızıl Anka temalı seviyeli bir hazine seç.', run: () => { const eq = generateProceduralEquipment(clamp(Math.floor(G.realmIdx / 5) + 2, 2, 5)); eq.name = `Kızıl Anka ${eq.name.split(' ').slice(-1)[0]}`; G.equipBag.push(eq); return { text: `"${eq.name}" çantana eklendi! Yan hikaye tamamlandı!`, deltas: ['Anlık', `+1 ${eq.name}`, 'Yan Hikaye Bitti'] }; } }
            ]
          })
        ]
      },
      {
        id: 'darkmoon_court_intrigue',
        name: 'Yan: Karanlık Ay Saray Entrikası',
        short: 'İblis Sarayı',
        steps: [
          (loc, r) => ({
            title: "Karanlık Ay Sarayı (1/2): İblis Kraliçesi Mo Li'nin Teklifi",
            threat: 'Yüksek',
            qiText: 'Gölge fenerleri altında İblis Kraliçesi Mo Li tahtından sana gülümsüyor.',
            body: [
              "Karanlık Ay Başkentinde iki iblis dükü İblis Kraliçesi Mo Li'ye karşı gizli bir darbe planlıyor. Mo Li, klan dışından bağımsız bir güç olan seni gece meclisine çağırdı."
            ],
            choices: [
              { tag: 'Kraliçenin Yanında Dur', tone: 'purple', text: 'Darbeci dükün sırlarını ifşa et (İblis Irkı +22, Yaşam & Ölüm +%10).', run: () => { ensureRaceState(); G.races.demon_race.relation = clamp(G.races.demon_race.relation + 22, -100, 100); G.laws.lifeDeath = Math.min(100, (G.laws.lifeDeath || 0) + 10); addNpcRelation('İblis Kraliçesi Mo Li', 'Müttefik', 'Saray darbesini önledin.', 22); return { text: 'Mo Li sadakatini unutmadı!', deltas: ['Anlık', 'İblis +22', 'Yaşam & Ölüm +%10'] }; } },
              { tag: 'Çifte Oyun / Kurnaz', tone: 'amber', text: 'İki taraftan da rüşvet alıp gizli istihbaratı Sır Defterine kaydet (+55 Taş).', run: () => { G.stonesLow += 55; addClue('Karanlık Ay Darbe Listesi', 'İblis sarayındaki gizli ittifakların tüm listesini ele geçirdin.'); return { text: 'Hem 55 Taş hem paha biçilmez bir sır kazandın!', deltas: ['Anlık', '+55 Taş', 'Yeni Sır'] }; } },
              { tag: 'Karanlık Hasat', tone: 'rose', text: 'Kargaşada darbeci dükü indirip +2 Ruh Özü ve +10 İç İblis al.', run: () => { G.soulEssence = (G.soulEssence || 0) + 2; addHeartDemon(10); return { text: 'Karanlık gecede +2 Ruh Özü topladın.', deltas: ['Anlık', '+2 Ruh Özü', '+10 İç İblis'] }; } }
            ]
          }),
          (loc, r) => ({
            title: 'Karanlık Ay Sarayı (2/2): Gece Tahtının Ödülü',
            threat: 'Orta-Yüksek',
            qiText: 'Saraydaki fırtına dindi; İblis Kraliçesi Mo Li zafer kadehini kaldırıyor.',
            body: [
              'Saray entrikası senin hamlenle sonuçlandı. İblis Kraliçesi Mo Li sana Karanlık Ay hazinesinin kapılarını araladı.'
            ],
            choices: [
              { tag: 'Kraliçenin Bağlılığı', tone: 'purple', text: 'İblis Irkı +20 ilişki, +2 Ruh Özü ve +1 Ruh Gelişimi al.', run: () => { ensureRaceState(); G.races.demon_race.relation = clamp(G.races.demon_race.relation + 20, -100, 100); G.soulEssence = (G.soulEssence || 0) + 2; G.soulLevel += 1; CHARACTER_KIN_ENGINE.autoIntroduceKin('İblis Kraliçesi Mo Li'); return { text: 'Mo Li seni sarayın onur konuğu ilan etti! Yan hikaye tamamlandı!', deltas: ['Anlık', 'İblis +20', '+2 Ruh Özü', 'Ruh +1', 'Yan Hikaye Bitti'] }; } },
              { tag: 'Kara Hazine', tone: 'amber', text: 'Kara Yıldırım / Gölge temalı seviyeli ekipman ve +1 Orta Taş al.', run: () => { const eq = generateProceduralEquipment(clamp(Math.floor(G.realmIdx / 5) + 2, 2, 5)); eq.name = `Kara Yıldırım ${eq.name.split(' ').slice(-1)[0]}`; G.equipBag.push(eq); G.stonesMid += 1; return { text: `"${eq.name}" ve +1 Orta Taş aldın! Yan hikaye tamamlandı!`, deltas: ['Anlık', `+1 ${eq.name}`, '+1 Orta Taş', 'Yan Hikaye Bitti'] }; } }
            ]
          })
        ]
      }
    ];

    // 4 DISTINCT LOCATION-SPECIFIC CHAPTER I STORY ARCS
    const LOCATION_OPENING_ARCS = {
      crimson_sect: {
        id: 'open_crimson_sect',
        name: 'Bölüm I (Kızıl Sis): Dış Avlu Sınavı ve Yasaklı Mühür',
        steps: [
          (loc, r) => ({
            title: 'Dış Avlu Avlusu: Kıdemli Zhao\'nun Haracı',
            threat: 'Düşük-Orta',
            qiText: 'Kızıl Sis Tarikatının taş avlusunda sabah çanı çalıyor; üst aşama çıraklar yenileri süzüyor.',
            body: [
              `${G.name} (${G.origin.name}), "${G.oath ? G.oath.name : 'Ölümsüzlük'}" yeminiyle Kızıl Sis Tarikatının Dış Avlusunda ayakta kalmaya çalışıyor.`,
              `Dağıtım günü geldiğinde 4. Katman Kıdemli Çırak Zhao iki adamıyla yolunu kesiyor: "Bu ayki ruh taşı payının yarısını ve çantandaki hapı bırak, yoksa gece nöbetinde kaza geçirirsin."`
            ],
            choices: [
              { tag: 'Temkinli / Boyun Eğ', tone: 'amber', text: 'Şimdilik 6 Alt Ruh Taşı verip Zhao\'yu savuştur; öfkeni gizleyip güçlenmeyi bekle.', run: () => { const p = Math.min(G.stonesLow, 6); G.stonesLow -= p; G.story.choice1 = 'paid_zhao'; addNpcRelation('Kıdemli Çırak Zhao', 'Şüpheci', 'Haracını ödedin ama gözün üzerinde.', -10); return { text: `Gururunu yutup ${p} Taş verdin. Zhao gülerken sen onun teknik açığını hafızana kazıdın.`, deltas: ['Anlık', `-${p} Ruh Taşı`, 'Güvenli Bekleyiş'] }; } },
              { tag: 'Kurnaz / İhbar', tone: 'teal', text: 'Avlunun köşesindeki Disiplin Gözcüsünün duyacağı şekilde tarikat kurallarını hatırlat!', run: () => { G.story.choice1 = 'exposed_zhao'; G.karma += 6; addNpcRelation('Kıdemli Çırak Zhao', 'Düşman', 'Onu gözcünün önünde küçük düşürdün.', -30); return { text: 'Disiplin Gözcüsü dönüp bakınca Zhao dişlerini sıkıp geri çekildi. Taşların cebinde kaldı ama artık açık düşmansınız.', deltas: ['Anlık', '+6 Karma', 'Zhao: Düşman'] }; } },
              { tag: 'Riskli / Meydan Okuma', tone: 'rose', text: 'Tarikat kurallarına göre haraç yerine Dış Avlu Düello Taşında hesaplaşmayı teklif et!', run: () => { G.story.choice1 = 'challenged_zhao'; G.stonesLow += 14; G.health = clamp(G.health - 10, 5, 100); return { text: 'Beklenmedik cesaretin Zhao\'nun adamlarından birini şaşırttı; kısa bir çarpışmada 14 Ruh Taşı bahsi kazandın.', deltas: ['Anlık', '+14 Ruh Taşı', '-10% Sağlık'] }; } },
              { tag: 'Acımasız / Gece İntikamı', tone: 'purple', text: 'Gülümseyerek reddet ve gece Zhao\'nun odasının kapısına zehirli duman bırak.', run: () => { G.story.choice1 = 'poisoned_zhao'; G.stonesLow += 22; addHeartDemon(10); G.karma -= 10; return { text: 'Gece yarısı Zhao\'nun paniğinden yararlanıp kesesinden 22 Ruh Taşı ve yasaklı kütüphane anahtarını aldın.', deltas: ['Anlık', '+22 Ruh Taşı', '+10 İç İblis'] }; } }
            ]
          }),
          (loc, r) => ({
            title: 'Gece Nöbeti: Yasaklı Kütüphane ve Kızıl Mühür',
            threat: 'Orta',
            qiText: 'Tarikat kütüphanesinin alt katından eski parşömen ve saf Qi kokusu yükseliyor.',
            body: [
              `Gece çöktüğünde kütüphane bodrumunda gizli bir bölme fark ettin: tozlu bir sandıkta Kırık Gök Mührünün ilk parçası ve bir Qi Toplama Hapı duruyor!`,
              `Tam elini uzatırken koridorda iki siyah cüppeli casusun alçak sesle konuştuğunu duydun.`
            ],
            choices: [
              { tag: 'Temkinli / Gizlen', tone: 'amber', text: 'Gölgelerde saklanıp casusların konuştuğu yeraltı buluşma yerini ezberle.', run: () => { G.story.choice2 = 'eavesdropped'; addClue('Tarikat Casus Notu', 'Kızıl Sis içindeki casuslar Kara Pazar\'la gizli iş çeviriyor.'); return { text: 'Hiç yakalanmadan casusların tüm planını öğrendin ve Sır Defterine işledin.', deltas: ['Anlık', 'Yeni Sır'] }; } },
              { tag: 'Riskli / Ganimet', tone: 'rose', text: 'Casuslar yaklaşmadan Kızıl Mührü ve Qi Hapını alıp pencereden sıvış!', run: () => { G.story.choice2 = 'stole_relic'; addInventory('qi_pill', 1); addClue('Kızıl Mühür Parçası', 'Kütüphaneden aldığın mühür Kara Pazar\'daki gizli bir geçidi işaret ediyor.'); return { text: 'Mührü ve 1 Qi Hapını alıp sessizce çatıdan uzaklaştın.', deltas: ['Anlık', '+1 Qi Hapı', 'Yeni Sır'] }; } },
              { tag: 'Ahlaki / Alarm', tone: 'teal', text: 'Tarikat çanını çalıp casusları yakalat ve Kıdemlilerin güvenini kazan.', run: () => { G.story.choice2 = 'alerted_sect'; G.stonesLow += 25; G.karma += 10; return { text: 'Kıdemliler casusları yakaladı ve ödül olarak sana 25 Alt Ruh Taşı verdi.', deltas: ['Anlık', '+25 Ruh Taşı', '+10 Karma'] }; } },
              { tag: 'Acımasız / Şantaj', tone: 'purple', text: 'Casusların karşısına çıkıp sessizliğin karşılığında 1 Atılım Hapı iste.', run: () => { G.story.choice2 = 'blackmailed'; addInventory('bt_pill', 1); addHeartDemon(9); return { text: 'Casuslar açığa çıkmamak için sana 1 Atılım Hapı verip karanlığa karıştı.', deltas: ['Anlık', '+1 Atılım Hapı', '+9 İç İblis'] }; } }
            ]
          }),
          (loc, r) => ({
            title: 'Bölüm I Doruğu: Dış Avlu Terfi Sınavı',
            threat: 'Orta',
            qiText: 'Sınav meydanındaki ruhani taş sütunlar tüm adayların Qi seviyesini ölçüyor.',
            body: [
              `Kızıl Sis Tarikatının yıllık Dış Avlu sınavı geldi. Kazananlar yeni bölgelere seyahat izni ve kaynak ödülü alacak; kaybedenler hizmetkar kalacak.`
            ],
            choices: [
              { tag: 'Savaş / Güç', tone: 'rose', text: 'Tüm tekniklerini sergileyip sınav taşını parlat ve en yüksek ödülü kap!', run: () => { G.stonesLow += 30; const qi = addQiProgress(20); return { text: 'Sınavda tüm bakışları üzerine topladın! +30 Ruh Taşı ve büyük itibar kazandın.', deltas: ['Anlık', '+30 Ruh Taşı', `+%${qi} Qi`, 'Bölüm I Tamamlandı'] }; } },
              { tag: 'Temkinli / Orta Sıra', tone: 'amber', text: 'Gerçek gücünü gizle; yalnızca geçecek kadar puan alıp kimsenin dikkatini çekme.', run: () => { addInventory('talisman_mist', 1); return { text: 'Düşük profille sınavı geçtin ve seyahat iznini aldın.', deltas: ['Anlık', '+1 Sis Tılsımı', 'Bölüm I Tamamlandı'] }; } },
              { tag: 'Ahlaki / Destek', tone: 'teal', text: 'Sınavda yaralanan genç çırağa yardım ederek dürüst bir müttefik kazan.', run: () => { addNpcRelation('Çırak Han Lin', 'Müttefik', 'Tarikat sınavında hayatını kurtardın.', 35); addInventory('detox_pill', 1); return { text: 'Han Lin minnetle sana 1 Arındırıcı Hap verdi ve ömürlük dostun oldu.', deltas: ['Anlık', '+1 Arındırıcı Hap', 'Han Lin: Müttefik', 'Bölüm I Tamamlandı'] }; } },
              { tag: 'Acımasız / Rakip Eleme', tone: 'purple', text: 'Sınav arenasında Kıdemli Zhao\'yu sertçe devre dışı bırakıp kesesini al.', run: () => { G.stonesLow += 38; addHeartDemon(10); return { text: 'Zhao\'yu arenada yere serdin! Artık Dış Avluda kimse yoluna çıkamaz.', deltas: ['Anlık', '+38 Ruh Taşı', '+10 İç İblis', 'Bölüm I Tamamlandı'] }; } }
            ]
          })
        ]
      },
      broken_sword_town: {
        id: 'open_broken_sword',
        name: 'Bölüm I (Kırık Kılıç): Sınır Kaçakçıları ve Kara Lonca',
        steps: [
          (loc, r) => ({
            title: 'Kırık Kılıç Hanı: Kaçakçının Sandığı',
            threat: 'Orta',
            qiText: 'Sınır kasabasının dumanlı hanında her masada kılıçlar ve fısıltılar dönüyor.',
            body: [
              `Kanunsuz Kırık Kılıç Sınır Kasabasında ${G.name} olarak ayakta kalmaya çalışıyorsun. Gece yarısı hanın arka avlusunda, yaralı bir kaçakçı elindeki Kırık Gök Mührü sandığını saklamaya çalışıyor; peşinde Kara Kılıç Çetesi var!`
            ],
            choices: [
              { tag: 'Kurnaz / Takas', tone: 'amber', text: 'Kaçakçıyı arka kapıdan kaçır; karşılığında sandığın içindeki haritayı ve 15 Taşı al.', run: () => { G.stonesLow += 15; addClue('Kaçakçı Haritası', 'Kara Pazar\'ın gizli tünelini gösteren mühürlü kroki.'); return { text: 'Kaçakçıyı kurtardın ve karşılığında harita ile 15 Ruh Taşı aldın.', deltas: ['Anlık', '+15 Ruh Taşı', 'Yeni Sır'] }; } },
              { tag: 'Riskli / Savaş', tone: 'rose', text: 'Kara Kılıç Çetesinin gözcüsünü indirip sandığı doğrudan ele geçir!', run: () => { G.stonesLow += 32; G.health = clamp(G.health - 10, 5, 100); return { text: 'Sert bir arbedede sandığı kaptın: +32 Alt Ruh Taşı!', deltas: ['Anlık', '+32 Ruh Taşı', '-10% Sağlık'] }; } },
              { tag: 'Ahlaki / Koruma', tone: 'teal', text: 'Kaçakçının yarasına bakıp çeteyi kasaba muhafızlarının üstüne çek.', run: () => { G.karma += 8; addInventory('blood_pill', 1); return { text: 'Kaçakçı minnetle sana 1 Kan Yenileme Hapı bıraktı.', deltas: ['Anlık', '+1 Kan Hapı', '+8 Karma'] }; } },
              { tag: 'Acımasız / Yağma', tone: 'purple', text: 'Hem kaçakçıyı hem peşindeki gözcüyü birbirine düşürüp tüm ganimeti topla.', run: () => { G.stonesLow += 36; addInventory('poison_vial', 1); addHeartDemon(10); return { text: 'Karanlık sokakta 36 Ruh Taşı ve 1 Zehirle uzaklaştın.', deltas: ['Anlık', '+36 Ruh Taşı', '+1 Zehir', '+10 İç İblis'] }; } }
            ]
          }),
          (loc, r) => ({
            title: 'Kara Kılıç Deposu: Gece Baskını',
            threat: 'Orta-Yüksek',
            qiText: 'Depodan ruhani ot, demir ve taze kan kokusu yükseliyor.',
            body: [
              `Kara Kılıç Çetesi çalıntı malları eski değirmende topluyor. İçeride nadir bir Atılım Hapı ve çalınmış ruh taşları olduğu kesin.`
            ],
            choices: [
              { tag: 'Temkinli / Sızma', tone: 'amber', text: 'Çatıdan sızıp nöbetçileri uyandırmadan 1 Atılım Hapı alıp çık.', run: () => { addInventory('bt_pill', 1); return { text: 'Tek bir ses çıkarmadan 1 Atılım Hapıyla geceye karıştın.', deltas: ['Anlık', '+1 Atılım Hapı'] }; } },
              { tag: 'Riskli / Baskın', tone: 'rose', text: 'Değirmenin yağ varillerini tutuşturup panikleyen çetenin kasasını boşalt!', run: () => { G.stonesLow += 40; G.health = clamp(G.health - 10, 5, 100); return { text: 'Alevler arasında 40 Alt Ruh Taşıyla dışarı fırladın!', deltas: ['Anlık', '+40 Ruh Taşı', '-10% Sağlık'] }; } },
              { tag: 'Kurnaz / Ticaret', tone: 'teal', text: 'Çete lideriyle oturup elindeki bilgiyi satarak barışçıl pay al.', run: () => { G.stonesLow += 24; addInventory('spirit_herb', 2); return { text: 'Kan dökmeden 24 Taş ve 2 Ruhani Kan Otu aldın.', deltas: ['Anlık', '+24 Ruh Taşı', '+2 Kan Otu'] }; } },
              { tag: 'Acımasız / İnfaz', tone: 'purple', text: 'Depodaki çete liderine zehirli pusu kurup tüm ününü kasabaya yay.', run: () => { G.stonesLow += 45; G.soulEssence += 1; addHeartDemon(11); return { text: 'Kara Kılıç lideri devrildi; kasaba artık adını fısıldıyor.', deltas: ['Anlık', '+45 Ruh Taşı', '+1 Ruh Özü', '+11 İç İblis'] }; } }
            ]
          }),
          (loc, r) => ({
            title: 'Bölüm I Doruğu: Sınır Kapısından Ayrılış',
            threat: 'Orta',
            qiText: 'Şafak sökerken sınır kasabasının kapıları büyük diyarlara açılıyor.',
            body: [
              `Kırık Kılıç Kasabasındaki ilk büyük sınavını atlattın. Artık cebinde hem kaynak hem de Kara Pazar\'a uzanan bir ipucu var.`
            ],
            choices: [
              { tag: 'Gelişim', tone: 'teal', text: 'Yola çıkmadan önce 2 ay sessizce çalışıp temelini güçlendir.', run: () => { advanceTime(2); const qi = addQiProgress(24); return { text: 'İki aylık sakin çalışma seni yeni bölüme hazırladı.', deltas: ['+2 Ay', `+%${qi} Qi`, 'Bölüm I Tamamlandı'] }; } },
              { tag: 'Servet', tone: 'amber', text: 'Son kez sınır pazarında elindekileri değerlendirip +20 Ruh Taşı kazan.', run: () => { G.stonesLow += 20; return { text: 'Kesen doldu, yola hazırsın.', deltas: ['Anlık', '+20 Ruh Taşı', 'Bölüm I Tamamlandı'] }; } },
              { tag: 'Keşif', tone: 'rose', text: 'Sınır dışındaki eski taş anıtı inceleyip Qi akışını kavra.', run: () => { const qi = addQiProgress(18); return { text: 'Anıtın soğuk enerjisi zihnini açtı.', deltas: ['Anlık', `+%${qi} Qi`, 'Bölüm I Tamamlandı'] }; } },
              { tag: 'Karanlık', tone: 'purple', text: 'Geride iz bırakmadan gece sisinde kasabadan ayrıl (+1 Sis Tılsımı).', run: () => { addInventory('talisman_mist', 1); return { text: 'Gölge gibi ayrıldın.', deltas: ['Anlık', '+1 Sis Tılsımı', 'Bölüm I Tamamlandı'] }; } }
            ]
          })
        ]
      },
      bone_valley: {
        id: 'open_bone_valley',
        name: 'Bölüm I (Kemik Vadisi): Kadim Savaş Meydanı ve Yin Madeni',
        steps: [
          (loc, r) => ({
            title: 'Terk Edilmiş Maden: Kemikler Arasındaki Parıltı',
            threat: 'Orta-Yüksek',
            qiText: 'Kemik Vadisi\'nin yoğun ve soğuk Yin Qi\'si meridyenlerini ürpertiyor.',
            body: [
              `Eski bir ölümlü-canavar savaşının kalıntıları arasındaki terk edilmiş madende ${G.name} olarak kaynak arıyorsun. Derin galeride parlayan bir ruh taşı damarı ve başında uykuda olan bir Kemik Kurdu var.`
            ],
            choices: [
              { tag: 'Temkinli', tone: 'amber', text: 'Kurdu uyandırmadan kenardaki 2 Ruhani Kan Otunu ve 16 Taşı sessizce topla.', run: () => { addInventory('spirit_herb', 2); G.stonesLow += 16; return { text: 'Nefesini tutarak sessizce ganimetini aldın.', deltas: ['Anlık', '+2 Kan Otu', '+16 Ruh Taşı'] }; } },
              { tag: 'Riskli / Av', tone: 'rose', text: 'Kemik Kurdunu gafil avlayıp Canavar Çekirdeğini çıkar!', run: () => { addInventory('beast_core', 1); G.stonesLow += 24; G.health = clamp(G.health - 12, 5, 100); return { text: 'Sert bir boğuşmada kurdu devirip 1 Çekirdek ve 24 Taş aldın.', deltas: ['Anlık', '+1 Çekirdek', '+24 Ruh Taşı', '-12% Sağlık'] }; } },
              { tag: 'Qi Emilimi', tone: 'teal', text: 'Madendeki yoğun Yin Qi\'yi dikkatle süzüp meridyenlerine çek.', run: () => { const qi = addQiProgress(26); return { text: 'Kirli kısmı ayırıp saf enerjiyi emdin.', deltas: ['Anlık', `+%${qi} Qi`] }; } },
              { tag: 'Acımasız', tone: 'purple', text: 'Karanlık Yin özünü doğrudan ruh denizine çek (+1 Ruh Özü, +9 İç İblis).', run: () => { G.soulEssence += 1; addHeartDemon(9); return { text: 'Savaş meydanının eski bir ruh özünü mühürledin.', deltas: ['Anlık', '+1 Ruh Özü', '+9 İç İblis'] }; } }
            ]
          }),
          (loc, r) => ({
            title: 'Ölü Ustanın Oyuğu: Kırık Gök Mührü',
            threat: 'Orta',
            qiText: 'Çökmüş bir tünelin ardında yüz yıllık bir gelişimcinin iskeleti oturuyor.',
            body: [
              `İskeletin kucağında Kırık Gök Mührünün ilk parçası, bir yeşim şişe ve eski bir uyarı notu var: "Bu mührü Kara Pazar\'daki Maskeli Simyacıya gösterme..."`
            ],
            choices: [
              { tag: 'İncele', tone: 'teal', text: 'Notu ve mührü dikkatle Sır Defterine kaydet; şişedeki Arındırıcı Hapı al.', run: () => { addInventory('detox_pill', 1); addClue('Kemik Vadisi Mührü', 'Ölü ustanın notu Kara Pazar\'daki büyük bir komploya işaret ediyor.'); return { text: 'Değerli bir sır ve 1 Arındırıcı Hap edindin.', deltas: ['Anlık', '+1 Arındırıcı Hap', 'Yeni Sır'] }; } },
              { tag: 'Hazine', tone: 'amber', text: 'İskeletin kemerindeki 1 Atılım Hapı ve 20 Alt Ruh Taşını saygıyla al.', run: () => { addInventory('bt_pill', 1); G.stonesLow += 20; return { text: 'Saygıyla eğilip ustanın mirasını aldın.', deltas: ['Anlık', '+1 Atılım Hapı', '+20 Ruh Taşı'] }; } },
              { tag: 'Aydınlanma', tone: 'rose', text: 'Duvardaki son kılıç vasiyetini okuyup Dao niyetini kavramaya çalış.', run: () => { const msg = triggerEnlightenment('Ölü ustanın son kılıç izi zihninde şimşek gibi çaktı!'); return { text: msg, deltas: ['Anlık', 'AYDINLANMA!'] }; } },
              { tag: 'Yağma', tone: 'purple', text: 'Oyuktaki tüm kemik çekirdeklerini ve taşları söküp al.', run: () => { G.stonesLow += 35; addInventory('beast_core', 1); addHeartDemon(8); return { text: '35 Ruh Taşı ve 1 Çekirdek topladın.', deltas: ['Anlık', '+35 Ruh Taşı', '+1 Çekirdek', '+8 İç İblis'] }; } }
            ]
          }),
          (loc, r) => ({
            title: 'Bölüm I Doruğu: Vadiden Çıkış',
            threat: 'Orta',
            qiText: 'Sisli vadi çıkışı gün ışığına açılıyor.',
            body: [`Kemik Vadisi\'nin acımasız ortamından sağ ve güçlenmiş olarak çıkıyorsun. Artık sıradaki durak Kara Pazar ve büyük diyarlar!`],
            choices: [
              { tag: 'İnziva', tone: 'teal', text: 'Vadi kenarında 2 ay meridyenlerini temizleyip Qi biriktir.', run: () => { advanceTime(2); const qi = addQiProgress(24); return { text: 'Temelin sağlamlaştı.', deltas: ['+2 Ay', `+%${qi} Qi`, 'Bölüm I Tamamlandı'] }; } },
              { tag: 'Hızlı Çıkış', tone: 'amber', text: 'Hiç oyalanmadan büyük yola çık (+15 Ruh Taşı).', run: () => { G.stonesLow += 15; return { text: 'Güvenle vadiyi geride bıraktın.', deltas: ['Anlık', '+15 Ruh Taşı', 'Bölüm I Tamamlandı'] }; } },
              { tag: 'Canavar Avı', tone: 'rose', text: 'Çıkıştaki son taş kurdunu avlayıp 1 Çekirdek daha al.', run: () => { addInventory('beast_core', 1); G.health = clamp(G.health - 8, 5, 100); return { text: '1 Canavar Çekirdeğiyle ayrıldın.', deltas: ['Anlık', '+1 Çekirdek', '-8% Sağlık', 'Bölüm I Tamamlandı'] }; } },
              { tag: 'Gölge', tone: 'purple', text: 'Yin sisinden 1 Karanlık Sis Tılsımı mühürle.', run: () => { addInventory('talisman_mist', 1); return { text: '1 Sis Tılsımıyla ayrıldın.', deltas: ['Anlık', '+1 Sis Tılsımı', 'Bölüm I Tamamlandı'] }; } }
            ]
          })
        ]
      },
      jade_cave: {
        id: 'open_jade_cave',
        name: 'Bölüm I (Yeşim Bulut): Zirveye Düşen Yabancı ve Şelale Damarı',
        steps: [
          (loc, r) => ({
            title: 'Yeşim Şelalesi: Gökten Düşen Yaralı',
            threat: 'Düşük-Orta',
            qiText: 'Yeşim Bulut Sıradağlarında serin, kristal berraklığında bir Qi akıyor.',
            body: [
              `Issız mağaranda sakin bir gece geçirirken, gökyüzünden alevler içinde ağır yaralı bir kadın gelişimci şelalenin kıyısına düştü. Avucunda Kırık Gök Mührü parlıyor!`
            ],
            choices: [
              { tag: 'Ahlaki / Kurtar', tone: 'teal', text: 'Yaralıyı mağarana taşıyıp şifa otlarıyla iyileştir.', run: () => { G.karma += 10; addNpcRelation('Prenses Lin Xue', 'Müttefik', 'Yeşim şelalesinde hayatını kurtardın.', 30); addClue('Buz Klanı Mührü', 'Yaralı yabancı, yıkılan Kuzey Buz Klanının sırrını taşıyor.'); return { text: 'Hayatını kurtardığın yabancı Prenses Lin Xue çıktı! Sana derin bir minnet duyuyor.', deltas: ['Anlık', 'Prenses Lin Xue: Müttefik', '+10 Karma', 'Yeni Sır'] }; } },
              { tag: 'Temkinli / İncele', tone: 'amber', text: 'Peşinde kimse var mı diye önce çevreyi gözetle; sonra güvenli mesafeden yardım et.', run: () => { addInventory('qi_pill', 1); return { text: 'Temkinli davrandın; gökyüzündeki takipçiler geçip gittikten sonra düşen 1 Qi Hapını aldın.', deltas: ['Anlık', '+1 Qi Hapı'] }; } },
              { tag: 'Riskli / Takas', tone: 'rose', text: 'Yardım karşılığında elindeki nefes tekniğinin sırrını öğrenmek iste.', run: () => { const qi = addQiProgress(24); return { text: 'Yabancı tek bir cümleyle meridyen tıkanıklığını açacak sırrı fısıldadı!', deltas: ['Anlık', `+%${qi} Qi`] }; } },
              { tag: 'Acımasız / Soy', tone: 'purple', text: 'Zayıf anından faydalanıp kesesini ve hapını al, mağaranı terk et.', run: () => { G.stonesLow += 35; addInventory('bt_pill', 1); addHeartDemon(12); G.karma -= 12; return { text: '35 Ruh Taşı ve 1 Atılım Hapı aldın ama soğuk bir düşman kazandın.', deltas: ['Anlık', '+35 Ruh Taşı', '+1 Atılım Hapı', '+12 İç İblis'] }; } }
            ]
          }),
          (loc, r) => ({
            title: 'Şelale Arkasındaki Gizli Ruh Damarı',
            threat: 'Orta',
            qiText: 'Su perdesinin arkasında el değmemiş saf bir Qi mağarası parlıyor.',
            body: [`Şelalenin arkasında gizli bir ruh damarı keşfettin; ancak aşağı vadiden dağ yağmacılarının sesleri geliyor.`],
            choices: [
              { tag: 'Qi Emilimi', tone: 'teal', text: 'Yağmacılar gelmeden saf şelale Qi\'sini hızla meridyenlerine çek.', run: () => { const qi = addQiProgress(28); return { text: 'Saf Qi tüm bedenini yıkadı.', deltas: ['Anlık', `+%${qi} Qi`] }; } },
              { tag: 'Hasat', tone: 'amber', text: 'Damarın etrafındaki 2 Ruhani Kan Otunu ve 20 Ruh Taşını topla.', run: () => { addInventory('spirit_herb', 2); G.stonesLow += 20; return { text: 'Zengin bir hasatla geri çekildin.', deltas: ['Anlık', '+2 Kan Otu', '+20 Ruh Taşı'] }; } },
              { tag: 'Tuzak', tone: 'rose', text: 'Yağmacıları şelale kayalıklarına çekip taş düşürerek dağıt!', run: () => { G.stonesLow += 34; return { text: 'Yağmacılar panikle kaçarken 34 Alt Ruh Taşı bıraktılar.', deltas: ['Anlık', '+34 Ruh Taşı'] }; } },
              { tag: 'Formasyon', tone: 'purple', text: 'Mağaranın girişini gizli bir formasyonla mühürle (Formasyon +50 XP).', run: () => { gainProfessionXp('formation', 50); return { text: 'Sığınağın artık dış gözlere tamamen kapalı.', deltas: ['Anlık', 'Formasyon +50 XP'] }; } }
            ]
          }),
          (loc, r) => ({
            title: 'Bölüm I Doruğu: Dağlardan Büyük Dünyaya İniş',
            threat: 'Düşük',
            qiText: 'Bulutların üzerinden aşağıdaki diyarların ışıkları görünüyor.',
            body: [`Yeşim Bulut Sıradağlarında ilk temelini attın. Artık Kara Pazar ve büyük diyarların fırtınasına inmeye hazırsın.`],
            choices: [
              { tag: 'İnziva', tone: 'teal', text: 'İnmeden önce 2 ay şelalede dingin meditasyon yap.', run: () => { advanceTime(2); const qi = addQiProgress(24); return { text: 'Huzurlu bir hazırlıkla dağdan indin.', deltas: ['+2 Ay', `+%${qi} Qi`, 'Bölüm I Tamamlandı'] }; } },
              { tag: 'Hızlı İniş', tone: 'amber', text: 'Vakit kaybetmeden Kara Pazar yoluna çık (+15 Ruh Taşı).', run: () => { G.stonesLow += 15; return { text: 'Yolun açık olsun.', deltas: ['Anlık', '+15 Ruh Taşı', 'Bölüm I Tamamlandı'] }; } },
              { tag: 'Aydınlanma', tone: 'rose', text: 'Bulutların akışını izleyip son bir kez Dao tefekkürü yap.', run: () => { const qi = addQiProgress(18); G.laws.space = Math.min(100, (G.laws.space || 0) + 5); return { text: 'Bulutların hareketinden Uzay Yasası sezdin (+%5).', deltas: ['Anlık', `+%${qi} Qi`, 'Uzay Yasası +%5', 'Bölüm I Tamamlandı'] }; } },
              { tag: 'Malzeme', tone: 'purple', text: 'Dağ eteklerinden 2 Ruhani Kan Otu daha topla.', run: () => { addInventory('spirit_herb', 2); return { text: 'Çantan dolu şekilde yola çıktın.', deltas: ['Anlık', '+2 Kan Otu', 'Bölüm I Tamamlandı'] }; } }
            ]
          })
        ]
      }
    };

    const EQUIP_TIERS = [
      { id: 1, name: 'Ölümlü Kalite', cls: 'text-slate-300 border-slate-700', mult: 1.0 },
      { id: 2, name: 'Ruh Seviyesi', cls: 'text-teal-300 border-teal-600/60', mult: 1.8 },
      { id: 3, name: 'Yer Seviyesi', cls: 'text-amber-300 border-amber-500/60', mult: 3.2 },
      { id: 4, name: 'Gök Seviyesi', cls: 'text-purple-300 border-purple-500/70', mult: 5.5 },
      { id: 5, name: 'Ölümsüz Hazine', cls: 'text-rose-300 border-rose-500/80', mult: 9.0 }
    ];

    function generateProceduralEquipment(forceTier = null) {
      const luck = getAttr('luck');
      let tierIdx = forceTier ? clamp(forceTier, 1, 5) : 1;
      if (!forceTier) {
        const baseTier = G.realmIdx >= 18 ? 4 : G.realmIdx >= 14 ? 3 : G.realmIdx >= 10 ? 2 : 1;
        const roll = rand(1, 100) + (luck - 5) * 4;
        tierIdx = clamp(baseTier + (roll >= 88 ? 1 : 0), 1, 5);
      }
      const tier = EQUIP_TIERS[tierIdx - 1];
      const slot = pick(['weapon', 'armor', 'treasure']);
      const prefixes = ['Kızıl Sis', 'Yeşim Gök', 'Kara Yıldırım', 'Ebedi Ayaz', 'Altın Ejder', 'Hiçlik', 'Kanlı Ay', 'Gümüş Nilüfer'];
      const nouns = {
        weapon: ['Uzun Kılıcı', 'Ruh Mızrağı', 'Hilal Bıçağı', 'Gök Baltası'],
        armor: ['Ejder Pullu Zırhı', 'Gölge Cüppesi', 'Yeşim Kalkanı', 'Demir Kalp Zırhı'],
        treasure: ['Ruh Aynası', 'Zaman Çanı', 'Yıldız Kabağı', 'Kadim Mührü']
      };
      const name = `${pick(prefixes)} ${pick(nouns[slot])}`;
      return {
        uid: 'eq_' + Date.now() + '_' + rand(100, 999),
        name,
        slot,
        tierIdx,
        tierName: tier.name,
        level: 1,
        power: Math.round((slot === 'weapon' ? 28 : slot === 'armor' ? 20 : 16) * tier.mult),
        qiBonus: slot === 'treasure' ? +(0.08 * tierIdx).toFixed(2) : 0,
        priceLow: Math.round(45 * Math.pow(tier.mult, 1.35))
      };
    }

    function generateProceduralTechnique() {
      const tierIdx = clamp((G.realmIdx >= 14 ? 3 : G.realmIdx >= 10 ? 2 : 1) + (rand(1, 100) <= 25 + (getAttr('luck') - 5) * 3 ? 1 : 0), 1, 4);
      const tierNames = ['', 'Ruh Seviyesi', 'Yer Seviyesi', 'Gök Seviyesi', 'Ölümsüz Sanat'];
      const prefixes = ['Dokuz Gök', 'Kızıl Yıldırım', 'Sessiz Gölge', 'Buzul Kılıç', 'Kaos Alevi', 'Yeşim Lotus'];
      const forms = ['Kılıç Dansı', 'Avuç Mührü', 'Nefes Döngüsü', 'Yıldız Adımı', 'Ruh Darbesi'];
      const type = pick(['Saldırı', 'Savunma', 'Gelişim']);
      return {
        name: `${pick(prefixes)} ${pick(forms)}`,
        tier: tierNames[tierIdx],
        type,
        mastery: 0,
        powerBonus: type !== 'Gelişim' ? +(0.12 * tierIdx).toFixed(2) : 0,
        qiBonus: type === 'Gelişim' ? +(0.10 * tierIdx).toFixed(2) : 0,
        priceLow: Math.round(55 * Math.pow(tierIdx, 1.8))
      };
    }

    function refreshDynamicMarket(silent = false) {
      if (!G) return;
      const items = [];
      items.push({ kind: 'equip', data: generateProceduralEquipment() });
      items.push({ kind: 'equip', data: generateProceduralEquipment() });
      items.push({ kind: 'tech', data: generateProceduralTechnique() });
      const pillId = pick(['bt_pill', 'qi_pill', 'detox_pill', 'blood_pill', 'formation_disk', 'poison_vial']);
      const pillPrices = { bt_pill: 68, formation_disk: 42, poison_vial: 38, qi_pill: 28, blood_pill: 28, detox_pill: 30 };
      items.push({ kind: 'item', itemId: pillId, name: ITEMS[pillId].name, desc: ITEMS[pillId].desc, priceLow: pillPrices[pillId] || 30 });
      G.marketStock = items;
      if (!silent) {
        showToast('Gezgin Pazarı tezgahları yenilendi!', 'info');
        renderAll();
      }
    }

    function generateProceduralNpc() {
      const surnames = ['Lin', 'Shen', 'Gu', 'Mo', 'Su', 'Bai', 'Ye', 'Xiao', 'Tang', 'Han'];
      const given = ['Wuyou', 'Qing', 'Zhen', 'Ming', 'Feng', 'Yue', 'Lan', 'Hao', 'Ruo'];
      const roles = ['Gezgin Kılıç Ustası', 'Kaçak Simyacı', 'Klan Elçisi', 'Hazine Avcısı', 'Kadim Formasyoncu'];
      return {
        name: `${pick(surnames)} ${pick(given)}`,
        role: pick(roles),
        realmLabel: getRealmObj(clamp(G.realmIdx + rand(-1, 2), 1, REALMS.length - 1)).name
      };
    }

    function generateDynamicContextScene() {
      const loc = getLocationObj();
      const r = getRealmObj();
      const power = getCombatPower();
      const hasSect = !!G.sect;
      const sectRank = hasSect ? SECT_RANKS[G.sect.rankIdx] : 'Bağımsız Gezgin';
      const ally = G.npcs.find(n => !n.dead && (n.affinity || 0) >= 35);
      const rival = G.npcs.find(n => !n.dead && (n.affinity || 0) <= -25);
      const newNpc = generateProceduralNpc();
      const lootEquip = generateProceduralEquipment();
      const lootTech = generateProceduralTechnique();
      const locShort = loc.name.split('—')[0].trim();

      const influenceNote = hasSect
        ? `${G.sect.name} içindeki "${sectRank}" nüfuzun bölgede biliniyor.`
        : (G.realmIdx >= 10
            ? `${r.name} auran çevredeki alt aşamalıları şimdiden ürkütüyor.`
            : `Şu an düşük profilli bir gezginsin; gücünü kanıtlaman gerekiyor.`);

      const finishDyn = () => { G.story.dynamicActive = false; };

      const templates = [
        // 1. Traveling Cultivator & Relic Trail
        {
          id: 'dyn_traveler',
          build: () => ({
            title: `${locShort}: ${newNpc.name} ve Kadim İz`,
            threat: loc.danger,
            qiText: `${influenceNote} Ortam Qi: ${loc.qiDensity}.`,
            body: [
              `${loc.name} sınırında ${newNpc.realmLabel} seviyesinde bir ${newNpc.role} olan ${newNpc.name} ile karşılaştın. Yanında "${lootEquip.name}" (${lootEquip.tierName}) taşıyor; yakındaki harabede ise "${lootTech.name}" parşömeninin izi var.`
            ],
            choices: [
              { tag: 'Nüfuz / İttifak', tone: 'teal', text: `${hasSect ? `${G.sect.name} (${sectRank})` : r.name} nüfuzunla ${newNpc.name} ile ittifak kur.`, run: () => { finishDyn(); addNpcRelation(newNpc.name, 'Müttefik', `${newNpc.role}; ittifak kurdu.`, 32); G.equipBag.push(lootEquip); return { text: `${newNpc.name} nüfuzundan etkilendi ve "${lootEquip.name}" eşyasını sundu.`, deltas: ['Anlık', `${newNpc.name}: Müttefik`, `+1 ${lootEquip.name}`] }; } },
              { tag: 'Keşif / Teknik', tone: 'amber', text: `Harabeye sızıp "${lootTech.name}" (${lootTech.tier}) tekniğini öğren.`, run: () => { finishDyn(); if (!G.techniques.some(t => t.name === lootTech.name)) G.techniques.push(lootTech); return { text: `"${lootTech.name}" tekniğini başarıyla kavradın!`, deltas: ['Anlık', `Yeni Teknik: ${lootTech.name}`] }; } },
              { tag: 'Düello / Güç', tone: 'rose', text: `${newNpc.name} ile güç ölçüş; kazanırsan ekipmanını al!`, run: () => { finishDyn(); if (rand(1, 100) <= clamp(50 + Math.round((power - r.power) * 0.25), 35, 92)) { G.equipBag.push(lootEquip); G.stonesLow += 24; return { text: `${newNpc.name}'i yendin ve "${lootEquip.name}" kazandın!`, deltas: ['Anlık', `+1 ${lootEquip.name}`, '+24 Taş'] }; } else { G.health = clamp(G.health - 15, 5, 100); return { text: 'Çetin bir çarpışmada darbe alıp geri çekildin.', deltas: ['Anlık', '-15% Sağlık'] }; } } },
              { tag: 'Pusu / Şeytani', tone: 'purple', text: `Karanlıktan zehirli pusu kurup hazine ve ruh özü al.`, run: () => { finishDyn(); G.equipBag.push(lootEquip); G.soulEssence += 1; addHeartDemon(9); G.karma -= 10; addNpcRelation(newNpc.name, 'Kan Davalı', 'Pusuya düşürdün.', -55); return { text: `Pusu başarılı: "${lootEquip.name}" ve +1 Ruh Özü!`, deltas: ['Anlık', `+1 ${lootEquip.name}`, '+1 Ruh Özü', '+9 İç İblis'] }; } }
            ]
          })
        },
        // 2. Faction Political Crisis
        {
          id: 'dyn_faction_crisis',
          build: () => ({
            title: `${locShort}: İki Klanın Ruh Damarı Çatışması`,
            threat: 'Orta-Yüksek',
            qiText: `İki yerel klan küçük bir ruh damarı için kılıç çekmiş. ${influenceNote}`,
            body: [
              `Vadi çıkışında iki yerel klanın elçileri karşı karşıya gelmiş. ${hasSect ? `${G.sect.name} mensubu olduğunu görünce` : `Aşamanı (${r.name}) görünce`} her iki taraf da senin hakemliğini veya desteğini istiyor.`
            ],
            choices: [
              { tag: 'Diplomasi / Hakem', tone: 'teal', text: 'Tarafsız arabuluculuk yap; iki klanın da saygısını ve +25 Ruh Taşı kazan.', run: () => { finishDyn(); G.stonesLow += 25; G.karma += 10; return { text: 'Kan dökülmeden anlaşma sağladın; iki klan da hediye sundu.', deltas: ['Anlık', '+25 Ruh Taşı', '+10 Karma'] }; } },
              { tag: 'Çıkar / Destek', tone: 'amber', text: 'Zengin olan klanın yanında dur; karşılığında seviyeli ekipman al.', run: () => { finishDyn(); G.equipBag.push(lootEquip); return { text: `Desteğinle üstünlük sağlayan klan sana "${lootEquip.name}" hediye etti.`, deltas: ['Anlık', `+1 ${lootEquip.name}`] }; } },
              { tag: 'Fırsatçılık', tone: 'rose', text: 'İki klan tartışırken damardan gizlice Qi ve ruh taşı çek!', run: () => { finishDyn(); const qi = addQiProgress(24); G.stonesLow += 18; return { text: 'Kimse fark etmeden damardan saf Qi ve 18 Taş aldın.', deltas: ['Anlık', `+%${qi} Qi`, '+18 Taş'] }; } },
              { tag: 'Kaos / Şeytani', tone: 'purple', text: 'İki tarafı kışkırtıp savaştır; enkazdan ganimet topla.', run: () => { finishDyn(); G.stonesLow += 42; G.karma -= 12; addHeartDemon(10); return { text: 'Savaşın ardından 42 Alt Ruh Taşı topladın.', deltas: ['Anlık', '+42 Taş', '-12 Karma', '+10 İç İblis'] }; } }
            ]
          })
        },
        // 3. Blood Feud Assassin / Bounty Ambush
        {
          id: 'dyn_ambush',
          build: () => {
            const foeName = rival ? `${rival.name}'in Suikastçısı` : 'Gölge Ödül Avcısı';
            return {
              title: `Karanlık Pusu: ${foeName}`,
              threat: 'Yüksek',
              qiText: `Havadaki öldürme niyeti aniden yoğunlaştı! ${rival ? `Eski düşmanın ${rival.name} izini sürmüş.` : 'Bölgedeki ödül avcıları peşinde.'}`,
              body: [
                `${locShort} geçidinde ${foeName} sislerin içinden fırlayıp yolunu kesti! Elinde parlayan zehirli bir hançer var.`
              ],
              choices: [
                { tag: 'Taktiksel Düello', tone: 'rose', text: 'Silahını çek ve suikastçıyla gerçek bir Taktiksel Düelloya gir!', run: () => { finishDyn(); setTimeout(() => openTacticalDuel({ name: foeName, maxHp: Math.round(r.power * 2.5 + 45), hp: Math.round(r.power * 2.5 + 45), atk: 12 + Math.floor(G.realmIdx * 0.6), rewardLow: 38 }), 50); return { text: `${foeName} ile ölümüne düelloya tutuşuyorsun!`, deltas: ['Anlık', 'Düello Başladı'] }; } },
                { tag: 'Tılsım / Zehir', tone: 'teal', text: 'Kurnazca Sis Tılsımı veya Zehir kullanıp pusuyu tersine çevir.', run: () => { finishDyn(); if ((G.inventory.talisman_mist || 0) > 0) { addInventory('talisman_mist', -1); G.stonesLow += 22; return { text: 'Sis Tılsımıyla suikastçıyı şaşırtıp kesesini kaptın!', deltas: ['Anlık', '-1 Sis Tılsımı', '+22 Taş'] }; } else { G.health = clamp(G.health - 12, 5, 100); return { text: 'Tılsımın yoktu; hafif sıyrıkla pusudan çıktın.', deltas: ['Anlık', '-12% Sağlık'] }; } } },
                { tag: 'Nüfuz / Gözdağı', tone: 'amber', text: `${r.name} auranı ve ${hasSect ? G.sect.name : 'ünvan'} nüfuzunu salıp suikastçıyı caydır.`, run: () => { finishDyn(); G.stonesLow += 15; return { text: 'Ezici baskını gören suikastçı bedelini ödeyemeyeceğini anlayıp geri çekildi.', deltas: ['Anlık', 'Yarasız Kurtuluş', '+15 Taş'] }; } },
                { tag: 'Acımasız', tone: 'purple', text: 'Suikastçıyı etkisiz hale getirip ruh özünü ve ekipmanını al!', run: () => { finishDyn(); G.soulEssence += 1; G.equipBag.push(lootEquip); G.health = clamp(G.health - 14, 5, 100); addHeartDemon(8); return { text: `Suikastçıyı indirip "${lootEquip.name}" ve 1 Ruh Özü aldın.`, deltas: ['Anlık', `+1 ${lootEquip.name}`, '+1 Ruh Özü', '-14% Sağlık'] }; } }
              ]
            };
          }
        },
        // 4. Ancient Sealed Vault / Ruin
        {
          id: 'dyn_vault',
          build: () => ({
            title: `${locShort}: Mühürlü Kadim Hazine Odası`,
            threat: 'Orta',
            qiText: 'Toprak altından kadim bir formasyon ışıltısı sızıyor.',
            body: [
              `Kayaların arasında yarı gömülü kadim bir hazine odası buldun. Kapıda karmaşık bir rün kilidi var; içeride "${lootEquip.name}" (${lootEquip.tierName}) ve eski şişeler parlıyor.`
            ],
            choices: [
              { tag: 'Formasyon / Zeka', tone: 'teal', text: 'Rün kilidini dikkatle çözüp tuzakları tetiklemeden içeri gir.', run: () => { finishDyn(); G.equipBag.push(lootEquip); gainProfessionXp('formation', 35); return { text: `Kilidi kusursuz çözdün! "${lootEquip.name}" artık senin.`, deltas: ['Anlık', `+1 ${lootEquip.name}`, 'Formasyon +35 XP'] }; } },
              { tag: 'Kaba Güç', tone: 'rose', text: 'Kapıyı doğrudan Qi darbesiyle parçala ve içerideki her şeyi kap!', run: () => { finishDyn(); G.equipBag.push(lootEquip); addInventory('bt_pill', 1); G.health = clamp(G.health - 14, 5, 100); return { text: 'Tuzak omzunu çizdi ama hem ekipmanı hem 1 Atılım Hapını aldın!', deltas: ['Anlık', `+1 ${lootEquip.name}`, '+1 Atılım Hapı', '-14% Sağlık'] }; } },
              { tag: 'Nadir İksir Ara', tone: 'amber', text: 'Sadece gizli raflardaki nadir doğa materyallerini ve hapları ara.', run: () => { finishDyn(); const drop = tryRareAttributeDrop(45); addInventory('spirit_herb', 2); return { text: drop ? `Gizli rafta efsanevi ${drop} buldun!` : '2 adet nadir Ruhani Kan Otu topladın.', deltas: ['Anlık', '+2 Kan Otu'] }; } },
              { tag: 'Müttefikle Paylaş', tone: 'purple', text: `${ally ? ally.name : 'Yakındaki bir gezgin'} ile odayı paylaşıp bağı güçlendir.`, run: () => { finishDyn(); if (ally) addNpcRelation(ally.name, 'Müttefik', 'Kadim hazine odasını paylaştınız.', 20); G.stonesLow += 30; return { text: 'Güvenilir bir paylaşım yaptın (+30 Taş).', deltas: ['Anlık', '+30 Taş', ally ? `${ally.name} +20` : 'İtibar Arttı'] }; } }
            ]
          })
        },
        // 5. Wandering Alchemist & Trade
        {
          id: 'dyn_alchemist',
          build: () => ({
            title: `Gezgin Simyacı ${newNpc.name} ile Karşılaşma`,
            threat: 'Düşük',
            qiText: 'Etraftan sıcak şifalı ot ve nadir iksir kokusu yayılıyor.',
            body: [
              `Yol kenarında küçük bir bronz ocak kuran gezgin simyacı ${newNpc.name}, elinde nadir bir "${lootTech.name}" parşömeni ve Atılım Hapı tutuyor.`
            ],
            choices: [
              { tag: 'Adil Takas', tone: 'teal', text: '20 Alt Ruh Taşı verip 1 Atılım Hapı ve 1 Arındırıcı Hap al.', run: () => { finishDyn(); if (G.stonesLow >= 20) { G.stonesLow -= 20; addInventory('bt_pill', 1); addInventory('detox_pill', 1); return { text: 'Harika bir takas yaptın!', deltas: ['Anlık', '-20 Taş', '+1 Atılım Hapı', '+1 Arındırıcı'] }; } return { text: '20 Ruh Taşın olmadığı için yalnızca sohbet edip ayrıldın.', deltas: ['Anlık', 'Yetersiz Taş'] }; } },
              { tag: 'Simya Yarışı', tone: 'amber', text: 'Simya bilginle onu etkile ve parşömeni ücretsiz kazan!', run: () => { finishDyn(); gainProfessionXp('alchemy', 40); if (!G.techniques.some(t => t.name === lootTech.name)) G.techniques.push(lootTech); return { text: `Bilgine hayran kaldı ve "${lootTech.name}" parşömenini hediye etti!`, deltas: ['Anlık', `Yeni Teknik: ${lootTech.name}`, 'Simya +40 XP'] }; } },
              { tag: 'Ot Satışı', tone: 'rose', text: 'Elindeki 1 Ruhani Kan Otunu yüksek fiyata (+28 Taş) sat.', run: () => { finishDyn(); if ((G.inventory.spirit_herb || 0) >= 1) { addInventory('spirit_herb', -1); G.stonesLow += 28; return { text: '1 Kan Otunu 28 Alt Ruh Taşına sattın.', deltas: ['Anlık', '-1 Kan Otu', '+28 Taş'] }; } G.stonesLow += 10; return { text: 'Otun yoktu ama ocağa yardım edip 10 Taş kazandın.', deltas: ['Anlık', '+10 Taş'] }; } },
              { tag: 'Yağma / Şeytani', tone: 'purple', text: 'Simyacıyı korkutup ocağındaki tüm haplara el koy.', run: () => { finishDyn(); addInventory('qi_pill', 2); G.karma -= 10; addHeartDemon(9); return { text: '2 Qi Hapı aldın ama simyacı loncası adını yazdı.', deltas: ['Anlık', '+2 Qi Hapı', '+9 İç İblis'] }; } }
            ]
          })
        },
        // 6. Rampaging Spirit Beast Pack
        {
          id: 'dyn_beasts',
          build: () => ({
            title: `${locShort}: Azgın Ruhani Canavar Sürüsü`,
            threat: 'Yüksek',
            qiText: 'Vahşi ulumalar vadiyi sarstı; canavar çekirdekleri güçlü enerji yayıyor.',
            body: [
              `Azgın bir ruhani canavar sürüsü ${locShort} yolundaki kervanlara saldırıyor. Sürünün başındaki Alfa canavarın sırtında nadir bir kristal parlıyor.`
            ],
            choices: [
              { tag: 'Alfa Avı', tone: 'rose', text: 'Doğrudan Alfa canavarı avla; çekirdeğini ve nadir hazineyi kap!', run: () => { finishDyn(); addInventory('beast_core', 2); G.equipBag.push(lootEquip); G.health = clamp(G.health - 12, 5, 100); return { text: `Alfayı devirdin! 2 Çekirdek ve "${lootEquip.name}" aldın.`, deltas: ['Anlık', '+2 Çekirdek', `+1 ${lootEquip.name}`, '-12% Sağlık'] }; } },
              { tag: 'Kervanı Koru', tone: 'teal', text: 'Ölümlü kervanı koruyup büyük Karma ve 32 Ruh Taşı kazan.', run: () => { finishDyn(); G.stonesLow += 32; G.karma += 12; return { text: 'Kervan başı minnetle 32 Alt Ruh Taşı sundu.', deltas: ['Anlık', '+32 Taş', '+12 Karma'] }; } },
              { tag: 'Terbiye / Gözlem', tone: 'amber', text: 'Sürünün hareketini izleyip Canavar Terbiyesi (+50 XP) ve 1 Kan Otu kazan.', run: () => { finishDyn(); gainProfessionXp('taming', 50); addInventory('spirit_herb', 1); return { text: 'Canavarların doğasını kavradın.', deltas: ['Anlık', 'Terbiye +50 XP', '+1 Kan Otu'] }; } },
              { tag: 'Karanlık Fırsat', tone: 'purple', text: 'Sürüyü yakındaki rakip klan kampına yönlendirip kaosta yağma yap.', run: () => { finishDyn(); G.stonesLow += 40; addHeartDemon(9); return { text: 'Kaosta 40 Alt Ruh Taşı topladın.', deltas: ['Anlık', '+40 Taş', '+9 İç İblis'] }; } }
            ]
          })
        },
        // 7. Celestial Phenomenon & Enlightenment
        {
          id: 'dyn_celestial',
          build: () => ({
            title: 'Göksel Doğa Olayı: Yıldırım Yarığı ve Göktaşı',
            threat: 'Orta',
            qiText: 'Gökyüzü mor ve altın şimşeklerle yarıldı; doğa yasaları çıplak gözle hissediliyor!',
            body: [
              `${locShort} semalarında nadir bir göksel yarık açıldı. Bu an birkaç dakika içinde kapanacak — tüm duyuların keskinleşti.`
            ],
            choices: [
              { tag: 'Doğa Yasası', tone: 'teal', text: 'Gök yarığındaki Uzay ve Zaman akışını incele (+%10 Uzay Yasası).', run: () => { finishDyn(); G.laws.space = Math.min(100, (G.laws.space || 0) + 10); const qi = addQiProgress(18); return { text: 'Uzay Yasasında büyük bir sezgi kazandın!', deltas: ['Anlık', 'Uzay Yasası +%10', `+%${qi} Qi`] }; } },
              { tag: 'Aydınlanma', tone: 'rose', text: 'Şimşeğin tam altına oturup tekniğinde Aydınlanma tetikle!', run: () => { finishDyn(); const msg = triggerEnlightenment('Gök yarığının ışığı zihnindeki tüm sisleri dağıttı!'); return { text: msg, deltas: ['Anlık', 'AYDINLANMA!'] }; } },
              { tag: 'Göktaşı Topla', tone: 'amber', text: 'Düşen göktaşı parçasından seviyeli silah/hazine çıkar!', run: () => { finishDyn(); G.equipBag.push(lootEquip); return { text: `Göktaşının içinden "${lootEquip.name}" (${lootEquip.tierName}) çıktı!`, deltas: ['Anlık', `+1 ${lootEquip.name}`] }; } },
              { tag: 'Beden Terbiyesi', tone: 'purple', text: 'Yıldırım Qi\'siyle bedenini döv (+1 Beden Gelişimi, -%10 Sağlık).', run: () => { finishDyn(); G.bodyLevel += 1; G.health = clamp(G.health - 10, 5, 100); return { text: 'Bedenin şimşekle sertleşti (+1 Beden Gelişimi)!', deltas: ['Anlık', 'Beden +1', '-10% Sağlık'] }; } }
            ]
          })
        },
        // 8. Secret Informant & Conspiracy
        {
          id: 'dyn_informant',
          build: () => ({
            title: `Gizli Muhbir: ${newNpc.name} ve Karanlık Sır`,
            threat: 'Düşük-Orta',
            qiText: 'Loş bir köşeden yüzü örtülü bir muhbir sana el işareti yapıyor.',
            body: [
              `Muhbir ${newNpc.name}, ${locShort} bölgesindeki büyük klanların gizlediği bir hazine ve ihanet sırrını 12 Alt Ruh Taşı karşılığında satmak istiyor.`
            ],
            choices: [
              { tag: 'Sır Satın Al', tone: 'teal', text: '12 Alt Ruh Taşı öde; Sır Defterine yeni ipucu ve +1 Sis Tılsımı al.', run: () => { finishDyn(); const p = Math.min(G.stonesLow, 12); G.stonesLow -= p; addClue(`${locShort} Gizli Raporu`, `${newNpc.name}'in verdiği istihbarat bölgedeki gizli güç dengelerini açığa çıkardı.`); addInventory('talisman_mist', 1); return { text: 'Değerli bir sır ve 1 Sis Tılsımı edindin.', deltas: ['Anlık', `-${p} Taş`, 'Yeni Sır', '+1 Sis Tılsımı'] }; } },
              { tag: 'Kurnazlık', tone: 'amber', text: 'Taş ödemeden bilgiyi ağzından al ve karşılığında koruma sözü ver.', run: () => { finishDyn(); addNpcRelation(newNpc.name, 'Saygılı / Borçlu', 'Gizli muhbirin oldu.', 24); G.stonesLow += 14; return { text: `${newNpc.name} artık senin adına bilgi topluyor (+14 Taş).`, deltas: ['Anlık', `${newNpc.name} +24`, '+14 Taş'] }; } },
              { tag: 'Tarikata Teslim', tone: 'rose', text: 'Muhbiri tarikat gözcülerine teslim edip ödül al.', run: () => { finishDyn(); G.stonesLow += 28; if (G.sect) G.sect.contrib += 40; return { text: 'Tarikat ödül olarak 28 Alt Ruh Taşı verdi.', deltas: ['Anlık', '+28 Taş', G.sect ? '+40 Katkı' : 'İtibar'] }; } },
              { tag: 'Sustur / Yağma', tone: 'purple', text: 'Muhbiri susturup tüm notlarını ve kesesini zorla al.', run: () => { finishDyn(); G.stonesLow += 32; addHeartDemon(9); G.karma -= 10; return { text: '32 Alt Ruh Taşı aldın ama karanlık iz bıraktın.', deltas: ['Anlık', '+32 Taş', '+9 İç İblis'] }; } }
            ]
          })
        },
        // 9. Underground Black Market Auction
        {
          id: 'dyn_black_auction',
          build: () => {
            const bidCost = 30 + Math.min(45, G.realmIdx * 3);
            return {
              title: `${locShort}: Maskeli Kara Borsa Müzayedesi`,
              threat: 'Orta',
              qiText: `Yeraltı mahzeninde maskeli gezginler fısıldaşıyor. ${influenceNote}`,
              body: [
                `Gece yarısı yalnızca davetlilerin girebildiği kara borsa çadırına sızdın. Kürsüde "${lootEquip.name}" (${lootEquip.tierName}) açık artırmaya çıkarıldı; açılış fiyatı ${bidCost} Alt Ruh Taşı.`
              ],
              choices: [
                { tag: 'Teklif Ver', tone: 'amber', text: `${bidCost} Alt Ruh Taşı ödeyip "${lootEquip.name}" eşyasını doğrudan al.`, run: () => { finishDyn(); if (G.stonesLow >= bidCost) { G.stonesLow -= bidCost; G.equipBag.push(lootEquip); return { text: `Açık artırmayı kazandın! "${lootEquip.name}" çantana eklendi.`, deltas: ['Anlık', `-${bidCost} Taş`, `+1 ${lootEquip.name}`] }; } return { text: `${bidCost} Alt Ruh Taşın yetmediği için teklif veremeden ayrıldın.`, deltas: ['Anlık', 'Yetersiz Taş'] }; } },
                { tag: 'Sahte Parşömen', tone: 'teal', text: 'Kurnazlıkla sahte bir mühür gösterip komisyoncudan bilgi ve +26 Taş kopar.', run: () => { finishDyn(); G.stonesLow += 26; addClue('Kara Borsa Ağı', `${locShort} kara borsasını yöneten gizli tarikat aracılarının izini buldun.`); return { text: 'Komisyoncu blöfünü yuttu! +26 Taş ve yeni bir ipucu edindin.', deltas: ['Anlık', '+26 Taş', 'Yeni Sır'] }; } },
                { tag: 'Çıkışta Pusu', tone: 'rose', text: 'Müzayedeyi kazanan zayıf rakibi sokak arasında bekleyip eşyayı kap!', run: () => { finishDyn(); if (rand(1, 100) <= clamp(45 + Math.round((power - r.power) * 0.25), 35, 90)) { G.equipBag.push(lootEquip); G.bounty = (G.bounty || 0) + 12; addHeartDemon(7); return { text: `Karanlık sokakta "${lootEquip.name}" eşyasını ele geçirdin!`, deltas: ['Anlık', `+1 ${lootEquip.name}`, '+12 Ödül', '+7 İç İblis'] }; } G.health = clamp(G.health - 15, 5, 100); return { text: 'Alıcının korumaları seni fark edip püskürttü.', deltas: ['Anlık', '-15% Sağlık'] }; } },
                { tag: 'Baskın / İhbar', tone: 'purple', text: 'Bölge muhafızlarına kara borsayı ihbar edip ödül ve Karma kazan.', run: () => { finishDyn(); G.stonesLow += 34; G.karma += 10; return { text: 'Muhafızlar baskın yaptı; ihbar ödülü olarak 34 Alt Ruh Taşı aldın.', deltas: ['Anlık', '+34 Taş', '+10 Karma'] }; } }
              ]
            };
          }
        },
        // 10. Ancient Sword / Dao Stele Resonance
        {
          id: 'dyn_sword_stele',
          build: () => ({
            title: `${locShort}: Kadim Kılıç Steli ve Dao Yankısı`,
            threat: 'Orta',
            qiText: 'Yosun tutmuş dev dikilitaştan bin yıllık keskin bir kılıç niyeti yayılıyor.',
            body: [
              `Sislerin arasındaki kadim kılıç stelinin önünde birkaç gelişimci diz çökmüş ancak hiçbiri kılıç baskısına dayanamamış. Stelin üzerindeki oyuklarda "${lootTech.name}" tekniğinin özü titriyor.`
            ],
            choices: [
              { tag: 'Kavrayış / Teknik', tone: 'teal', text: `Kavrayışını (${getAttr('comprehension')}) odaklayıp "${lootTech.name}" tekniğini çöz.`, run: () => { finishDyn(); if (!G.techniques.some(t => t.name === lootTech.name)) G.techniques.push(lootTech); const qi = addQiProgress(20); return { text: `Stelin kılıç niyeti zihnine aktı! "${lootTech.name}" artık senin.`, deltas: ['Anlık', `Yeni Teknik: ${lootTech.name}`, `+%${qi} Qi`] }; } },
              { tag: 'Kılıç Yasası', tone: 'amber', text: 'Stelin özündeki Kılıç Yasasını em (+%10 Kılıç Yasası).', run: () => { finishDyn(); G.laws.sword = Math.min(100, (G.laws.sword || 0) + 10); return { text: 'Kılıç Yasası kavrayışın keskinleşti (+%10)!', deltas: ['Anlık', 'Kılıç Yasası +%10'] }; } },
              { tag: 'Baskıya Diren', tone: 'rose', text: 'Stelin öldürme aurasıyla doğrudan çarpışarak ruh gücünü büyüt (+1 Ruh Seviyesi, -%10 Sağlık).', run: () => { finishDyn(); G.soulLevel += 1; G.health = clamp(G.health - 10, 5, 100); return { text: 'Acıya dayandın ve ruh denizin genişledi (+1 Ruh Gelişimi)!', deltas: ['Anlık', 'Ruh +1', '-10% Sağlık'] }; } },
              { tag: 'Steli Parçala', tone: 'purple', text: 'Stelin altındaki gizli mührü kırıp içindeki kılıç özünü ve ruh taşlarını al.', run: () => { finishDyn(); G.stonesLow += 36; addInventory('spirit_herb', 1); G.karma -= 8; return { text: 'Stel çatladı; altından 36 Taş ve 1 Kan Otu çıktı.', deltas: ['Anlık', '+36 Taş', '+1 Kan Otu', '-8 Karma'] }; } }
            ]
          })
        },
        // 11. Fugitive Sect Disciple Dilemma
        {
          id: 'dyn_fugitive_disciple',
          build: () => ({
            title: `Kaçak Tarikat Müridi: ${newNpc.name}`,
            threat: 'Orta-Yüksek',
            qiText: `Yaralı bir gelişimci peşindeki tarikat gözcülerinden kaçıyor. ${influenceNote}`,
            body: [
              `Kanlar içindeki ${newNpc.realmLabel} müridi ${newNpc.name} ayaklarına kapandı. Elinde eski tarikatından kaçırdığı "${lootTech.name}" parşömeni var; ufukta ise takipçilerin kılıç ışıkları parlıyor.`
            ],
            choices: [
              { tag: 'Koru / Sığınak', tone: 'teal', text: `${newNpc.name}'i gizle ve takipçileri yanlış yöne savur; dostluk ve teknik kazan.`, run: () => { finishDyn(); addNpcRelation(newNpc.name, 'Müttefik', 'Hayatını kurtardın.', 38); if (!G.techniques.some(t => t.name === lootTech.name)) G.techniques.push(lootTech); G.karma += 10; return { text: `${newNpc.name} minnetle "${lootTech.name}" parşömenini sana emanet etti!`, deltas: ['Anlık', `${newNpc.name}: Müttefik`, `Yeni Teknik: ${lootTech.name}`, '+10 Karma'] }; } },
              { tag: 'Takipçilere Sat', tone: 'amber', text: 'Kaçağı peşindeki gözcülere teslim et; 35 Ruh Taşı ve Tarikat Katkısı al.', run: () => { finishDyn(); G.stonesLow += 35; if (G.sect) G.sect.contrib += 45; addNpcRelation(newNpc.name, 'Kan Davalı', 'Onu gözcülere teslim ettin.', -65); return { text: 'Gözcüler kaçağı zincirleyip sana 35 Alt Ruh Taşı ödedi.', deltas: ['Anlık', '+35 Taş', G.sect ? '+45 Katkı' : 'İtibar'] }; } },
              { tag: 'Sorgula / Hazine', tone: 'rose', text: 'İki tarafı da oyala; kaçağın üzerindeki ekipmanı alıp izini kaybettir.', run: () => { finishDyn(); G.equipBag.push(lootEquip); G.stonesLow += 18; return { text: `Kargaşada "${lootEquip.name}" ve 18 Taş ile sıyrıldın.`, deltas: ['Anlık', `+1 ${lootEquip.name}`, '+18 Taş'] }; } },
              { tag: 'Kanlı Son', tone: 'purple', text: 'Takipçiler gelmeden kaçağın ruh özünü em ve tüm eşyalarını al.', run: () => { finishDyn(); G.soulEssence += 1; G.stonesLow += 28; addHeartDemon(10); G.karma -= 14; return { text: 'Karanlık bir hasat: +1 Ruh Özü ve +28 Alt Ruh Taşı.', deltas: ['Anlık', '+1 Ruh Özü', '+28 Taş', '+10 İç İblis'] }; } }
            ]
          })
        },
        // 12. Blood Moon Spirit Herb & Rival Alchemist
        {
          id: 'dyn_blood_moon_herb',
          build: () => ({
            title: `${locShort}: Kanlı Ay Çiçeği ve Rakip Simyacı`,
            threat: 'Orta',
            qiText: 'Kızıl ay ışığında yüz yılda bir açan ruhani bir çiçek parlıyor!',
            body: [
              `Uçurum kenarında nadir bir Kanlı Ay Ruh Çiçeği açmak üzere. Tam uzanacakken ${newNpc.realmLabel} seviyesindeki ${newNpc.name} de aynı çiçeğe göz diktiğini belli etti.`
            ],
            choices: [
              { tag: 'Hızlı Hasat', tone: 'teal', text: 'Şans ve çevikliğini kullanarak çiçeği ondan önce kopar (+2 Kan Otu, +1 Atılım Hapı).', run: () => { finishDyn(); addInventory('spirit_herb', 2); addInventory('bt_pill', 1); gainProfessionXp('alchemy', 30); return { text: 'Çiçeği tam zamanında topladın! Simya bilgin de arttı.', deltas: ['Anlık', '+2 Kan Otu', '+1 Atılım Hapı', 'Simya +30 XP'] }; } },
              { tag: 'Paylaş / Ortaklık', tone: 'amber', text: `${newNpc.name} ile çiçeği yarı yarıya bölüş ve dostluk kur.`, run: () => { finishDyn(); addInventory('spirit_herb', 1); addInventory('detox_pill', 1); addNpcRelation(newNpc.name, 'Müttefik', 'Kanlı Ay Çiçeğini paylaştınız.', 26); return { text: 'Adil bir paylaşım yaptınız; hem 1 Kan Otu hem 1 Arındırıcı Hap aldın.', deltas: ['Anlık', '+1 Kan Otu', '+1 Arındırıcı', `${newNpc.name} +26`] }; } },
              { tag: 'Düello ile Al', tone: 'rose', text: 'Çiçeğin tamamı için rakiple çarpış — kazanırsan nadir nitelik hazinesi şansı!', run: () => { finishDyn(); if (rand(1, 100) <= clamp(52 + Math.round((power - r.power) * 0.25), 35, 92)) { const drop = tryRareAttributeDrop(55); addInventory('spirit_herb', 2); G.stonesLow += 20; return { text: drop ? `Rakibi devirdin ve çiçeğin kökünde efsanevi ${drop} buldun!` : 'Rakibi devirip 2 Kan Otu ve 20 Taş aldın!', deltas: ['Anlık', '+2 Kan Otu', '+20 Taş'] }; } G.health = clamp(G.health - 14, 5, 100); return { text: 'Rakip çiçeği kapıp sislerin içine kaçtı.', deltas: ['Anlık', '-14% Sağlık'] }; } },
              { tag: 'Zehirli Tuzak', tone: 'purple', text: 'Çiçeğin etrafına zehirli sis bırakıp rakibi felç et; hem çiçeği hem kesesini al.', run: () => { finishDyn(); addInventory('spirit_herb', 2); G.stonesLow += 30; addHeartDemon(8); G.karma -= 10; return { text: 'Zehirli hamle işe yaradı: +2 Kan Otu ve +30 Taş.', deltas: ['Anlık', '+2 Kan Otu', '+30 Taş', '+8 İç İblis'] }; } }
            ]
          })
        },
        // 13. Mist River Ghost Ship Mystery
        {
          id: 'dyn_ghost_ship',
          build: () => ({
            title: 'Sisli Nehirde Kadim Hayalet Tekne',
            threat: 'Yüksek',
            qiText: 'Su yüzeyinden buz gibi Yin Qi yükseliyor; fenerleri yeşil yanan bir tekne kıyıya yanaştı.',
            body: [
              `${locShort} kıyısındaki karanlık sulardan küreksiz ilerleyen eski bir hayalet tekne belirdi. Güvertede kimse yok ama kaptan kamarasından "${lootEquip.name}" (${lootEquip.tierName}) ve eski bir kemik flütün yankısı geliyor.`
            ],
            choices: [
              { tag: 'Ruhsal İrade', tone: 'teal', text: `İradeni (${getAttr('willpower')}) koruyarak kamaraya gir ve hazineyi al.`, run: () => { finishDyn(); G.equipBag.push(lootEquip); G.soulLevel += 1; return { text: `Hayalet fısıltılarına direndin! "${lootEquip.name}" ve +1 Ruh Gelişimi kazandın.`, deltas: ['Anlık', `+1 ${lootEquip.name}`, 'Ruh +1'] }; } },
              { tag: 'Yin Qi Em', tone: 'purple', text: 'Teknedeki saf Yin enerjisini bedenine çek (+%30 Qi, +8% İç İblis).', run: () => { finishDyn(); const qi = addQiProgress(30); const hd = addHeartDemon(8); return { text: 'Buz gibi Yin Qi meridyenlerini hızla doldurdu!', deltas: ['Anlık', `+%${qi} Qi`, `+${hd}% İç İblis`] }; } },
              { tag: 'Arındır / Formasyon', tone: 'amber', text: 'Teknedeki lanetli mührü bozup huzursuz ruhları özgür bırak (+15 Karma, +28 Taş).', run: () => { finishDyn(); G.karma += 15; G.stonesLow += 28; gainProfessionXp('formation', 40); return { text: 'Mühür dağılırken güverteden 28 Alt Ruh Taşı kaldı.', deltas: ['Anlık', '+15 Karma', '+28 Taş', 'Formasyon +40 XP'] }; } },
              { tag: 'Uzak Dur / Gözlem', tone: 'rose', text: 'Tekneye binme; kıyıdan rotayı izleyip Sır Defterine kadim harita not et.', run: () => { finishDyn(); addClue('Hayalet Tekne Rotası', `${locShort} sularında beliren hayalet teknenin kayıp bir yeraltı mezarına gittiğini fark ettin.`); G.stonesLow += 15; return { text: 'Güvenli mesafeden önemli bir ipucu ve 15 Taş buldun.', deltas: ['Anlık', 'Yeni Sır', '+15 Taş'] }; } }
            ]
          })
        },
        // 14. Companion / Ally Honor Trial (Arrogant Young Master Confrontation)
        {
          id: 'dyn_companion_honor',
          build: () => {
            const partnerName = (G.daoCompanions && G.daoCompanions.length > 0)
              ? pick(G.daoCompanions)
              : (ally ? ally.name : newNpc.name);
            const isBonded = (G.daoCompanions || []).includes(partnerName);
            return {
              title: `Onur Sınavı: ${partnerName} ve Kibirli Genç Efendi`,
              threat: 'Orta-Yüksek',
              qiText: `${isBonded ? `Dao Eşin ${partnerName}` : partnerName} ile ${locShort} çayevinde dinlenirken kibirli bir klan varisi masanıza yaklaştı!`,
              body: [
                `Altın işlemeli cübbeli kibirli bir genç efendi, yanındaki korumalarına güvenerek ${partnerName} hakkında saygısız sözler sarf etti ve ${isBonded ? 'Dao eşinin' : 'yanındaki kişinin'} elindeki yeşim kolyeyi talep etti.`
              ],
              choices: [
                { tag: 'Onuru Savun (Düello)', tone: 'rose', text: 'Kılıcını çek ve kibirli genç efendiye dersini ver!', run: () => { finishDyn(); addNpcRelation(partnerName, 'Müttefik', 'Onurunu tüm çayevinin önünde savundun.', 18); setTimeout(() => openTacticalDuel({ name: 'Kibirli Klan Varisi', maxHp: Math.round(r.power * 2.3 + 40), hp: Math.round(r.power * 2.3 + 40), atk: 11 + Math.floor(G.realmIdx * 0.5), rewardLow: 42 }), 50); return { text: `${partnerName} için kılıcını çektin — tüm çayevinin gözü önünde düello başlıyor!`, deltas: ['Anlık', `${partnerName} +18`, 'Düello Başladı'] }; } },
                { tag: 'Ezici Aura / Nüfuz', tone: 'amber', text: `${r.name} auranı ve ${hasSect ? G.sect.name : 'ünvan'} ağırlığını salıp masayı titret!`, run: () => { finishDyn(); addNpcRelation(partnerName, 'Müttefik', 'Baskın auranla rakibi diz çöktürdün.', 14); G.stonesLow += 30; return { text: 'Genç efendi bembeyaz kesilip özür diledi ve 30 Alt Ruh Taşı tazminat bıraktı!', deltas: ['Anlık', `${partnerName} +14`, '+30 Taş'] }; } },
                { tag: 'Soğukkanlı Çıkış', tone: 'teal', text: `${partnerName}'in elini tutup zarif bir sözle kibirli varisi rezil et ve oradan ayrıl.`, run: () => { finishDyn(); addNpcRelation(partnerName, 'Müttefik', 'Zarafetle gerilimi çözdün.', 12); G.karma += 8; return { text: 'Tüm çayevindeki gezginler senin soğukkanlılığını alkışladı (+8 Karma).', deltas: ['Anlık', `${partnerName} +12`, '+8 Karma'] }; } },
                { tag: 'Gece İntikamı', tone: 'purple', text: 'Şimdilik gülümse; gece vakti klan varisinin odasına sızıp hazinesini al.', run: () => { finishDyn(); G.equipBag.push(lootEquip); G.stonesLow += 25; addHeartDemon(7); addNpcRelation(partnerName, 'Müttefik', 'Gizlice intikamını aldın.', 10); return { text: `Gece sessizce "${lootEquip.name}" ve 25 Taşı alıp geri döndün.`, deltas: ['Anlık', `+1 ${lootEquip.name}`, '+25 Taş', `${partnerName} +10`] }; } }
              ]
            };
          }
        },
        // 15. Ancient Race Envoy Diplomatic Visit
        {
          id: 'dyn_race_envoy',
          build: () => {
            ensureRaceState();
            const rc = pick(ANCIENT_RACES);
            const st = G.races[rc.id];
            return {
              title: `Kadim Irk Elçisi: ${rc.name} Mesajı`,
              threat: 'Düşük-Orta',
              qiText: `${rc.name} (${st.stance}) sancağını taşıyan özel bir elçi ${locShort} sınırında seni buldu.`,
              body: [
                `${rc.name} elçisi, liderleri ${rc.leader} adına mühürlü bir yeşim tomarı getirdi. Klanın mevcut tutumu "${st.stance}" — elçi senden bölge siyasetinde bir karar bekliyor.`
              ],
              choices: [
                { tag: 'Dostluk / Hediye', tone: 'teal', text: `Elçiyi ağırlayıp 15 Taş hediye gönder (${rc.name} +20 İlişki).`, run: () => { finishDyn(); const p = Math.min(G.stonesLow, 15); G.stonesLow -= p; st.relation = clamp(st.relation + 20, -100, 100); addNpcRelation(rc.leader, 'Saygılı', `${rc.name} elçisini ağırladın.`, 12); return { text: `${rc.name} ile bağların güçlendi (+20)!`, deltas: ['Anlık', `-${p} Taş`, `${rc.name} +20`] }; } },
                { tag: 'Yasa Paylaşımı', tone: 'amber', text: 'Elçiyle Doğa Yasası tartışıp +8% yasa kavrayışı ve +25 Taş kazan.', run: () => { finishDyn(); if (G.laws && rc.lawKey) G.laws[rc.lawKey] = Math.min(100, (G.laws[rc.lawKey] || 0) + 8); G.stonesLow += 25; return { text: `${rc.name} kadim bilgisinden +%8 Yasa kavradın!`, deltas: ['Anlık', 'Yasa +%8', '+25 Taş'] }; } },
                { tag: 'Gözdağı / Haraç', tone: 'rose', text: 'Elçiye gücünü gösterip geçiş haracı (+45 Alt Taş) talep et.', run: () => { finishDyn(); G.stonesLow += 45; st.relation = clamp(st.relation - 18, -100, 100); return { text: 'Elçi çekinerek 45 Alt Ruh Taşı ödedi.', deltas: ['Anlık', '+45 Taş', `${rc.name} -18`] }; } }
              ]
            };
          }
        },
        // 16. Automated Kin / Clan Crisis Event
        {
          id: 'dyn_kin_crisis',
          build: () => {
            const kin = (G.dynamicCast && G.dynamicCast.length > 0) ? pick(G.dynamicCast) : null;
            const targetName = kin ? kin.name : (ally ? ally.name : 'Prenses Lin Xue');
            const descLine = kin
              ? `${kin.kinOf}'ın ${kin.kinRel.toLowerCase()} olan ${kin.name} (${kin.raceName}), klan içi bir mirasa göz diken rakipler tarafından ${locShort} dışında köşeye sıkıştırılmış!`
              : `${targetName}'ın klanı ${locShort} civarında rakip bir mezhebin baskısıyla karşı karşıya; acil destek haberi ulaştı.`;
            return {
              title: `Klan & Akraba Krizi: ${targetName}`,
              threat: 'Orta-Yüksek',
              qiText: 'Acil bir yeşim işaret fişeği gökyüzünde parladı!',
              body: [descLine],
              choices: [
                { tag: 'Korumaya Koş', tone: 'teal', text: `${targetName}'ın yanında durup rakipleri dağıt (+24 İlişki, +35 Taş, +10 Karma).`, run: () => { finishDyn(); addNpcRelation(targetName, 'Müttefik', 'Klan krizinde hayatını korudun.', 24); G.stonesLow += 35; G.karma += 10; return { text: `${targetName} minnetle sana sarıldı ve 35 Taş sundu!`, deltas: ['Anlık', `${targetName} +24`, '+35 Taş', '+10 Karma'] }; } },
                { tag: 'Taktiksel Düello', tone: 'rose', text: 'Rakip klan şampiyonuna doğrudan meydan oku ve ganimetini kap!', run: () => { finishDyn(); addNpcRelation(targetName, 'Müttefik', 'Rakip şampiyonu devirdin.', 28); setTimeout(() => openTacticalDuel({ name: 'Rakip Klan Şampiyonu', maxHp: Math.round(r.power * 2.4 + 45), hp: Math.round(r.power * 2.4 + 45), atk: 12 + Math.floor(G.realmIdx * 0.6), rewardLow: 48 }), 50); return { text: `${targetName} için düelloya çıkıyorsun!`, deltas: ['Anlık', `${targetName} +28`, 'Düello'] }; } },
                { tag: 'Çıkar Anlaşması', tone: 'amber', text: 'Yardım karşılığında klanın nadir ekipmanını talep et.', run: () => { finishDyn(); G.equipBag.push(lootEquip); addNpcRelation(targetName, 'Borçlu', 'Karşılıklı anlaşmayla yardım ettin.', 10); return { text: `"${lootEquip.name}" karşılığında krizi çözdün.`, deltas: ['Anlık', `+1 ${lootEquip.name}`, `${targetName} +10`] }; } }
              ]
            };
          }
        },
        // 17. Noble Gala & Charisma Diplomacy
        {
          id: 'dyn_charisma_gala',
          build: () => {
            const cha = getAttr('charisma');
            return {
              title: `${locShort}: Soylu Çay Köşkü & Karizma Sınavı`,
              threat: 'Düşük',
              qiText: `Bölgenin en seçkin tarikat varisleri ve hanımefendileri şölende toplanmış. Karizman: ${cha}/10.`,
              body: [
                `Fenerlerle süslü göl köşkünde seçkin klanlar arası bir çay davetine katıldın. Burada kılıçtan çok zarafet, Karizma (${cha}) ve nüfuz konuşuyor.`
              ],
              choices: [
                { tag: `Karizma (${cha})`, tone: 'teal', text: 'Zarif hitabetin ve auranla tüm salonu etkile (Yüksek Karizmada dev ödül!).', run: () => { finishDyn(); const bonus = Math.round(25 + cha * 6); G.stonesLow += bonus; G.karma += 8; if (cha >= 8) { const drop = tryRareAttributeDrop(40); return { text: `Eşsiz karizmanla herkesi büyüledin! +${bonus} Taş${drop ? ` ve ${drop}` : ''}!`, deltas: ['Anlık', `+${bonus} Taş`, '+8 Karma'] }; } return { text: `Salonda saygınlık kazandın (+${bonus} Alt Taş).`, deltas: ['Anlık', `+${bonus} Taş`, '+8 Karma'] }; } },
                { tag: 'Harem / Eşle Parla', tone: 'rose', text: 'Varsa Dao Eşinle birlikte salona girip +15 Uyum ve +12 İlişki kazan.', run: () => { finishDyn(); G.haremHarmony = clamp((G.haremHarmony || 85) + 15, 0, 100); if (G.daoCompanions && G.daoCompanions.length) addNpcRelation(G.daoCompanions[0], 'Dao Yoldaşı', 'Şölende göz kamaştırdınız.', 12); G.stonesLow += 20; return { text: 'Tüm davetliler uyumunuzu kıskandı (+%15 Uyum, +20 Taş)!', deltas: ['Anlık', 'Uyum +%15', '+20 Taş'] }; } },
                { tag: 'Gizli Kulak Misafiri', tone: 'purple', text: 'Klan yaşlılarının fısıltılarını dinleyip Sır Defterine ipucu ekle (+1 Sis Tılsımı).', run: () => { finishDyn(); addClue('Soylu Köşk Fısıltısı', `${locShort} klanlarının gizli ittifak planlarını öğrendin.`); addInventory('talisman_mist', 1); return { text: 'Değerli bir istihbarat ve 1 Sis Tılsımı edindin.', deltas: ['Anlık', 'Yeni Sır', '+1 Sis Tılsımı'] }; } }
              ]
            };
          }
        },
        // 18. Upper Immortal Realm Celestial Envoy / Trial
        {
          id: 'dyn_immortal_envoy',
          build: () => {
            const asc = G.ascensionTier || 0;
            return {
              title: asc > 0 ? `Üst Diyar Katman ${asc}: Göksel Elçi Sınaması` : 'Göklerden İnen Altın Işık: Ölümsüz Yankısı',
              threat: 'Yüksek',
              qiText: asc > 0 ? 'Üst Ölümsüz Diyar yasaları etrafında yankılanıyor!' : 'Bulutların arasından kadim bir Ölümsüzün mühürlü yansıması belirdi.',
              body: [
                asc > 0
                  ? `Üst Diyar Katman ${asc} statün göksel gözcülerin dikkatini çekti. Altın zırhlı bir Gök Elçisi seni yeni bir ölümsüzlük sınavına davet ediyor.`
                  : `${locShort} zirvesinde göklerden süzülen saf bir Ölümsüz Yankısı belirdi; bu nadir karşılaşma sıradan gelişimcilere yüzyılda bir nasip olur.`
              ],
              choices: [
                { tag: 'Göksel Kavrayış', tone: 'teal', text: 'Ölümsüz yankısının Dao ritmini em (+%12 Uzay veya Zaman Yasası, +%25 Qi).', run: () => { finishDyn(); const lk = pick(['space', 'time']); G.laws[lk] = Math.min(100, (G.laws[lk] || 0) + 12); const qi = addQiProgress(25); return { text: `Göksel ritim zihnine işlendi (+%12 ${lk === 'space' ? 'Uzay' : 'Zaman'} Yasası)!`, deltas: ['Anlık', 'Yasa +%12', `+%${qi} Qi`] }; } },
                { tag: 'Ölümsüz Hazinesi', tone: 'amber', text: `Gök ışığının bıraktığı sandığı aç (+${asc > 0 ? 2 : 1} Orta Taş + Sınır Aşan İksir Şansı).`, run: () => { finishDyn(); const mGain = asc > 0 ? 2 : 1; G.stonesMid += mGain; const drop = tryRareAttributeDrop(45); return { text: `Göksel sandıktan +${mGain} Orta Ruh Taşı${drop ? ` ve ${drop}` : ''} çıktı!`, deltas: ['Anlık', `+${mGain} Orta Taş`] }; } },
                { tag: 'Ruh & Beden Yükselişi', tone: 'purple', text: 'Göksel baskıya dayanıp +1 Beden ve +1 Ruh Gelişimi kazan (-%12 Sağlık).', run: () => { finishDyn(); G.bodyLevel += 1; G.soulLevel += 1; G.health = clamp(G.health - 12, 5, 100); return { text: 'Hem bedenin hem ruhun göksel ışıkla güçlendi!', deltas: ['Anlık', 'Beden +1', 'Ruh +1', '-12% Sağlık'] }; } }
              ]
            };
          }
        }
      ];

      if (!Array.isArray(G.story.recentDynIds)) G.story.recentDynIds = [];
      let fresh = templates.filter(t => !G.story.recentDynIds.includes(t.id));
      if (fresh.length === 0) {
        const last = G.story.recentDynIds[G.story.recentDynIds.length - 1];
        G.story.recentDynIds = last ? [last] : [];
        fresh = templates.filter(t => t.id !== last);
      }
      const chosen = pick(fresh);
      G.story.recentDynIds.push(chosen.id);
      if (G.story.recentDynIds.length > 13) G.story.recentDynIds.shift();

      const built = chosen.build();
      built.id = chosen.id + '_' + Date.now();
      built.arcName = 'Dinamik Dünya Örgüsü';
      built.arcStepLabel = 'Aşama & Nüfuz Uyumlu';
      built.isDynamic = true;
      return built;
    }

    function getActiveMainArc() {
      const startLoc = G.startLocationId || G.locationId;
      let arc = STORY_ARCS[G.story.arcIdx % STORY_ARCS.length];
      if (G.story.arcIdx === 0 && G.story.cycle === 1 && LOCATION_OPENING_ARCS[startLoc]) {
        arc = LOCATION_OPENING_ARCS[startLoc];
      }
      return arc;
    }

    function applySceneContinuity(scene, loc) {
      if (!scene || !Array.isArray(scene.body)) return scene;
      const fullText = `${scene.title || ''} ${scene.body.join(' ')}`;
      const notes = [];
      (G.npcs || []).forEach(n => {
        if (!n.name || !fullText.includes(n.name)) return;
        if (n.dead) {
          notes.push(`⚑ Kurgu Sürekliliği: ${n.name} daha önce öldüğü için sahnedeki rolünü onun ardılları ve bıraktığı izler üstleniyor.`);
        } else if (n.status === 'Ruh Kölesi') {
          notes.push(`⚑ Ruh Mührü: ${n.name} artık senin Ruh Kölen — bu sahnede iradene karşı koyamıyor ve gizli işaretini bekliyor.`);
        } else if ((G.daoCompanions || []).includes(n.name)) {
          notes.push(`✦ Dao Eşi Bağı: ${n.name} artık senin Dao Eşin — sahnedeki gerilimde sana derin bir güvenle omuz veriyor.`);
        }
      });
      if (notes.length > 0) {
        scene.body = [...scene.body, ...notes.slice(0, 2)];
      }
      const canonLocChecks = [
        { kw: 'Kızıl Sis Tarikatı', id: 'crimson_sect' },
        { kw: 'Kırık Kılıç', id: 'broken_sword_town' },
        { kw: 'Kemik Vadisi', id: 'bone_valley' },
        { kw: 'Gök Kılıcı Zirvesi', id: 'sky_sword_peak' }
      ];
      const mismatch = canonLocChecks.find(c => fullText.includes(c.kw) && loc.id !== c.id);
      if (mismatch) {
        scene.qiText = `📍 Konum Köprüsü (${loc.name.split('—')[0].trim()}): Bu olayın yankıları ve haberci yeşim tableti bulunduğun bölgeye ulaştı. | ` + (scene.qiText || '');
      }
      return scene;
    }

    function refreshActiveSceneIfSafe() {
      if (!G || G.gameOver || !G.story) return;
      if (!G.story.dynamicActive) {
        G.currentScene = buildScene();
      }
    }

    function buildScene() {
      const loc = getLocationObj();
      const r = getRealmObj();
      if (!G.story) G.story = { arcIdx: 0, step: 0, cycle: 1, choice1: null, choice2: null, lastSummary: '', bridgeNote: '', activeSideId: null, sideProgress: { lost_furnace: 0, ghost_caravan: 0, sword_shadow: 0, blood_cub: 0 } };
      if (!G.story.sideProgress) G.story.sideProgress = { lost_furnace: 0, ghost_caravan: 0, sword_shadow: 0, blood_cub: 0 };

      if (G.story.dynamicActive) {
        return generateDynamicContextScene();
      }
      if (G.story.activeSideId) {
        const ss = SIDE_STORIES.find(x => x.id === G.story.activeSideId);
        if (ss) {
          const stIdx = clamp(G.story.sideProgress[ss.id] || 0, 0, ss.steps.length - 1);
          const sc = ss.steps[stIdx](loc, r);
          sc.arcName = ss.name;
          sc.arcStepLabel = `Sahne ${stIdx + 1}/${ss.steps.length}`;
          sc.isSide = true;
          return applySceneContinuity(sc, loc);
        }
      }

      const arc = getActiveMainArc();
      const ARC_MIN_REALM = [0, 1, 3, 5, 8, 10, 14, 18];
      const reqMinRealm = G.story.cycle === 1 ? (ARC_MIN_REALM[G.story.arcIdx] || 0) : 0;
      if (reqMinRealm > 0 && G.realmIdx < reqMinRealm) {
        const reqR = getRealmObj(reqMinRealm);
        return {
          id: `realm_gate_${G.story.arcIdx}`,
          title: `Aşama Eşiği: ${arc.name}`,
          threat: 'Hazırlık',
          arcName: `Kitap ${G.story.arcIdx + 1}/${STORY_ARCS.length} · Aşama Kilidi`,
          arcStepLabel: `Gereken: ${reqR.name} (${reqR.sub})`,
          isSide: false,
          isRealmGate: true,
          qiText: `Mevcut Aşaman: ${r.name} (${r.sub}) · Qi: %${G.qiProgress}. "${arc.name}" bölümü için en az ${reqR.name} (${reqR.sub}) gücüne ulaşmalısın.`,
          body: [
            `Önceki olayların ardından ufukta "${arc.name}" fırtınası beliriyor; ancak mevcut ${r.name} (${r.sub}) seviyen bu bölümdeki güç dengelerine girmek için henüz yetersiz.`,
            `İnzivaya çekilip aşama atlayarak, yan hikâyeleri tamamlayarak veya dünya olaylarında güçlenerek ${reqR.name} (${reqR.sub}) eşiğine ulaştığında ana hikâye otomatik olarak açılacak.`
          ],
          choices: [
            { tag: 'İnziva & Atılım', tone: 'teal', text: `İnziva Odasına geçip Qi topla ve ${reqR.name} (${reqR.sub}) atılımını yap.`, run: () => { switchTab('cultivate'); return { text: 'İnziva ve atılım hazırlığı için meditasyon odasına geçtin.', deltas: ['İnziva Sekmesi'] }; } },
            { tag: 'Hızlı İnziva', tone: 'amber', text: 'Bulunduğun yerde 6 ay meditasyon yap (+Qi biriktir, taşan Qi kaybolmaz!).', run: () => { advanceTime(6); const qg = addQiProgress(38); G.health = clamp(G.health + 18, 0, 100); return { text: `6 aylık hazırlık inzivasında +%${qg} Qi topladın (Toplam: %${G.qiProgress}).`, deltas: ['+6 Ay', `+%${qg} Qi`, `Toplam Qi: %${G.qiProgress}`] }; } },
            { tag: 'Dünya Olayı', tone: 'purple', text: 'Güç ve ekipman toplamak için bölgede bir Dinamik Dünya Olayı ara.', run: () => { G.story.dynamicActive = true; return { text: 'Bölgede yeni bir fırsatın izini sürüyorsun...', deltas: ['Dinamik Olay'] }; } }
          ]
        };
      }
      const stepFn = arc.steps[clamp(G.story.step, 0, arc.steps.length - 1)];
      const scene = stepFn(loc, r);
      const ascTag = (G.ascensionTier || 0) > 0 ? ` · Üst Diyar Katman ${G.ascensionTier}` : '';
      scene.arcName = G.story.cycle > 1 ? `${arc.name} (Döngü ${G.story.cycle}${ascTag})` : `${arc.name}${ascTag}`;
      scene.arcStepLabel = `Sahne ${G.story.step + 1}/${arc.steps.length}`;
      scene.isSide = false;
      return applySceneContinuity(scene, loc);
    }

    // ---------- FREE ACTION ENGINE (5th Option) ----------
    function executeFreeAction(rawText) {
      const text = rawText.trim();
      if (!text || G.gameOver) return;
      if (LIVE_AI_ENABLED) {
        document.getElementById('free-action-input').value = '';
        generateLiveAiScene(text);
        return;
      }
      const lower = text.toLowerCase();
      const sTitle = G.currentScene ? G.currentScene.title : 'Mevcut Sahne';
      const loc = getLocationObj();
      SoundFX.click();

      let res = null;
      if (/(inziva|meditasyon|nefes|otur|qi topla|odaklan)/.test(lower)) {
        advanceTime(3);
        const qiGain = addQiProgress(22);
        res = {
          text: `[${sTitle}] "${text}" — ${loc.name} atmosferinde 3 ay boyunca nefesini düzenleyip Qi topladın.`,
          deltas: ['+3 Ay', `+%${qiGain} Qi`]
        };
      } else if (/(yaşam|ömür|yasaklı|kan yak)/.test(lower)) {
        G.burnedLifespan += 3;
        const qiGain = addQiProgress(28);
        const hd = addHeartDemon(10);
        res = {
          text: `[${sTitle}] "${text}" — Yasaklı bir hamleyle 3 yıllık ömrünü yaktın! Bedeninden karanlık bir güç dalgası yükseldi.`,
          deltas: ['Anlık', '-3 Yıl Ömür', `+%${qiGain} Qi`, `+${hd}% İç İblis`]
        };
      } else if (/(tuzak|formasyon|zehir|tılsım|gizlen|kaç|sıvış)/.test(lower)) {
        if ((G.inventory.talisman_mist || 0) > 0 && /(tılsım|gizlen|kaç|sıvış)/.test(lower)) {
          addInventory('talisman_mist', -1);
          res = {
            text: `[${sTitle}] "${text}" — Karanlık Sis Tılsımını patlatarak sahnedeki tehlikeden tek bir çizik almadan sıyrıldın.`,
            deltas: ['Anlık', '-1 Sis Tılsımı', 'Yarasız Kaçış']
          };
        } else if ((G.inventory.poison_vial || 0) > 0 && /zehir/.test(lower)) {
          addInventory('poison_vial', -1);
          G.stonesLow += 22;
          res = {
            text: `[${sTitle}] "${text}" — Kara Akrep Zehrini ustaca kullanarak sahnedeki rakibini saf dışı bıraktın ve 22 Ruh Taşı aldın.`,
            deltas: ['Anlık', '-1 Kara Akrep Zehri', '+22 Ruh Taşı']
          };
        } else {
          res = {
            text: `[${sTitle}] "${text}" — Gölgelere çekilip temkinli bir pozisyon aldın; doğrudan tehlikeden kaçındın.`,
            deltas: ['Anlık', 'Temkinli Konum']
          };
        }
      } else if (/(saldır|öldür|kes|vur|yağmala|soy|kılıç)/.test(lower)) {
        const hd = addHeartDemon(9);
        const power = getCombatPower();
        const success = rand(1, 100) <= clamp(48 + power * 0.25 - loc.dangerVal * 7, 30, 88);
        if (success) {
          G.stonesLow += 26;
          G.health = clamp(G.health - 8, 0, 100);
          res = {
            text: `[${sTitle}] "${text}" — Ani saldırın sahnedeki dengeyi bozdu! 26 Alt Ruh Taşı ele geçirdin ancak İç İblislerin kıpırdandı.`,
            deltas: ['Anlık', '+26 Ruh Taşı', '-8% Sağlık', `+${hd}% İç İblis`]
          };
        } else {
          G.health = clamp(G.health - 18, 0, 100);
          res = {
            text: `[${sTitle}] "${text}" — Doğrudan saldırın sert bir direnişle karşılaştı; darbe alıp geri çekildin.`,
            deltas: ['Anlık', '-18% Sağlık', `+${hd}% İç İblis`]
          };
        }
      } else if (/(konuş|pazarlık|ikna|anlaş|sor|dinle|yardım)/.test(lower)) {
        G.karma += 4;
        res = {
          text: `[${sTitle}] "${text}" — Sözlerin sahnedeki gerilimi yumuşattı; çatışmaya girmeden değerli bir bilgi edindin.`,
          deltas: ['Anlık', '+4 Karma', 'Diplomatik Hamle']
        };
      } else if (/(gözlem|incele|araştır|dao|anla|oku|izle)/.test(lower)) {
        const chance = clamp(28 + (getAttr('comprehension') - 5) * 4 + (G.root.enlightenBonus || 0), 10, 80);
        if (rand(1, 100) <= chance) {
          const msg = triggerEnlightenment(`[${sTitle}] "${text}" sırasında ince bir Dao ritmi yakaladın!`);
          res = { text: msg, deltas: ['Anlık', 'AYDINLANMA!'] };
        } else {
          addClue(`${sTitle.split(':')[0]} Gözlemi`, `${loc.name} içinde gözden kaçan gizli bir rün işareti not ettin.`);
          res = {
            text: `[${sTitle}] "${text}" — Sahneyi dikkatle inceleyip Sır Defterine yeni bir ipucu kaydettin.`,
            deltas: ['Anlık', 'Yeni İpucu Kaydedildi']
          };
        }
      } else {
        res = {
          text: `[${sTitle}] "${text}" — Özgün hamlen sahnenin akışını değiştirdi ve seni bir sonraki ana taşıdı.`,
          deltas: ['Anlık', 'Serbest Hamle']
        };
      }

      if (G.story && G.story.dynamicActive) G.story.dynamicActive = false;
      finalizeTurn(res);
      document.getElementById('free-action-input').value = '';
    }

    function finalizeTurn(outcome) {
      const rareDrop = tryRareAttributeDrop(10);
      if (rareDrop) {
        outcome.deltas = [...(outcome.deltas || []), `★ ${rareDrop}`];
      }
      if ((G.ascensionTier || 0) > 0 || (G.story && G.story.cycle > 1)) {
        const bonusLow = 35 * Math.max(1, G.ascensionTier || (G.story.cycle - 1));
        G.stonesLow += bonusLow;
        outcome.deltas = [...(outcome.deltas || []), `✦ Üst Diyar +${bonusLow} Taş`];
      }
      G.lastOutcome = outcome;
      G.lastTimeskip = null;
      G.chronicle.unshift({
        turn: G.turn,
        time: `Yıl ${G.year} · ${SEASONS[G.seasonIdx]}`,
        title: G.currentScene.title,
        text: outcome.text,
        deltas: outcome.deltas
      });
      if (G.chronicle.length > 50) G.chronicle.pop();

      checkVitalityLimits();
      if (!G.gameOver) {
        G.turn += 1;
        if (G.currentScene && G.currentScene.isRealmGate) {
          // Stay on gate until player meets required realm
        } else if (G.currentScene && G.currentScene.isDynamic) {
          G.story.dynamicActive = false;
        } else if (G.story.activeSideId) {
          const ss = SIDE_STORIES.find(x => x.id === G.story.activeSideId);
          const curStep = G.story.sideProgress[G.story.activeSideId] || 0;
          if (ss && curStep + 1 < ss.steps.length) {
            G.story.sideProgress[G.story.activeSideId] = curStep + 1;
          } else {
            G.story.sideProgress[G.story.activeSideId] = ss ? ss.steps.length : 2;
            G.story.activeSideId = null;
            showToast(`Yan Hikaye Tamamlandı! Ana Hikayeye dönüldü.`, 'success');
          }
        } else {
          const curArc = getActiveMainArc();
          if (G.story.step + 1 < curArc.steps.length) {
            G.story.step += 1;
          } else {
            const prevTitle = curArc.name;
            G.story.step = 0;
            G.story.choice1 = null;
            G.story.choice2 = null;
            G.story.arcIdx += 1;
            if (G.story.arcIdx >= STORY_ARCS.length) {
              G.story.arcIdx = 0;
              G.story.cycle += 1;
            }
            const nextArc = STORY_ARCS[G.story.arcIdx % STORY_ARCS.length];
            triggerArcTimeskip(prevTitle, nextArc.name);
          }
        }
        if (!G.gameOver) {
          G.currentScene = buildScene();
        }
      }
      renderAll();
    }

