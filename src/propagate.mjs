const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Horticultural propagation profiles for all 50 species:
// best: 'water' | 'soil' | 'division' | 'leaf'
// ok: supported methods
// callousDays: [min, max] (0 = pot/water right away)
// rootDays: [min, max] in warm spring/summer bright indirect light
// potDays: [min, max] until ready to transplant or establish
// noteKey: botanical tip / common pitfall key
const PROFILES = {
  'plant-pothos': { best: 'water', ok: ['water', 'soil'], callous: [0, 0], root: [10, 18], pot: [21, 35], rate: 'high', tip: 'node' },
  'plant-heartleaf-philodendron': { best: 'water', ok: ['water', 'soil'], callous: [0, 0], root: [10, 21], pot: [24, 38], rate: 'high', tip: 'node' },
  'plant-monstera': { best: 'water', ok: ['water', 'soil'], callous: [0, 1], root: [18, 35], pot: [42, 65], rate: 'high', tip: 'monstera' },
  'plant-spider': { best: 'water', ok: ['water', 'soil', 'division'], callous: [0, 0], root: [7, 14], pot: [14, 24], rate: 'high', tip: 'pup' },
  'plant-pilea': { best: 'division', ok: ['division', 'water', 'soil'], callous: [0, 0], root: [10, 21], pot: [21, 35], rate: 'high', tip: 'pup' },
  'plant-snake': { best: 'division', ok: ['division', 'water', 'soil', 'leaf'], callous: [2, 3], root: [28, 56], pot: [56, 90], rate: 'high', tip: 'snake' },
  'plant-zz': { best: 'division', ok: ['division', 'soil', 'water', 'leaf'], callous: [1, 2], root: [45, 90], pot: [90, 160], rate: 'med', tip: 'zz' },
  'plant-fiddle': { best: 'water', ok: ['water', 'soil'], callous: [0, 0], root: [28, 56], pot: [56, 84], rate: 'med', tip: 'woody' },
  'plant-rubber-plant': { best: 'water', ok: ['water', 'soil'], callous: [0, 0], root: [24, 49], pot: [49, 75], rate: 'med', tip: 'woody' },
  'plant-peace-lily': { best: 'division', ok: ['division'], callous: [0, 0], root: [10, 21], pot: [14, 28], rate: 'high', tip: 'division_only' },
  'plant-prayer-plant': { best: 'water', ok: ['water', 'soil', 'division'], callous: [0, 0], root: [14, 24], pot: [28, 42], rate: 'high', tip: 'node' },
  'plant-peacock-calathea': { best: 'division', ok: ['division'], callous: [0, 0], root: [14, 28], pot: [21, 35], rate: 'med', tip: 'division_only' },
  'plant-christmas-cactus': { best: 'soil', ok: ['soil', 'water'], callous: [1, 2], root: [18, 30], pot: [30, 45], rate: 'high', tip: 'segment' },
  'plant-jade': { best: 'soil', ok: ['soil', 'leaf'], callous: [2, 4], root: [18, 32], pot: [35, 56], rate: 'high', tip: 'callous' },
  'plant-string-of-pearls': { best: 'soil', ok: ['soil', 'water'], callous: [1, 2], root: [14, 24], pot: [28, 45], rate: 'high', tip: 'layer' },
  'plant-string-of-hearts': { best: 'soil', ok: ['soil', 'water'], callous: [0, 1], root: [14, 24], pot: [28, 45], rate: 'high', tip: 'layer' },
  'plant-anthurium': { best: 'division', ok: ['division'], callous: [0, 0], root: [14, 28], pot: [28, 45], rate: 'med', tip: 'division_only' },
  'plant-cast-iron-plant': { best: 'division', ok: ['division'], callous: [0, 0], root: [21, 35], pot: [35, 56], rate: 'high', tip: 'division_only' },
  'plant-aloe': { best: 'division', ok: ['division'], callous: [1, 2], root: [14, 28], pot: [21, 35], rate: 'high', tip: 'aloe' },
  'plant-haworthia': { best: 'division', ok: ['division'], callous: [1, 2], root: [14, 28], pot: [21, 35], rate: 'high', tip: 'pup' },
  'plant-succulent': { best: 'leaf', ok: ['leaf', 'soil'], callous: [2, 4], root: [14, 28], pot: [42, 70], rate: 'high', tip: 'callous' },
  'plant-pachyphytum': { best: 'leaf', ok: ['leaf', 'soil'], callous: [2, 4], root: [18, 35], pot: [45, 75], rate: 'high', tip: 'callous' },
  'plant-bear-paw': { best: 'soil', ok: ['soil'], callous: [2, 4], root: [21, 38], pot: [42, 65], rate: 'med', tip: 'callous' },
  'plant-golden-barrel': { best: 'division', ok: ['division'], callous: [4, 7], root: [28, 56], pot: [45, 80], rate: 'low', tip: 'cactus_slow' },
  'plant-dragon-bone': { best: 'soil', ok: ['soil'], callous: [4, 7], root: [21, 42], pot: [42, 70], rate: 'high', tip: 'callous' },
  'plant-lithops': { best: 'division', ok: ['division'], callous: [2, 3], root: [28, 56], pot: [45, 90], rate: 'low', tip: 'no_chop' },
  'plant-turtle-back': { best: 'division', ok: ['division'], callous: [0, 0], root: [30, 60], pot: [60, 120], rate: 'low', tip: 'no_chop' },
  'plant-parlor-palm': { best: 'division', ok: ['division'], callous: [0, 0], root: [21, 35], pot: [30, 45], rate: 'med', tip: 'palm' },
  'plant-areca-palm': { best: 'division', ok: ['division'], callous: [0, 0], root: [21, 35], pot: [30, 45], rate: 'med', tip: 'palm' },
  'plant-bird-of-paradise': { best: 'division', ok: ['division'], callous: [0, 0], root: [21, 42], pot: [35, 60], rate: 'med', tip: 'division_only' },
  'plant-fortune': { best: 'water', ok: ['water', 'soil'], callous: [0, 0], root: [21, 42], pot: [42, 65], rate: 'med', tip: 'woody' },
  'plant-dracaena': { best: 'water', ok: ['water', 'soil'], callous: [1, 2], root: [21, 38], pot: [42, 65], rate: 'high', tip: 'cane' },
  'plant-yucca': { best: 'soil', ok: ['soil', 'water'], callous: [2, 4], root: [24, 45], pot: [45, 70], rate: 'high', tip: 'cane' },
  'plant-evergreen': { best: 'water', ok: ['water', 'soil'], callous: [1, 2], root: [21, 35], pot: [38, 60], rate: 'high', tip: 'cane' },
  'plant-lucky-bamboo': { best: 'water', ok: ['water'], callous: [0, 0], root: [14, 28], pot: [28, 45], rate: 'high', tip: 'node' },
  'plant-english-ivy': { best: 'water', ok: ['water', 'soil'], callous: [0, 0], root: [10, 21], pot: [21, 35], rate: 'high', tip: 'node' },
  'plant-hoya': { best: 'water', ok: ['water', 'soil'], callous: [0, 1], root: [14, 28], pot: [30, 49], rate: 'high', tip: 'node' },
  'plant-watermelon-peperomia': { best: 'leaf', ok: ['leaf', 'water', 'soil'], callous: [0, 1], root: [18, 32], pot: [42, 65], rate: 'high', tip: 'peperomia' },
  'plant-fern': { best: 'division', ok: ['division'], callous: [0, 0], root: [14, 24], pot: [21, 35], rate: 'high', tip: 'division_only' },
  'plant-phalaenopsis': { best: 'division', ok: ['division'], callous: [0, 0], root: [45, 90], pot: [60, 120], rate: 'low', tip: 'orchid' },
  'plant-orchid': { best: 'division', ok: ['division'], callous: [0, 0], root: [30, 60], pot: [45, 90], rate: 'med', tip: 'orchid' },
  'plant-dendrobium': { best: 'division', ok: ['division'], callous: [0, 0], root: [28, 56], pot: [45, 75], rate: 'med', tip: 'orchid' },
  'plant-hyacinth': { best: 'division', ok: ['division'], callous: [1, 2], root: [21, 42], pot: [45, 90], rate: 'med', tip: 'bulb' },
  'plant-jasmine': { best: 'soil', ok: ['soil', 'water'], callous: [0, 0], root: [21, 38], pot: [42, 65], rate: 'med', tip: 'woody' },
  'plant-gardenia': { best: 'soil', ok: ['soil', 'water'], callous: [0, 0], root: [28, 49], pot: [56, 84], rate: 'med', tip: 'woody' },
  'plant-water-lily': { best: 'division', ok: ['division'], callous: [0, 0], root: [10, 21], pot: [14, 28], rate: 'high', tip: 'division_only' },
  'plant-pennywort': { best: 'water', ok: ['water', 'division'], callous: [0, 0], root: [7, 14], pot: [14, 24], rate: 'high', tip: 'node' },
  'plant-tillandsia': { best: 'division', ok: ['division'], callous: [0, 0], root: [0, 0], pot: [14, 30], rate: 'high', tip: 'airplant' },
  'plant-sundew': { best: 'division', ok: ['division', 'leaf'], callous: [0, 0], root: [28, 56], pot: [49, 84], rate: 'med', tip: 'bog' },
  'plant-moss': { best: 'division', ok: ['division'], callous: [0, 0], root: [14, 28], pot: [21, 35], rate: 'high', tip: 'moss' },
};

export function propagateFaqs(i) {
  const rows = [
    [
      '水插生根的植物，根长到几厘米时转土培成活率最高？',
      '多数天南星科和观叶水插苗在主根长到 4–6 cm、并且刚冒出少量白色分支侧根时转土最稳妥。根太短（不到 2 cm）吸水能力不足；水培超过半年变成极长“水生根”再转土，反而容易因不适应土壤含氧环境而黄叶缓苗。转土后头 7–10 天保持基质均匀微润即可平稳过渡。',
      'How long should water-propagated roots be before transferring to potting mix?',
      'Aim for 4–6 cm (1.5–2.5 inches) of healthy white primary roots—ideally just as tiny secondary side roots appear. Moving cuttings too early (< 2 cm) stalls establishment, while leaving them in plain water for many months creates water-adapted roots that struggle more during transition. Keep fresh soil evenly damp for the first 7–10 days.',
      'Quanto devono essere lunghe le radici in acqua prima di passare al terriccio?',
      'Il momento migliore è quando le radici principali raggiungono 4–6 cm e spuntano le prime radichette laterali. Trasferire troppo presto (< 2 cm) rallenta la ripresa, mentre lasciarle in acqua per molti mesi rende più difficile l’adattamento al terriccio. Mantieni il substrato leggermente umido per i primi 7–10 giorni.',
    ],
    [
      '为什么有些室内植物只剪一片叶子插水里，永远长不出新苗？',
      '因为绿萝、龟背竹、心叶蔓绿绒、球兰和琴叶榕都必须带“茎节（Node）”里的潜伏芽点才能抽新芽——没有茎节的单叶即便侥幸生出几条根，也只是俗称的“僵尸叶”，很难长出新枝。相反，景天多肉、玉树、西瓜皮椒草、虎皮兰和金钱树才真正支持单叶插繁殖。',
      'Why do single-leaf cuttings of pothos, Monstera, or hoya root without ever growing a new vine?',
      'Aroids, ficus, and hoyas require a stem node containing dormant meristem tissue to produce a new shoot. A single petiole leaf without a node may occasionally sprout roots (“zombie leaf”) yet never grow a vine. True leaf propagation works mainly for succulents, jade, peperomia, snake plant, and ZZ plant.',
      'Perché una singola foglia di pothos, Monstera o hoya a volte radica ma non produce mai nuovi getti?',
      'Aracee, ficus e hoya hanno bisogno di un nodo sul fusto per generare un nuovo germoglio: una foglia senza nodo può fare radici ma resta una “foglia zombie” che non crescerà mai. La talea di sola foglia funziona invece su succulente, giada, peperomia, sansevieria e Zamioculcas.',
    ],
    [
      '多肉、玉树、虎皮兰扦插前为什么要晾干切口（愈伤）？',
      '多肉与厚叶植物切口富含汁液，立刻插进潮湿盆土或水里极易被厌氧细菌侵入导致黑腐化水。把剪好的枝段或叶片放在阴凉通风处平晾 1–4 天，等切面收干结出一层淡淡的哑光保护膜（愈伤组织）再接触微潮颗粒土，烂茎率能直接降低八成以上。',
      'Why must succulent, cactus, and snake plant cuttings callous before touching damp soil?',
      'Fresh succulent cuts ooze sap that invites soft-rot bacteria the moment they sit in damp potting mix. Resting cuttings on a dry shaded surface for 1–4 days lets a dry corky seal (callous) form over the wound, cutting rot losses dramatically.',
      'Perché le talee di succulente, cactus e sansevieria devono cicatrizzare prima di toccare la terra?',
      'I tagli freschi ricchi di linfa marciscono facilmente a contatto con il terriccio umido. Lasciare asciugare la talea all’ombra per 1–4 giorni forma un callo protettivo asciutto che riduce drasticamente il rischio di marciume.',
    ],
    [
      '冬季可以给室内植物扦插繁殖吗？为什么比春夏慢很多？',
      '室内只要有稳定 20°C 以上暖气和明亮散射光（或补光灯），绿萝、吊兰、心叶蔓绿绒等全年都能生根；但如果房间偏冷（15–18°C）且日照短，生根时间通常会拉长 1.5–2 倍，且切口发黑风险更高。对琴叶榕、金钱树或仙人掌等慢生根品种，建议等到春季回暖再动手。',
      'Can you propagate houseplants in winter, or should you wait until spring?',
      'Fast rooters like pothos, spider plant, and heartleaf philodendron still root indoors in winter if kept above 20°C (68°F) under bright light or a grow light, though rooting takes roughly 1.5–2× longer. For slower woody plants, succulents, or divisions, waiting for warmer spring growth boosts success significantly.',
      'Si possono fare talee di piante da interno in inverno o conviene aspettare la primavera?',
      'Specie veloci come pothos, falangio e filodendro radicano anche in inverno con casa sopra i 20°C e buona luce o lampada LED, ma impiegano 1,5–2 volte di più. Per piante lente, legnose o divisioni è preferibile attendere la primavera.',
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function propagateFaqJsonLd(i, canonical) {
  const items = propagateFaqs(i);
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

export function renderPropagateHub(i, url, t, plants, name) {
  const tipTexts = {
    node: t(
      '务必在茎节（气生根小凸点）下方 1 cm 下剪，摘掉浸在水线以下的叶片；每 5–7 天换一次室温清水，放明亮散射光处。',
      'Cut 1 cm below a visible stem node (where leaves and aerial root nubs meet), strip submerged leaves, refresh room-temp water every 5–7 days, and keep in bright indirect light.',
      'Taglia 1 cm sotto un nodo visibile, rimuovi le foglie sommerse, cambia l’acqua a temperatura ambiente ogni 5–7 giorni e tieni in luce diffusa.'
    ),
    monstera: t(
      '龟背竹必须剪到带气生根芽点和腋芽的粗壮主茎节（单剪一片叶柄无法长新藤）。粗茎切口可先晾干 2–4 小时再入水或微润水苔。',
      'Monstera requires a chunky stem section with both an aerial root node and an axillary growth bud—a bare leaf stalk without stem tissue will not grow a new vine. Air-dry thick cuts 2–4 hours before rooting.',
      'La Monstera richiede un nodo sul fusto principale con gemma ascellare: un solo picciolo senza nodo non produrrà mai un nuovo tralcio. Lascia asciugare il taglio 2–4 ore.'
    ),
    pup: t(
      '优先利用母株自带的走茎小苗（吊兰）或土表侧芽（镜面草/玉露）：等小苗自带 3–4 片叶或细小根点再分离，移栽几乎零缓苗。',
      'Use natural offsets, runners, or soil-line pups once they hold 3–4 leaves (ideally with small starter roots)—separation succeeds far faster than leaf cuttings.',
      'Usa i polloni basali o gli stoloni già dotati di 3–4 foglie (meglio se con piccole radici iniziali): attecchiscono molto più in fretta.'
    ),
    snake: t(
      '想保留金边虎皮兰的黄色镶边，必须用「根茎分株」！若剪叶片水插或土插，能顺利发根出芽，但新长出的小苗会退化为纯绿无金边；插叶务必牢记上下方向别倒插。',
      'To keep yellow variegation on snake plants, divide the rhizome! Leaf cuttings root reliably after callousing 2–3 days, but variegated leaves revert to solid green pups—and always plant right-side up.',
      'Per mantenere il bordo giallo della sansevieria serve la divisione del rizoma: le talee di foglia radicano bene dopo 2–3 giorni di cicatrizzazione, ma generano piante tutte verdi. Non capovolgere mai la foglia.'
    ),
    zz: t(
      '金钱树分株立即可成独立盆；若做茎插或叶插需要极大耐心——先花 2–4 个月在土下结出小土豆状块茎，之后才抽出第一根新茎。',
      'Dividing rooted rhizomes gives instant new pots. Leaf or stem cuttings work well too, but expect 2–4 months to build a tiny underground rhizome before the first fresh shoot emerges.',
      'La divisione dei rizomi crea subito nuove piante; talee di foglia o stelo funzionano ma richiedono 2–4 mesi per formare il piccolo tubero sotterraneo prima del nuovo germoglio.'
    ),
    woody: t(
      '木质/半木质茎枝生根比草本慢且会流出乳白汁液（注意戴手套避开宠物）：留 2–3 片顶叶（大叶可剪半减蒸腾），换水勤、给足 22–26°C 温暖与明亮散射光。',
      'Semi-woody stems root more slowly and bleed milky sap (wear gloves; keep from pets). Keep 2–3 top leaves (trim oversized blades in half to reduce wilting) and provide 22–26°C warmth.',
      'I rami semilegnosi radicano più lentamente e rilasciano lattice bianco (usa guanti e tieni lontano dagli animali). Lascia 2–3 foglie in cima e offri 22–26°C costanti.'
    ),
    division_only: t(
      '该品种属于丛生根茎/块根植物，不能靠单剪叶片或孤立叶柄生根。请在春季换盆时轻轻掰开带独立根系与芽点的侧丛分株。',
      'This clumping species grows from basal crowns or rhizomes and will not root from a bare leaf stalk. Gently divide natural offsets that carry their own roots during spring repotting.',
      'Questa specie forma cespi basali e non radica da singole foglie. Dividi delicatamente i cespi provvisti di proprie radici durante il rinvaso primaverile.'
    ),
    palm: t(
      '棕榈类室内植物（袖珍椰子、散尾葵）绝不能剪茎或剪叶扦插！唯一家庭可行方式是在换盆时把原本多株合栽的丛苗顺根系轻柔分盆（且须尽量保留细根）。',
      'Indoor palms (parlour palm, areca palm) CANNOT root from stem or leaf cuttings. The only home method is carefully separating multi-stem nursery clusters during repotting while keeping roots intact.',
      'Le palme da interno (Chamaedorea, Dypsis) NON radicano da talee di fusto o foglia: l’unico metodo domestico è separare con delicatezza i cespi già indipendenti durante il rinvaso.'
    ),
    segment: t(
      '花谢后顺节间轻拧取下 2–3 节呈 Y 形的饱满绿茎，阴凉晾干切口 1–2 天，插入微润松树皮+珍珠岩基质 2 cm 深即可稳健发根。',
      'After blooming, gently twist off a 2–3 segment Y-shaped stem at a joint, let the base dry 1–2 days, then insert 2 cm deep into lightly damp bark-and-perlite mix.',
      'A fine fioritura stacca ruotando un segmento sano di 2–3 articoli, fai asciugare 1–2 giorni e inserisci per 2 cm in un substrato arioso con corteccia e perlite.'
    ),
    callous: t(
      '多肉/玉树切口务必在阴凉干燥处晾干 2–4 天结痂后再放上微潮高颗粒土（不要立刻浇大水），看到细小粉红或白色新根再轻润表土。',
      'Air-dry succulent cuts on a shaded dry tray for 2–4 days until fully calloused before resting on barely damp gritty mix—hold off heavy watering until pink or white roots appear.',
      'Fai cicatrizzare il taglio all’ombra per 2–4 giorni finché è asciutto prima di appoggiarlo su substrato drenante appena umido; bagna solo quando spuntano le prime radici.'
    ),
    layer: t(
      '佛珠压条法最稳：剪下 10 cm 健康绿藤、摘去基部 2–3 颗珠子露出茎节，平铺在高颗粒浅土面并用发卡固定节位，保持明亮散射光与表土微潮。',
      'Soil-layering works best: strip 2–3 pearls at the base of a 10 cm healthy strand to expose nodes, lay flat on lightly damp gritty mix, pin nodes down gently, and give bright light.',
      'La propagazione per propaggine in superficie è la più sicura: rimuovi 2–3 perle alla base, appoggia il tralcio su substrato drenante fissando i nodi in luce intensa.'
    ),
    aloe: t(
      '芦荟单叶含水量极高，叶插极易烂掉，远不如直接分离母株基部长出的带根侧芽（小崽）：分离后晾干切口 1–2 天再种入干爽多肉土。',
      'Aloe leaf cuttings almost always rot before rooting. Wait until basal offsets (pups) reach 8–10 cm with starter roots, separate cleanly, callous 1–2 days, and pot into dry gritty mix.',
      'Le talee di foglia di aloe marciscono quasi sempre: attendi che i polloni basali raggiungano 8–10 cm con radici proprie, separali, fai asciugare 1–2 giorni e invasa in terriccio drenante.'
    ),
    cactus_slow: t(
      '金琥等球形沙漠仙人掌极少靠单切繁殖，仅在母球长出侧生小球时才可割下晾干 4–7 天再放干燥颗粒土面诱根。',
      'Barrel cacti rarely produce fast cuttings—only remove well-formed side offsets, callous thoroughly for 4–7 days, and rest upright on dry mineral grit.',
      'I cactus globosi si propagano solo staccando eventuali polloni laterali ben formati, lasciandoli cicatrizzare 4–7 giorni prima di appoggiarli su substrato minerale asciutto.'
    ),
    no_chop: t(
      '生石花与龟甲龙不可随意切叶或切块茎扦插！家庭繁殖通常依赖自然分头（多头老株轻分）或播种，切忌硬切导致整株腐烂。',
      'Never chop Lithops leaves or Dioscorea caudex tubers for cuttings—they rot rapidly. Multiply only by gentle division of natural multi-headed clumps or from seed.',
      'Non tagliare mai foglie di Lithops o il caudice della Dioscorea: marciscono facilmente. Si moltiplicano solo dividendo ceppi naturalmente multipli o da seme.'
    ),
    cane: t(
      '截顶的粗木质茎段（龙血树/荷兰铁/万年青）切口先晾干 1–2 天，务必记清上下端方向，插清水或珍珠岩里约 3–5 周从皮层发白根。',
      'Let thick cane cuts air-dry 1–2 days, mark top vs bottom clearly so you never plant upside down, and root in refreshed water or damp perlite over 3–5 weeks.',
      'Fai asciugare i tagli di fusto 1–2 giorni, segna chiaramente alto e basso per non capovolgerli e fai radicare in acqua pulita o perlite umida in 3–5 settimane.'
    ),
    peperomia: t(
      '西瓜皮椒草既可用带柄整叶水插，也能把健康叶片横向一分为二、将切面浅插进微润蛭石/珍珠岩盒中盖盖保湿，3–5 周沿叶脉长出迷你小苗。',
      'Watermelon peperomia propagates well from whole petiole leaves in water or halved blades tucked lightly into a covered damp perlite/vermiculite box—tiny plantlets sprout right along cut veins.',
      'La peperomia si propaga bene con foglie con picciolo in acqua oppure tagliando la lamina a metà e inserendola in perlite umida coperta: i nuovi germogli spuntano lungo le nervature.'
    ),
    orchid: t(
      '蝴蝶兰与石斛兰不能叶插！蝴蝶兰需等花梗长出自带 3 条 5 cm 气根的高芽（Keiki）再分离；石斛兰等合轴兰在春芽萌发时按每丛至少 3–4 根假鳞茎分株。',
      'Orchids cannot be propagated from single leaves. Wait for a flower-spike baby plant (keiki) with 3+ roots over 5 cm on Phalaenopsis, or divide sympodial Dendrobium clumps keeping 3–4 canes per pot.',
      'Le orchidee non si propagano da singole foglie: sulla Phalaenopsis attendi un keiki con almeno 3 radici da 5 cm; sui Dendrobium dividi i cespi lasciando 3–4 pseudobulbi per vaso.'
    ),
    bulb: t(
      '风信子等鳞茎植物靠自然长出的母球旁子球（小鳞茎）分株，花谢养叶至枯黄休眠后挖出分离子球，通常需再养 1–2 季才能复花。',
      'Hyacinths multiply via small offset bulblets formed beside the main bulb—separate them after foliage yellows and goes dormant (offsets take 1–2 seasons to reach blooming size).',
      'I giacinti si moltiplicano tramite bulbilli laterali da separare quando le foglie ingialliscono a fine ciclo (impiegano 1–2 stagioni per fiorire).'
    ),
    airplant: t(
      '空气凤梨花后会从基部长出侧芽（子株），等子株长到母株 1/3 到 1/2 大小时再顺基部轻轻掰开单独固定，它不依赖土根而是靠叶面鳞片吸收水分。',
      'Air plants grow basal offsets (pups) after flowering—wait until a pup reaches at least 1/3 to 1/2 the mother’s size before gently separating it onto its own mount.',
      'Le Tillandsia producono polloni basali dopo la fioritura: attendi che raggiungano almeno 1/3–1/2 della pianta madre prima di separarli delicatamente.'
    ),
    bog: t(
      '捕蝇草可在早春休眠结束换盆时拆分自然分蘖的莲座，或将带白色基部叶柄的完整叶拉下平铺在纯水苔/无肥泥炭上，仅用纯净水或雨水保湿。',
      'Divide naturally split rosettes as spring growth resumes, or pull a leaf with its white basal tissue intact onto pure damp sphagnum/unfertilised peat watered strictly with distilled or rainwater.',
      'Dividi le rosette a inizio primavera oppure appoggia una foglia strappata con la base bianca su sfagno puro bagnato solo con acqua distillata o piovana.'
    ),
    moss: t(
      '白发藓直接用手把健康绿垫轻撕成小块，轻压贴合到微湿酸性基质（水苔/泥炭）表面并保持高湿微光环境，2–4 周即可重新贴合定植。',
      'Gently divide healthy green moss cushions into smaller patches, press firmly onto damp acidic moss/peat substrate inside a bright high-humidity enclosure, and mist with low-mineral water.',
      'Dividi delicatamente i cuscini verdi in piccoli ciuffi, premili su substrato acido umido in ambiente luminoso e molto umido e vaporizza con acqua distillata.'
    ),
  };

  const dataset = plants.map((p) => {
    const prof = PROFILES[p.id];
    if (!prof) throw new Error(`Missing propagate profile for ${p.id}`);
    return {
      id: p.id,
      name: name(p.id),
      latin: p.nameLa,
      url: url(p.id),
      ...prof,
    };
  });

  const payload = {
    plants: dataset,
    tips: tipTexts,
    labels: {
      methods: {
        auto: t('自动采用最佳方式', 'Best method for this plant', 'Metodo migliore automatico'),
        water: t('清水水插生根', 'Water propagation', 'Talea in acqua'),
        soil: t('疏松基质 / 珍珠岩 / 水苔土插', 'Soil, perlite or sphagnum cutting', 'Talea in substrato / perlite / sfagno'),
        division: t('分株 / 拆侧芽与走茎小苗', 'Root division, pups or offsets', 'Divisione cespi o polloni'),
        leaf: t('单叶扦插（多肉 / 椒草 / 虎皮兰）', 'Leaf cutting', 'Talea di foglia'),
      },
      rateHigh: t('家庭高成功率', 'High home success', 'Alta probabilità di successo'),
      rateMed: t('中等难度 · 需控温控湿', 'Moderate · needs warmth & patience', 'Media · richiede calore e pazienza'),
      rateLow: t('偏慢或特殊繁殖方式', 'Slow or specialist propagation', 'Lenta o specialistica'),
      rateMismatch: t('不推荐该方式 · 建议改换方法', 'Not recommended · switch method', 'Metodo sconsigliato · cambia tecnica'),
      headlineFmt: t('{plant} · {method}：约 {rMin}–{rMax} 天见根，{pMin}–{pMax} 天可定植', '{plant} ({method}): first roots in ~{rMin}–{rMax} days, ready to pot in ~{pMin}–{pMax} days', '{plant} ({method}): prime radici in ~{rMin}–{rMax} giorni, pronto al rinvaso in ~{pMin}–{pMax} giorni'),
      headlineDivision: t('{plant} · 分株/拆侧芽：分离即可独立上盆，约 {pMin}–{pMax} 天服盆抽新叶', '{plant} (division/offsets): pot right away, stabilizes in ~{pMin}–{pMax} days', '{plant} (divisione/polloni): invasa subito, attecchisce in ~{pMin}–{pMax} giorni'),
      headlineAirplant: t('{plant} · 拆侧芽分株：子株长至母株 1/3 以上再分离，约 {pMin}–{pMax} 天稳定生长', '{plant} (pup separation): wait until pup is 1/3 mother size, settles in ~{pMin}–{pMax} days', '{plant} (polloni): separa quando raggiunge 1/3 della madre, si stabilizza in ~{pMin}–{pMax} giorni'),
      mismatchMsg: t('你选择的「{chosen}」并不适合{plant}（极易烂茎或只长根不抽新芽）。已自动按该品种最稳妥的「{best}」为你排好时间线！', '{chosen} is unreliable or impossible for {plant}. Below is the timeline using its recommended method ({best}) instead—tap the button to switch your selection.', '{chosen} non è adatto per {plant}. Qui sotto trovi la tabella con il metodo consigliato ({best}).'),
      switchBtn: t('一键切换为推荐方式：{best}', 'Switch to recommended: {best}', 'Passa al consigliato: {best}'),
      stage1Tag: t('第 1 步 · 剪取与愈伤', 'Stage 1 · Prep & callous', 'Fase 1 · Taglio e callo'),
      stage1TitleNow: t('剪后立即处理（无需晾干）', 'Start immediately (no callous wait)', 'Procedi subito (senza attesa)'),
      stage1TitleWait: t('切口阴凉晾干 {cMin}–{cMax} 天', 'Air-dry cut {cMin}–{cMax} days first', 'Cicatrizzazione {cMin}–{cMax} giorni'),
      stage1BodyNow: t('使用酒精擦拭过的干净锋利剪刀操作；水插请摘掉浸水线以下叶片，分株尽量保留完整白根。', 'Use clean sharp shears wiped with rubbing alcohol. Strip leaves below the waterline for water cuttings, or keep fine roots intact when dividing.', 'Usa forbici pulite e affilate. Rimuovi le foglie sotto il livello dell’acqua oppure conserva integre le radici nella divisione.'),
      stage1BodyWait: t('多汁或粗茎切面需平放阴凉通风处结出一层干膜，防止接触潮湿基质后立刻黑腐化水。', 'Let juicy or thick cuts seal over on a dry shaded tray before touching damp mix to prevent bacterial stem rot.', 'Lascia asciugare i tagli all’ombra finché si forma un callo asciutto, evitando marciumi nel terriccio umido.'),
      stage2Tag: t('第 2 步 · 生根与维护', 'Stage 2 · First roots & care', 'Fase 2 · Radicazione e cura'),
      stage2Title: t('预计第 {rMin}–{rMax} 天冒出新根', 'First visible roots: day {rMin}–{rMax}', 'Prime radici: giorni {rMin}–{rMax}'),
      stage2TitleDiv: t('已带原生根 · 重点防涝缓苗', 'Already rooted · gentle recovery', 'Già radicata · ripresa delicata'),
      stage2Water: t('放明亮散射光处（避开正午烈日晒热玻璃瓶），每 5–7 天换一次室温清水，保持水位盖住茎节。', 'Keep in bright indirect light (out of hot midday sun that heats glass) and refresh room-temp water every 5–7 days over the submerged node.', 'Tieni in luce diffusa (lontano dal sole diretto che scalda il vetro) e cambia l’acqua ogni 5–7 giorni coprendo il nodo.'),
      stage2Soil: t('用高透气珍珠岩/水苔/扦插土保持“微润不滴水”，可松散套透明袋留透气孔保湿，切忌积水闷烂。', 'Keep airy perlite, sphagnum, or cutting mix barely damp (never soggy) in warm bright indirect light—gentle airflow prevents stem mould.', 'Mantieni perlite, sfagno o terriccio da talea appena umido (mai fradicio) in luce diffusa calda con leggero ricambio d’aria.'),
      stage2Div: t('移入比根团仅大 2 cm 的小盆，头 2 周放柔和散射光处停肥，待表土转干再温和补水。', 'Pot into a snug container just 2 cm wider than the divided roots, skip fertiliser for 2 weeks, and keep in soft bright indirect light.', 'Rinvasa in un vaso stretto di soli 2 cm più largo delle radici, evita il concime per 2 settimane e tieni in luce filtrata.'),
      stage3Tag: t('第 3 步 · 转土与定植', 'Stage 3 · Ready to pot up', 'Fase 3 · Rinvaso definitivo'),
      stage3Title: t('约第 {pMin}–{pMax} 天达到定植标准', 'Ready to pot/establish: day {pMin}–{pMax}', 'Pronto al rinvaso: giorni {pMin}–{pMax}'),
      stage3Water: t('等主根长到 4–6 cm 并刚冒出白色细侧根时转入透气小盆；转土头 7–10 天维持基质均匀微润帮助水生根适应土壤。', 'Pot up once primary roots reach 4–6 cm with tiny secondary branches. Keep fresh potting mix evenly damp for the first 7–10 days during transition.', 'Invasa quando le radici raggiungono 4–6 cm con prime ramificazioni laterali; mantieni il terriccio leggermente umido per i primi 7–10 giorni.'),
      stage3Soil: t('轻拉插穗感到明显根系抓土阻力，或顶部冒出第一片健康新叶时，即说明生根稳固，可逐步转入正常养护节奏。', 'Once a gentle tug meets root resistance or a fresh new leaf unfurls cleanly, roots are established and normal watering can resume.', 'Quando una leggera trazione incontra resistenza o spunta una foglia nuova sana, le radici sono pronte per le cure normali.'),
      tipTitle: t('{plant} 繁殖关键避坑提示', 'Species-specific tip for {plant}', 'Consiglio specifico per {plant}'),
      linksTitle: t('配套繁殖与配土工具', 'Companion propagation tools', 'Strumenti collegati'),
      linkProfile: t('查看 {plant} 完整养护档案', 'Full {plant} care profile', 'Scheda completa {plant}'),
      linkSoil: t('一键生成「扦插生根基质」配方', 'Generate cuttings potting mix', 'Ricetta substrato per talee'),
      linkLight: t('计算扦插苗安全补光高度', 'Check gentle grow-light height', 'Altezza sicura lampada LED'),
      statusFmt: t('{plant} · {method} · 预计 {rMin}–{rMax} 天生根', '{plant} · {method} · ~{rMin}–{rMax} days to root', '{plant} · {method} · ~{rMin}–{rMax} giorni per radicare'),
      copied: t('已复制当前繁殖时间线链接', 'Propagation plan link copied', 'Link tabella propagazione copiato'),
      pngSaved: t('已导出 4:5 高清繁殖时间卡（PNG）', 'Saved 4:5 Propagation PNG card', 'Scheda propagazione PNG 4:5 salvata'),
      pngEyebrow: t('绿植养护指南 · 繁殖生根时间卡', 'PLANT CARE GUIDE · PROPAGATION CARD', 'GUIDA ALLE PIANTE · SCHEDA PROPAGAZIONE'),
      pngFooter: t('plant-care-guide.xyz/propagate.html · 50 种植物免费繁殖规划', 'plant-care-guide.xyz/en-propagate.html · Free 50-plant planner', 'plant-care-guide.xyz/it-propagate.html · Guida 50 specie'),
    },
  };

  const options = dataset
    .map((p) => `<option value="${p.id}"${p.id === 'plant-monstera' ? ' selected' : ''}>${esc(p.name)} (${esc(p.latin)})</option>`)
    .join('');

  const featuredIds = [
    'plant-pothos', 'plant-monstera', 'plant-heartleaf-philodendron', 'plant-spider',
    'plant-pilea', 'plant-snake', 'plant-zz', 'plant-prayer-plant',
    'plant-jade', 'plant-christmas-cactus', 'plant-string-of-pearls', 'plant-parlor-palm',
  ];
  const byId = new Map(dataset.map((p) => [p.id, p]));
  const methodShort = payload.labels.methods;
  const tableRows = featuredIds
    .filter((id) => byId.has(id))
    .map((id) => {
      const p = byId.get(id);
      const callousStr = p.callous[1] ? `${p.callous[0]}–${p.callous[1]} d` : t('无需晾干', 'None', 'Nessuna');
      const rootStr = p.root[1] ? `${p.root[0]}–${p.root[1]} d` : t('已带原生芽', 'Pup mount', 'Pollone');
      return `<tr><th scope="row"><a href="${p.url}">${esc(p.name)}</a></th><td>${esc(methodShort[p.best])}</td><td>${esc(callousStr)}</td><td>${esc(rootStr)}</td><td>${p.pot[0]}–${p.pot[1]} d</td></tr>`;
    })
    .join('\n');

  const faqs = propagateFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '想给心爱的绿萝、龟背竹、虎皮兰、镜面草或玉树一盆变两盆，却拿不准该水插、土插还是分株、要晾几天切口、多久能转土？选择全站 50 种室内植物之一，搭配季节与室温条件，立刻生成专属三阶段繁殖生根时间线与避坑提醒。',
      'Want to turn one Monstera, pothos, snake plant, Pilea, or jade into two without rotting the cutting? Pick any of our 50 houseplants plus season and room warmth to generate a 3-stage rooting timeline, callous wait time, soil-transfer milestone, and species pitfalls.',
      'Vuoi moltiplicare Monstera, pothos, sansevieria, Pilea o albero di giada senza far marcire le talee? Scegli una delle 50 piante insieme a stagione e temperatura per ottenere una tabella in 3 fasi con tempi di cicatrizzazione, radicazione e rinvaso.'
    )
  )}</p>
<form id="pr-form" class="wl-controls" aria-label="${esc(t('规划室内植物繁殖方式与生根时间线', 'Plan houseplant propagation method and rooting timeline', 'Pianifica metodo e tempi di propagazione'))}">
  <div class="wl-grid-inputs">
    <label for="pr-plant">${esc(t('1. 选择植物品种（50 种）', '1. Choose houseplant (50 species)', '1. Scegli la pianta (50 specie)'))}
      <select id="pr-plant">${options}</select>
    </label>
    <label for="pr-method">${esc(t('2. 打算使用的繁殖方式', '2. Propagation method', '2. Metodo di propagazione'))}
      <select id="pr-method">
        <option value="auto" selected>${esc(methodShort.auto)}</option>
        <option value="water">${esc(methodShort.water)}</option>
        <option value="soil">${esc(methodShort.soil)}</option>
        <option value="division">${esc(methodShort.division)}</option>
        <option value="leaf">${esc(methodShort.leaf)}</option>
      </select>
    </label>
    <label for="pr-season">${esc(t('3. 当前季节', '3. Current season', '3. Stagione attuale'))}
      <select id="pr-season">
        <option value="spring" selected>${esc(t('春夏季活跃生长期（推荐）', 'Spring / Summer active growth (best)', 'Primavera / Estate crescita attiva'))}</option>
        <option value="winter">${esc(t('秋冬季短日照缓慢期', 'Autumn / Winter slow growth', 'Autunno / Inverno crescita lenta'))}</option>
      </select>
    </label>
    <label for="pr-warmth">${esc(t('4. 室内温度与光照', '4. Room warmth & daylight', '4. Temperatura e luce stanza'))}
      <select id="pr-warmth">
        <option value="warm" selected>${esc(t('温暖明亮（21–27°C · 散射光或补光灯）', 'Warm & bright (21–27°C / 70–80°F)', 'Caldo e luminoso (21–27°C)'))}</option>
        <option value="cool">${esc(t('偏冷或偏暗（15–19°C · 无补光）', 'Cooler or dimmer (15–19°C / 59–66°F)', 'Più fresco o poca luce (15–19°C)'))}</option>
      </select>
    </label>
  </div>
  <div class="wl-actions">
    <output id="pr-status" aria-live="polite">${esc(
      t('选择品种与条件，立即生成切口愈伤、生根周期与转土节点。', 'Select a plant and conditions above to compute your callous, rooting, and potting timeline.', 'Seleziona specie e condizioni qui sopra per calcolare i tempi di radicazione.')
    )}</output>
    <div class="wl-action-btns">
      <button type="button" id="pr-copy" class="pet-swap-btn">${esc(t('复制繁殖计划链接', 'Copy plan link', 'Copia link'))}</button>
      <button type="button" id="pr-png" class="pet-swap-btn">${esc(t('保存 4:5 繁殖卡 (PNG)', 'Save 4:5 card (PNG)', 'Salva scheda PNG'))}</button>
      <button type="button" class="pet-swap-btn" data-print-sheet="1">${esc(t('打印繁殖单', 'Print sheet', 'Stampa scheda'))}</button>
      <button type="button" id="pr-reset" class="clear-query" hidden>${esc(t('恢复默认', 'Reset', 'Ripristina'))}</button>
    </div>
    <span id="pr-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section id="pr-result" class="cal-spotlight" data-plant="plant-monstera" data-method="water" aria-live="polite">
  <h2>${esc(t('龟背竹（水插带节茎段）：约 18–35 天见根，42–65 天可定植', 'Monstera deliciosa (Water propagation): first roots in ~18–35 days', 'Monstera deliciosa (Talea in acqua): prime radici in ~18–35 giorni'))}</h2>
  <p>${esc(
    t(
      '启用 JavaScript 可按全部 50 种植物、方法、季节与室温动态推演生根周期并校验是否支持单叶/分株；也可直接参考下方 12 种热门植物速查表。',
      'With JavaScript enabled, live rooting timelines, callous windows, and method compatibility checks update for all 50 species—or scan the 12 popular houseplants below.',
      'Con JavaScript attivo ottieni tempi di radicazione e compatibilità dei metodi per tutte le 50 specie; in basso trovi la tabella rapida.'
    )
  )}</p>
</section>
<section class="hub-section" id="pr-table-section">
  <h2>${esc(t('12 种热门室内植物最佳繁殖方式与生根周期速查表', '12 popular houseplants: best propagation method & rooting timeline', '12 piante popolari: metodo migliore e tempi di radicazione'))}</h2>
  <div class="table-scroll">
    <table class="cal-table pr-table">
      <thead>
        <tr>
          <th scope="col">${esc(t('植物品种', 'Plant', 'Pianta'))}</th>
          <th scope="col">${esc(t('最佳方式', 'Best method', 'Metodo migliore'))}</th>
          <th scope="col">${esc(t('切口晾干', 'Callous wait', 'Cicatrizzazione'))}</th>
          <th scope="col">${esc(t('预计见根', 'First roots', 'Prime radici'))}</th>
          <th scope="col">${esc(t('转土定植', 'Pot up', 'Rinvaso'))}</th>
        </tr>
      </thead>
      <tbody>
${tableRows}
      </tbody>
    </table>
  </div>
</section>
<section class="hub-section hub-note" id="pr-more-tools">
  <h2>${esc(t('搭配使用以下繁殖辅助工具', 'Pair with companion tools', 'Strumenti utili per le talee'))}</h2>
  <p><a href="${url('soil-mix')}?preset=cutting">${esc(t('扦插生根基质配土生成器 →', 'Cuttings potting mix generator →', 'Ricetta substrato talee →'))}</a> · <a href="${url('grow-light')}?plant=cutting">${esc(t('幼苗与插穗补光灯安全高度 →', 'Gentle grow-light height for cuttings →', 'Altezza lampada LED per talee →'))}</a> · <a href="${url('propagation-guide')}">${esc(t('图文繁殖实操指南 →', 'Step-by-step propagation guide →', 'Guida pratica alla propagazione →'))}</a> · <a href="${url('tools')}">${esc(t('全部 53 款免费工具 →', 'All 53 free tools →', 'Tutti i 53 strumenti gratuiti →'))}</a></p>
</section>
<section class="faq-section" id="pr-faq">
  <h2>${esc(t('室内植物扦插与分株常见问题', 'Houseplant propagation FAQ', 'Domande frequenti sulla propagazione'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="propagate-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>
<script defer src="js/share-card.js"></script>
<script defer src="js/propagate.js"></script>`;
}
