// Progressive-enhancement trilingual decision helpers matching the pothos-check pattern.
// Every guidance paragraph is rendered in static HTML for no-JS readers and search engines.

const specs = {
  'snake-soft': {
    id: 'snake-check',
    rule: 'snake',
    title: [
      '虎皮兰叶片发软，下一步怎么处理？',
      'Soft snake plant leaves: what should I do next?',
      'Foglie molli di sansevieria: cosa fare subito?',
    ],
    intro: [
      '从叶尖摸到土面，先分辨软化位置再决定是否浇水或检查根茎。',
      'Feel from leaf tip to soil line to separate a dry crease from deep dehydration or base rot.',
      'Tasta dalla punta alla base per distinguere una piega meccanica da sete o marciume basale.',
    ],
    link: {
      slug: 'repotting-guide',
      hash: '#pot-fit',
      label: ['核对花盆与根团尺寸', 'Check pot fit', 'Verifica la misura del vaso'],
    },
    ref: {
      url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/watering-houseplants',
      label: 'University of Minnesota Extension · Watering houseplants',
    },
    fields: [
      [
        ['软化位置', 'Where it feels soft', 'Dove è molle'],
        ['只有折痕以上下垂', 'Bent above a dry crease', 'Piegata sopra una piega asciutta'],
        ['整片变薄起皱', 'Thin and wrinkled overall', 'Sottile e raggrinzita ovunque'],
        ['叶脚一捏就软或发水渍', 'Soft or mushy at the base', 'Molle o acquosa alla base'],
      ],
      [
        ['盆土深处与盆重', 'Deep mix & pot weight', 'Terriccio in profondità e peso'],
        ['还没检查', 'Not checked yet', 'Non ancora controllato'],
        ['仍然偏湿偏重', 'Still damp or heavy', 'Ancora umido o pesante'],
        ['从上到下都已干透', 'Dry top to bottom', 'Asciutto da cima a fondo'],
      ],
      [
        ['近期环境温度', 'Recent environment', 'Ambiente recente'],
        ['正常室温通风', 'Normal indoor warmth', 'Temperatura interna normale'],
        ['贴过冷窗或低温运输', 'Cold glass or chilly transit', 'Vetro freddo o trasporto al freddo'],
        ['闷热且空气不流通', 'Stuffy heat, low airflow', 'Caldo chiuso e poca aria'],
      ],
    ],
    tips: [
      [
        ['折痕外伤', 'Mechanical crease', 'Piega meccanica'],
        '先移开窗框、纸套或绑绳等碰撞物，不要因为叶尖下垂就补水。给叶片拍一张侧照，观察折痕下方是否保持挺实。',
        'Move the leaf away from window frames or ties and avoid extra water. Take a side photo to confirm the lower half stays firm.',
        'Allontana la foglia da infissi o legacci e non aggiungere acqua. Scatta una foto laterale per verificare che la parte inferiore resti soda.',
      ],
      [
        ['先查盆底', 'Check deep mix first', 'Controlla prima in profondità'],
        '拿起内盆查看排水孔附近的介质，并掂一下盆重。表土发干时，盆底可能仍然潮湿。',
        'Lift the inner pot and feel near the drainage holes. A dry surface can still hide damp mix at the bottom.',
        'Solleva il vaso interno e controlla vicino ai fori di drenaggio. Una superficie asciutta può nascondere umidità sul fondo.',
      ],
      [
        ['分次慢浇润透', 'Rehydrate slowly', 'Reidrata lentamente'],
        '确认盆底有排水孔后分几次缓慢给水，待水流尽再放回。检查原土团是否真正吸湿，别让水只沿盆壁直下。',
        'Confirm drainage holes, then water slowly in small passes and let excess drain. Check that the old root ball actually absorbs moisture rather than channelling water down the sides.',
        'Verifica i fori di drenaggio, poi bagna lentamente in più riprese lasciando scolare bene. Controlla che la zolla assorba davvero l’acqua senza farla scorrere lungo i bordi.',
      ],
      [
        ['停水查根茎', 'Pause watering & inspect rhizome', 'Ferma l’acqua e controlla il rizoma'],
        '先停水并取出软化这一丛，检查地下根茎。清除水渍松脱的腐烂组织，只保留硬实部分，切口晾干后再用干净透气介质重栽。',
        'Stop watering and lift the affected clump to inspect the rhizome. Cut away mushy tissue, keep firm sections, let cuts dry completely and repot in clean airy mix.',
        'Sospendi le annaffiature e controlla il rizoma del ciuffo molle. Rimuovi i tessuti marci, conserva solo le parti sode, lascia asciugare i tagli e rinvasa in terriccio drenante.',
      ],
      [
        ['避开冷风冷玻璃', 'Move from cold glass', 'Allontana dal freddo'],
        '立刻移离冷玻璃或冷风口，标记紧挨着的一片健康叶。接下来几天重点观察邻叶基部是否保持硬实。',
        'Move away from cold glass or draughts and mark the adjacent healthy leaf. Over the next few days, watch whether its base stays firm.',
        'Sposta la pianta dal vetro freddo o dalle correnti e segna la foglia sana vicina. Nei giorni successivi verifica che la sua base resti soda.',
      ],
      [
        ['改善通风控湿', 'Increase airflow', 'Aumenta il ricambio d’aria'],
        '闷热不通风会加速基部腐烂。把花盆移到空气流动更好的明亮处，在确认根茎稳定前保持偏干。',
        'Stuffy heat speeds up base rot. Move the pot to a brighter, better-ventilated spot and keep the mix on the drier side until the clump stabilises.',
        'Il caldo chiuso accelera il marciume basale. Sposta il vaso in una zona luminosa e ariosa e mantieni il terriccio più asciutto finché la pianta si stabilizza.',
      ],
    ],
  },

  'succulent-collapse': {
    id: 'succulent-check',
    rule: 'succulent',
    title: [
      '多肉叶片透明发软，先观察还是切顶？',
      'Translucent succulent leaves: monitor or take a top cutting?',
      'Succulenta traslucida: osservare o tagliare la cima?',
    ],
    intro: [
      '先移出密集托盘、放到明亮通风避雨处，再按叶片与茎干状态决定下一步。',
      'Move the pot out of crowded trays into bright, airy shade, then match leaf and stem signs below.',
      'Sposta il vaso in un punto luminoso e ventilato al riparo dalla pioggia, poi confronta foglie e fusto.',
    ],
    link: {
      slug: 'succulent-summer',
      hash: '',
      label: ['查看多肉度夏护理', 'Read summer succulent care', 'Leggi la guida estiva'],
    },
    ref: {
      url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/cacti-and-succulents',
      label: 'University of Minnesota Extension · Cacti and succulents',
    },
    fields: [
      [
        ['叶片状态', 'Leaf signs', 'Stato delle foglie'],
        ['仅最外圈底叶变薄发皱像纸', 'Outer bottom leaves thin & papery', 'Solo foglie basali sottili e cartacee'],
        ['1–2 片厚叶变透明像果冻', '1–2 thick translucent, jelly-like leaves', '1–2 foglie spesse traslucide e molli'],
        ['多片接连透明脱落', 'Several leaves turning translucent & dropping', 'Più foglie traslucide che cadono'],
      ],
      [
        ['茎干与中心', 'Stem & centre', 'Fusto e centro'],
        ['茎干和中心仍坚实发绿', 'Stem and centre still firm & green', 'Fusto e centro ancora sodi e verdi'],
        ['基部发黑变软，上方仍有一段硬茎', 'Dark or soft base, firm upper stem', 'Base scura o molle, parte alta soda'],
        ['中心和茎干都已糜烂', 'Centre and stem already mushy', 'Centro e fusto già molli'],
      ],
      [
        ['植株形态与介质', 'Plant form & moisture', 'Tipo di pianta e umidità'],
        ['有茎莲座型，盆土已干', 'Stemmed rosette, dry mix', 'Rosetta con fusto, terriccio asciutto'],
        ['生石花等无茎形态', 'Lithops or stemless succulent', 'Lithops o succulenta senza fusto'],
        ['盆土仍潮或刚淋雨/浸盆', 'Mix still damp or recently rained on', 'Terriccio ancora umido o bagnato'],
      ],
    ],
    tips: [
      [
        ['正常底叶消耗', 'Normal lower-leaf reabsorption', 'Ricambio naturale delle foglie basali'],
        '逐渐变薄发皱的底叶多为正常消耗，与厚而果冻状的化水不同。先清理干叶、保持通风，待介质干透再按常规浇水。',
        'Thin, papery outer leaves are usually normal reabsorption rather than jelly-like rot. Clear dry leaves, keep airflow steady and wait until the mix dries before watering.',
        'Le foglie esterne sottili e secche indicano di solito un ricambio naturale, non marciume. Pulisci le foglie secche, mantieni buona aria e bagna solo a terriccio asciutto.',
      ],
      [
        ['清理隔离并拍照复查', 'Remove loose leaves & track 24 h', 'Pulisci, isola e ricontrolla dopo 24 ore'],
        '轻移已松脱的湿烂叶并吸干缝隙水分，勿强撕未松的叶。拍下透明区与茎的边界，停止喷雾与共用浸盆水，明天数新增透明叶。',
        'Remove loose mushy leaves and blot moisture from crevices without tearing firm tissue. Photograph the border on the stem, stop misting or shared trays, and recount tomorrow.',
        'Togli le foglie già staccate e asciuga l’umidità senza strappare il fusto. Fotografa il margine sul fusto, sospendi nebulizzazioni e sottovasi condivisi e ricontrolla domani.',
      ],
      [
        ['考虑洁净切顶保种', 'Consider a clean top cutting', 'Valuta una talea apicale pulita'],
        '对有茎莲座多肉，用清洁刀具切到组织均匀坚实的绿色茎段（接触病部后重新消毒），切口晾干结痂后再放在洁净透气介质上。',
        'For stemmed rosettes, cut with a clean blade into solid, uniform green tissue (re-clean after touching rot). Let the cut callus dry completely before setting it on clean gritty mix.',
        'Per le rosette con fusto, taglia con lama pulita fino al tessuto verde e sodo (igienizzando la lama se tocca il marcio). Lascia cicatrizzare bene il taglio prima di appoggiarlo su terriccio drenante.',
      ],
      [
        ['停止混放避免扩散', 'Isolate & do not mix into propagation trays', 'Isola e non mescolare con foglie sane'],
        '中心和茎干已糜烂时切顶很难成功。不要把带病叶片放进健康叶插盘，仅在远离病部的完全硬实叶片上评估是否留作单独观察。',
        'Once the centre and stem collapse, beheading rarely succeeds. Keep diseased leaves out of healthy propagation trays and isolate only completely firm leaves far from the rot.',
        'Quando centro e fusto sono molli, il taglio apicale raramente riesce. Non mettere foglie malate nei vassoi sani e isola solo eventuali foglie integre e sode.',
      ],
      [
        ['无茎品种不适用切顶', 'Not suitable for beheading', 'Non adatta al taglio apicale'],
        '生石花等无茎或团块形态不适用莲座切顶法。重点是立即停水、加强通风干燥并隔离软烂个体。',
        'Stemless types like Lithops cannot be beheaded like rosettes. Focus on halting water, maximising airflow and separating collapsing bodies.',
        'Specie senza fusto come i Lithops non si recuperano con il taglio apicale. Sospendi subito l’acqua, aumenta l’aerazione e separa le parti molli.',
      ],
      [
        ['立刻撤离潮湿环境', 'Dry out the root zone', 'Asciuga subito la zona radicale'],
        '立即倒空托盘积水、撤离淋雨或闷热区域，加强空气流动。在盆土干透并确认叶片稳定前不要再浇水或喷雾。',
        'Empty saucers, move out of rain or humid corners and boost airflow immediately. Hold off all watering and misting until the mix dries and leaves stay firm.',
        'Svuota i sottovasi, sposta la pianta al riparo dalla pioggia e migliora la ventilazione. Non annaffiare né nebulizzare finché il terriccio asciuga e le foglie restano sode.',
      ],
    ],
  },

  'travel-water': {
    id: 'travel-check',
    rule: 'travel',
    title: [
      '离家前这盆植物该分到哪一组？',
      'Which holiday group fits this pot before you leave?',
      'In quale gruppo mettere questo vaso prima di partire?',
    ],
    intro: [
      '按离家天数、这盆植物实测的变轻周期和代管条件，决定贴“先别浇”“到时检查”还是“试跑棉绳”。',
      'Combine trip length, this pot’s real drying cycle and helper availability to pick the safest plan.',
      'Combina i giorni di assenza, il tempo reale di asciugatura del vaso e l’aiuto disponibile per scegliere il piano più sicuro.',
    ],
    link: {
      slug: 'watering-guide',
      hash: '#waterLog',
      label: ['记录盆土变轻天数', 'Log pot drying days', 'Annota i giorni di asciugatura'],
    },
    ref: {
      url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/watering-houseplants',
      label: 'University of Minnesota Extension · Watering houseplants',
    },
    fields: [
      [
        ['离家天数', 'Trip length', 'Durata dell’assenza'],
        ['3–5 天', '3–5 days', '3–5 giorni'],
        ['6–10 天', '6–10 days', '6–10 giorni'],
        ['11 天及以上', '11+ days', '11 giorni o più'],
      ],
      [
        ['实测变轻周期', 'Measured drying cycle', 'Ciclo di asciugatura misurato'],
        ['还没测过', 'Not measured yet', 'Non ancora misurato'],
        ['7 天内就需要补水', 'Needs water within 7 days', 'Richiede acqua entro 7 giorni'],
        ['10 天以上深层仍潮', 'Stays moist 10+ days', 'Resta umido oltre 10 giorni'],
      ],
      [
        ['代管与试跑条件', 'Helper or trial time', 'Aiuto o tempo per una prova'],
        ['有朋友可按条件上门检查', 'Friend can check by condition', 'Un amico può controllare il vaso'],
        ['无人代管，但有 3 天以上试跑棉绳', 'No helper, 3+ days to test wicking', 'Nessun aiuto, 3+ giorni per provare lo stoppino'],
        ['即将出发，来不及试跑装置', 'Leaving soon, no time to test', 'Partenza imminente, niente test'],
      ],
    ],
    tips: [
      [
        ['先测一个真实周期', 'Measure one drying cycle first', 'Misura prima un ciclo reale'],
        '按平时方式浇透沥干后称重或记下土色，等到下次该浇时再对比一次。把已距上次浇水的天数算进去，再决定是否需要中途补水。',
        'Weigh or note soil colour after draining and again when due for water. Factor in days already elapsed since the last watering before scheduling care.',
        'Pesa il vaso o annota il colore del terriccio dopo aver scolato e poi quando asciuga. Conta i giorni già passati dall’ultima annaffiatura prima di decidere.',
      ],
      [
        ['分组：先别浇', 'Group: Do not water yet', 'Gruppo: Non annaffiare'],
        '这盆植物大概率能撑过行程。出发前先摸土确认，只有正好该浇时才慢浇沥干；切勿提前多浇或泡在积水托盘里，并与其他盆分开放。',
        'This pot should bridge the trip. Check moisture before leaving, water and drain thoroughly only if already due, avoid standing water and group it apart from thirsty pots.',
        'Questo vaso dovrebbe reggere l’assenza. Controlla il terriccio prima di partire, bagna e scola bene solo se è già il momento ed evita ristagni nel sottovaso.',
      ],
      [
        ['分组：到时检查（留条件纸条）', 'Group: Check on schedule (leave condition note)', 'Gruppo: Controllo programmato (lascia istruzioni)'],
        '给代管人贴明确标签与条件纸条：“提起来轻、土面下也干，再拿去水槽慢浇并沥干；盆还重就拍照别浇。”',
        'Label the pot and leave a condition-based note: lift for weight and check below the surface before watering at the sink and draining; if still heavy, send a photo and skip.',
        'Etichetta il vaso e lascia una nota pratica: controlla peso e umidità sotto la superficie, bagna nel lavello e fai scolare solo se leggero; se pesa ancora, invia una foto e salta.',
      ],
      [
        ['分组：先试跑棉绳供水', 'Group: Trial cotton wicking first', 'Gruppo: Prova prima lo stoppino in cotone'],
        '把润湿棉绳一端固定在较低水盒底部、另一端贴紧根团土面，放防漏托盘并按离家窗帘开度连测几天。若盆越变越重或托盘出水，立刻停用。',
        'Run a pre-wet cotton wick from a lower reservoir into the root zone inside a drip tray for several days under departure curtain light. Stop if the pot gets heavier or the tray floods.',
        'Collega uno stoppino in cotone bagnato da un contenitore più basso al terriccio dentro un sottovaso per alcuni giorni con la luce prevista. Interrompi se il vaso si appesantisce troppo.',
      ],
      [
        ['不要启用未经试跑的装置', 'Skip untested wicking devices', 'Evita sistemi non testati'],
        '来不及试跑时，不要临时上棉绳或把所有盆泡进浴缸。把花盆略微撤离烈日直晒（保持有自然光）、按需浇透沥干，或请人中途按条件检查一次。',
        'Avoid deploying an untested wick or soaking pots in a tub. Move pots slightly back from harsh sun (keeping daylight), water and drain only if dry, or arrange one mid-trip check.',
        'Non usare stoppini non provati e non lasciare i vasi in ammollo. Spostali leggermente dal sole diretto mantenendo luce naturale, oppure organizza un controllo a metà viaggio.',
      ],
      [
        ['扣减已过天数再定首次检查日', 'Subtract elapsed days', 'Sottrai i giorni già passati'],
        '如果出发当天距离上次浇水已经过去几天，务必把这些天数从周期里扣掉，相应提前第一次检查时间，并把无需浇水的盆单独摆开。',
        'If several days have already passed since the last watering, subtract them when picking the first check date and keep no-water pots physically separate.',
        'Se sono già passati alcuni giorni dall’ultima annaffiatura, sottraili per fissare il primo controllo e tieni separati i vasi che non vanno bagnati.',
      ],
    ],
  },

  'water-cloudy': {
    id: 'water-cloudy-check',
    rule: 'cloudy',
    title: [
      '水培瓶水变浑浊，先洗瓶、分瓶还是修根？',
      'Cloudy water in a cutting jar: wash, split or trim?',
      'Acqua torbida in idrocoltura: lavare, dividere o tagliare?',
    ],
    intro: [
      '先倒一点水到透明杯对着白纸看，再核对浸水部位与光线，避免把瓶壁绿膜当成烂根。',
      'Pour a small sample into a clear cup against white paper, then match submerged tissue and light below.',
      'Versa poca acqua in un bicchiere trasparente davanti a carta bianca, poi confronta radici e luce.',
    ],
    link: {
      slug: 'hydroponic-guide',
      hash: '',
      label: ['查看长期水培说明', 'Read hydroponic guide', 'Leggi la guida idroponica'],
    },
    ref: {
      url: 'https://extension.psu.edu/pest-and-disease-problems-of-indoor-plants',
      label: 'Penn State Extension · Indoor plant problems',
    },
    fields: [
      [
        ['透明杯水样对照', 'Water sample in clear cup', 'Campione in bicchiere trasparente'],
        ['杯中清澈，仅原瓶壁发绿', 'Cup is clear; only jar walls look green', 'Bicchiere limpido, solo pareti verdi'],
        ['杯中发浑或有悬浮碎屑', 'Cloudy water or floating debris', 'Acqua torbida o residui sospesi'],
        ['发浑并带异味或滑腻黏液', 'Cloudy with sour smell or slime', 'Torbida con odore sgradevole o patina viscida'],
      ],
      [
        ['浸水部位手感', 'Submerged stems & roots', 'Parti immerse'],
        ['根与茎都坚实（含健康橙红根）', 'Roots and stem feel firm', 'Radici e fusto sodi'],
        ['叶柄或叶片泡水，或石子夹杂碎屑', 'Leaves/petioles submerged or debris in pebbles', 'Foglie immerse o residui tra i sassolini'],
        ['根皮一碰滑脱或茎底发软', 'Root skin slips off or stem base is soft', 'Rivestimento radicale molle o base cedevole'],
      ],
      [
        ['瓶身光照与营养液', 'Jar light & feeding', 'Luce sul vaso e concime'],
        ['散射光、只用清水', 'Indirect light, plain water only', 'Luce diffusa, solo acqua'],
        ['瓶身侧面长期被阳光直晒', 'Direct sun hits the glass jar', 'Sole diretto sulle pareti del vetro'],
        ['近期加过营养液', 'Liquid fertiliser added recently', 'Concime liquido aggiunto di recente'],
      ],
    ],
    tips: [
      [
        ['多为瓶壁藻膜，不必剪健康根', 'Likely jar-wall algae, keep firm roots', 'Probabile patina algale, conserva le radici sode'],
        '杯中清澈说明水体本身稳定。用细刷彻底清洗瓶肩、水线和瓶底，保留坚韧有弹性的根系即可。',
        'Clear water in the cup points to jar-wall buildup rather than rot. Brush the neck, waterline and base thoroughly while keeping firm roots intact.',
        'L’acqua limpida nel bicchiere indica depositi sulle pareti, non marciume. Spazzola bene il vaso conservando le radici sode.',
      ],
      [
        ['做三杯分瓶对照', 'Run a three-jar plain-water test', 'Fai una prova con tre contenitori'],
        '准备三个清洁容器并用同源清水：留一杯空白对照，将健康枝和可疑枝分开放，次日在白纸前对比来源是水源还是切口。',
        'Set up three clean jars with the same plain water: one empty control, healthy stems in a second, and suspect stems in a third. Compare against white paper the next day.',
        'Prepara tre contenitori puliti con la stessa acqua: uno vuoto di controllo, talee sane nel secondo e sospette nel terzo. Confronta il giorno dopo davanti a carta bianca.',
      ],
      [
        ['撤掉石子并调低水位', 'Remove pebbles & lower waterline', 'Togli i sassolini e abbassa l’acqua'],
        '先取出玻璃珠和石子、刷净内壁且暂不放回，只让需要发根的节浸在水中，及时移走任何泡水的叶柄与落叶。',
        'Remove pebbles and marbles so debris is visible, scrub the glass and keep only rooting nodes submerged—never leaves or petioles.',
        'Rimuovi sassolini e biglie per vedere eventuali residui, pulisci il vetro e tieni immersi solo i nodi, mai foglie o piccioli.',
      ],
      [
        ['隔离可疑枝并修除软烂部分', 'Isolate & trim soft rotting tissue', 'Isola e taglia le parti molli'],
        '用清洁工具去掉滑脱烂根或发软茎底，切至坚实组织。可疑枝条与健康枝分瓶用清水观察，避免整瓶相互污染。',
        'Trim mushy roots or soft stem bases back to firm tissue with a clean blade. Keep suspect stems in a separate plain-water jar away from healthy ones.',
        'Rimuovi radici sfaldate o basi molli con lama pulita fino al tessuto sodo. Tieni le talee sospette in un vaso separato con sola acqua.',
      ],
      [
        ['遮挡瓶身侧面强光', 'Shade the glass sides', 'Schermare il vetro dal sole'],
        '阳光直晒透明容器会加速长绿膜。给容器侧面套遮光罩或换不透明套盆，同时保留上方叶片的明亮散射光。',
        'Direct light on clear glass fuels algae. Slip the jar into an opaque sleeve while keeping bright indirect light on the leaves.',
        'Il sole sul vetro trasparente favorisce le alghe. Copri le pareti del contenitore mantenendo la luce diffusa sulle foglie.',
      ],
      [
        ['排查期先停用营养液', 'Pause liquid fertiliser while testing', 'Sospendi il concime durante il controllo'],
        '排查期间先改用清水，不要继续加营养液，以免加速微生物繁殖和浑浊，待连续数日清澈后再评估。',
        'Switch to plain water and pause liquid feed until the jar stays clear for several days, as nutrients accelerate clouding.',
        'Usa solo acqua pulita e sospendi il concime liquido finché l’acqua resta limpida per alcuni giorni.',
      ],
    ],
  },

  'orchid-buds': {
    id: 'orchid-buds-check',
    rule: 'orchid',
    title: [
      '蝴蝶兰掉花苞，先调环境、查根还是查虫？',
      'Orchid buds dropping: check draughts, roots or pests?',
      'Boccioli di orchidea che cadono: correnti, radici o parassiti?',
    ],
    intro: [
      '把最早开的老花凋谢与未开先黄的花苞区分开，再对照夜间窗边气流与透明内盆中心湿度。',
      'Separate normal fading of the oldest blooms from unopened bud blast, then check night draughts and the inner moss core.',
      'Distingui la fine fioritura dei fiori più vecchi dalla caduta dei boccioli chiusi, poi controlla spifferi notturni e centro del vaso.',
    ],
    link: {
      slug: 'phalaenopsis-care',
      hash: '',
      label: ['查看花后护根与花梗处理', 'Read post-bloom orchid care', 'Cure post-fioritura Phalaenopsis'],
    },
    ref: {
      url: 'https://www.aos.org/orchid-care/orchid-pests-and-diseases/bud-blast',
      label: 'American Orchid Society · Bud blast',
    },
    fields: [
      [
        ['花朵与花苞表现', 'Which blooms are affected', 'Quali fiori sono colpiti'],
        ['仅最早开的老花按顺序凋谢', 'Only oldest open flowers fading in order', 'Solo i fiori aperti per primi appassiscono'],
        ['未开的花苞发皱、发黄或成批掉落', 'Unopened buds wrinkling, yellowing or dropping', 'Boccioli chiusi raggrinziti o gialli che cadono'],
        ['花瓣/花苞有银白擦痕或细小黑点', 'Silver streaks or tiny dark flecks on blooms', 'Strie argentate o puntini neri sui fiori'],
      ],
      [
        ['花梗位置与气流', 'Spike position & airflow', 'Posizione dello stelo e aria'],
        ['摆位稳定，无冷热风与水果', 'Stable spot, no draughts or ripening fruit', 'Posizione stabile, niente spifferi né frutta'],
        ['贴冷玻璃、夹在窗帘外或刚冷风搬运', 'Near cold glass, behind night curtains or cold transit', 'Vicino al vetro freddo, dietro le tende o trasporto al freddo'],
        ['暖气/空调风口直吹或紧挨成熟水果', 'Heater/AC draught or next to ripening fruit', 'Getto di aria calda/fredda o vicino a frutta matura'],
      ],
      [
        ['透明内盆中心湿度', 'Inner pot centre', 'Centro del vaso interno'],
        ['还没脱外包装/套盆查看', 'Not checked inside the outer pot yet', 'Non ancora controllato nel coprivaso'],
        ['外圈银根但中心水苔湿重，或根空瘪', 'Silvery outer roots but damp heavy core / hollow roots', 'Radici esterne chiare ma centro bagnato o vuoto'],
        ['盆明显变轻，中心介质接近干', 'Pot feels clearly light and core nearly dry', 'Vaso leggero e substrato quasi asciutto'],
      ],
    ],
    tips: [
      [
        ['属正常花期结束，无需紧张', 'Normal end of flowering', 'Fine fioritura naturale'],
        '最早开放的花依次凋谢属于自然过程。保持固定摆位与常规管理，等整枝花谢后再按根叶状态决定是否保留花梗。',
        'Oldest blooms fading in order is normal. Keep the plant steady and wait until flowering finishes before deciding whether to trim the spike.',
        'L’appassimento ordinato dei fiori più vecchi è naturale. Mantieni la posizione stabile e valuta lo stelo solo a fioritura conclusa.',
      ],
      [
        ['先排除温差、冷热风与乙烯刺激', 'Fix temperature, draught or ethylene stress', 'Elimina sbalzi termici, spifferi ed etilene'],
        '立刻把整串花移回窗帘内侧、远离冷玻璃、暖风口和成熟水果。夜间拉帘后在花苞高度再摸一次空气温度。',
        'Move the entire spike inside the curtains, away from cold glass, heater vents and ripening fruit. Re-check air temperature at bud height after closing curtains at night.',
        'Sposta lo stelo all’interno delle tende, lontano da vetro freddo, bocchette d’aria e frutta matura. Ricontrolla la temperatura la sera all’altezza dei boccioli.',
      ],
      [
        ['移除套盆检查中心水苔与根系', 'Inspect the inner core before watering', 'Controlla il centro del vaso prima di bagnare'],
        '透明盆外圈发银不代表中心已干。先去掉包装和套盆积水；若中心湿重或根空瘪软烂，先暂停补水并优先处理根系。',
        'Silvery outer roots can hide wet moss at the centre. Remove wraps and check drainage—if the core is heavy or roots feel hollow/mushy, hold off watering and inspect roots.',
        'Radici esterne argentate possono nascondere sfagno bagnato al centro. Rimuovi il coprivaso: se il centro pesa o le radici sono vuote, non bagnare e verifica le radici.',
      ],
      [
        ['立刻隔离并白纸拍花查蓟马', 'Isolate & tap blooms over white paper for thrips', 'Isola e scuoti i fiori su carta bianca per i tripidi'],
        '银痕加小黑点提示可能有蓟马。先与其他植物分开，轻拍花朵到白纸上，用放大镜查找细长的移动小虫。',
        'Silver streaks with dark flecks suggest thrips. Separate the orchid, tap a bloom gently over white paper and look with a magnifier for slender moving insects.',
        'Strie argentate e puntini neri fanno sospettare tripidi. Isola l’orchidea, picchietta un fiore su carta bianca e cerca con una lente insetti sottili mobili.',
      ],
      [
        ['彻底浇透沥干后固定摆位', 'Water thoroughly, drain & keep steady', 'Bagna bene, scola e non spostare'],
        '确认中心已干、盆变轻后慢慢浇透并让内盆完全沥干，放回光线柔和的固定位置，不要频繁搬动或朝花苞喷水。',
        'Once the core is nearly dry and the pot feels light, water thoroughly, drain completely and keep the plant in one steady bright indirect spot.',
        'Quando il centro è quasi asciutto e il vaso leggero, bagna bene, lascia scolare del tutto e mantieni la pianta ferma in luce diffusa.',
      ],
      [
        ['标记两枚饱满花苞跟踪稳定性', 'Track two plump buds for recovery', 'Segna due boccioli turgidi per verifica'],
        '已发黄发皱的花苞通常无法恢复。选两枚仍饱满的花苞用白纸作背景拍照，接下来几天观察它们是否继续膨大、不再新增掉苞。',
        'Already yellowed buds rarely recover. Photograph two plump buds against white paper and check over the next few days that they keep swelling without further drop.',
        'I boccioli già ingialliti di rado recuperano. Fotografa due boccioli turgidi su sfondo bianco e osserva nei giorni successivi se continuano a crescere.',
      ],
    ],
  },

  'soil-crust': {
    id: 'soil-crust-check',
    rule: 'crust',
    title: [
      '土面或盆沿发白：珍珠岩、水垢、霉菌还是虫？',
      'White marks on soil or pot rim: perlite, salts, mould or pests?',
      'Patina bianca su terriccio o vaso: perlite, calcare, muffa o parassiti?',
    ],
    intro: [
      '结合白色物质的位置、深色碟滴水测试与近期肥水习惯，避免把珍珠岩当霉菌或把虫害当水垢。',
      'Combine location, a quick dark-saucer water-drop test and watering habits before flushing or treating.',
      'Combina la posizione, la prova con acqua su un piattino scuro e le abitudini di concimazione prima di intervenire.',
    ],
    link: {
      slug: 'fertilizer-guide',
      hash: '#dose',
      label: ['核对液肥稀释比例', 'Check fertiliser dilution', 'Verifica la dose di concime'],
    },
    ref: {
      url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/watering-houseplants',
      label: 'University of Minnesota Extension · Watering houseplants',
    },
    fields: [
      [
        ['白色物质停在哪里', 'Where white marks sit', 'Dove si trova il bianco'],
        ['陶盆外壁、盆沿或托盘水线一圈', 'Ring on terracotta rim or saucer waterline', 'Anello su bordo del vaso o linea d’acqua'],
        ['土表枯叶或碎树皮上的细绒毛', 'Fuzzy threads on damp soil, bark or fallen leaves', 'Filamenti soffici su terriccio umido o foglie cadute'],
        ['叶腋、根颈或盆底孔里的白絮团', 'Cottony tufts in leaf joints, crown or drain holes', 'Ciuffi cotonosi alle ascelle, al colletto o nei fori'],
      ],
      [
        ['深色碟滴水手感测试', 'Dark saucer & water-drop check', 'Prova sul piattino scuro con acqua'],
        ['轻而多孔、遇水不变形的颗粒', 'Light, porous grains unchanged in water', 'Granuli leggeri e porosi che non cambiano'],
        ['硬薄壳遇水部分变软、干后重现', 'Hard crust softens partly & returns when dry', 'Crosta dura che si attenua e ricompare asciugando'],
        ['软绵絮状或放大可见细小虫体', 'Soft sticky fluff or tiny insects under lens', 'Lanugine appiccicosa o piccoli insetti con lente'],
      ],
      [
        ['近期浇水与施肥', 'Watering & feeding habit', 'Annaffiature e concime'],
        ['每次沥干，偶尔按标签施肥', 'Drained well, occasional label-dose feed', 'Scolo regolare, concime saltuario'],
        ['频繁追肥或常把托盘积水吸回', 'Frequent feeding or saucer water reabsorbed', 'Concime frequente o acqua riassorbita dal sottovaso'],
        ['土表连续多日不干或排水偏慢', 'Surface stays damp for days / slow drainage', 'Superficie umida per giorni o scolo lento'],
      ],
    ],
    tips: [
      [
        ['多为配土里的珍珠岩，无需处理', 'Likely perlite in the potting mix', 'Probabile perlite del terriccio'],
        '轻、多孔、遇水形态不变的白色颗粒通常是透气用的珍珠岩，不必挖掉或用药。',
        'Light, porous white grains that keep their shape in water are usually perlite added for aeration—no treatment needed.',
        'Granuli bianchi leggeri e porosi che non si sciolgono sono di solito perlite per il drenaggio: non serve intervenire.',
      ],
      [
        ['表土腐生霉菌：清理残屑并降湿通风', 'Surface mould: clear debris & improve airflow', 'Muffa superficiale: rimuovi residui e arieggia'],
        '挑走发霉的枯叶与腐败树皮，松动表层介质，拉长表土干燥间隔并改善通风；重点排查为何土面长期不干。',
        'Remove mouldy fallen leaves or bark bits, loosen the surface, let the top layer dry between waterings and boost airflow.',
        'Rimuovi foglie morte e cortecce ammuffite, smuovi leggermente la superficie, lascia asciugare tra un’annaffiatura e l’altra e migliora l’aria.',
      ],
      [
        ['矿物或肥盐沉积：停肥并在需水时清水淋洗', 'Mineral/salt crust: pause feed & flush when due', 'Depositi minerali/salini: pausa concime e risciacquo'],
        '先停用额外追肥并擦净托盘；普通耐洗盆栽等下次该浇水、且确认盆底通畅时，用清水分次缓慢淋透排走多余盐分。',
        'Pause extra fertiliser and wipe saucers. For standard potted plants with clear drainage, flush slowly with plain water next time watering is due and discard runoff.',
        'Sospendi il concime e pulisci il sottovaso. Per le piante comuni con buon drenaggio, risciacqua lentamente con acqua pulita alla prossima annaffiatura scartando l’acqua di scolo.',
      ],
      [
        ['疑似粉蚧或根粉蚧：隔离并放大核查', 'Possible mealybugs: isolate & inspect closely', 'Possibili cocciniglie cotonose: isola e controlla'],
        '叶腋、根颈或排水孔的白色棉絮提示虫害而非单纯水垢。立刻隔离花盆，用放大镜检查叶背与根颈，按虫害指南步骤处理。',
        'Cottony tufts at joints, crowns or drain holes point to pests rather than salt crust. Isolate the pot immediately, check with a magnifier and follow the pest inspection guide.',
        'Ciuffi cotonosi alle ascelle, al colletto o nei fori indicano parassiti, non calcare. Isola subito la pianta, controlla con una lente e segui la guida ai parassiti.',
      ],
      [
        ['停止重复回吸托盘水与叠加施肥', 'Stop reusing saucer runoff & double feeding', 'Non riassorbire l’acqua del sottovaso'],
        '核对盆里是否已埋缓释肥，每次浇水后倒掉托盘流出液，拍下当前白圈高度并观察新叶尖是否不再焦枯。',
        'Check whether slow-release granules are already in the pot, empty saucer runoff after watering and photograph the rim ring to track new growth.',
        'Verifica se ci sono già granuli a lento rilascio, svuota sempre il sottovaso dopo aver bagnato e fotografa l’alone per confrontare le foglie nuove.',
      ],
      [
        ['先解决排水积水，再决定是否淋洗', 'Fix slow drainage before flushing', 'Risolvi prima il drenaggio lento'],
        '盆土本来就长期湿重时不要强行大量淋洗，先检查排水孔、托盘积水与光照通风，避免加重沤根。',
        'Do not flush a pot that is already staying soggy—fix blocked drainage, standing saucer water and airflow first so roots do not suffocate.',
        'Non risciacquare un vaso già troppo bagnato: risolvi prima fori ostruiti, ristagni nel sottovaso e ventilazione.',
      ],
    ],
  },

  'bathroom-light': {
    id: 'bathroom-check',
    rule: 'bathroom',
    title: [
      '这间浴室适合摆什么植物，要补光吗？',
      'Does your bathroom have enough light for plants?',
      'La luce del bagno basta per le piante?',
    ],
    intro: [
      '白天关灯并按平时习惯带上房门，从预定花盆位置看窗外天空与亮度，再决定选种或补光。',
      'Turn off the lights by day, close the door as usual and judge sky view from the planned pot spot.',
      'Di giorno spegni la luce, socchiudi la porta come d’abitudine e valuta la luce naturale dal punto del vaso.',
    ],
    link: {
      slug: 'lighting-guide',
      hash: '',
      label: ['画一张室内光照地图', 'Map your indoor light', 'Disegna la mappa della luce'],
    },
    ref: {
      url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/lighting-for-indoor-plants',
      label: 'University of Minnesota Extension · Lighting for indoor plants',
    },
    fields: [
      [
        ['窗户与自然光', 'Windows & daylight', 'Finestra e luce naturale'],
        ['无窗，关灯关门后几乎全暗', 'Windowless, dark with lights off', 'Senza finestra, buio a luce spenta'],
        ['有磨砂窗或高窗，但需看摆放位置', 'Frosted or high window', 'Finestra satinata o alta'],
        ['已装定时植物灯', 'Scheduled grow light installed', 'Lampada per piante con timer'],
      ],
      [
        ['预定位置手影亮度', 'Hand shadow at pot spot', 'Luminosità nel punto scelto'],
        ['离窗较远（镜柜下/墙角）', 'Far from window / under cabinet', 'Lontano dalla finestra o in angolo'],
        ['靠近磨砂窗，白天光线柔和均匀', 'Near frosted window, bright soft light', 'Vicino alla finestra, luce diffusa'],
        ['早中晚都能看到明亮天空反光', 'Bright sky glow morning to afternoon', 'Luce naturale chiara per gran parte del giorno'],
      ],
      [
        ['排风与近期新叶', 'Exhaust fan & new growth', 'Ventola e foglie nuove'],
        ['暂未摆放或生长正常', 'Not placed yet / growth steady', 'Non ancora posizionata / crescita regolare'],
        ['排风常开，吊盆外围干得快', 'Fan runs often, basket dries quickly', 'Ventola frequente, vaso che asciuga in fretta'],
        ['新叶连续变小、节间拉长', 'New leaves shrinking & stems stretching', 'Foglie nuove piccole e fusti allungati'],
      ],
    ],
    tips: [
      [
        ['短暂洗漱灯光不够长期养护', 'Brief bathroom lighting is not enough', 'La sola luce d’uso non basta'],
        '关灯关门几乎全暗时，绿萝几周发绿也可能只是在消耗储备。建议把花架移到门外有窗处，或加装定时植物灯。',
        'Brief vanity lighting cannot sustain growth even if a pothos stays green for weeks. Place plants outside a lit doorway or add a dedicated grow light.',
        'La luce accesa solo per lavarsi non basta a lungo termine. Sposta il vaso fuori dove c’è una finestra o installa una lampada per piante.',
      ],
      [
        ['离窗偏暗：先换靠近窗边或选耐阴绿萝', 'Dim corner: move closer or pick tolerant pothos', 'Zona scura: avvicina alla finestra o scegli pothos'],
        '高窗下方墙角与镜柜下往往比想象暗得多。先试靠近窗户、避开淋浴水流的架子，光线偏弱时优先试绿萝。',
        'Corners under high windows and mirrors are dimmer than they look. Try a splash-free shelf nearer the glass, starting with tolerant pothos.',
        'Gli angoli sotto finestre alte o specchi sono più scuri del previsto. Prova una mensola vicina al vetro fuori dagli schizzi, partendo dal pothos.',
      ],
      [
        ['明亮散射光处可试蕨类', 'Bright indirect window suits ferns', 'Luce diffusa adatta alle felci'],
        '早、中、晚都能看到明亮柔和光线时，靠近磨砂窗且避开直淋的位置可以试养蕨类，定期观察新卷芽。',
        'When light stays soft and bright morning through afternoon, ferns do well near a frosted window away from direct shower spray.',
        'Se la luce resta morbida e chiara tutto il giorno, le felci crescono bene vicino alla finestra satinata lontano dal getto della doccia.',
      ],
      [
        ['按照射范围分层布光并定时', 'Follow lamp distance & light schedule', 'Rispetta distanza e fotoperiodo della lampada'],
        '给植物灯设置规律的昼夜定时；多层架单独检查被大叶遮挡的下层，记录成熟叶宽度与叶柄间距来评估效果。',
        'Use a timer for consistent day and night cycles. Check lower shelves shaded by upper leaves and log leaf width and node spacing.',
        'Usa un timer per un ritmo regolare giorno/notte. Controlla i ripiani inferiori ombreggiati e annota larghezza delle foglie e internodi.',
      ],
      [
        ['洗澡起雾不等于盆土不会干', 'Steam does not keep potting mix wet', 'Il vapore non sostituisce il controllo del vaso'],
        '排风开启后吊盆外围仍可能快速失水。浇水前仍要分别检查根团中心与外沿，别仅凭浴室潮湿就少看或多浇。',
        'An exhaust fan dries hanging baskets surprisingly fast after a shower. Check both rim and centre of the mix before watering.',
        'Dopo la doccia la ventola può asciugare in fretta i vasi appesi. Controlla sempre bordo e centro del terriccio prima di bagnare.',
      ],
      [
        ['新叶变小拉长：优先增光而非加肥', 'Increase light, do not fertilise', 'Aumenta la luce, non il concime'],
        '新叶连续变小、节间拉长是光照不足的信号。先挪近窗户或调整灯距，不要靠追加肥料来补偿缺光。',
        'Shrinking leaves and longer stems point to insufficient light. Move closer to light or adjust lamp height rather than adding fertiliser.',
        'Foglie più piccole e internodi lunghi indicano poca luce: avvicina la pianta alla luce o regola la lampada invece di concimare.',
      ],
    ],
  },

  'fiddle-leaf-fig-care': {
    id: 'fiddle-check',
    rule: 'fiddle',
    title: [
      '琴叶榕掉叶或长褐斑，先查哪一步？',
      'Fiddle-leaf fig dropping leaves or spotting: where to start?',
      'Ficus lyrata con foglie cadute o macchie brune: da dove iniziare?',
    ],
    intro: [
      '在盆沿贴一小段胶带标记朝窗面，再对照落叶层级、大盆中心土团与套盆底部来决定顺序。',
      'Tape a marker on the window side of the pot, then match leaf position, inner root ball and outer pot drainage.',
      'Segna con un nastro il lato rivolto alla finestra, poi confronta altezza delle foglie, zolla centrale e fondo del coprivaso.',
    ],
    link: {
      slug: 'lighting-guide',
      hash: '',
      label: ['对比搬动前后的光照', 'Compare light before and after moving', 'Confronta la luce prima e dopo'],
    },
    ref: {
      url: 'https://plants.ces.ncsu.edu/plants/ficus-lyrata/common-name/fiddle-leaf-fig/',
      label: 'NC State Extension · Fiddle-leaf fig',
    },
    fields: [
      [
        ['落叶或褐斑位置', 'Where leaves drop or spot', 'Dove si nota il problema'],
        ['仅底部一片老叶，顶部仍有新叶', 'One lower old leaf, tip still active', 'Solo una foglia bassa vecchia, cima attiva'],
        ['朝窗上层叶出现褐斑', 'Spots on upper window-facing leaves', 'Macchie sulle foglie alte verso la finestra'],
        ['多层叶片同时下垂或成片掉叶', 'Several layers drooping or dropping together', 'Più livelli flosci o caduta diffusa'],
      ],
      [
        ['大盆中心与套盆底', 'Inner root ball & outer pot', 'Zolla interna e coprivaso'],
        ['还没检查中心和套盆底缝', 'Not checked inside yet', 'Non ancora controllato dentro'],
        ['外圈新土湿，原育苗土团偏干', 'New outer mix damp, old core dry', 'Terriccio nuovo umido, nucleo vecchio secco'],
        ['两处都长期湿重且有异味', 'Both damp/heavy with sour smell', 'Entrambi pesanti e con odore sgradevole'],
      ],
      [
        ['近期变动与干扰', 'Recent changes', 'Cambiamenti recenti'],
        ['环境稳定无变动', 'Spot & routine unchanged', 'Posizione e abitudini invariate'],
        ['刚搬家、撤纱帘或换盆修枝', 'Recently moved, removed curtain or repotted', 'Spostata, tolta la tenda o rinvasata di recente'],
        ['靠门一侧有冷风或反复摩擦', 'Near door draught or frequent bumping', 'Vicino alla porta con correnti o urti'],
      ],
    ],
    tips: [
      [
        ['底部单叶老化：先记录观察', 'Single older leaf: log and watch', 'Una sola foglia vecchia: annota e osserva'],
        '顶芽健康且只有最底部一片老叶脱落时，先记录日期与朝窗标记，观察后续是否继续向上蔓延，无需急着换盆或重肥。',
        'With a healthy top and just one lower leaf lost, note the date and keep the window-side marker steady to see whether loss spreads upward.',
        'Se la cima è sana e cade una sola foglia bassa, segna la data e tieni stabile il lato finestra per capire se il fenomeno avanza.',
      ],
      [
        ['外湿内干：分次慢浇润透原根团', 'Dry inner core: rehydrate slowly', 'Nucleo secco: reidrata lentamente'],
        '刚换大盆时水常绕开收缩的原育苗土团。下次浇水时分几轮慢慢润湿中心，并避开粗根检查，避免硬物反复深扎同一处。',
        'Water often bypasses a shrunken nursery ball in a larger pot. Rehydrate the core slowly in small passes next watering without repeatedly jabbing thick roots.',
        'Nei vasi grandi l’acqua può aggirare la vecchia zolla ristretta. Bagnala lentamente in più riprese evitando di forare sempre nello stesso punto vicino alle radici grosse.',
      ],
      [
        ['长期湿重有异味：先排积水查根', 'Soggy with odour: clear water & inspect roots', 'Troppo bagnato e odore: drena e controlla radici'],
        '用手电检查套盆底部，立刻倒空积水并停止继续补水；若异味与掉叶持续，脱盆排查根系，修除软烂部分。',
        'Shine a torch between inner and outer pots, empty standing water and pause watering. If odour and drop continue, lift and inspect roots.',
        'Controlla il fondo del coprivaso con una torcia, elimina i ristagni e fermati con l’acqua. Se odore e caduta persistono, esamina le radici.',
      ],
      [
        ['先查大盆中心与套盆底排水孔', 'Inspect core & drainage before watering', 'Controlla centro e drenaggio prima di bagnare'],
        '多层同时下垂时不要盲目补水或施肥。先核对排水孔是否泡在水里，再对比外围新土与中心原土团湿度。',
        'Before adding water or feed when layers droop together, confirm drainage holes are not submerged and compare outer mix against the original root ball.',
        'Prima di bagnare o concimare quando più livelli si afflosciano, controlla che i fori non siano immersi e confronta bordo e centro della zolla.',
      ],
      [
        ['上层褐斑：遮强光并带尺拍照跟踪', 'Upper spots: filter sun & track with a ruler', 'Macchie alte: filtra il sole e fotografa con righello'],
        '若刚撤掉纱帘，先恢复过滤强光。把尺子放在斑点旁定期拍照：稳定旧斑可保留绿叶；若水渍边缘迅速扩张或波及邻株，立即隔离并咨询园艺机构。',
        'Restore sheer shade if a curtain was removed. Photograph spots next to a ruler—keep stable spots with plenty of green, isolate fast-expanding wet margins.',
        'Rimetti una tenda leggera se hai aumentato il sole di colpo. Fotografa le macchie con un righello: conserva le foglie con macchie ferme e isola quelle con margini umidi in espansione.',
      ],
      [
        ['消除局部干扰，避免叠加折腾', 'Remove draughts & stop stacking stresses', 'Elimina correnti e non sovrapporre interventi'],
        '靠门一侧连掉叶时先避开冷风和磕碰。刚搬家或变动后，尽量不要连续叠加换盆、修枝与施肥，让掉叶先减缓、盆土重新变轻。',
        'Shield the tree from door draughts and bumps. After a move, avoid stacking repotting, pruning and feeding so leaf drop can settle.',
        'Ripara la pianta da spifferi e urti vicino alla porta. Dopo uno spostamento evita di sovrapporre rinvaso, potatura e concimazione.',
      ],
    ],
  },

  'calathea-care': {
    id: 'calathea-check',
    rule: 'calathea',
    title: [
      '竹芋卷叶或焦边，先摸土、移位置还是换水？',
      'Calathea curling or browning: soil, spot or water?',
      'Calathea con foglie arrotolate o bordi secchi: terra, luce o acqua?',
    ],
    intro: [
      '先分清夜间正常抬叶与持续向内卷成筒状，再对照盆重、损伤分布与常用水源。',
      'Separate normal night-time leaf folding from sustained inward curling, then check pot weight, pattern and water source.',
      'Distingui il normale movimento serale dall’arrotolamento persistente, poi controlla peso del vaso, posizione e acqua.',
    ],
    link: {
      slug: 'pest-article',
      hash: '#pest-atlas',
      label: ['用白纸排查叶螨', 'Check leaf undersides for mites', 'Controlla gli acari su carta bianca'],
    },
    ref: {
      url: 'https://plants.ces.ncsu.edu/plants/goeppertia-makoyana/common-name/peacock-calathea/',
      label: 'NC State Extension · Peacock calathea',
    },
    fields: [
      [
        ['叶片动作与形态', 'Leaf movement & pattern', 'Movimento e segni sulle foglie'],
        ['仅傍晚整片抬起，次日又舒展', 'Lifts at dusk, flat again by morning', 'Si solleva la sera e torna piatta il giorno dopo'],
        ['叶缘持续向内卷筒或边缘焦脆', 'Edges stay curled inward or crisp', 'Bordi arrotolati a lungo o secchi e fragili'],
        ['叶面细密失绿，背面有小点', 'Fine stippling with specks underneath', 'Puntinatura chiara con puntini sul retro'],
      ],
      [
        ['盆重与盆底湿度', 'Pot weight & bottom mix', 'Peso del vaso e fondo'],
        ['重量适中，表层微润不积水', 'Moderate weight, evenly damp', 'Peso medio, umidità uniforme'],
        ['盆很轻，土团边缘缩出缝隙', 'Very light, mix pulls from rim', 'Molto leggero, terriccio ritirato dai bordi'],
        ['盆很沉或套盆底部有积水', 'Heavy pot or water in outer pot', 'Vaso pesante o ristagno nel coprivaso'],
      ],
      [
        ['水源、光照与气流', 'Water, light & draughts', 'Acqua, luce e correnti'],
        ['低矿水、柔光、无直吹气流', 'Soft water, soft light, no draught', 'Acqua leggera, luce morbida, niente correnti'],
        ['硬水浇灌或盆沿结白垢、近期追肥', 'Hard water, rim crust or recent feed', 'Acqua calcarea, crosta sul bordo o concime recente'],
        ['靠过道出风口或午间直射光斑', 'Near heater/hall draught or noon sunbeam', 'Vicino a correnti d’aria o sole di mezzogiorno'],
      ],
    ],
    tips: [
      [
        ['属竹芋正常夜间合叶，维持原状', 'Normal prayer-plant movement', 'Normale movimento serale'],
        '叶柄关节在傍晚调节角度、叶片保持舒展且次日恢复，是竹芋常见习性。同一时间连拍两天确认无异常即可。',
        'Leaves tilting upward at night while staying flat and reopening in the morning is normal. Take photos at the same hour over two days to confirm.',
        'Il sollevamento serale con ritorno piatto al mattino è tipico della calathea. Scatta due foto alla stessa ora per conferma.',
      ],
      [
        ['轻盆缺水：分次慢润并沥干', 'Very light pot: soak slowly & drain', 'Vaso molto leggero: bagna in più riprese e scola'],
        '别急着只给叶面喷雾。土团缩缝时分几轮慢慢润湿，确认中心吸到水后将余水流尽，观察叶缘能否重新舒展。',
        'Skip leaf misting first—rehydrate a shrunken root ball in slow passes until the centre wets, then drain excess water fully.',
        'Prima di nebulizzare le foglie, reidrata lentamente la zolla in più riprese finché il centro si inumidisce, poi lascia scolare del tutto.',
      ],
      [
        ['沉盆偏湿：立刻提盆停水排水', 'Heavy soggy pot: pause watering', 'Vaso pesante: fermati con l’acqua'],
        '表土发干而深处湿重时继续浇水会延长缺氧。立刻把内盆提离套盆检查积水与异味，先暂停浇水与喷水。',
        'Watering a dry top over soggy bottom mix starves roots of air. Lift the inner pot to check standing water or odour and hold off watering.',
        'Bagnare ancora una zolla pesante sul fondo toglie ossigeno alle radici. Solleva il vaso interno, verifica ristagni o odori e sospendi l’acqua.',
      ],
      [
        ['移出气流路径并过滤午间强光', 'Move from draughts & filter noon sun', 'Allontana da correnti e filtra il sole'],
        '靠过道焦脆多与门缝/暖气气流有关，顶部褪色干白则常见于穿过窗缝的午间直射光。加薄帘或微调摆位，留住旧叶薄褐边作对照。',
        'Crisp corridor-facing edges point to draughts; bleached top patches point to noon sunbeams. Shift out of airflow or add a sheer curtain, leaving a thin brown margin when tidying.',
        'Bordi secchi verso il corridoio indicano correnti; chiazze scolorite in alto indicano sole diretto. Sposta la pianta o filtra con una tenda leggera, lasciando un sottile margine secco se rifinisci.',
      ],
      [
        ['隔离并重点检查叶背叶脉交界', 'Isolate & inspect for spider mites', 'Isola e cerca acari sotto le foglie'],
        '细密失绿配合叶背小点提示可能有虫害。先与其他植物隔开，垫白纸轻拍叶片检查叶背主脉和叶柄交界处。',
        'Fine stippling with underside specks points to pests. Isolate the pot first and tap a leaf over white paper while inspecting vein junctions.',
        'Puntinatura fine e puntini sul retro fanno pensare a parassiti. Isola subito la pianta e controlla le nervature su carta bianca.',
      ],
      [
        ['对照低矿物质水，注意静置不去盐', 'Trial low-mineral water (standing will not remove salts)', 'Prova acqua a basso residuo fisso'],
        '多片叶尖逐渐褐变且盆沿有白垢时，可在接下来几次正常浇水改用低矿物质水并保持其他条件不变。静置一晚不会去掉溶解盐。',
        'When several tips brown alongside rim deposits, switch normal waterings to low-mineral water while keeping other factors steady. Resting tap water overnight does not remove dissolved salts.',
        'Se più punte si seccano con depositi sul bordo, prova per alcune annaffiature acqua a basso residuo fisso lasciando invariato il resto. Lasciare riposare l’acqua non elimina i sali disciolti.',
      ],
    ],
  },

  'monstera-support': {
    id: 'monstera-check',
    rule: 'monstera',
    title: [
      '龟背竹不开背或茎横着长，怎么调整？',
      'Monstera without splits or leaning sideways: what next?',
      'Monstera senza incisioni o che si piega di lato: come regolarla?',
    ],
    intro: [
      '沿同一条主茎对比最近三片完全展开的叶（避开同盆幼苗小叶），再按光照和茎向决定下一步。',
      'Compare the last three fully open leaves along one main stem (not smaller seedlings in the same pot).',
      'Confronta le ultime tre foglie aperte lungo lo stesso fusto principale (senza confonderle con piantine giovani).',
    ],
    link: {
      slug: 'lighting-guide',
      hash: '',
      label: ['检查窗口天空视野与光照', 'Check sky view at leaf height', 'Controlla la vista del cielo'],
    },
    ref: {
      url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/propagating-monstera-deliciosa',
      label: 'University of Minnesota Extension · Monstera care',
    },
    fields: [
      [
        ['同一主茎近三片叶变化', 'Last 3 leaves on one stem', 'Ultime 3 foglie sullo stesso fusto'],
        ['一片比一片宽，已有边缘裂口', 'Wider each time, early edge splits', 'Sempre più larghe con prime incisioni'],
        ['新叶变小且节间明显拉长', 'Smaller leaves & longer internodes', 'Foglie più piccole e internodi più lunghi'],
        ['叶越长越小并伴随持续黄叶', 'Shrinking leaves plus yellowing', 'Foglie sempre più piccole e ingiallimento'],
      ],
      [
        ['叶片高度看到的天空', 'Sky view at leaf height', 'Luce dal cielo alle foglie'],
        ['视野开阔明亮、无突增暴晒', 'Bright open sky, filtered sun', 'Ampia luce naturale senza sole improvviso'],
        ['被高柜、厚纱帘或阳台顶棚遮挡', 'Blocked by shelves, thick curtains or roof', 'Coperta da mobili, tende spesse o tettoia'],
        ['刚移到强直射光处', 'Suddenly moved to harsh direct sun', 'Spostata di colpo in pieno sole'],
      ],
      [
        ['主茎方向与复查计划', 'Main stem posture', 'Posizione del fusto'],
        ['主茎直立或仍为单节幼苗', 'Upright stem or young cutting', 'Fusto dritto o giovane talea'],
        ['叶片不小，但主茎明显向侧面倾倒', 'Mature stem leaning sideways with aerial roots', 'Fusto maturo piegato di lato con radici aeree'],
        ['已调整位置，准备验收下一片叶', 'Already adjusted, checking next leaf', 'Già spostata, in attesa della nuova foglia'],
      ],
    ],
    tips: [
      [
        ['幼株正在积累体型：保持稳定不剪孔', 'Juvenile progress: keep steady, do not cut holes', 'Crescita regolare: non incidere le foglie'],
        '如果叶片逐片变宽并已开始出现边缘裂口，内部暂未开孔属正常阶段。保持现有环境即可，切勿手工剪孔造成伤口。',
        'Leaves getting wider with edge splits show healthy maturing even before inner holes form. Stay steady and never cut artificial fenestrations.',
        'Foglie più grandi con le prime incisioni esterne indicano uno sviluppo sano. Mantieni l’ambiente stabile e non tagliare mai fori artificiali.',
      ],
      [
        ['先扩大明亮天空视野，暂停额外加肥', 'Increase indirect sky view, hold feed steady', 'Aumenta la luce diffusa e lascia stabile il concime'],
        '高柜、厚帘和顶棚会大幅减少有效光量。尝试移近能看见更多天空、又避开突然暴晒的位置，并保持施肥习惯不变先观察。',
        'Move closer to an unobstructed sky view while avoiding harsh midday burn, and keep feeding unchanged while comparing new growth.',
        'Sposta la pianta dove vede più cielo evitando bruciature dirette e mantieni invariata la concimazione per valutare le nuove foglie.',
      ],
      [
        ['先复查根团干湿，再调整光照', 'Check root ball moisture before light/feed', 'Controlla prima la zolla se ingiallisce'],
        '新叶越来越小并伴随持续黄叶时，根系供水可能已受阻。先核对盆土深层干湿和排水孔，再决定是否移位。',
        'Shrinking leaves paired with steady yellowing suggest root trouble. Inspect deep mix moisture and drainage before pushing for stronger light.',
        'Foglie rimpicciolite con ingiallimento continuo possono indicare problemi radicali: verifica umidità profonda e drenaggio prima di cambiare posizione.',
      ],
      [
        ['在气生根一侧加支架，宽软带松绑主茎', 'Stake behind aerial roots with soft ties', 'Metti un tutore dietro le radici aeree'],
        '把支撑杆放在气生根较集中的背面（避开粗根或使用盆外支撑），用宽软带松松固定主茎——避开新芽与会转动的叶柄，让叶面朝主光源。',
        'Place the pole behind the aerial-root side (or outside the pot if thick roots block). Tie only the main stem loosely with soft wide straps—never new shoots or moving petioles.',
        'Posiziona il tutore sul lato delle radici aeree (o fuori dal vaso se intralcia). Lega con fascette morbide solo il fusto principale, lasciando liberi germogli e piccioli.',
      ],
      [
        ['避免突然暴晒，让叶面逐步适应', 'Avoid sudden harsh sun', 'Evita bruciature da sole improvviso'],
        '突然暴露在强直射光下易晒伤叶面。先用薄帘过渡并拍下当前位置照片，确认向阳面无焦斑后再逐步拉长日照。',
        'Introduce direct sun gradually behind a sheer curtain and photograph exposed leaves to watch for scorch patches.',
        'Abitua la pianta al sole in modo graduale dietro una tenda leggera e fotografa le foglie esposte per individuare eventuali bruciature.',
      ],
      [
        ['等下一片新叶完全硬化后再测', 'Re-measure once the next leaf hardens', 'Misura la prossima foglia a maturazione'],
        '卷筒中的新叶暂不计分。等完全展开硬化后，再记录叶宽、节间距离与主茎是否稳定向上，作为本轮调整是否见效的依据。',
        'Wait until the unfurling leaf hardens before logging its width, node spacing and upright growth to judge whether the change worked.',
        'Attendi che la nuova foglia si distenda e si irrobustisca prima di misurare larghezza, internodi e stabilità del fusto.',
      ],
    ],
  },

  'leaf-specks': {
    id: 'specks-check',
    rule: 'specks',
    title: [
      '叶片密密麻麻的小白点：水渍、叶螨还是蓟马？',
      'Tiny white specks on leaves: residue, mites or thrips?',
      'Puntini bianchi fitti sulle foglie: calcare, acari o tripidi?',
    ],
    intro: [
      '选受损老叶、新叶和健康邻叶各一片，先隔离移动花盆，再用湿软布轻擦与白纸轻拍分辨。',
      'Pick one old leaf, one new leaf and a healthy neighbour, move the pot aside, then test with a damp cloth and white paper.',
      'Scegli una foglia vecchia, una nuova e una sana vicina, isola il vaso e confronta panno umido e carta bianca.',
    ],
    link: {
      slug: 'pest-article',
      hash: '#pest-atlas',
      label: ['打开病虫害图鉴对照', 'Compare pest atlas', 'Confronta la guida ai parassiti'],
    },
    ref: {
      url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/yard-and-garden-insects/insects-on-indoor-plants',
      label: 'University of Minnesota Extension · Indoor plant insects',
    },
    fields: [
      [
        ['湿软布轻擦平滑叶面（干后观察）', 'Damp-cloth wipe test (once dry)', 'Prova con panno umido (a foglia asciutta)'],
        ['白点擦掉了，底下叶色完整', 'Wiped away cleanly, green leaf beneath', 'Scomparsi, tessuto verde integro sotto'],
        ['浅色点留在叶肉里或有银白条纹', 'Marks stay inside leaf or look silvery', 'Segni dentro la foglia o strie argentate'],
        ['带绒毛或天然粉层的叶（跳过擦拭）', 'Fuzzy or waxy leaf (skip wiping)', 'Foglia vellutata o pruinosa (non strofinare)'],
      ],
      [
        ['垫白纸轻拍叶柄与花朵', 'Tap over clean white paper', 'Scuoti su carta bianca pulita'],
        ['纸上没有移动的小点', 'Nothing moving on the paper', 'Nessun movimento sulla carta'],
        ['出现微小缓慢移动的圆点', 'Tiny moving dots appear', 'Compaiono puntini mobili'],
        ['出现狭长快动小虫与黑色小点', 'Slender fast bugs plus dark flecks', 'Insetti sottili veloci e puntini neri'],
      ],
      [
        ['叶背主脉与叶柄交界处', 'Leaf undersides & vein junctions', 'Retro delle foglie e nervature'],
        ['没有看到丝网', 'No webbing visible', 'Nessuna ragnatela visibile'],
        ['有很细密紧贴的丝网', 'Fine tight webbing near veins', 'Ragnatele sottili e fitte vicino alle nervature'],
        ['仅见一根跨度很大的普通蛛丝', 'Just one wide single spider thread', 'Solo un singolo filo lungo da ragno'],
      ],
    ],
    tips: [
      [
        ['多为水渍或矿物质残留', 'Likely dried water or mineral residue', 'Probabili residui di acqua o calcare'],
        '沿滴水轮廓分布且擦干后叶色完整的白点多为水渍。继续观察新叶，不必急着用药。',
        'Spots following dried droplets that wipe clean to green tissue are usually residue. Watch new leaves rather than treating blindly.',
        'I segni a forma di goccia che vanno via lasciando verde integro sono spesso calcare: osserva le foglie nuove prima di trattare.',
      ],
      [
        ['带绒毛或粉层叶片请跳过擦拭', 'Skip wiping fuzzy or powdery leaves', 'Non strofinare foglie vellutate o pruinose'],
        '不要擦掉天然保护粉层，改用白纸轻拍和放大镜在叶背主脉分叉处核查活动虫体。',
        'Leave natural coatings intact—rely on tapping over white paper and magnifying vein forks instead.',
        'Non rimuovere la pruina naturale: usa solo la prova su carta bianca e una lente sul retro delle foglie.',
      ],
      [
        ['高度疑似叶螨（红蜘蛛）', 'Suspected spider mites', 'Sospetto ragnetto rosso'],
        '失绿针点、移动小点或叶柄细网提示叶螨。早期可能尚无明显丝网，只凭一根宽蛛丝则证据不足。',
        'Stippling paired with moving specks or fine tight webbing points to spider mites. Early cases may lack webs; a single wide thread alone is not proof.',
        'Puntinatura chiara con puntini mobili o ragnatele fitte indica acari. All’inizio le ragnatele possono mancare; un solo filo lungo non basta.',
      ],
      [
        ['高度疑似蓟马', 'Suspected thrips', 'Sospetti tripidi'],
        '银白擦痕加黑点与狭长移动小虫符合蓟马特征。它们常藏在折叠嫩叶和花朵里，需换部位多拍几次。',
        'Silver streaks, dark flecks and slender moving insects suggest thrips. Check folded new growth and flowers on fresh sheets of paper.',
        'Strie argentate, puntini neri e insetti sottili mobili indicano tripidi. Controlla foglie nuove piegate e fiori su carta pulita.',
      ],
      [
        ['暂未发现活虫：留档隔离复查', 'No live pests seen: photograph & recheck', 'Nessun insetto vivo: fotografa e ricontrolla'],
        '以叶脉分叉为定位点在同样光线下拍正反面，几天后比对斑点是否越过原边界，并一并检查同窗台相邻两盆。',
        'Photograph front and back using vein forks as landmarks in steady light, compare after a few days and inspect two neighbouring pots.',
        'Fotografa fronte e retro usando le nervature come riferimento, confronta dopo qualche giorno e controlla due vasi vicini.',
      ],
      [
        ['确认活虫：保持隔离并清洁叶背', 'Live pests found: isolate & rinse hardy leaves', 'Insetti confermati: isola e risciacqua'],
        '继续隔离患株；对耐冲洗叶片用温和水流清洗叶背并沥干，后续按新叶损伤和活虫数评估效果，旧斑点会留在原处。',
        'Keep the pot isolated, gently rinse hardy leaf undersides and let excess drain. Judge progress by new leaves and live counts—old marks remain.',
        'Mantieni la pianta isolata, risciacqua con delicatezza il retro delle foglie resistenti e lascia scolare. Valuta il recupero dalle foglie nuove.',
      ],
    ],
  },

  'phalaenopsis-care': {
    id: 'phalaenopsis-check',
    rule: 'phalaenopsis',
    title: [
      '蝴蝶兰花谢后，留花梗还是先养根？',
      'After orchid blooms fade: keep the spike or focus on roots?',
      'Orchidea sfiorita: tenere lo stelo o curare prima le radici?',
    ],
    intro: [
      '取出透明内盆环看一圈，按花梗、中心植料和根系状态决定修剪与复花策略。',
      'Lift the clear inner pot and check spike colour, inner moss/bark moisture and roots before cutting.',
      'Solleva il vaso trasparente e valuta colore dello stelo, umidità centrale e radici prima di tagliare.',
    ],
    link: {
      slug: 'lighting-guide',
      hash: '',
      label: ['核对蝴蝶兰窗边光线', 'Check orchid window light', 'Controlla la luce alla finestra'],
    },
    ref: {
      url: 'https://www.aos.org/orchid-care/care-sheets/phalaenopsis-culture-sheet',
      label: 'American Orchid Society · Phalaenopsis culture',
    },
    fields: [
      [
        ['花梗与植株状态', 'Spike & plant condition', 'Stelo e stato della pianta'],
        ['整支花梗已经干黄', 'Whole spike is dry and yellow', 'Intero stelo secco e giallo'],
        ['上段枯黄，下段绿且根叶健壮', 'Upper tip dry, lower green, healthy plant', 'Punta secca, base verde, pianta sana'],
        ['花梗仍绿但叶软或根损伤多', 'Green spike but soft leaves / weak roots', 'Stelo verde ma foglie molli o poche radici'],
      ],
      [
        ['透明盆中心植料', 'Inner pot medium', 'Substrato interno'],
        ['树皮透气、盆轻接近干', 'Airy bark, light and nearly dry', 'Corteccia ariosa, vaso leggero'],
        ['外圈银根但中间水苔仍沉凉湿', 'Outer roots silvery, inner moss heavy/damp', 'Radici esterne chiare ma centro umido e pesante'],
        ['植料粉化有酸味或根空瘪滑脱', 'Degraded sour mix or hollow/mushy roots', 'Substrato acido o radici vuote/molli'],
      ],
      [
        ['花后新生长迹象', 'New growth signs', 'Nuova crescita'],
        ['叶片稳定休整中', 'Steady leaves, resting', 'Foglie stabili in riposo'],
        ['基部刚冒新凸起（分不清根或梗）', 'New bump emerging (root or spike?)', 'Nuovo germoglio (radice o stelo?)'],
        ['成熟株长期只长叶不开花', 'Mature plant makes leaves only', 'Pianta matura che fa solo foglie'],
      ],
    ],
    tips: [
      [
        ['整支干黄：基部上方留小截剪除', 'Dry spike: trim just above the base', 'Stelo secco: taglia vicino alla base'],
        '用清洁剪刀在花梗基部上方留一小截剪掉，注意别误剪旁边圆润发亮的新根。',
        'Use clean scissors to cut just above the base, taking care not to nick plump new roots nearby.',
        'Usa forbici pulite lasciando un breve tratto alla base e fai attenzione a non tagliare le nuove radici.',
      ],
      [
        ['上黄下绿：剪干枯段，保留绿节观察', 'Partly green: trim only the dry top', 'In parte verde: elimina solo il tratto secco'],
        '仅剪掉枯黄上段即可。健壮植株的绿色节位可能抽侧枝，也可能静待基部再抽新梗。',
        'Trim back to just above a healthy green node. A strong plant may branch later or grow a fresh spike from the base.',
        'Taglia solo la parte gialla: da un nodo verde una pianta vigorosa può ramificare o emettere uno stelo nuovo.',
      ],
      [
        ['叶软根弱：优先剪梗保根恢复', 'Weak roots: cut green spike to recover', 'Radici deboli: taglia lo stelo per recuperare'],
        '植株偏弱时可剪去绿色花梗集中养根，后续以新根伸长和下一片叶恢复挺实作为好转信号。',
        'Remove the green spike so energy goes into root and leaf recovery. Watch for new root tips and firmer leaves.',
        'Taglia lo stelo verde per favorire il recupero. Segui la comparsa di nuove punte radicali e foglie più sode.',
      ],
      [
        ['外银内湿：先别急着浸盆', 'Silvery outside, wet core: hold watering', 'Fuori chiare, dentro umido: aspetta'],
        '大块树皮与水苔保水性差异大，务必掂盆并摸靠内侧植料。需要浇水时浇匀沥干，叶心溅水用纸轻吸，别剪硬气生根。',
        'Bark and moss dry at very different speeds. Check weight and inner moisture first, drain well, blot water from the crown and keep firm aerial roots.',
        'Corteccia e sfagno trattengono acqua diversamente. Controlla peso e interno, scola bene, asciuga il colletto e conserva le radici aeree sode.',
      ],
      [
        ['植料酸败或盘根严重：按余根量换透气盆', 'Repot carefully to match remaining firm roots', 'Rinvasa in base alle radici sode rimaste'],
        '保留偏黄但仍结实的根，仅用清洁工具剪除空瘪滑脱坏根。选与余根匹配的小号透气盆，基部与叶心留在植料上方。',
        'Keep firm roots even if pale or yellow; trim only hollow or slipping ones. Repot into an airy pot sized to remaining roots with the crown above the mix.',
        'Conserva le radici sode anche se gialline, taglia solo quelle vuote o molli e scegli un vaso arioso adeguato lasciando il colletto fuori.',
      ],
      [
        ['辨认新芽并检查光照与秋夜温差', 'Tell roots from spikes & review light/nights', 'Distingui radici e steli, rivedi luce e notte'],
        '新根尖圆润发亮，花梗尖端偏扁像小手套、伸长见节，分不清就隔几天拍照。长期只长叶先查光照和秋季夜间是否过暖，切忌冷风直吹催花。',
        'Root tips stay round and glossy; spike tips look flat like a mitten and develop nodes. For leaf-only plants, check light and slightly cooler autumn nights—never cold draughts.',
        'Le radici hanno punta tonda e lucida; gli steli sono più appiattiti con nodi. Se fa solo foglie verifica luce e notti autunnali leggermente fresche, evitando spifferi freddi.',
      ],
    ],
  },

  'succulent-summer': {
    id: 'summer-check',
    rule: 'summer',
    title: [
      '多肉连雨后放晴，今天先处理哪一盆？',
      'First sunny day after rain: how should I sort succulents?',
      'Primo giorno di sole dopo la pioggia: come gestire le succulente?',
    ],
    intro: [
      '把淋过雨和始终避雨的盆分开排队，再按叶片状态与阳台热量安排遮阴和通风。',
      'Separate rain-soaked pots from sheltered ones, then match leaf signs and heat build-up below.',
      'Separa i vasi bagnati dalla pioggia da quelli riparati, poi confronta foglie e calore vicino al vetro.',
    ],
    link: {
      slug: 'cactus-guide',
      hash: '',
      label: ['比较不同仙人掌需光差异', 'Compare cactus light needs', 'Confronta la luce per i cactus'],
    },
    ref: {
      url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/cacti-and-succulents',
      label: 'University of Minnesota Extension · Cacti and succulents',
    },
    fields: [
      [
        ['淋雨与盆距分组', 'Rain & spacing group', 'Gruppo pioggia e spazio'],
        ['始终避雨，正在观察何时复水', 'Sheltered and dry, timing next water', 'Riparata e asciutta, in attesa di bagnare'],
        ['刚淋透仍在滴水', 'Rain-soaked and still dripping', 'Bagnata dalla pioggia e gocciolante'],
        ['绒毛叶或密集托盘夹缝挂水', 'Fuzzy leaves or crowded trays holding water', 'Foglie pelose o vasi fitti con gocce'],
      ],
      [
        ['叶片与茎基检查', 'Leaf & stem check', 'Foglie e base del fusto'],
        ['中心紧实，仅底层老叶缓慢变薄', 'Firm centre, lower leaves thinning slowly', 'Centro sodo, foglie basse sottili'],
        ['向阳面出现边界清楚的浅色晒斑', 'Sharp pale sunburn patch on sun side', 'Macchia chiara netta sul lato soleggiato'],
        ['靠茎处突然半透明并接连掉落', 'Translucent soft base dropping leaves', 'Base traslucida molle con caduta'],
      ],
      [
        ['放晴后的热与光', 'Sun & trapped heat', 'Sole e calore accumulato'],
        ['温和晨光且侧面通风良好', 'Gentle morning sun & good airflow', 'Sole leggero del mattino e buona aria'],
        ['午后强直晒或遮阳网紧贴闷热', 'Harsh afternoon sun / low shade cloth', 'Sole pomeridiano forte o rete bassa'],
        ['窗玻璃角闷热（如玉露透明叶尖）', 'Hot glass corner (e.g. Haworthia tips)', 'Angolo caldo vicino al vetro (es. Haworthia)'],
      ],
    ],
    tips: [
      [
        ['先移通风有顶处并标记分组', 'Move to airy cover & label soaked pots', 'Sposta al coperto arioso e segna il gruppo'],
        '把仍在滴水的盆移到有顶、侧面通风的位置，倒掉托盘积水并确认排水孔没被堵住。与避雨盆分开标记，避免次日重复浇水。',
        'Move dripping pots under airy cover, empty saucers and verify drain holes are clear. Label them apart from sheltered pots so you do not water twice.',
        'Sposta i vasi gocciolanti in una zona coperta e ventilata, svuota i sottovasi e separa il gruppo bagnato da quello asciutto.',
      ],
      [
        ['避免暴晒：保留温和晨光并遮午后烈日', 'Skip harsh afternoon sun today', 'Evita il sole pomeridiano improvviso'],
        '高温放晴（尤其刚淋雨后）肥厚多肉对突增光热很敏感，先避开午后直晒、只留温和晨光，之后几天再逐步拉长光照。',
        'On hot sunny days—especially right after rain—succulents scorch easily. Offer gentle morning light first and increase exposure over several days.',
        'Nelle giornate calde e soleggiate, specie dopo la pioggia, evita il sole forte del pomeriggio: lascia solo luce mattutina delicata e aumenta gradualmente nei giorni seguenti.',
      ],
      [
        ['拉开盆距，尽快晾干叶腋积水', 'Space fuzzy plants so crevices dry fast', 'Distanziare i vasi per asciugare le pieghe'],
        '熊童子等绒毛叶枝条交叉处易藏水。拉开盆距增加空气流通，让叶腋和枝缝尽快恢复干爽。',
        'Fuzzy stems and crowded rosettes trap droplets. Space pots apart for airflow so water evaporates quickly from leaf joints.',
        'Le foglie vellutate e vicine trattengono umidità. Distanzia i vasi perché aria e vento asciughino subito le ascelle.',
      ],
      [
        ['按位置区分老叶、晒伤与化水', 'Separate normal thinning, burn & rot', 'Distingui ricambio, scottatura e marciume'],
        '晒斑需移出强光并拍照跟踪边界（不会复原）；若靠茎突然半透明并掉叶，立刻隔离、停水检查茎基和根团，切勿共用浸盆水。',
        'Shade sunburn and photograph borders (scars remain). For translucent dropping leaves, isolate immediately, stop water and check stem/roots without shared soaking trays.',
        'Metti all’ombra le scottature e fotografale. In caso di foglie traslucide alla base, isola subito, sospendi l’acqua e controlla fusto e radici.',
      ],
      [
        ['撑高遮阳物，移离闷热玻璃角', 'Raise shade cloth & leave hot glass', 'Solleva la rete ombreggiante e lascia il vetro caldo'],
        '紧贴叶面的遮阳网反而闷热，把它撑高留出热空气出口。玉露等透明叶尖品种先移到明亮散射光处避开闷热玻璃。',
        'Raise shade cloth so warm air escapes above the leaves. Move glass-adjacent Haworthia to bright indirect light away from heat buildup.',
        'Tieni alta la rete perché l’aria calda possa uscire e sposta le Haworthia dal vetro caldo verso luce diffusa.',
      ],
      [
        ['等干透并看新叶与夜温再复水', 'Wait for dry mix, active growth & cool nights', 'Attendi che asciughi bene prima di bagnare'],
        '恢复浇水前同时核对盆土干透、中心是否仍在长新叶及夜间散热情况。给需水盆留足沥水时间，若再来阴雨单独标出已浇盆。',
        'Wait until mix dries, check active centre growth and cooler night temperatures before watering. Drain thoroughly and tag freshly watered pots ahead of the next rain.',
        'Prima di annaffiare verifica substrato asciutto, nuova crescita centrale e raffreddamento notturno; segna i vasi bagnati prima della prossima pioggia.',
      ],
    ],
  },

  'fern-care-guide': {
    id: 'fern-check',
    rule: 'fern',
    title: [
      '室内养蕨出现焦边或下垂，先查哪里？',
      'Fern fronds crisping or drooping: where to check first?',
      'Felce con bordi secchi o fronde cadenti: cosa controllare?',
    ],
    intro: [
      '保留吊盆原来的朝向再取下检查，区分品种特性、风口烤干、外干内潮与根部积水。',
      'Keep the basket orientation while lowering it, then separate species habits, draughts, uneven drying and soggy roots.',
      'Abbassa il vaso mantenendo l’orientamento, poi distingui specie, correnti, asciugatura irregolare e ristagni.',
    ],
    link: {
      slug: 'watering-guide',
      hash: '#waterLog',
      label: ['记录吊篮干湿差异', 'Log basket drying cycle', 'Annota l’asciugatura del vaso'],
    },
    ref: {
      url: 'https://extension.psu.edu/ferns-as-houseplants',
      label: 'Penn State Extension · Ferns as houseplants',
    },
    fields: [
      [
        ['你养的是哪一类蕨', 'Which type of fern', 'Tipo di felce'],
        ['波士顿蕨（吊高长叶）', 'Boston fern (hanging basket)', 'Nephrolepis (cesto appeso)'],
        ['铁线蕨（细茎薄小叶）', 'Maidenhair fern (delicate fronds)', 'Capelvenere (fronde sottili)'],
        ['鸟巢蕨（宽叶中央莲座）', 'Bird’s-nest fern (central rosette)', 'Asplenium nidus (rosetta centrale)'],
      ],
      [
        ['焦边与下垂分布', 'Where damage appears', 'Dove si vedono i danni'],
        ['仅朝窗或朝暖风口的一面发脆', 'Crisp only facing window or heater', 'Secca solo verso finestra o termosifone'],
        ['整体发脆或不确定浴室光线', 'Overall crisping / unsure about light', 'Secca in generale / dubbi sulla luce'],
        ['整盆均匀下垂无力', 'Drooping evenly across the pot', 'Afflosciata in modo uniforme'],
      ],
      [
        ['外圈与中心基质手感', 'Outer rim vs centre mix', 'Bordo esterno vs centro'],
        ['内外湿润均匀且透气', 'Evenly damp and airy', 'Umida e ariosa in modo uniforme'],
        ['外圈干缩，中间仍潮', 'Dry outer rim, damp core', 'Bordo secco, centro ancora umido'],
        ['盆很沉或套盆底有积水异味', 'Heavy soggy pot or standing water', 'Vaso pesante con ristagno o odore'],
      ],
    ],
    tips: [
      [
        ['单面热风烤干：先移出风口，勿多浇', 'One-sided scorch: move from draught, skip extra water', 'Solo un lato secco: sposta dagli spifferi'],
        '受损边界若正好在窗框投影或暖风路径上且根团仍湿，用薄纸条测风向后移开风口，保持相近光线并暂缓加水量。',
        'If crisping lines up with a sunny window edge or heater path while roots stay damp, test airflow with tissue and move out of draughts without adding water.',
        'Se il secco coincide con il vetro o l’aria calda mentre il substrato è umido, sposta la felce fuori dal flusso d’aria senza aumentare l’acqua.',
      ],
      [
        ['外干内潮：分次慢润外圈后沥干挂回', 'Dry rim, damp core: rehydrate edges slowly', 'Bordo secco e centro umido: bagna lentamente'],
        '取下内盆，若水总沿盆壁缝隙直下，分几次缓慢润湿外圈并确认土团中心吸湿，完全沥干后再挂回。',
        'Lower the inner pot. If runoff rushes down the sides, water slowly in passes so the whole ball absorbs moisture, then drain fully before re-hanging.',
        'Abbassa il vaso interno: se l’acqua scivola lungo i bordi, reidrata in più riprese finché il terriccio assorbe bene, poi scola prima di appendere.',
      ],
      [
        ['沉盆积水：立刻倒水查根，喷雾无解', 'Soggy pot: drain & inspect roots (misting will not help)', 'Ristagno: svuota e controlla radici'],
        '分离内外盆倒空积水并疏通排水孔。若有异味或叶柄基部发黑变软先查根系，单纯喷雾无法缓解长期烂根。',
        'Empty the outer pot and clear drainage holes. Inspect roots if odour or dark soft stems appear—leaf misting cannot fix waterlogged soil.',
        'Svuota il coprivaso e controlla i fori. Se senti odori o vedi piccioli scuri e molli verifica le radici: nebulizzare non risolve il ristagno.',
      ],
      [
        ['按品种习惯调整高度与浇水落点', 'Match pot height & watering spot to species', 'Adatta posizione e modo di bagnare'],
        '铁线蕨薄叶经不起反复干透，放每日目视高度；鸟巢蕨沿盆面绕圈给水，避免中央新叶心长期积水。',
        'Keep maidenhair ferns at eye level so they never dry out fully. For bird’s-nest ferns, water around the rim and keep the central rosette dry.',
        'Tieni il capelvenere ad altezza occhi per non farlo asciugare del tutto. Per l’Asplenium bagna intorno al bordo evitando acqua nel centro.',
      ],
      [
        ['高处温度更高干得更快', 'High hanging spots run warmer & drier', 'In alto l’aria è più calda e secca'],
        '波士顿蕨吊高后，盆口温度常高于站立高度。把手伸到吊钩附近感受热风与干湿，适当调整挂高或检查周期。',
        'Air near the ceiling is warmer and drier. Feel the temperature and airflow at hook height and adjust checks accordingly.',
        'Vicino al soffitto l’aria è più calda e asciutta. Valuta il calore all’altezza del gancio e controlla il vaso più spesso se serve.',
      ],
      [
        ['对照自然光并拍一片新叶跟进一周', 'Bright living room beats dark steam; track new frond', 'Meglio una stanza luminosa che un bagno buio'],
        '白天关灯看叶片位置自然光；若浴室又暗又闷，明亮无风的客厅更适合。选一片舒展中的新叶同角度拍照，一周后复查焦边是否停止扩大。',
        'A bright, draught-free living room often suits ferns better than a dim steamy bath. Photograph one unfurling frond and compare after a week—old brown edges stay brown.',
        'Spesso un soggiorno luminoso senza correnti funziona meglio di un bagno buio. Fotografa una nuova fronda e confronta dopo una settimana.',
      ],
    ],
  },

  'air-plant-guide': {
    id: 'airplant-check',
    rule: 'airplant',
    title: [
      '空气凤梨补水后，先晾哪里、要泡吗？',
      'Air plant care: how to water, dry and spot trouble?',
      'Tillandsia: come bagnare, asciugare e riconoscere problemi?',
    ],
    intro: [
      '补水后别马上放回玻璃球或木板，先按摆放方式、基部干爽速度和叶片弧度排查。',
      'Keep air plants out of globes or mounts until fully dry; match holder, drying speed and curl signs below.',
      'Non rimettere subito la tillandsia nella sfera o sul supporto: valuta contenitore, asciugatura e base.',
    ],
    link: {
      slug: 'lighting-guide',
      hash: '',
      label: ['比较挂架和窗台光线', 'Compare rack and window light', 'Confronta la luce dei supporti'],
    },
    ref: {
      url: 'https://extension.psu.edu/tillandsias-as-houseplants',
      label: 'Penn State Extension · Tillandsias as houseplants',
    },
    fields: [
      [
        ['当前摆放容器', 'Display holder', 'Supporto o contenitore'],
        ['开放透气架，避开午后烈日', 'Open airy rack in bright shade', 'Supporto aperto e arioso'],
        ['开口玻璃球或软木板固定', 'Glass globe or cork mount', 'Sfera di vetro o supporto in sughero'],
        ['朝窗金属挂架（午后晒）', 'Metal rack facing afternoon sun', 'Griglia metallica al sole pomeridiano'],
      ],
      [
        ['晾干速度与品种特征', 'Drying & plant form', 'Asciugatura e forma'],
        ['几小时内整株自然干爽', 'Dries thoroughly within hours', 'Asciuga bene in poche ore'],
        ['数小时后叶丛内部或背面仍潮', 'Still damp inside crown / back later', 'Ancora umida all’interno dopo ore'],
        ['基部膨大或正在开花', 'Bulbous base or blooming spike', 'Base rigonfia o spiga in fiore'],
      ],
      [
        ['叶片卷曲与基部手感', 'Leaf curl & base firmness', 'Arricciamento e base'],
        ['银白绒层均匀、形态如常', 'Even silvery fuzz, normal shape', 'Pruina argentata uniforme, forma normale'],
        ['比原照片更向内卷，基部仍硬实', 'Curled tighter than photo, firm base', 'Più arricciata della foto, base soda'],
        ['基部褐黑松软、异味或中心叶脱落', 'Dark soft base, odour or loose centre', 'Base scura/molle, odore o centro staccato'],
      ],
    ],
    tips: [
      [
        ['均匀银白绒层是正常吸水鳞片', 'Even silvery trichomes are normal', 'La pruina argentata è normale'],
        '银白鳞片湿时隐退、干后显现，不需要擦掉。若白团只挤在几个叶腋并伴黏液或小虫，才需单独查虫。',
        'Silvery scales absorb water and naturally look clearer when dry—do not wipe them off. Only check clustered cottony clumps with stickiness or bugs.',
        'Le squame argentate assorbono l’acqua e tornano visibili da asciutte: non rimuoverle. Controlla solo eventuali ciuffi localizzati con appiccicoso o insetti.',
      ],
      [
        ['核对容器死角，未全干不放回', 'Check holder traps & never return wet', 'Controlla i punti nascosti del supporto'],
        '玻璃球倾斜利于排水且湿时不放回；软木板固定点尽量可拆卸留缝；窗边金属架午后需查热量，必要时拉薄帘遮晒。',
        'Tilt globes to drain and keep wet plants out; leave breathing gaps on cork mounts; check afternoon heat on metal racks by the glass.',
        'Inclina le sfere e non inserire piante umide; lascia spazio sui supporti in sughero; controlla il calore pomeridiano sulle griglie metalliche.',
      ],
      [
        ['倒转沥干通风；花序与膨大基部勿长泡', 'Invert in breezy shade; protect spikes & bulbous bases', 'Asciuga a testa in giù; non immergere fiori e basi gonfie'],
        '补水后轻轻倒转甩出叶腋积水，置于避烈日的通风架上。花序尽量干爽，基部易藏水的膨大品种避免整株长时间浸泡。',
        'Gently shake and invert plants on an airy shaded rack after watering. Keep flower spikes dry and avoid prolonged soaking for bulbous-based species.',
        'Scuoti leggermente e lascia asciugare a testa in giù all’ombra ventilata. Mantieni asciutti i fiori e non lasciare in ammollo prolungato le specie a base rigonfia.',
      ],
      [
        ['数小时后仍潮：先移到开放通风处', 'Still damp later: improve airflow before watering again', 'Ancora umida: migliora l’aria prima di bagnare'],
        '若叶丛内部或接触面几小时后仍湿，先换到空气更流通的开放位置并延后下次补水，等植株与容器均干爽再归位。',
        'If moisture lingers inside the crown or against the mount, move to a more open breezy spot and hold off the next watering until everything feels dry.',
        'Se il centro o il retro restano umidi, sposta la pianta in un punto più arioso e rimanda la prossima bagnatura finché tutto è asciutto.',
      ],
      [
        ['对照原照：基部硬实可适当提前检查', 'Tighter curl with firm base: check sooner next time', 'Base soda ma foglie più curve: controlla prima'],
        '很多品种天生卷曲，要和同株补水前后照片比较。若更卷但基部坚实且补水后舒展，下次可缩短检查间隔。',
        'Compare with earlier photos of the same plant. If leaves curl tighter with a firm base and relax after watering, check slightly sooner next cycle.',
        'Confronta con foto precedenti della stessa pianta. Se si curva di più ma la base è soda e poi si distende, anticipa leggermente il controllo.',
      ],
      [
        ['基部褐黑松软或心叶脱落：立即停水隔离', 'Dark soft base or loose centre: stop soaking & isolate', 'Base scura/molle: interrompi l’acqua e isola'],
        '基部发黑软烂、有异味或中心叶自行脱落提示腐烂风险。立刻停水隔离检查，继续浸泡会迅速加重损伤。',
        'A dark, mushy or smelly base—or centre leaves sliding free—signals rot risk. Stop watering and isolate immediately; more soaking accelerates collapse.',
        'Base nera, molle o maleodorante, o foglie centrali staccate, indicano rischio marciume: ferma subito l’acqua e isola la pianta.',
      ],
    ],
  },

  'propagation-guide': {
    id: 'propagation-check',
    rule: 'propagation',
    title: [
      '手里的枝叶能繁殖吗？该选水插、土插还是分株？',
      'Can this cutting root: water, soil or division?',
      'Questa talea può radicare: acqua, terra o divisione?',
    ],
    intro: [
      '先确认取材部位有没有带芽点的茎节或独立根系，再按目标和插穗状态决定下一步。',
      'Check whether you have a stem node or rooted offset first, then match your method and current cutting signs.',
      'Verifica prima se è presente un nodo o un pollone con radici, poi scegli il metodo e controlla lo stato della talea.',
    ],
    link: {
      slug: 'hydroponic-guide',
      hash: '',
      label: ['水插生根后怎么继续养', 'What to do after roots form in water', 'Come proseguire dopo le radici in acqua'],
    },
    ref: {
      url: 'https://extension.missouri.edu/publications/g6560',
      label: 'University of Missouri Extension · Home propagation of houseplants',
    },
    fields: [
      [
        ['手里的繁殖材料', 'Propagation material', 'Materiale a disposizione'],
        ['带健康茎节与芽点的藤段或枝段', 'Stem or vine section with a healthy node', 'Tratto di fusto o tralcio con nodo sano'],
        ['只有叶片和叶柄，未连主茎', 'Leaf and petiole only, no stem node', 'Solo foglia e picciolo, senza nodo'],
        ['丛生带根侧芽或匍匐茎小苗', 'Rooted offset, pup or runner plantlet', 'Pollone con radici o piantina su stolone'],
      ],
      [
        ['打算用的方法', 'Preferred method', 'Metodo scelto'],
        ['水插（方便观察生根）', 'Water rooting (watch roots develop)', 'Radicazione in acqua'],
        ['直接土插（最终土培）', 'Direct soil rooting', 'Talea diretta in terriccio'],
        ['脱盆分株', 'Dividing a clumping plant', 'Divisione dei cespi'],
      ],
      [
        ['插穗目前状态', 'Current cutting state', 'Stato attuale della talea'],
        ['刚取材，切口和枝叶坚实', 'Freshly cut, firm tissue', 'Appena preparata, tessuti sodi'],
        ['几周没长根，但依然坚实无异味', 'No roots yet, still firm with no odour', 'Nessuna radice ma ancora soda e senza odore'],
        ['茎基开始透明发软或有异味', 'Submerged base turning translucent or soft', 'Base immersa traslucida o molle'],
      ],
    ],
    tips: [
      [
        ['单叶无节通常难以抽藤成株', 'A single leaf without a node rarely forms a new stem', 'Una sola foglia senza nodo di rado forma una nuova pianta'],
        '龟背竹、绿萝、球兰、橡皮树等需要带芽点的茎节（别把气生根当成芽点）。仅非洲堇等少数植物适合叶插，不可套用到所有品种。',
        'Monstera, pothos, hoya and rubber plants need a stem node with a bud—not just a leaf or aerial root. Only a few species like African violets grow new shoots from leaf cuttings alone.',
        'Monstera, pothos, hoya e ficus richiedono un nodo con gemma, non una sola foglia. Solo poche specie come la violetta africana si riproducono da talea fogliare.',
      ],
      [
        ['水插：节浸清水、叶留水面以上', 'Water rooting: submerge the node, keep leaves dry', 'In acqua: immergi il nodo, foglie fuori'],
        '在节下方留余量下剪，摘掉会泡水的下部叶片，置明亮散射光处并及时清洗发滑或浑浊的容器。根开始分枝后转入小号有孔盆。',
        'Cut below a node leaving spare tissue, strip lower leaves that would sit in water and place in bright indirect light. Refresh cloudy jars and pot into a small drainage pot once roots branch.',
        'Taglia sotto un nodo, togli le foglie basse e metti in luce diffusa. Pulisci il vaso se l’acqua intorbida e rinvasa in un piccolo vaso drenante quando le radici si ramificano.',
      ],
      [
        ['土插：先润松土，避烈日和直吹风', 'Soil rooting: pre-moisten airy mix & skip daily pulling', 'In terra: substrato soffice umido, senza estrarre la talea'],
        '先润匀疏松基质再戳孔埋入下部茎节（勿埋叶片），避开烈日和风口，透明罩凝水过多要通风，切忌每天拔出来看根。',
        'Pre-moisten airy mix, poke a hole for the node without burying leaves and keep out of harsh sun or draughts. Vent foggy domes and avoid tugging cuttings out to inspect roots.',
        'Inumidisci prima un terriccio arioso, inserisci il nodo senza interrare le foglie, ripara da sole forte e spifferi e non estrarre la talea per controllare le radici.',
      ],
      [
        ['分株：顺根先分，每份保留独立根与生长点', 'Division: separate gently & keep roots on each piece', 'Divisione: separa con calma lasciando radici e apici'],
        '脱盆后先试着顺根系自然分开而不急着下刀，避免拆得过碎；吊兰走茎小苗先压土生根再剪断。分好的小株配刚好容根的小盆。',
        'Tease clumping roots apart gently before cutting and avoid splitting too small. Root spider-plant runners in a small pot before snipping from the mother, and match each division to a snug pot.',
        'Separa delicatamente le radici prima di tagliare e non dividere in porzioni troppo piccole. Fai radicare i getti del clorofito prima di staccarli e usa vasi proporzionati.',
      ],
      [
        ['无异味且坚实：耐心拍照对照芽点', 'Firm with no odour: stay patient and track the bud', 'Soda e senza odore: attendi e fotografa la gemma'],
        '插穗坚实没动静时不必频繁折腾。从同一角度拍下芽点，等新叶持续展开、根系能稳住基质后再考虑移盆。',
        'If tissue stays firm and clean, wait rather than disturbing it. Photograph the bud from one angle and repot only after new leaves unfurl and roots anchor the mix.',
        'Se la talea è soda e sana, lascia tempo senza disturbarla. Fotografa la gemma dalla stessa angolazione e rinvasa solo a nuove foglie ben avviate.',
      ],
      [
        ['茎基发软透明：立即取出查健康节', 'Translucent soft base: inspect & recut above rot', 'Base molle o traslucida: controlla subito'],
        '立刻取出检查腐烂范围，仅当上方仍留有完全坚实且带完整节的茎段时，用清洁刀具重切后再单独重新培养。',
        'Remove and inspect right away. Recut with a clean blade only if a firm, undamaged node remains well above the softened tissue.',
        'Estrai subito la talea e controlla fin dove arriva il marcio. Ritaglia con lama pulita solo se sopra resta un nodo sano e sodo.',
      ],
    ],
  },

  'lighting-guide': {
    id: 'lighting-check',
    rule: 'lighting',
    title: [
      '这个摆放位置光照够吗，要挪位还是补光？',
      'Is this spot bright enough: stay, move or add a grow light?',
      'Questo punto ha abbastanza luce: resta, sposta o aggiungi una lampada?',
    ],
    intro: [
      '把视线降到叶片高度，早中晚各测一次手影与天空视野，再结合近期新叶变化判断。',
      'Lower your view to leaf height, compare hand shadows morning to afternoon and match recent leaf growth.',
      'Abbassati all’altezza delle foglie, confronta l’ombra della mano durante il giorno e osserva le foglie nuove.',
    ],
    link: {
      slug: 'large-plant-guide',
      hash: '',
      label: ['大盆植物怎样在房间试摆', 'Test-fit large plants in your room', 'Come posizionare piante grandi'],
    },
    ref: {
      url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/lighting-for-indoor-plants',
      label: 'University of Minnesota Extension · Lighting for indoor plants',
    },
    fields: [
      [
        ['叶片高度的白纸手影', 'Hand shadow at leaf height', 'Ombra della mano su carta'],
        ['手影轮廓清晰锐利（有直射光斑）', 'Sharp crisp shadow (direct sun patch)', 'Ombra netta e definita (sole diretto)'],
        ['手影边缘柔和模糊（明亮散射光）', 'Soft blurred shadow (bright indirect)', 'Ombra morbida e sfumata (luce diffusa)'],
        ['几乎看不清手影，偏暗', 'Faint or no shadow (dim)', 'Ombra quasi assente (scarsa)'],
      ],
      [
        ['位置与天空视野', 'Spot & sky view', 'Posizione e vista del cielo'],
        ['窗台或窗前开阔天空视野', 'Windowsill / wide open sky view', 'Davanzale o ampia vista del cielo'],
        ['窗侧架或平时拉着纱帘', 'Side shelf or behind a sheer curtain', 'Mensola laterale o dietro tenda leggera'],
        ['书柜下层、墙角或无窗室内深处', 'Deep shelf, corner or windowless spot', 'Ripiano interno, angolo o zona senza finestra'],
      ],
      [
        ['近两三片新叶反应', 'Last 2–3 new leaves', 'Ultime 2–3 foglie nuove'],
        ['首次选位，尚未摆放', 'Planning first placement', 'Prima collocazione'],
        ['越长越稀、总朝亮处倾斜拉长', 'Stretching toward light, smaller leaves', 'Pianta che si allunga verso la luce'],
        ['搬动后朝窗一面出现漂白干斑', 'Bleached dry patches facing the glass', 'Chiazze chiare e secche verso il vetro'],
      ],
    ],
    tips: [
      [
        ['强定向光：记录光斑时段与西晒热量', 'Strong directional sun: time the sunbeam & heat', 'Sole diretto: annota orari e calore'],
        '额外记下直射光斑开始和离开的时间（三次抽查不能直接相加当日照时长）。西窗注意午后高温，观叶植物需逐步适应。',
        'Note when direct sunbeams arrive and leave—spot checks are not total daily hours. Watch afternoon heat at west windows and introduce foliage plants gradually.',
        'Annota inizio e fine del raggio diretto e controlla il calore pomeridiano a ovest. Abitua gradualmente le piante da foglia.',
      ],
      [
        ['明亮散射光：适合多数观叶植物的稳妥起点', 'Bright indirect light: strong baseline for foliage', 'Luce diffusa: ottima base per le piante da foglia'],
        '绿萝、竹芋等多数观叶植物可先在此观察新叶。树叶落叶、换窗帘或换季后，记得在叶片高度重新测一次。',
        'A reliable zone for pothos, calathea and many houseplants. Re-check at leaf height when seasons, curtains or outdoor tree cover change.',
        'Posizione equilibrata per pothos, calathea e molte piante d’appartamento. Ripeti la verifica al cambio di stagione o di tende.',
      ],
      [
        ['自然光偏弱：先从叶高看天空再决定挪位', 'Low natural light: check sky view from leaf height', 'Luce naturale scarsa: verifica la vista del cielo'],
        '能看到开阔天空的北窗也可能比正对楼墙的南窗亮。若从叶高几乎看不到天空，先试着移出书柜或靠近窗侧。',
        'An open north window can beat a south window blocked by walls. If leaves barely see the sky, shift out of deep shelves or closer to the window.',
        'Una finestra aperta a nord può essere più luminosa di una a sud coperta da edifici. Se le foglie non vedono il cielo, avvicina il vaso alla finestra.',
      ],
      [
        ['无窗或深处补光：看距离下的 PPFD 与覆盖面', 'Grow light tip: check PPFD & footprint at distance', 'Lampada per piante: verifica PPFD e copertura'],
        '选灯别只看瓦数，先量叶冠宽度并核对厂家在具体高度下的中心/边缘 PPFD。用定时器保持规律明暗周期，保留夜间黑暗。',
        'Do not judge by watts alone—measure canopy width and check published PPFD and spread at hanging height. Use a timer so plants still get dark nights.',
        'Non guardare solo i watt: misura la chioma e controlla PPFD e area coperta alla distanza d’uso, impostando un timer con ore di buio notturno.',
      ],
      [
        ['徒长变稀：逐步移近亮处，对比后续新叶', 'Stretching: move closer to light & compare new leaves', 'Allungamento: avvicina alla luce e confronta'],
        '连续比较之后长出的两三片叶的大小与节间长度；若逐步变宽紧凑，说明新位置有效。',
        'Shift gradually nearer brighter light and compare the size and node spacing of the next two or three leaves to confirm improvement.',
        'Avvicina gradualmente la pianta alla luce e confronta dimensioni e internodi delle 2–3 foglie successive.',
      ],
      [
        ['向窗面晒斑：退回薄帘后，看新叶是否不再增斑', 'Bleached patches: pull behind a sheer curtain', 'Chiazze sbiancate: filtra con una tenda leggera'],
        '立刻移回纱帘后或略远离玻璃。已漂白的旧斑不会复绿，后续重点观察有没有新增损伤。',
        'Step back behind a sheer curtain right away. Existing bleached patches will not turn green again, so watch for fresh marks only.',
        'Ripristina una tenda leggera: le vecchie macchie non tornano verdi, ma verifica che non ne compaiano di nuove.',
      ],
    ],
  },

  'hydroponic-guide': {
    id: 'hydroponic-check',
    rule: 'hydroponic',
    title: [
      '水培瓶下一步：补水、洗瓶、加液还是转土？',
      'Hydroponic jar next step: top up, scrub, feed or pot in soil?',
      'Idrocoltura: rabboccare, lavare, concimare o passare in terra?',
    ],
    intro: [
      '按你的目标（短期水插、长期清水瓶养或营养液水培）与当前水质、根系状态决定处理顺序。',
      'Match your goal (rooting for soil, plain-water vase or nutrient system) with current water clarity and root state.',
      'Abbina l’obiettivo (talea per terra, vaso con acqua o soluzione nutritiva) a stato dell’acqua e radici.',
    ],
    link: {
      slug: 'propagation-guide',
      hash: '',
      label: ['核对插穗是否有完整茎节', 'Check stem nodes for cuttings', 'Verifica i nodi della talea'],
    },
    ref: {
      url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/small-scale-hydroponics',
      label: 'University of Minnesota Extension · Small-scale hydroponics',
    },
    fields: [
      [
        ['你的栽培目标', 'Your goal', 'Il tuo obiettivo'],
        ['短期水插，准备后续转土', 'Short-term water rooting to move to soil', 'Talea in acqua da trasferire in terra'],
        ['长期清水瓶养（如已生根富贵竹）', 'Long-term plain-water vase (e.g. lucky bamboo)', 'Vaso con acqua a lungo termine (es. dracaena)'],
        ['长期营养液水培系统', 'Long-term hydroponic nutrient system', 'Coltura a lungo termine con soluzione nutritiva'],
      ],
      [
        ['瓶内水质状况', 'Water condition', 'Stato dell’acqua'],
        ['水变少但依然清澈', 'Level dropped, water still clear', 'Livello calato ma acqua limpida'],
        ['瓶壁开始发绿长藻膜', 'Glass walls turning green with algae', 'Pareti del vetro che diventano verdi'],
        ['水浑浊发滑或有明显异味', 'Cloudy water with slime or sour odour', 'Acqua torbida o con cattivo odore'],
      ],
      [
        ['根系与容器空间', 'Roots & container fit', 'Radici e contenitore'],
        ['切口与根坚实，瓶内宽松', 'Firm roots/nodes with room to spare', 'Radici sode con spazio nel vaso'],
        ['已长出多条白色分枝根', 'Multiple branched white roots formed', 'Più radici bianche ramificate'],
        ['有发软脱皮根或根团挤满窄瓶口', 'Soft/slipping roots or tight narrow neck', 'Radici molli o strette nel collo del vaso'],
      ],
    ],
    tips: [
      [
        ['水少清澈：先看根再补到标线', 'Clear low water: inspect roots & top up to mark', 'Acqua limpida bassa: controlla radici e rabbocca'],
        '清水瓶先确认根系健康再补清水；营养液系统中蒸发与吸收不同步，切勿每次按蒸发量补加全量浓缩肥。',
        'Check roots before topping up plain water. In nutrient setups, evaporation outpaces uptake—never replace pure evaporation with full-strength concentrate every time.',
        'Controlla le radici prima di rabboccare. Con soluzione nutritiva non aggiungere sempre concime pieno per la sola evaporazione.',
      ],
      [
        ['瓶壁发绿：洗净容器并给瓶身套遮光套', 'Green walls: scrub jar & add a removable sleeve', 'Pareti verdi: lava il vaso e scherma il vetro'],
        '取出植株彻底刷洗瓶壁，给瓶身套上可拆卸的遮光套，上方叶片仍留在明亮散射光处，下次取套检查藻膜是否复发。',
        'Scrub the container clean and slip a removable opaque sleeve around the vessel while keeping leaves in bright light.',
        'Pulisci bene le pareti e copri il vetro con una guaina rimovibile lasciando le foglie alla luce diffusa.',
      ],
      [
        ['浑浊有异味：修除坏死组织，别靠加肥掩盖', 'Cloudy with odour: trim soft rot, never mask with feed', 'Torbida con odore: taglia il marcio, non concimare'],
        '分开检查根和茎基，剪去发软、脱皮或发臭部分，彻底洗瓶换清水；若整段茎已软烂则重新选健康材料。',
        'Inspect roots and stem base separately, remove soft or smelly tissue and wash the jar thoroughly. Start fresh if the stem itself has collapsed—fertiliser will not cure rot.',
        'Controlla radici e fusto, elimina i tessuti molli o maleodoranti e lava il vaso. Se il fusto è compromesso riparti da una talea sana senza aggiungere concime.',
      ],
      [
        ['分枝根已就绪：可转入小号有孔盆', 'Branched roots ready: transition to a small soil pot', 'Radici ramificate pronte: trasferisci in vaso piccolo'],
        '选刚好容下根团的有孔盆，先润湿基质、挖宽穴让新根自然垂下再回填。初期保持略润、避烈日，等新叶展开再转常规干湿节奏。',
        'Use a snug drainage pot with pre-moistened mix so new roots hang naturally. Keep lightly moist out of harsh sun until new leaves establish, then ease into normal watering.',
        'Usa un piccolo vaso con fori e terriccio già umido sistemando le radici senza piegarle. Mantieni leggermente umido al riparo dal sole forte finché spuntano foglie nuove.',
      ],
      [
        ['画好水位线与提醒线，根挤满时换宽口瓶', 'Mark two water lines & use a wide-mouth jar', 'Segna due linee d’acqua su un vaso a bocca larga'],
        '选伸得进瓶刷、能完整取出根团的宽口容器，标出正常水位线和提醒线；只让节或根接触水、摘掉水下叶片，根长长后更新标线。',
        'Pick a wide-mouth jar easy to brush and pull roots through. Mark both normal and refill lines, keep leaves out of water and redraw lines as roots grow.',
        'Scegli un contenitore a bocca larga facile da pulire, segna livello normale e minimo, tieni le foglie asciutte e aggiorna le linee con la crescita.',
      ],
      [
        ['长期水培需完整水培配方与根部供氧', 'Long-term hydroponics needs complete formula & oxygen', 'Serve una formula idroponica completa e ossigeno'],
        '清水无法长期提供全部养分。选明确标明水培专用的完整营养液，确认容器如何保证根部供氧，并按产品说明定期整瓶更换溶液。',
        'Plain water cannot supply complete nutrition indefinitely. Use a balanced hydroponic nutrient formula, ensure root oxygenation and replace the solution on schedule.',
        'La sola acqua non fornisce tutti i nutrienti nel tempo: usa una formula idroponica completa, garantisci ossigenazione alle radici e rinnova la soluzione periodicamente.',
      ],
    ],
  },

  'cactus-guide': {
    id: 'cactus-check',
    rule: 'cactus',
    title: [
      '仙人掌变尖、底褐或刚买回家，怎么处理？',
      'Cactus stretching, browning at the base or newly bought?',
      'Cactus allungato, base scura o appena acquistato: cosa fare?',
    ],
    intro: [
      '先按品种原生习性区分沙漠球类、柱状与附生型，再对照形态变化和盆内原土团。',
      'Separate desert globes, tall columns and forest cacti first, then match visible changes and hidden nursery soil.',
      'Distingui prima cactus sferici da deserto, colonnari ed epifiti, poi valuta forma e terriccio interno.',
    ],
    link: {
      slug: 'repotting-guide',
      hash: '#pot-fit',
      label: ['核对换盆尺寸与排水孔', 'Check pot fit and drainage', 'Verifica misura del vaso e drenaggio'],
    },
    ref: {
      url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/cacti-and-succulents',
      label: 'University of Minnesota Extension · Cacti and succulents',
    },
    fields: [
      [
        ['仙人掌形态类型', 'Cactus type', 'Tipo di cactus'],
        ['圆球沙漠型（如金琥）', 'Desert globe (e.g. golden barrel)', 'Sferico da deserto (es. Echinocactus)'],
        ['高大柱状（如量天尺）', 'Tall columnar (e.g. dragon bone)', 'Colonnare alto (es. Hylocereus)'],
        ['扁平茎节附生型（如蟹爪兰）', 'Flat-segmented forest type (holiday cactus)', 'Epifita a segmenti piatti (es. Schlumbergera)'],
      ],
      [
        ['当前观察到的变化', 'What changed', 'Cosa osservi ora'],
        ['刚入手或日常确认照料方向', 'Newly bought or routine check', 'Appena acquistato o controllo di routine'],
        ['顶部变细尖、色浅、刺座间距拉大', 'Top narrowing, pale & wide-spaced spines', 'Cima stretta, chiara e spine distanziate'],
        ['靠近土面的底部出现褐色', 'Browning near the soil line', 'Imbrunimento vicino al terriccio'],
      ],
      [
        ['盆器、铺面与日照变动', 'Pot, top-dressing & recent sun', 'Vaso, ghiaia e sole recente'],
        ['透气颗粒土、有排水孔且光照稳定', 'Gritty mix, drainage holes & steady light', 'Substrato drenante con fori e luce stabile'],
        ['铺满装饰砂或套在无孔瓷盆里', 'Decorative sand hiding peat or no-hole cachepot', 'Sabbia decorativa o coprivaso senza fori'],
        ['刚搬去强暴晒，朝阳面出现浅黄斑', 'Sudden harsh sun left pale yellow patches', 'Sole improvviso con chiazze giallastre'],
      ],
    ],
    tips: [
      [
        ['按原生习性区分，别用同一套管法', 'Match light & watering to cactus habitat', 'Adatta luce e acqua al tipo di cactus'],
        '金琥需逐步适应强光宽窗台；量天尺长枝重需稳固侧撑（自然微垂未必缺水）；蟹爪兰喜避午后烈日的明亮窗边，别按沙漠球长期断水。',
        'Give desert globes a bright sill, support heavy columnar stems (slight droop is not always thirst) and keep holiday cacti in bright filtered light with airy mix—not desert drought.',
        'Dai ai cactus da deserto un davanzale luminoso, sostieni i fusti colonnari pesanti e tieni la Schlumbergera in luce filtrata senza siccità prolungata.',
      ],
      [
        ['拨开装饰砂查中心泥炭，脱出无孔套盆再浇', 'Inspect under decorative sand & drain outside cachepots', 'Controlla sotto la sabbia decorativa e scola fuori'],
        '花店装饰砂下常藏着保水细泥炭，外圈干时中心仍可能湿。用手托盆底防扎刺，浇水时取出无孔套盆待彻底沥干再放回。',
        'Brush aside a corner of decorative sand to check for dense nursery peat—the core may stay wet while outer grit feels dry. Always remove from closed cachepots to drain.',
        'Sposta un angolo di sabbia decorativa per verificare se sotto c’è torba umida. Estrai sempre dal coprivaso chiuso per far scolare del tutto.',
      ],
      [
        ['球顶变细尖多为缺光徒长：拍照对照并逐步增光', 'Narrow pale top signals low light: brighten gradually', 'Cima stretta e chiara: aumenta gradualmente la luce'],
        '翻出旧照并放直尺对比：新增部分变窄、色浅、刺座拉开应改善光照。已拉长的段落很难变圆，重点保护后续新生长。',
        'Compare with a purchase photo next to a ruler. Narrow pale growth needs stronger light—stretched sections stay narrow, so focus on compact new growth.',
        'Confronta con una vecchia foto e un righello: la crescita stretta indica poca luce. Il tratto allungato resta tale, ma la nuova crescita migliorerà con più luce.',
      ],
      [
        ['区分木栓化与腐烂：拍下含土面的边界照', 'Separate dry corking from spreading rot', 'Distingui suberificazione secca da marciume'],
        '靠近土面若均匀硬实、干燥且长期稳定，常为木栓化；若短期向上扩展并伴凹陷、软化或异味，立刻隔离并脱盆查根。',
        'Even, firm, dry browning that stays stable is often corking. Fast upward spread with softness, sunken tissue or odour calls for immediate isolation and root inspection.',
        'Un imbrunimento duro, asciutto e fermo è spesso suberificazione. Se avanza in fretta ed è molle, infossato o maleodorante, isola subito e controlla le radici.',
      ],
      [
        ['暴晒晒斑靠浇水消不掉，先退回晨光过渡', 'Sunburn scars stay: step back to morning light', 'Scottature da sole: passa alla luce del mattino'],
        '刚从室内搬到强光处留下的浅黄晒斑无法靠多浇水恢复。先退回温和晨光逐步适应，确认不再出现新斑。',
        'Pale sunburn patches will not clear up with extra water. Acclimate with gentle morning light first and watch that no fresh marks appear.',
        'Le chiazze da sole improvviso non guariscono con più acqua: riabitua la pianta con luce mattutina morbida.',
      ],
      [
        ['结合冬温与生长期判断干湿，别套死日期', 'Judge drying by warmth & season, not a fixed calendar', 'Regola l’acqua in base a stagione e temperatura'],
        '仅在根团干透且植株处于生长期时浇透；冬季低温弱光下干得极慢，而温暖补光环境需另行检查盆重与中心干湿。',
        'Water thoroughly only when the core dries during active growth. Cool dim winters dry very slowly, whereas warm grow-lit shelves need separate checks.',
        'Bagna a fondo solo a substrato asciutto durante la crescita attiva; al fresco invernale asciuga molto lentamente, mentre al caldo con lampade va controllato a parte.',
      ],
    ],
  },

  'aquatic-plant-guide': {
    id: 'aquatic-check',
    rule: 'aquatic',
    title: [
      '小水缸养睡莲与铜钱草，水深和上盆怎么算？',
      'Bowl water lily & pennywort: depth, potting or few blooms?',
      'Ninfea in ciotola e idrocotile: profondità, vaso o pochi fiori?',
    ],
    intro: [
      '把尺子竖到缸底，从睡莲生长点而非空缸高度算水深，再结合容器、光照与季节调整。',
      'Measure water depth above the lily’s growing point (not empty bowl height), then check container, sun and season.',
      'Misura la profondità sopra il punto di crescita della ninfea (non l’altezza del contenitore vuoto), poi controlla luce e stagione.',
    ],
    link: {
      slug: 'lighting-guide',
      hash: '',
      label: ['记录水面真正晒到太阳的时段', 'Log direct sun hours on the water', 'Annota le ore di sole sull’acqua'],
    },
    ref: {
      url: 'https://www.rhs.org.uk/plants/waterlilies/growing-guide',
      label: 'RHS · Waterlilies growing guide',
    },
    fields: [
      [
        ['当前栽培对象或阶段', 'Plant or setup stage', 'Pianta o fase'],
        ['水缸种植篮小型睡莲', 'Dwarf water lily in a basket', 'Ninfea nana in cestello'],
        ['独立浅盆铜钱草', 'Shallow-water pennywort', 'Idrocotile (pennywort) in ciotola bassa'],
        ['准备给睡莲新上盆入水', 'Potting a water lily for submersion', 'Rinvaso della ninfea prima di immergerla'],
      ],
      [
        ['生长点上方实测水深', 'Measured depth above growing point', 'Profondità sopra il punto di crescita'],
        ['符合标签建议深度', 'Matches variety label depth', 'Conforme alla profondità consigliata'],
        ['太深，新浮叶始终伸不到水面', 'Too deep—new pads stay underwater', 'Troppo profonda, le foglie restano sott’acqua'],
        ['蒸发下降或暴雨后水位突变', 'Water level dropped or jumped after rain', 'Livello calato o salito dopo la pioggia'],
      ],
      [
        ['重点排查问题', 'Main question', 'Problema principale'],
        ['日常巡检与垫高换算', 'Routine check & raising height', 'Controllo di routine e spessore'],
        ['浮叶很多却很少开花', 'Many floating pads but few blooms', 'Molte foglie ma pochi fiori'],
        ['防浑水入缸或换季越冬准备', 'Prevent cloudy potting / winter care', 'Evitare acqua torbida / svernamento'],
      ],
    ],
    tips: [
      [
        ['从同一缸底量两次，算出种植篮垫高厘米数', 'Measure twice from the base to calculate spacer height', 'Misura due volte dal fondo per calcolare lo spessore'],
        '用水面高度减去种植篮内生长点高度，即为实际水深；超出标签建议值多少，就将种植篮稳固垫高相应厘米数并复测一次。',
        'Subtract the growing-point height from the water-surface height (both measured from the bowl floor). Raise the basket steadily by any excess and re-measure.',
        'Sottrai l’altezza del punto di crescita da quella del pelo dell’acqua (entrambe dal fondo) e solleva stabilmente il cestello della differenza.',
      ],
      [
        ['铜钱草用独立浅盆，别和睡莲混缸沉深水', 'Keep pennywort in a separate shallow pot', 'Tieni l’idrocotile in un contenitore basso separato'],
        '浅水植物切勿连叶沉入深缸；用独立浅盆限制匍匐茎蔓延，避免把睡莲水面盖住，晴天午后注意检查盘边是否露出干泥。',
        'Never submerge shallow-water foliage deeply. Grow pennywort in a separate shallow dish so runners cannot shade lilies, and check afternoon moisture at the rim.',
        'Non immergere in profondità le piante da acqua bassa: coltiva l’idrocotile in un vaso basso separato perché non copra la ninfea e controlla il livello nel pomeriggio.',
      ],
      [
        ['睡莲防浑水：用重质水生土、薄铺洗净石子慢入水', 'Avoid cloudy water: heavy aquatic soil & slow submersion', 'Acqua limpida: terriccio pesante e immersione lenta'],
        '避免轻质普通盆土浮散；网孔大先垫水生篮衬布，露出生长点后表面薄铺洗净小石子压土，先润湿篮内土再缓慢沉入水中。',
        'Use heavy aquatic soil rather than light potting mix, line coarse baskets, keep the growing point exposed, cap with rinsed gravel, pre-wet and lower slowly.',
        'Usa terra pesante per acquatiche, rivesti il cestello se ha maglie larghe, lascia scoperto il punto di crescita, copri con ghiaia lavata, bagna e immergi lentamente.',
      ],
      [
        ['新叶一直在水下：先浅放适应，再查叶柄是否被卡', 'Pads stuck underwater: start shallower & check snags', 'Foglie sott’acqua: inizia più in alto'],
        '核对实际水深并检查叶柄有无被篮沿或石子卡住。幼株可先将种植篮垫高浅放，等新浮叶顺利抵达并摊开后再逐步降低。',
        'Check whether petioles are snagged and re-check crown depth. Raise young lilies shallower until new pads reach and open on the surface, then lower gradually.',
        'Controlla che i piccioli non siano impigliati e riduci temporaneamente la profondità finché le nuove foglie si aprono bene in superficie.',
      ],
      [
        ['叶多花少：实测水面直晒时段与展开空间', 'Many pads, few flowers: log direct sun & spread room', 'Pochi fiori: verifica ore di sole diretto e spazio'],
        '记录水面真正晒到直射阳光的小时数（留意围栏和屋檐阴影），同时核对小水缸直径是否足够该品种成熟叶丛展开。',
        'Track true direct sunlight hours hitting the water surface (watch fences and eaves) and confirm the bowl width fits the cultivar’s mature pad spread.',
        'Annota quante ore di sole diretto colpiscono davvero lo specchio d’acqua (attento a ringhiere e tettoie) e verifica che il diametro basti alla varietà.',
      ],
      [
        ['缸内标正常水位线，雨后复测并按品种越冬', 'Mark waterline, re-measure after rain & plan winter', 'Segna il livello dell’acqua e prepara l’inverno'],
        '在缸内壁标出正常水位线，雨后水位突增及时复测并清理腐叶。换季前核对耐寒型还是热带型，小容器比地面池塘更容易整体受冻。',
        'Mark normal water depth inside the rim, re-measure after heavy rain and clear decaying pads. Check hardy vs tropical needs early—small bowls chill far faster than ground ponds.',
        'Segna il livello normale sulla parete interna, ricontrolla dopo la pioggia, togli le foglie marce e distingui varietà rustiche e tropicali (le ciotole piccole raffreddano prima).',
      ],
    ],
  },

  'top10-plants': {
    id: 'top10-check',
    rule: 'top10',
    title: [
      '十种常见绿植，哪一类更适合你家固定条件？',
      'Which of the 10 common houseplants fits your real room?',
      'Quale delle 10 piante comuni si adatta davvero a casa tua?',
    ],
    intro: [
      '先锁定家里最难改变的空间与照料条件，再在剩下的品种里挑喜欢的叶形。',
      'Lock in the room constraints you cannot change first, then choose from the plants that truly fit.',
      'Parti dai vincoli fissi della stanza, poi scegli tra le piante che possono crescerci bene.',
    ],
    link: {
      slug: 'lighting-guide',
      hash: '#lighting-check',
      label: ['先在家画一张光照地图', 'Map your window light first', 'Mappa prima la luce in casa'],
    },
    ref: {
      url: 'https://site.extension.uga.edu/lincoln/caring-for-houseplants/',
      label: 'UGA Extension · Caring for houseplants',
    },
    fields: [
      [
        ['准备摆放的空间类型', 'Available spot', 'Spazio disponibile'],
        ['明亮书架外沿或开放式高架', 'Bright shelf edge or open high rack', 'Bordo di libreria luminosa o ripiano alto'],
        ['有光的窄角落或靠墙地面', 'Lit narrow corner or wall-side floor', 'Angolo luminoso o pavimento vicino al muro'],
        ['光照充足的窗台或宽窗前', 'Sunny windowsill or wide bright window', 'Davanzale soleggiato o ampia finestra'],
      ],
      [
        ['平时照料节奏', 'Care routine', 'Ritmo di cura'],
        ['每周能检查表层土和盆重', 'Can check mix & pot weight weekly', 'Controllo settimanale di terra e peso'],
        ['常出差或更适合偏干节奏', 'Often away / prefer drier intervals', 'Spesso fuori casa / intervalli più asciutti'],
        ['只放得下一个水培玻璃瓶', 'Space for one water vase only', 'Spazio solo per un vaso in acqua'],
      ],
      [
        ['最常纠结的对比项', 'Common decision', 'Dubbio principale'],
        ['垂吊纠结绿萝还是常春藤', 'Trailing: pothos vs English ivy', 'Ricadenti: pothos o edera'],
        ['大叶纠结龟背竹还是天堂鸟', 'Large leaves: monstera vs bird of paradise', 'Foglie grandi: monstera o strelitzia'],
        ['刚买回家第一周怎么稳住', 'First-week arrival checklist', 'Controlli della prima settimana'],
      ],
    ],
    tips: [
      [
        ['明亮架位：绿萝省心，常春藤更挑凉爽通风', 'Shelf edge: pothos beats ivy above warm heaters', 'Mensola: pothos più semplice dell’edera'],
        '普通较温暖客厅优先选绿萝（留意垂藤别挡柜门）或开放高架上的吊兰；常春藤需明亮凉爽窗边并定期翻看叶背查螨，切勿挂在冬季暖气上方。',
        'In warm living rooms, pothos (watching cabinet doors) or spider plant on an open top shelf are easier. Choose English ivy only for cool bright windows with regular mite checks.',
        'In salotti caldi scegli pothos o clorofito su ripiani aperti; scegli l’edera solo per finestre fresche e luminose con controlli regolari contro gli acari.',
      ],
      [
        ['窄角地面：虎皮兰或龙血树，留意深盆干得慢', 'Narrow floor: snake plant or dracaena (watch deep pots)', 'Angolo stretto: sansevieria o dracena'],
        '有光的窄角可优先考虑虎皮兰（深层干透再浇，防高套盆藏水）或巴西铁树（大盆干得慢）。先量好内盆提离套盆与倒水的高度。',
        'Try a snake plant (let mix dry deeply and empty tall cachepots) or dracaena (large pots dry slowly). Confirm vertical clearance to lift inner pots and tip a watering can.',
        'Prova sansevieria (lascia asciugare a fondo svuotando il coprivaso) o dracena. Verifica lo spazio sopra il vaso per sollevare e annaffiare comodamente.',
      ],
      [
        ['宽亮窗前：逐步适应光照，预留大叶展幅', 'Bright window: acclimate sun & measure leaf span', 'Finestra luminosa: abitua al sole e misura l’ingombro'],
        '强光窗台可试桃蛋等多肉（注意雨季避雨通风）；宽亮窗前可考虑琴叶榕（位置需稳定）或天堂鸟（确认长叶不挡走道）。',
        'Sunny sills suit succulents like Pachyphytum (with rain cover). Wide bright windows suit steady fiddle-leaf figs or bird of paradise if paths stay clear.',
        'I davanzali assolati vanno bene per le succulente al riparo dalla pioggia; davanti a grandi finestre scegli ficus lyrata stabile o strelitzia se il passaggio resta libero.',
      ],
      [
        ['水培瓶位：选已生根富贵竹与宽口易刷瓶', 'Vase spot: rooted lucky bamboo in a washable jar', 'Solo vaso in acqua: dracaena in contenitore lavabile'],
        '避开烈日直晒，选方便伸入瓶刷的宽口瓶而非细颈瓶，根露出水面或水变浑时及时处理。',
        'Place out of harsh direct sun in a wide-mouth bottle a brush can clean—avoid narrow necks, and refresh whenever water clouds or roots sit exposed.',
        'Evita il sole diretto e scegli un vaso a bocca larga facile da pulire, controllando livello dell’acqua e limpidezza.',
      ],
      [
        ['大叶对比：地上贴胶带试走道再二选一', 'Monstera vs bird of paradise: tape the walkway first', 'Monstera vs strelitzia: segna il passaggio a terra'],
        '天堂鸟长叶柄会把叶片送到盆外很远；龟背竹可沿支架向上但仍需横向光面。两边都放不下时，可用小盆绿萝沿窄架向上牵引。',
        'Tape walkway boundaries on the floor. Bird of paradise pushes leaves far past the pot rim; monstera climbs a pole yet still needs spread. If neither fits, train pothos on a slim rack.',
        'Segna il passaggio con del nastro: la strelitzia si allarga molto, la monstera sale sul tutore ma richiede spazio. Se nessuna entra, guida un pothos su un supporto stretto.',
      ],
      [
        ['到家第一周：拆装饰膜、拍照隔离、先留原盆', 'Week 1: unwrap film, photograph, isolate & keep pot', 'Prima settimana: togli involucri, fotografa e osserva'],
        '先拆掉不透水装饰膜，拍下整株、盆底和已有斑点并与旧株分放；对比盆重和朝窗叶，只要叶片稳定、干湿正常就先留原盆。',
        'Remove waterproof wraps, photograph the plant, base and existing marks, isolate from older plants and keep the original pot while weight cycles normally.',
        'Togli eventuali pellicole impermeabili, fotografa pianta e segni esistenti, isola dai vasi vecchi e mantieni il vaso originale se asciuga bene.',
      ],
    ],
  },

  'article-detail': {
    id: 'starter-check',
    rule: 'starter',
    title: [
      '选第一盆室内植物：你家这个位置该买哪一种？',
      'Buying your first houseplant: which starter fits your spot?',
      'Prima pianta da interno: quale scegliere per il tuo spazio?',
    ],
    intro: [
      '别只看“新手友好”标签，先站到预定摆放点核对自然光、空间和每周照料习惯。',
      'Look past “beginner-friendly” tags—match your real window light, space and weekly routine first.',
      'Oltre all’etichetta “facile”, verifica prima luce reale, spazio disponibile e tempo per le cure.',
    ],
    link: {
      slug: 'top10-plants',
      hash: '#top10-check',
      label: ['对照十种常见绿植维护表', 'Compare 10 starter houseplants', 'Confronta 10 piante facili'],
    },
    ref: {
      url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/lighting-for-indoor-plants',
      label: 'University of Minnesota Extension · Indoor plant light',
    },
    fields: [
      [
        ['白天不开灯时的光线', 'Daylight with lamps off', 'Luce diurna a lampade spente'],
        ['不开灯很难看清纸上的字', 'Hard to read text without lamps', 'Difficile leggere senza accendere la luce'],
        ['靠窗明亮，下午无烈日直晒', 'Bright near window, no harsh afternoon sun', 'Luminoso vicino alla finestra, senza sole forte'],
        ['阳台或窗台有长时间直射光', 'Balcony or sill with long direct sun', 'Balcone o davanzale con molte ore di sole'],
      ],
      [
        ['可放花盆的空间', 'Spot size', 'Spazio per il vaso'],
        ['地面窄角，可向上生长', 'Narrow floor spot with upward height', 'Angolo stretto con spazio in altezza'],
        ['靠窗书架边缘或开放式架顶', 'Window shelf edge or open shelf top', 'Bordo di scaffale o ripiano aperto'],
        ['只放得下一个水培玻璃瓶', 'Only room for a glass vase', 'Spazio solo per un vaso in vetro'],
      ],
      [
        ['日常习惯与当前阶段', 'Routine or stage', 'Abitudini o fase'],
        ['常在家，方便取盆倒余水', 'Home often, easy to lift and drain', 'Spesso a casa, facile spostare e scolare'],
        ['经常出门一周左右', 'Away for about a week at a time', 'Spesso fuori casa per una settimana'],
        ['准备到花店做最终挑选', 'Ready to inspect plants at the shop', 'Pronto a scegliere la pianta in vivaio'],
      ],
    ],
    tips: [
      [
        ['自然光过暗：先挪近窗边或计划补光，再买花', 'Too dim: move nearer a window or add a grow light first', 'Troppo buio: sposta vicino alla finestra o aggiungi luce'],
        '白天不开灯看不清字的位置，连耐阴植物也难以长期维持。先调近窗口或备好定时植物灯，比反复换品种更省心。',
        'If you cannot read comfortably by daylight alone, even tolerant plants decline. Shift closer to a window or plan a grow light before buying.',
        'Se di giorno fatichi a leggere senza luce artificiale, anche le piante resistenti soffrono. Avvicinati alla finestra o prevedi una lampada prima dell’acquisto.',
      ],
      [
        ['明亮又常出差：优先试虎皮兰（选易单手提的内盆）', 'Bright & busy: start with a snake plant in a liftable pot', 'Luminoso e spesso fuori: inizia con una sansevieria'],
        '选带排水孔、能单手从深套盆里提出的内盆方便倒余水；出差回来先摸土，别把离家天数直接换算成浇水量。',
        'Pick a snake plant in a drained inner pot you can lift easily out of its cachepot. Check soil on return rather than watering by calendar days.',
        'Scegli una sansevieria con vaso interno drenante facile da sollevare; al rientro controlla sempre la terra prima di bagnare.',
      ],
      [
        ['靠窗书架柔光：绿萝（防挡抽屉）或开放架顶吊兰', 'Bright shelf: pothos or open-top spider plant', 'Mensola luminosa: pothos o clorofito su ripiano aperto'],
        '用绳子模拟绿萝垂藤避免挡住抽屉；吊兰叶向四周伸展，别塞进窄格子，放在便于取下检查的开放架顶。',
        'Test pothos vine length with string so drawers stay clear, or place a spider plant on an open top shelf where tips will not get pinched.',
        'Controlla che i tralci del pothos non blocchino cassetti o metti un clorofito su un ripiano aperto per non schiacciare le punte.',
      ],
      [
        ['玻璃瓶位：已生根水培富贵竹（能接受定期洗瓶再选）', 'Glass vase: rooted lucky bamboo if you will clean it', 'Vaso in vetro: dracaena in acqua se puoi lavare il vaso'],
        '选透明、伸得进瓶刷的容器。水培不是“免打理”，定期观察水质和清洗瓶壁才能长期稳定。',
        'Choose a clear container a bottle brush reaches easily. Water culture still needs regular glass cleaning and water checks.',
        'Scegli un contenitore trasparente facile da lavare: l’idrocoltura richiede comunque pulizie periodiche del vetro e controlli dell’acqua.',
      ],
      [
        ['长时段直射光：可试金琥，避开衣袖擦碰处', 'Long direct sun: golden barrel cactus away from paths', 'Molto sole diretto: cactus sferico lontano dai passaggi'],
        '从遮阴花店买回后先用温和晨光逐步适应，确认位置不会被衣袖扫到；若是背阴书桌请直接划掉。',
        'Place away from brushing sleeves and acclimate shop-shaded plants via morning sun first. Skip cacti for shady desks.',
        'Mettilo dove non urti vestiti o passaggi e abitualo prima alla luce del mattino; evitalo su scrivanie in ombra.',
      ],
      [
        ['到店三步筛查 + 第一周写两条干湿记录', 'In-store 3-point check + two week-1 moisture notes', 'Controllo in vivaio in 3 passi + diario prima settimana'],
        '翻看两三片叶背/叶柄查虫与黏液、看排水孔有无积水异味、拍品种标签量盆径；回家隔离并在第一周记下盆变轻的天数。',
        'Inspect 2–3 leaf undersides for pests or sap, check drain holes for soggy smell, photograph the label and log two moisture checks during week one.',
        'Controlla il retro di 2–3 foglie per parassiti, verifica assenza di ristagni maleodoranti sul fondo, fotografa il cartellino e annota due controlli nella prima settimana.',
      ],
    ],
  },

  'araceae-guide': {
    id: 'araceae-check',
    rule: 'araceae',
    title: [
      '绿萝、龟背竹和蔓绿绒上架牵引，绑哪里不伤新叶？',
      'Staking pothos, monstera or philodendron: where to tie?',
      'Tutori per pothos, monstera o filodendro: dove legare?',
    ],
    intro: [
      '从盆土向上分清主茎、节和会转动的叶柄，再按品种形态与新叶变化决定绑法。',
      'Separate the main stem and nodes from moving petioles first, then match species habit and new leaf checks.',
      'Distingui fusto principale e nodi dai piccioli mobili, poi scegli il supporto adatto alla specie.',
    ],
    link: {
      slug: 'propagation-guide',
      hash: '#propagation-check',
      label: ['顺便看如何从茎节扦插', 'Check how to propagate from nodes', 'Verifica come propagare dai nodi'],
    },
    ref: {
      url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/propagating-monstera-deliciosa',
      label: 'University of Minnesota Extension · Monstera & aroids',
    },
    fields: [
      [
        ['观察对象', 'Plant type', 'Pianta'],
        ['绿萝（多条垂藤）', 'Pothos (multiple vines)', 'Pothos (più tralci)'],
        ['龟背竹（粗主茎带气生根）', 'Monstera (thick stem & aerial roots)', 'Monstera (fusto robusto con radici aeree)'],
        ['蔓绿绒（攀缘型或直立丛生型）', 'Philodendron (climbing or upright)', 'Filodendro (rampicante o eretto)'],
      ],
      [
        ['支架与绑带现状', 'Stake & tie setup', 'Tutore e legature'],
        ['准备首次加支架绑枝', 'Adding a stake for the first time', 'Prima installazione del tutore'],
        ['绑带往上只连着一片叶，或夹住新芽', 'Tie holds only one petiole or pinches a shoot', 'Legatura su un solo picciolo o che schiaccia un germoglio'],
        ['盆内已挤满根，或老茎已变硬弯曲', 'Pot packed with roots or stiff bent old stem', 'Vaso pieno di radici o fusto vecchio rigido'],
      ],
      [
        ['上架后的新叶表现', 'New leaves after staking', 'Nuove foglie dopo il tutore'],
        ['新叶正常舒展', 'New leaves unfurling normally', 'Nuove foglie che si aprono bene'],
        ['上架后新叶仍然偏小、节间拉长', 'Leaves stay small & internodes stretch', 'Foglie piccole con internodi lunghi'],
        ['新叶卡在叶鞘里展不开', 'New leaf stuck unfurling in sheath', 'Nuova foglia bloccata nella guaina'],
      ],
    ],
    tips: [
      [
        ['按三种株型分别引导，别强拉丛生品种', 'Match staking style to species habit', 'Adatta il supporto alla forma della pianta'],
        '绿萝可挑几条柔软新藤引上架、其余自然垂下；龟背竹支架放气生根一侧；蔓绿绒先分清有明显节间的攀缘型还是无需立柱的直立丛生型。',
        'Guide a few soft pothos vines while others trail; stake monstera behind aerial roots; check whether a philodendron climbs (distinct nodes) or grows upright without a pole.',
        'Guida pochi tralci giovani di pothos; metti il tutore dietro le radici aeree della monstera; verifica se il filodendro è rampicante o a portamento eretto.',
      ],
      [
        ['立刻解开绑在叶柄上的绳子，改用宽软带八字绑主茎', 'Untie petioles—loop soft figure-8 ties on the stem only', 'Slega i piccioli e fissa solo il fusto principale'],
        '顺绑带往上若只连着一片叶就绑错了。用宽软带绕过两节之间的主茎与立柱交叉成松松的八字，留出芽点与会转向光的叶柄。',
        'If tracing upward from a tie leads to only one leaf, untie it. Use a soft wide strap in a loose figure-8 around the stem internode and pole, keeping petioles and buds free.',
        'Se sopra la legatura c’è una sola foglia, scioglila subito. Lega con una fascetta morbida a otto solo il fusto principale, lasciando liberi piccioli e gemme.',
      ],
      [
        ['勿硬扳弯曲老茎；根满先用盆外支撑', 'Do not force bent stems; use exterior support if pot is full', 'Non forzare fusti vecchi; usa supporto esterno se il vaso è pieno'],
        '从柔软新生段逐步引导，老茎已硬弯切忌一次扳直；盆内挤满根先用盆外支撑，换盆时再安稳固立柱，硬气生根不要强弯。',
        'Guide flexible new growth rather than bending woody old stems. If roots crowd the pot, brace from outside until repotting, and never snap stiff aerial roots.',
        'Guida solo i nuovi tratti morbidi senza piegare a forza i fusti rigidi. Se il vaso è pieno di radici usa un sostegno esterno fino al rinvaso.',
      ],
      [
        ['轻推盆边验稳固，茎变粗及时松绑', 'Test stability & loosen straps as stems thicken', 'Verifica la stabilità e allenta le fascette'],
        '绑完轻推盆边确认支架不会带着根团晃动；新叶展开后复查绑带是否压住芽点，主茎变粗后及时放松。',
        'Nudge the pot rim to make sure the stake does not rock the roots, check buds once new leaves open and loosen ties as stems thicken.',
        'Muovi leggermente il vaso per verificare che il tutore sia fermo e allenta le legature man mano che il fusto si ingrossa.',
      ],
      [
        ['旧叶不会变大：标记当天新叶，优先排查光照', 'Old leaves stay the same—track new ones & check light', 'Le vecchie foglie non cambiano: verifica la luce'],
        '标记上架当天最年轻成熟叶作基准。后续若新叶变小、节间拉长先查光照；尺寸稳定而暂未开孔则继续观察成熟度。',
        'Mark the youngest mature leaf on staking day. Shrinking new leaves with stretched nodes point to low light; steady size means it simply needs time to mature.',
        'Segna la foglia matura più giovane come riferimento. Se le nuove restano piccole con internodi lunghi controlla la luce prima di altro.',
      ],
      [
        ['切勿手撕卷叶：查叶鞘、盆土干湿与叶背虫害', 'Never tear stuck leaves—check sheath, mix & pests', 'Non aprire a mano le foglie bloccate'],
        '新叶展不开时先检查叶鞘、基质是否过干/过湿以及叶背有无虫害，强行撕开极易拉裂嫩叶。',
        'Inspect the sheath, soil moisture and leaf undersides for pests when a leaf stalls—peeling a rolled leaf by hand usually tears delicate tissue.',
        'Controlla guaina, umidità del terriccio e retro delle foglie per eventuali parassiti: aprire a mano una foglia arrotolata la danneggia facilmente.',
      ],
    ],
  },

  'bulb-flower-guide': {
    id: 'bulb-check',
    rule: 'bulb',
    title: [
      '室内球根怎么倒排花期、上盆和处理短芽？',
      'Indoor flower bulbs: timing, potting or short shoots?',
      'Bulbi in casa: tempi di fioritura, vaso o germogli corti?',
    ],
    intro: [
      '先核对包装上的低温处理说明，再按容器类型与当前出芽进度安排时间。',
      'Check the chilling line on the bulb label first, then match vessel type and current shoot progress.',
      'Verifica sull’etichetta se il bulbo è già raffreddato, poi abbina contenitore e stato del germoglio.',
    ],
    link: {
      slug: 'hydroponic-guide',
      hash: '#hydroponic-check',
      label: ['查看水培标水线与洗瓶方法', 'Check water-line & jar care', 'Come segnare il livello in acqua'],
    },
    ref: {
      url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-bulbs-indoors',
      label: 'University of Minnesota Extension · Growing bulbs indoors',
    },
    fields: [
      [
        ['种球类型与低温状态', 'Bulb type & chilling status', 'Tipo di bulbo e freddo'],
        ['未冷处理的耐寒春花球根（风信子/郁金香/洋水仙）', 'Unchilled hardy bulb (hyacinth/tulip/daffodil)', 'Bulbo rustico non raffreddato (giacinto/tulipano/narciso)'],
        ['包装标注“已完成冷处理”', 'Labelled pre-chilled', 'Etichettato come già raffreddato'],
        ['纸白水仙等无需长冷处理品种', 'Paperwhite narcissus (no long chill needed)', 'Narciso paperwhite (senza lungo freddo)'],
      ],
      [
        ['栽培方式或花期目标', 'Container or bloom goal', 'Contenitore o obiettivo'],
        ['风信子水培球根瓶', 'Hyacinth glass vase', 'Vaso in vetro per giacinto'],
        ['有孔花盆土培促成', 'Drained pot in potting mix', 'Vaso con fori in terriccio'],
        ['希望节日当天准确见花', 'Need blooms on an exact holiday', 'Serve la fioritura in una data precisa'],
      ],
      [
        ['当前阶段', 'Current stage', 'Fase attuale'],
        ['正准备倒排日期上盆', 'Planning planting date', 'Pianificazione della messa a dimora'],
        ['快到日期但芽还很短', 'Target date close, shoots still short', 'Data vicina ma germoglio ancora corto'],
        ['花刚凋谢，考虑能否留球', 'Blooms faded—can I keep the bulb?', 'Fine fioritura: conservare il bulbo?'],
      ],
    ],
    tips: [
      [
        ['倒排公式：目标日往前数“冷凉生根周数 + 明亮催花周数”', 'Count back cool-rooting weeks + indoor forcing weeks', 'Conta a ritroso settimane di freddo + forzatura'],
        '按包装说明把冷凉生根周数与移入亮处催花周数相加（例如 12 + 3 = 15 周）再倒推上盆日。挑手感坚实、底盘完整无软陷的种球。',
        'Add the label’s cool rooting weeks and indoor warm forcing weeks (e.g. 12 + 3 = 15 weeks) and count back from your target date. Pick firm bulbs with intact basal plates.',
        'Somma le settimane di radicazione al fresco e quelle alla luce (es. 12 + 3 = 15) e conta a ritroso dalla data scelta. Scegli bulbi sodi e integri alla base.',
      ],
      [
        ['预冷球与纸白水仙切勿机械照搬 12 周冷藏', 'Pre-chilled & paperwhite bulbs follow different clocks', 'Bulbi pre-raffreddati e paperwhite hanno tempi diversi'],
        '标注“已完成冷处理”的球先问清是否仍需冷凉生根，勿机械再冷藏 12 周；纸白水仙无需耐寒球那样的长冷处理，但要预留长叶支撑。',
        'Ask whether pre-chilled bulbs still need cool rooting rather than repeating 12 cold weeks. Paperwhites skip long chilling—just plan tall-leaf support.',
        'Chiedi se i bulbi pre-raffreddati devono ancora radicare al fresco senza ripetere 12 settimane; i paperwhite non richiedono lungo freddo ma vanno sostenuti.',
      ],
      [
        ['水培水面勿泡球体，土培按室内促成深度略润不积水', 'Hover water below basal plate; keep soil lightly moist', 'Acqua appena sotto la base; terra appena umida'],
        '球根瓶窄口托住球体，水面贴近底盘但不浸泡球体，生根后画线补水不越线；土培选有孔盆并按室内促成说明定埋深，避免积水。',
        'In a bulb glass, keep water just under—never soaking—the bulb base and mark the waterline. In drained pots use indoor forcing depth, keeping mix lightly moist.',
        'Nel vaso in vetro l’acqua sfiora la base senza immergere il bulbo; in terra usa un vaso drenante alla profondità da forzatura interna evitando ristagni.',
      ],
      [
        ['节日精准见花：同批分两小盆错峰移入室内', 'Exact holiday blooms: stagger two small pots', 'Data esatta: dividi in due vasi sfalsati'],
        '把同批种球分两小盆错开一周移入室内，提高命中率；只有一盆且时间紧时，直接选购已有饱满花芽的盆栽更易掌控进度。',
        'Split bulbs into two small pots brought indoors a week apart, or buy a single potted bulb already showing tight flower buds.',
        'Dividi i bulbi in due vasetti portati in casa a una settimana di distanza, oppure acquista un vaso già con boccioli visibili.',
      ],
      [
        ['芽短别急着烤暖气：先核查根系与低温时长', 'Short shoots: check roots & chill log before warming', 'Germogli corti: controlla radici e freddo prima del caldo'],
        '只有叶尖冒出而根系不足时，放暖气旁会适得其反。确认达到品种冷凉要求且根已长好后，再逐步移到明亮凉爽处。',
        'Do not force short shoots beside a hot radiator if roots are sparse. Once chilling requirements and roots are ready, move gradually to a bright cool spot.',
        'Non mettere il vaso sul termosifone se le radici sono scarse: completato il freddo, sposta gradualmente in un punto luminoso e fresco.',
      ],
      [
        ['花谢剪残花留绿叶，但室内促成球次年未必复花', 'Snip spent blooms, keep green leaves (rebloom varies)', 'Taglia i fiori appassiti e lascia le foglie verdi'],
        '剪去残花后保留绿叶继续见光直至自然枯黄，以回流养分；注意经室内促成的种球次年未必还能在室内稳定复花。',
        'Remove faded flowers and keep green foliage in light until it yellows naturally, noting forced bulbs may not reliably rebloom indoors next year.',
        'Elimina i fiori sfioriti lasciando le foglie alla luce finché ingialliscono; i bulbi forzati in casa non sempre rifioriscono bene l’anno seguente.',
      ],
    ],
  },

  'large-plant-guide': {
    id: 'large-check',
    rule: 'large',
    title: [
      '客厅买大盆绿植，放得下、受光够、浇水方便吗？',
      'Buying a large floor plant: fit, canopy light & watering check',
      'Pianta grande da pavimento: spazio, luce in alto e annaffiatura',
    ],
    intro: [
      '付款前先用纸板和绳子模拟真实叶冠宽度，再站到叶冠高度看窗、演练一次空壶浇水。',
      'Mock up pot base and true canopy spread before buying, check window height from crown level and rehearse watering.',
      'Simula ingombro della chioma prima dell’acquisto, controlla la luce all’altezza delle foglie e prova il percorso con l’annaffiatoio.',
    ],
    link: {
      slug: 'fiddle-leaf-fig-care',
      hash: '#fiddle-check',
      label: ['大盆琴叶榕搬回家掉叶排查', 'Check fiddle-leaf fig drop after moving', 'Ficus lyrata: caduta foglie dopo lo spostamento'],
    },
    ref: {
      url: 'https://site.extension.uga.edu/lincoln/caring-for-houseplants/',
      label: 'UGA Extension · Large indoor plants',
    },
    fields: [
      [
        ['叶冠展开宽度与通道余量', 'Canopy spread vs walkway gap', 'Larghezza chioma e spazio passaggio'],
        ['通道宽敞，开门拉帘不蹭叶', 'Plenty of clearance for doors & curtains', 'Passaggio ampio senza sfregare le foglie'],
        ['间隙偏紧（如 90 cm 间隙放 80 cm 叶冠）', 'Tight gap (e.g. 80 cm canopy in 90 cm space)', 'Spazio stretto (es. chioma 80 cm in 90 cm)'],
        ['在花店还绑着束叶绳没量自然宽度', 'Still tied in florist sleeve—spread unmeasured', 'Ancora legata in vivaio, larghezza non misurata'],
      ],
      [
        ['叶冠高度与窗框视野', 'Canopy height vs window top', 'Altezza chioma rispetto alla finestra'],
        ['大部分叶冠都在窗框受光范围内', 'Most of the canopy sits inside window height', 'Gran parte della chioma è all’altezza del vetro'],
        ['大半叶冠高出窗框顶部', 'Upper canopy rises above the window frame', 'Parte alta della chioma sopra il telaio'],
        ['摆在落地窗旁墙角，上方有挑檐或侧墙', 'Corner beside a floor window with overhang/wall', 'Angolo accanto a portafinestra con tettoia/muro'],
      ],
      [
        ['浇水排水与搬运阶段', 'Watering access & arrival', 'Accesso per bagnare e trasporto'],
        ['提壶绕叶顺手，托盘方便倒余水', 'Easy watering reach & removable saucer', 'Facile da bagnare con sottovaso accessibile'],
        ['深重套盆难以搬动排余水', 'Heavy deep cachepot—hard to drain runoff', 'Coprivaso profondo difficile da svuotare'],
        ['刚搬进门，准备做第一天留档', 'Just brought home—doing day-1 baseline', 'Appena portata a casa (primo giorno)'],
      ],
    ],
    tips: [
      [
        ['用纸板比盆底、用绳子比叶冠，避开每天蹭叶的窄道', 'Mock up full canopy spread—not just pot diameter', 'Simula la chioma intera, non solo il vaso'],
        '盆径 32 cm 但叶冠 80 cm 放进 90 cm 间隙，两侧合计只剩 10 cm。试着开门、拉窗帘、过沙发边；偏窄通道优先改选更窄株形（避开横伸的天堂鸟或硬叶尖荷兰铁）。',
        'A 32 cm pot can carry an 80 cm canopy—leaving barely 5 cm per side in a 90 cm gap. Test doors and curtains with string, and choose upright growers for tight spaces.',
        'Un vaso da 32 cm può avere una chioma di 80 cm: prova porte e tende con uno spago e scegli forme slanciate nei passaggi stretti.',
      ],
      [
        ['付款前请店员松开束叶绳实测，并量电梯门与家门最窄处', 'Unwrap sleeve in-store & check doors/elevators first', 'Fai sciogliere la pianta e misura porte e ascensore'],
        '花店高挑屋顶容易让人低估尺寸。松开包装量自然展开宽度和盆底到最高叶尖高度，同时核对电梯门、转角和入户门宽度。',
        'High shop ceilings make big trees look compact. Unwrap to measure true width and height, and check lift doors, tight hallway turns and entry doors.',
        'I soffitti alti dei vivai ingannano: misura larghezza naturale e altezza dopo aver tolto l’involucro e controlla porte e scale di casa.',
      ],
      [
        ['叶冠高出窗框：换矮一档植株或降低盆架更有效', 'Canopy above window top: lower the stand or choose shorter', 'Chioma sopra la finestra: abbassa il supporto'],
        '高出窗框顶部的叶片往往晒不到有效天空光。降低盆架或选矮一点的规格，通常比继续往玻璃边挪更有用。',
        'Foliage rising above the window header receives far less sky light. Lowering the stand or picking a shorter specimen helps more than nudging closer to the glass.',
        'Le foglie sopra il telaio ricevono molta meno luce: abbassare il supporto o scegliere un esemplare più basso aiuta più che avvicinarlo al vetro.',
      ],
      [
        ['把手机举到叶冠高度看窗，排查挑檐和侧墙阴影', 'Check sky view from canopy height for hidden shadows', 'Verifica la vista del cielo dall’altezza della chioma'],
        '落地窗旁的墙角未必明亮。站到叶冠高度朝窗外看，确认上方挑檐与侧墙不会把大部分天空遮掉。',
        'Corners next to floor-to-ceiling glass can still sit in deep shadow. Hold a phone at crown level facing the window to see how much open sky is visible.',
        'Gli angoli vicino a una portafinestra possono essere in ombra: guarda verso l’esterno dall’altezza della chioma per valutare balconi o muri.',
      ],
      [
        ['付款前空壶演练浇水，确保能抽盘或吸出套盆余水', 'Rehearse watering & plan how runoff will be emptied', 'Prova il percorso con l’annaffiatoio e gestisci lo scolo'],
        '大盆浇透极难搬动。拿空壶走一遍确认壶嘴能绕过叶丛，并预留可抽出的接水盘或从外盆底部吸出积水的空间（尤其发财树等深套盆）。',
        'Heavy wet pots are hard to move. Walk the route with an empty can so the spout clears foliage, and use a slide-out saucer or room to siphon standing water from deep cachepots.',
        'I vasi grandi bagnati pesano molto: assicurati di arrivare facilmente al terriccio e di poter svuotare il sottovaso o aspirare i ristagni dal coprivaso.',
      ],
      [
        ['进门当天拍下已有裂叶与土面高度作对照', 'Photograph arrival splits & soil level on day one', 'Fotografa tagli e livello del terriccio il primo giorno'],
        '搬运极易留下细微裂痕。进门当天拍下现有破损、叶背和土面高度，之后就能分清运输旧伤与家庭环境新问题。',
        'Photograph existing leaf tears, spots and soil level on delivery day so transit scuffs are never confused with new care issues later.',
        'Fotografa subito eventuali strappi, macchie e altezza del terriccio per distinguere i danni da trasporto da nuovi problemi.',
      ],
    ],
  },
};

export function careCheck(id, i) {
  const spec = specs[id];
  if (!spec) return '';
  const t = (...values) => values[i];
  const prefix = ['', 'en-', 'it-'][i];
  const selects = spec.fields
    .map(
      ([label, ...options]) =>
        '<label>' +
        label[i] +
        '<select required><option value="">' +
        t('请选择', 'Choose', 'Scegli') +
        '</option>' +
        options.map((v, j) => '<option value="' + j + '">' + v[i] + '</option>').join('') +
        '</select></label>'
    )
    .join('');
  const guideHref = prefix + spec.link.slug + '.html' + spec.link.hash;
  const paragraphs = spec.tips
    .map(([heading, ...copy]) => '<p><strong>' + heading[i] + ' · </strong>' + copy[i] + '</p>')
    .join('');
  return (
    '<section class="kit care-decision" id="' +
    spec.id +
    '" data-decision="' +
    spec.rule +
    '"><h2>' +
    spec.title[i] +
    '</h2><p>' +
    spec.intro[i] +
    ' <a href="' +
    guideHref +
    '">' +
    spec.link.label[i] +
    '</a></p><form hidden>' +
    selects +
    '<button type="submit">' +
    t('查看下一步', 'Show next step', 'Vedi cosa fare') +
    '</button></form><div aria-live="polite">' +
    paragraphs +
    '</div><small>' +
    t('养护参考', 'Care reference', 'Fonte') +
    ' · <a href="' +
    spec.ref.url +
    '">' +
    spec.ref.label +
    '</a></small></section><script defer src="js/care-check.js"></script>'
  );
}

const checkLabels = {
  'snake-soft': ['虎皮兰叶片发软', 'Soft snake plant leaves', 'Sansevieria con foglie molli'],
  'succulent-collapse': ['多肉基部变软倒伏', 'Succulent collapsing at the base', 'Pianta grassa molle e afflosciata'],
  'orchid-buds': ['兰花花苞未开就掉', 'Orchid buds dropping before opening', 'Orchidea che perde i boccioli'],
  'fiddle-leaf-fig-care': ['琴叶榕掉叶', 'Fiddle leaf fig dropping leaves', 'Ficus lyrata che perde le foglie'],
  'calathea-care': ['竹芋卷叶', 'Calathea leaves curling inward', 'Calathea con foglie arrotolate'],
  'soil-crust': ['盆土表面有白色结晶', 'White crust on potting soil', 'Crosta bianca sul terriccio'],
  'water-cloudy': ['水培水变浑浊', 'Cloudy water around roots', 'Acqua torbida intorno alle radici'],
  'bathroom-light': ['浴室光照够不够', 'Is the bathroom bright enough?', 'C’è abbastanza luce in bagno?'],
  'monstera-support': ['龟背竹倾斜怎么支撑', 'Supporting a leaning monstera', 'Come sostenere una Monstera inclinata'],
  'travel-water': ['出门前怎么安排浇水', 'Watering houseplants during vacations', 'Come annaffiare le piante in vacanza'],
  'leaf-specks': ['叶片小白点查叶螨还是蓟马', 'Tiny white leaf specks: mites or thrips?', 'Puntini bianchi: acari o tripidi?'],
  'phalaenopsis-care': ['蝴蝶兰花谢后留梗还是养根', 'Orchid care after blooms fade', 'Orchidea sfiorita: stelo o radici?'],
  'succulent-summer': ['多肉连雨放晴怎么度夏', 'Succulents after rain and sudden sun', 'Succulente dopo pioggia e sole'],
  'fern-care-guide': ['室内蕨类焦边或下垂排查', 'Fern fronds crisping or drooping', 'Felce con bordi secchi o fronde cadenti'],
  'air-plant-guide': ['空气凤梨怎么补水和晾干', 'Air plant watering and drying', 'Come bagnare e asciugare la tillandsia'],
  'propagation-guide': ['扦插还是分株繁殖判断', 'Propagating by cuttings or division', 'Propagazione per talea o divisione'],
  'lighting-guide': ['室内窗边光照与补光评估', 'Checking indoor window light', 'Valutare la luce naturale in casa'],
  'hydroponic-guide': ['水培瓶补水洗瓶还是转土', 'Managing a hydroponic jar or transition', 'Gestire una pianta in idrocoltura'],
  'cactus-guide': ['仙人掌徒长底褐与养护区分', 'Cactus stretching, browning & types', 'Cactus allungati, base scura e cure'],
  'aquatic-plant-guide': ['小水缸睡莲水深与上盆', 'Bowl water lily depth & potting', 'Profondità e rinvaso della ninfea'],
  'top10-plants': ['十种常见绿植怎么按空间选', 'Choosing among 10 common houseplants', 'Scegliere tra 10 piante comuni'],
  'article-detail': ['新手选第一盆室内植物', 'Picking your very first houseplant', 'Scegliere la prima pianta in casa'],
  'araceae-guide': ['绿萝龟背竹蔓绿绒怎么绑架', 'Staking pothos, monstera & philodendron', 'Tutori per pothos, monstera e filodendro'],
  'bulb-flower-guide': ['室内球根倒排花期与上盆', 'Forcing indoor bulbs & timing blooms', 'Forzatura dei bulbi e tempi di fioritura'],
  'large-plant-guide': ['客厅大盆绿植空间与受光试摆', 'Test-fitting a large floor plant', 'Posizionare una pianta grande in casa'],
};

export function checkEntries(i, url) {
  const pothos = ['绿萝黄叶今天要浇水吗', 'Should I water my potted pothos today?', 'Devo annaffiare il pothos oggi?'][i];
  return [
    { slug: 'pothos-yellow', anchor: 'pothos-check', title: pothos, url: url('pothos-yellow') + '#pothos-check' },
    ...Object.entries(checkLabels).map(([slug, labels]) => ({
      slug,
      anchor: specs[slug].id,
      title: labels[i],
      url: url(slug) + '#' + specs[slug].id,
    })),
  ];
}

export function checkDirectory(i, url) {
  const title = ['按问题选择养护工具', 'Choose a check by problem', 'Scegli una verifica per problema'][i];
  const links = checkEntries(i, url).map((item) => '<li><a href="' + item.url + '">' + item.title + '</a></li>');
  return '<details id="care-checks"><summary>' + title + ' (' + links.length + ')</summary><ul>' + links.join('') + '</ul></details>';
}
