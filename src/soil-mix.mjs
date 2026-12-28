const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function soilMixFaqs(i) {
  const rows = [
    [
      '为什么不能直接用小区园土或一整袋通用营养土养所有室内植物？',
      '室外园土放进花盆后极易板结发硬、排水缓慢并携带虫卵；即便是袋装通用泥炭土，对龟背竹、多肉、虎皮兰和蝴蝶兰也往往保水过重。按植物原生态习惯掺入对应比例的珍珠岩、浮石或松树皮，才能在“浇透水”和“根系透气”之间取得平衡。',
      'Why shouldn’t I use outdoor garden soil or plain bagged potting mix for every houseplant?',
      'Outdoor garden soil compacts tightly inside pots, drains poorly, and brings pests indoors. Even standard bagged peat mix stays wet far too long for monsteras, succulents, snake plants, and orchids. Blending in perlite, pumice, or bark tailors airflow and drying speed to each root type.',
      'Perché non conviene usare terra da giardino o solo terriccio universale per tutte le piante da interno?',
      'La terra da giardino nei vasi si compatta, drena male e introduce parassiti; anche il normale terriccio universale trattiene troppa acqua per monstera, succulente, sansevieria e orchidee. Aggiungere perlite, pomice o corteccia calibra aria e drenaggio su misura per ogni tipo di radice.',
    ],
    [
      '珍珠岩、浮石/火山岩、松树皮和蛭石分别起什么作用？',
      '珍珠岩和浮石（火山岩/鹿沼土）负责撑开排水透气孔隙，浮石更重不易浮水；松树皮（或椰壳块）提供粗颗粒结构、模仿热带雨林附生环境并防止泥炭塌陷；蛭石则偏向保水保肥，适合蕨类、竹芋或插穗发根，但绝不适合多肉和仙人掌。',
      'What is the difference between perlite, pumice, pine bark, and vermiculite?',
      'Perlite and pumice open air pockets for fast drainage (pumice is heavier and won’t float to the top). Pine bark or coco husk chips create chunky structure that prevents peat from compacting. Vermiculite holds moisture and nutrients—helpful for ferns and calatheas, but avoid it in succulent mixes.',
      'Qual è la differenza tra perlite, pomice, corteccia di pino e vermiculite?',
      'Perlite e pomice creano sacche d’aria per un drenaggio rapido (la pomice è più pesante e non galleggia). La corteccia o le chips di cocco danno struttura ariosa ed evitano il compattamento. La vermiculite trattiene acqua e nutrienti: utile per felci e calatee, ma da evitare con le succulente.',
    ],
    [
      '可以用椰糠代替泥炭土给室内植物配土吗？',
      '可以。脱盐缓冲处理过的优质椰糠（Coco coir）环保可再生、干透后比泥炭更容易重新吸水，非常适合作为室内配土的基础保水层；但椰糠本身几乎不含养分，且劣质椰糠含盐偏高，使用前建议先看包装是否标明“低 EC / 已脱盐”，生长期按常规稀释施肥即可。',
      'Can I substitute coco coir for peat moss in houseplant potting mixes?',
      'Yes. Rinsed, buffered coco coir is a renewable peat alternative that re-wets far more easily than dried-out peat moss. Because coir contains almost no natural nutrients, check that it is labelled low-salt/buffered and follow normal diluted fertiliser schedules during the growing season.',
      'Posso sostituire la torba con la fibra di cocco per le piante da interno?',
      'Sì. La fibra di cocco lavata e tamponata è un’alternativa rinnovabile alla torba e si reidrata molto più facilmente quando asciuga. Poiché è povera di nutrienti, verifica che sia a basso contenuto di sali e segui una normale concimazione diluita in stagione di crescita.',
    ],
    [
      '花盆底部铺一层陶粒或碎石子，真的能增强排水吗？',
      '并不能——这是一个常见误区。在细土底下铺粗石子反而会抬高“滞水层（Perched water table）”，把最潮湿的一层土推到离植物根系更近的位置，同时减少可用根系空间。真正有效的方法是把透气颗粒均匀拌进整盆土里，并保证花盆底孔畅通、不积托盘水。',
      'Should I put gravel or pebbles at the bottom of a pot for better drainage?',
      'No—that is a widespread myth. A coarse gravel layer at the bottom actually raises the perched water table closer to the roots and reduces usable soil depth. Mixing perlite, pumice, or bark evenly throughout the whole mix—paired with an open drainage hole—gives far healthier drainage.',
      'Conviene mettere argilla espansa o ghiaia sul fondo del vaso per drenare meglio?',
      'No, è un mito molto diffuso. Uno strato di ghiaia sul fondo alza in realtà la zona di ristagno d’acqua più vicino alle radici e riduce lo spazio utile del vaso. Mescolare perlite, pomice o corteccia in tutto il substrato, con fori di drenaggio liberi, garantisce un drenaggio molto più sano.',
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function soilMixFaqJsonLd(i, canonical) {
  const items = soilMixFaqs(i);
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

export function renderSoilMixHub(i, url, t) {
  const lnk = (slug, hash, zh, en, it) => ({
    href: `${url(slug)}${hash || ''}`,
    label: t(zh, en, it),
  });

  const ing = {
    base: {
      role: 'moisture',
      color: 'base',
      name: t('泥炭土或脱盐椰糠（基础保水土）', 'Peat-free potting soil or buffered coco coir', 'Terriccio base o fibra di cocco lavata'),
      swap: t('可用优质通用营养土替代，避免直接挖园土', 'Swap: quality universal indoor mix (avoid outdoor soil)', 'Alternativa: buon terriccio universale da interno'),
    },
    perlite: {
      role: 'drainage',
      color: 'drain',
      name: t('中粗珍珠岩或浮石（透气排水）', 'Coarse perlite or pumice', 'Perlite grossa o pomice'),
      swap: t('浮石/火山岩不易浮水且更耐用', 'Swap: pumice or lava grit (heavier, won’t float)', 'Alternativa: pomice o lapillo fine (non galleggia)'),
    },
    bark: {
      role: 'structure',
      color: 'bark',
      name: t('发酵松树皮（0.5–1.5 cm 中颗粒）', 'Orchid pine bark (medium 6–15 mm)', 'Corteccia di pino (pezzatura media)'),
      swap: t('可用脱盐椰壳块（Coco chips）替代', 'Swap: buffered coco husk chips', 'Alternativa: chips di cocco lavate'),
    },
    grit: {
      role: 'drainage',
      color: 'grit',
      name: t('粗河沙 / 火山岩颗粒（2–5 mm）', 'Horticultural grit / lava rock (2–5 mm)', 'Lapillo, ghiaia orticola o sabbia grossa (2–5 mm)'),
      swap: t('可用麦饭石、绿沸石或粗赤玉土替代，切忌细沙', 'Swap: coarse granite grit or akadama (never fine play sand)', 'Alternativa: quarzo grosso o akadama (mai sabbia fine)'),
    },
    compost: {
      role: 'nutrient',
      color: 'compost',
      name: t('蚯蚓粪或腐熟缓释有机质', 'Worm castings or sifted compost', 'Humus di lombrico o compost maturo'),
      swap: t('无蚯蚓粪时可减掉并改用生长期稀释液肥', 'Swap: omit and feed lightly with diluted liquid fertiliser in spring', 'Alternativa: ometti e usa concime liquido diluito in primavera'),
    },
    vermiculite: {
      role: 'moisture',
      color: 'compost',
      name: t('中粒蛭石（温和锁水保肥）', 'Medium vermiculite (gentle moisture buffer)', 'Vermiculite media (riserva d’umidità)'),
      swap: t('无蛭石时可改加 10% 细椰糠或蚯蚓粪', 'Swap: fine coco coir or worm castings', 'Alternativa: fibra di cocco fine o humus di lombrico'),
    },
    moss: {
      role: 'moisture',
      color: 'base',
      name: t('长纤维优质水苔（疏松蓄水）', 'Long-fibre sphagnum moss', 'Sfagno a fibra lunga'),
      swap: t('偏湿地区可用细椰壳块替代以减少闷根', 'Swap: coco husk chips in humid rooms', 'Alternativa: chips di cocco in stanze umide'),
    },
    charcoal: {
      role: 'drainage',
      color: 'grit',
      name: t('粗珍珠岩 + 园艺活性炭颗粒', 'Coarse perlite + horticultural charcoal', 'Perlite grossa + carbone vegetale orticolo'),
      swap: t('无炭粒时全用粗浮石或陶粒碎块即可', 'Swap: chunky pumice or LECA pebbles', 'Alternativa: pomice grossa o argilla espansa fine'),
    },
  };

  const presets = [
    {
      id: 'aroid',
      label: t('天南星科粗颗粒土（龟背竹 / 绿萝 / 蔓绿绒）', 'Chunky aroid mix (Monstera, pothos, philodendron)', 'Substrato arioso per aracee (Monstera, pothos, filodendro)'),
      shortLabel: t('天南星科（龟背竹/绿萝）', 'Aroids (Monstera/Pothos)', 'Aracee (Monstera/Pothos)'),
      plantsText: t('龟背竹、绿萝、蔓绿绒、万年青、春羽', 'Monstera, pothos, philodendron, dieffenbachia', 'Monstera, pothos, filodendro, dieffenbachia'),
      why: t(
        '天南星科在热带雨林常攀附树干生长，肉质粗根既喜湿又极怕闷。松树皮和珍珠岩撑起大孔隙，浇透后多余水秒排，根系呼吸顺畅、不易黄叶烂根。',
        'Aroids climb rainforest trunks with fleshy roots that love moisture but suffocate fast in dense soil. Bark and perlite create big air pockets so excess water drains immediately.',
        'Le aracee hanno radici carnose che amano l’umidità ma soffocano nei terricci compatti. Corteccia e perlite creano tasche d’aria per uno scolo immediato.'
      ),
      avoid: t(
        '别把未发酵生树皮直接拌入土中（会发热夺氮），也不要把盆土压得死实。',
        'Never pack chunky aroid mix down hard around roots or use uncomposted fresh wood shavings.',
        'Non pressare troppo il substrato intorno alle radici ed evita trucioli di legno non compostati.'
      ),
      ingredients: [
        { ...ing.base, pct: 40 },
        { ...ing.bark, pct: 25 },
        { ...ing.perlite, pct: 25 },
        { ...ing.compost, pct: 10 },
      ],
      links: [
        lnk('plant-monstera', '', '龟背竹养护详解', 'Monstera profile', 'Scheda Monstera'),
        lnk('plant-pothos', '', '绿萝养护详解', 'Pothos profile', 'Scheda Pothos'),
        lnk('araceae-guide', '#araceae-check', '天南星科牵引与支架自查', 'Aroid support check', 'Verifica tutori aracee'),
      ],
    },
    {
      id: 'succulent',
      label: t('多肉与沙漠仙人掌颗粒土（桃蛋 / 玉露 / 芦荟 / 金琥）', 'Fast-draining succulent & desert cactus mix', 'Substrato drenante per succulente e cactus'),
      shortLabel: t('多肉与沙漠仙人掌', 'Succulents & cacti', 'Succulente e cactus'),
      plantsText: t('景天多肉、桃蛋、熊童子、玉露、芦荟、金琥、生石花', 'Echeveria, Graptopetalum, Haworthia, aloe, golden barrel, Lithops', 'Echeveria, Haworthia, aloe, cactus desertici, Lithops'),
      why: t(
        '多肉和沙漠仙人掌储水都在肥厚叶/茎里，根系最怕湿冷久停。高达 65% 的无机颗粒保证浇水后 2–4 天内干透，大幅降低夏季黑腐与化水风险。',
        'Succulents store water in thick leaves and stems, so roots rot quickly in lingering moisture. 65% inorganic grit dries rapidly and dramatically cuts collapse risk.',
        'Succulente e cactus accumulano acqua in foglie e fusti: il 65% di inerti drenanti accelera l’asciugatura e riduce drasticamente il rischio di marciume.'
      ),
      avoid: t(
        '绝对不要加蛭石或细建筑沙（细沙遇水会像水泥一样板结封死透气孔）。',
        'Never add vermiculite or fine play/builder’s sand—fine sand turns into concrete when wet.',
        'Non aggiungere mai vermiculite o sabbia fine da edilizia, che si compatta bloccando il drenaggio.'
      ),
      ingredients: [
        { ...ing.perlite, pct: 40 },
        { ...ing.base, pct: 35 },
        { ...ing.grit, pct: 25 },
      ],
      links: [
        lnk('succulent-summer', '#summer-check', '多肉度夏护理自查', 'Summer succulent check', 'Verifica estiva succulente'),
        lnk('cactus-guide', '#cactus-check', '沙漠 vs 附生仙人掌自查', 'Cactus type check', 'Verifica tipo di cactus'),
        lnk('plant-aloe', '', '芦荟养护详解', 'Aloe vera profile', 'Scheda Aloe vera'),
      ],
    },
    {
      id: 'snake',
      label: t('耐旱观叶透气土（虎皮兰 / 金钱树 / 龙血树 / 丝兰）', 'Snake plant, ZZ & drought-tolerant foliage mix', 'Substrato per Sansevieria, Zamioculcas e resistenti'),
      shortLabel: t('虎皮兰与金钱树', 'Snake & ZZ plants', 'Sansevieria e ZZ'),
      plantsText: t('虎皮兰、金钱树、巴西铁树、丝兰、球兰', 'Snake plant, ZZ plant, dracaena, yucca, hoya', 'Sansevieria, Zamioculcas, dracena, yucca, hoya'),
      why: t(
        '虎皮兰的地下根茎和金钱树的储水块茎极易在普通重土里闷烂；50% 基础土搭配 50% 透气颗粒与细树皮，兼顾直立支撑与快速回干。',
        'Snake-plant rhizomes and ZZ tubers rot easily in heavy bagged soil. A 50/50 balance of base soil to perlite and fine bark keeps heavy stems upright while drying cleanly.',
        'Rizomi di sansevieria e tuberi di Zamioculcas marciscono nei terricci pesanti. Un equilibrio 50/50 sostiene i fusti e asciuga rapidamente.'
      ),
      avoid: t(
        '换盆切忌一步换太深太大的高盆，浅盆配透气土比深大盆安全得多。',
        'Avoid overly deep oversized pots—a snug pot with airy mix is far safer than excess damp soil.',
        'Evita vasi troppo profondi o larghi: un vaso proporzionato con substrato arioso è molto più sicuro.'
      ),
      ingredients: [
        { ...ing.base, pct: 50 },
        { ...ing.perlite, pct: 35 },
        { ...ing.bark, pct: 15 },
      ],
      links: [
        lnk('plant-snake', '', '虎皮兰养护详解', 'Snake plant profile', 'Scheda Sansevieria'),
        lnk('plant-zz', '', '金钱树养护详解', 'ZZ plant profile', 'Scheda Zamioculcas'),
        lnk('snake-soft', '#snake-check', '虎皮兰软叶倒伏自查', 'Soft snake-plant check', 'Verifica sansevieria molle'),
      ],
    },
    {
      id: 'fern',
      label: t('喜湿保水透气土（波士顿蕨 / 铁线蕨 / 孔雀竹芋）', 'Moisture-retentive fern & calathea mix', 'Substrato umido ma arioso per felci e calatee'),
      shortLabel: t('蕨类与孔雀竹芋', 'Ferns & calatheas', 'Felci e calatee'),
      plantsText: t('波士顿蕨、铁线蕨、孔雀竹芋、青苹果竹芋、铜钱草土培', 'Boston fern, maidenhair fern, peacock calathea, prayer plants', 'Felci vere, calatea pavone, maranta'),
      why: t(
        '蕨类和竹芋须根细密、不耐彻底干旱，但同样怕积水烂根。椰糠/泥炭加少量蛭石锁住均匀润度，同时靠 35% 珍珠岩和细树皮防止缺氧板结。',
        'Fine fibrous fern and calathea roots hate drying completely yet still rot in mud. Coco coir plus 10% vermiculite holds even moisture while perlite and fine bark keep oxygen flowing.',
        'Le radici sottili di felci e calatee temono la siccità totale ma anche il ristagno. Cocco e 10% di vermiculite trattengono umidità uniforme mentre perlite e corteccia assicurano ossigeno.'
      ),
      avoid: t(
        '别因为喜湿就用纯泥炭不加颗粒——浇几次水后盆底会塌成死泥团导致烂心。',
        'Don’t use pure unamended peat—after a few waterings it slumps into airless sludge.',
        'Non usare torba pura senza drenanti: dopo poche annaffiature si compatta soffocando le radici.'
      ),
      ingredients: [
        { ...ing.base, pct: 55 },
        { ...ing.perlite, pct: 20 },
        { ...ing.bark, pct: 15 },
        { ...ing.vermiculite, pct: 10 },
      ],
      links: [
        lnk('calathea-care', '#calathea-check', '竹芋焦边与卷叶自查', 'Calathea crispy-edge check', 'Verifica bordi secchi calatea'),
        lnk('fern-care-guide', '#fern-check', '室内养蕨焦边自查', 'Fern frond check', 'Verifica felci'),
        lnk('plant-peacock-calathea', '', '孔雀竹芋养护详解', 'Peacock calathea profile', 'Scheda Calatea pavone'),
      ],
    },
    {
      id: 'ficus',
      label: t('客厅大盆树稳根土（琴叶榕 / 橡皮树 / 发财树 / 散尾葵 / 天堂鸟）', 'Floor-plant tree mix (Ficus, money tree, palms, Strelitzia)', 'Substrato per grandi piante (Ficus, pachira, palme, strelitzia)'),
      shortLabel: t('客厅大盆树（榕/棕榈）', 'Floor trees & palms', 'Grandi piante e palme'),
      plantsText: t('琴叶榕、橡皮树、发财树、散尾葵、袖珍椰子、天堂鸟', 'Fiddle-leaf fig, rubber plant, money tree, areca & parlour palms, bird of paradise', 'Ficus lyrata, Ficus elastica, pachira, palme, strelitzia'),
      why: t(
        '大盆深度大，底部极易长期积潮难干。25% 中颗粒树皮和 20% 珍珠岩/浮石能稳稳托住粗大木质根并加速深层回干，避免大盆烂根狂掉叶。',
        'Deep floor pots stay wet at the bottom far longer than tabletop pots. 25% medium bark and 20% perlite/pumice anchor woody roots and keep the lower half aerated.',
        'I vasi grandi da pavimento restano bagnati sul fondo molto a lungo: corteccia media e perlite/pomice ancorano le radici legnose e mantengono ariosa la metà inferiore.'
      ),
      avoid: t(
        '大盆最忌“花盆一次买大两三号”和“盆底铺鹅卵石”，请用试盆间隙计算器确认边距。',
        'Avoid jumping up multiple pot sizes at once or pouring gravel in the bottom of tall floor planters.',
        'Evita di saltare più misure di vaso in una volta e non mettere ghiaia sul fondo dei vasi grandi.'
      ),
      ingredients: [
        { ...ing.base, pct: 50 },
        { ...ing.bark, pct: 25 },
        { ...ing.perlite, pct: 20 },
        { ...ing.compost, pct: 5 },
      ],
      links: [
        lnk('large-plant-guide', '#space-fit', '客厅大盆空间适配计算器', 'Large floor-plant calculator', 'Calcolatore spazio grandi piante'),
        lnk('fiddle-leaf-fig-care', '#fiddle-check', '琴叶榕掉叶排查自查', 'Fiddle-leaf fig drop check', 'Verifica caduta foglie Ficus'),
        lnk('plant-fortune', '', '发财树养护详解（猫狗安全）', 'Money tree profile (pet-safe)', 'Scheda Pachira (sicura)'),
      ],
    },
    {
      id: 'orchid',
      label: t('附生兰花无土配方（蝴蝶兰 / 石斛兰）', 'Epiphytic orchid bark mix (Phalaenopsis, Dendrobium)', 'Substrato per orchidee epifite (Phalaenopsis, Dendrobium)'),
      shortLabel: t('蝴蝶兰等附生兰花', 'Epiphytic orchids', 'Orchidee epifite'),
      plantsText: t('蝴蝶兰、石斛兰及常见附生洋兰', 'Moth orchids (Phalaenopsis), Dendrobium & epiphytic orchids', 'Phalaenopsis, Dendrobium e orchidee epifite'),
      why: t(
        '蝴蝶兰和石斛兰天生抓附在热带树皮上，根外覆海绵状根被（Velamen），必须完全无土。松树皮主导透气，少量水苔微调保水，粗颗粒和炭粒保持清冽不酸败。',
        'Phalaenopsis and Dendrobium cling to tree bark in nature with spongy aerial roots. A completely soil-free mix of pine bark, light sphagnum, and chunky perlite/charcoal lets roots breathe.',
        'Phalaenopsis e Dendrobium vivono aggrappate ai rami con radici aeree spugnose. Corteccia di pino, poco sfagno e perlite/carbone senza terra lasciano respirare le radici.'
      ),
      avoid: t(
        '绝对不能用普通营养土或泥炭栽蝴蝶兰，一周内就会把肉质气生根闷烂！水苔也别塞太紧。',
        'Never pot epiphytic orchids in regular potting soil, and never pack sphagnum moss tightly into the centre.',
        'Non usare mai terriccio comune per orchidee epifite e non comprimere lo sfagno al centro del vaso.'
      ),
      ingredients: [
        { ...ing.bark, pct: 65 },
        { ...ing.moss, pct: 20 },
        { ...ing.charcoal, pct: 15 },
      ],
      links: [
        lnk('phalaenopsis-care', '#phalaenopsis-check', '蝴蝶兰花后护根与换盆自查', 'Post-bloom orchid check', 'Verifica radici Phalaenopsis'),
        lnk('plant-phalaenopsis', '', '蝴蝶兰养护详解', 'Moth orchid profile', 'Scheda Phalaenopsis'),
        lnk('orchid-buds', '#orchid-buds-check', '蝴蝶兰掉花苞交互自查', 'Orchid bud-blast check', 'Verifica boccioli orchidea'),
      ],
    },
    {
      id: 'general',
      label: t('通用室内观叶入门土（吊兰 / 椒草 / 常春藤 / 茉莉 / 栀子）', 'All-purpose indoor foliage mix (Spider plant, peperomia, ivy)', 'Substrato universale migliorato (Falangio, peperomia, edera)'),
      shortLabel: t('通用室内观叶入门土', 'All-purpose foliage', 'Universale da interno'),
      plantsText: t('吊兰、西瓜皮椒草、常春藤、栀子、茉莉、多数普通观叶', 'Spider plant, peperomia, English ivy, gardenia, jasmine & everyday houseplants', 'Falangio, peperomia, edera, gardenia, gelsomino e piante comuni'),
      why: t(
        '把普通袋装营养土升级成真正适合室内散射光环境的“万金油”：60% 基础土搭配 25% 珍珠岩和 15% 细树皮，干湿分明、新手极难浇死。',
        'An upgraded everyday indoor blend: 60% quality potting mix lightened with 25% perlite and 15% fine bark drains evenly without drying out overnight.',
        'La versione migliorata del terriccio quotidiano: 60% base alleggerita con 25% perlite e 15% corteccia fine per asciugare in modo uniforme senza ristagni.'
      ),
      avoid: t(
        '别把这配方直接套用在沙漠多肉或蝴蝶兰上——这两类需要更高颗粒或纯树皮。',
        'Don’t use this universal blend for desert cacti or epiphytic orchids—switch to their dedicated presets above.',
        'Non usare questa formula universale per cactus desertici o orchidee epifite: scegli i preset dedicati.'
      ),
      ingredients: [
        { ...ing.base, pct: 60 },
        { ...ing.perlite, pct: 25 },
        { ...ing.bark, pct: 15 },
      ],
      links: [
        lnk('repotting-guide', '#soil-volume', '圆台花盆用土量计算器', 'Tapered-pot soil volume calculator', 'Calcolatore volume vaso'),
        lnk('plant-spider', '', '吊兰养护详解（猫狗安全）', 'Spider plant profile (pet-safe)', 'Scheda Falangio (sicura)'),
        lnk('plant-watermelon-peperomia', '', '西瓜皮椒草养护详解', 'Peperomia profile', 'Scheda Peperomia'),
      ],
    },
    {
      id: 'cutting',
      label: t('扦插发根与小苗缓苗介质（绿萝 / 龟背竹 / 吊兰 / 椒草插穗）', 'Propagation & rooting mix (Stem cuttings & baby offsets)', 'Substrato per talee e radicazione (Talee e germogli)'),
      shortLabel: t('扦插发根专用介质', 'Propagation & cuttings', 'Talee e radicazione'),
      plantsText: t('水插转土苗、茎节土插、吊兰走茎小苗、嫩枝扦插', 'Water-to-soil transfers, stem-node cuttings, spiderettes', 'Passaggio da acqua a terra, talee da nodo, piccole piante'),
      why: t(
        '刚剪下的切口和嫩白水根极怕浓肥烧根与厌氧黑茎。1:1 的脱盐椰糠与珍珠岩纯净无肥、含氧量高，保湿而不积水，大幅提高生根成活率。',
        'Fresh cutting ends and delicate water roots rot quickly in rich, soggy soil. Equal parts clean coco coir and perlite provide sterile moisture and high oxygen with zero fertiliser burn.',
        'I tagli freschi e le radici da acqua marciscono facilmente nel terriccio ricco e pesante. Parti uguali di cocco lavato e perlite offrono umidità pulita e tanto ossigeno senza bruciature.'
      ),
      avoid: t(
        '生根期切勿拌入缓释肥、鸡粪肥或浇浓液肥，等长出 2 片稳健新叶后再换正常配土。',
        'Skip slow-release pellets and fertiliser until roots establish and 2 healthy new leaves open.',
        'Evita concimi o granuli a lento rilascio finché le radici si consolidano e spuntano 2 nuove foglie.'
      ),
      ingredients: [
        { ...ing.base, pct: 50 },
        { ...ing.perlite, pct: 50 },
      ],
      links: [
        lnk('propagation-guide', '#propagation-check', '扦插与分株进度自查', 'Propagation progress check', 'Verifica propagazione e talee'),
        lnk('pothos-rescue', '', '烂根重插与水转土指南', 'Re-rooting rescue guide', 'Guida al recupero per talea'),
      ],
    },
  ];

  const payload = {
    presets,
    labels: {
      totalFmt: t(
        '目标总配土量：{vol} L（约 {cups} 杯 240 ml 量杯 / {bottles} 瓶 500 ml 矿泉水瓶）',
        'Total batch: {vol} L (about {cups} US cups / {quarts} US quarts)',
        'Totale substrato: {vol} L (circa {cups} tazze da 240 ml)'
      ),
      climateNotes: {
        balanced: t('标准室内配比（未额外偏移）', 'Standard indoor ratio', 'Proporzione indoor standard'),
        humid: t('已为潮湿/暗房/手重浇水自动加 +10% 透气排水比例', 'Adjusted +10% drainage for dim/humid rooms or frequent watering', 'Regolato +10% drenaggio per stanze umide/poca luce'),
        dry: t('已为干燥暖气房/陶盆自动加 +10% 保水缓冲比例', 'Adjusted +10% moisture retention for dry rooms or terracotta pots', 'Regolato +10% ritenzione idrica per aria secca o terracotta'),
      },
      amountFmt: t('{l} L（约 {cups} 杯）', '{l} L (~{cups} cups)', '{l} L (~{cups} tazze)'),
      whyTitle: t('为什么这样配土？', 'Why this blend works', 'Perché funziona questa miscela'),
      avoidTitle: t('配土避坑提醒', 'Avoid this mistake', 'Errore da evitare'),
      linksTitle: t('配套计算器与植物档案：', 'Related calculators & plant guides:', 'Calcolatori e schede collegate:'),
      copiedList: t('已复制配土购物与混合清单', 'Mixing recipe copied to clipboard', 'Ricetta copiata negli appunti'),
      copiedLink: t('已复制当前配方分享链接', 'Recipe link copied', 'Link ricetta copiato'),
      pngDone: t('已生成并下载 4:5 配土配方分享图 (.png)', 'Saved 4:5 potting mix card (.png)', 'Scheda substrato salvata (.png)'),
      pngEyebrow: t('室内植物配土配方卡', 'POTTING MIX RECIPE CARD', 'RICETTA SUBSTRATO'),
      pngFooter: t('免费三语室内植物配土工具 · 8 套科属配方按湿度微调', 'Free trilingual potting mix generator · 8 recipes by humidity', 'Generatore gratuito ricette substrato · 8 formule'),
      listHeader: t('【室内植物配土清单】', 'Houseplant Potting Mix Recipe', 'Ricetta substrato piante da interno'),
      statusFmt: t('{name} · 总量 {vol} L · {note}', '{name} · {vol} L · {note}', '{name} · {vol} L · {note}'),
      batchTitle: t('多盆换盆统一采购清单（共 {pots} 盆 · 合计 {vol} L / ~{quarts} 夸脱）', 'Multi-pot shopping list ({pots} pots · {vol} L / ~{quarts} qt total)', 'Lista acquisti multi-vaso ({pots} vasi · {vol} L / ~{quarts} qt totali)'),
      batchLead: t('合并你计划一起换盆的多种植物配土用量，去花市或网购一次买齐不浪费：', 'Combined material totals across every pot in your repotting batch—buy the right bag sizes in one trip:', 'Totali combinati per tutti i vasi che vuoi rinvasare insieme: acquista i sacchi giusti in una sola volta:'),
      batchAdded: t('已将「{name} ({vol} L)」加入下方多盆采购清单', 'Added “{name} ({vol} L)” to the multi-pot shopping list below', 'Aggiunto “{name} ({vol} L)” alla lista multi-vaso qui sotto'),
      batchCopy: t('复制合并采购单', 'Copy combined shopping list', 'Copia lista acquisti'),
      batchCopied: t('已复制多盆合并采购清单', 'Combined shopping list copied', 'Lista acquisti combinata copiata'),
      batchClear: t('清空清单', 'Clear batch', 'Svuota lista'),
      batchPrint: t('打印采购单', 'Print shopping list', 'Stampa lista'),
      batchRemove: t('移除', 'Remove', 'Rimuovi'),
      batchHeader: t('【多盆换盆基质合并采购单】', 'Multi-Pot Potting Mix Shopping List', 'Lista acquisti substrati multi-vaso'),
      batchCats: {
        base: t('基础保水土（泥炭土 / 椰糠 / 通用营养土）', 'Base soil (Peat-free potting mix / coco coir)', 'Substrato base (Terriccio / fibra di cocco)'),
        drain: t('轻质透气颗粒（珍珠岩 / 浮石）', 'Aeration grit (Perlite / pumice)', 'Materiale drenante (Perlite / pomice)'),
        bark: t('粗结构树皮（发酵松树皮 / 兰花树皮 / 椰壳块）', 'Chunky bark (Orchid / pine bark / coco husks)', 'Corteccia (Corteccia di pino / chip di cocco)'),
        grit: t('无机粗颗粒（火山岩 / 麦饭石 / 粗河沙）', 'Mineral grit (Coarse sand / volcanic pumice / grit)', 'Inerti minerali (Sabbia grossa / lapillo / quarzo)'),
        compost: t('缓释有机改良（蚯蚓粪 / 腐叶土）', 'Organic amendment (Worm castings / compost)', 'Ammendante organico (Humus di lombrico / compost)'),
      },
    },
  };

  const presetOptions = presets
    .map((p, idx) => `<option value="${p.id}"${idx === 0 ? ' selected' : ''}>${esc(p.label)}</option>`)
    .join('');

  const potOptions = [
    ['custom', t('手动输入总升数（默认 5 L）', 'Custom total litres (default 5 L)', 'Inserisci litri manualmente (5 L)')],
    ['0.7', t('10 cm 桌面小盆（约 0.7 L）', '10 cm / 4 in small pot (~0.7 L)', 'Vaso 10 cm (~0,7 L)')],
    ['1.1', t('12 cm 标准小盆（约 1.1 L）', '12 cm / 5 in pot (~1.1 L)', 'Vaso 12 cm (~1,1 L)')],
    ['2', t('15 cm 常见中盆（约 2.0 L）', '15 cm / 6 in standard pot (~2.0 L)', 'Vaso 15 cm (~2,0 L)')],
    ['3.5', t('18 cm 进阶中盆（约 3.5 L）', '18 cm / 7 in medium pot (~3.5 L)', 'Vaso 18 cm (~3,5 L)')],
    ['6', t('22 cm 较大盆栽（约 6.0 L）', '22 cm / 9 in large pot (~6.0 L)', 'Vaso 22 cm (~6,0 L)')],
    ['12', t('28 cm 客厅大盆（约 12.0 L）', '28 cm / 11 in floor pot (~12.0 L)', 'Vaso 28 cm da terra (~12,0 L)')],
    ['22', t('35 cm 特大落地盆（约 22.0 L）', '35 cm / 14 in XL floor pot (~22.0 L)', 'Vaso 35 cm grande (~22,0 L)')],
  ]
    .map(([v, label], idx) => `<option value="${v}"${idx === 0 ? ' selected' : ''}>${esc(label)}</option>`)
    .join('');

  const tableRows = presets
    .map((p) => {
      const ratioStr = p.ingredients.map((item) => `${item.pct}% ${item.name.split('（')[0].split(' (')[0]}`).join(' + ');
      return `<tr>
        <th scope="row">${esc(p.shortLabel)}</th>
        <td>${esc(ratioStr)}</td>
        <td>${esc(p.plantsText)}</td>
      </tr>`;
    })
    .join('\n');

  const faqs = soilMixFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '不同室内植物对“保水”和“透气”的要求天差地别。选择植物品类、花盆尺寸（或直接输入目标升数）以及你家房间通风湿度，立刻换算出每种基质的精准升数与家用杯数，并附本地替代材料与一键复制购物单。',
      'Different houseplants need completely different air-to-water ratios. Pick a plant group, pot size (or exact litres), and your room humidity/watering style to generate exact litres and household cup measurements, local ingredient swaps, and a copyable mixing list.',
      'Ogni pianta da interno richiede un diverso equilibrio tra aria e acqua. Scegli il gruppo di piante, la misura del vaso (o i litri esatti) e il clima di casa per ottenere litri, tazze, alternative locali e una lista copiabile.'
    )
  )}</p>
<form id="sm-form" class="wl-controls" aria-label="${esc(t('配置室内植物配土配方', 'Configure potting mix recipe', 'Configura ricetta substrato'))}">
  <div class="wl-grid-inputs">
    <label for="sm-preset">${esc(t('1. 植物品类预设（8 套配方）', '1. Plant group recipe (8 presets)', '1. Tipo di pianta (8 ricette)'))}
      <select id="sm-preset">${presetOptions}</select>
    </label>
    <label for="sm-pot">${esc(t('2. 按常见花盆直径快选（可选）', '2. Quick pot-size preset (optional)', '2. Misura vaso rapida (opzionale)'))}
      <select id="sm-pot">${potOptions}</select>
    </label>
    <label for="sm-volume">${esc(t('3. 目标总配土量（升 L）', '3. Total mix volume (litres)', '3. Volume totale (litri)'))}
      <input id="sm-volume" type="number" min="0.5" max="100" step="0.5" value="5" required>
    </label>
    <label for="sm-climate">${esc(t('4. 房间湿度与浇水习惯微调', '4. Room climate & watering adjustment', '4. Clima stanza e abitudini'))}
      <select id="sm-climate">
        <option value="balanced" selected>${esc(t('常规室内通风（标准配比）', 'Balanced indoor room (standard ratio)', 'Stanza equilibrata (formula standard)'))}</option>
        <option value="humid">${esc(t('偏暗 / 潮湿 / 爱多浇水（+10% 透气颗粒）', 'Dim, humid or heavy-handed waterer (+10% drainage)', 'Umido, poca luce o mano pesante (+10% drenante)'))}</option>
        <option value="dry">${esc(t('干燥暖气房 / 陶盆 / 常忘浇水（+10% 保水）', 'Dry heated room or terracotta pot (+10% moisture)', 'Aria secca o vaso in terracotta (+10% ritenzione)'))}</option>
      </select>
    </label>
  </div>
  <div class="wl-actions">
    <output id="sm-status" aria-live="polite">${esc(
      t('已按 5 L 天南星科标准配比换算，随时调整上方条件实时更新。', 'Calculated for 5 L chunky aroid mix—adjust any field above to recalculate.', 'Calcolato per 5 L di substrato per aracee: modifica i campi sopra per aggiornare.')
    )}</output>
    <div class="wl-action-btns">
      <button type="button" id="sm-add-batch" class="pet-swap-btn">${esc(t('+ 加入多盆采购单', '+ Add to shopping list', '+ Aggiungi a lista acquisti'))}</button>
      <button type="button" id="sm-png" class="pet-swap-btn">${esc(t('保存配方图 (.png)', 'Save recipe card (.png)', 'Salva scheda (.png)'))}</button>
      <button type="button" class="pet-swap-btn" data-print-sheet="1">${esc(t('打印配方单', 'Print sheet', 'Stampa scheda'))}</button>
      <button type="button" id="sm-copy-list" class="pet-swap-btn">${esc(t('复制配土清单', 'Copy mixing list', 'Copia lista ingredienti'))}</button>
      <button type="button" id="sm-copy-link" class="pet-swap-btn">${esc(t('复制配方链接', 'Copy recipe link', 'Copia link ricetta'))}</button>
      <button type="button" id="sm-reset" class="clear-query" hidden>${esc(t('恢复默认', 'Reset', 'Ripristina'))}</button>
    </div>
    <span id="sm-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section id="sm-result" class="cal-spotlight" data-preset="aroid" aria-live="polite">
  <h2>${esc(presets[0].label)}</h2>
  <p>${esc(presets[0].why)}</p>
</section>
<section id="sm-batch" class="cal-spotlight sm-batch" hidden aria-live="polite"></section>
<section class="hub-section" id="sm-table-section">
  <h2>${esc(t('8 大室内植物标准配土比例速查表', 'All 8 standard houseplant potting mix ratios', 'Tutte le 8 proporzioni standard per piante da interno'))}</h2>
  <p>${esc(
    t(
      '不知道准确新盆需要几升土？先用我们的「换盆用土量估算器」减去旧根团体积，再把算出的升数填进上方即可。',
      'Need to know how many litres your tapered pot actually holds after subtracting the old root ball? Calculate exact volume first, then plug that litre number in above.',
      'Vuoi sapere quanti litri esatti servono sottraendo la zolla esistente? Usa prima il calcolatore del volume del vaso e inserisci qui il risultato.'
    )
  )} <a href="${url('repotting-guide')}#soil-volume">${esc(t('打开换盆用土量估算器 →', 'Open tapered-pot volume calculator →', 'Apri calcolatore volume vaso →'))}</a></p>
  <div class="table-scroll">
    <table class="cal-table sm-table">
      <thead>
        <tr>
          <th scope="col">${esc(t('植物类别', 'Plant group', 'Gruppo piante'))}</th>
          <th scope="col">${esc(t('标准体积比例', 'Standard volume ratio', 'Proporzione in volume'))}</th>
          <th scope="col">${esc(t('代表植物', 'Best for', 'Ideale per'))}</th>
        </tr>
      </thead>
      <tbody>
${tableRows}
      </tbody>
    </table>
  </div>
</section>
<section class="hub-section hub-note" id="sm-more-tools">
  <h2>${esc(t('换盆配套工具', 'Companion repotting tools', 'Strumenti collegati al rinvaso'))}</h2>
  <p><a href="${url('repotting-guide')}#pot-fit">${esc(t('换盆试盆间隙计算器 →', 'Repotting pot-fit check →', 'Verifica misura vaso →'))}</a> · <a href="${url('repotting-guide')}#soil-volume">${esc(t('圆台花盆用土升数计算器 →', 'Tapered-pot volume calculator →', 'Calcolatore volume vaso →'))}</a> · <a href="${url('calendar')}">${esc(t('查看几月最适合换盆 →', 'Check best repotting months →', 'Controlla i mesi per rinvasare →'))}</a> · <a href="${url('tools')}">${esc(t('全部免费工具箱 →', 'All free plant tools →', 'Tutti gli strumenti gratuiti →'))}</a></p>
</section>
<section class="faq-section" id="sm-faq">
  <h2>${esc(t('室内配土常见问题', 'Potting mix FAQ', 'Domande frequenti sul terriccio'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="soil-mix-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>
<script defer src="js/share-card.js"></script>
<script defer src="js/soil-mix.js"></script>`;
}
