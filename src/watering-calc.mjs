const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Per-species horticultural watering profiles for all 50 plants.
// min/max = active-season (spring-summer) check interval in days in a medium plastic pot & indirect light.
const PROFILES = {
  'plant-pothos': { min: 6, max: 9, mode: 'soil', cue: 'top2' },
  'plant-snake': { min: 14, max: 24, mode: 'dry', cue: 'bone' },
  'plant-monstera': { min: 7, max: 10, mode: 'soil', cue: 'top3' },
  'plant-spider': { min: 5, max: 8, mode: 'soil', cue: 'top2' },
  'plant-fiddle': { min: 7, max: 10, mode: 'soil', cue: 'top3' },
  'plant-succulent': { min: 12, max: 18, mode: 'dry', cue: 'bone_leaf' },
  'plant-lucky-bamboo': { min: 7, max: 10, mode: 'hydro', cue: 'hydro' },
  'plant-dracaena': { min: 8, max: 12, mode: 'soil', cue: 'top3_clean' },
  'plant-english-ivy': { min: 3, max: 5, mode: 'moist', cue: 'top1' },
  'plant-bird-of-paradise': { min: 5, max: 8, mode: 'soil', cue: 'top3' },
  'plant-zz': { min: 14, max: 24, mode: 'dry', cue: 'bone' },
  'plant-evergreen': { min: 6, max: 9, mode: 'soil', cue: 'top2' },
  'plant-orchid': { min: 5, max: 9, mode: 'orchid', cue: 'orchid' },
  'plant-fern': { min: 2, max: 4, mode: 'moist', cue: 'moist' },
  'plant-fortune': { min: 9, max: 14, mode: 'soil', cue: 'half' },
  'plant-peacock-calathea': { min: 3, max: 5, mode: 'moist', cue: 'moist_clean' },
  'plant-watermelon-peperomia': { min: 7, max: 10, mode: 'soil', cue: 'half' },
  'plant-rubber-plant': { min: 7, max: 11, mode: 'soil', cue: 'top3' },
  'plant-parlor-palm': { min: 6, max: 9, mode: 'soil', cue: 'top2' },
  'plant-hoya': { min: 9, max: 14, mode: 'dry', cue: 'bone_leaf' },
  'plant-pachyphytum': { min: 12, max: 18, mode: 'dry', cue: 'bone_leaf' },
  'plant-bear-paw': { min: 12, max: 18, mode: 'dry', cue: 'bone_leaf' },
  'plant-haworthia': { min: 10, max: 16, mode: 'dry', cue: 'bone' },
  'plant-golden-barrel': { min: 18, max: 28, mode: 'dry', cue: 'bone_cactus' },
  'plant-dragon-bone': { min: 12, max: 18, mode: 'dry', cue: 'bone_cactus' },
  'plant-turtle-back': { min: 10, max: 16, mode: 'wintergrow', cue: 'wintergrow' },
  'plant-aloe': { min: 14, max: 21, mode: 'dry', cue: 'bone' },
  'plant-lithops': { min: 21, max: 35, mode: 'lithops', cue: 'lithops' },
  'plant-phalaenopsis': { min: 6, max: 10, mode: 'orchid', cue: 'orchid' },
  'plant-dendrobium': { min: 5, max: 9, mode: 'orchid', cue: 'orchid_rest' },
  'plant-hyacinth': { min: 3, max: 5, mode: 'moist', cue: 'bulb' },
  'plant-jasmine': { min: 2, max: 4, mode: 'moist', cue: 'top1' },
  'plant-gardenia': { min: 3, max: 5, mode: 'moist', cue: 'moist_clean' },
  'plant-areca-palm': { min: 5, max: 8, mode: 'soil', cue: 'top2' },
  'plant-yucca': { min: 14, max: 21, mode: 'dry', cue: 'bone' },
  'plant-water-lily': { min: 3, max: 5, mode: 'aquatic', cue: 'aquatic' },
  'plant-pennywort': { min: 2, max: 4, mode: 'aquatic', cue: 'semiaquatic' },
  'plant-tillandsia': { min: 7, max: 10, mode: 'airplant', cue: 'airplant' },
  'plant-sundew': { min: 2, max: 4, mode: 'bog', cue: 'bog' },
  'plant-moss': { min: 1, max: 2, mode: 'moss', cue: 'moss' },
  'plant-peace-lily': { min: 4, max: 7, mode: 'moist', cue: 'top1' },
  'plant-christmas-cactus': { min: 6, max: 10, mode: 'soil', cue: 'top2' },
  'plant-pilea': { min: 6, max: 10, mode: 'soil', cue: 'top2' },
  'plant-jade': { min: 12, max: 20, mode: 'dry', cue: 'bone_leaf' },
  'plant-string-of-pearls': { min: 10, max: 16, mode: 'dry', cue: 'bone_leaf' },
  'plant-heartleaf-philodendron': { min: 6, max: 10, mode: 'soil', cue: 'top3' },
  'plant-prayer-plant': { min: 3, max: 6, mode: 'moist', cue: 'moist_clean' },
  'plant-string-of-hearts': { min: 10, max: 16, mode: 'dry', cue: 'bone_leaf' },
  'plant-anthurium': { min: 5, max: 8, mode: 'soil', cue: 'top2' },
  'plant-cast-iron-plant': { min: 10, max: 16, mode: 'dry', cue: 'half' },
};

export function wateringCalcFaqs(i) {
  const rows = [
    [
      '为什么不能按固定“每 7 天一次”给室内植物浇水？',
      '同一盆绿萝，种在 12 cm 红陶盆放南窗边可能 4 天就干透，种在 20 cm 釉面瓷盆放房间中段冬天可能 18 天盆底还是湿的。本计算器给出的是“隔几天去摸土检查”的参考间隔，真正动水壶前仍应以深层土干湿和掂盆轻重为准。',
      'Why shouldn’t I water houseplants on a fixed “every 7 days” schedule?',
      'The exact same pothos can dry out in 4 days inside a 12 cm terracotta pot on a sunny sill, or stay damp for 18 days inside a 20 cm glazed pot in winter low light. Use this estimator as a “when to check soil moisture” rhythm, and always feel deep mix before pouring.',
      'Perché non conviene annaffiare le piante da interno a giorni fissi (es. ogni 7 giorni)?',
      'Lo stesso pothos può asciugare in 4 giorni in un vaso in terracotta da 12 cm al sole, oppure restare umido 18 giorni in un vaso smaltato da 20 cm in inverno. Usa questo calcolatore come ritmo per controllare il terriccio, verificando sempre in profondità prima di bagnare.',
    ],
    [
      '红陶盆、塑料盆和套盆对浇水间隔影响有多大？',
      '差别很大。未上釉红陶盆壁多孔会向四周蒸发水分，盆土变干速度通常比塑料盆快 20% 左右，适合多肉、虎皮兰和爱手重浇水的人；塑料内盆再套装饰套盆透气面积小，干得比普通单盆慢 15%–25%，且每次浇完必须倒空套盆底积水。',
      'How much do terracotta, plastic, and cachepots change watering intervals?',
      'Significantly. Unglazed terracotta breathes through its walls and dries roughly 20% faster than plastic—great for succulents, snake plants, and heavy-handed waterers. Plastic liners tucked inside decorative cachepots dry 15–25% slower and must never sit in trapped runoff.',
      'Quanto incidono terracotta, plastica e coprivaso sulla frequenza delle annaffiature?',
      'Molto. La terracotta non smaltata traspira dalle pareti e asciuga circa il 20% più in fretta della plastica, ideale per succulente e sansevierie. Un vaso interno dentro un coprivaso asciuga il 15–25% più lentamente e va sempre svuotato dall’acqua di scolo.',
    ],
    [
      '每次浇水到底要浇多少水才算“浇透”？',
      '对有底孔的常规盆栽，沿土面缓慢画圈浇水，直到盆底排水孔均匀流出少量水（约占总浇水量的 10%），静置沥干 10–15 分钟后倒掉托盘余水即可。只润湿表皮 1 厘米的“半截水”会让深层根系干死。',
      'How much water should I pour each time I actually water?',
      'For standard pots with drainage holes, water slowly and evenly across the surface until a small stream exits the bottom drainage holes, wait 10–15 minutes, and discard saucer runoff. Shallow surface splashes leave lower roots bone dry.',
      'Quanta acqua versare ogni volta che è il momento di annaffiare?',
      'Per vasi con fori di drenaggio, bagna lentamente e in modo uniforme finché esce un filo d’acqua dal fondo, attendi 10–15 minuti e svuota il sottovaso. Piccoli spruzzi superficiali lasciano asciutte le radici profonde.',
    ],
    [
      '哪些室内植物千万不能直接用自来水浇？',
      '捕蝇草和白发藓对水中矿物质极度敏感，必须用纯净水、蒸馏水或雨水；孔雀竹芋、巴西铁树和吊兰容易因自来水中的氟氯出现叶尖焦枯，改用过滤水、雨水或静置过夜水能明显改善。',
      'Which houseplants are sensitive to plain tap water?',
      'Venus flytraps and cushion moss require mineral-free distilled, reverse-osmosis, or rainwater—tap minerals burn their roots quickly. Peacock calatheas, dracaenas, and spider plants also brown less at the tips when given filtered or rainwater.',
      'Quali piante da interno non tollerano l’acqua del rubinetto?',
      'Dionea (pianta carnivora) e muschio richiedono solo acqua distillata, demineralizzata o piovana. Anche calatea pavone, dracena e falangio sviluppano meno punte secche con acqua filtrata o piovana.',
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function wateringCalcFaqJsonLd(i, canonical) {
  const items = wateringCalcFaqs(i);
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

export function renderWateringCalcHub(i, url, t, plants, name) {
  const cues = {
    top1: {
      trigger: t('表土下 1–2 cm 变干、仍微润即可补水', 'Top 1–2 cm feels dry while lower mix stays lightly damp', 'Primi 1–2 cm asciutti mentre il fondo resta appena umido'),
      method: t('室温水慢浇至盆底微流并彻底沥干，避免盆底长期积水。', 'Water evenly until runoff appears, then drain completely.', 'Bagna lentamente fino allo scolo e svuota il sottovaso.'),
    },
    top2: {
      trigger: t('表土下 2–3 cm 变干、提盆明显变轻时再浇', 'Top 2–3 cm dry and pot feels noticeably lighter', 'Primi 2–3 cm asciutti e vaso chiaramente più leggero'),
      method: t('缓慢浇透沥干；光线较暗或冬季宁可多等 2–3 天。', 'Soak thoroughly and drain; in dim rooms wait an extra 2–3 days.', 'Bagna a fondo e lascia scolare; con poca luce attendi 2–3 giorni in più.'),
    },
    top3: {
      trigger: t('土下 3–4 cm 变干（木签探入拔出无湿泥）后再浇', 'Top 3–4 cm dry (clean wooden skewer) before watering', 'Primi 3–4 cm asciutti (stecco di legno pulito) prima di bagnare'),
      method: t('分两次慢浇防旧土浇穿流，15 分钟后倒空托盘积水。', 'Pour in two slow passes so the root ball absorbs evenly; empty saucers.', 'Bagna in due riprese lente per idratare bene la zolla; svuota i sottovasi.'),
    },
    top3_clean: {
      trigger: t('土下 3–4 cm 变干、掂盆变轻后再浇', 'Top 3–4 cm dry and pot feels light', 'Primi 3–4 cm asciutti e vaso leggero'),
      method: t('优先用过滤水、雨水或静置水慢浇沥干，减少氟氯导致的叶尖焦枯。', 'Use filtered or rainwater when possible to minimise brown leaf tips.', 'Preferisci acqua filtrata o piovana per ridurre le punte secche.'),
    },
    half: {
      trigger: t('盆土上半部 50% 以上彻底干透、提盆轻飘时再浇', 'Top 50%+ of the pot completely dry and light', 'Metà superiore del vaso completamente asciutta e leggera'),
      method: t('宁干勿湿！浇透后务必倒净余水，防止粗茎/肥叶沤根。', 'Err on the dry side—soak well when due, then drain every drop.', 'Meglio asciutto che fradicio: bagna bene solo quando serve e scola tutto.'),
    },
    moist: {
      trigger: t('土表刚失去水光发浅就及时补水，切忌干透缩团', 'Water as soon as the surface loses sheen—never let it dry bone-dry', 'Bagna appena la superficie perde lucentezza, senza lasciare seccare del tutto'),
      method: t('保持均匀微潮而不积泥浆，配合湿卵石托盘或加湿器护叶缘。', 'Keep evenly moist (not soggy) and pair with steady ambient humidity.', 'Mantieni umidità costante senza ristagni, abbinata a buona umidità ambientale.'),
    },
    moist_clean: {
      trigger: t('表土 1–2 cm 刚转微干即补水，维持均匀湿润', 'Top 1–2 cm barely drying; keep steady even moisture', 'Primi 1–2 cm appena asciutti; mantieni umidità uniforme'),
      method: t('强烈建议使用过滤水、雨水或晾晒水，避开冰冷硬自来水。', 'Use room-temperature filtered or rainwater to avoid mineral edge burn.', 'Usa acqua filtrata o piovana a temperatura ambiente per evitare bordi bruciati.'),
    },
    bone: {
      trigger: t('全盆从上到下彻底干透（排水孔处也无湿气）后再浇', 'Bone-dry top to bottom (check drainage holes too) before watering', 'Completamente asciutto da cima a fondo (controlla anche i fori sul fondo)'),
      method: t('生长期干透浇透并彻底沥干；冬季冷凉时拉长到 3–5 周一次。', 'Drench thoroughly only once bone-dry; stretch to 3–5 weeks in cool winter.', 'Bagna a fondo solo quando asciutto del tutto; dirada a 3–5 settimane in inverno.'),
    },
    bone_leaf: {
      trigger: t('全盆干透且最外圈底叶轻捏微软有细纹时再浇', 'Mix bone-dry and lowest outer leaves feel slightly soft/flexible', 'Substrato asciutto e foglie basali esterne appena morbide al tatto'),
      method: t('晴暖通风时段浇透沥干，绝不留水在叶心或托盘；酷暑/寒冬控水。', 'Soak on breezy days and keep crowns dry; cut back sharply in peak heat or cold.', 'Bagna con buona aria evitando acqua nel centro; riduci molto con caldo estremo o freddo.'),
    },
    bone_cactus: {
      trigger: t('颗粒土从上到下彻底干透再多等 3–5 天', 'Gritty mix bone-dry top to bottom plus 3–5 extra dry days', 'Substrato minerale asciutto del tutto più altri 3–5 giorni'),
      method: t('春夏生长期浇透沥干；冬季低于 12°C 时几乎完全断水越冬。', 'Soak deeply in warm sunny months; withhold almost all water in cool winter.', 'Bagna bene nei mesi caldi e soleggiati; quasi nessuna acqua in inverno fresco.'),
    },
    wintergrow: {
      trigger: t('冬型种！秋冬春长叶期干透浇透；夏季休眠落叶期彻底断水', 'Winter grower! Water when dry in autumn–spring; STOP watering in summer dormancy', 'Specie invernale! Bagna a substrato asciutto da autunno a primavera; STOP acqua in estate'),
      method: t('龟甲龙与其他多肉季节相反：盛夏休眠务必放阴凉通风处断水，防块根闷烂。', 'Opposite of most plants: keep Dioscorea dry in cool shade during summer rest.', 'Opposta alla maggior parte delle piante: riposo estivo completamente asciutto e ventilato.'),
    },
    lithops: {
      trigger: t('仅在秋季生长期顶部起皱且土全干时少量给水；春季蜕皮与盛夏严禁浇水', 'Water lightly ONLY in autumn when tops wrinkle; ZERO water during spring splitting or summer rest', 'Bagna poco SOLO in autunno quando la cima raggrinzisce; ZERO acqua in muta primaverile ed estate'),
      method: t('生石花 90% 的死亡源于蜕皮期手痒浇水——老叶未干成薄纸前绝不滴水。', 'Never water while old leaves are still absorbing—wait until outer shells turn papery.', 'Non bagnare mai finché le vecchie foglie non diventano completamente secche come carta.'),
    },
    orchid: {
      trigger: t('观察透明内盆：外圈根转银白且内盆变轻、中心水苔接近微干再浇', 'Check clear pot: outer roots turn silvery AND inner core feels light/nearly dry', 'Controlla il vaso trasparente: radici argentate e centro leggero/quasi asciutto'),
      method: t('浸盆 10 分钟或慢淋冲洗树皮，沥干至不再滴水，立刻吸干叶心积水。', 'Soak 10 minutes or flush bark thoroughly, drain completely, and keep leaf crown dry.', 'Immergi 10 minuti o risciacqua la corteccia, scola del tutto e asciuga il colletto.'),
    },
    orchid_rest: {
      trigger: t('生长期基质干透再浇；秋末至冬季冷凉控水以利春石斛分化花芽', 'Water when media dries in growth; reduce sharply in cool winter to trigger blooms', 'Bagna a substrato asciutto in crescita; riduci molto in inverno fresco per stimolare i fiori'),
      method: t('假鳞茎轻微起皱再少给水，春季见花苞膨大后恢复常规浇水。', 'Mist or lightly wet only if canes shrivel noticeably during winter rest.', 'Bagna pochissimo solo se gli pseudobulbi raggrinziscono durante il riposo invernale.'),
    },
    bulb: {
      trigger: t('生根及花期保持介质微湿（或水培水位仅贴种球底盘不淹球体）', 'Keep mix lightly moist while budding (or water just below bulb base in glass)', 'Mantieni il substrato appena umido in crescita (o acqua appena sotto la base in vetro)'),
      method: t('避免种球泡在水里发软腐烂；花谢后剪残花留绿叶直至自然枯黄。', 'Never submerge the bulb body itself; reduce water as foliage fades after bloom.', 'Non immergere mai il corpo del bulbo; riduci l’acqua quando le foglie ingialliscono.'),
    },
    hydro: {
      trigger: t('水位低于 3 cm 时随时补清水，每隔 7–10 天整瓶换水并刷洗内壁', 'Top up water below 3 cm; full jar refresh and glass scrub every 7–10 days', 'Rabbocca sotto i 3 cm; cambio completo e pulizia del vetro ogni 7–10 giorni'),
      method: t('用晾晒过夜水或过滤水，水位仅淹过根部 3–5 cm，别泡到叶片。', 'Use rested or filtered water covering only roots (3–5 cm)—keep leaves above water.', 'Usa acqua decantata o filtrata coprendo solo le radici (3–5 cm), mai le foglie.'),
    },
    aquatic: {
      trigger: t('持续水养不断水：暖季每 3–5 天检查补水维持稳定水深', 'Always submerged: top up evaporation every 3–5 days in warm sun', 'Sempre immersa: rabbocca l’evaporazione ogni 3–5 giorni con caldo e sole'),
      method: t('沿盆壁慢加室温水防冲散塘泥，及时捞走腐叶保持水质清亮。', 'Top up gently along the rim so soil stays settled; remove decaying pads promptly.', 'Aggiungi acqua lungo il bordo senza smuovere il fango; rimuovi subito le foglie marce.'),
    },
    semiaquatic: {
      trigger: t('半水半土或浅盘常备 1–3 cm 清水，见浅即补不干底', 'Keep 1–3 cm standing water in shallow bowl; top up before it dries', 'Mantieni 1–3 cm d’acqua nella ciotola; rabbocca prima che asciughi'),
      method: t('强光温暖天蒸腾极快，每天看一眼水位更稳；定期换水防发绿发臭。', 'Hot sunny days evaporate trays quickly—refresh water weekly to stay clear.', 'Nei giorni caldi l’acqua evapora in fretta: cambia l’acqua ogni settimana per evitare alghe.'),
    },
    airplant: {
      trigger: t('无土浸泡：观察叶片微卷发灰时整株浸水，间隔视室内干湿度微调', 'Soil-free soak: submerge whole plant when leaves curl inward slightly', 'Immersione senza terra: immergi la pianta quando le foglie si arrotolano leggermente'),
      method: t('室温水浸泡 15–20 分钟，取出轻甩并倒扣在通风处 4 小时内彻底晾干。', 'Soak 15–20 minutes in room-temp water, shake gently, and dry upside down within 4 hours.', 'Immergi 15–20 minuti in acqua a temperatura ambiente, scuoti e asciuga a testa in giù entro 4 ore.'),
    },
    bog: {
      trigger: t('底盘常备 1–2 cm 纯净水/雨水（冬季休眠撤水改微润即可）', 'Keep 1–2 cm pure/rain water in tray (just lightly damp in winter dormancy)', 'Mantieni 1–2 cm di acqua distillata/piovana nel sottovaso (solo umido in inverno)'),
      method: t('严禁使用自来水或矿泉水！必须用蒸馏水、纯净水或雨水，否则几周内盐害枯死。', 'STRICTLY distilled, RO, or rainwater only—tap water minerals kill Venus flytraps.', 'SOLO acqua distillata, demineralizzata o piovana: il calcare uccide rapidamente la Dionea.'),
    },
    moss: {
      trigger: t('无根苔藓靠叶面吸水：保持表面微润翠绿，干硬泛白前及时喷雾', 'Rootless moss absorbs via leaves: mist lightly before cushions turn crisp/pale', 'Il muschio assorbe dalle foglie: nebulizza prima che diventi secco e pallido'),
      method: t('用纯净水或雨水细雾喷湿，放在阴凉散射光或生态瓶内，切忌泡水发霉。', 'Mist with distilled/rainwater in cool indirect light or a terrarium—never waterlog.', 'Nebulizza con acqua distillata o piovana in luce indiretta fresca, evitando ristagni.'),
    },
  };

  const dataset = plants.map((p) => {
    const prof = PROFILES[p.id];
    if (!prof) throw new Error('Missing watering profile: ' + p.id);
    return {
      id: p.id,
      name: name(p.id),
      latin: p.nameLa,
      url: url(p.id),
      min: prof.min,
      max: prof.max,
      mode: prof.mode,
      cue: prof.cue,
    };
  });

  const payload = {
    plants: dataset,
    cues,
    labels: {
      checkEvery: t('建议每 {min}–{max} 天检查一次', 'Check moisture every {min}–{max} days', 'Controlla ogni {min}–{max} giorni'),
      checkSingle: t('建议每 {min} 天检查一次', 'Check moisture every {min} days', 'Controlla ogni {min} giorni'),
      hydroEvery: t('建议每 {min}–{max} 天换水洗瓶（中途水位低随时补水）', 'Refresh jar every {min}–{max} days (top up level in between)', 'Cambia l’acqua ogni {min}–{max} giorni (rabbocca se cala)'),
      aquaticEvery: t('持续水养：每 {min}–{max} 天检查并补充水位', 'Always wet: check & top up water level every {min}–{max} days', 'Sempre in acqua: controlla e rabbocca ogni {min}–{max} giorni'),
      airEvery: t('建议每 {min}–{max} 天浸泡 15–20 分钟并倒扣晾干', 'Soak 15–20 min every {min}–{max} days, then dry upside down', 'Immergi 15–20 min ogni {min}–{max} giorni e asciuga a testa in giù'),
      mossEvery: t('建议每 {min}–{max} 天用纯净水细雾补湿一次', 'Mist lightly with pure/rainwater every {min}–{max} days', 'Nebulizza con acqua pura ogni {min}–{max} giorni'),
      dormantStop: t('当前季节处于休眠/控水期：基本断水（每 {min}–{max} 天仅观察状态）', 'Dormant/rest phase right now: hold off water (inspect only every {min}–{max} days)', 'Fase di riposo: sospendi l’acqua (controlla solo ogni {min}–{max} giorni)'),
      triggerTitle: t('什么时候真的该浇水？（判断信号）', 'When to actually water (dryness signal)', 'Quando bagnare davvero (segnale)'),
      methodTitle: t('推荐浇水手法与避坑', 'Recommended method & caution', 'Metodo consigliato e cautela'),
      factorsTitle: t('当前环境修正说明', 'How your setup shifts the timing', 'Come influiscono vaso e ambiente'),
      factorSoil: t(
        '换算基准已综合：花盆尺寸（{size}）、花盆材质（{mat}）、窗边光照（{light}）与季节（{season}）。请以深层摸土与掂盆轻重为最终准绳。',
        'Adjusted for pot size ({size}), pot material ({mat}), window light ({light}), and season ({season}). Always confirm with deep soil & pot weight before pouring.',
        'Calibrato per misura vaso ({size}), materiale ({mat}), luce ({light}) e stagione ({season}). Verifica sempre peso e substrato prima di bagnare.'
      ),
      factorSpecial: t(
        '该品种属于特殊栽培模式（水培 / 无土 / 附生 / 特殊休眠），浇水主要受光照温度和季节节奏影响，不套用常规盆土公式。',
        'Special cultivation type (hydroponic, soil-free, epiphytic, or strict dormancy): schedule is driven mainly by light and season rather than standard pot soil drying.',
        'Coltivazione speciale (idrocoltura, senza terra, epifita o riposo rigido): il ritmo dipende soprattutto da luce e stagione.'
      ),
      sizeLabels: {
        small: t('小盆 10–12 cm · 干得更快', 'Small 10–12 cm · dries faster', 'Piccolo 10–12 cm · asciuga prima'),
        medium: t('中盆 15–18 cm · 标准', 'Medium 15–18 cm · baseline', 'Medio 15–18 cm · standard'),
        large: t('大盆 22+ cm · 干得更慢', 'Large 22+ cm · dries slower', 'Grande 22+ cm · asciuga lentamente'),
      },
      matLabels: {
        terracotta: t('未上釉红陶盆 · 透气快干', 'Unglazed terracotta · faster drying', 'Terracotta grezza · asciuga prima'),
        plastic: t('塑料/釉面带孔盆 · 标准', 'Plastic / glazed with hole · baseline', 'Plastica/smaltato con fori · standard'),
        cachepot: t('套盆/保水盆 · 干得偏慢', 'Cachepot / slow-drain · slower drying', 'Coprivaso · asciuga più lentamente'),
      },
      lightLabels: {
        bright: t('强光向阳窗 · 耗水快', 'Bright direct sun · faster use', 'Sole diretto · consumo rapido'),
        indirect: t('明亮散射光 · 标准', 'Bright indirect · baseline', 'Luce diffusa · standard'),
        low: t('耐阴弱光位 · 耗水慢', 'Low light · much slower use', 'Poca luce · consumo lento'),
      },
      seasonLabels: {
        active: t('春夏生长期', 'Spring–Summer growth', 'Primavera–Estate (crescita)'),
        rest: t('秋冬慢干休眠期', 'Autumn–Winter slow rest', 'Autunno–Inverno (riposo)'),
      },
      linksTitle: t('下一步配套工具：', 'Helpful next steps:', 'Strumenti utili collegati:'),
      profileBtn: t('查看 {name} 完整养护档案', 'Open {name} full care profile', 'Apri scheda completa {name}'),
      logBtn: t('在浇水记录本追踪实测周期', 'Track real drying days in Watering Log', 'Registra i giorni reali nel Diario'),
      diagBtn: t('黄叶/蔫软了？先诊断再浇', 'Yellow or drooping? Diagnose first', 'Foglie gialle o flosce? Diagnosi'),
      mixBtn: t('用配土配方生成器防烂根', 'Generate airy potting mix', 'Genera substrato drenante'),
      logHref: `${url('watering-guide')}#waterLog`,
      diagHref: url('diagnose'),
      mixHref: url('soil-mix'),
      icsTitle: t('检查 {name} 盆土干湿', 'Check {name} moisture', 'Controlla umidità {name}'),
      icsDesc: t('由 Plant Care Guide 生成：先掂盆重并摸深层土，达到「{cue}」再浇水。', 'From Plant Care Guide: weigh pot and check deep mix first ({cue}).', 'Da Guida alle Piante: controlla peso e substrato prima di bagnare ({cue}).'),
      icsDone: t('已生成并下载 .ics 循环检查日历文件', 'Downloaded recurring .ics check reminder', 'File calendario .ics scaricato'),
      copied: t('已复制当前浇水测算分享链接', 'Watering schedule link copied', 'Link calendario annaffiature copiato'),
      pngDone: t('已生成并下载 4:5 浇水周期分享图 (.png)', 'Saved 4:5 watering schedule card (.png)', 'Scheda annaffiature salvata (.png)'),
      pngEyebrow: t('室内植物浇水周期卡', 'HOUSEPLANT WATERING CARD', 'SCHEDA ANNAFFIATURE'),
      pngFooter: t('免费三语室内植物浇水周期工具 · 50 种植物按盆与季节测算', 'Free trilingual watering estimator · 50 species by pot & season', 'Calcolatore gratuito annaffiature · 47 specie'),
      statusFmt: t('{name}：{range}', '{name}: {range}', '{name}: {range}'),
    },
  };

  const plantOptions = dataset
    .map((p, idx) => `<option value="${p.id}"${idx === 0 ? ' selected' : ''}>${esc(p.name)} (${esc(p.latin)})</option>`)
    .join('');

  const tableRows = dataset
    .map((p) => {
      const cue = cues[p.cue];
      const summerTxt =
        p.mode === 'wintergrow'
          ? t('休眠断水', 'Summer rest (dry)', 'Riposo estivo (asciutto)')
          : p.mode === 'lithops'
            ? t('蜕皮/盛夏断水', 'Dry (split/summer)', 'Asciutto (muta/estate)')
            : t(`${p.min}–${p.max} 天`, `${p.min}–${p.max} days`, `${p.min}–${p.max} gg`);
      const winterMin = p.mode === 'wintergrow' ? p.min : Math.round(p.min * (p.mode === 'dry' ? 1.8 : p.mode === 'soil' ? 1.65 : 1.4));
      const winterMax = p.mode === 'wintergrow' ? p.max : Math.round(p.max * (p.mode === 'dry' ? 1.9 : p.mode === 'soil' ? 1.7 : 1.5));
      const winterTxt =
        p.mode === 'wintergrow'
          ? t(`${p.min}–${p.max} 天（生长季）`, `${p.min}–${p.max} days (active)`, `${p.min}–${p.max} gg (attiva)`)
          : p.mode === 'lithops'
            ? t('秋季 21–35 天，冬断水', 'Autumn 21–35 d; dry winter', 'Autunno 21–35 gg; inverno secco')
            : p.mode === 'hydro'
              ? t('10–14 天换水', '10–14 days refresh', '10–14 gg cambio acqua')
              : t(`${winterMin}–${winterMax} 天`, `${winterMin}–${winterMax} days`, `${winterMin}–${winterMax} gg`);
      return `<tr>
        <th scope="row"><a href="${p.url}">${esc(p.name)}</a><small class="cal-south-sub"><i>${esc(p.latin)}</i></small></th>
        <td>${esc(summerTxt)}</td>
        <td>${esc(winterTxt)}</td>
        <td>${esc(cue.trigger)}</td>
      </tr>`;
    })
    .join('\n');

  const faqs = wateringCalcFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '别再死记硬背“每周浇一次水”把花浇死！选择全站 50 种具体室内植物之一，搭配你的花盆大小、花盆材质、窗边光照与当前季节，立刻算出更贴合实际环境的“检查盆土周期”、精准干湿触发信号，并可一键导出循环检查 .ics 手机日历提醒。',
      'Stop killing plants with rigid “water every Sunday” schedules. Pick any of our 50 houseplants plus your pot size, pot material, window light, and season to estimate a realistic soil-check rhythm, exact dryness cue, and downloadable .ics calendar reminder.',
      'Smetti di seguire calendari rigidi “ogni 7 giorni”. Scegli una delle 50 piante da interno insieme a misura e materiale del vaso, luce e stagione per calcolare un ritmo realistico di controllo del terriccio con promemoria .ics scaricabile.'
    )
  )}</p>
<form id="wc-form" class="wl-controls" aria-label="${esc(t('计算室内植物浇水检查周期', 'Estimate houseplant watering check interval', 'Calcola frequenza controllo annaffiature'))}">
  <div class="wl-grid-inputs">
    <label for="wc-plant">${esc(t('1. 选择具体植物（50 种）', '1. Choose houseplant (50 species)', '1. Scegli la pianta (47 specie)'))}
      <select id="wc-plant">${plantOptions}</select>
    </label>
    <label for="wc-size">${esc(t('2. 花盆大小', '2. Pot size', '2. Dimensione vaso'))}
      <select id="wc-size">
        <option value="small">${esc(t('小盆（10–12 cm 桌面盆）', 'Small (10–12 cm / 4–5 in)', 'Piccolo (10–12 cm)'))}</option>
        <option value="medium" selected>${esc(t('中盆（15–18 cm 常见盆）', 'Medium (15–18 cm / 6–7 in)', 'Medio (15–18 cm)'))}</option>
        <option value="large">${esc(t('大盆（22 cm+ 落地大盆）', 'Large (22+ cm / 9+ in)', 'Grande (22+ cm)'))}</option>
      </select>
    </label>
    <label for="wc-mat">${esc(t('3. 花盆材质', '3. Pot material', '3. Materiale del vaso'))}
      <select id="wc-mat">
        <option value="terracotta">${esc(t('未上釉红陶盆（干得快）', 'Unglazed terracotta (dries faster)', 'Terracotta grezza (asciuga prima)'))}</option>
        <option value="plastic" selected>${esc(t('塑料盆 / 釉面带底孔瓷盆（标准）', 'Plastic or glazed with drainage (standard)', 'Plastica o smaltato con fori (standard)'))}</option>
        <option value="cachepot">${esc(t('塑料内盆套装饰套盆（干得慢）', 'Liner inside decorative cachepot (slower)', 'Vaso interno in coprivaso (più lento)'))}</option>
      </select>
    </label>
    <label for="wc-light">${esc(t('4. 摆放位置光照', '4. Window light level', '4. Luce della posizione'))}
      <select id="wc-light">
        <option value="bright">${esc(t('向阳强光窗台', 'Bright direct sun', 'Sole diretto intenso'))}</option>
        <option value="indirect" selected>${esc(t('明亮散射光（标准）', 'Bright indirect light', 'Luce diffusa intensa'))}</option>
        <option value="low">${esc(t('耐阴弱光 / 离窗较远', 'Low light / farther from window', 'Poca luce / lontano dalla finestra'))}</option>
      </select>
    </label>
    <label for="wc-season">${esc(t('5. 当前季节', '5. Current season', '5. Stagione attuale'))}
      <select id="wc-season">
        <option value="active" selected>${esc(t('春夏活跃生长期', 'Spring–Summer (active growth)', 'Primavera–Estate (crescita)'))}</option>
        <option value="rest">${esc(t('秋冬低温低光慢干期', 'Autumn–Winter (slow rest)', 'Autunno–Inverno (riposo)'))}</option>
      </select>
    </label>
  </div>
  <div class="wl-actions">
    <output id="wc-status" aria-live="polite">${esc(
      t('切换上方 5 项条件，即时算出你的真实检查盆土周期。', 'Adjust any of the 5 conditions above to update your soil-check interval.', 'Modifica i 5 parametri qui sopra per aggiornare il ritmo di controllo.')
    )}</output>
    <div class="wl-action-btns">
      <button type="button" id="wc-ics" class="pet-swap-btn">${esc(t('下载 .ics 循环检查提醒', 'Download .ics check reminder', 'Scarica promemoria .ics'))}</button>
      <button type="button" id="wc-png" class="pet-swap-btn">${esc(t('保存周期卡 (.png)', 'Save card (.png)', 'Salva scheda (.png)'))}</button>
      <button type="button" class="pet-swap-btn" data-print-sheet="1">${esc(t('打印浇水单', 'Print sheet', 'Stampa scheda'))}</button>
      <button type="button" id="wc-copy" class="pet-swap-btn">${esc(t('复制测算链接', 'Copy schedule link', 'Copia link'))}</button>
      <button type="button" id="wc-reset" class="clear-query" hidden>${esc(t('恢复默认', 'Reset', 'Ripristina'))}</button>
    </div>
    <span id="wc-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section id="wc-result" class="cal-spotlight" data-plant="${dataset[0].id}" aria-live="polite">
  <h2>${esc(dataset[0].name)}</h2>
  <p>${esc(cues[dataset[0].cue].trigger)}</p>
</section>
<section class="hub-section" id="wc-table-section">
  <h2>${esc(t('50 种常见室内植物冬夏浇水检查周期总表', '50 houseplants: summer vs winter watering check table', 'Tabella completa: controllo annaffiature per 50 piante'))}</h2>
  <p>${esc(
    t(
      '下表以中等尺寸带底孔盆、明亮散射光为基准；换用红陶盆或强光窗台会更快变干，换用大盆或暗处则需拉长周期。',
      'Baseline assumes a medium pot with drainage in bright indirect light; terracotta or direct sun dries faster, while large pots and dim corners stay damp much longer.',
      'Valori di riferimento per vaso medio drenante in luce diffusa: terracotta o sole diretto asciugano prima, vasi grandi o angoli bui molto più lentamente.'
    )
  )}</p>
  <div class="table-scroll">
    <table class="cal-table wc-table">
      <thead>
        <tr>
          <th scope="col">${esc(t('植物名称', 'Plant', 'Pianta'))}</th>
          <th scope="col">${esc(t('春夏参考间隔', 'Spring–Summer', 'Primavera–Estate'))}</th>
          <th scope="col">${esc(t('秋冬参考间隔', 'Autumn–Winter', 'Autunno–Inverno'))}</th>
          <th scope="col">${esc(t('浇水触发信号', 'When to water', 'Segnale per bagnare'))}</th>
        </tr>
      </thead>
      <tbody>
${tableRows}
      </tbody>
    </table>
  </div>
</section>
<section class="hub-section hub-note" id="wc-more-tools">
  <h2>${esc(t('用实测数据代替猜浇水', 'Refine your rhythm with real pot logs', 'Affina il ritmo con dati reali'))}</h2>
  <p><a href="${url('watering-guide')}#waterLog">${esc(t('打开按盆浇水记录本 →', 'Open per-pot Watering Log →', 'Apri Diario annaffiature →'))}</a> · <a href="${url('diagnose')}">${esc(t('黄叶/烂根症状综合诊断 →', 'Symptom diagnosis wizard →', 'Diagnosi guidata sintomi →'))}</a> · <a href="${url('soil-mix')}">${esc(t('室内配土配方生成器 →', 'Potting mix recipe generator →', 'Generatore ricette substrato →'))}</a> · <a href="${url('tools')}">${esc(t('全部免费工具箱 →', 'All free plant tools →', 'Tutti gli strumenti gratuiti →'))}</a></p>
</section>
<section class="faq-section" id="wc-faq">
  <h2>${esc(t('室内浇水周期常见问题', 'Watering frequency FAQ', 'Domande frequenti sulle annaffiature'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="watering-calc-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>
<script defer src="js/share-card.js"></script>
<script defer src="js/watering-calc.js"></script>`;
}
