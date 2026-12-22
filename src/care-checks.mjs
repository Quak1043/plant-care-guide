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
