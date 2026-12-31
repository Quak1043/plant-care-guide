import { checkEntries } from './care-checks.mjs';

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function petSafetyNote(plant, i) {
  const status = plant.traits?.pet || 'caution';
  if (status === 'safe') {
    return [
      '对猫狗无毒（参考 ASPCA；仍建议避免大量啃食以免引起轻度肠胃不适）。',
      'Listed here as non-toxic. Check the exact species. Chewing any plant can upset the stomach.',
      'Non tossica per cani e gatti (riferimento ASPCA; un’ingestione abbondante può comunque irritare lo stomaco).',
    ][i];
  }
  if (status === 'toxic') {
    return [
      '对猫狗有毒（参考 ASPCA），请放在宠物接触不到的高处或隔离养护。',
      'Toxic to cats and dogs. Keep out of reach.',
      'Tossica per cani e gatti (riferimento ASPCA); tenere fuori dalla loro portata.',
    ][i];
  }
  if (['plant-golden-barrel', 'plant-dragon-bone'].includes(plant.id)) {
    return [
      '尖刺易造成宠物口腔或爪垫物理刺伤，请摆在猫狗接触不到的位置。',
      'Sharp spines can injure pets; place out of reach.',
      'Le spine rigide possono ferire gli animali; tenere fuori portata.',
    ][i];
  }
  if (plant.id === 'plant-fern') {
    return [
      '波士顿蕨、铁线蕨等真蕨对猫狗无毒，但需核对非天门冬属（如文竹/武竹）。',
      'True Boston and maidenhair ferns are non-toxic, but confirm it is not an asparagus fern.',
      'Le vere felci (Nephrolepis, Adiantum) sono sicure, ma verifica che non sia un Asparagus.',
    ][i];
  }
  if (['plant-orchid', 'plant-succulent'].includes(plant.id)) {
    return [
      '条目涵盖多个科属，请按具体品种标签核对猫狗安全性。',
      'Group entry covering multiple genera; verify the exact species for pets.',
      'Scheda multi-genere: verifica la specie esatta prima di esporla agli animali.',
    ][i];
  }
  return [
    '尚缺权威猫狗毒理记录或易引起肠胃不适，建议与宠物保持距离。',
    'Unlisted or mildly irritating for pets; keep out of chewing reach.',
    'Non confermata come sicura o lievemente irritante: tieni la pianta fuori portata.',
  ][i];
}

export function petSafetyFaqs(i) {
  const rows = [
    [
      '绿萝、虎皮兰和龟背竹对猫狗有毒吗？',
      '是的。按 ASPCA 毒理记录，绿萝和龟背竹含不溶性草酸钙结晶，啃咬易引起口腔刺痛、流口水与呕吐；虎皮兰含皂苷，易引起恶心与腹泻。家里有爱啃叶的猫狗，可改选袖珍椰子、吊兰、发财树或孔雀竹芋等无毒替代。',
      'Are pothos, snake plants, and monstera toxic to cats and dogs?',
      'Yes. Per ASPCA records, pothos and monstera contain insoluble calcium oxalates that irritate the mouth and throat, while snake plants contain saponins that can trigger nausea and vomiting. Safer swaps in similar light include parlour palm, spider plant, money tree, and peacock calathea.',
      'Pothos, sansevieria e monstera sono tossiche per cani e gatti?',
      'Sì. Secondo i dati ASPCA, pothos e monstera contengono ossalati di calcio insolubili che irritano bocca e gola, mentre la sansevieria contiene saponine che possono causare nausea e vomito. Alternative sicure con luce simile includono palma della fortuna, falangio, pachira e calatea pavone.',
    ],
    [
      '低光照房间有哪些对猫狗安全的室内植物？',
      '耐阴且对猫狗无毒的首选是袖珍椰子（Chamaedorea elegans）；如果有柔和散射光，还可考虑吊兰、孔雀竹芋、发财树，以及确认属于真蕨（波士顿蕨、铁线蕨，非文竹/武竹）的蕨类。',
      'Which low-light houseplants are safe for cats and dogs?',
      'Parlour palm (Chamaedorea elegans) is the easiest true low-light pick that is non-toxic to cats and dogs. Where soft indirect light reaches, spider plant, peacock calathea, money tree, and confirmed true ferns (Boston or maidenhair, never asparagus fern) also work well.',
      'Quali piante da poca luce sono sicure per cani e gatti?',
      'La palma della fortuna (Chamaedorea elegans) è la scelta più semplice per poca luce ed è non tossica. Con luce diffusa morbida vanno bene anche falangio, calatea pavone, pachira e vere felci (Nephrolepis o Adiantum, mai Asparagus).',
    ],
    [
      '猫狗误食有毒植物后第一步该做什么？',
      '先轻柔清理宠物口中残留叶片并用温水漱擦嘴周，拍下植物全株与受损叶片照片（如有品种标签一并保留），立即联系兽医或动物中毒咨询热线；除非兽医明确指导，否则不要自行催吐。',
      'What should I do first if my cat or dog chews a toxic houseplant?',
      'Gently clear remaining plant bits from the mouth, take a clear photo of the plant and any nursery tag, and call your veterinarian or an animal poison hotline (such as ASPCA Animal Poison Control at 888-426-4435 in the US). Never induce vomiting unless a vet instructs you to.',
      'Cosa fare subito se il cane o il gatto mastica una pianta tossica?',
      'Rimuovi delicatamente eventuali residui dalla bocca, fotografa la pianta e il cartellino se presente e chiama subito il veterinario o il centro antiveleni veterinario. Non indurre il vomito senza indicazione veterinaria.',
    ],
    [
      '标注“对猫狗无毒”的植物可以让宠物随便啃吗？',
      '不建议。ASPCA 的“无毒（Non-toxic）”指不会引发系统性器官中毒，并非宠物食品。大量吞食纤维、叶片或盆土中的肥料、珍珠岩仍可能引发呕吐或软便；若想满足猫咪啃草习惯，建议单独种猫草。',
      'Can a non-toxic houseplant still upset my pet’s stomach?',
      'Yes. ASPCA “non-toxic” means a species lacks known systemic toxins, not that it is pet food. Heavy chewing of fibrous leaves—or potting mix containing fertiliser—can still cause mild vomiting or loose stools.',
      'Una pianta non tossica può comunque causare disturbi allo stomaco?',
      'Sì. “Non tossica” secondo ASPCA significa assenza di tossine sistemiche note, non che la pianta sia commestibile. Masticare molte foglie fibrose o terriccio concimato può comunque provocare vomito o disturbi lievi.',
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function petSafetyFaqJsonLd(i, canonical) {
  const items = petSafetyFaqs(i);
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

export function pickSafeSwaps(target, plants, limit = 4) {
  const lightRank = { 耐阴: 0, 散射光: 1, 强光: 2 };
  const tLight = lightRank[target.light] ?? 1;
  const tSize = target.traits?.size || 'medium';
  const tDrought = target.traits?.drought || 'medium';
  return plants
    .filter((p) => p.id !== target.id && p.traits?.pet === 'safe')
    .map((p) => {
      const pLight = lightRank[p.light] ?? 1;
      const dist = Math.abs(pLight - tLight);
      let score = dist === 0 ? 5 : dist === 1 ? 2 : 0;
      if ((p.traits?.size || 'medium') === tSize) score += 3;
      if ((p.traits?.drought || 'medium') === tDrought) score += 2;
      if (p.difficulty === '新手') score += 1;
      if (['plant-moss', 'plant-sundew'].includes(p.id) && tDrought !== 'low') score -= 3;
      return { plant: p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.plant);
}

export function renderToolsHub(i, url, t) {
  const checks = checkEntries(i, url);
  const calculators = [
    {
      href: url('watering-calc'),
      badge: t('50 种 + .ics', '50 plants + .ics', '50 specie + .ics'),
      title: t('50 种室内植物浇水周期计算器', '50-plant watering schedule calculator', 'Calcolatore frequenza annaffiature (50 piante)'),
      desc: t(
        '按具体植物、花盆大小、红陶/塑料/套盆材质、窗边光照与季节算出真实检查间隔与触发信号，并可一键导出 .ics 循环提醒。',
        'Pick any of 50 houseplants plus pot size, terracotta/plastic material, window light, and season for realistic soil-check intervals and an .ics reminder.',
        'Scegli tra 50 piante, vaso, terracotta o plastica, luce e stagione per stimare il ritmo di controllo del terriccio con promemoria .ics.'
      ),
    },
    {
      href: url('soil-mix'),
      badge: t('8 套配方', '8 recipes', '8 ricette'),
      title: t('室内植物配土配方生成器（按科属与升数）', 'Potting mix recipe & ratio generator', 'Generatore ricette substrato per pianta'),
      desc: t(
        '按龟背竹、多肉、蝴蝶兰、蕨类、客厅大盆等 8 大品类与花盆升数，结合房间潮湿/干燥自动算出每种基质升数、杯数与替代材料。',
        'Pick from 8 plant-group recipes (aroids, succulents, orchids, ferns, floor trees), pot size, and room humidity to calculate exact litres, cups, and local swaps.',
        'Scegli tra 8 ricette (aracee, succulente, orchidee, felci, grandi piante), misura del vaso e umidità per ottenere litri, tazze e alternative.'
      ),
    },
    {
      href: url('grow-light'),
      badge: t('PPFD + 耗电', 'PPFD + kWh', 'PPFD + kWh'),
      title: t('室内植物补光灯高度与时长计算器', 'LED grow-light height & daily hours calculator', 'Calcolatore altezza e ore lampada LED'),
      desc: t(
        '按植物光需、LED 灯型与功率、灯距叶面厘米数和窗光情况，实时算出预估 PPFD、每日定时小时、防晒伤灯距与月耗电量。',
        'Estimate PPFD, daily timer hours, leaf-scorch safety height, and monthly kWh from your plant group, LED wattage, height, and ambient window light.',
        'Stima PPFD, ore del timer, altezza anti-scottature e kWh mensili in base a tipo di pianta, lampada LED, distanza e luce naturale.'
      ),
    },
    {
      href: url('humidity'),
      badge: t('VPD + 焦边风险', 'VPD + dry air', 'VPD + aria secca'),
      title: t('室内植物湿度与 VPD 干热风险计算器', 'Indoor humidity, VPD & dry-air risk calculator', 'Calcolatore umidità, VPD e aria secca'),
      desc: t(
        '输入室温（°C/°F）、湿度与暖气/空调环境，计算叶面真实 VPD（kPa）、焦边与红蜘蛛风险，并推荐天生适配该湿度的植物。',
        'Compute real leaf-level VPD (kPa), dew point, winter radiator brown-tip & spider-mite risk, and matching plants from your room temperature and humidity.',
        'Calcola il VPD reale (kPa), il punto di rugiada, il rischio di punte secche da termosifoni e le piante adatte alla tua stanza.'
      ),
    },
    {
      href: url('propagate'),
      badge: t('50 种繁殖时间线', '50-plant rooting', '50 specie talee'),
      title: t('50 种室内植物繁殖与生根时间线规划器', '50-plant propagation & rooting timeline planner', 'Guida tempi di propagazione (50 piante)'),
      desc: t(
        '按植物品种、水插/土插/分株/叶插方法、季节与室温，推算切口晾干天数、预计见根周期、转土标准与常见避坑提醒。',
        'Pick any of 50 houseplants plus method, season, and room warmth to compute callous days, rooting time, soil-transfer milestones, and pitfalls.',
        'Scegli tra 50 piante, metodo, stagione e temperatura per stimare cicatrizzazione, radicazione, rinvaso e rischi da evitare.'
      ),
    },
    {
      href: url('repot-check'),
      badge: t('0–100 换盆评分', '0–100 score', 'Punteggio 0–100'),
      title: t('换盆时机与安全口径自测打分器', 'Repotting readiness & safe pot-size scorer', 'Verifica prontezza rinvaso e diametro vaso'),
      desc: t(
        '按植物类别、露根信号、土龄、季节与烂根/花期状态算出 0–100 换盆指数与最安全的新盆直径，避免换大盆烂根。',
        'Score repotting readiness (0–100) from roots, soil age, season, and bloom/rot status to find the exact safe next pot diameter.',
        'Calcola il punteggio di rinvaso (0–100) da radici, stagione e salute e ottieni il diametro sicuro del nuovo vaso.'
      ),
    },
    {
      href: url('feed-calc'),
      badge: t('NPK + 防烧根', 'NPK + safety', 'NPK + sicurezza'),
      title: t('室内植物施肥与 NPK 营养规划器', 'Houseplant fertiliser & NPK feeding planner', 'Piano concimazione e formula NPK'),
      desc: t(
        '按 6 类营养需求、季节与换盆状态给出安全 NPK 配比、稀释倍率与淋洗节奏，自动拦截新换盆与食虫植物禁肥风险。',
        'Get safe NPK ratios, dilution strengths, post-repot & winter holds, and salt-flush schedules across 6 houseplant feeding groups.',
        'Ottieni formule NPK, diluizioni sicure, pause post-rinvaso o invernali e lavaggi salini per 6 gruppi di piante.'
      ),
    },
    {
      href: url('vacation'),
      badge: t('出行留守方案', 'Travel survival', 'Piano vacanze'),
      title: t('出差假期室内植物留守养护规划器', 'Vacation & travel plant survival planner', 'Piano sopravvivenza piante in vacanza'),
      desc: t(
        '按出行天数、植物耐旱度、红陶/塑料盆与室温算独立续航天数，生成出发前 48 小时清单、棉绳导水或托养方案。',
        'Estimate solo survival days by trip length, plant thirst, pot material, and room warmth with a 48-hour prep & cotton-wick checklist.',
        'Stima i giorni di autonomia per durata viaggio, vaso e temperatura con lista 48 ore prima e guida allo stoppino in cotone.'
      ),
    },
    {
      href: `${url('repotting-guide')}#soil-volume`,
      badge: t('可分享链接', 'Shareable link', 'Link condivisibile'),
      title: t('换盆用土量估算器（圆台花盆）', 'Potting mix & soil volume calculator', 'Calcolatore del terriccio per rinvaso'),
      desc: t(
        '输入新盆上口、盆底与高度，以及旧根团尺寸，自动估算需补加的配土升数并生成可分享结果链接。',
        'Enter tapered pot dimensions and existing root ball size to calculate exact litres of fresh mix to buy, with a shareable URL.',
        'Inserisci le misure del vaso svasato e della zolla attuale per stimare i litri di terriccio necessari con link condivisibile.'
      ),
    },
    {
      href: `${url('repotting-guide')}#pot-fit`,
      badge: t('换盆尺寸', 'Pot sizing', 'Misura vaso'),
      title: t('换盆试盆间隙计算器', 'Repotting pot-fit clearance check', 'Verifica misura vaso e radici'),
      desc: t(
        '对照根团与新盆直径，判断边缘间隙是否刚好（1–2.5 cm），避免一步换太大盆导致积水烂根。',
        'Compare root-ball width against a new pot diameter to check whether side clearance sits in the safe repotting range.',
        'Confronta il diametro della zolla con il nuovo vaso per verificare lo spazio laterale ideale ed evitare ristagni.'
      ),
    },
    {
      href: `${url('fertilizer-guide')}#dose`,
      badge: t('精准稀释', 'Exact dilution', 'Diluizione'),
      title: t('液肥稀释用量换算器', 'Liquid fertiliser dose calculator', 'Calcolatore dose concime liquido'),
      desc: t(
        '照搬瓶身“每几升加几毫升”的标签比例，换算出家里小水壶实际该加的毫升数，防止手抖烧根。',
        'Copy the concentrate-per-litre numbers from any liquid plant food label to scale an exact dose for small watering jugs.',
        'Copia i valori in etichetta del concime liquido per calcolare la dose esatta per la tua brocca in ml o litri.'
      ),
    },
    {
      href: `${url('garden')}#mix`,
      badge: t('按份配土', 'Mix ratios', 'Proporzioni'),
      title: t('配土体积份数换算器', 'Potting mix ratio by volume', 'Substrato in volume per parti'),
      desc: t(
        '输入总升数和基础土 / 透气颗粒 / 树皮份数，快速算出每种基质分别要量几升。',
        'Split any total volume of potting mix across base soil, aeration grit, and bark using custom part ratios.',
        'Calcola i litri esatti di terriccio base, materiale drenante e corteccia partendo dalle parti desiderate.'
      ),
    },
    {
      href: `${url('bulb-flower-guide')}#bulb-planner`,
      badge: t('花期倒推', 'Bloom dates', 'Date fioritura'),
      title: t('球根花期倒推计算器', 'Bulb bloom backwards planner', 'Calcolatore fioritura dei bulbi'),
      desc: t(
        '选定风信子、郁金香、水仙或纸白水仙的目标盛花日，倒推冷藏春化开始日、移入温暖室内日与出芽节点。',
        'Pick a target bloom date for hyacinth, tulip, daffodil, or paperwhite bulbs to calculate chilling start and forcing dates.',
        'Scegli la data di fioritura desiderata per giacinti, tulipani, narcisi o paperwhite e calcola freddo e forzatura.'
      ),
    },
    {
      href: `${url('large-plant-guide')}#space-fit`,
      badge: t('客厅摆位', 'Room clearance', 'Spazio stanza'),
      title: t('大盆绿植空间与过道适配计算器', 'Large floor plant space calculator', 'Calcolatore spazio grandi piante'),
      desc: t(
        '输入角落宽度、过道留空、层高与盆径，立即筛选放得下又不挡路、且满足宠物安全要求的客厅大型绿植。',
        'Enter corner width, walkway clearance, ceiling height, and pot diameter to filter floor plants that fit without crowding.',
        'Inserisci larghezza dell’angolo, spazio di passaggio, altezza del soffitto e diametro del vaso per filtrare grandi piante adatte.'
      ),
    },
  ];

  const planners = [
    {
      href: `${url('garden')}#sim`,
      badge: t('3D · 6 篇文献模型', '3D · 6 peer-reviewed models', '3D · 6 modelli scientifici'),
      title: t('3D 植物养护模拟器与闯关任务', '3D plant care simulator & growth forecast missions', 'Simulatore 3D di cura e crescita delle piante'),
      desc: t(
        '任选 50 种植物，调节花盆材质、配土、浇水间隔、温度、光照 PPFD 与湿度，按 DLI、VPD、基质含水量与根区通气模型预测 7–90 天长势，并可一键存入你的 3D 房间。',
        'Pick any of 50 plants, tune pot, potting mix, watering interval, temperature, PPFD light and humidity, and forecast 7–90 days of growth from DLI, VPD, substrate moisture and root-aeration models—then save the winning setup to your 3D room.',
        'Scegli tra 50 piante, regola vaso, substrato, frequenza, temperatura, luce PPFD e umidità e prevedi 7–90 giorni di crescita con modelli DLI, VPD, umidità del substrato e ossigeno radicale, poi salva tutto nella tua stanza 3D.'
      ),
    },
    {
      href: url('quiz'),
      badge: t('5 步选植', '5-step quiz', 'Test 5 passi'),
      title: t('5 步选植小测试：哪盆室内植物最适合你？', '5-step houseplant finder quiz', 'Test: quale pianta da interno fa per te?'),
      desc: t(
        '按猫狗安全、采光、浇水习惯、空间大小与风格偏好 30 秒算出 Top 3 推荐，直达浇水周期、配土配方与前 2 名双株对比。',
        'Answer 5 quick lifestyle questions (pets, light, watering, space, vibe) to get your top 3 matches out of 50 houseplants with pre-filled tools.',
        'Rispondi a 5 domande su animali, luce, acqua, spazio e stile per ottenere le 3 piante ideali tra 50 specie con strumenti pronti.'
      ),
    },
    {
      href: url('compare'),
      badge: t('双株对比', 'Side by side', 'Confronto'),
      title: t('50 种室内植物双株对比工具', 'Side-by-side houseplant comparison tool', 'Confronto tra due piante da interno'),
      desc: t(
        '任选两盆植物（内置 8 组热门对决），同屏对比光照、ASPCA 猫狗安全性、耐旱度、湿度、株型与推荐配土并给出选购建议。',
        'Compare any two of 50 houseplants on light, ASPCA pet safety, drought tolerance, humidity, size, and potting mix—with 8 popular matchups.',
        'Confronta due delle 50 piante su luce, sicurezza animali ASPCA, siccità, umidità, dimensione e substrato ideale con 8 sfide popolari.'
      ),
    },
    {
      href: url('rooms'),
      badge: t('6 大空间选植', '6-room planner', '6 stanze'),
      title: t('按房间选植与微气候规划器（卧室/客厅/卫生间/北窗）', 'Room-by-room houseplant finder & microclimate planner', 'Guida piante per stanza e microclima'),
      desc: t(
        '按卧室、客厅、带窗卫生间、书房办公桌、厨房窗台与北窗暗走廊微气候，结合 19 种 ASPCA 猫狗安全筛选全站 50 种植物。',
        'Match the best of 50 houseplants for bedroom, living room, humid bathroom, office desk, kitchen sill, or dim north hallway with ASPCA pet-safe filtering.',
        'Scegli tra 50 piante per camera da letto, soggiorno, bagno, scrivania, cucina o corridoio a nord con filtro sicurezza animali ASPCA.'
      ),
    },
    {
      href: url('acclimate'),
      badge: t('前 30 天缓苗', 'First 30 days', 'Primi 30 giorni'),
      title: t('新买与网购植物前 30 天缓苗隔离规划器', 'New plant first-30-day acclimation & quarantine planner', 'Piano ambientamento e quarantena 30 giorni'),
      desc: t(
        '按植物品类、花圃/宜家/网购快递渠道与到手盆土干湿，生成 4 阶段缓苗步骤、14 天防虫隔离与烂根应急拦截。',
        'Get a 4-phase 30-day acclimation and 14-day quarantine timeline for nursery, big-box, or mail-order plants—with instant soggy-root rescue alerts.',
        'Ottieni un piano in 4 fasi con quarantena di 14 giorni per piante da vivaio, supermercato o spedizione online, con avvisi anti-marciume.'
      ),
    },
    {
      href: url('pests'),
      badge: t('7 大害虫矩阵', '7-pest matrix', '7 parassiti'),
      title: t('室内植物虫害识别与安全清除矩阵', 'Indoor plant pest identifier & safe treatment matrix', 'Identificatore parassiti e piano sicuro in 3 settimane'),
      desc: t(
        '按视觉线索与出没部位秒查小黑飞、红蜘蛛、粉蚧、盾蚧、蓟马、蚜虫与白粉虱，附 60 秒确诊测试、猫狗安全方案与 3 周断代时间线。',
        'Match visual clues across 7 indoor pests (fungus gnats, spider mites, mealybugs, scale, thrips, aphids, whiteflies) with 60-second confirm tests and pet-safe 3-week plans.',
        'Identifica 7 parassiti da interno (sciaridi, ragnetto rosso, cocciniglia, tripidi, afidi, mosca bianca) per indizi visivi con test in 60 secondi e piani sicuri in 3 settimane.'
      ),
    },
    {
      href: url('diagnose'),
      badge: t('综合诊断', 'Triage wizard', 'Diagnosi guidata'),
      title: t('室内植物症状与虫害综合诊断向导', 'Interactive symptom & pest diagnosis wizard', 'Diagnosi guidata sintomi e parassiti'),
      desc: t(
        '组合植物类别、黄叶/焦边/化水/白点症状与深层盆土线索，实时排序原因、给出 60 秒验证法并直达对应自查工具。',
        'Combine plant group, visible symptom, and deep soil clue to get ranked causes, a 60-second check, and direct tool links.',
        'Combina tipo di pianta, sintomo e stato del terriccio per ottenere cause ordinate, verifica in 60 secondi e link diretti.'
      ),
    },
    {
      href: url('calendar'),
      badge: t('全年 12 月', '12-month guide', '12 mesi'),
      title: t('室内植物 12 个月季节养护日历', '12-month seasonal houseplant care calendar', 'Calendario cure mensili piante da interno'),
      desc: t(
        '支持南北半球自动切换、按品类筛选每月浇水/施肥/换盆/防虫重点，并可一键打印成冰箱贴月度检查单。',
        'Hemisphere-aware monthly watering, feeding, repotting, and pest tasks by plant group, with a one-click printable sheet.',
        'Guida mese per mese per entrambi gli emisferi su acqua, concime, rinvaso e parassiti, con scheda mensile stampabile.'
      ),
    },
    {
      href: url('window-light'),
      badge: t('窗向测光', 'Window matcher', 'Luce finestra'),
      title: t('窗向光照与房间选植匹配器', 'Window-light & room plant matcher', 'Abbinamento luce finestra e piante'),
      desc: t(
        '选择南北半球、窗向、离窗距离与遮挡物，实时计算房间真实光照等级并匹配 50 种适合的植物（支持筛选猫狗安全）。',
        'Pick hemisphere, window direction, distance from glass, and obstructions to compute your real light band and match 50 houseplants.',
        'Scegli emisfero, esposizione della finestra, distanza dal vetro e ostacoli per stimare la luce reale e abbinare 50 piante.'
      ),
    },
    {
      href: url('pet-safety'),
      badge: t('ASPCA 核查', 'ASPCA audit', 'Verifica ASPCA'),
      title: t('猫狗宠物安全植物自查与安全替代', 'Cat & dog pet-safety plant checker', 'Verifica piante sicure per cani e gatti'),
      desc: t(
        '一键搜索 50 种常见室内植物的猫狗毒性与尖刺风险，遇到有毒植物自动推荐同光照无毒替代品种。',
        'Search all 50 houseplants by common or Latin name for cat & dog safety, with instant same-light non-toxic swaps.',
        'Cerca 50 piante da interno per nome comune o botanico e trova subito alternative sicure con la stessa luce.'
      ),
    },
    {
      href: url('encyclopedia'),
      badge: t('50 种图鉴', '50 species', '50 schede'),
      title: t('多维度室内植物筛选器', 'Multi-facet houseplant finder', 'Filtro piante per luce e cura'),
      desc: t(
        '按光照、宠物安全、耐旱出差、成熟株型与养护难度组合筛选，筛选条件可复制链接直接发给家人朋友。',
        'Filter 50 plants by light, pet safety, drought tolerance, and mature size with shareable URL links.',
        'Filtra 50 piante per luce, sicurezza animali, siccità e dimensione con URL condivisibile.'
      ),
    },
    {
      href: url('garden'),
      badge: t('3D 房间 + 本地私有', '3D Room + Private', 'Stanza 3D + Locale'),
      title: t('我的 3D 花园：房间摆位、复查记录与托养手册', 'My 3D Garden: room studio, recovery log & sitter sheet', 'Il mio giardino 3D: stanza, diario recupero e scheda'),
      desc: t(
        '把家里每盆植物摆进可旋转 3D 房间，记录恢复追踪日志，导出多盆合并 .ics 日历提醒、JSON 备份与出差托养手册。',
        'Arrange your plants in a rotatable 3D room, track recovery logs, export batch .ics reminders, back up JSON, or print a plant-sitter sheet.',
        'Disponi le tue piante in una stanza 3D ruotabile, tieni il diario di recupero, esporta .ics in blocco, salva JSON o stampa la scheda.'
      ),
    },
    {
      href: `${url('watering-guide')}#waterLog`,
      badge: t('干湿规律', 'Drying cadence', 'Ritmo asciugatura'),
      title: t('按盆浇水记录本与周期分析', 'Per-pot watering log & interval analytics', 'Diario delle annaffiature per vaso'),
      desc: t(
        '按盆名记录盆重与土表湿度，自动计算该盆实测浇水间隔天数，支持 JSON 导出与跨设备安全合并导入。',
        'Log pot weight and moisture checks per pot, see observed watering intervals automatically, and export or merge-import JSON backups.',
        'Registra peso del vaso e umidità per ciascun vaso, scopri l’intervallo reale medio e fai backup o importazione JSON.'
      ),
    },
    {
      href: `${url('index')}#visual-check`,
      badge: t('看图排查', 'Visual triage', 'Diagnosi visiva'),
      title: t('叶片症状视觉自查与单盆可打印养护卡', 'Visual leaf triage & printable care cards', 'Diagnosi visiva e schede stampabili'),
      desc: t(
        '按黄叶、卷边、斑点或烂根现象定位排查指南，并在任意 50 个植物详情页一键打印贴盆养护卡。',
        'Match yellow leaves, curling edges, spots, or mushy stems to targeted guides, or print a sitter card from any of the 50 plant pages.',
        'Collega foglie gialle, bordi arricciati o marciume alla guida giusta oppure stampa la scheda da una delle 50 pagine pianta.'
      ),
    },
  ];

  const renderCards = (items) =>
    `<div class="hub-grid">${items
      .map(
        (item) =>
          `<a class="hub-card" href="${item.href}"><span class="hub-badge">${esc(item.badge)}</span><h3>${esc(
            item.title
          )}</h3><p>${esc(item.desc)}</p></a>`
      )
      .join('')}</div>`;

  const checkList = checks
    .map((c) => `<li><a href="${c.url}">${esc(c.title)}</a></li>`)
    .join('');

  const absUrl = (k) => `https://plant-care-guide.xyz/${url(k)}`;
  const embedPayload = {
    items: [
      {
        id: 'tools',
        title: t('绿植养护指南 · 54 款免费室内植物工具箱', 'Plant Care Guide · 54 Free Houseplant Tools', 'Guida alle Piante · 54 Strumenti Gratuiti'),
        desc: t(
          '免费无注册的 54 款室内植物工具（多盆配土采购、浇水、补光、VPD、繁殖、换盆、施肥、出行、7 大虫害、按房选植、新株缓苗）与 ASPCA 宠物安全。',
          '54 free, no-login houseplant tools (multi-pot potting mix, watering, LED, VPD, propagation, repotting, NPK, travel, 7-pest ID, room planner, 30-day acclimation) & ASPCA pet safety.',
          '54 strumenti gratuiti senza registrazione (substrato multi-vaso, annaffiature, LED, VPD, talee, rinvaso, concime, vacanze, parassiti, stanze, primi 30 giorni) e sicurezza ASPCA.'
        ),
        url: absUrl('tools'),
      },
      {
        id: 'garden-sim',
        title: t('3D 植物养护模拟器（基于 6 篇同行评审文献）', '3D Plant Care Simulator (6 Peer-Reviewed Models)', 'Simulatore 3D di Cura delle Piante (6 Modelli Scientifici)'),
        desc: t(
          '调浇水间隔、温度、光照与湿度，立即预测 50 种室内植物未来 7–90 天的健康度、烂根与徒长风险。',
          'Tune watering, temperature, light and humidity to forecast 7–90 days of health, root-rot and etiolation risk for 50 houseplants.',
          'Regola acqua, temperatura, luce e umidità per prevedere 7–90 giorni di salute, marciume ed eziolatura per 50 piante.'
        ),
        url: `${absUrl('garden')}#sim`,
      },
      {
        id: 'rooms',
        title: t('按房间选植与微气候规划器（卧室/客厅/卫生间/北窗）', 'Room-by-Room Houseplant Finder & Microclimate Planner', 'Guida Piante per Stanza (6 Ambienti · 50 Specie)'),
        desc: t(
          '按 6 大居家空间微气候与 19 种 ASPCA 猫狗安全筛选 50 种室内植物，附房间避坑指南与 4:5 分享卡。',
          'Match the best of 50 houseplants for bedroom, living room, bathroom, office, kitchen, or dim hallway with ASPCA pet-safe filters.',
          'Abbina le migliori tra 50 piante per camera, soggiorno, bagno, ufficio, cucina o corridoio a nord con filtro sicurezza ASPCA.'
        ),
        url: absUrl('rooms'),
      },
      {
        id: 'acclimate',
        title: t('新买与网购植物前 30 天缓苗隔离规划器', 'New Houseplant 30-Day Acclimation & Quarantine Planner', 'Piano Ambientamento Nuova Pianta (30 Giorni)'),
        desc: t(
          '按购买来源与盆土干湿状态生成 4 阶段缓苗步骤、14 天防虫隔离清单与换盆时机建议。',
          'Generate a 4-phase 30-day acclimation & 14-day pest quarantine timeline for nursery, IKEA, or shipped plants.',
          'Piano in 4 fasi per i primi 30 giorni di una nuova pianta: quarantena 14 giorni, luce graduale e quando rinvasare.'
        ),
        url: absUrl('acclimate'),
      },
      {
        id: 'pests',
        title: t('室内植物虫害识别与安全清除矩阵（7 大害虫）', 'Indoor Plant Pest Identifier & Safe Treatment Matrix', 'Identificatore Parassiti da Interno (7 Specie)'),
        desc: t(
          '按肉眼可见线索识别小黑飞、红蜘蛛、粉蚧、盾蚧、蓟马、蚜虫与白粉虱，附猫狗安全处理法与 3 周断代时间线。',
          'Identify 7 indoor plant pests by visual clues with 60-second tests, pet-safe mechanical protocols & 3-week egg-cycle timelines.',
          'Identifica 7 parassiti da interno con test in 60 secondi, rimedi sicuri per cani e gatti e piano in 3 settimane.'
        ),
        url: absUrl('pests'),
      },
      {
        id: 'pet-safety',
        title: t('猫狗宠物安全植物自查表（ASPCA 参考）', 'Cat & Dog Pet-Safety Plant Checker (ASPCA)', 'Verifica Piante Sicure per Cani e Gatti (ASPCA)'),
        desc: t(
          '一键核查 50 种常见室内植物对猫狗的安全性，并自动匹配同光照无毒替代品种与应急指引。',
          'Look up plant names, check cat and dog toxicity and compare alternatives for your light.',
          'Controlla 50 piante da appartamento secondo i dati ASPCA e scopri subito alternative non tossiche adatte alla stessa luce.'
        ),
        url: absUrl('pet-safety'),
      },
      {
        id: 'watering-calc',
        title: t('50 种室内植物浇水周期计算器（含 .ics 提醒）', '50-Plant Watering Schedule Calculator (.ics)', 'Calcolatore Annaffiature 50 Piante (.ics)'),
        desc: t(
          '结合植物品种、花盆大小与材质、窗边光照与冬夏季节算出真实检查周期并下载 .ics 循环提醒。',
          'Estimate soil-check intervals by species, pot size, terracotta vs. plastic, light & season with recurring .ics reminders.',
          'Stima il ritmo realistico di controllo per specie, vaso, terracotta o plastica, luce e stagione con promemoria .ics.'
        ),
        url: absUrl('watering-calc'),
      },
      {
        id: 'soil-mix',
        title: t('室内植物配土配方生成器（8 套科属配方）', 'Houseplant Potting Mix Recipe Generator', 'Generatore Ricette Substrato per Piante'),
        desc: t(
          '按龟背竹、多肉、蝴蝶兰、蕨类与客厅大盆等 8 套配方换算精准升数与杯数，随湿度自动微调。',
          'Generate custom drainage & aeration ratios in litres and cups across 8 plant groups adjusted for home humidity.',
          'Genera proporzioni in litri e tazze per 8 gruppi di piante, adattate al clima e all’umidità di casa.'
        ),
        url: absUrl('soil-mix'),
      },
      {
        id: 'grow-light',
        title: t('室内植物补光灯高度与每日时长计算器', 'Indoor LED Grow-Light Height & Hours Calculator', 'Calcolatore Lampada LED per Piante da Interno'),
        desc: t(
          '测算 LED 补光灯预估 PPFD、每日定时小时、防晒伤安全灯距与月度耗电量。',
          'Estimate LED PPFD, daily timer hours, scorch-safe canopy height & monthly kWh for 5 houseplant groups.',
          'Stima PPFD, ore giornaliere del timer, altezza anti-scottature e kWh mensili per 5 gruppi di piante.'
        ),
        url: absUrl('grow-light'),
      },
      {
        id: 'humidity',
        title: t('室内植物湿度与 VPD 干热风险计算器', 'Indoor Humidity, VPD & Dry-Air Risk Calculator', 'Calcolatore Umidità, VPD e Rischio Aria Secca'),
        desc: t(
          '输入室温、湿度与暖气环境，算叶面 VPD（kPa）、焦边与红蜘蛛风险，并推荐适配植物。',
          'Compute leaf-level VPD (kPa), radiator brown-tip & spider-mite risk, and houseplants suited to your room humidity.',
          'Calcola VPD (kPa), rischio punte secche da termosifoni e le piante adatte alla tua stanza.'
        ),
        url: absUrl('humidity'),
      },
      {
        id: 'propagate',
        title: t('50 种室内植物繁殖与生根时间线规划器', '50-Plant Propagation & Rooting Timeline Planner', 'Guida Tempi di Propagazione (50 Piante)'),
        desc: t(
          '按品种、水插/土插/分株方法、季节与室温算出切口愈伤天数、预计生根时间与转土节点。',
          'Plan callous wait days, water/soil rooting timelines, soil-transfer milestones & pitfalls for 50 houseplants.',
          'Calcola tempi di cicatrizzazione, radicazione in acqua o substrato e trapianto per 50 piante da interno.'
        ),
        url: absUrl('propagate'),
      },
      {
        id: 'repot-check',
        title: t('室内植物换盆时机与安全口径自测打分器', 'Houseplant Repotting Readiness & Pot-Size Scorer', 'Verifica Prontezza Rinvaso e Misura Vaso'),
        desc: t(
          '按根系信号、土龄、季节与烂根/花期状态算出 0–100 换盆评分与安全新盆口径。',
          'Score repotting readiness (0–100) and find the exact safe next pot diameter with emergency rot overrides.',
          'Valuta se rinvasare (punteggio 0–100) e trova il diametro sicuro del nuovo vaso.'
        ),
        url: absUrl('repot-check'),
      },
      {
        id: 'vacation',
        title: t('出差假期室内植物留守养护规划器', 'Vacation & Travel Houseplant Survival Planner', 'Piano Sopravvivenza Piante in Vacanza'),
        desc: t(
          '按离开天数、植物耐旱度与花盆材质算出续航天数、棉绳导水方案与 48 小时出行清单。',
          'Estimate solo survival days by trip length, plant thirst & pot type with cotton-wick & 48-hour prep steps.',
          'Calcola l’autonomia delle piante in vacanza con lista 48 ore prima e guida allo stoppino.'
        ),
        url: absUrl('vacation'),
      },
      {
        id: 'calendar',
        title: t('室内植物 12 个月季节养护日历（可打印）', '12-Month Printable Houseplant Care Calendar', 'Calendario Mensile Cure Piante (Stampabile)'),
        desc: t(
          '支持南北半球切换的月度浇水、施肥、换盆与防虫重点，一键打印成月度检查单。',
          'Hemisphere-aware monthly watering, feeding, repotting & pest alerts with a clean one-click printable sheet.',
          'Guida mese per mese per entrambi gli emisferi su acqua, concime, rinvaso e parassiti, pronta da stampare.'
        ),
        url: absUrl('calendar'),
      },
      {
        id: 'quiz',
        title: t('5 步选植小测试：哪盆室内植物最适合你？', '5-Step Houseplant Finder Quiz', 'Test in 5 Passi: Quale Pianta Fa per Te?'),
        desc: t(
          '按猫狗安全、采光、浇水习惯、空间与风格 30 秒匹配最适合你家的 Top 3 室内植物。',
          'Match your top 3 houseplants from 50 species by pet safety, window light, watering habit, space & vibe.',
          'Trova le 3 piante ideali tra 50 specie per sicurezza animali, luce, annaffiature, spazio e stile.'
        ),
        url: absUrl('quiz'),
      },
    ],
    labels: {
      openCta: t('免费使用该工具', 'Open free tool', 'Apri strumento gratuito'),
      cardNote: t('来自 Plant Care Guide · 免费免登录 · 支持离线使用', 'From Plant Care Guide · Free · No login · Works offline', 'Da Guida alle Piante · Gratuito · Senza account · Offline'),
      copied: t('已复制 HTML 卡片代码，可直接粘贴到网站或公众号文章页', 'HTML card snippet copied—ready to paste into WordPress, Wix or any web page', 'Codice HTML copiato: pronto da incollare sul tuo sito o blog'),
    },
  };
  const embedOptions = embedPayload.items
    .map((item, idx) => `<option value="${item.id}"${idx === 0 ? ' selected' : ''}>${esc(item.title)}</option>`)
    .join('');

  return `<p class="hub-lead">${esc(
    t(
      '全站所有室内植物计算器、宠物安全核查表、花园排程工具与症状自查均免费开放，无需注册登录；数据仅保存在你的浏览器本地，支持离线访问与结果链接分享。',
      'Every calculator, pet-safety lookup, garden planner, and symptom check on Plant Care Guide is free, requires no account, works offline once visited, and stores your logs privately in your browser.',
      'Tutti i calcolatori, il controllo sicurezza animali, il diario del giardino e le verifiche sintomi sono gratuiti, senza account, consultabili offline e salvati solo localmente nel tuo browser.'
    )
  )}</p>
<div class="hub-stats" aria-label="${esc(t('工具数量概览', 'Tool overview', 'Panoramica strumenti'))}">
  <div><strong>${calculators.length}</strong><span>${esc(t('款交互计算器', 'Interactive calculators', 'Calcolatori interattivi'))}</span></div>
  <div><strong>${planners.length}</strong><span>${esc(t('套测试、对比、向导与日历', 'Quizzes, comparators & wizards', 'Test, confronti, guide e calendari'))}</span></div>
  <div><strong>${checks.length}</strong><span>${esc(t('项症状诊断自查', 'Symptom decision checks', 'Verifiche guidate'))}</span></div>
</div>
<section class="hub-section" id="calculators">
  <h2>${esc(t(`计算器与配方换算（${calculators.length} 款）`, `Shareable calculators & recipes (${calculators.length})`, `Calcolatori e ricette condivisibili (${calculators.length})`))}</h2>
  ${renderCards(calculators)}
</section>
<section class="hub-section" id="planners">
  <h2>${esc(t(`选植测试、虫害矩阵、双株对比、诊断向导、日历与宠物安全（${planners.length} 套）`, `Quiz, pest ID, comparison, wizards, calendar & pet safety (${planners.length})`, `Test, parassiti, confronto, diagnosi, calendario e animali (${planners.length})`))}</h2>
  ${renderCards(planners)}
</section>
<section class="hub-section" id="symptom-checks">
  <h2>${esc(t(`叶片与根系交互诊断自查（${checks.length} 项）`, `Interactive symptom & care checks (${checks.length})`, `Verifiche guidate su sintomi e cure (${checks.length})`))}</h2>
  <p>${esc(
    t(
      '每一项自查都按真实可见的叶片、根系与盆土状态给出优先级排序的下一步操作，关闭 JavaScript 也可阅读完整要点。',
      'Each check ranks your next step from observable leaf, root, and soil clues—and still displays all guidance cleanly without JavaScript.',
      'Ogni verifica ordina il passo successivo in base a foglie, radici e terriccio osservabili, restando leggibile anche senza JavaScript.'
    )
  )}</p>
  <ul class="hub-checks">${checkList}</ul>
</section>
<section class="hub-section hub-embed" id="embed-widget">
  <h2>${esc(t('园艺俱乐部与博主免费引用卡片（零脚本 HTML）', 'Free resource-card snippet for garden clubs & blogs', 'Scheda gratuita da inserire su siti di club e blog'))}</h2>
  <p>${esc(
    t(
      '公益园艺社团、社区资源页与园艺博主可免费复制下方纯 HTML 卡片代码，将任意免费工具挂到自己的“实用链接”页——不含任何外部脚本、追踪器或广告。',
      'Non-profit garden clubs, Master Gardener resource pages, and educators are welcome to paste this clean, zero-script HTML resource card onto any Useful Links page—no tracking pixels, no third-party JavaScript, and no permission required.',
      'Club di giardinaggio, scuole e blog possono copiare liberamente questa scheda HTML pulita e senza script esterni per la propria pagina di Link Utili, senza tracciamento né pubblicità.'
    )
  )}</p>
  <div class="embed-grid">
    <div class="embed-controls">
      <label for="embed-tool">${esc(t('选择要引用的免费工具', 'Choose a free tool to feature', 'Scegli lo strumento gratuito da citare'))}
        <select id="embed-tool">${embedOptions}</select>
      </label>
      <div id="embed-preview" class="embed-preview" aria-live="polite"></div>
    </div>
    <div class="embed-code-wrap">
      <label for="embed-code">${esc(t('复制干净 HTML 代码', 'Copy clean HTML snippet', 'Copia codice HTML'))}
        <textarea id="embed-code" rows="6" readonly></textarea>
      </label>
      <div class="wl-action-btns">
        <button type="button" id="embed-copy" class="pet-swap-btn">${esc(t('一键复制卡片代码', 'Copy HTML card snippet', 'Copia codice scheda'))}</button>
        <span id="embed-status" role="status" aria-live="polite" class="wl-copy-status"></span>
      </div>
    </div>
  </div>
</section>
<section class="hub-section hub-note" id="tools-privacy">
  <h2>${esc(t('隐私、离线使用与转载引用', 'Privacy, offline access & sharing', 'Privacy, uso offline e condivisione'))}</h2>
  <p>${esc(
    t(
      '你的“我的花园”和“浇水记录本”保存在当前浏览器本地，随时可导出 JSON 备份；所有计算器支持复制带参数链接分享给花友或园艺社团。',
      'Your saved garden and watering log remain on your device with JSON export/import backups, and shareable calculator links encode only the numbers or dates you choose to share. Garden clubs and educators are welcome to link directly to any tool.',
      'Il tuo giardino e il diario delle annaffiature restano sul dispositivo con backup JSON; i link condivisi dei calcolatori includono solo i numeri o le date inserite. Club di giardinaggio e lettori possono linkare liberamente qualsiasi strumento.'
    )
  )} <a href="${url('privacy')}">${esc(t('查看隐私说明 →', 'Read privacy details →', 'Leggi la privacy →'))}</a> · <a href="${url('contact')}">${esc(t('反馈工具建议 →', 'Suggest a tool →', 'Segnala un miglioramento →'))}</a></p>
</section>
<script type="application/json" id="embed-widget-data">${JSON.stringify(embedPayload).replace(/</g, '\\u003c')}</script>
<script defer src="js/tools-embed.js"></script>`;
}

export function renderPetSafetyHub(i, url, t, plants, name, lightText) {
  const counts = {
    all: plants.length,
    safe: plants.filter((p) => p.traits?.pet === 'safe').length,
    caution: plants.filter((p) => p.traits?.pet === 'caution').length,
    toxic: plants.filter((p) => p.traits?.pet === 'toxic').length,
  };
  const statusLabel = (pet) =>
    ({
      safe: t('对猫狗安全', 'Pet-safe', 'Sicura per animali'),
      caution: t('需核对或防刺', 'Caution / spines', 'Attenzione / spine'),
      toxic: t('对猫狗有毒', 'Toxic to pets', 'Tossica per animali'),
    })[pet || 'caution'];
  const lightKey = (light) => ['low', 'indirect', 'bright'][['耐阴', '散射光', '强光'].indexOf(light)] || 'indirect';
  const droughtLabel = (drought) =>
    ({
      high: t('极耐旱', 'Drought-tolerant', 'Tollera siccità'),
      medium: t('中等耐旱', 'Moderate water', 'Acqua moderata'),
      low: t('喜湿 / 水养', 'Keep moist', 'Ama umidità'),
    })[drought || 'medium'];

  const dataset = plants.map((p) => {
    const pet = p.traits?.pet || 'caution';
    const lk = lightKey(p.light);
    const localName = name(p.id);
    const aliases = !i && Array.isArray(p.aliases) ? p.aliases.join(' ') : '';
    const note = petSafetyNote(p, i);
    const swaps = pet === 'safe' ? [] : pickSafeSwaps(p, plants, 4).map((s) => s.id);
    return {
      id: p.id,
      name: localName,
      latin: p.nameLa,
      search: [localName, p.nameLa, aliases, p.slug.replaceAll('-', ' '), lightText(p), statusLabel(pet)].filter(Boolean).join(' '),
      pet,
      petLabel: statusLabel(pet),
      light: lk,
      lightLabel: lightText(p),
      drought: p.traits?.drought || 'medium',
      droughtLabel: droughtLabel(p.traits?.drought),
      easy: p.difficulty === '新手',
      note,
      url: url(p.id),
      swaps,
    };
  });

  const statusPills = [
    ['all', t(`全部 (${counts.all})`, `All (${counts.all})`, `Tutte (${counts.all})`)],
    ['safe', t(`对猫狗安全 (${counts.safe})`, `Pet-safe (${counts.safe})`, `Sicure (${counts.safe})`)],
    ['caution', t(`需核对/防刺 (${counts.caution})`, `Caution / spines (${counts.caution})`, `Attenzione / spine (${counts.caution})`)],
    ['toxic', t(`对猫狗有毒 (${counts.toxic})`, `Toxic (${counts.toxic})`, `Tossiche (${counts.toxic})`)],
  ]
    .map(
      ([val, label]) =>
        `<button type="button" class="facet-pill" data-pet-status="${val}" aria-pressed="${val === 'all' ? 'true' : 'false'}">${esc(
          label
        )}</button>`
    )
    .join('');

  const lightPills = [
    ['all', t('全部光照', 'Any light', 'Ogni luce')],
    ['low', t('耐阴 / 低光', 'Low light', 'Poca luce')],
    ['indirect', t('散射光', 'Indirect light', 'Luce diffusa')],
    ['bright', t('明亮 / 强光', 'Bright light', 'Luce intensa')],
  ]
    .map(
      ([val, label]) =>
        `<button type="button" class="facet-pill" data-pet-light="${val}" aria-pressed="${val === 'all' ? 'true' : 'false'}">${esc(
          label
        )}</button>`
    )
    .join('');

  const cards = dataset
    .map((item) => {
      const swapBtn =
        item.pet !== 'safe'
          ? `<button type="button" class="pet-swap-btn" data-swap-for="${item.id}">${esc(
              t('查看同光照安全替代 →', 'Compare alternatives →', 'Vedi alternative sicure →')
            )}</button>`
          : '';
      const auditBtn = `<button type="button" class="pet-audit-toggle" data-audit-id="${item.id}" aria-pressed="false">${esc(
        t('+ 加入全屋盘点', '+ Add to home audit', '+ Aggiungi a controllo casa')
      )}</button>`;
      return `<article class="pet-card" data-id="${item.id}" data-pet="${item.pet}" data-light="${item.light}">
  <div class="pet-card__top">
    <span class="tile-pet tile-pet--${item.pet}">${esc(item.petLabel)}</span>
    <span class="pet-meta">${esc(item.lightLabel)} · ${esc(item.droughtLabel)}</span>
  </div>
  <h3><a href="${item.url}">${esc(item.name)}</a></h3>
  <p class="pet-latin"><i>${esc(item.latin)}</i></p>
  <p class="pet-card__note">${esc(item.note)}</p>
  <div class="pet-card__actions">${auditBtn}${swapBtn}</div>
</article>`;
    })
    .join('\n');

  const faqs = petSafetyFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '基于 ASPCA 猫狗毒理资料核对全站 50 种常见室内植物。输入植物中文名或学名立即核查安全性；查到有毒或带刺品种时，自动为你匹配同光照、好照料的无毒替代植物。',
      'Search 50 houseplants for cat and dog toxicity. Match the scientific name on the pot, then compare alternatives for your light.',
      'Verifica 50 piante da appartamento secondo i dati ASPCA per cani e gatti. Cerca per nome comune o botanico: per ogni pianta tossica o spinosa trovi subito alternative non tossiche adatte alla stessa luce.'
    )
  )}</p>
${i===1?'<p class="pet-callout"><strong>Possible poisoning?</strong> Call your vet now. <a href="#pet-emergency">What to have ready ↓</a></p>':''}
<div class="hub-stats hub-stats--pet" aria-label="${esc(t('宠物安全分类统计', 'Pet-safety breakdown', 'Riepilogo sicurezza animali'))}">
  <div><strong>${counts.safe}</strong><span>${esc(t('对猫狗安全', 'Non-toxic to cats & dogs', 'Non tossiche'))}</span></div>
  <div><strong>${counts.caution}</strong><span>${esc(t('需核对品种或防刺', 'Verify species or spines', 'Verifica specie o spine'))}</span></div>
  <div><strong>${counts.toxic}</strong><span>${esc(t('对猫狗有毒', 'Toxic to cats & dogs', 'Tossiche per animali'))}</span></div>
</div>
<section class="pet-controls" aria-label="${esc(t('搜索与筛选植物宠物安全性', 'Search and filter pet safety', 'Cerca e filtra sicurezza animali'))}">
  <label class="pet-search-label" for="pet-query">${esc(
    t('输入植物名称或学名（如：虎皮兰、绿萝、龟背竹、Sansevieria）', 'Common or scientific name', 'Cerca per nome comune o botanico (es. sansevieria, Monstera, pothos)')
  )}<input type="search" id="pet-query" autocomplete="off" placeholder="${esc(
    t('试试输入“虎皮兰”或“猫安全”…', 'Try “snake plant” or “monstera”…', 'Prova “sansevieria” o “monstera”…')
  )}"></label>
  <div class="facet-group" role="group" aria-label="${esc(t('按安全性筛选', 'Filter by safety status', 'Filtra per sicurezza'))}">
    <span class="facet-label" aria-hidden="true">${esc(t('宠物安全', 'Safety', 'Sicurezza'))}</span>
    <div class="facet-pills">${statusPills}</div>
  </div>
  <div class="facet-group" role="group" aria-label="${esc(t('按光照筛选', 'Filter by light', 'Filtra per luce'))}">
    <span class="facet-label" aria-hidden="true">${esc(t('房间光照', 'Light', 'Luce'))}</span>
    <div class="facet-pills">${lightPills}</div>
  </div>
  <div class="pet-toolbar">
    <output id="pet-count" aria-live="polite">${esc(
      t(`显示 ${counts.all} / ${counts.all} 种植物`, `Showing ${counts.all} of ${counts.all} plants`, `${counts.all} di ${counts.all} piante`)
    )}</output>
    <button type="button" id="pet-clear" class="clear-query" hidden>${esc(t('重置筛选', 'Reset filters', 'Azzera filtri'))}</button>
  </div>
</section>
<section id="pet-swap-panel" class="pet-swap-panel" aria-live="polite" hidden></section>
<section id="pet-audit-panel" class="cal-spotlight pet-audit-panel" aria-live="polite" hidden></section>
${i===1?`<details class="faq pet-example"><summary class="faq__q">Choosing between pothos and a spider plant?</summary>
  <div class="faq__a"><p>Both hang over a shelf. A golden pothos has separate heart-shaped leaves along a vine. A spider plant has long, narrow leaves growing from a central clump. Use these clues to find the label, then check the scientific name.</p>
  <p>The ASPCA lists <a href="https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/golden-pothos">golden pothos (<i>Epipremnum aureum</i>)</a> as toxic to cats and dogs and <a href="https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/spider-plant">spider plant (<i>Chlorophytum comosum</i>)</a> as non-toxic. Even a non-toxic plant can upset a pet’s stomach.</p>
  <p>Check where the runners will hang. Keep them away from a cat’s jumping spot and give the spider plant indirect light. <a href="en-plant-spider.html">Spider plant care →</a></p></div></details>`:''}
<section class="hub-section" id="pet-list">
  <h2>${esc(t('50 种常见室内植物猫狗安全清单', 'All 50 houseplants by cat & dog safety', 'Elenco di 50 piante per sicurezza animali'))}</h2>
  <div id="pet-grid" class="pet-grid">
${cards}
  </div>
</section>
<section class="hub-section pet-emergency" id="pet-emergency">
  <h2>${esc(t('如果猫狗已经啃咬了植物怎么办？', 'What to do if your pet chewed a plant', 'Cosa fare se il tuo animale ha masticato una pianta'))}</h2>
  <ol>
    <li>${esc(t('轻柔清理口腔残留叶片，用干净温水擦净嘴周，避免强行抠喉。', 'Gently remove leftover leaf pieces from the mouth and wipe the muzzle with lukewarm water.', 'Rimuovi delicatamente i residui di foglia dalla bocca e pulisci il muso con acqua tiepida.'))}</li>
    <li>${esc(t('拍下植物整株、叶片细节以及花盆上的品种标签，方便兽医快速识别科属。', 'Photograph the whole plant, damaged leaf, and any nursery tag so a vet can confirm the exact genus.', 'Fotografa la pianta intera, la foglia masticata e l’eventuale cartellino per identificare il genere.'))}</li>
    <li>${esc(t('尽快联系就近宠物医院或兽医毒理咨询热线（北美可参考 ASPCA 动物中毒控制中心 888-426-4435），如实说明摄入量与体重。', 'Contact your veterinarian or an animal poison helpline promptly (e.g. ASPCA Animal Poison Control at 888-426-4435 in the US) with estimated amount chewed and pet weight.', 'Contatta subito il veterinario o il servizio antiveleni veterinario indicando quantità stimata e peso dell’animale.'))}</li>
    <li>${esc(t('除非兽医明确指导，否则不要自行催吐，也不要喂食牛奶或偏方。', 'Never induce vomiting or give home remedies unless explicitly directed by a veterinarian.', 'Non indurre il vomito né somministrare rimedi casalinghi senza indicazione del veterinario.'))}</li>
  </ol>
  <p class="pet-ref">${esc(t('权威参考：', 'Reference: ', 'Fonte: '))}<a href="https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants" target="_blank" rel="noopener noreferrer">ASPCA Toxic and Non-Toxic Plants</a> · <a href="${url('tools')}">${esc(t('查看全部免费工具 →', 'Browse all free tools →', 'Vedi tutti gli strumenti →'))}</a></p>
</section>
<section class="faq-section" id="pet-faq">
  <h2>${esc(t('宠物安全常见问题', 'Pet-safety FAQ', 'Domande frequenti sugli animali'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="pet-safety-data">${JSON.stringify(dataset).replace(/</g, '\\u003c')}</script>
<script defer src="js/share-card.js"></script>
<script defer src="js/pet-safety.js"></script>`;
}

export function windowLightFaqs(i) {
  const rows = [
    [
      '北向窗户真的什么植物都养不活吗？',
      '不是。无遮挡的北向窗台（北半球）全年拥有柔和均匀的天空散射光，对袖珍椰子、绿萝、虎皮兰、金钱树和巴西铁树都很友好；真正容易出问题的是把花盆摆在离北窗超过 2 米的墙角，那里光强已跌到窗边的零头。',
      'Can houseplants actually grow in a north-facing window?',
      'Yes. In the Northern Hemisphere, an unobstructed north windowsill offers steady, cool indirect daylight that suits parlour palm, pothos, snake plant, ZZ plant, and corn plant. Plants usually struggle only when set more than 1.5–2 m back from a north window.',
      'Le piante da interno riescono davvero a crescere davanti a una finestra a nord?',
      'Sì. Nell’emisfero nord un davanzale esposto a nord senza ostacoli riceve luce diffusa costante adatta a palma della fortuna, pothos, sansevieria, zamioculcas e tronchetto. I problemi iniziano soprattutto oltre 1,5–2 metri dal vetro.'
    ],
    [
      '为什么花盆离窗户多搬远 2 米，植物状态就差了一大截？',
      '室内自然光随离窗距离呈平方反比快速衰减，离窗 2 米处植物能看到的“天空视角”往往只有紧贴窗台的 15%–25%。人眼会自动放大瞳孔补亮，所以人觉得很亮，植物却已经在“挨饿”。',
      'Why does moving a plant 2 metres back from a window change its growth so much?',
      'Usable daylight drops sharply with distance as the slice of open sky visible from the leaves shrinks—2 metres back often delivers less than a quarter of windowsill light. Human eyes adjust automatically, making dim shelves look far brighter to us than they are to leaves.',
      'Perché spostare una pianta di 2 metri dalla finestra cambia così tanto la crescita?',
      'La luce utile cala rapidamente con la distanza man mano che si riduce la porzione di cielo visibile dalle foglie: a 2 metri spesso arriva meno di un quarto della luce del davanzale, anche se i nostri occhi si adattano e percepiscono la stanza luminosa.'
    ],
    [
      '南半球（如澳大利亚、新西兰）选窗向要怎么反过来？',
      '在南半球太阳偏向北方天空运行，因此朝北窗户才是全年直射光最强的向阳窗，而朝南窗户相当于北半球的阴面柔和散射光位；本工具切换“南半球”后会自动对调南北光位计算。',
      'How do window directions flip in the Southern Hemisphere?',
      'In the Southern Hemisphere (Australia, New Zealand, South Africa, South America), the sun arcs across the northern sky—so north-facing windows receive the strongest direct sun and south-facing windows provide cool indirect light. Selecting Southern Hemisphere above flips the calculation automatically.',
      'Come cambiano le esposizioni nell’emisfero sud?',
      'Nell’emisfero sud il sole passa nel cielo settentrionale: le finestre a nord ricevono quindi il sole diretto più forte e quelle a sud offrono luce diffusa fresca. Selezionando Emisfero sud lo strumento inverte automaticamente il calcolo.'
    ],
    [
      '无窗房间如果加装植物补光灯，应该离叶片多远、开几小时？',
      '多数家用全光谱 LED 植物灯放在叶片上方 20–40 cm 处、每天配合定时插座开启 8–10 小时即可满足绿萝、袖珍椰子等观叶植物需求（多肉需要更近的 15–25 cm 与 10–12 小时）；切忌 24 小时常亮，植物夜间也需要暗期呼吸。',
      'How close and how long should I run a grow light in a windowless room?',
      'Place most household full-spectrum LED grow lights 20–40 cm above foliage on an 8–10 hour daily timer for tropical foliage plants (15–25 cm for 10–12 hours for sun-loving succulents). Always give plants a dark night period—never run grow lights 24 hours a day.',
      'A quale distanza e per quante ore tenere accesa una lampada per piante?',
      'Posiziona la maggior parte delle lampade LED a spettro completo a 20–40 cm sopra le foglie per 8–10 ore al giorno con timer per le piante tropicali (15–25 cm per 10–12 ore per le succulente). Lascia sempre una fase di buio notturno.'
    ]
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function windowLightFaqJsonLd(i, canonical) {
  const items = windowLightFaqs(i);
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

export function renderWindowLightHub(i, url, t, plants, name, lightText) {
  const lightKey = (light) => ['low', 'indirect', 'bright'][['耐阴', '散射光', '强光'].indexOf(light)] || 'indirect';
  const petLabel = (pet) =>
    ({
      safe: t('猫狗安全', 'Pet-safe', 'Sicura'),
      caution: t('需核对/防刺', 'Caution', 'Cautela'),
      toxic: t('对猫狗有毒', 'Toxic', 'Tossica'),
    })[pet || 'caution'];
  const droughtLabel = (drought) =>
    ({
      high: t('耐旱省心', 'Drought-tolerant', 'Tollera siccità'),
      medium: t('中等浇水', 'Moderate water', 'Acqua moderata'),
      low: t('喜湿/水养', 'Keep moist', 'Ama umidità'),
    })[drought || 'medium'];

  const dataset = plants.map((p) => {
    const lk = lightKey(p.light);
    const pet = p.traits?.pet || 'caution';
    const tip =
      lk === 'bright'
        ? t('喜充足明亮光照或柔和直射光，生长期干透再浇或按需补水。', 'Thrives with bright sun; acclimatise gradually after cloudy spells.', 'Ama molta luce o sole diretto; abituare gradualmente dopo periodi nuvolosi.')
        : lk === 'indirect'
          ? t('最适合明亮散射光窗边，避开午后烈日直烤。', 'Happiest in bright indirect light clear of harsh afternoon glare.', 'Ideale in luce diffusa intensa al riparo dal sole pomeridiano forte.')
          : t('能耐受偏暗窗位，弱光下务必拉长浇水间隔防烂根。', 'Handles softer daylight well—stretch watering intervals in dimmer spots.', 'Tollera poca luce: in angoli poco luminosi dirada sempre le annaffiature.');
    return {
      id: p.id,
      name: name(p.id),
      latin: p.nameLa,
      light: lk,
      lightLabel: lightText(p),
      pet,
      petLabel: petLabel(pet),
      drought: p.traits?.drought || 'medium',
      droughtLabel: droughtLabel(p.traits?.drought),
      easy: p.difficulty === '新手',
      url: url(p.id),
      tip,
    };
  });

  const sampleList = (lk) =>
    dataset
      .filter((p) => p.light === lk)
      .slice(0, 4)
      .map((p) => `<a href="${p.url}">${esc(p.name)}</a>`)
      .join(' · ');

  const faqs = windowLightFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '同一个客厅，紧贴窗台与退后两米的光照强度可能相差四倍以上。选择你家所在的半球、窗户朝向、离窗距离与遮挡情况，立即算出真实光位并筛选最适配的室内植物。',
      'Light on a windowsill can be four times stronger than two metres inside the same room. Choose your hemisphere, window direction, distance from the glass, and obstructions to calculate your real indoor light band and filter matching plants.',
      'La luce sul davanzale può essere quattro volte più intensa rispetto a due metri dentro la stessa stanza. Scegli emisfero, esposizione della finestra, distanza dal vetro e ostacoli per stimare la luce reale e trovare le piante adatte.'
    )
  )}</p>
<form id="wl-form" class="wl-controls" aria-label="${esc(t('输入窗户与房间光照条件', 'Set your window and room light conditions', 'Imposta luce della finestra e stanza'))}">
  <div class="wl-grid-inputs">
    <label for="wl-hemisphere">${esc(t('所在半球', 'Hemisphere', 'Emisfero'))}
      <select id="wl-hemisphere">
        <option value="north">${esc(t('北半球（中国 / 欧美 / 日本）', 'Northern Hemisphere (US / Europe / Asia)', 'Emisfero nord (Italia / Europa / USA)'))}</option>
        <option value="south">${esc(t('南半球（澳新 / 南美 / 南非）', 'Southern Hemisphere (AU / NZ / South America)', 'Emisfero sud (Australia / Nuova Zelanda)'))}</option>
      </select>
    </label>
    <label for="wl-dir">${esc(t('窗户朝向', 'Window direction', 'Esposizione finestra'))}
      <select id="wl-dir">
        <option value="south">${esc(t('朝南窗（北半球全日照最强）', 'South-facing', 'Esposta a sud'))}</option>
        <option value="west">${esc(t('朝西窗（午后强晒升温快）', 'West-facing (afternoon sun)', 'Esposta a ovest (sole pomeridiano)'))}</option>
        <option value="east">${esc(t('朝东窗（温和晨光最友好）', 'East-facing (gentle morning sun)', 'Esposta a est (sole del mattino)'))}</option>
        <option value="north">${esc(t('朝北窗（北半球柔和散射光）', 'North-facing', 'Esposta a nord'))}</option>
        <option value="none">${esc(t('无窗房间 / 暗走廊 / 卫生间', 'No window / interior hallway', 'Senza finestra / bagno cieco'))}</option>
      </select>
    </label>
    <label for="wl-dist">${esc(t('花盆离玻璃距离', 'Distance from glass', 'Distanza dal vetro'))}
      <select id="wl-dist">
        <option value="sill">${esc(t('紧贴窗台（< 0.5 米）', 'Right on the sill (< 0.5 m)', 'Sul davanzale (< 0,5 m)'))}</option>
        <option value="near" selected>${esc(t('窗边亮区（0.5–1.5 米）', 'Bright side of room (0.5–1.5 m)', 'Vicino alla finestra (0,5–1,5 m)'))}</option>
        <option value="mid">${esc(t('房间中段（1.5–3 米）', 'Middle of room (1.5–3 m)', 'Centro stanza (1,5–3 m)'))}</option>
        <option value="far">${esc(t('深室内远墙（> 3 米）', 'Far wall / deep corner (> 3 m)', 'Parete lontana (> 3 m)'))}</option>
      </select>
    </label>
    <label for="wl-obs">${esc(t('窗外与窗帘遮挡', 'Curtains or outdoor shade', 'Tende o ostacoli esterni'))}
      <select id="wl-obs">
        <option value="clear">${esc(t('无遮挡，能见大片开阔天空', 'Clear open sky view', 'Cielo libero senza ostacoli'))}</option>
        <option value="sheer">${esc(t('薄纱帘 / 百叶窗 / 树影半遮', 'Sheer curtain, blinds, or trees', 'Tenda leggera o chiome d’alberi'))}</option>
        <option value="blocked">${esc(t('深阳台挑檐 / 紧邻高楼重遮挡', 'Deep overhang or close buildings', 'Balcone profondo o palazzi vicini'))}</option>
      </select>
    </label>
    <label for="wl-pet">${esc(t('猫狗宠物安全', 'Pet safety (cats & dogs)', 'Sicurezza animali'))}
      <select id="wl-pet">
        <option value="all">${esc(t('不限（全部 50 种）', 'All 50 houseplants', 'Tutte le 50 piante'))}</option>
        <option value="safe">${esc(t('仅看标为猫狗无毒的植物', 'Listed as non-toxic to cats and dogs', 'Solo piante indicate come non tossiche'))}</option>
      </select>
    </label>
    <label for="wl-water">${esc(t('浇水习惯偏好', 'Watering routine', 'Ritmo annaffiature'))}
      <select id="wl-water">
        <option value="all">${esc(t('不限浇水频率', 'Any watering routine', 'Qualsiasi ritmo'))}</option>
        <option value="high">${esc(t('常出差 / 极耐旱少浇水', 'Drought-tolerant / travel-friendly', 'Tollera siccità / viaggi'))}</option>
        <option value="medium">${esc(t('每周检查一次（中等）', 'Moderate weekly check', 'Controllo moderato'))}</option>
        <option value="low">${esc(t('愿勤照料（喜湿 / 水培）', 'Evenly moist or water-grown', 'Umidità costante o acqua'))}</option>
      </select>
    </label>
  </div>
  <div class="wl-actions">
    <output id="wl-count" aria-live="polite"></output>
    <div class="wl-action-btns">
      <button type="button" id="wl-copy" class="pet-swap-btn">${esc(t('复制此窗位分享链接', 'Copy room link', 'Copia link stanza'))}</button>
      <button type="button" id="wl-reset" class="clear-query" hidden>${esc(t('恢复默认', 'Reset', 'Ripristina'))}</button>
    </div>
    <span id="wl-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section id="wl-band" class="wl-band" aria-live="polite">
  <h2>${esc(t('明亮散射光位（室内黄金光位）', 'Bright indirect light (sweet spot)', 'Luce diffusa intensa (posizione ideale)'))}</h2>
  <p>${esc(t('打开 JavaScript 后可按你家窗向、距离与遮挡实时测算光照等级；无脚本状态下也可直接参考下方四档光位速查表。', 'Enable JavaScript to compute your exact room light score interactively, or use the four-tier quick reference below.', 'Attiva JavaScript per calcolare il tuo livello di luce in tempo reale oppure consulta lo schema rapido qui sotto.'))}</p>
</section>
<section class="hub-section" id="wl-matched-section">
  <h2>${esc(t('匹配此窗位的推荐植物', 'Matching plants for this spot', 'Piante adatte a questa posizione'))}</h2>
  <div id="wl-results" class="wl-match-grid"></div>
</section>
<section class="hub-section wl-matrix" id="wl-reference">
  <h2>${esc(t('四档室内光位速查对照表', 'Quick indoor light reference', 'Schema rapido delle 4 fasce di luce'))}</h2>
  <div class="hub-grid">
    <article class="hub-card">
      <span class="hub-badge">${esc(t('强光直射', 'Bright direct', 'Sole diretto'))}</span>
      <h3>${esc(t('向阳窗台（每天 4+ 小时直射）', 'Sunny sill (4+ hrs direct sun)', 'Davanzale al sole (4+ ore)'))}</h3>
      <p>${sampleList('bright')}</p>
    </article>
    <article class="hub-card">
      <span class="hub-badge">${esc(t('明亮散射', 'Bright indirect', 'Luce diffusa'))}</span>
      <h3>${esc(t('亮窗 0.5–1.5 米 / 纱帘窗边', '0.5–1.5 m from bright glass', '0,5–1,5 m da finestra luminosa'))}</h3>
      <p>${sampleList('indirect')}</p>
    </article>
    <article class="hub-card">
      <span class="hub-badge">${esc(t('耐阴弱光', 'Low light', 'Poca luce'))}</span>
      <h3>${esc(t('背阴窗边或离窗 1.5–2.5 米', 'Shaded sill or 1.5–2.5 m inside', 'Finestra a nord o 1,5–2,5 m'))}</h3>
      <p>${sampleList('low')}</p>
    </article>
    <article class="hub-card">
      <span class="hub-badge">${esc(t('需补光灯', 'Grow light', 'Lampada LED'))}</span>
      <h3>${esc(t('无窗房间或深室内角落', 'Windowless rooms & deep corners', 'Stanze senza finestre'))}</h3>
      <p><a href="${url('bathroom-light')}">${esc(t('无窗卫生间关灯测试 →', 'Windowless room light test →', 'Test luce stanza senza finestre →'))}</a> · <a href="${url('lighting-guide')}">${esc(t('室内光照地图指南 →', 'Room light mapping guide →', 'Guida alla mappa della luce →'))}</a></p>
    </article>
  </div>
</section>
<section class="faq-section" id="wl-faq">
  <h2>${esc(t('窗向光照常见问题', 'Window-light FAQ', 'Domande frequenti sulla luce'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="window-light-data">${JSON.stringify(dataset).replace(/</g, '\\u003c')}</script>
<script defer src="js/window-light.js"></script>`;
}
