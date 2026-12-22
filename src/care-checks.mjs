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
        '立即倒空托盘积水、撤离淋雨或闷热区域，加强空气流动。未确认扩散停止前不要再浇水或喷雾。',
        'Empty saucers, move out of rain or humid corners and boost airflow immediately. Hold off all watering and misting until spread clearly stops.',
        'Svuota i sottovasi, sposta la pianta al riparo dalla pioggia e migliora la ventilazione. Non annaffiare né nebulizzare finché il danno non si ferma.',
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
        '刚淋雨的肥厚多肉对突增光热敏感，放晴第一天先避开午后直晒、只留温和晨光，之后几天再逐步拉长光照。',
        'Plump rain-soaked succulents burn easily on day one of bright sun. Offer gentle morning light first and increase exposure over several days.',
        'Dopo la pioggia evita il sole forte del pomeriggio: lascia solo luce mattutina delicata e aumenta gradualmente nei giorni seguenti.',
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
};

export function checkDirectory(i, url) {
  const title = ['按问题选择养护工具', 'Choose a check by problem', 'Scegli una verifica per problema'][i];
  const links = Object.entries(checkLabels).map(([slug, labels]) =>
    '<li><a href="' + url(slug) + '#' + specs[slug].id + '">' + labels[i] + '</a></li>');
  return '<details id="care-checks"><summary>' + title + ' (' + links.length + ')</summary><ul>' + links.join('') + '</ul></details>';
}
