const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function humidityFaqs(i) {
  const rows = [
    [
      '喷水（叶面喷雾）和鹅卵石水盘真的能提高室内植物湿度吗？',
      '效果非常有限。大学园艺推广站的实测表明，给叶片喷水后局部湿度通常在 10–15 分钟内就回落到房间底值，且夜间叶面长时间挂水反而增加叶斑病和真菌风险；鹅卵石托盘在开放客厅里通常只能让紧贴盆边处提高约 3%–5% RH。真正稳定见效的方法是：远离暖气片/空调风口 1.5 米以上、把喜湿植物聚拢摆放，或在冬季暖气房里配一台加湿器。',
      'Do misting and pebble trays actually raise indoor humidity for houseplants?',
      'Very little in an open room. Extension trials show misting spikes humidity for only 10–15 minutes and leaves wet foliage prone to fungal spots overnight, while pebble trays add roughly 3–5% RH right above the water line. For reliable winter relief, move pots at least 1.5 m (5 ft) away from heating vents, cluster plants together, or run a cool-mist or evaporative humidifier.',
      'Nebulizzare le foglie o usare un sottovaso con argilla espansa aumenta davvero l’umidità?',
      'Molto poco in una stanza aperta. Le prove universitarie mostrano che la nebulizzazione alza l’umidità solo per 10–15 minuti (e bagnare le foglie la sera favorisce macchie fungine), mentre i sottovasi con ciottoli aggiungono appena il 3–5% subito sopra l’acqua. Le soluzioni efficaci sono allontanare i vasi di almeno 1,5 m dai termosifoni, raggruppare le piante o usare un umidificatore.',
    ],
    [
      '什么是植物蒸汽压差（VPD），为什么比单看相对湿度（% RH）更准？',
      '相对湿度只反映空气的“饱和百分比”，但 26°C 时的 45% 湿度比 18°C 时的 45% 湿度抽水能力强得多。VPD（单位 kPa）同时结合温度与湿度，直接衡量空气从叶片气孔“吸走水分”的拉力：绝大多数观叶植物在 0.6–1.2 kPa 最舒适；超过 1.6 kPa 时叶片失水过快，极易焦边并诱发红蜘蛛。',
      'What is VPD (Vapor Pressure Deficit), and why is it better than reading % RH alone?',
      'Relative humidity changes with temperature: 45% RH in a warm 26°C (79°F) room dries leaves much faster than 45% RH in a cool 18°C (64°F) room. VPD (in kPa) combines both temperature and humidity to measure the real drying pull on plant leaves. Most tropical houseplants thrive between 0.6 and 1.2 kPa; above 1.6 kPa, crispy brown tips and spider mites become much more likely.',
      'Cos’è il VPD (deficit di pressione di vapore) e perché è più preciso della sola umidità %?',
      'L’umidità relativa dipende dalla temperatura: il 45% a 26°C asciuga le foglie molto più in fretta del 45% a 18°C. Il VPD (in kPa) combina temperatura e umidità per misurare la reale forza disidratante dell’aria sulle foglie. La maggior parte delle piante tropicali cresce bene tra 0,6 e 1,2 kPa; oltre 1,6 kPa aumentano punte secche e ragnetto rosso.',
    ],
    [
      '冬天开暖气房间湿度只有 25%–35%，哪些室内植物最扛干？',
      '虎皮兰、金钱树、一叶兰、玉树、芦荟、吊兰、绿萝和心叶蔓绿绒在 30% 左右的暖气房里都能稳健生长，只需避免紧贴出风口；而竹芋、波士顿蕨和铁线蕨在低于 45% RH 时极易焦边，建议放进明亮浴室或配加湿器。',
      'Which houseplants tolerate 25–35% winter heating humidity without crispy tips?',
      'Snake plant, ZZ plant, cast iron plant, jade plant, aloe vera, spider plant, pothos, and heartleaf philodendron handle dry 25–35% heated winter rooms effortlessly as long as they stay clear of direct hot vents. Calatheas, prayer plants, and delicate ferns usually need 50%+ RH or a dedicated humidifier.',
      'Quali piante da interno tollerano il 25–35% di umidità con i termosifoni accesi?',
      'Sansevieria, Zamioculcas, Aspidistra, albero di giada, aloe vera, falangio, pothos e filodendro scandente sopportano senza problemi stanze secche al 25–35% lontano dal getto diretto di calore. Calatee, marante e felci delicate richiedono invece oltre il 50% o un umidificatore.',
    ],
    [
      '室内湿度太高（超过 75%）对多肉和观叶植物有什么风险？',
      '当相对湿度长期高于 75% 且 VPD 低于 0.4 kPa、又缺少空气流动时，植物蒸腾变慢、盆土数周不干，极易引发多肉黑腐化水、土表长白毛霉菌以及叶片真菌黑斑。此时应立刻停喷水、开窗或开小风扇加强微风循环，并拉长浇水间隔。',
      'Can indoor humidity ever be too high for houseplants?',
      'Yes. When relative humidity stays above 75% (VPD below 0.4 kPa) in stagnant air, transpiration slows down, potting mix stays soggy for weeks, and powdery mildew, leaf-spot fungi, and succulent rot take hold quickly. Stop misting, run gentle air circulation, and check soil moisture deeper before watering.',
      'L’umidità in casa può essere troppo alta per le piante da interno?',
      'Sì. Sopra il 75% (VPD sotto 0,4 kPa) con aria ferma la traspirazione rallenta, il terriccio resta fradicio a lungo e compaiono muffe superficiali, macchie fungine o marciumi sulle succulente. Sospendi ogni nebulizzazione, migliora il ricambio d’aria e dirada le annaffiature.',
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function humidityFaqJsonLd(i, canonical) {
  const items = humidityFaqs(i);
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

export function renderHumidityHub(i, url, t, plants, name) {
  const groups = [
    {
      id: 'ferns',
      label: t('喜湿蕨类与竹芋（孔雀竹芋 / 豹纹竹芋 / 波士顿蕨 / 白掌）', 'Humidity lovers: ferns, calatheas & prayer plants', 'Amanti dell’umidità: felci, calatee e marante'),
      short: t('蕨类与竹芋类', 'Ferns & calatheas', 'Felci e calatee'),
      minRh: 55,
      maxRh: 75,
      minVpd: 0.45,
      maxVpd: 1.0,
      idealText: '55–75% RH · 0.45–1.0 kPa',
      examples: t('孔雀竹芋、波士顿蕨、白掌、西瓜皮椒草、铜钱草', 'Peacock calathea, Boston fern, peace lily, watermelon peperomia', 'Calatea pavone, felce, spatifillo, peperomia anguria'),
      plantIds: ['plant-peacock-calathea', 'plant-fern', 'plant-peace-lily', 'plant-watermelon-peperomia', 'plant-pennywort'],
    },
    {
      id: 'tropical',
      label: t('常见热带观叶与兰花（龟背竹 / 琴叶榕 / 蝴蝶兰 / 发财树 / 镜面草）', 'Tropical aroids, ficus & orchids (Monstera, Phalaenopsis, fiddle-leaf fig)', 'Tropicali, ficus e orchidee (Monstera, Phalaenopsis, Ficus lyrata)'),
      short: t('热带观叶与兰花', 'Tropical aroids & orchids', 'Tropicali e orchidee'),
      minRh: 45,
      maxRh: 65,
      minVpd: 0.6,
      maxVpd: 1.3,
      idealText: '45–65% RH · 0.60–1.3 kPa',
      examples: t('龟背竹、琴叶榕、蝴蝶兰、发财树、镜面草、天堂鸟、蟹爪兰', 'Monstera, fiddle-leaf fig, moth orchid, money tree, Pilea, bird of paradise', 'Monstera, Ficus lyrata, Phalaenopsis, pachira, Pilea, strelitzia'),
      plantIds: ['plant-monstera', 'plant-phalaenopsis', 'plant-fortune', 'plant-pilea', 'plant-christmas-cactus'],
    },
    {
      id: 'resilient',
      label: t('耐干好养观叶（绿萝 / 虎皮兰 / 金钱树 / 吊兰 / 橡皮树 / 袖珍椰子）', 'Resilient everyday foliage (Pothos, snake, ZZ, spider, rubber plant)', 'Fogliame resistente (Pothos, sansevieria, ZZ, falangio, Ficus elastica)'),
      short: t('耐干好养观叶', 'Resilient indoor foliage', 'Fogliame resistente'),
      minRh: 32,
      maxRh: 58,
      minVpd: 0.75,
      maxVpd: 1.65,
      idealText: '32–58% RH · 0.75–1.65 kPa',
      examples: t('绿萝、虎皮兰、金钱树、吊兰、橡皮树、袖珍椰子、球兰', 'Pothos, snake plant, ZZ plant, spider plant, rubber plant, parlour palm', 'Pothos, sansevieria, zamioculcas, falangio, Ficus elastica, palma da salotto'),
      plantIds: ['plant-pothos', 'plant-snake', 'plant-zz', 'plant-spider', 'plant-parlor-palm'],
    },
    {
      id: 'succulent',
      label: t('干燥多肉与沙漠仙人掌（玉树 / 芦荟 / 佛珠 / 金琥 / 生石花 / 桃蛋）', 'Dry-air succulents & cacti (Jade, aloe, string of pearls, Lithops)', 'Succulente e cactus da aria asciutta (Giada, aloe, rosario, Lithops)'),
      short: t('多肉与仙人掌', 'Succulents & cacti', 'Succulente e cactus'),
      minRh: 20,
      maxRh: 48,
      minVpd: 1.0,
      maxVpd: 2.3,
      idealText: '20–48% RH · 1.0–2.3 kPa',
      examples: t('玉树、芦荟、佛珠、生石花、金琥、桃蛋、玉露', 'Jade plant, aloe vera, string of pearls, Lithops, golden barrel, Haworthia', 'Albero di giada, aloe vera, pianta del rosario, Lithops, cuscino della suocera'),
      plantIds: ['plant-jade', 'plant-aloe', 'plant-string-of-pearls', 'plant-lithops', 'plant-haworthia'],
    },
    {
      id: 'terrarium',
      label: t('苔藓微景与玻璃生态瓶（白发藓 / 捕蝇草 / 封闭玻璃缸）', 'Terrarium moss & enclosed humidity cabinets (Cushion moss, flytrap)', 'Muschio, terrari e teche umide (Muschio cuscino, dionea)'),
      short: t('苔藓与生态瓶', 'Moss & glass terrariums', 'Muschio e terrari'),
      minRh: 70,
      maxRh: 90,
      minVpd: 0.15,
      maxVpd: 0.65,
      idealText: '70–90% RH · 0.15–0.65 kPa',
      examples: t('白发藓、捕蝇草、水培铜钱草、迷你耐湿蕨类', 'Cushion moss, Venus flytrap, pennywort, compact terrarium ferns', 'Muschio cuscino, dionea, centella acquatica, felci da terrario'),
      plantIds: ['plant-moss', 'plant-sundew', 'plant-fern', 'plant-peacock-calathea', 'plant-pennywort'],
    },
  ];

  const airModes = [
    {
      id: 'calm',
      label: t('普通室内（离暖气/空调风口 1.5 米以上）', 'Calm room (1.5 m+ away from vents or radiators)', 'Stanza normale (oltre 1,5 m da termosifoni o clima)'),
      rhDelta: 0,
      tempDelta: 0,
    },
    {
      id: 'radiator',
      label: t('靠近冬季暖气片 / 暖风出风口（局部更干更热）', 'Near radiator or forced-air heating vent (drier microclimate)', 'Vicino a termosifone o getto caldo (aria più secca)'),
      rhDelta: -10,
      tempDelta: 2.5,
    },
    {
      id: 'ac',
      label: t('夏季长期开空调 / 除湿机（持续抽湿）', 'Air conditioning or dehumidifier running daily', 'Aria condizionata o deumidificatore attivo'),
      rhDelta: -6,
      tempDelta: -1.0,
    },
    {
      id: 'cluster',
      label: t('多盆聚拢摆放 / 明亮浴室（局部微增湿）', 'Clustered plant shelf or bright bathroom (+5% RH)', 'Piante raggruppate o bagno luminoso (+5% RH)'),
      rhDelta: 5,
      tempDelta: 0,
    },
  ];

  const existingIds = new Set(plants.map((p) => p.id));
  const pickPool = (ids) =>
    ids
      .filter((id) => existingIds.has(id))
      .map((id) => ({ id, name: name(id), href: url(id) }));

  // Build humidity-tier plant recommendations so any room RH gets live matching plants
  const recommendations = {
    veryDry: pickPool(['plant-snake', 'plant-zz', 'plant-jade', 'plant-aloe', 'plant-string-of-pearls', 'plant-cast-iron-plant']),
    moderateDry: pickPool(['plant-pothos', 'plant-spider', 'plant-parlor-palm', 'plant-rubber-plant', 'plant-hoya', 'plant-heartleaf-philodendron', 'plant-cast-iron-plant']),
    balanced: pickPool(['plant-monstera', 'plant-pilea', 'plant-phalaenopsis', 'plant-fortune', 'plant-christmas-cactus', 'plant-peace-lily', 'plant-anthurium']),
    humid: pickPool(['plant-peacock-calathea', 'plant-fern', 'plant-peace-lily', 'plant-watermelon-peperomia', 'plant-prayer-plant', 'plant-moss']),
  };

  const payload = {
    groups,
    airModes,
    recommendations,
    labels: {
      statusOptimal: t('舒适区间', 'Sweet spot', 'Zona ideale'),
      statusDry: t('偏干 · 焦边与红蜘蛛风险', 'Too dry · brown-tip & mite risk', 'Troppo secco · rischio punte secche'),
      statusCriticalDry: t('极度干燥 · 需尽快改善', 'Critically dry · high leaf stress', 'Aria molto secca · stress elevato'),
      statusHumid: t('偏潮 · 注意通风防真菌', 'Too humid · watch airflow & fungi', 'Troppo umido · migliora ventilazione'),
      headlineOptimal: t('{group}处于理想湿度与 VPD 区间（有效 {rh}% RH · {vpd} kPa）', '{group}: ideal humidity & VPD ({rh}% effective RH · {vpd} kPa)', '{group}: umidità e VPD ideali ({rh}% RH effettivo · {vpd} kPa)'),
      headlineDry: t('{group}空气偏干（有效 {rh}% RH · VPD {vpd} kPa），需防叶尖干焦', '{group}: air is too dry ({rh}% effective RH · VPD {vpd} kPa)', '{group}: aria troppo secca ({rh}% RH effettivo · VPD {vpd} kPa)'),
      headlineCritical: t('{group}严重偏干（有效 {rh}% RH · VPD {vpd} kPa），红蜘蛛与焦边高发', '{group}: critically dry ({rh}% effective RH · VPD {vpd} kPa) — high stress', '{group}: aria molto secca ({rh}% RH effettivo · VPD {vpd} kPa)'),
      headlineHumid: t('{group}湿度偏高（有效 {rh}% RH · VPD {vpd} kPa），需加强微风防霉烂', '{group}: humidity is high ({rh}% effective RH · VPD {vpd} kPa) — boost airflow', '{group}: umidità alta ({rh}% RH effettivo · VPD {vpd} kPa) — aumenta ricambio d’aria'),
      vpdTitle: t('实测 VPD、有效湿度与露点', 'Effective RH, VPD & dew point', 'Umidità effettiva, VPD e punto di rugiada'),
      vpdBody: t('按叶面微气候折算：温度 {effTemp}、有效湿度 {rh}%、蒸汽压差 VPD = {vpd} kPa、露点 {dew}。该类植物理想区间为 {ideal}。', 'At leaf level: {effTemp}, {rh}% effective RH, VPD = {vpd} kPa, dew point {dew}. Target sweet spot for this group: {ideal}.', 'A livello delle foglie: {effTemp}, {rh}% RH effettivo, VPD = {vpd} kPa, punto di rugiada {dew}. Intervallo ideale: {ideal}.'),
      riskTitle: t('焦边/红蜘蛛风险与科学做法', 'Stress risk & evidence-based fix', 'Rischi e interventi efficaci'),
      fixOptimal: t('当前蒸腾平衡，焦边与红蜘蛛风险低。保持现有摆放位置，不必额外喷水（喷水只维持 10–15 分钟且易诱发叶斑），正常按盆土干湿浇水即可。', 'Transpiration is well balanced with low crispy-tip and spider-mite risk. Keep this placement, skip routine misting (which fades in 10–15 min), and water by soil dryness.', 'Traspirazione equilibrata e basso rischio di punte secche o ragnetto rosso. Mantieni questa posizione senza nebulizzare e annaffia in base al terriccio.'),
      fixDry: t('空气抽水偏快，新叶易焦边卷曲。优先将花盆移离暖气或空调风口至少 1.5 米、把喜湿植物聚拢摆放；若整屋低于 40%，直接开冷雾/蒸发式加湿器比鹅卵石托盘（仅 +3–5%）或喷雾更稳定。', 'Leaves lose water faster than roots replace it, causing brown tips and spider-mite outbreaks. Move pots 1.5 m+ away from heat vents, group foliage together, or run an evaporative/cool-mist humidifier (far more reliable than pebble trays or misting).', 'L’aria disidrata velocemente le foglie causando punte secche e ragnetto rosso. Allontana i vasi di almeno 1,5 m dai termosifoni, raggruppa le piante o usa un umidificatore (molto più efficace di nebulizzazioni e sottovasi).'),
      fixCritical: t('热风与极低湿度会让薄叶植物在数天内干枯卷边。请立刻移离暖气/出风口，用小型加湿器把局部稳在 {minRh}% 以上，并检查叶背是否有细小蛛网（红蜘蛛在干燥暖气房繁殖极快）。', 'Severe drying pull can crisp thin leaves in days. Relocate immediately off radiators or vents, raise local humidity above {minRh}% with a humidifier, and inspect leaf undersides for fine spider-mite webbing.', 'Lo stress idrico può seccare le foglie sottili in pochi giorni. Sposta subito i vasi lontano da fonti di calore, porta l’umidità sopra il {minRh}% con un umidificatore e controlla la pagina inferiore per il ragnetto rosso.'),
      fixHumid: t('低 VPD 会拖慢蒸腾并让盆土长时间潮湿，易引发土表长白霉、叶斑病或多肉化水。立即停止叶面喷水，开窗或开柔和风扇增强空气流通，浇水前务必深插手指确认盆心已干。', 'Low VPD slows transpiration and keeps potting mix wet for weeks—triggering soil mould, fungal leaf spots, or succulent rot. Stop misting, add gentle air circulation, and check deeper soil before watering.', 'Un VPD troppo basso rallenta la traspirazione e lascia il terriccio bagnato a lungo, favorendo muffe, macchie fungine o marciumi. Sospendi le nebulizzazioni, aumenta il ricambio d’aria e controlla il terreno in profondità.'),
      picksTitle: t('直接适配你家当前湿度（{rh}%）的植物', 'Plants thriving naturally at {rh}% RH', 'Piante che vivono bene al {rh}% di umidità'),
      picksIntro: t('不想折腾加湿器？下面这些植物在我们百科里天生适合当前房间湿度：', 'Prefer not to run a humidifier? These species from our guide thrive naturally at your room humidity:', 'Preferisci non usare un umidificatore? Queste specie della nostra guida si adattano bene a questa umidità:'),
      meterLow: t('偏干', 'Dry', 'Secco'),
      meterSweet: t('理想区间 {min}–{max}%', 'Target {min}–{max}%', 'Ideale {min}–{max}%'),
      meterHigh: t('偏潮', 'Damp', 'Umido'),
      linksTitle: t('继续搭配以下免费工具', 'Pair with related free tools', 'Abbina altri strumenti gratuiti'),
      links: [
        { href: `${url('diagnose')}?symptom=brown-tips`, label: t('叶尖发褐干枯诊断向导', 'Brown leaf-tip diagnosis wizard', 'Diagnosi punte secche') },
        { href: url('watering-calc'), label: t('按季节重算浇水周期', 'Recalculate watering schedule', 'Calcolatore annaffiature') },
        { href: url('grow-light'), label: t('冬季补光灯计算器', 'Winter LED grow-light calculator', 'Calcolatore lampada LED') },
      ],
      statusFmt: t('{group} · 有效湿度 {rh}% · VPD {vpd} kPa · {status}', '{group} · {rh}% effective RH · VPD {vpd} kPa · {status}', '{group} · {rh}% RH effettivo · VPD {vpd} kPa · {status}'),
      copied: t('已复制当前温湿度测算链接', 'Humidity & VPD link copied', 'Link calcolo umidità e VPD copiato'),
      pngSaved: t('已导出 4:5 高清湿度/VPD 分享卡（PNG）', 'Saved 4:5 Humidity & VPD PNG card', 'Scheda PNG 4:5 salvata'),
      pngEyebrow: t('绿植养护指南 · 温湿度与 VPD 测算卡', 'PLANT CARE GUIDE · HUMIDITY & VPD CARD', 'GUIDA ALLE PIANTE · SCHEDA UMIDITÀ E VPD'),
      pngStatRh: t('有效湿度', 'Effective RH', 'RH effettivo'),
      pngStatVpd: t('蒸汽压差 VPD', 'VPD', 'VPD'),
      pngStatDew: t('露点温度', 'Dew point', 'Punto rugiada'),
      pngStatTarget: t('目标区间', 'Sweet spot', 'Zona ideale'),
      pngFooter: t('plant-care-guide.xyz/humidity.html · 免费免登录', 'plant-care-guide.xyz/en-humidity.html · Free & offline', 'plant-care-guide.xyz/it-humidity.html · Gratuito'),
    },
  };

  const groupOpts = groups
    .map((g, idx) => `<option value="${g.id}"${idx === 1 ? ' selected' : ''}>${esc(g.label)}</option>`)
    .join('');
  const airOpts = airModes
    .map((a, idx) => `<option value="${a.id}"${idx === 0 ? ' selected' : ''}>${esc(a.label)}</option>`)
    .join('');

  const tableRows = groups
    .map(
      (g) =>
        `<tr><th scope="row">${esc(g.short)}</th><td>${g.minRh}–${g.maxRh}% RH</td><td>${g.minVpd.toFixed(2)}–${g.maxVpd.toFixed(2)} kPa</td><td>${esc(g.examples)}</td></tr>`
    )
    .join('\n');

  const faqs = humidityFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '冬天开暖气、夏天开空调，叶子总发焦卷边或招红蜘蛛？输入房间温度、相对湿度与暖气/通风环境，用植物生理学 VPD（蒸汽压差）公式即时测算叶面真实干燥拉力、焦边与红蜘蛛风险，并推荐天生适配你家湿度的植物。',
      'Worried winter heating or summer AC is drying out your houseplants? Enter room temperature, relative humidity, and vent exposure to compute real leaf-level VPD (Vapor Pressure Deficit), brown-tip & spider-mite risk, and evidence-based fixes—plus plants that thrive naturally at your exact humidity.',
      'Temi che termosifoni o aria condizionata secchino troppo le tue piante? Inserisci temperatura, umidità relativa e tipo di stanza per calcolare il VPD reale, il rischio di punte secche e ragnetto rosso, gli interventi efficaci e le piante adatte alla tua umidità.'
    )
  )}</p>
<form id="hm-form" class="wl-controls" aria-label="${esc(t('计算室内植物湿度、VPD 与干热风险', 'Calculate houseplant humidity, VPD and dry-air risk', 'Calcola umidità, VPD e rischio aria secca'))}">
  <div class="wl-grid-inputs">
    <label for="hm-group">${esc(t('1. 植物湿度需求类型', '1. Plant humidity group', '1. Gruppo di umidità'))}
      <select id="hm-group">${groupOpts}</select>
    </label>
    <label for="hm-temp">${esc(t('2. 房间温度', '2. Room temperature', '2. Temperatura stanza'))}
      <input id="hm-temp" type="number" min="5" max="110" step="1" value="22" required>
    </label>
    <label for="hm-unit">${esc(t('3. 温度单位', '3. Temperature unit', '3. Unità temperatura'))}
      <select id="hm-unit">
        <option value="c" selected>°C (${esc(t('摄氏度', 'Celsius', 'Celsius'))})</option>
        <option value="f">°F (${esc(t('华氏度', 'Fahrenheit', 'Fahrenheit'))})</option>
      </select>
    </label>
    <label for="hm-rh">${esc(t('4. 室内相对湿度（% RH）', '4. Room relative humidity (% RH)', '4. Umidità relativa stanza (% RH)'))}
      <input id="hm-rh" type="number" min="10" max="95" step="1" value="40" required>
    </label>
    <label for="hm-air">${esc(t('5. 暖气、空调与摆放微环境', '5. Heat, AC & placement microclimate', '5. Calore, clima e microclima'))}
      <select id="hm-air">${airOpts}</select>
    </label>
  </div>
  <div class="wl-actions">
    <output id="hm-status" aria-live="polite">${esc(
      t('调整上方温湿度与暖气选项，即时测算 VPD 与焦边风险。', 'Adjust temperature, humidity, or heating placement above to compute VPD and leaf-stress risk.', 'Modifica temperatura, umidità o microclima sopra per calcolare VPD e rischi.')
    )}</output>
    <div class="wl-action-btns">
      <button type="button" id="hm-copy" class="pet-swap-btn">${esc(t('复制测算链接', 'Copy result link', 'Copia link'))}</button>
      <button type="button" id="hm-png" class="pet-swap-btn">${esc(t('保存 4:5 分享卡 (PNG)', 'Save 4:5 card (PNG)', 'Salva scheda PNG'))}</button>
      <button type="button" class="pet-swap-btn" data-print-sheet="1">${esc(t('打印测算单', 'Print sheet', 'Stampa scheda'))}</button>
      <button type="button" id="hm-reset" class="clear-query" hidden>${esc(t('恢复默认', 'Reset', 'Ripristina'))}</button>
    </div>
    <span id="hm-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section id="hm-result" class="cal-spotlight" data-status="dry" aria-live="polite">
  <h2>${esc(t('热带观叶与兰花：22°C · 40% RH（VPD 1.59 kPa · 略偏干）', 'Tropical aroids & orchids at 22°C, 40% RH (VPD 1.59 kPa · slightly dry)', 'Tropicali e orchidee a 22°C, 40% RH (VPD 1,59 kPa · leggermente secco)'))}</h2>
  <p>${esc(
    t(
      '启用 JavaScript 可实时换算 °C/°F、叶面有效湿度、VPD（kPa）、露点与适配植物；也可直接对照下方 5 类植物湿度速查表。',
      'With JavaScript enabled, live VPD (kPa), °C/°F conversion, dew point, risk rating, and matching plants update here—or use the 5-group indoor humidity table below.',
      'Con JavaScript attivo qui si aggiornano in tempo reale VPD (kPa), °C/°F, punto di rugiada e piante adatte; in basso trovi la tabella completa.'
    )
  )}</p>
</section>
<section class="hub-section" id="hm-table-section">
  <h2>${esc(t('5 大类室内植物理想湿度与 VPD 速查表', 'Indoor houseplant humidity & VPD reference table', 'Tabella umidità ideale e VPD per 5 gruppi di piante'))}</h2>
  <div class="table-scroll">
    <table class="cal-table hm-table">
      <thead>
        <tr>
          <th scope="col">${esc(t('植物类别', 'Plant group', 'Gruppo'))}</th>
          <th scope="col">${esc(t('理想湿度 (% RH)', 'Ideal RH', 'Umidità ideale'))}</th>
          <th scope="col">${esc(t('舒适 VPD (kPa)', 'Ideal VPD', 'VPD ideale'))}</th>
          <th scope="col">${esc(t('代表植物', 'Examples', 'Esempi'))}</th>
        </tr>
      </thead>
      <tbody>
${tableRows}
      </tbody>
    </table>
  </div>
</section>
<section class="hub-section hub-note" id="hm-more-tools">
  <h2>${esc(t('把湿度、光照和浇水连起来看', 'Connect humidity with light and watering', 'Collega umidità, luce e annaffiature'))}</h2>
  <p><a href="${url('grow-light')}">${esc(t('冬季补光灯高度与时长计算器 →', 'Winter LED grow-light calculator →', 'Calcolatore lampada LED invernale →'))}</a> · <a href="${url('watering-calc')}">${esc(t('暖气房盆土干得快？测算浇水周期 →', 'Estimate watering cadence →', 'Calcolatore frequenza annaffiature →'))}</a> · <a href="${url('tools')}">${esc(t('全部免费工具箱 →', 'All 46 free plant tools →', 'Tutti i 46 strumenti gratuiti →'))}</a></p>
</section>
<section class="faq-section" id="hm-faq">
  <h2>${esc(t('室内植物湿度与 VPD 常见问题', 'Houseplant humidity & VPD FAQ', 'Domande frequenti su umidità e VPD'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="humidity-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>
<script defer src="js/share-card.js"></script>
<script defer src="js/humidity.js"></script>`;
}
