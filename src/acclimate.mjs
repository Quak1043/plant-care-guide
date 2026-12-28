const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function acclimateFaqs(i) {
  const rows = [
    [
      '刚买回家的室内植物，到底应不应该立刻换漂亮的新花盆？',
      '绝大多数情况下不要立刻换盆！新植物刚从高湿大棚、花市或快递纸箱搬进你家，光照和湿度已经剧烈变化，此时立刻洗根换土会叠加“换盆休克”，极易大面积黄叶掉叶。除非出现盆土发臭烂根、网购裸根发货或海绵/无纺布育苗网紧紧勒死主根等紧急情况，否则先留原塑料育苗盆静养缓苗 14–21 天（外面可套装饰套盆），等抽出新芽后再换。',
      'Should I repot a brand-new houseplant into a prettier pot right away?',
      'Usually no. Moving from a bright humid greenhouse or shipping box into a home already triggers acclimation stress; repotting immediately stacks root shock on top of light shock. Keep it in its nursery pot (slip it inside a decorative cachepot if you like) for 14–21 days unless it arrived bare-root, rotting in foul soggy peat, or choked by a tight nursery mesh plug.',
      'Conviene rinvasare subito una pianta appena comprata in un vaso più bello?',
      'Di solito no. Il passaggio dalla serra o dal pacco di spedizione a casa genera già stress da ambientamento; rinvasare subito aggiunge shock radicale. Lasciala nel vaso del vivaio (dentro un coprivaso) per 14–21 giorni, salvo radici marce, spedizione a radice nuda o retina soffocante al colletto.',
    ],
    [
      '新买的植物为什么必须先隔离 14 天？要离其他花多远？',
      '花市与商超大棚的植物极易潜伏肉眼初看发现不了的红蜘蛛卵、粉蚧若虫或蓟马——虫卵在室内通常 5–10 天才孵化暴发。把新盆单独放在另一个房间或至少距原有花架 2 米以上隔离 14 天，每隔 4 天翻看叶背与叶腋一次，就能避免一盆新花把整屋老植物全部传染。',
      'Why should every new houseplant be quarantined for 14 days, and how far away?',
      'Nursery and big-box plants frequently carry invisible spider-mite eggs, tiny mealybug crawlers, or thrips larvae that take 5–10 days indoors to hatch and show up. Keeping new arrivals in a separate room (or at least 2 m away from existing plants) for 14 days with underside checks every 4 days protects your entire collection.',
      'Perché mettere in quarantena una nuova pianta per 14 giorni e a che distanza?',
      'Le piante da vivaio o grande distribuzione nascondono spesso uova di ragnetto rosso, cocciniglia o tripidi che si schiudono in 5–10 giorni. Isolare la nuova arrivata in un’altra stanza (o ad almeno 2 m dalle altre) per 14 giorni protegge tutta la collezione.',
    ],
    [
      '网购快递寄来的植物开箱时垂头蔫软、土湿冷发黑怎么办？',
      '千万别一开箱就猛灌大水或搬去阳台暴晒！先在阴凉柔和散射光处静置 2–3 小时回温，检查盆土：若是干透发轻，用室温水缓慢浸盆 10 分钟后彻底沥干；若是盆土又湿又冰冷且叶柄发黑，立刻把原土团整体提出盆外用厨房纸吸干多余冷水、剪除冻伤化水烂叶，待微干后再放回透气盆。',
      'What should I do if a mail-order houseplant arrives wilted or cold and soggy?',
      'Never blast a newly unboxed shipped plant with direct sun or heavy water. Let it warm gently in soft indirect light for 2–3 hours, then feel the soil: if bone dry, bottom-water in room-temp water for 10 minutes and drain fully; if icy wet and mushy, slide the root ball onto paper towels to blot excess water and trim blackened cold-damaged leaves.',
      'Cosa fare se una pianta spedita online arriva afflosciata o con terriccio freddo e zuppo?',
      'Non metterla mai subito al sole diretto né annegarla d’acqua. Lasciala ambientare 2–3 ore in luce morbida, poi controlla il terriccio: se è secco immergila 10 minuti in acqua a temperatura ambiente; se è freddo e fradicio, estrai la zolla su carta assorbente per togliere l’acqua in eccesso.',
    ],
    [
      '新植物刚搬进家就狂掉几片老叶，是不是养不活了？',
      '不一定！尤其是橡皮树、琴叶榕、栀子和大型绿植，对光照骤降和搬动非常敏感，适应头 2–3 周掉 2–4 片底部老叶属于常见环境调整反应。只要主茎坚硬、深层盆土不积水发臭、没有虫害，就固定在合适亮窗位、停肥并耐心等待 3 周观察顶部新芽。',
      'My new plant dropped several leaves during week one—is it dying?',
      'Not necessarily. Ficus trees, palms, and tropical foliage routinely shed a few older lower leaves when stepping down from greenhouse light to indoor light. As long as stems stay firm, deep soil isn’t sour/soggy, and undersides are pest-free, keep the pot in one steady bright spot, skip fertiliser, and judge recovery by new top shoots.',
      'La mia nuova pianta perde foglie nella prima settimana: sta morendo?',
      'Non necessariamente. Ficus, palme e piante tropicali perdono spesso qualche foglia vecchia passando dalla serra alla luce di casa. Se i fusti sono sodi, il terreno non ristagna e non ci sono parassiti, lasciala in una posizione stabile luminosa senza concimare e osserva i nuovi germogli.',
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function acclimateFaqJsonLd(i, canonical) {
  const items = acclimateFaqs(i);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${canonical}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
  return `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`;
}

export function renderAcclimateHub(i, url, t) {
  const groups = [
    {
      id: 'foliage',
      label: t('常规观叶与天南星科（绿萝 / 龟背竹 / 蔓绿绒 / 白掌 / 镜面草）', 'Tropical foliage & aroids (Pothos, Monstera, philodendron, peace lily, Pilea)', 'Fogliame tropicale e aracee (Pothos, Monstera, filodendro, spatifillo)'),
      short: t('观叶与天南星科', 'Tropical foliage & aroids', 'Fogliame e aracee'),
      waitDays: 14,
      lightNote: t('头 3–5 天放柔和散射光位，再移入日常目标窗位；切忌开箱直晒午后烈日。', 'Start in soft indirect light for Days 1–4 before shifting to its permanent bright-indirect spot.', 'Tieni in luce diffusa morbida i primi 3–4 giorni prima di spostare nella posizione definitiva.'),
      waterNote: t('等表土下 2–3 cm 变干、盆变轻后再做第一次彻底浇透沥干。', 'Wait until the top 2–3 cm dries and the pot feels lighter before the first full soak.', 'Attendi che i primi 2–3 cm asciughino e il vaso sia leggero prima della prima bagnatura.'),
    },
    {
      id: 'succulent',
      label: t('多肉与仙人掌（玉树 / 景天 / 佛珠 / 爱之蔓 / 虎皮兰 / 金钱树）', 'Succulents, cacti, snake plant & ZZ', 'Succulente, cactus, sansevieria e ZZ'),
      short: t('多肉与耐旱类', 'Succulents & cacti', 'Succulente e cactus'),
      waitDays: 14,
      lightNote: t('即使喜阳多肉也要“阶梯晒光”：第 1 周先给 1–2 小时柔和晨光，每周递增 1 小时，防大棚苗一晒就晒伤发白。', 'Acclimate even sun-lovers gradually: 1–2 hours of gentle morning sun in Week 1, stepping up 1 hour per week to avoid sunburn.', 'Abitua al sole in modo graduale: 1–2 ore di sole mattutino la 1ª settimana per evitare scottature.'),
      waterNote: t('刚到家头 7–10 天通常完全不用浇水！务必等颗粒土彻底干透、底叶微软起皱再给第一次水。', 'Skip watering for the first 7–10 days unless bone dry and wrinkled—nursery peat holds water dangerously long.', 'Non bagnare per i primi 7–10 giorni salvo foglie davvero grinzose e terra asciutta.'),
    },
    {
      id: 'orchid',
      label: t('蝴蝶兰 / 石斛兰等附生兰花（带花苞）', 'Phalaenopsis & epiphytic orchids (often in bud)', 'Orchidee Phalaenopsis e Dendrobium (spesso in fiore)'),
      short: t('附生兰花', 'Epiphytic orchids', 'Orchidee epifite'),
      waitDays: 30,
      lightNote: t('远离水果篮（乙烯催落花苞）、暖气片和开门冷风；放稳定明亮散射光位。', 'Keep away from ripening fruit bowls (ethylene drops buds), heaters, and cold drafts in bright indirect light.', 'Tieni lontano da cesti di frutta (etilene), termosifoni e spifferi freddi in luce diffusa.'),
      waterNote: t('花期绝不急着换盆！透过透明内盆观察根转银白且内盆发轻再慢淋沥干，严禁拿冰块浇兰花。', 'NEVER repot while blooming unless roots are rotting; soak only when visible roots turn silvery and never use ice cubes.', 'Non rinvasare in fiore salvo marciumi; bagna solo quando le radici virano all’argento e mai con cubetti di ghiaccio.'),
    },
    {
      id: 'fern',
      label: t('喜湿薄叶类（波士顿蕨 / 孔雀竹芋 / 豹纹竹芋）', 'Humidity-lovers (Ferns, calatheas, prayer plants)', 'Amanti dell’umidità (Felci, calatee, maranta)'),
      short: t('蕨类与竹芋', 'Ferns & calatheas', 'Felci e calatee'),
      waitDays: 21,
      lightNote: t('大棚湿度常达 70%+，刚进普通客厅最容易焦边：远离空调暖气出风口，放柔和散射光位并聚拢摆放或开加湿器。', 'Greenhouses run 70%+ RH—shield immediately from heating vents and harsh sun, and keep ambient humidity near 50–60%.', 'Arrivano da serre oltre il 70% UR: proteggile subito da termosifoni e sole diretto mantenendo 50–60% di umidità.'),
      waterNote: t('不要让土团彻底干硬缩边，表土刚转微干即用室温过滤水或凉白开润透。', 'Do not let root balls dry bone-hard; water evenly with room-temp filtered water as the surface just begins to dry.', 'Non lasciare seccare del tutto la zolla: usa acqua filtrata a temperatura ambiente appena asciuga la superficie.'),
    },
    {
      id: 'tree',
      label: t('客厅大盆树（琴叶榕 / 橡皮树 / 散尾葵 / 发财树 / 天堂鸟）', 'Large floor trees (Fiddle-leaf fig, rubber, palms, money tree)', 'Grandi piante da pavimento (Ficus, palme, pachira)'),
      short: t('大型落地绿植', 'Large floor trees', 'Grandi piante da terra'),
      waitDays: 21,
      lightNote: t('选好离亮窗 1–2 米的固定位置就别频繁挪来挪去！头两周掉 1–3 片老叶属正常缓苗，稳定光照即可止落。', 'Pick one bright spot 1–2 m from a window and stop moving the pot—shedding 1–3 older leaves during Weeks 1–2 is normal acclimation.', 'Scegli un posto luminoso fisso a 1–2 m dalla finestra e non spostare continuamente il vaso: perdere 1–3 foglie vecchie è normale.'),
      waterNote: t('大深盆底部极慢干！用长竹签探到盆下 5–8 cm 确认干爽再缓慢分两次浇透并彻底倒空托盘。', 'Deep floor pots stay wet at the bottom for weeks—probe 5–8 cm down with a long skewer before soaking and draining saucers.', 'I vasi profondi asciugano lentamente sul fondo: controlla a 5–8 cm con uno stecchino lungo prima di bagnare.'),
    },
  ];

  const sources = [
    { id: 'nursery', risk: 0, label: t('本地专业花圃 / 园艺中心（状态通常较稳）', 'Local greenhouse or independent nursery', 'Vivaio locale o garden center') },
    { id: 'bigbox', risk: 1, label: t('大型商超 / 宜家 / 连锁建材店（易过湿或藏害虫）', 'Big-box store, supermarket or IKEA (often overwatered / pest risk)', 'Supermercato / grande distribuzione / IKEA') },
    { id: 'shipped', risk: 2, label: t('网购快递纸箱发货（经历黑暗运输与温差）', 'Online mail-order shipped in a dark box (transit shock)', 'Acquistata online e spedita in scatola (stress viaggio)') },
    { id: 'outdoor', risk: 2, label: t('从室外露台/阳台搬进室内越冬（高概率藏室外虫）', 'Brought indoors from outdoor patio for autumn/winter (high pest carry-in)', 'Portata in casa dal balcone per l’inverno (rischio parassiti)') },
  ];

  const states = [
    { id: 'healthy', urgent: false, label: t('枝叶挺拔、盆土微潮或偏干（状态良好）', 'Perky foliage, lightly damp or dry soil (healthy)', 'Foglie sode, terriccio appena umido o asciutto (sana)') },
    { id: 'soggy', urgent: true, label: t('盆土冰冷湿透、有霉味或底叶发黑软烂（高危！）', 'Soaking wet, cold dense peat, sour smell or blackened base (urgent!)', 'Terriccio freddo e fradicio, odore acre o base annerita (urgente!)') },
    { id: 'dry', urgent: false, label: t('盆土干裂发轻、整株萎蔫低头（急缺水）', 'Bone-dry shrunken soil & wilted stems (dehydrated)', 'Terriccio secchissimo e pianta afflosciata (disidratata)') },
    { id: 'plug', urgent: false, label: t('底孔盘根严重，或根颈发现勒根育苗网/海绵塞', 'Severely root-bound or trapped in a fabric nursery plug / death mesh', 'Radici molto compatte o retina/spugna da vivaio attorno al colletto') },
  ];

  const payload = {
    groups,
    sources,
    states,
    labels: {
      verdictWait: t('稳住别急着换盆 · 按 30 天标准缓苗隔离', 'Hold repotting · Follow standard 30-day acclimation', 'Non rinvasare subito · Segui i 30 giorni di ambientamento'),
      verdictGentle: t('先温和急救恢复 · 缓满 21 天再换盆', 'Gentle recovery first · Wait 21 days before repotting', 'Recupero delicato prima · Attendi 21 giorni per il rinvaso'),
      verdictEmergency: t('立刻应急干土救根 · 别干等 14 天！', 'Immediate soggy-root rescue needed today!', 'Intervento immediato anti-marciume oggi stesso!'),
      headWait: t('{group}：留原盆隔离缓苗 {days} 天，暂不换盆、暂不施肥', '{group}: keep in nursery pot & quarantine {days} days — no repotting or feeding yet', '{group}: tieni nel vaso originale in quarantena {days} giorni — niente rinvaso né concime'),
      headGentle: t('{group}：先按下方步骤温和复水与防虫隔离，稳定后再换盆', '{group}: rehydrate & quarantine gently first, then repot once perked up', '{group}: reidrata e isola delicatamente, poi rinvasa solo dopo la ripresa'),
      headEmergency: t('{group}：发现过湿冷泥/烂根高危信号！今天立刻脱盆吸干换透气土', '{group}: soaking wet/rot risk detected — blot excess water & inspect roots today', '{group}: rischio marciume rilevato — asciuga la zolla e controlla le radici oggi'),
      stepTitles: [
        t('第 1 天 · 开箱检查与 14 天虫害隔离', 'Day 1 · Unbox, wipe & 14-day quarantine', 'Giorno 1 · Controllo e quarantena 14 giorni'),
        t('第 2–7 天 · 阶梯适应光线（严格停肥）', 'Days 2–7 · Gentle light ramp (zero fertiliser)', 'Giorni 2–7 · Luce graduale (zero concime)'),
        t('第 8–14 天 · 首次真实干湿浇水判断', 'Days 8–14 · First real watering check', 'Giorni 8–14 · Primo vero controllo acqua'),
        t('第 15–30 天 · 解除隔离与安全换盆窗口', 'Days 15–30 · Safe repot & shelf integration', 'Giorni 15–30 · Fine quarantena e rinvaso sicuro'),
      ],
      day1Standard: t('把新盆单独放在距旧植物 2 米外（或另一房间）隔离 14 天；用手电检查叶背、叶腋与土表有无红蜘蛛、粉蚧或小黑飞，湿软布轻擦叶面灰尘。', 'Keep the pot in a separate room (or 2 m+ from other plants) for 14 days. Inspect leaf undersides, nodes, and soil with a flashlight for mites, mealybugs, or gnats, and wipe dust gently.', 'Tieni il vaso isolato in un’altra stanza (o a oltre 2 m) per 14 giorni. Controlla con una torcia retro foglie, nodi e terriccio per escludere parassiti e pulisci la polvere.'),
      day1Shipped: t('开箱先在阴凉散射光处静置 2–3 小时回温，轻轻抖落运输散土与折断碎叶，绝不立刻暴晒或猛浇冰水；同时隔离 14 天防快递带虫。', 'Let the unboxed plant rest in soft shade for 2–3 hours to stabilise temperature, clear broken transit leaves, and avoid immediate sun or cold water while quarantining for 14 days.', 'Lascia riposare la pianta 2–3 ore all’ombra morbida per stabilizzare la temperatura, rimuovi foglie spezzate ed evita sole diretto o acqua fredda durante i 14 giorni di quarantena.'),
      day1Outdoor: t('室外搬回室内高概率藏有蚜虫、红蜘蛛、蜗牛或蚂蚁！进屋前先在淋浴间或室外彻底冲洗叶背与盆壁，剪除枯叶，并单独隔离满 21 天每周复查。', 'Outdoor-to-indoor plants frequently carry hitchhiking aphids, mites, scale, or soil bugs—blast undersides with lukewarm water before entering, prune dead growth, and quarantine 21 days.', 'Le piante rientrate dall’esterno portano spesso afidi, acari o lumache: lava bene sotto la doccia tiepida prima di portarle vicino alle altre e isola per 21 giorni.'),
      day1Soggy: t('立刻把整团土从塑料育苗盆里托出，垫几层干厨房纸吸出盆底冰冷积水，轻捏检查有无发黑发臭烂根（有烂根即用消毒剪刀切除并换入干燥透气颗粒土）；切忌继续浇水！', 'Slide the soggy root ball out onto dry paper towels immediately to wick away cold standing water; trim any mushy foul-smelling black roots and repot right away into fresh dry airy mix.', 'Estrai subito la zolla zuppa su carta assorbente asciutta per drenare l’acqua fredda; taglia eventuali radici nere molli e rinvasa subito in substrato asciutto e arioso.'),
      day1Dry: t('整盆干轻低头时，把育苗盆放进 3–5 cm 深室温清水中底部浸盆 15 分钟让干缩泥炭重新吸饱，取出彻底沥干 15 分钟再放柔和散射光处静养，通常半天内回挺。', 'For bone-dry shrunken peat, bottom-water in 3–5 cm of room-temp water for 15 minutes so hydrophobic soil rehydrates evenly, drain completely, and rest in soft light.', 'Se la torba è secchissima e ritirata, immergi il vaso in 3–5 cm d’acqua a temperatura ambiente per 15 minuti per reidratarlo in modo uniforme, poi scola bene.'),
      day1Plug: t('先别暴力撕扯缠在细根上的育苗无纺布网！在隔离满 14 天、植株恢复活力后，于通风换盆时用锋利小剪刀沿纵向剪开几道口子再轻轻剥离，减少断根休克。', 'Wait until Day 14–21 when acclimation stress settles, then gently slit any tight fabric/foam nursery plug vertically with clean scissors during repotting rather than ripping healthy roots today.', 'Attendi il Giorno 14–21 dopo l’ambientamento, poi incidi delicatamente in verticale eventuali retine da vivaio con forbici pulite durante il rinvaso senza strappare le radici.'),
      day15Standard: t('满 {days} 天复查叶背无虫、新芽开始萌动后，即可放心并入主力花架；如需换盆，用「换盆时机打分器」核对新盆只大 2–3 cm 即可，并从下个月起恢复低浓度施肥。', 'After {days} pest-free days and settled foliage, join your main shelf. Only step up 2–3 cm wider if roots truly fill the nursery pot, and wait until active new growth to fertilise.', 'Dopo {days} giorni senza parassiti puoi spostarla sul ripiano definitivo. Se serve il rinvaso aumenta il diametro di soli 2–3 cm e concima solo alla ripresa vegetativa.'),
      petWarnTitle: t('养宠家庭特别核对（猫狗安全）', 'Pet household safety check (cats & dogs)', 'Controllo sicurezza cani e gatti'),
      petWarnBody: t('隔离架务必选猫狗跳不上去的高柜或独立关门房间！很多热门新株（如绿萝、龟背竹、红掌、虎皮兰、金钱树、白掌）对猫狗有毒，放进客厅前请先用「宠物安全自查表」核验品种。', 'Place your 14-day quarantine shelf strictly out of jumping reach (or behind a closed door) and verify the nursery tag in our ASPCA Pet-Safety Checker before moving it into pet areas.', 'Tieni la zona di quarantena fuori dalla portata di cani e gatti e verifica subito il cartellino nella nostra Verifica sicurezza animali ASPCA prima di spostarla in soggiorno.'),
      mistakeTitle: t('新手前 30 天最常见致命错误', 'Biggest Day 1–30 mistake to avoid', 'Errore più comune nei primi 30 giorni'),
      mistakeBody: t('① 一进门就换大两号漂亮陶瓷盆；② 刚买回来就猛施生根粉或浓液肥（花圃出厂土已自带 2–3 个月缓释肥，再施极易烧根！）；③ 看到几片黄叶就疯狂加倍浇水。', '1) Repotting immediately into an oversized decorative pot; 2) fertilising in Month 1 (nursery soil already holds 2–3 months of slow-release granules—extra food burns roots!); 3) panic-watering normal acclimation leaf drop.', '1) Rinvasare subito in un vaso troppo grande; 2) concimare nel primo mese (il terriccio del vivaio contiene già concime a lento rilascio); 3) annaffiare troppo per poche foglie gialle iniziali.'),
      linksTitle: t('新株缓苗配套工具', 'Companion new-plant tools', 'Strumenti utili per la nuova pianta'),
      linkPet: t('核查 50 种植物猫狗毒性（ASPCA）', 'Verify cat & dog safety (50 species)', 'Verifica sicurezza animali (50 specie)'),
      linkPests: t('隔离期发现小虫？打开 7 大虫害矩阵', 'Spotted bugs in quarantine? Pest Matrix', 'Visto parassiti? Identificatore 7 parassiti'),
      linkRepot: t('第 15–30 天测算是否真该换盆', 'Score repotting readiness (Day 15–30)', 'Verifica prontezza rinvaso (Giorno 15–30)'),
      statusFmt: t('{group} · 建议原盆缓苗 {days} 天 · {verdict}', '{group} · {days}-day acclimation window · {verdict}', '{group} · Ambientamento {days} giorni · {verdict}'),
      copied: t('已复制当前 30 天缓苗计划链接', '30-day acclimation plan link copied', 'Link piano 30 giorni copiato'),
      pngSaved: t('已导出 4:5 新株缓苗生存卡（PNG）', 'Saved 4:5 Acclimation PNG card', 'Scheda ambientamento PNG 4:5 salvata'),
      pngEyebrow: t('绿植养护指南 · 新株前 30 天缓苗卡', 'PLANT CARE GUIDE · 30-DAY ACCLIMATION', 'GUIDA ALLE PIANTE · PRIMI 30 GIORNI'),
      pngFooter: t('plant-care-guide.xyz/acclimate.html · 14 天防虫隔离 + 缓苗', 'plant-care-guide.xyz/en-acclimate.html · 14-day quarantine', 'plant-care-guide.xyz/it-acclimate.html · Quarantena 14 giorni'),
      phaseLabel: t('阶段', 'Phase', 'Fase'),
    },
  };

  const makeOpts = (list, defIdx = 0) =>
    list.map((x, idx) => `<option value="${x.id}"${idx === defIdx ? ' selected' : ''}>${esc(x.label)}</option>`).join('');

  const tableRows = groups
    .map(
      (g) =>
        `<tr><th scope="row">${esc(g.short)}</th><td>${g.waitDays} d</td><td>${esc(g.lightNote)}</td><td>${esc(g.waterNote)}</td></tr>`
    )
    .join('\n');

  const faqs = acclimateFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '70% 的室内植物折损都发生在刚买回家或快递开箱后的前 30 天！选定植物类型、购买渠道（花圃 / 宜家商超 / 网购纸箱 / 室外入屋）与到手盆土状态，立刻生成专属 4 阶段缓苗与 14 天防虫隔离时间线，避免一进门就换盆烧根。',
      'Most houseplant setbacks happen during the first 30 days after leaving a greenhouse, supermarket, or shipping box. Select your plant group, purchase source, and arrival soil state for a clear 4-phase acclimation and 14-day pest quarantine timeline.',
      'La maggior parte dei problemi nasce nei primi 30 giorni dopo l’acquisto o la spedizione. Scegli tipo di pianta, provenienza e stato del terriccio per ottenere un piano in 4 fasi con quarantena antiparassitaria di 14 giorni.'
    )
  )}</p>
<form id="ac-form" class="wl-controls" aria-label="${esc(t('生成新买或网购室内植物前 30 天缓苗隔离计划', 'Generate a 30-day acclimation and quarantine plan for a new houseplant', 'Genera un piano di ambientamento di 30 giorni per una nuova pianta'))}">
  <div class="wl-grid-inputs">
    <label for="ac-group">${esc(t('1. 新植物类别', '1. New plant type', '1. Tipo di pianta'))}
      <select id="ac-group">${makeOpts(groups, 0)}</select>
    </label>
    <label for="ac-source">${esc(t('2. 购买或带入渠道', '2. Where it came from', '2. Provenienza'))}
      <select id="ac-source">${makeOpts(sources, 1)}</select>
    </label>
    <label for="ac-state">${esc(t('3. 到手时的盆土与长势状态', '3. Current pot & soil condition', '3. Stato attuale vaso e terriccio'))}
      <select id="ac-state">${makeOpts(states, 0)}</select>
    </label>
    <label for="ac-pets">${esc(t('4. 家里是否有猫狗宠物', '4. Cats or dogs at home?', '4. Cani o gatti in casa?'))}
      <select id="ac-pets">
        <option value="none" selected>${esc(t('家中无猫狗宠物', 'No pets at home', 'Nessun animale domestico'))}</option>
        <option value="pets">${esc(t('有猫或狗（需要隔离与毒性核对）', 'Yes — cats or dogs (safety check)', 'Sì — cani o gatti (controllo sicurezza)'))}</option>
      </select>
    </label>
  </div>
  <div class="wl-actions">
    <output id="ac-status" aria-live="polite">${esc(
      t('调整上方 4 项到手情况，立刻生成前 30 天缓苗与隔离操作步骤。', 'Adjust the 4 fields above to compute your Day 1–30 acclimation and quarantine schedule.', 'Modifica i 4 campi sopra per generare il calendario dei primi 30 giorni.')
    )}</output>
    <div class="wl-action-btns">
      <button type="button" id="ac-copy" class="pet-swap-btn">${esc(t('复制缓苗计划链接', 'Copy plan link', 'Copia link'))}</button>
      <button type="button" id="ac-png" class="pet-swap-btn">${esc(t('保存 4:5 缓苗卡 (PNG)', 'Save 4:5 card (PNG)', 'Salva scheda PNG'))}</button>
      <button type="button" class="pet-swap-btn" data-print-sheet="1">${esc(t('打印缓苗单', 'Print sheet', 'Stampa scheda'))}</button>
      <button type="button" id="ac-reset" class="clear-query" hidden>${esc(t('恢复默认', 'Reset', 'Ripristina'))}</button>
    </div>
    <span id="ac-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section id="ac-result" class="cal-spotlight" data-verdict="wait" aria-live="polite">
  <h2>${esc(t('观叶与天南星科：留原盆隔离缓苗 14 天，暂不换盆、暂不施肥', 'Tropical foliage & aroids: keep in nursery pot & quarantine 14 days', 'Fogliame e aracee: tieni nel vaso originale in quarantena 14 giorni'))}</h2>
  <p>${esc(
    t(
      '启用 JavaScript 可按网购快递、商超湿泥或室外入屋自动生成 4 阶段缓苗步骤与烂根应急拦截。',
      'With JavaScript enabled, shipped-box shock, soggy peat emergencies, and outdoor pest carry-in automatically adjust your 30-day timeline.',
      'Con JavaScript attivo il piano si adatta a spedizioni, terriccio fradicio e rientro dal balcone.'
    )
  )}</p>
</section>
<section class="hub-section" id="ac-table-section">
  <h2>${esc(t('5 大类新购室内植物建议缓苗周期与首周要点总表', 'Recommended acclimation window by houseplant group', 'Tempi di ambientamento consigliati per 5 gruppi di piante'))}</h2>
  <div class="table-scroll">
    <table class="cal-table ac-table">
      <thead>
        <tr>
          <th scope="col">${esc(t('植物类别', 'Plant group', 'Gruppo'))}</th>
          <th scope="col">${esc(t('建议留原盆缓苗', 'Hold repotting', 'Attesa rinvaso'))}</th>
          <th scope="col">${esc(t('头一周光照过渡', 'Week 1 light ramp', 'Luce 1ª settimana'))}</th>
          <th scope="col">${esc(t('首次浇水判断', 'First watering cue', 'Prima annaffiatura'))}</th>
        </tr>
      </thead>
      <tbody>
${tableRows}
      </tbody>
    </table>
  </div>
</section>
<section class="hub-section hub-note" id="ac-more-tools">
  <h2>${esc(t('隔离、核查与稳定后配套工具', 'Quarantine, safety & post-acclimation tools', 'Strumenti per quarantena, sicurezza e rinvaso'))}</h2>
  <p><a href="${url('pests')}">${esc(t('7 大室内害虫识别与清除矩阵 →', '7-Pest Identifier & Safe Treatment Matrix →', 'Identificatore 7 parassiti da interno →'))}</a> · <a href="${url('repot-check')}">${esc(t('满 15–30 天测算是否该换盆 →', 'Repotting Readiness & Pot-Size Scorer →', 'Verifica prontezza rinvaso →'))}</a> · <a href="${url('rooms')}">${esc(t('按房间微气候选摆位 →', 'Room-by-Room Plant Planner →', 'Guida piante per stanza →'))}</a> · <a href="${url('tools')}">${esc(t('全部 53 款免费工具 →', 'All 53 free tools →', 'Tutti i 53 strumenti gratuiti →'))}</a></p>
</section>
<section class="faq-section" id="ac-faq">
  <h2>${esc(t('新买与网购室内植物缓苗常见问题', 'New houseplant acclimation & quarantine FAQ', 'Domande frequenti su nuove piante e quarantena'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="acclimate-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>
<script defer src="js/share-card.js"></script>
<script defer src="js/acclimate.js"></script>`;
}
