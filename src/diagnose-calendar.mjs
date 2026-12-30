const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/* ============================================================================
 * 1. Trilingual Interactive Symptom & Pest Diagnosis Wizard
 * ========================================================================== */

export function diagnoseFaqs(i) {
  const rows = [
    [
      '植物黄叶或打蔫时，为什么不能先急着浇水？',
      '缺水和烂根都会让叶片发黄、变软下垂——因为腐烂的根同样吸不到水。浇水前先掂一下盆重并把手指或干木签探入土下 3–5 厘米：如果深层仍湿重却打蔫，立刻浇水只会把最后一点透气孔堵死，加速烂根。',
      'Why shouldn’t I water immediately when leaves turn yellow or droop?',
      'Both underwatering and root rot cause wilting and yellow leaves because damaged roots cannot pull water up either. Always lift the pot and check 3–5 cm below the surface first: watering a still-wet, heavy pot cuts off oxygen and speeds up rot.',
      'Perché non conviene annaffiare subito quando le foglie ingialliscono o si afflosciano?',
      'Sia la sete sia il marciume radicale fanno afflosciare e ingiallire le foglie, perché le radici danneggiate non assorbono più acqua. Solleva sempre il vaso e controlla a 3–5 cm di profondità: bagnare un terriccio ancora umido soffoca le radici e peggiora il marciume.',
    ],
    [
      '怎么在不伤植物的前提下分辨“缺水”和“烂根”？',
      '先做 30 秒盆底检查：把花盆从套盆里拿出来，闻一下排水孔有没有酸腐臭味，摸一下排水孔处的土是发凉湿黏还是轻干松散。再对比叶片位置——干透缺水通常整体变轻、叶片薄而微卷，浇透 4–12 小时就能回挺；烂根常伴随盆重、基部发黑软塌或底叶成批变黄。',
      'How can I tell root rot apart from underwatering without hurting the plant?',
      'Lift the inner pot out of its cachepot, smell the drainage holes for a sour odour, and feel whether the mix at the bottom is cold and soggy or light and dry. Underwatered plants feel light and perk up within 4–12 hours of a thorough soak; root rot stays heavy with soft, darkened stems or spreading yellow lower leaves.',
      'Come distinguere il marciume radicale dalla sete senza danneggiare la pianta?',
      'Estrai il vaso interno dal coprivaso, annusa i fori di drenaggio per escludere odori acidi e verifica se il fondo è pesante e bagnato oppure leggero e asciutto. Le piante assetate si riprendono in 4–12 ore dopo una buona annaffiatura; con marciume il vaso resta pesante e la base tende a scurirsi o rammollirsi.',
    ],
    [
      '叶片上的小白点、白絮或土面发白，怎么区分虫害、水垢和霉菌？',
      '分三步判断：① 用白纸垫在叶下轻拍叶片，纸上出现会爬的细小红褐点多为红蜘蛛，细长快速爬行加银白斑痕多为蓟马；② 叶腋或根颈出现黏手白棉絮多为粉蚧；③ 陶盆沿的硬白圈多为水垢/肥盐，潮湿土面落叶上的灰白绒毛多为腐生霉菌，清理枯叶并通风控湿即可。',
      'How do I tell spider mites, thrips, mealybugs, mineral salts, and soil mould apart?',
      'Use three quick clues: (1) tap a leaf over white paper—tiny moving dots point to spider mites, slender fast specks with silvery streaks point to thrips; (2) sticky cottony tufts in leaf joints point to mealybugs; (3) hard rings on terracotta rims are mineral/fertiliser salts, while fuzzy grey-white threads on damp soil are harmless saprophytic mould showing the surface stays wet too long.',
      'Come distinguere ragnetto rosso, tripidi, cocciniglia, calcare e muffa del terriccio?',
      'Usa tre indizi rapidi: (1) picchietta una foglia su carta bianca: puntini mobili indicano ragnetto rosso, insetti sottili con strie argentate indicano tripidi; (2) ciuffi cotonosi appiccicosi alle ascelle indicano cocciniglia; (3) anelli duri sul bordo del vaso sono sali minerali, mentre una peluria chiara sul terriccio umido è muffa da ristagno d’umidità.',
    ],
    [
      '植物状态不好时，应该立刻施肥或马上换大盆吗？',
      '都不要。植物在烂根、冻伤、失水或刚换环境的应激期，根毛几乎无法吸收浓肥，此时追肥只会加重盐害烧根；盲目换大盆则会增加周围吸不干的湿土，拖慢恢复。先纠正浇水、光照或隔离虫害，等长出稳健新叶后再按需施肥或换盆。',
      'Should I fertilise or repot a struggling houseplant right away?',
      'No—pause both. Stressed or damaged roots cannot absorb fertiliser salts and burn easily, while upsizing into a bigger pot surrounds weak roots with excess damp soil. Fix moisture, light, or pests first, and wait for steady new growth before feeding or repotting (unless emergency root-rot trimming is needed).',
      'Conviene concimare o rinvasare subito una pianta in sofferenza?',
      'No, sospendi entrambi. Le radici stressate o danneggiate si bruciano facilmente con il concime, e un vaso più grande lascia troppo terriccio bagnato intorno alle radici deboli. Correggi prima luce, acqua o parassiti e attendi nuovi germogli sani prima di concimare o rinvasare (salvo tagli d’emergenza per marciume).',
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function diagnoseFaqJsonLd(i, canonical) {
  const items = diagnoseFaqs(i);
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

export function renderDiagnoseHub(i, url, t) {
  const link = (slug, hash, zh, en, it) => ({
    href: `${url(slug)}${hash || ''}`,
    label: t(zh, en, it),
  });

  const groups = [
    ['any', t('通用观叶 / 不确定科属', 'General foliage / not sure', 'Pianta da foglia / non so')],
    ['aroid', t('绿萝 / 龟背竹 / 天南星科', 'Pothos, Monstera & aroids', 'Pothos, Monstera e aracee')],
    ['succulent', t('多肉 / 仙人掌 / 虎皮兰 / 金钱树', 'Succulents, cacti, snake & ZZ plants', 'Succulente, cactus, sansevieria e ZZ')],
    ['orchid', t('蝴蝶兰 / 兰花 / 球根花', 'Orchids & flowering bulbs', 'Orchidee e bulbi da fiore')],
    ['fern', t('蕨类 / 竹芋 / 空气凤梨（喜湿薄叶）', 'Ferns, calatheas & air plants', 'Felci, calatee e Tillandsia')],
    ['palm', t('琴叶榕 / 橡皮树 / 发财树 / 客厅大盆', 'Fiddle-leaf fig, rubber tree & floor plants', 'Ficus, pachira e grandi piante')],
    ['water', t('水培绿萝 / 富贵竹 / 睡莲水生', 'Hydroponic jars, lucky bamboo & aquatic', 'Idrocoltura, lucky bamboo e acquatiche')],
  ];

  const symptoms = [
    ['yellow', t('叶片发黄（底叶或成片变黄）', 'Yellowing leaves (lower or widespread)', 'Foglie gialle (basali o diffuse)')],
    ['brown', t('叶尖焦枯 / 褐边 / 晒斑', 'Crispy brown tips, edges or scorch spots', 'Punte secche, bordi bruni o scottature')],
    ['droop', t('整体蔫软 / 卷叶 / 叶片倒伏', 'Drooping, curling or limp stems', 'Foglie flosce, arricciate o piegate')],
    ['mushy', t('透明化水 / 茎基发软发黑 / 烂根', 'Translucent, mushy base or root rot', 'Foglie traslucide, base molle o marciume')],
    ['pests', t('小白点 / 细网 / 白棉絮 / 小黑飞 / 介壳', 'White specks, webs, sticky fluff, gnats or scale', 'Puntini bianchi, ragnatele, cotone o sciaridi')],
    ['crust', t('土面发白 / 盆沿白霜 / 长绒毛', 'White crust, fuzz or grains on soil/rim', 'Patina bianca, muffa o granuli sul terriccio')],
    ['drop', t('大量掉叶 / 花苞没开就掉', 'Sudden leaf drop or unopened bud blast', 'Caduta improvvisa di foglie o boccioli')],
    ['stretch', t('徒长拉长 / 新叶变小 / 不开背不开花', 'Stretching stems, small new leaves, no splits/blooms', 'Fusti allungati, foglie piccole, niente fiori')],
  ];

  const soils = [
    ['unsure', t('还没摸深层盆土或提盆掂重', 'Haven’t checked deep mix or pot weight yet', 'Non ho ancora controllato il terriccio in profondità')],
    ['wet', t('深层仍潮湿偏重 / 托盘常有水', 'Deep mix still damp/heavy or saucer stays wet', 'Terriccio ancora umido/pesante o sottovaso bagnato')],
    ['dry', t('上下都已干透、提盆很轻', 'Dry top-to-bottom and pot feels clearly light', 'Asciutto fino in fondo e vaso leggero')],
    ['env', t('近期刚换盆、挪位、吹冷热风或晒强光', 'Recently moved, repotted, draughty or sun-changed', 'Spostata, rinvasata o esposta a correnti/sole')],
    ['waterjar', t('水培瓶水发浑 / 绿膜 / 有异味', 'Hydroponic water cloudy, green or smelly', 'Acqua in idrocoltura torbida, verde o con odore')],
  ];

  const causes = {
    overwater_rot: {
      title: t('浇水过频或排水不畅导致闷根 / 烂根', 'Overwatering or soggy root zone (early root rot)', 'Eccesso d’acqua o ristagno radicale (inizio marciume)'),
      summary: t(
        '深层盆土长期潮湿偏重会挤出根系需要的空气，烂根同样吸不到水，因此叶片会发黄、发软甚至成片脱落。',
        'Constantly damp, heavy mix starves roots of oxygen. Damaged roots stop pulling water upward, causing yellowing, softness, and leaf drop.',
        'Un terriccio sempre umido e pesante priva le radici di ossigeno: danneggiate, non assorbono più acqua e le foglie ingialliscono o cadono.'
      ),
      check: t(
        '脱出套盆闻排水孔是否有酸腐味，轻捏茎基与排水孔处根系：健康根坚实浅白/浅褐，烂根发黑空瘪、表皮一捋就滑脱。',
        'Lift the inner pot out of its cachepot, smell the drain holes for sourness, and check visible roots: firm pale roots are healthy; mushy dark roots whose outer skin slips off are rotted.',
        'Estrai il vaso dal coprivaso, annusa i fori di drenaggio e tasta le radici: quelle sane sono sode, mentre quelle marce sono scure, molli e si sfaldano.'
      ),
      avoid: t(
        '千万不要再补水、不要施肥，也不要在没排查烂根前盲目换更大的花盆。',
        'Do not water again, do not fertilise, and do not upsize into a larger pot while roots are wet.',
        'Non aggiungere acqua, non concimare e non passare a un vaso più grande finché le radici sono compromesse.'
      ),
      links: [
        link('pothos-yellow', '#pothos-check', '绿萝/观叶黄叶交互排查', 'Yellow-leaf interactive check', 'Verifica guidata foglie gialle'),
        link('pothos-rescue', '', '烂根留根与重插抢救指南', 'Root-rot rescue & re-rooting guide', 'Guida al recupero dal marciume'),
        link('watering-guide', '#waterLog', '记录盆土干湿周期', 'Track drying cadence in Watering Log', 'Registra il ciclo nel diario annaffiature'),
      ],
    },
    underwater_dry: {
      title: t('根团深层缺水或旧土板结不吸水（浇穿流）', 'Deep dehydration or hydrophobic compacted mix', 'Disidratazione profonda o terriccio compatto idrofobo'),
      summary: t(
        '盆很轻且深层干透，或者旧泥炭土干透收缩后水直接沿盆壁缝隙流走，根团中心其实根本没喝到水。',
        'The pot is genuinely dry—or old peat mix has shrunk away from the rim so water channels straight down the edges without wetting the inner root ball.',
        'Il vaso è molto leggero oppure il terriccio secco si è ritirato lungo i bordi facendo scorrere l’acqua fuori senza bagnare la zolla centrale.'
      ),
      check: t(
        '提盆掂重后拿到水槽分 2–3 次慢浇（或浸盆 15 分钟再彻底沥干），4–12 小时后看嫩叶是否重新挺立。',
        'Weigh the pot by hand, then water slowly in 2–3 passes at the sink (or bottom-soak 15 minutes and drain fully). Check after 4–12 hours whether leaves perk back up.',
        'Valuta il peso, poi bagna lentamente in 2–3 riprese nel lavello (o per immersione 15 minuti lasciando scolare bene). Controlla dopo 4–12 ore se le foglie tornano turgide.'
      ),
      avoid: t(
        '别一次狂倒水后把盆泡在托盘积水里过夜，也不要在干蔫期直接灌浓肥。',
        'Do not leave the pot sitting in saucer runoff overnight, and never feed bone-dry roots.',
        'Non lasciare il vaso in ammollo nel sottovaso tutta la notte e non concimare a terriccio secco.'
      ),
      links: [
        link('watering-guide', '#waterLog', '科学浇透与盆重判断指南', 'Watering by weight & moisture guide', 'Guida a peso del vaso e annaffiature'),
        link('repotting-guide', '#pot-fit', '核对是否根满板结需换盆', 'Check root-bound pot fit', 'Verifica se il vaso è stretto'),
      ],
    },
    check_soil_first: {
      title: t('先做 30 秒盆重与深层湿度检测（避免误判）', 'Check deep soil moisture & pot weight first', 'Controlla prima umidità profonda e peso del vaso'),
      summary: t(
        '单看叶面发黄或打蔫无法分辨“旱”与“涝”。土表看起来发白发干，但盆底可能还蓄着水，必须先拿到真实干湿信号。',
        'Surface soil dries fast while the lower root zone can still be soaking wet. Checking deep moisture first prevents the #1 houseplant mistake.',
        'La superficie può sembrare asciutta mentre il fondo del vaso resta bagnato. Verificare in profondità evita l’errore più comune.'
      ),
      check: t(
        '把干净木筷或手指探入土下 4–5 厘米停留 5 秒：拔出带湿泥发凉说明盆内还湿；干爽无泥且提盆明显轻飘才该浇水。',
        'Push a clean wooden skewer or finger 4–5 cm down for 5 seconds: cool damp crumbs mean wait; clean dry wood plus a light pot means it is ready for water.',
        'Inserisci uno stecco di legno o un dito per 4–5 cm: se esce umido e fresco attendi; se esce asciutto e il vaso è leggero è il momento di bagnare.'
      ),
      avoid: t(
        '不要按“每周固定一天”机械浇水，也不要把状态不明的盆先追肥再说。',
        'Skip rigid calendar-day watering and hold off fertiliser until you confirm root moisture.',
        'Evita di bagnare a giorni fissi senza controllare e sospendi il concime finché non verifichi le radici.'
      ),
      links: [
        link('watering-guide', '#waterLog', '浇水判断指南与记录本', 'Watering guide & per-pot log', 'Guida annaffiature e diario'),
        link('pothos-yellow', '#pothos-check', '黄叶三步交互排查', 'Yellow-leaf decision check', 'Verifica guidata foglie gialle'),
      ],
    },
    succulent_rot: {
      title: t('储水植物基部软腐 / 化水（多肉与虎皮兰高危）', 'Succulent or snake-plant stem/base rot', 'Marciume basale di succulente o sansevieria'),
      summary: t(
        '厚叶变透明像果冻、叶脚发软发黑或一碰脱落，说明盆土闷湿或高温淋雨已引发组织腐烂，普通晾土已不够。',
        'Jelly-like translucent leaves or a mushy, darkened leaf base signals active tissue collapse from lingering moisture or stuffy heat.',
        'Foglie traslucide tipo gelatina o basi molli e scure indicano marciume attivo dovuto a umidità prolungata o caldo chiuso.'
      ),
      check: t(
        '移出托盘放到明亮通风处，轻摸茎干和叶心是否仍硬实发绿；拍下病健交界处，24 小时内观察透明化水是否继续向上蔓延。',
        'Move into bright airflow, gently feel whether the centre and upper stem remain firm green, and photograph the border to see if rot spreads within 24 hours.',
        'Sposta in zona luminosa e ventilata, controlla se il centro e il fusto alto restano sodi e fotografa il margine per verificare l’evoluzione in 24 ore.'
      ),
      avoid: t(
        '立刻停水停喷雾；不要把带病叶片混进健康叶插盘；生石花等无茎多肉不要切顶。',
        'Stop all watering and misting immediately; keep suspect leaves out of healthy propagation trays; never behead stemless types like Lithops.',
        'Sospendi subito acqua e nebulizzazioni; non mettere foglie sospette nei vassoi sani; non tagliare la cima a specie senza fusto come i Lithops.'
      ),
      links: [
        link('succulent-collapse', '#succulent-check', '多肉化水：观察还是切顶自查', 'Translucent succulent decision check', 'Verifica succulenta traslucida'),
        link('snake-soft', '#snake-check', '虎皮兰软叶倒伏自查', 'Soft snake-plant leaf check', 'Verifica foglie molli sansevieria'),
        link('succulent-summer', '#summer-check', '多肉高温度夏护理自查', 'Summer succulent care check', 'Verifica estiva succulente'),
      ],
    },
    hydro_cloudy: {
      title: t('水培瓶浑浊、藻膜或浸水茎叶腐败', 'Hydroponic cloudiness, jar algae or submerged rot', 'Acqua torbida in idrocoltura, alghe o parti immerse marce'),
      summary: t(
        '瓶水发浑带异味通常来自泡水的叶柄、石子缝里的有机碎屑或软烂根皮；如果只是瓶壁发绿、倒出来水很清，多半只是阳光直晒长藻。',
        'Cloudy, sour jar water comes from submerged leaves, debris trapped in pebbles, or slipping root tissue; green walls with clear water are usually harmless light-driven algae.',
        'Acqua torbida e maleodorante deriva da foglie immerse, residui tra i sassolini o radici molli; pareti verdi con acqua limpida sono di solito alghe dovute al sole sul vetro.'
      ),
      check: t(
        '倒一小杯瓶水到透明杯对着白纸看：杯清只洗瓶并遮光；杯浑则取出石子、修掉滑脱软根，可疑枝条单独分瓶用清水观察 24 小时。',
        'Pour a sample into a clear cup against white paper: if clear, just scrub and shade the glass; if cloudy, remove pebbles, trim mushy roots, and isolate suspect stems in plain water.',
        'Versa un campione in un bicchiere davanti a carta bianca: se è limpido pulisci e scherma il vetro; se è torbido togli i sassolini, taglia le radici molli e separa le talee sospette.'
      ),
      avoid: t(
        '排查期间立刻停用营养液，不要把玻璃珠/鹅卵石放回瓶底，也不要剪掉坚实发白的正常水生根。',
        'Pause liquid fertiliser while testing, leave decorative pebbles out, and keep firm healthy roots intact.',
        'Sospendi il concime liquido durante il controllo, non rimettere i sassolini e conserva le radici sane e sode.'
      ),
      links: [
        link('water-cloudy', '#water-cloudy-check', '水培浑水洗瓶/分瓶/修根自查', 'Cloudy cutting-jar decision check', 'Verifica acqua torbida in idrocoltura'),
        link('hydroponic-guide', '#hydroponic-check', '长期水培水位与换水指南', 'Long-term hydroponic care check', 'Guida e verifica idrocoltura'),
      ],
    },
    humidity_water_scorch: {
      title: t('空气干燥、风口直吹、水质盐分或日晒灼伤', 'Low humidity, dry draughts, mineral build-up or sun scorch', 'Aria secca, correnti, sali nell’acqua o scottatura solare'),
      summary: t(
        '竹芋、蕨类、吊兰与棕榈叶尖/叶缘发焦，常见于暖气空调风口、自来水氟氯与肥盐累积，或阴雨后突然被午后烈日直烤。',
        'Crispy brown tips and margins on calatheas, ferns, spider plants, and palms usually trace back to dry heater/AC draughts, tap-water salts/fertiliser buildup, or sudden harsh sun.',
        'Punte e bordi secchi su calatee, felci, falangio e palme dipendono spesso da correnti calde/fredde, accumulo di sali o concime, oppure sole improvviso dietro il vetro.'
      ),
      check: t(
        '核对花盆是否在空调/暖气风口下、土面盆沿是否有白霜、最近是否频繁加肥或搬到了西晒窗台；用湿布轻拭叶背顺便排除红蜘蛛。',
        'Check whether the pot sits in an AC/heater draught, shows white mineral rings on the rim, was fed heavily, or gets hot afternoon glare—and wipe leaf undersides to rule out mites.',
        'Controlla se il vaso è esposto a correnti d’aria, se presenta depositi bianchi sul bordo, se hai concimato spesso o se prende sole pomeridiano intenso, controllando anche il retro delle foglie.'
      ),
      avoid: t(
        '不要因为叶尖焦就频繁给湿土加浇水，也不要在强光直晒时往叶片喷水（水珠加闷热易加重叶斑）。',
        'Do not overwater soggy soil to fix dry tips, and skip heavy misting in poor airflow or direct sun.',
        'Non bagnare terriccio già umido per curare le punte secche ed evita nebulizzazioni con scarsa aerazione o sole diretto.'
      ),
      links: [
        link('calathea-care', '#calathea-check', '竹芋焦边与卷叶自查', 'Calathea crispy-edge check', 'Verifica bordi secchi calatea'),
        link('fern-care-guide', '#fern-check', '蕨类干枯焦边自查', 'Fern crispy-frond check', 'Verifica punte secche felci'),
        link('fertilizer-guide', '#dose', '核对液肥是否过浓', 'Verify liquid fertiliser dose', 'Verifica diluizione concime'),
      ],
    },
    airplant_care: {
      title: t('空气凤梨缺水卷曲或叶腋积水软腐', 'Air plant dehydration curl vs base-rot from trapped water', 'Disidratazione o marciume basale nella Tillandsia'),
      summary: t(
        '空气凤梨叶片内卷变窄多为补水不足；若基部变黑发软、一拽中心叶脱落，则是泡水后未倒扣甩干导致叶腋闷水。',
        'Inward-curling leaves signal thirst, whereas a dark, soft base that releases central leaves signals trapped water left in leaf axils after soaking.',
        'Foglie arrotolate indicano sete, mentre una base scura e molle da cui si staccano le foglie centrali indica ristagno d’acqua dopo l’immersione.'
      ),
      check: t(
        '轻捏底座是否坚实：坚实发绿且叶缘内卷可充分浸泡 20–30 分钟后倒扣通风晾干；若基部发黑软烂立刻停水隔离。',
        'Gently squeeze the base: if firm and green with curled leaves, soak 20–30 minutes then dry upside down in airflow; if dark and soft, halt water immediately.',
        'Tasta la base: se è soda e verde con foglie arricciate, immergi 20–30 minuti e asciuga a testa in giù; se è scura e molle sospendi subito l’acqua.'
      ),
      avoid: t(
        '泡完水绝不要直接正放回玻璃罩或闷湿底座，4 小时内叶片必须完全风干。',
        'Never set a wet air plant upright into a closed glass globe—it must dry completely within 4 hours.',
        'Non riporre mai una Tillandsia bagnata in un contenitore chiuso: deve asciugare completamente entro 4 ore.'
      ),
      links: [
        link('air-plant-guide', '#airplant-check', '空气凤梨补水与防烂心自查', 'Air-plant soaking & rot check', 'Verifica immersione e marciume Tillandsia'),
      ],
    },
    pests_mites_thrips: {
      title: t('疑似红蜘蛛（叶螨）、蓟马、粉蚧或介壳虫', 'Suspected spider mites, thrips, mealybugs or scale', 'Sospetti ragnetto rosso, tripidi, cocciniglia cotonosa o a scudetto'),
      summary: t(
        '叶面密布针尖状失绿小白点、叶背有细丝网多见红蜘蛛；银白划痕伴黑点常见蓟马；叶腋白棉絮为粉蚧，茎叶褐色小硬壳为介壳虫。',
        'Fine pale stippling and faint underside webs point to spider mites; silvery streaks with dark flecks suggest thrips; sticky cottony tufts are mealybugs; brown bumps are scale.',
        'Puntini chiari fitti e sottili ragnatele sul retro indicano ragnetto rosso; strie argentate con puntini neri indicano tripidi; batuffoli appiccicosi sono cocciniglia cotonosa; scudetti bruni sono cocciniglia a scudetto.'
      ),
      check: t(
        '立刻把花盆搬离其他植物！在叶片下方垫一张白纸轻拍，看是否有针尖大小的移动小点；再用手机微距拍叶背与叶柄连接处核对虫态。',
        'Isolate the pot immediately! Tap an affected leaf over clean white paper to spot moving specks, then inspect leaf undersides and stem joints under bright side light.',
        'Isola subito il vaso! Picchietta una foglia sopra carta bianca per vedere eventuali puntini mobili, poi osserva il retro delle foglie e le ascelle in luce laterale.'
      ),
      avoid: t(
        '不要和健康植物挨在一起喷雾，不要只清理一次就停手（虫卵 5–7 天后会再孵化，需连续复查 3 周）。',
        'Never treat once and stop—eggs hatch 5–7 days later, so repeat rinsing/wiping and re-check weekly for 3 weeks.',
        'Non intervenire una sola volta: le uova schiudono dopo 5–7 giorni, quindi ripeti la pulizia e ricontrolla ogni settimana per 3 settimane.'
      ),
      links: [
        link('leaf-specks', '#specks-check', '白纸拍叶查叶螨/蓟马自查', 'White-paper mite & thrips check', 'Verifica ragnetto e tripidi su carta bianca'),
        link('pest-article', '#compare', '常见虫害对比与隔离处理指南', 'Houseplant pest comparison & treatment', 'Confronto e gestione dei parassiti'),
      ],
    },
    soil_crust_mould: {
      title: t('盆土白霜：先区分珍珠岩、水垢肥盐、表土霉菌或根粉蚧', 'Soil/rim whiteness: separate perlite, mineral salts, mould & mealybugs', 'Patina bianca: distingui perlite, sali minerali, muffa e cocciniglia'),
      summary: t(
        '大多数“盆土长白”并非致命病害：陶盆沿硬白圈多为水垢/肥盐，潮湿土表绒毛多为腐生霉菌，多孔白颗粒只是透气珍珠岩；但叶腋/排水孔黏白絮需警惕虫害。',
        'Most white soil marks are harmless: hard rim rings are mineral/fertiliser salts, fuzzy surface threads are mould from slow drying, and porous grains are perlite—only sticky cottony tufts signal pests.',
        'Gran parte delle tracce bianche non è grave: gli anelli duri sono sali, la peluria è muffa da umidità prolungata e i granuli porosi sono perlite; solo i ciuffi appiccicosi indicano parassiti.'
      ),
      check: t(
        '刮一点放在深色碟里滴一滴清水：遇水不变形的多孔颗粒是珍珠岩；硬壳遇水略软是水垢盐霜；发黏棉絮或可见虫体则立刻按粉蚧隔离。',
        'Set a pinch on a dark saucer and add a drop of water: unchanged porous grains are perlite; hard crust that partially softens is salt; sticky fluff calls for pest isolation.',
        'Metti un pizzico su un piattino scuro con una goccia d’acqua: granuli porosi invariati sono perlite, croste dure sono sali, lanugine appiccicosa richiede isolamento per parassiti.'
      ),
      avoid: t(
        '不要在盆土本身很湿时强行大水冲洗盐分（会加重沤根），也不要把健康珍珠岩当霉菌挖掉。',
        'Do not flush salts through already-soggy mix (fix drainage first), and don’t dig out helpful perlite.',
        'Non risciacquare un terriccio già fradicio (migliora prima il drenaggio) e non rimuovere la perlite.'
      ),
      links: [
        link('soil-crust', '#soil-crust-check', '花盆白霜/霉层/珍珠岩自查', 'Soil crust & mould decision check', 'Verifica patina bianca e muffa'),
        link('fertilizer-guide', '#dose', '检查施肥是否过频或叠加', 'Review fertiliser dilution & frequency', 'Verifica dose e frequenza del concime'),
      ],
    },
    env_shock_drop: {
      title: t('环境骤变应激（搬家、冷热风、换盆缓苗或乙烯掉苞）', 'Environment shock: draughts, relocation, repot stress or bud blast', 'Stress ambientale: spostamenti, correnti, rinvaso o caduta boccioli'),
      summary: t(
        '琴叶榕、橡皮树与蝴蝶兰对温差、冷玻璃、暖气风口、搬动位置和成熟水果释放的乙烯极为敏感，常在变化后 3–14 天内突然掉叶或掉花苞。',
        'Ficus trees and orchids react strongly to cold glass, heater/AC draughts, sudden moves, repotting, and ethylene gas from ripening fruit—dropping leaves or buds 3–14 days later.',
        'Ficus e orchidee reagiscono bruscamente a vetri freddi, correnti calde/fredde, spostamenti, rinvasi o etilene della frutta matura, perdendo foglie o boccioli entro 3–14 giorni.'
      ),
      check: t(
        '回溯过去 2 周是否挪过盆、开过冷窗、吹过空调或紧挨果盘；同时查看透明内盆中心或深层土湿度，确认是否叠加了根部积水。',
        'Trace the last 2 weeks for moves, night window chill, vent airflow, or fruit bowls—and still inspect deep mix or inner moss to make sure soggy roots aren’t compounding stress.',
        'Ricostruisci le ultime 2 settimane tra spostamenti, spifferi notturni o frutta vicina, verificando comunque l’umidità interna per escludere ristagni.'
      ),
      avoid: t(
        '不要因为掉叶就每天换位置折腾，也不要立刻施肥催新叶；稳定摆位 + 观察新芽才是恢复关键。',
        'Stop moving the pot around daily and skip fertiliser—steady bright light and patience stop stress drop.',
        'Non spostare continuamente il vaso e non concimare: posizione stabile e luce costante fermano la caduta.'
      ),
      links: [
        link('fiddle-leaf-fig-care', '#fiddle-check', '琴叶榕/大盆掉叶时间线自查', 'Fiddle-leaf fig drop check', 'Verifica caduta foglie Ficus lyrata'),
        link('orchid-buds', '#orchid-buds-check', '蝴蝶兰掉花苞交互自查', 'Orchid bud-blast check', 'Verifica caduta boccioli orchidea'),
        link('phalaenopsis-care', '#phalaenopsis-check', '蝴蝶兰花后养根与花梗自查', 'Post-bloom orchid root check', 'Verifica radici e stelo Phalaenopsis'),
      ],
    },
    low_light_stretch: {
      title: t('长期有效光照不足（徒长、新叶变小、不开背或不开花）', 'Insufficient usable daylight (stretching, tiny leaves, no splits or blooms)', 'Luce utile insufficiente (fusti allungati, foglie piccole, niente fiori o tagli)'),
      summary: t(
        '人眼会自动适应暗处，但离窗 2 米后植物能收到的自然光常不到窗台的 1/4。于是多肉茎节拉长、龟背竹新叶越长越小且不开裂、开花植物只长叶不开花。',
        'Human eyes adjust to dim rooms, yet 2 metres back from a window often leaves under 25% of windowsill light—causing stretchy stems, shrinking unsplit Monstera leaves, and stalled blooms.',
        'L’occhio umano si adatta, ma a 2 metri dalla finestra arriva spesso meno di un quarto della luce del davanzale: le piante si allungano, la Monstera non apre i tagli e i fiori non sbocciano.'
      ),
      check: t(
        '用我们的窗向光照匹配器测出当前位置的真实光位，并在晴天中午叶面高度做一次手影测试：如果几乎看不到清晰手影，就需要挪近窗户或加装定时植物灯。',
        'Run your exact window direction and distance in our Window-Light Matcher, and check your hand shadow at leaf height at midday: a faint or missing shadow means it is time to move closer or add a grow light.',
        'Calcola la tua esposizione reale con lo strumento Luce finestra e fai la prova dell’ombra a mezzogiorno: se l’ombra è quasi invisibile, avvicina la pianta o usa una lampada LED.'
      ),
      avoid: t(
        '光照不够时千万别用加肥“催长”——肥多光少只会让枝条更细弱徒长并烧伤根系。',
        'Never try to fertilise your way out of low light—extra fertiliser without light produces weak, leggy growth and salt burn.',
        'Non concimare per compensare poca luce: il concime senza luce peggiora l’eziolamento e rischia di bruciare le radici.'
      ),
      links: [
        link('window-light', '', '用窗向光照匹配器测真实光位', 'Measure your spot in Window-Light Matcher', 'Misura il punto con Luce finestra'),
        link('monstera-support', '#monstera-check', '龟背竹不开背三片新叶自查', 'Monstera no-splits decision check', 'Verifica Monstera senza tagli'),
        link('lighting-guide', '#lighting-check', '室内光照地图与补光灯自查', 'Indoor lighting & grow-light check', 'Guida e verifica luce interna'),
        link('bathroom-light', '#bathroom-check', '暗房间/无窗浴室选植自查', 'Windowless room light check', 'Verifica luce stanze buie'),
      ],
    },
  };

  const payload = {
    causes,
    labels: {
      rank1: t('首要怀疑', 'Primary suspect', 'Causa principale'),
      rank2: t('同步排除', 'Also check', 'Controlla anche'),
      checkTitle: t('60 秒验证法：', '60-second check: ', 'Verifica in 60 secondi: '),
      avoidTitle: t('先别急着做：', 'Avoid right now: ', 'Cosa evitare subito: '),
      linksTitle: t('直达对应交互自查与指南：', 'Open matching interactive check & guide:', 'Apri verifica interattiva e guida:'),
      copied: t('已复制当前诊断分享链接', 'Diagnosis link copied', 'Link diagnosi copiato'),
      summaryFmt: t(
        '根据你选择的植物类型、症状与盆土线索，系统为你排出最可能的前 {n} 个原因：',
        'Based on your plant type, visible symptom, and soil clue, here are the top {n} ranked causes:',
        'In base al tipo di pianta, al sintomo e al substrato, ecco le prime {n} cause più probabili:'
      ),
    },
  };

  const quickMap = [
    {
      badge: t('黄叶 / 软叶', 'Yellow / soft', 'Giallo / molle'),
      title: t('叶片发黄或变软下垂', 'Yellowing or limp leaves', 'Foglie gialle o afflosciate'),
      desc: t('先测深层盆土干湿，分辨积水烂根与干透缺水。', 'Check deep soil moisture first to separate root rot from dehydration.', 'Controlla il substrato in profondità per distinguere sete e marciume.'),
      href: `${url('pothos-yellow')}#pothos-check`,
    },
    {
      badge: t('焦边 / 焦尖', 'Brown tips', 'Punte secche'),
      title: t('叶尖焦枯、卷边或晒斑', 'Crispy tips, brown edges or scorch', 'Punte secche, bordi bruni o scottature'),
      desc: t('排查空调风口、水质肥盐累积、低湿度与午后西晒。', 'Check heater/AC draughts, mineral salts, dry air, and afternoon glare.', 'Verifica correnti, sali nell’acqua, aria secca e sole pomeridiano.'),
      href: `${url('calathea-care')}#calathea-check`,
    },
    {
      badge: t('化水 / 烂根', 'Mushy / rot', 'Marciume'),
      title: t('多肉化水、虎皮兰软脚或烂根', 'Translucent leaves or soft rotting base', 'Foglie traslucide o base molle'),
      desc: t('立刻停水通风，判断留根、晾切或洁净切顶保种。', 'Stop watering, boost airflow, and decide between trimming or top cuttings.', 'Ferma l’acqua, arieggia e valuta pulizia radici o talea apicale.'),
      href: `${url('succulent-collapse')}#succulent-check`,
    },
    {
      badge: t('白点 / 虫害', 'Pests / webs', 'Parassiti'),
      title: t('小白点、细网、白棉絮或小黑飞', 'White specks, webs, sticky fluff or gnats', 'Puntini bianchi, ragnatele, cotone o sciaridi'),
      desc: t('隔离花盆并用白纸轻拍叶片，区分红蜘蛛、蓟马与粉蚧。', 'Isolate the pot and run the white-paper tap test for mites and thrips.', 'Isola la pianta e fai la prova su carta bianca per ragnetto e tripidi.'),
      href: `${url('leaf-specks')}#specks-check`,
    },
    {
      badge: t('土面白霜', 'White soil', 'Patina bianca'),
      title: t('盆沿白圈、土面绒毛或白颗粒', 'White rim ring, soil fuzz or grains', 'Anelli bianchi, muffa o granuli sul terriccio'),
      desc: t('用深色碟滴水测试，区分珍珠岩、水垢盐霜与表土霉菌。', 'Run the dark-saucer water drop test to separate perlite, salts, and mould.', 'Fai la prova sul piattino scuro per distinguere perlite, sali e muffa.'),
      href: `${url('soil-crust')}#soil-crust-check`,
    },
    {
      badge: t('掉叶 / 掉苞', 'Leaf / bud drop', 'Caduta'),
      title: t('大盆突然掉叶或蝴蝶兰掉花苞', 'Sudden leaf drop or orchid bud blast', 'Caduta foglie improvvisa o boccioli orchidea'),
      desc: t('回溯搬家、冷玻璃与水果乙烯，再查内盆核心湿度。', 'Trace recent moves, cold glass, and fruit ethylene plus inner pot moisture.', 'Controlla spostamenti, vetri freddi, frutta matura e umidità interna.'),
      href: `${url('orchid-buds')}#orchid-buds-check`,
    },
    {
      badge: t('水培浑水', 'Cloudy jar', 'Idrocoltura'),
      title: t('水培瓶刚换水就变浑或发臭', 'Cloudy or green cutting jar', 'Acqua torbida o alghe in idrocoltura'),
      desc: t('透明杯对照分清水体浑浊还是瓶壁藻膜，避免乱剪健康根。', 'Pour into a clear cup to separate jar-wall algae from submerged rot.', 'Versa in un bicchiere limpido per distinguere alghe da marciume.'),
      href: `${url('water-cloudy')}#water-cloudy-check`,
    },
    {
      badge: t('徒长 / 弱光', 'Stretching', 'Poca luce'),
      title: t('新叶变小、徒长不开背或不开花', 'Leggy stems, tiny leaves or no splits', 'Fusti allungati, foglie piccole o niente tagli'),
      desc: t('用窗向光照匹配器测算真实光位，优先增光而非加肥。', 'Calculate your real light band and increase light rather than fertiliser.', 'Calcola la luce reale della stanza e aumenta la luce invece del concime.'),
      href: url('window-light'),
    },
  ];

  const renderSelect = (id, label, items) =>
    `<label for="${id}">${esc(label)}<select id="${id}">${items
      .map(([val, txt], idx) => `<option value="${val}"${idx === 0 ? ' selected' : ''}>${esc(txt)}</option>`)
      .join('')}</select></label>`;

  const faqs = diagnoseFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '叶片发黄、焦边、软倒、掉花苞还是冒出小白点？组合选择植物类别、最明显的症状和盆土/环境线索，系统即时按优先级排出最可能的原因、60 秒居家验证步骤、避坑提醒，并直达对应的交互诊断工具。',
      'Yellow leaves, crispy tips, sudden droop, bud drop, or mysterious white specks? Combine your plant group, visible symptom, and soil/environment clue to get ranked causes, a 60-second verification test, what to avoid right now, and direct links to the exact interactive check.',
      'Foglie gialle, punte secche, afflosciamento, boccioli che cadono o puntini bianchi? Combina tipo di pianta, sintomo visibile e stato del terriccio per ottenere le cause ordinate per probabilità, la verifica in 60 secondi, gli errori da evitare e i link diretti alle verifiche interattive.'
    )
  )}</p>
<form id="diag-form" class="wl-controls" aria-label="${esc(t('选择植物症状与盆土线索', 'Choose plant symptom and soil clues', 'Scegli sintomo e condizioni del terriccio'))}">
  <div class="wl-grid-inputs">
    ${renderSelect('diag-group', t('1. 植物大致类别', '1. Plant group', '1. Tipo di pianta'), groups)}
    ${renderSelect('diag-symptom', t('2. 最明显的症状', '2. Main visible symptom', '2. Sintomo principale'), symptoms)}
    ${renderSelect('diag-soil', t('3. 盆土干湿或近期变化', '3. Deep soil or recent change', '3. Terriccio o cambiamenti recenti'), soils)}
  </div>
  <div class="wl-actions">
    <output id="diag-summary" aria-live="polite">${esc(
      t('已就绪：切换上方 3 个选项立即更新诊断顺序。', 'Ready: adjust the 3 selectors above to rank likely causes.', 'Pronto: cambia le 3 selezioni qui sopra per ordinare le cause.')
    )}</output>
    <div class="wl-action-btns">
      <button type="button" id="diag-copy" class="pet-swap-btn">${esc(t('复制诊断分享链接', 'Copy diagnosis link', 'Copia link diagnosi'))}</button>
      <button type="button" id="diag-reset" class="clear-query" hidden>${esc(t('恢复默认', 'Reset', 'Ripristina'))}</button>
    </div>
    <span id="diag-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section id="diag-result" class="diag-result" aria-live="polite">
  <h2>${esc(t('排查起点：先查深层盆土干湿再动水壶', 'Starting point: check deep moisture before watering', 'Punto di partenza: controlla il substrato prima di bagnare'))}</h2>
  <p>${esc(
    t(
      '启用 JavaScript 后，这里会根据你选的植物类别、症状与盆土线索自动排出优先级原因和 60 秒验证步骤；也可以直接从下方 8 大症状入口进入对应指南。',
      'With JavaScript enabled, ranked causes, 60-second field tests, and matching checks update live here—or jump directly into any of the 8 symptom pathways below.',
      'Con JavaScript attivo qui compaiono in tempo reale le cause ordinate e la verifica in 60 secondi; in alternativa usa gli 8 percorsi rapidi qui sotto.'
    )
  )}</p>
</section>
<section class="hub-section" id="diag-quick-map">
  <h2>${esc(t('8 大高发室内植物症状速查入口', 'Quick jump by visible symptom (8 pathways)', 'Accesso rapido per sintomo (8 percorsi)'))}</h2>
  <div class="hub-grid">
    ${quickMap
      .map(
        (c) =>
          `<a class="hub-card" href="${c.href}"><span class="hub-badge">${esc(c.badge)}</span><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p></a>`
      )
      .join('')}
  </div>
</section>
<section class="hub-section hub-note" id="diag-more-tools">
  <h2>${esc(t('配套排查工具', 'Companion tools', 'Strumenti collegati'))}</h2>
  <p><a href="${url('window-light')}">${esc(t('窗向光照匹配器 →', 'Window-light matcher →', 'Abbinamento luce finestra →'))}</a> · <a href="${url('calendar')}">${esc(t('12 个月养护日历 →', 'Monthly seasonal care calendar →', 'Calendario cure mensili →'))}</a> · <a href="${url('pet-safety')}">${esc(t('猫狗宠物安全自查 →', 'Cat & dog pet-safety checker →', 'Verifica sicurezza animali →'))}</a> · <a href="${url('tools')}">${esc(t('全部免费工具箱 →', 'All free plant tools →', 'Tutti gli strumenti gratuiti →'))}</a></p>
</section>
<section class="faq-section" id="diag-faq">
  <h2>${esc(t('症状诊断常见问题', 'Symptom diagnosis FAQ', 'Domande frequenti sulla diagnosi'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="diagnose-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>
<script defer src="js/diagnose.js"></script>`;
}

/* ============================================================================
 * 2. Trilingual Interactive 12-Month Houseplant Seasonal Care Calendar
 * ========================================================================== */

export function calendarFaqs(i) {
  const rows = [
    [
      '室内植物什么时候开始施肥、什么时候必须停肥？',
      '北半球一般从 3–4 月看到明显新芽萌动后开始按标签稀释施用生长肥，一直持续到 9 月；10 月起随着白昼缩短减半或停肥，冬季 11 月至次年 2 月除非在强效补光灯下旺盛抽新叶，否则一律停肥，避免盐分在休眠根周堆积烧根。',
      'When should I start and stop fertilising indoor houseplants?',
      'In the Northern Hemisphere, begin diluted feeding in March–April once you spot active new shoots and continue through September. Taper off in October and pause through November–February unless a plant is actively growing under strong supplemental grow lights.',
      'Quando iniziare e quando sospendere il concime per le piante da interno?',
      'Nell’emisfero nord inizia con dosi diluite tra marzo e aprile alla comparsa dei nuovi germogli e prosegui fino a settembre. Riduci a ottobre e sospendi da novembre a febbraio, salvo piante in crescita attiva sotto lampade dedicate.'
    ],
    [
      '一年中哪几个月最适合给室内植物换盆和扦插繁殖？',
      '春季 3–5 月（南半球 9–11 月）是绝大多数室内观叶、多肉和兰花换盆、分株与扦插的黄金窗口：温度温和、日照渐长、新根萌发快，缓苗时间最短。除非出现严重烂根抢救，否则尽量避开酷暑盛夏和寒冬深度休眠期动根。',
      'What are the best months to repot and propagate houseplants?',
      'Spring (March–May in the Northern Hemisphere; September–November in the Southern Hemisphere) is the prime window for repotting, division, and stem cuttings because lengthening daylight speeds root recovery. Outside emergency root-rot rescue, avoid disturbing roots during peak summer heat or deep winter rest.',
      'Quali sono i mesi migliori per rinvasare e propagare le piante da interno?',
      'La primavera (marzo–maggio nell’emisfero nord; settembre–novembre al sud) è il periodo ideale per rinvasi, divisioni e talee, grazie alle giornate più lunghe che accelerano la radicazione. Salvo marciumi urgenti, evita di disturbare le radici in piena estate o in pieno inverno.'
    ],
    [
      '冬天和夏天的浇水频率差别到底有多大？',
      '通常相差 1.5 到 3 倍。冬季白昼短、窗边光照角度低，植物蒸腾和光合作用大幅放缓，同一盆绿萝或虎皮兰的变干周期可能从夏天的 5–7 天拉长到 14–25 天；暖气房虽然空气干，但盆土深层未必干，仍须靠“掂盆重 + 探深土”判断。',
      'How much does houseplant watering change between summer and winter?',
      'Often by 1.5× to 3×. Shorter winter days sharply slow transpiration, stretching a pot’s drying cycle from 5–7 days in summer to 14–25 days in winter. Indoor heating dries room air quickly, yet deep soil still dries slowly—always check pot weight and deep moisture first.',
      'Quanto cambia la frequenza delle annaffiature tra estate e inverno?',
      'Spesso da 1,5 a 3 volte. Con giornate invernali corte la traspirazione rallenta molto e un vaso che asciuga in 5–7 giorni d’estate può richiedere 14–25 giorni in inverno. Il riscaldamento secca l’aria ma non sempre il centro della zolla: controlla sempre peso e umidità profonda.'
    ],
    [
      '南半球（澳大利亚、新西兰等）怎么使用这份月度养护日历？',
      '只需在上方将“所在半球”切换为“南半球”，页面会自动把季节节奏平移 6 个月：例如 1 月对应盛夏遮阴防晒与控水度夏，7 月对应深冬控水防冷风，10 月对应春季换盆与繁殖黄金期。',
      'How does the monthly care calendar work in the Southern Hemisphere?',
      'Switch Hemisphere to Southern Hemisphere above and every month automatically shifts by 6 seasonal months—for instance, January displays mid-summer heat and pest guidance, July shows deep-winter rest and chill protection, and October highlights spring repotting.',
      'Come funziona il calendario mensile nell’emisfero sud?',
      'Impostando Emisfero sud nel selettore in alto, ogni mese sposta automaticamente la stagione di 6 mesi: ad esempio gennaio mostra le cure di piena estate, luglio quelle di pieno inverno e ottobre il periodo migliore per rinvasi primaverili.'
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function calendarFaqJsonLd(i, canonical) {
  const items = calendarFaqs(i);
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

export function renderCalendarHub(i, url, t) {
  const monthNames = [
    t('1 月', 'January', 'Gennaio'),
    t('2 月', 'February', 'Febbraio'),
    t('3 月', 'March', 'Marzo'),
    t('4 月', 'April', 'Aprile'),
    t('5 月', 'May', 'Maggio'),
    t('6 月', 'June', 'Giugno'),
    t('7 月', 'July', 'Luglio'),
    t('8 月', 'August', 'Agosto'),
    t('9 月', 'September', 'Settembre'),
    t('10 月', 'October', 'Ottobre'),
    t('11 月', 'November', 'Novembre'),
    t('12 月', 'December', 'Dicembre'),
  ];

  const lnk = (slug, hash, zh, en, it) => ({
    href: `${url(slug)}${hash || ''}`,
    label: t(zh, en, it),
  });

  // 12 meteorological months ordered Jan (mid-winter in North) -> Dec (early winter in North).
  // Southern Hemisphere shifts index by +6 mod 12 automatically in client JS.
  const seasons = [
    {
      seasonKey: 'winter',
      seasonLabel: t('深冬休眠期', 'Mid-winter rest', 'Riposo di pieno inverno'),
      headline: t('低光慢干：拉长浇水间隔，警惕冷玻璃与暖气干燥', 'Low sun, slow drying: stretch watering and guard against cold glass', 'Poca luce, asciugatura lenta: dirada l’acqua e proteggi dal vetro freddo'),
      shortWater: t('极少浇水（等深土干透）', 'Minimal watering (wait for deep dry)', 'Acqua minima (attendi asciugatura)'),
      shortFeed: t('全月停肥', 'Pause fertiliser', 'Niente concime'),
      shortAction: t('擦灰增光、远离冷窗缝', 'Dust leaves, guard from icy glass', 'Pulisci foglie, allontana dal vetro freddo'),
      water: t(
        '短日照下盆土变干速度仅为夏季的 1/2–1/3。务必掂盆重并探深土，用室温静置水少量慢浇、倒空托盘积水。',
        'Short days cut water use by half or more. Weigh pots, test deep soil, use room-temperature water, and empty saucers promptly.',
        'Le giornate corte dimezzano il consumo d’acqua. Valuta il peso del vaso, controlla in profondità, usa acqua a temperatura ambiente e svuota i sottovasi.'
      ),
      light: t(
        '擦拭大叶上的灰尘提高采光，把耐阴植物稍移近明亮窗边，但夜间务必把叶片与冷玻璃、拉帘外侧隔开 10 cm 以上。',
        'Wipe dust off broad leaves to boost winter light, move dim-corner pots closer to glass, and keep leaves off icy panes behind night curtains.',
        'Pulisci la polvere dalle foglie per migliorare la luce, avvicina i vasi alle finestre ma evita il contatto notturno con vetri gelidi dietro le tende.'
      ),
      feedRepot: t(
        '绝大多数观叶和多肉全月停肥、不轻易换盆（烂根抢救除外）；把换盆工具和新土留到春芽萌动时再用。',
        'Hold off feeding and routine repotting for dormant plants (outside emergency root-rot rescue) until spring shoots appear.',
        'Sospendi concime e rinvasi di routine (salvo emergenze di marciume) fino alla ripresa dei nuovi germogli.'
      ),
      watch: t(
        '暖气房空气极干，留意竹芋/蕨类焦边及叶背红蜘蛛；水培瓶换水尽量用接近室温的清水防冻根。',
        'Indoor heating drops humidity sharply—watch calatheas and ferns for crispy tips and inspect undersides for spider mites.',
        'Il riscaldamento secca molto l’aria: sorveglia calatee e felci per punte secche e controlla il retro delle foglie per ragnetto rosso.'
      ),
      focus: {
        foliage: t('绿萝、龟背竹、琴叶榕拉长浇水周期，保持摆位稳定，减少搬动防掉叶。', 'Stretch watering for pothos, monstera, and ficus; keep floor trees stationary to prevent stress leaf drop.', 'Dirada le annaffiature per pothos, monstera e ficus; evita spostamenti per prevenire la caduta delle foglie.'),
        succulent: t('虎皮兰、多肉与沙漠仙人掌严格控水或近断水，保持室内 10°C 以上并给足向阳窗光。', 'Keep snake plants, succulents, and desert cacti nearly dry above 10°C in the sunniest window.', 'Tieni sansevieria, succulente e cactus quasi asciutti sopra i 10°C nella finestra più luminosa.'),
        orchid: t('蝴蝶兰花苞期最怕夜间冷风与成熟水果乙烯，浇水前先确认透明盆中心水苔不再湿重。', 'Keep blooming moth orchids away from night chill and fruit bowls; check inner moss before watering.', 'Tieni le Phalaenopsis in boccio lontane da spifferi notturni e frutta matura; verifica il centro dello sfagno.'),
        pet: t('冬季室内活动增加，确认圣诞/年宵球根（风信子、水仙）和百合远离猫狗，核对 ASPCA 清单。', 'With pets indoors longer, keep winter bulbs (hyacinth, paperwhites) and toxic foliage well out of chewing reach.', 'Con gli animali più spesso in casa, tieni bulbi invernali (giacinti, narcisi) e piante tossiche fuori portata.'),
      },
      tools: [
        lnk('watering-guide', '#waterLog', '记录冬季慢干周期', 'Log slower winter intervals', 'Annota gli intervalli invernali'),
        lnk('orchid-buds', '#orchid-buds-check', '蝴蝶兰冬季掉苞自查', 'Winter orchid bud-blast check', 'Verifica boccioli orchidea'),
        lnk('window-light', '', '冬季低角采光重测窗位', 'Re-check low winter window light', 'Ricalcola la luce invernale'),
      ],
    },
    {
      seasonKey: 'winter',
      seasonLabel: t('晚冬蓄势期', 'Late-winter wake-up', 'Fine inverno: risveglio'),
      headline: t('白昼回长：盘点根系与换盆物资，迎接早春新芽', 'Days lengthen: inspect root-bound pots and plan spring repotting', 'Le giornate si allungano: controlla i vasi stretti e prepara i rinvasi'),
      shortWater: t('按盆实测，略微回升', 'Check weekly as light increases', 'Controllo settimanale'),
      shortFeed: t('暂不追肥，等新芽出现', 'Wait for visible new shoots', 'Attendi i nuovi germogli'),
      shortAction: t('查盆底露根、备配土与花盆', 'Check root-bound pots & mix', 'Controlla radici e prepara terriccio'),
      water: t(
        '白昼开始明显变长，向阳窗台的盆土干速略有回升；仍以深层干湿为准，切勿因立春就提前大水漫灌。',
        'Lengthening daylight gradually speeds drying on sunny sills, yet nights remain cool—stay guided by pot weight.',
        'Con più luce i vasi al sole asciugano leggermente prima, ma le notti restano fresche: segui sempre il peso del vaso.'
      ),
      light: t(
        '每两周给直立植物转盆 90° 保持株型端正；如果发现新芽苍白细长，提前规划移近亮窗或调整补光灯距。',
        'Rotate upright plants 90° every two weeks for even growth and move winter-weary plants toward brighter glass.',
        'Ruota le piante di 90° ogni due settimane e avvicina alla luce gli esemplari indeboliti dall’inverno.'
      ),
      feedRepot: t(
        '检查盆底排水孔是否有密根钻出、旧土是否板结，提前用用土量计算器算好 3–4 月换盆需要买几升新土。',
        'Inspect drainage holes for circling roots and calculate how many litres of fresh mix you will need for spring repotting.',
        'Controlla i fori di drenaggio per radici affollate e calcola i litri di terriccio necessari per i rinvasi primaverili.'
      ),
      watch: t(
        '倒春寒夜间窗台依然可能骤冷；早春第一批暖风易诱发小黑飞与介壳虫复苏，提早翻看叶背与土表。',
        'Late cold snaps still chill windowsills at night; inspect soil surfaces and stems early for fungus gnats or scale.',
        'Le notti fredde possono ancora danneggiare le foglie vicine al vetro; ispeziona precocemente sciaridi e cocciniglie.'
      ),
      focus: {
        foliage: t('修剪冬季枯黄老叶，检查龟背竹气生根与支架，准备春季牵引与换盆。', 'Trim winter-yellowed lower leaves and check moss poles or stakes ahead of spring growth.', 'Elimina le foglie invernali ingiallite e prepara tutori e sostegni per la crescita primaverile.'),
        succulent: t('仍保持偏干，若晴天明显增多可开始逐步增加柔和晨光，切忌一次性暴晒。', 'Stay conservative with water; gradually reintroduce stronger morning sun over 1–2 weeks.', 'Resta prudente con l’acqua e riabitua gradualmente al sole del mattino in 1–2 settimane.'),
        orchid: t('花期接近尾声的蝴蝶兰先看根叶状态再决定留花梗或齐根剪除，避免耗空植株。', 'As orchid spikes finish blooming, assess root health before deciding whether to keep or cut the spike.', 'Quando la fioritura delle orchidee termina, valuta le radici prima di tagliare o lasciare lo stelo.'),
        pet: t('趁春购新植前先查好猫狗安全替代清单，把有毒新苗提前规划在高架或宠物禁入房间。', 'Before spring plant shopping, shortlist ASPCA non-toxic picks suited to each window.', 'Prima degli acquisti di primavera, scegli in anticipo specie non tossiche ASPCA adatte alle tue finestre.'),
      },
      tools: [
        lnk('repotting-guide', '#soil-volume', '提前估算换盆用土升数', 'Estimate spring potting mix litres', 'Calcola i litri di terriccio'),
        lnk('repotting-guide', '#pot-fit', '试盆核对新盆间隙', 'Check repotting pot clearance', 'Verifica misura del nuovo vaso'),
        lnk('pet-safety', '', '春购前查猫狗安全植物', 'Shortlist pet-safe plants', 'Scegli piante sicure per animali'),
      ],
    },
    {
      seasonKey: 'spring',
      seasonLabel: t('早春萌发期', 'Early spring growth', 'Inizio primavera: ripresa'),
      headline: t('新芽启动：开启换盆季、半量试肥与逐步复光', 'New shoots appear: begin repotting and light spring feeding', 'Spuntano i germogli: avvia rinvasi e prime concimazioni leggere'),
      shortWater: t('干速加快，恢复常规检查', 'Drying speeds up; regular checks', 'Asciugatura più rapida'),
      shortFeed: t('见新芽后半量起肥', 'Start half-strength on new shoots', 'Inizia a mezza dose sui nuovi getti'),
      shortAction: t('首批换盆、修剪徒长枝', 'First repots & prune leggy stems', 'Primi rinvasi e potature leggere'),
      water: t(
        '气温回升、日照增强，盆土变干明显加快；开始按“土干 2–3 cm + 掂盆轻”恢复常规浇水频率。',
        'Warmer days and brighter light speed evaporation—resume regular soil-depth and pot-weight checks.',
        'Luce e temperature in aumento accelerano l’asciugatura: riprendi controlli regolari di peso e substrato.'
      ),
      light: t(
        '春季太阳高度角升高，原本柔和的南窗/西窗开始变晒，把薄叶竹芋和蕨类往室内微退或配薄纱帘。',
        'Rising sun angles brighten south/west sills—pull delicate ferns and calatheas slightly back or behind a sheer curtain.',
        'Il sole più alto intensifica le finestre a sud/ovest: arretra leggermente felci e calatee o usa una tenda leggera.'
      ),
      feedRepot: t(
        '看到明确新芽后再用半量稀释液肥试肥（核对标签毫升数）；根满板结的盆栽选晴暖日换大一号新盆（直径大 2–4 cm）。',
        'Start diluted half-strength fertiliser only on plants pushing active growth, and repot root-bound plants one pot size up (2–4 cm wider).',
        'Inizia il concime diluito a metà dose solo sulle piante in crescita attiva e rinvasa quelle con radici fitte in un vaso 2–4 cm più largo.'
      ),
      watch: t(
        '刚换盆后 2–4 周内先不施肥（新土本身含底肥），缓苗期避开强直射光，别因为换盆后略蔫就天天灌水。',
        'Skip feeding for 2–4 weeks after repotting into fresh pre-charged mix, and avoid drenching mildly drooping newly repotted roots.',
        'Non concimare per 2–4 settimane dopo il rinvaso in terriccio nuovo ed evita eccessi d’acqua durante l’assestamento.'
      ),
      focus: {
        foliage: t('绿萝、吊兰、常春藤剪去冬季徒长弱枝，剪下的健康带节枝条刚好拿去水插繁殖。', 'Trim winter-leggy pothos and spider-plant vines and root healthy node cuttings in clean water.', 'Accorcia i rami allungati di pothos ed edera e usa i nodi sani per talee in acqua.'),
        succulent: t('多肉恢复生长期，开始循序增加浇水和全日照；可给拥挤小盆换颗粒透气土。', 'Succulents re-enter active growth—gradually restore deeper watering and airy gritty repots.', 'Le succulente riprendono vigore: aumenta gradualmente acqua e luce e rinvasa in substrato drenante.'),
        orchid: t('花谢的蝴蝶兰检查旧水苔是否发黑板结，若介质老化趁春季换成新树皮或透气水苔。', 'Repot finished moth orchids whose old moss has broken down into fresh bark or airy sphagnum.', 'Rinvasa le Phalaenopsis sfiorite se lo sfagno è degradato, usando corteccia fresca o sfagno aerato.'),
        pet: t('换盆时及时扫净散落的珍珠岩、缓释肥颗粒与剪下枝叶，避免猫狗好奇误吞。', 'Sweep up spilled perlite, slow-release pellets, and trimmed toxic stems promptly during repotting.', 'Pulisci subito perlite, granuli di concime e rami tagliati durante i rinvasi per evitare ingestioni.'),
      },
      tools: [
        lnk('fertilizer-guide', '#dose', '换算半量液肥毫升数', 'Calculate half-strength liquid feed', 'Calcola la mezza dose di concime'),
        lnk('propagation-guide', '#propagation-check', '春季水插/分株繁殖自查', 'Spring propagation check', 'Verifica talee e divisioni'),
        lnk('repotting-guide', '#soil-volume', '换盆配土用量计算器', 'Potting mix volume calculator', 'Calcolatore volume terriccio'),
      ],
    },
    {
      seasonKey: 'spring',
      seasonLabel: t('仲春黄金季', 'Mid-spring peak', 'Piena primavera: crescita attiva'),
      headline: t('全年最佳换盆、分株、扦插与常规施肥月', 'Prime month for repotting, division, cuttings & steady feeding', 'Il mese d’oro per rinvasi, divisioni, talee e concimazioni regolari'),
      shortWater: t('生长期规律浇透沥干', 'Steady soak-and-drain routine', 'Annaffiature regolari con scolo'),
      shortFeed: t('按标签稀释常规施肥', 'Regular diluted label feed', 'Concime diluito regolare'),
      shortAction: t('主力换盆、分株与扦插', 'Main repotting & propagation', 'Rinvasi, divisioni e talee'),
      water: t(
        '新叶快速展开，需水量明显上升。每次浇水浇透到盆底微流并彻底沥干，顺便冲走冬季累积的轻微盐分。',
        'Expanding leaves draw water faster—water thoroughly until runoff appears and discard saucer water to prevent salt buildup.',
        'Le nuove foglie aumentano il consumo idrico: bagna a fondo fino allo scolo eliminando l’acqua dal sottovaso.'
      ),
      light: t(
        '温和春光是多数植物最舒适的光线；想让龟背竹开背或球兰孕蕾，趁此时移到明亮散射光黄金位。',
        'Bright spring daylight fuels fenestrated monstera leaves and hoya buds—position slow growers in prime bright indirect light.',
        'La luce primaverile favorisce i tagli della Monstera e i boccioli di hoya: posizionale in luce diffusa intensa.'
      ),
      feedRepot: t(
        '全年最适合大型绿植换盆、虎皮兰/吊兰/竹芋分株，以及各类藤本扦插；活跃生长植株按每 2–4 周施稀释液肥。',
        'Best month all year to repot floor trees, divide crowded snake plants or calatheas, and feed actively growing plants every 2–4 weeks.',
        'Mese ideale per rinvasare grandi piante, dividere sansevierie o calatee e concimare ogni 2–4 settimane.'
      ),
      watch: t(
        '开窗通风变多后蚜虫与蓟马可能随室外气流进屋；新买回的盆栽先隔离观察 2 周再并入现有花架。',
        'Open windows can bring aphids or thrips indoors; quarantine any newly bought plants for 2 weeks before grouping them.',
        'Le finestre aperte possono far entrare afidi o tripidi: tieni in quarantena per 2 settimane le nuove piante.'
      ),
      focus: {
        foliage: t('给攀援天南星科（绿萝/龟背竹）绑好支柱、只绑主茎不勒叶柄；大盆绿植用大盆空间计算器规划摆位。', 'Tie climbing aroids gently by the main stem (never petioles) and plan floor-plant spacing.', 'Lega le aracee rampicanti solo dal fusto principale (mai dai piccioli) e verifica gli spazi a terra.'),
        succulent: t('景天多肉春色最佳，保持大通风与干透浇透，顺便把徒长老桩砍头重新发根。', 'Prime colour and growth season for succulents—soak when fully dry and root crisp stem cuttings.', 'Stagione migliore per colore e crescita delle succulente: bagna a terriccio asciutto e fai talee pulite.'),
        orchid: t('蝴蝶兰新根绿尖萌动时开始极稀兰花液肥；春花球根花谢后剪残花留绿叶养球。', 'Feed orchids lightly once green root tips appear; after bulbs fade, remove spent flowers but keep green foliage to recharge.', 'Concima leggermente le orchidee alla comparsa di nuove punte radicali; lascia le foglie verdi ai bulbi sfioriti.'),
        pet: t('春季添置客厅大盆可选猫狗无毒的发财树或散尾葵，避开琴叶榕与龟背竹等有毒品种。', 'Upgrading a floor corner? Choose ASPCA pet-safe money tree or areca palm instead of toxic ficus or monstera.', 'Per un angolo del soggiorno con animali scegli pachira o palma areca sicure invece di ficus o monstera.'),
      },
      tools: [
        lnk('araceae-guide', '#araceae-check', '天南星科牵引与支架自查', 'Aroid staking & support check', 'Verifica tutori per aracee'),
        lnk('garden', '#mix', '按份配土体积换算器', 'Potting mix ratio calculator', 'Calcolatore proporzioni substrato'),
        lnk('large-plant-guide', '#space-fit', '客厅大盆空间适配计算器', 'Large floor-plant space calculator', 'Calcolatore spazio grandi piante'),
      ],
    },
    {
      seasonKey: 'spring',
      seasonLabel: t('晚春旺长期', 'Late spring surge', 'Fine primavera: crescita piena'),
      headline: t('生长加速：跟上补水节奏、做好入夏前防晒与虫害巡检', 'Fast growth: match watering pace, prep summer shade & scout pests', 'Crescita rapida: adegua le annaffiature e previeni scottature e parassiti'),
      shortWater: t('勤查盆重，防晴热突然干透', 'Check more often on warm days', 'Controlli più frequenti'),
      shortFeed: t('生长期按标签稀释施肥', 'Steady diluted feeding', 'Concimazione regolare diluita'),
      shortAction: t('完成收尾换盆、巡查叶背', 'Finish repots, scout leaf undersides', 'Concludi rinvasi, controlla foglie'),
      water: t(
        '气温逼近初夏，小盆和陶盆水分蒸发加快；把喜湿与耐旱盆分开摆放，避免顺手浇水把耐旱盆淹死。',
        'Small and terracotta pots dry quickly now—group thirsty plants separately from drought-tolerant pots so you don’t overwater the latter.',
        'I vasi piccoli e in terracotta asciugano rapidamente: separa le piante assetate da quelle resistenti alla siccità.'
      ),
      light: t(
        '准备移到阳台/露台度夏的植物必须先放明亮散射阴处适应 7–10 天，直接端出室外半小时就可能晒白叶片。',
        'If moving indoor plants onto a shaded patio for summer, acclimatise them in bright shade for 7–10 days first—direct sun scorches indoor leaves fast.',
        'Se sposti le piante all’aperto, abituale per 7–10 giorni in ombra luminosa: il sole diretto brucia in fretta le foglie cresciute in casa.'
      ),
      feedRepot: t(
        '抓紧完成剩余换盆和扦插（入伏酷暑前让新根长稳）；持续按稀释标签施肥，避免缓释肥与液肥双重叠加。',
        'Wrap up remaining repotting before high summer heat hits; keep liquid feed diluted and avoid doubling up on slow-release granules.',
        'Completa gli ultimi rinvasi prima del caldo estivo ed evita di sommare granuli a lento rilascio e concime liquido.'
      ),
      watch: t(
        '高温闷热前每周翻看常春藤、竹芋和观叶植物叶背，早发现红蜘蛛白点能省下后面数周清理。',
        'Scout undersides of ivy, calatheas, and palms weekly before hot weather accelerates spider-mite breeding.',
        'Controlla ogni settimana il retro di edera, calatee e palme prima che il caldo acceleri il ragnetto rosso.'
      ),
      focus: {
        foliage: t('高大观叶和吊兰生长期需水多，每次浇水记录实际干透天数，为夏季出差做准备。', 'Log real drying cycles for fast-growing foliage now so summer holiday care is effortless.', 'Annota ora i giorni reali di asciugatura delle piante vigorose in vista delle vacanze estive.'),
        succulent: t('为多肉提前准备好遮阳网或通风避雨位，连续闷雨前别再手痒浇透。', 'Prepare summer shade cloth and rain shelter for succulents; skip watering ahead of humid rainstorms.', 'Prepara ombreggiamento e riparo dalla pioggia per le succulente ed evita acqua prima di temporali afosi.'),
        orchid: t('蝴蝶兰避开正午直晒，清晨通风浇水，叶心若不小心沾水用纸巾立刻吸干。', 'Shield orchids from midday glare, water in the morning, and blot any water out of the leaf crown.', 'Ripara le orchidee dal sole di mezzogiorno, bagna al mattino e asciuga subito eventuali gocce nel colletto.'),
        pet: t('如果把花盆搬到阳台，注意室外围栏与落地窗边不要留有毒植物让猫狗啃食。', 'When shifting pots onto balconies or bright patios, double-check pet access around toxic ficus and lilies.', 'Se sposti i vasi sul balcone, verifica che cani e gatti non possano raggiungere ficus o gigli tossici.'),
      },
      tools: [
        lnk('leaf-specks', '#specks-check', '叶背小白点/红蜘蛛早筛', 'Early spider-mite & thrips check', 'Controllo precoce ragnetto e tripidi'),
        lnk('succulent-summer', '#summer-check', '多肉入夏避雨复光自查', 'Summer succulent prep check', 'Preparazione estiva succulente'),
        lnk('window-light', '', '核对西晒/南窗夏季光位', 'Check bright summer window bands', 'Verifica esposizione estiva'),
      ],
    },
    {
      seasonKey: 'summer',
      seasonLabel: t('初夏升温期', 'Early summer heat', 'Inizio estate: caldo crescente'),
      headline: t('防晒控湿：应对高温西晒、暴雨闷热与出差浇水规划', 'Beat rising heat: prevent sun scorch, humid rot & plan travel care', 'Gestisci il caldo: evita scottature, marciumi afosi e organizza le vacanze'),
      shortWater: t('高频检查，清晨浇水更稳', 'Frequent checks; morning watering', 'Controlli frequenti al mattino'),
      shortFeed: t('健康旺长继续薄肥，休眠停肥', 'Light feed active growers; pause resting', 'Leggero solo su piante attive'),
      shortAction: t('西窗拉纱帘、规划假期代管', 'Shade west glass, plan holiday care', 'Schermare ovest, piano vacanze'),
      water: t(
        '改在清晨浇水让根系在升温前吸足水并及时散湿；空调房里靠近出风口的盆土干得快，别和阴角盆一刀切。',
        'Water in the morning so roots hydrate before midday heat; pots near AC airflow dry differently from still corners.',
        'Bagna al mattino prima del picco di calore; i vasi vicini all’aria condizionata asciugano diversamente dagli angoli fermi.'
      ),
      light: t(
        '西向和南向玻璃在午后极易形成“放大镜烤炉”，耐阴与薄叶植物拉薄纱帘或退后 0.5–1 米。',
        'West and south panes heat up rapidly in the afternoon—pull thin-leaved plants back 0.5–1 m or filter glare with a sheer curtain.',
        'Le finestre a sud e ovest si scaldano molto nel pomeriggio: filtra con tenda leggera o arretra le piante sensibili.'
      ),
      feedRepot: t(
        '旺长热带观叶仍可按稀释低浓度施肥；进入高温半休眠的多肉立刻停肥、暂停非紧急换盆。',
        'Keep feeding thriving tropicals lightly, but stop fertilising heat-resting succulents and defer routine repotting.',
        'Continua concimazioni leggere solo sulle tropicali vigorose; sospendi concime e rinvasi sulle succulente a riposo.'
      ),
      watch: t(
        '连续阴雨后第一天突然放晴是晒伤和黑腐高发日！室内吹空调时别让冷风直吹发财树、琴叶榕和竹芋。',
        'The first bright sunny day after overcast rain is prime scorch and rot weather; keep AC blasts off ficus and calatheas.',
        'Il primo giorno di sole forte dopo giorni nuvolosi causa scottature e marciumi; evita getti diretti di aria condizionata.'
      ),
      focus: {
        foliage: t('水培瓶夏天温度高、阳光强，记得给透明玻璃套遮光罩并每周换水洗瓶防发浑。', 'Warm bright rooms breed algae in hydroponic jars—slip clear glass into an opaque sleeve and refresh water weekly.', 'Con il caldo le alghe crescono in fretta in idrocoltura: scherma i lati del vetro e cambia l’acqua ogni settimana.'),
        succulent: t('超过 30°C 开始控水遮阴，浇水只在傍晚通风好时沿盆边少量给水，绝不闷湿过夜。', 'Above 30°C, shade succulents and water sparingly along the rim only on breezy evenings.', 'Sopra i 30°C ombreggia le succulente e bagna poco solo la sera con buona ventilazione.'),
        orchid: t('加强空气流通防细菌性软腐，喷雾后确保叶片 1 小时内干爽。', 'Prioritise gentle airflow to prevent bacterial soft rot and never leave water sitting in leaf crowns.', 'Favorisci il ricambio d’aria per prevenire marciumi batterici e non lasciare acqua nel colletto.'),
        pet: t('夏天若准备使用肥皂水或园艺油清虫，务必先把猫狗带离房间并等叶面彻底干透再放回。', 'If treating summer pests with insecticidal soap or horticultural oil, keep pets out until foliage dries completely.', 'Se usi sapone molle o oli contro i parassiti, tieni cani e gatti lontani finché le foglie sono asciutte.'),
      },
      tools: [
        lnk('travel-water', '#travel-check', '出门旅行分盆托管自查', 'Holiday watering group planner', 'Piano annaffiature per vacanze'),
        lnk('water-cloudy', '#water-cloudy-check', '夏季水培防浑水自查', 'Summer cloudy-jar check', 'Verifica acqua torbida estiva'),
        lnk('garden', '', '打印夏季托养检查单', 'Print plant-sitter care sheet', 'Stampa scheda per chi cura le piante'),
      ],
    },
    {
      seasonKey: 'summer',
      seasonLabel: t('盛夏酷暑期', 'Mid-summer peak heat', 'Piena estate: picco di calore'),
      headline: t('稳度酷暑：通风降温、防叶螨爆发与多肉严控水', 'Peak heat survival: airflow, spider-mite vigilance & succulent restraint', 'Superare il caldo: ventilazione, controllo ragnetto e poca acqua alle succulente'),
      shortWater: t('热带勤查，多肉极少控水', 'Check tropicals often; rest succulents', 'Controlla tropicali; frena succulente'),
      shortFeed: t('高温超 32°C 暂停施肥', 'Pause fertiliser above 32°C', 'Sospendi concime oltre 32°C'),
      shortAction: t('加强通风、查叶螨与防晒', 'Boost airflow, check mites & shade', 'Arieggia, controlla parassiti e ombra'),
      water: t(
        '热带观叶（绿萝、龟背竹、蕨类）需水达全年高点，务必先摸深土再浇透沥干；多肉则相反，宁干皱不闷湿。',
        'Tropical foliage hits peak thirst—check deep mix frequently and drain well—while heat-dormant succulents stay far safer dry.',
        'Le tropicali consumano il massimo dell’acqua (controlla spesso e fai scolare), mentre le succulente a riposo restano più sicure asciutte.'
      ),
      light: t(
        '拉起防晒薄帘过滤正午到 16 点的烈日，但别把房间全天拉黑导致耐阴植物闷暗烂根。',
        'Filter harsh noon–4 pm glare with sheer curtains without plunging the whole room into dark stale shade.',
        'Filtra il sole dalle 12 alle 16 con tende leggere senza lasciare la stanza al buio tutto il giorno.'
      ),
      feedRepot: t(
        '室内持续闷热高于 32°C 时一律暂停施肥和换盆，减少根系渗透压负担，优先保通风与稳根。',
        'Pause fertiliser and repotting whenever indoor temperatures stay above 32°C to avoid scorching heat-stressed roots.',
        'Sospendi concime e rinvasi se in casa si superano i 32°C per non stressare le radici.'
      ),
      watch: t(
        '7 月是红蜘蛛、蓟马和多肉黑腐的头号爆发期：看到叶片失绿细点立刻白纸拍叶，看到透明果冻叶立刻隔离停水。',
        'Peak month for spider mites, thrips, and succulent collapse—run the white-paper tap test at the first sign of stippling.',
        'Mese di picco per ragnetto rosso, tripidi e marciume delle succulente: usa subito la prova su carta bianca ai primi puntini.'
      ),
      focus: {
        foliage: t('给蕨类和竹芋用湿卵石托盘或加湿器稳湿度，避免空调热冷风直吹导致焦边卷叶。', 'Stabilise humidity for ferns and calatheas away from direct AC streams to prevent curled brown edges.', 'Mantieni umidità stabile per felci e calatee lontano dai getti del condizionatore.'),
        succulent: t('用电风扇微风吹拂改善闷热，发现 1–2 片透明化水叶立刻清理隔离并 24 小时复查。', 'Run gentle fan airflow in humid rooms; isolate immediately if even 1–2 leaves turn translucent.', 'Usa una leggera ventilazione contro l’afa e isola subito al primo segnale di foglie traslucide.'),
        orchid: t('夏季蝴蝶兰主攻长新叶和新根，保持散射光与透气树皮，暂不追求高温催花。', 'Summer is leaf-and-root building season for Phalaenopsis—keep airy media and bright shade, not flower forcing.', 'In estate la Phalaenopsis costruisce foglie e radici: punta su luce filtrata e substrato arioso.'),
        pet: t('假期请朋友上门照顾时，从“我的花园”导出并打印带宠物安全标注的托养手册。', 'Heading away? Print the sitter handbook from My Garden with clear per-pot watering and pet-safety notes.', 'Se parti in vacanza, stampa da Il mio giardino la scheda con istruzioni per vaso e note di sicurezza animali.'),
      },
      tools: [
        lnk('diagnose', '', '黄叶/化水/白点综合诊断向导', 'Open Symptom Diagnosis Wizard', 'Apri diagnosi guidata sintomi'),
        lnk('succulent-collapse', '#succulent-check', '多肉化水紧急自查', 'Succulent collapse emergency check', 'Verifica emergenza succulente'),
        lnk('travel-water', '#travel-check', '出差/假期浇水方案自查', 'Holiday watering check', 'Verifica cure in vacanza'),
      ],
    },
    {
      seasonKey: 'summer',
      seasonLabel: t('晚夏过渡期', 'Late summer transition', 'Fine estate: transizione'),
      headline: t('防秋老虎：维持通风补水，提前规划秋季球根与换盆', 'Guard against late heat waves while planning autumn bulbs & tidy-ups', 'Gestisci le ultime ondate di caldo e pianifica i bulbi autunnali'),
      shortWater: t('保持实测，防暴热失水', 'Stay alert during late heat waves', 'Attenzione alle ultime ondate calde'),
      shortFeed: t('凉爽后可补最后几轮薄肥', 'Light feed as heat eases', 'Leggero quando cala il caldo'),
      shortAction: t('冲盐洗盆、预订秋植球根', 'Flush salt buildup, order bulbs', 'Risciacqua sali, ordina i bulbi'),
      water: t(
        '连续夏季施肥和自来水浇灌后，如果盆沿出现白圈且盆土排水畅通，可借一次需水日用清水慢淋排走多余盐分。',
        'After months of summer watering and feeding, flush well-draining pots with plain water on a regular watering day if white mineral rings appear.',
        'Dopo mesi di annaffiature estive, risciacqua con acqua pulita i vasi ben drenanti se compaiono aloni bianchi di sali.'
      ),
      light: t(
        '日落开始提前，但午后西晒依然毒辣；等气温明显转凉后再把拉开的薄纱帘慢慢收回。',
        'Days shorten slightly yet late-summer afternoon glare stays strong—keep sheer protection until heat truly breaks.',
        'Le giornate si accorciano leggermente ma il sole pomeridiano resta forte: mantieni le schermature finché cala il caldo.'
      ),
      feedRepot: t(
        '气温跌回 28°C 以下时，活跃生长的绿植可再补 1–2 次薄肥；想冬天室内看风信子/郁金香的现在就可以用花期倒推计算器规划春化日期。',
        'Once indoor heat drops below 28°C, resume light feeding briefly—and use the Bulb Bloom Planner now if you want winter indoor hyacinths or tulips.',
        'Sotto i 28°C puoi riprendere brevemente concimazioni leggere; pianifica ora con il Calcolatore bulbi le fioriture invernali.'
      ),
      watch: t(
        '夏末虫口密度常达高峰，清查吊盆、藤本与室外露养盆底（把室外盆搬回前先排查蜗牛、蚂蚁和介壳虫）。',
        'Late summer is high pest season—check hanging baskets and inspect outdoor-summered pots carefully before bringing them back inside.',
        'Fine estate ha il picco di parassiti: controlla i vasi appesi e ispeziona bene le piante tenute fuori prima di rientrarle.'
      ),
      focus: {
        foliage: t('修剪夏季疯长的绿萝/常春藤老藤，给大叶植物淋浴冲灰并彻底沥干通风。', 'Trim unruly summer vines and give sturdy broad-leaved plants a gentle lukewarm dust rinse.', 'Accorcia i tralci estivi troppo lunghi e pulisci dalla polvere le foglie grandi con una doccia tiepida.'),
        succulent: t('晚夏夜温稍降时切忌立刻猛浇大水，等真正凉爽干燥再循序恢复正常浇透。', 'Resist heavy watering during early cool nights—wait until daytime heat also eases before soaking.', 'Non esagerare con l’acqua alle prime sere fresche: attendi che cali anche il caldo diurno.'),
        orchid: t('检查水苔表面盐霜与气生根，为秋季 8–10°C 昼夜温差促花芽做好根系准备。', 'Check moss for salt crust and ensure strong roots ahead of autumn’s cool-night spike trigger.', 'Verifica eventuali sali sul substrato e prepara radici forti in vista degli sbalzi termici autunnali.'),
        pet: t('网购秋植郁金香、风信子和水仙种球时记住它们对猫狗有毒，储存冷藏箱时务必密封贴标。', 'Ordering autumn bulbs (tulip, hyacinth, daffodil)? All are toxic to cats and dogs—store and chill in sealed labelled containers.', 'Se acquisti bulbi autunnali (tulipani, giacinti, narcisi), ricorda che sono tossici per cani e gatti: conservali chiusi e fuori portata.'),
      },
      tools: [
        lnk('soil-crust', '#soil-crust-check', '排查盆沿盐霜与淋洗自查', 'Mineral salt crust check', 'Verifica depositi salini'),
        lnk('bulb-flower-guide', '#bulb-planner', '冬季球根花期倒推计算器', 'Bulb bloom backwards planner', 'Calcolatore fioritura bulbi'),
        lnk('pest-article', '#compare', '夏末虫害清理对比指南', 'Late-summer pest treatment guide', 'Guida gestione parassiti'),
      ],
    },
    {
      seasonKey: 'autumn',
      seasonLabel: t('早秋温和期', 'Early autumn balance', 'Inizio autunno: equilibrio'),
      headline: t('二次小高峰：露养植物回室检疫、最后一批换盆与蝴蝶兰促花芽', 'Gentle second wind: bring patio pots inside, last repots & orchid spike prep', 'Seconda fase mite: rientro piante, ultimi rinvasi e stimolo orchidee'),
      shortWater: t('干速放缓，逐步拉长间隔', 'Drying slows slightly; re-check', 'Asciugatura più lenta'),
      shortFeed: t('本月收尾施肥（减半浓度）', 'Final half-strength feedings', 'Ultime concimazioni leggere'),
      shortAction: t('室外盆检疫入室、最后换盆', 'Quarantine patio pots, final repots', 'Quarantena rientro, ultimi rinvasi'),
      water: t(
        '白昼缩短、气温转凉，盆土蒸发速度开始下降；不要沿用盛夏的浇水间隔，重新用木签和盆重核对。',
        'Shorter days and cooler air slow drying—drop peak-summer watering habits and rely on pot weight again.',
        'Giornate più corte e aria fresca rallentano l’asciugatura: abbandona il ritmo estivo e ricontrolla sempre il peso.'
      ),
      light: t(
        '太阳高度角回落，之前退到房间深处的植物可慢慢挪回窗边亮区，趁温和秋光积累越冬养分。',
        'As sun softens, shift indoor plants closer to windows so they bank energy before winter.',
        'Con il sole più mite riavvicina le piante alle finestre per accumulare energie prima dell’inverno.'
      ),
      feedRepot: t(
        '这是冬季休眠前最后一次适合补救性换盆和扦插的温和窗口；大多数室内植物在本月施完最后一次减半液肥后准备停肥。',
        'Last gentle window for needed repots before winter dormancy; give active growers their final half-strength feed of the year.',
        'Ultima finestra mite per eventuali rinvasi prima dell’inverno; fai le ultime concimazioni leggere dell’anno.'
      ),
      watch: t(
        '把夏天搬去阳台/院子的盆栽趁夜间跌破 12–15°C 前移回室内，入室前冲洗叶背并查盆底孔，隔离 2 周防带虫进屋。',
        'Bring outdoor-summered tropicals inside before night lows dip below 12–15°C; rinse foliage, inspect drain holes, and quarantine 2 weeks.',
        'Rientra le tropicali prima che le minime scendano sotto 12–15°C; lava le foglie, controlla i fori e isola per 2 settimane.'
      ),
      focus: {
        foliage: t('刚搬回室内的龟背竹、琴叶榕会有短暂适应期，先放在光线最接近室外阴影的亮窗边减少落叶。', 'Place returning patio ficus and monstera in your brightest indirect window to soften indoor transition drop.', 'Posiziona le piante rientrate dal balcone davanti alla finestra più luminosa per ridurre la caduta da adattamento.'),
        succulent: t('早秋温差大、光线柔和，是多肉全年最容易上色出状态、恢复根系饱满的季节。', 'Crisp early-autumn light and cool nights revive succulents—resume full soak-and-dry cycles.', 'Luce mite e notti fresche risvegliano le succulente: riprendi annaffiature complete a terriccio asciutto.'),
        orchid: t('给蝴蝶兰创造 2–4 周夜间 14–16°C 的温和凉意（白昼 22–25°C），是诱导抽新花梗的关键信号。', 'Giving moth orchids 2–4 weeks of cooler nights (14–16°C vs 22–25°C days) triggers new flower spikes.', 'Offrire 2–4 settimane di notti fresche (14–16°C contro 22–25°C di giorno) stimola nuovi steli nelle Phalaenopsis.'),
        pet: t('室外回屋的植物重新进入宠物活动区，记得把有毒盆栽放回猫狗够不到的花架。', 'As patio pots return indoors, verify toxic plants go straight back onto pet-inaccessible shelves.', 'Con il rientro dei vasi dal balcone, riponi subito le piante tossiche su mensole fuori dalla portata degli animali.'),
      },
      tools: [
        lnk('window-light', '', '回室选最亮窗位匹配器', 'Pick brightest indoor return spot', 'Scegli la finestra migliore al rientro'),
        lnk('phalaenopsis-care', '#phalaenopsis-check', '蝴蝶兰促花梗与护根自查', 'Orchid spike & root check', 'Verifica steli e radici Phalaenopsis'),
        lnk('pest-article', '#compare', '回室前防带虫检疫清单', 'Pre-indoor pest quarantine guide', 'Controllo parassiti al rientro'),
      ],
    },
    {
      seasonKey: 'autumn',
      seasonLabel: t('仲秋降温期', 'Mid-autumn slowdown', 'Pieno autunno: rallentamento'),
      headline: t('转入越冬节奏：全面停肥、启动球根冷藏并调校秋冬光位', 'Shift toward winter: stop feeding, start bulb chilling & adjust light', 'Verso l’inverno: stop al concime, freddo per i bulbi e nuova luce'),
      shortWater: t('明显减少，严防盆底积冷湿', 'Cut back; avoid cold soggy bottoms', 'Riduci molto, evita ristagni freddi'),
      shortFeed: t('全面停肥（除补光旺长株）', 'Stop feeding (except lit growers)', 'Stop concime'),
      shortAction: t('启动球根春化、清洗窗玻璃', 'Start bulb chilling, clean windows', 'Avvia freddo bulbi, pulisci vetri'),
      water: t(
        '浇水间隔通常比夏天拉长一半以上；阴雨连绵时宁可多等几天，冷湿盆土是最容易闷烂热带根系的组合。',
        'Watering intervals often stretch 50%+ longer now—cool, soggy soil is the fastest route to autumn root rot.',
        'Gli intervalli si allungano di oltre il 50%: terriccio freddo e bagnato è la causa più rapida di marciume.'
      ),
      light: t(
        '擦亮窗玻璃和叶片灰尘，能白白多赚 15%–20% 宝贵秋冬季自然光；检查是否需要给暗角绿植添置定时 LED 植物灯。',
        'Clean both window glass and dusty leaves to reclaim 15–20% daylight, and set up timed LED grow lights for dim corners.',
        'Pulisci vetri e foglie per recuperare il 15–20% di luce naturale e valuta una lampada LED con timer per gli angoli bui.'
      ),
      feedRepot: t(
        '全面停肥（除非在强效植物灯下持续抽新叶）；停止常规换盆。开始把风信子、郁金香、水仙球根放入 4–9°C 冷藏春化。',
        'Stop feeding and routine repotting; begin 4–9°C cold-chilling hyacinth, tulip, and daffodil bulbs for winter blooms.',
        'Sospendi concime e rinvasi; avvia il periodo di freddo a 4–9°C per giacinti, tulipani e narcisi da forzare in casa.'
      ),
      watch: t(
        '开暖气/地暖前提前检查花盆与暖气片距离（至少隔开 1 米），避免第一天供暖就把竹芋和蕨类烤干。',
        'Before turning heaters on, move pots at least 1 metre away from radiators and vents so dry heat doesn’t crisp leaves overnight.',
        'Prima di accendere i termosifoni, sposta i vasi ad almeno 1 metro dalle fonti di calore per evitare bruciature improvvise.'
      ),
      focus: {
        foliage: t('少量最底层老叶发黄脱落属于秋日换叶常态；若中上部成片发黄则立刻停水查根。', 'A few yellowing lowest leaves are normal autumn shedding; widespread upper yellowing signals overwatering.', 'Qualche foglia bassa gialla è normale in autunno; un ingiallimento diffuso indica invece eccesso d’acqua.'),
        succulent: t('逐步延长多肉与仙人掌断水周期，露养盆在夜温跌破 5–8°C 前全部搬进明亮室内。', 'Stretch succulent watering further and move frost-tender pots indoors before nights fall below 5–8°C.', 'Dirada molto l’acqua alle succulente e rientra i vasi sensibili prima che le notti scendano sotto 5–8°C.'),
        orchid: t('秋凉后留意蝴蝶兰叶腋伸出的光滑扁头新花梗（不同于圆润带绿尖的气生根），避免碰断。', 'Watch leaf axils for smooth, mitten-tipped orchid flower spikes (distinct from round-tipped aerial roots).', 'Cerca alle ascelle i nuovi steli fiorali (punta schiacciata, diversa dalla punta tonda delle radici aeree).'),
        pet: t('如果把球根种球放进家用冰箱冷藏，务必远离苹果/香蕉（防乙烯消苞）且贴好警示防误拿。', 'Chill bulbs in sealed labelled bags away from ripening apples/bananas (ethylene ruins buds) and out of pet reach.', 'Conserva i bulbi al freddo ben chiusi, lontano da mele/banane (l’etilene rovina i boccioli) e fuori portata.'),
      },
      tools: [
        lnk('bulb-flower-guide', '#bulb-planner', '计算球根冷藏与移入日期', 'Calculate bulb chilling & forcing dates', 'Calcola date freddo e forzatura bulbi'),
        lnk('lighting-guide', '#lighting-check', '秋冬自然光与补光灯自查', 'Autumn daylight & grow-light check', 'Verifica luce e lampade autunnali'),
        lnk('watering-guide', '#waterLog', '更新秋冬浇水间隔记录', 'Update autumn watering log', 'Aggiorna il diario annaffiature'),
      ],
    },
    {
      seasonKey: 'autumn',
      seasonLabel: t('深秋入冬期', 'Late autumn prep', 'Tardo autunno: preparazione inverno'),
      headline: t('防寒保湿：开启暖气后的湿度平衡、低光控水与防冷风', 'Cold-weather setup: balance heater dryness, cut water & block draughts', 'Assetto invernale: bilancia i termosifoni, riduci l’acqua e blocca spifferi'),
      shortWater: t('拉长至 1.5–2 倍间隔', 'Stretch intervals 1.5–2× longer', 'Intervalli lunghi 1,5–2×'),
      shortFeed: t('全月停肥', 'Pause fertiliser', 'Niente concime'),
      shortAction: t('远离暖气风口、稳定湿度', 'Move from heaters, steady humidity', 'Allontana da termosifoni, cura umidità'),
      water: t(
        '低光照与低温双重叠加，几乎所有观叶植物耗水明显下降；每次浇水前把手指探深一点再决定。',
        'Dimmer days and cooler rooms cut water demand sharply—test deeper into the pot before pouring.',
        'Meno luce e stanze più fresche riducono il fabbisogno idrico: controlla più in profondità prima di bagnare.'
      ),
      light: t(
        '白昼已接近全年最短，如果加装了 LED 植物灯，用定时插座固定每天 8–10 小时开灯，切勿 24 小时常亮。',
        'Days are near their shortest—put LED grow lights on an 8–10 hour daily timer and always leave a dark night rest.',
        'Le giornate sono quasi al minimo: imposta le lampade LED su 8–10 ore al giorno con timer lasciando sempre il buio notturno.'
      ),
      feedRepot: t(
        '保持停肥停换盆；顺便用“我的花园”导出一次 JSON 备份，记录下每盆植物入冬前的健康基线。',
        'Stay off fertiliser and repotting; export a JSON backup from My Garden to keep your pre-winter plant notes safe.',
        'Mantieni sospesi concime e rinvasi; esporta un backup JSON da Il mio giardino per conservare i tuoi appunti.'
      ),
      watch: t(
        '供暖季最常见的两大杀手：紧贴暖气片被烤焦，或因为“觉得干”而给休眠湿土反复浇水导致烂根。',
        'Two classic heating-season traps: radiator scorch and watering dormant damp soil simply because room air feels dry.',
        'Due errori classici con i termosifoni: foglie bruciate dal calore e troppe annaffiature solo perché l’aria sembra secca.'
      ),
      focus: {
        foliage: t('把喜湿的竹芋、蕨类集中成小组摆放（形成局部微气候），提高湿度比单盆喷水更稳。', 'Cluster humidity-loving calatheas and ferns together to raise local humidity more steadily than misting.', 'Raggruppa calatee e felci tra loro per creare un microclima più umido e costante della nebulizzazione.'),
        succulent: t('沙漠仙人掌与多数多肉进入低温休眠，保持明亮干燥；蟹爪兰等圣诞附生仙人掌反而在孕蕾，需保持微潮明亮。', 'Desert cacti rest dry and bright, while holiday/Christmas cacti set buds now and need light even moisture.', 'I cactus desertici riposano asciutti; i cactus natalizi invece preparano i boccioli e vogliono leggera umidità.'),
        orchid: t('抽出的蝴蝶兰花梗用小夹子轻轻固定在支柱上，保持朝向光源不变，花苞膨大前不要猛转花盆。', 'Clip emerging orchid spikes gently to stakes and stop rotating the pot once buds form.', 'Fissa delicatamente gli steli di orchidea al tutore e non ruotare il vaso quando i boccioli ingrossano.'),
        pet: t('节日前购买装饰绿植（如常春藤、一品红、圣诞冬青）前，务必核对猫狗安全性。', 'Before buying festive winter plants (ivy, poinsettia, holly), check pet toxicity carefully.', 'Prima di acquistare piante natalizie o decorative (edera, stella di Natale), verifica la tossicità per gli animali.'),
      },
      tools: [
        lnk('cactus-guide', '#cactus-check', '沙漠仙人掌 vs 蟹爪兰区分自查', 'Desert vs holiday cactus check', 'Verifica cactus desertici vs natalizi'),
        lnk('diagnose', '', '深秋黄叶与焦边诊断向导', 'Autumn yellow-leaf diagnosis', 'Diagnosi foglie gialle autunnali'),
        lnk('garden', '', '导出我的花园 JSON 备份', 'Back up My Garden JSON', 'Esporta backup JSON giardino'),
      ],
    },
    {
      seasonKey: 'winter',
      seasonLabel: t('初冬低光期', 'Early winter solstice', 'Inizio inverno: solstizio'),
      headline: t('全年最短日照：极简养护、护住花苞与节假日安全摆位', 'Shortest days of the year: minimal watering, protect blooms & festive pet safety', 'Giorni più corti dell’anno: cure minime, proteggi i boccioli e sicurezza animali'),
      shortWater: t('全年最低，宁干勿湿', 'Lowest of the year; err dry', 'Minimo annuo; meglio asciutto'),
      shortFeed: t('全月停肥', 'No fertiliser', 'Niente concime'),
      shortAction: t('防冷窗冻伤、节假日托管', 'Block window chill, holiday prep', 'Proteggi dal gelo, piano feste'),
      water: t(
        '冬至前后自然光全年最弱，多数室内植物进入低耗水模式。每次浇水用室温水并确保 15 分钟内倒净托盘余水。',
        'Around solstice, indoor daylight hits its annual low. Use room-temperature water sparingly and drain every drop from saucers.',
        'Intorno al solstizio la luce è al minimo annuale: usa poca acqua a temperatura ambiente e svuota bene i sottovasi.'
      ),
      light: t(
        '把耐寒差的热带植物远离夜里拉帘后的冰冷玻璃，开门通风换气时避免寒风直接灌到叶片上。',
        'Keep tropicals inside night curtains away from freezing glass, and shield foliage when airing out rooms in cold air.',
        'Tieni le tropicali al riparo dal vetro gelido dietro le tende e proteggile dalle folate fredde quando arieggi la stanza.'
      ),
      feedRepot: t(
        '不施肥、不换盆；按倒推日历将已完成冷藏生根的风信子或纸白水仙移入温暖散射光室内催花。',
        'Skip feeding and repotting; bring properly chilled, rooted hyacinth or paperwhite bulbs into warm bright rooms per your bloom schedule.',
        'Niente concime né rinvasi; sposta in luce calda i bulbi già radicati al freddo seguendo il calendario di forzatura.'
      ),
      watch: t(
        '年底外出过节前先按实测干速分组：多数耐旱盆冬季撑 10–15 天毫无压力，千万别在出门前“多浇点保险水”把根泡烂！',
        'Travelling for holidays? In winter most pots last far longer than you think—never give an “extra insurance soak” right before leaving.',
        'Parti per le feste? In inverno molti vasi resistono a lungo: non fare mai un’annaffiatura “di scorta” eccessiva prima di partire.'
      ),
      focus: {
        foliage: t('虎皮兰、金钱树、发财树冬季最怕冷湿烂根，出门前干一点反而最安全。', 'Snake plants, ZZ plants, and money trees rot quickly in cold damp mix—slightly dry is safest over holidays.', 'Sansevieria, zamioculcas e pachira marciscono con il freddo umido: meglio leggermente asciutte durante le feste.'),
        succulent: t('多肉与仙人掌在明亮冷凉窗台几乎断水越冬，注意玻璃结霜时垫纸板隔寒。', 'Keep succulents bright and nearly dry; slip cardboard between pots and frosty window panes on freezing nights.', 'Tieni le succulente alla luce e quasi asciutte, proteggendole dal vetro gelato nelle notti più fredde.'),
        orchid: t('蝴蝶兰与纸白水仙迎来花期，远离暖气口和圣诞果盘，避免刚鼓起的花苞发黄掉落。', 'Keep blooming orchids and paperwhites clear of heaters and holiday fruit bowls to prevent bud blast.', 'Tieni orchidee e narcisi in fiore lontani da termosifoni e cesti di frutta per evitare la caduta dei boccioli.'),
        pet: t('节假日访客多、花礼多，收到未知花束或盆栽立刻用宠物安全自查表核对（尤其警惕百合对猫的剧毒）。', 'Received holiday gift plants or bouquets? Check every species on our Pet-Safety Checker (especially lilies around cats).', 'Hai ricevuto piante o bouquet per le feste? Controlla subito la sicurezza per cani e gatti (massima attenzione ai gigli per i gatti).'),
      },
      tools: [
        lnk('travel-water', '#travel-check', '年底外出分盆托管自查', 'Holiday travel watering check', 'Verifica cure durante le feste'),
        lnk('pet-safety', '', '节日花礼猫狗安全自查', 'Holiday gift pet-safety check', 'Verifica sicurezza piante regalo'),
        lnk('bulb-flower-guide', '#bulb-planner', '催花球根移室节点核对', 'Check bulb forcing milestone', 'Controlla tappe forzatura bulbi'),
      ],
    },
  ];

  const payload = {
    months: monthNames,
    seasons,
    labels: {
      southNote: t(
        '已自动切换南半球季节：南半球 {m} 对应 {s} 养护节奏。',
        'Southern Hemisphere active: {m} follows the {s} care cycle.',
        'Emisfero sud attivo: {m} segue il ciclo stagionale {s}.'
      ),
      northNote: t(
        '北半球 {m} · {s}',
        'Northern Hemisphere · {m} · {s}',
        'Emisfero nord · {m} · {s}'
      ),
      waterTitle: t('浇水与湿度', 'Watering & humidity', 'Annaffiature e umidità'),
      lightTitle: t('光照与温度', 'Light & temperature', 'Luce e temperatura'),
      feedTitle: t('施肥、换盆与繁殖', 'Feeding, repotting & propagation', 'Concime, rinvaso e talee'),
      watchTitle: t('本月高发隐患', 'Monthly watch-out', 'Rischi del mese'),
      focusTitles: {
        all: t('四大品类本月要点速览', 'Highlights by plant type this month', 'Punti chiave per tipo di pianta'),
        foliage: t('观叶与客厅大盆专项提醒', 'Tropical foliage & floor trees focus', 'Focus piante da foglia e grandi piante'),
        succulent: t('多肉、仙人掌与耐旱植物专项提醒', 'Succulents, cacti & drought-tolerant focus', 'Focus succulente, cactus e resistenti'),
        orchid: t('蝴蝶兰与球根花卉专项提醒', 'Orchids & flowering bulbs focus', 'Focus orchidee e bulbi da fiore'),
        pet: t('养猫狗家庭本月专项提醒', 'Pet-safe household focus (cats & dogs)', 'Focus case con cani e gatti'),
      },
      focusLabels: {
        foliage: t('观叶/大盆', 'Foliage & trees', 'Foglia e grandi'),
        succulent: t('多肉/耐旱', 'Succulents', 'Succulente'),
        orchid: t('兰花/球根', 'Orchids & bulbs', 'Orchidee e bulbi'),
        pet: t('猫狗安全', 'Pet-safe homes', 'Cani e gatti'),
      },
      toolsTitle: t('本月最常用工具与指南：', 'Best tools & guides for this month:', 'Strumenti e guide migliori per questo mese:'),
      copied: t('已复制当前月度日历链接', 'Calendar link copied', 'Link calendario copiato'),
      icsSaved: t('已导出全年 12 个月养护提醒（每月 1 日，每年重复），可导入手机或电脑日历。', 'Saved 12 monthly reminders (1st of each month, repeating yearly)—import into any calendar app.', 'Salvati 12 promemoria mensili (il 1° di ogni mese, ogni anno): importali nel tuo calendario.'),
      icsPrefix: t('植物养护', 'Plant care', 'Cura piante'),
      icsFile: t('plant-care-12-months', 'plant-care-12-months', 'cura-piante-12-mesi'),
      statusFmt: t(
        '当前查看：{hem} · {m}（{s}）',
        'Viewing: {hem} · {m} ({s})',
        'Stai vedendo: {hem} · {m} ({s})'
      ),
      hemNorth: t('北半球', 'Northern Hemisphere', 'Emisfero nord'),
      hemSouth: t('南半球', 'Southern Hemisphere', 'Emisfero sud'),
    },
  };

  const monthOptions = monthNames
    .map((m, idx) => `<option value="${idx + 1}"${idx === 0 ? ' selected' : ''}>${esc(m)}</option>`)
    .join('');

  const tableRows = seasons
    .map((s, idx) => {
      const southMonth = monthNames[(idx + 6) % 12];
      return `<tr>
        <th scope="row">${esc(monthNames[idx])}<small class="cal-south-sub">${esc(t(`（南半球 ${southMonth}）`, `(South: ${southMonth})`, `(Sud: ${southMonth})`))}</small></th>
        <td>${esc(s.seasonLabel)}</td>
        <td>${esc(s.shortWater)}</td>
        <td>${esc(s.shortFeed)}</td>
        <td>${esc(s.shortAction)}</td>
      </tr>`;
    })
    .join('\n');

  const faqs = calendarFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '室内植物的浇水、施肥、换盆与防虫节奏随季节剧烈变化。切换南北半球、月份与关注品类，立刻查看本月该做和该停的关键动作，并支持一键打印成冰箱贴月度检查单或分享链接。',
      'Indoor watering, feeding, repotting, and pest risk shift dramatically across the year. Choose your hemisphere, month, and plant focus to see exactly what to do—and what to pause—right now, or print a clean monthly fridge checklist.',
      'Annaffiature, concimazioni, rinvasi e rischi di parassiti cambiano molto durante l’anno. Scegli emisfero, mese e categoria di piante per vedere cosa fare e cosa sospendere adesso, oppure stampa la scheda mensile.'
    )
  )}</p>
<form id="cal-form" class="wl-controls" aria-label="${esc(t('选择半球、月份与养护品类', 'Select hemisphere, month and plant focus', 'Scegli emisfero, mese e categoria'))}">
  <div class="wl-grid-inputs">
    <label for="cal-hemisphere">${esc(t('所在半球', 'Hemisphere', 'Emisfero'))}
      <select id="cal-hemisphere">
        <option value="north" selected>${esc(t('北半球（中国 / 欧美 / 日本）', 'Northern Hemisphere (US / Europe / Asia)', 'Emisfero nord (Italia / Europa / USA)'))}</option>
        <option value="south">${esc(t('南半球（澳新 / 南美 / 南非 — 自动对调季节）', 'Southern Hemisphere (AU / NZ / South America — flipped)', 'Emisfero sud (Australia / NZ — stagioni invertite)'))}</option>
      </select>
    </label>
    <label for="cal-month">${esc(t('查看月份', 'Month', 'Mese'))}
      <select id="cal-month">${monthOptions}</select>
    </label>
    <label for="cal-focus">${esc(t('重点关注品类', 'Plant focus', 'Categoria piante'))}
      <select id="cal-focus">
        <option value="all" selected>${esc(t('全部室内植物（通用完整清单）', 'All houseplants (complete checklist)', 'Tutte le piante da interno'))}</option>
        <option value="foliage">${esc(t('观叶与客厅大盆（绿萝 / 龟背竹 / 琴叶榕）', 'Tropical foliage & floor trees', 'Piante da foglia e grandi piante'))}</option>
        <option value="succulent">${esc(t('多肉、仙人掌与耐旱植物（虎皮兰 / 金钱树）', 'Succulents, cacti & drought-tolerant', 'Succulente, cactus e resistenti'))}</option>
        <option value="orchid">${esc(t('蝴蝶兰、兰花与球根花卉', 'Orchids & flowering bulbs', 'Orchidee e bulbi da fiore'))}</option>
        <option value="pet">${esc(t('养猫狗家庭专项提醒', 'Pet-safe homes (cats & dogs)', 'Case con cani e gatti'))}</option>
      </select>
    </label>
  </div>
  <div class="wl-actions">
    <output id="cal-status" aria-live="polite">${esc(
      t('已默认定位到当前月份，可随时切换任意月份或南北半球。', 'Automatically highlights the current month—switch any month or hemisphere anytime.', 'Evidenzia automaticamente il mese corrente: puoi cambiare mese o emisfero in qualsiasi momento.')
    )}</output>
    <div class="wl-action-btns">
      <button type="button" id="cal-print" class="pet-swap-btn">${esc(t('打印本月养护单', 'Print monthly sheet', 'Stampa scheda del mese'))}</button>
      <button type="button" id="cal-ics-year" class="pet-swap-btn">${esc(t('导出全年 12 个月提醒 (.ics)', 'Download 12-month reminders (.ics)', 'Scarica promemoria 12 mesi (.ics)'))}</button>
      <button type="button" id="cal-copy" class="pet-swap-btn">${esc(t('复制链接', 'Copy link', 'Copia link'))}</button>
      <button type="button" id="cal-reset" class="clear-query" hidden>${esc(t('回到本月', 'Back to current month', 'Torna al mese corrente'))}</button>
    </div>
    <span id="cal-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section id="cal-spotlight" class="cal-spotlight" data-season="winter" aria-live="polite">
  <h2>${esc(seasons[0].headline)}</h2>
  <p>${esc(seasons[0].water)}</p>
</section>
<section class="hub-section" id="cal-year-overview">
  <h2>${esc(t('全年 12 个月室内植物养护总览表', 'Full 12-month indoor plant care overview', 'Panoramica completa dei 12 mesi'))}</h2>
  <p>${esc(
    t(
      '下表按北半球月份排列，并在月名旁标出南半球对应的季节月份；不开启 JavaScript 或直接打印整页也能完整查阅全年重点。',
      'Listed by Northern Hemisphere month with the equivalent Southern Hemisphere month shown alongside—fully readable without JavaScript and ready to print.',
      'Elenco per mese dell’emisfero nord con corrispondenza per l’emisfero sud: leggibile anche senza JavaScript e pronto da stampare.'
    )
  )}</p>
  <div class="table-scroll">
    <table class="cal-table">
      <thead>
        <tr>
          <th scope="col">${esc(t('月份', 'Month', 'Mese'))}</th>
          <th scope="col">${esc(t('季节阶段', 'Phase', 'Fase'))}</th>
          <th scope="col">${esc(t('浇水节奏', 'Watering', 'Annaffiature'))}</th>
          <th scope="col">${esc(t('施肥建议', 'Feeding', 'Concime'))}</th>
          <th scope="col">${esc(t('本月关键动作', 'Key tasks', 'Azioni chiave'))}</th>
        </tr>
      </thead>
      <tbody>
${tableRows}
      </tbody>
    </table>
  </div>
</section>
<section class="hub-section hub-note" id="cal-more-tools">
  <h2>${esc(t('把月度计划落到每一盆植物', 'Turn monthly guidance into per-pot reminders', 'Trasforma il calendario in promemoria per ogni vaso'))}</h2>
  <p><a href="${url('garden')}">${esc(t('我的花园（导出 .ics 提醒与托养单）→', 'My Garden (.ics reminders & sitter sheet) →', 'Il mio giardino (promemoria .ics e scheda) →'))}</a> · <a href="${url('diagnose')}">${esc(t('症状综合诊断向导 →', 'Symptom diagnosis wizard →', 'Diagnosi guidata sintomi →'))}</a> · <a href="${url('window-light')}">${esc(t('窗向光照匹配器 →', 'Window-light matcher →', 'Abbinamento luce finestra →'))}</a> · <a href="${url('tools')}">${esc(t('全部免费工具箱 →', 'All free plant tools →', 'Tutti gli strumenti gratuiti →'))}</a></p>
</section>
<section class="faq-section" id="cal-faq">
  <h2>${esc(t('季节养护常见问题', 'Seasonal care FAQ', 'Domande frequenti sulle cure stagionali'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="calendar-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>
<script defer src="js/calendar-guide.js"></script>`;
}
