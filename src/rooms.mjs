import { petSafetyNote } from './hubs.mjs';

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function roomsFaqs(i) {
  const rows = [
    [
      '卧室放室内植物，晚上会和人抢氧气、导致缺氧吗？',
      '完全不会！虽然植物夜间会进行微弱呼吸作用释放少量二氧化碳，但一盆常规室内植物一整夜释放的 CO₂ 量甚至不到同屋一位成年人呼吸量的 1%，绝不会造成缺氧或头晕。卧室真正需要注意的其实是冬季暖气片附近的干热风、窗帘拉上后的光线不足，以及有宠物时避开有毒植物。',
      'Is it safe to keep houseplants in a bedroom, or do they steal oxygen at night?',
      'Completely safe. While plants respire slightly after dark, a normal potted houseplant emits less than 1% of the CO₂ breathed out by a sleeping human—nowhere near enough to affect air quality. The real bedroom factors are winter radiator dryness, curtained daylight, and ASPCA pet safety if cats sleep on your bed.',
      'Tenere piante in camera da letto fa male o toglie ossigeno di notte?',
      'È del tutto sicuro. Anche se di notte le piante respirano leggermente, una pianta da vaso produce meno dell’1% della CO₂ emessa da una persona che dorme. Le vere attenzioni in camera riguardano invece i termosifoni accesi, le tende chiuse di giorno e la sicurezza per cani e gatti.',
    ],
    [
      '没有窗户的暗卫生间能直接养蕨类或绿萝吗？',
      '没有任何植物能在完全无自然光且不开专业植物补光灯的黑卫生间里长期存活！洗澡带来的湿度确实讨喜，但光合作用需要真实光能。无窗卫生间只有两种可行方案：① 加一盏定时 8–10 小时的全光谱 LED 补光灯；② 准备两盆耐阴植物（如一叶兰、袖珍椰子或绿萝），每 1–2 周轮换到亮窗台“充电”。',
      'Can ferns or pothos survive in a windowless bathroom just because it is humid?',
      'No plant survives indefinitely on shower steam alone without light energy. For a windowless bathroom, you have two realistic options: add a small full-spectrum LED grow bulb on an 8–10 hour timer, or rotate two low-light pots (cast iron plant, parlour palm, or pothos) to a bright room every 1–2 weeks.',
      'Felci o pothos sopravvivono in un bagno senza finestra solo grazie all’umidità?',
      'Nessuna pianta vive a lungo senza luce: il vapore della doccia non sostituisce la fotosintesi. In un bagno cieco hai due scelte: aggiungere una piccola lampada LED da coltivazione con timer (8–10 ore) oppure alternare due piante da poca luce con una stanza luminosa ogni 1–2 settimane.',
    ],
    [
      '光线偏暗的北窗或走廊，且家里养猫养狗，有哪些安全又耐阴的植物？',
      '全站 50 种植物中，最硬核的「真耐阴 + ASPCA 猫狗无毒」组合是一叶兰（Aspidistra elatior）与袖珍椰子（Chamaedorea elegans）；如果房间还有柔和散射光，还可以选吊兰、豹纹竹芋、孔雀竹芋、镜面草和发财树。虎皮兰与金钱树虽耐阴但对猫狗有毒，养宠家庭建议跳过。',
      'What are the best low-light indoor plants that are also safe for cats and dogs?',
      'Cast iron plant (Aspidistra elatior) and parlour palm (Chamaedorea elegans) are the top ASPCA-confirmed non-toxic choices for dim north windows and hallways. Where medium indirect light reaches, spider plant, prayer plant, peacock calathea, Pilea, and money tree also shine safely around pets.',
      'Quali sono le migliori piante per poca luce sicure per cani e gatti?',
      'Aspidistra (Aspidistra elatior) e palma della fortuna (Chamaedorea elegans) sono le scelte migliori non tossiche ASPCA per corridoi o finestre a nord. Con luce diffusa media funzionano benissimo anche falangio, maranta, calatea pavone, Pilea e pachira.',
    ],
    [
      '办公室工位吹空调、周末两天没人管，选哪种桌面植物最不容易死？',
      '优先选既耐低湿空调风、又能轻松撑过 7–14 天不浇水的紧凑或中型品种：若无宠物顾虑，金钱树、虎皮兰、绿萝和心叶蔓绿绒几乎零失败；若希望桌面小巧精致或宠物友好，袖珍椰子、一叶兰、玉露、吊兰和球兰都非常耐受长假断水。',
      'Which office desk plants handle dry AC air and long weekends without watering?',
      'Choose compact or medium plants tolerant of dry HVAC air and 10–21 day gaps: ZZ plant, snake plant, pothos, and heartleaf philodendron thrive effortlessly, while parlour palm, cast iron plant, Haworthia, spider plant, and hoya offer strong pet-safe desk alternatives.',
      'Quali piante da scrivania resistono ad aria condizionata e weekend senza acqua?',
      'Scegli specie compatte resistenti all’aria secca e a pause di 10–21 giorni: Zamioculcas, sansevieria, pothos e filodendro scandente sono quasi indistruttibili, mentre palma della fortuna, aspidistra, Haworthia, falangio e hoya sono ottime opzioni sicure.',
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function roomsFaqJsonLd(i, canonical) {
  const items = roomsFaqs(i);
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

export function renderRoomsHub(i, url, t, plants, name, lightText) {
  const rooms = [
    {
      id: 'bedroom',
      label: t('卧室（柔和光 · 省心静养）', 'Bedroom (calm, low-fuss & night-safe)', 'Camera da letto (facili e tranquille)'),
      short: t('卧室', 'Bedroom', 'Camera da letto'),
      badge: t('夜间无缺氧风险', 'Night-safe · Calm care', 'Sicure anche di notte'),
      climate: t(
        '多数卧室白天常拉半帘、冬季夜间开暖气偏干。首选耐偏弱至中等散射光、不招小黑飞且不需频繁喷水的耐旱观叶或紧凑品种；单盆夜间 CO₂ 释放微乎其微，放心摆放。',
        'Bedrooms often have drawn blinds part of the day and dry radiator air at night. Favour low-to-medium light, tidy drought-tolerant plants that never invite fungus gnats—plants emit negligible CO₂ overnight.',
        'Le camere hanno spesso tende tirate e aria secca notturna da termosifoni. Scegli piante ordinate da luce bassa-media che non richiedono terriccio sempre fradicio.'
      ),
      avoid: t(
        '避坑：别把喜大水或浓烈花香的植物紧贴床头或暖气片，潮湿泥炭土容易招小黑飞，干热风会让薄叶竹芋迅速焦边。',
        'Avoid placing constantly wet peat pots or strong-scented blooms right over a hot radiator—wet soil attracts gnats and radiator drafts crisp thin leaves fast.',
        'Evita vasi sempre zuppi o piante da alta umidità sopra i termosifoni: il terriccio bagnato attira moscerini e il calore secca subito le foglie.'
      ),
      bestLights: ['low', 'indirect'],
      preferSizes: ['compact', 'medium'],
      preferDrought: ['high', 'medium'],
      preferHumidity: ['low', 'medium'],
      picks: ['plant-cast-iron-plant', 'plant-parlor-palm', 'plant-snake', 'plant-zz', 'plant-pothos', 'plant-heartleaf-philodendron', 'plant-spider', 'plant-peace-lily', 'plant-pilea', 'plant-phalaenopsis'],
    },
    {
      id: 'living',
      label: t('客厅（明亮散射光 · 视觉主角）', 'Living room (bright corners & statement pots)', 'Soggiorno (angoli luminosi e piante scenografiche)'),
      short: t('客厅', 'Living room', 'Soggiorno'),
      badge: t('空间开阔 · 主角绿植', 'Statement foliage & palms', 'Grandi piante e focal point'),
      climate: t(
        '客厅拥有全屋最宽敞的采光面与层高，非常适合用高大落地绿植或裂叶观叶打造视觉焦点，同时沙发旁高柜适合摆放垂吊藤本。注意留出过道宽度并避开空调直吹口。',
        'Living rooms offer the widest windows and ceiling height—ideal for statement floor trees, split-leaf aroids, and trailing shelves. Leave clear walkway space and keep canopies out of direct AC or heater blasts.',
        'Il soggiorno offre le finestre più ampie e lo spazio per grandi piante da pavimento, aracee scultoree e tralci ricadenti. Lascia spazio di passaggio e evita getti di aria condizionata.'
      ),
      avoid: t(
        '避坑：别在客厅最深处的暗墙角摆琴叶榕、天堂鸟或散尾葵——大型观叶离亮窗超过 2.5 米后会迅速徒长、底叶大片黄落。',
        'Avoid tucking sun-hungry floor trees like fiddle-leaf fig or bird of paradise more than 2.5 m into a dark corner—they shed lower leaves rapidly.',
        'Non mettere grandi piante esigenti come Ficus lyrata o Strelitzia in angoli bui a oltre 2,5 m dalla finestra: perderanno rapidamente le foglie basali.'
      ),
      bestLights: ['indirect', 'bright'],
      preferSizes: ['floor', 'medium'],
      preferDrought: ['medium', 'high'],
      preferHumidity: ['medium', 'low', 'high'],
      picks: ['plant-monstera', 'plant-fortune', 'plant-areca-palm', 'plant-rubber-plant', 'plant-fiddle', 'plant-bird-of-paradise', 'plant-dracaena', 'plant-pothos', 'plant-anthurium', 'plant-cast-iron-plant'],
    },
    {
      id: 'bathroom',
      label: t('卫生间（有窗高湿 · 沐浴蒸汽）', 'Bathroom (windowed humidity boost)', 'Bagno (con finestra e umidità naturale)'),
      short: t('卫生间', 'Bathroom', 'Bagno'),
      badge: t('高湿优势 · 需有窗或补光', 'Humid boost · Needs light', 'Alta umidità · Serve luce'),
      climate: t(
        '带磨砂窗或采光窗的卫生间天然自带 55%–75% 沐浴高湿，是蕨类、竹芋、豹纹竹芋、白掌和空气凤梨的天堂！若卫生间完全无窗，请务必配 LED 植物补光灯定时 8–10 小时。',
        'A windowed bathroom delivers natural 55–75% humidity bursts that ferns, calatheas, prayer plants, peace lilies, and air plants love. If windowless, pair with an 8–10 hour LED grow bulb.',
        'Un bagno con finestra offre picchi naturali del 55–75% di umidità perfetti per felci, calatee, maranta, spatifillo e Tillandsia. Se è cieco, aggiungi una lampada LED con timer.'
      ),
      avoid: t(
        '避坑：切忌把沙漠仙人掌、生石花、玉树或佛珠放进潮湿暗卫生间——高湿弱光会让多肉几周内黑腐化水。',
        'Avoid desert cacti, Lithops, jade, or string of pearls in humid dim bathrooms—excess humidity plus weak light rots succulents within weeks.',
        'Evita cactus desertici, Lithops, giada o pianta del rosario in bagni umidi e bui: l’umidità costante fa marcire rapidamente le succulente.'
      ),
      bestLights: ['low', 'indirect'],
      preferSizes: ['compact', 'medium'],
      preferDrought: ['low', 'medium'],
      preferHumidity: ['high', 'medium'],
      picks: ['plant-fern', 'plant-prayer-plant', 'plant-peacock-calathea', 'plant-peace-lily', 'plant-tillandsia', 'plant-moss', 'plant-pothos', 'plant-heartleaf-philodendron', 'plant-parlor-palm', 'plant-lucky-bamboo'],
    },
    {
      id: 'office',
      label: t('书房与办公桌（桌面紧凑 · 空调耐旱）', 'Home office & desk (compact & AC-proof)', 'Studio e scrivania (compatte e resistenti)'),
      short: t('书房 / 办公桌', 'Office & desk', 'Studio / scrivania'),
      badge: t('省心耐出差 · 不占桌面', 'Low fuss · Travel-friendly', 'Zero stress · Resistenti'),
      climate: t(
        '办公桌面空间有限、空调或暖气常开且经常遇到周末或 1 周出差无人浇水。优先选紧凑或规整中型、耐干燥且干透再浇的“省心主力”。',
        'Desks have tight footprints, steady HVAC airflow, and unattended weekends or business trips. Choose neat compact or upright medium plants that shrug off dry air and missed waterings.',
        'Le scrivanie hanno poco spazio, aria condizionata e pause nei weekend o viaggi. Scegli piante compatte e ordinate che sopportano aria secca e annaffiature rade.'
      ),
      avoid: t(
        '避坑：别在电脑主机热风口或高湿滴水的玻璃碗旁边摆喜湿易蔫植物，不仅容易三天枯萎，浇水溢出也有损电子设备。',
        'Avoid placing thirsty ferns beside hot laptop exhausts or unlined saucers near electronics—they wilt fast and invite accidental water spills.',
        'Non mettere piante molto assetate accanto al calore del computer o senza sottovaso sicuro vicino ai dispositivi elettronici.'
      ),
      bestLights: ['low', 'indirect'],
      preferSizes: ['compact', 'medium'],
      preferDrought: ['high', 'medium'],
      preferHumidity: ['low', 'medium'],
      picks: ['plant-zz', 'plant-parlor-palm', 'plant-cast-iron-plant', 'plant-snake', 'plant-pilea', 'plant-watermelon-peperomia', 'plant-haworthia', 'plant-pothos', 'plant-spider', 'plant-lucky-bamboo'],
    },
    {
      id: 'kitchen',
      label: t('厨房与明亮窗台（充足光照 · 紧凑多肉/开花）', 'Kitchen & sunny sill (bright sills & trailing)', 'Cucina e davanzale luminoso (luce intensa)'),
      short: t('厨房 / 亮窗台', 'Kitchen & sunny sill', 'Cucina / davanzale'),
      badge: t('明亮向阳 · 紧凑耐晒', 'Bright sill · Compact winners', 'Davanzale luminoso'),
      climate: t(
        '厨房水槽窗台或朝东/朝南亮窗台通常光线极佳，非常适合喜光紧凑多肉、垂吊心叶藤、玉树、球兰、镜面草和吊兰；摆在远离灶台油烟和烤箱热浪的一侧长势最好。',
        'Bright east or south kitchen windowsills are prime real estate for sun-loving succulents, jade, string of hearts, hoya, Pilea, and spider plants—just keep pots clear of stove grease and oven heat.',
        'I davanzali luminosi a est o sud sono perfetti per succulente, albero di giada, collana di cuori, hoya, Pilea e falangio, lontano però da fornelli e vapori grassi.'
      ),
      avoid: t(
        '避坑：切勿摆在燃气灶 60 cm 内或高频开关的冷热风口正下方，油烟会糊住叶片气孔导致发黄窒息。',
        'Keep pots at least 60 cm away from gas burners and frying grease—oil mist coats leaf pores and causes rapid decline.',
        'Tieni i vasi ad almeno 60 cm dai fornelli: i vapori oleosi ostruiscono gli stomi delle foglie.'
      ),
      bestLights: ['bright', 'indirect'],
      preferSizes: ['compact', 'medium'],
      preferDrought: ['high', 'medium'],
      preferHumidity: ['low', 'medium'],
      picks: ['plant-pilea', 'plant-spider', 'plant-jade', 'plant-string-of-hearts', 'plant-hoya', 'plant-aloe', 'plant-christmas-cactus', 'plant-succulent', 'plant-haworthia', 'plant-pothos'],
    },
    {
      id: 'hallway',
      label: t('北窗与暗走廊（真耐阴考验 · 弱光王者）', 'Dim hallway & north room (true low-light champs)', 'Corridoio e stanza a nord (campioni di poca luce)'),
      short: t('北窗 / 暗走廊', 'Dim hallway / north room', 'Corridoio / nord'),
      badge: t('严格筛选真耐阴', 'Strict low-light filter', 'Solo vere piante da ombra'),
      climate: t(
        '朝北房间、门厅走廊或距窗 2–3 米的弱光角落对植物最残酷：光能稀少意味着耗水极慢、施肥需求几乎为零。必须严格选真耐阴品种，且把浇水间隔拉长到亮窗的 1.5–2 倍！',
        'North windows, entryways, and spots 2–3 m from glass test every plant. Low light slows water use dramatically—stick strictly to true low-light champs and water 1.5–2× less often than on a bright sill.',
        'Finestre a nord e corridoi mettono alla prova ogni specie: con poca luce la pianta consuma pochissima acqua. Scegli solo veri campioni da ombra e dirada molto le annaffiature.'
      ),
      avoid: t(
        '避坑：别在暗走廊里按“每周一次”勤浇水，也绝不要买喜阳多肉、仙人掌、琴叶榕或茉莉，否则 1 个月内必徒长烂根。',
        'Never water hallway plants on a weekly habit and skip succulents, cacti, jasmine, or fiddle-leaf figs—they stretch and rot within a month.',
        'Non annaffiare mai a settimana fissa in corridoio ed evita succulente, cactus, gelsomino o Ficus lyrata.'
      ),
      bestLights: ['low'],
      preferSizes: ['medium', 'compact', 'floor'],
      preferDrought: ['high', 'medium'],
      preferHumidity: ['low', 'medium'],
      picks: ['plant-cast-iron-plant', 'plant-parlor-palm', 'plant-snake', 'plant-zz', 'plant-pothos', 'plant-heartleaf-philodendron', 'plant-peace-lily', 'plant-evergreen', 'plant-lucky-bamboo', 'plant-moss'],
    },
  ];

  const plantData = plants.map((p) => ({
    id: p.id,
    name: name(p.id),
    latin: p.nameLa,
    url: url(p.id),
    waterUrl: `${url('watering-calc')}?plant=${p.id}`,
    light: { 耐阴: 'low', 散射光: 'indirect', 强光: 'bright' }[p.light] || 'indirect',
    lightLabel: lightText(p),
    easy: p.difficulty === '新手',
    pet: p.traits?.pet || 'caution',
    petNote: petSafetyNote(p, i),
    drought: p.traits?.drought || 'medium',
    humidity: p.traits?.humidity || 'medium',
    size: p.traits?.size || 'medium',
  }));

  const payload = {
    rooms,
    plants: plantData,
    labels: {
      petLabels: {
        safe: t('猫狗安全 (ASPCA)', 'Pet-safe (ASPCA)', 'Sicura animali (ASPCA)'),
        caution: t('需核对 / 防刺', 'Check / spines', 'Verifica / spine'),
        toxic: t('对猫狗有毒', 'Toxic to pets', 'Tossica per animali'),
      },
      climateTitle: t('该房间微气候与选植重点', 'Room microclimate & placement rule', 'Microclima della stanza e posizionamento'),
      avoidTitle: t('该房间最易翻车避坑', 'What to avoid in this room', 'Errori da evitare in questa stanza'),
      matchesTitle: t('最适合该房间的精选推荐（共匹配 {n} 种）', 'Top houseplants for this room ({n} matched)', 'Migliori piante per questa stanza ({n} trovate)'),
      emptyNote: t('当前组合筛选条件较严格（例如“暗走廊 + 仅猫狗安全 + 极耐旱”仅剩极少数品种）。建议放宽照料难度或加一盏小型 LED 补光灯！', 'Very strict filter combination—loosen the care filter or pair this spot with a small full-spectrum LED grow light.', 'Filtri molto restrittivi: amplia il criterio di cura oppure aggiungi una piccola lampada LED.'),
      compareCta: t('双株对比前 2 名：{a} vs {b}', 'Compare top 2: {a} vs {b}', 'Confronta le prime 2: {a} vs {b}'),
      profileLink: t('养护档案', 'Care profile', 'Scheda'),
      waterLink: t('浇水周期', 'Watering', 'Acqua'),
      statusFmt: t('{room} · 匹配 {n} 种适配植物（{filter}）', '{room} · {n} matching plants ({filter})', '{room} · {n} piante adatte ({filter})'),
      filterAll: t('全部 50 种', 'All 50 species', 'Tutte le 50 specie'),
      filterSafe: t('仅 19 种 ASPCA 猫狗安全', '19 ASPCA pet-safe only', 'Solo 19 sicure ASPCA'),
      copied: t('已复制当前房间选植方案链接', 'Room plant guide link copied', 'Link guida stanza copiato'),
      pngSaved: t('已导出 4:5 房间选植卡（PNG）', 'Saved 4:5 Room Plant Card (PNG)', 'Scheda stanza PNG 4:5 salvata'),
      pngEyebrow: t('绿植养护指南 · 按房间选植规划卡', 'PLANT CARE GUIDE · ROOM PLANT PLANNER', 'GUIDA ALLE PIANTE · GUIDA PER STANZA'),
      pngFooter: t('plant-care-guide.xyz/rooms.html · 50 种植物免费匹配', 'plant-care-guide.xyz/en-rooms.html · 50 species · Free', 'plant-care-guide.xyz/it-rooms.html · 50 specie'),
      topPickTag: t('首选推荐', 'Top pick', 'Scelta top'),
      easyTag: t('新手友好', 'Beginner', 'Facile'),
    },
  };

  const roomOpts = rooms.map((r, idx) => `<option value="${r.id}"${idx === 0 ? ' selected' : ''}>${esc(r.label)}</option>`).join('');
  const byId = new Map(plantData.map((p) => [p.id, p]));
  const tableRows = rooms
    .map((r) => {
      const topNames = r.picks
        .slice(0, 4)
        .map((id) => byId.get(id)?.name)
        .filter(Boolean)
        .join(' · ');
      const safeNames = r.picks
        .map((id) => byId.get(id))
        .filter((p) => p && p.pet === 'safe')
        .slice(0, 3)
        .map((p) => p.name)
        .join(' · ');
      return `<tr><th scope="row">${esc(r.short)}</th><td>${esc(topNames)}</td><td>${esc(safeNames || '—')}</td><td>${esc(r.badge)}</td></tr>`;
    })
    .join('\n');

  const faqs = roomsFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '卧室、客厅、带窗卫生间、书房办公桌、厨房亮窗台还是朝北暗走廊？不同房间的光线、空调暖气与湿度天差地别。选定房间并按需勾选「仅看猫狗安全（19 种 ASPCA 无毒）」与新手/耐旱条件，从全站 50 种植物里精准筛出放得稳、养得活的清单。',
      'Bedroom, living room, humid bathroom, office desk, bright kitchen sill, or dim north hallway? Pick your room and toggle ASPCA cat & dog safety (19 confirmed non-toxic species) or low-maintenance care to match the best fits from all 50 houseplants.',
      'Camera da letto, soggiorno, bagno umido, scrivania, davanzale di cucina o corridoio a nord? Scegli la stanza e filtra per sicurezza cani/gatti ASPCA (19 specie sicure) o bassa manutenzione tra tutte le 50 piante.'
    )
  )}</p>
<form id="rm-form" class="wl-controls" aria-label="${esc(t('按房间微气候与宠物安全筛选适合的室内植物', 'Filter houseplants by room microclimate and pet safety', 'Filtra piante da interno per stanza e sicurezza animali'))}">
  <div class="wl-grid-inputs">
    <label for="rm-room">${esc(t('1. 选择摆放房间（6 大居家空间）', '1. Choose your room (6 home spaces)', '1. Scegli la stanza (6 ambienti)'))}
      <select id="rm-room">${roomOpts}</select>
    </label>
    <label for="rm-pet">${esc(t('2. 猫狗宠物安全要求', '2. Cat & dog pet safety', '2. Sicurezza cani e gatti'))}
      <select id="rm-pet">
        <option value="all" selected>${esc(t('不限（展示全部 50 种适配品种）', 'Any (show all 50 matching species)', 'Tutte (mostra tutte le 50 specie)'))}</option>
        <option value="safe">${esc(t('仅看 19 种 ASPCA 猫狗无毒品种', 'ASPCA non-toxic only (19 safe species)', 'Solo 19 specie non tossiche ASPCA'))}</option>
      </select>
    </label>
    <label for="rm-care">${esc(t('3. 照料习惯筛选', '3. Care level preference', '3. Preferenza di cura'))}
      <select id="rm-care">
        <option value="all" selected>${esc(t('不限难度与浇水频率', 'All care levels', 'Tutti i livelli'))}</option>
        <option value="easy">${esc(t('仅看新手友好型', 'Beginner-friendly only', 'Solo piante facili'))}</option>
        <option value="drought">${esc(t('仅看极耐旱 / 出差省心型', 'Drought-tolerant / travel-friendly only', 'Solo resistenti alla siccità'))}</option>
      </select>
    </label>
  </div>
  <div class="wl-actions">
    <output id="rm-status" aria-live="polite">${esc(
      t('切换上方房间与筛选条件，实时匹配最适配的室内植物清单。', 'Pick a room and filters above to rank the best matching houseplants.', 'Scegli stanza e filtri sopra per ottenere la lista delle piante ideali.')
    )}</output>
    <div class="wl-action-btns">
      <button type="button" id="rm-copy" class="pet-swap-btn">${esc(t('复制房间方案链接', 'Copy room guide link', 'Copia link'))}</button>
      <button type="button" id="rm-png" class="pet-swap-btn">${esc(t('保存 4:5 房间选植卡 (PNG)', 'Save 4:5 card (PNG)', 'Salva scheda PNG'))}</button>
      <button type="button" class="pet-swap-btn" data-print-sheet="1">${esc(t('打印房间清单', 'Print sheet', 'Stampa scheda'))}</button>
      <button type="button" id="rm-reset" class="clear-query" hidden>${esc(t('恢复默认', 'Reset', 'Ripristina'))}</button>
    </div>
    <span id="rm-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section id="rm-result" class="cal-spotlight" data-room="bedroom" aria-live="polite">
  <h2>${esc(rooms[0].label)}</h2>
  <p>${esc(rooms[0].climate)}</p>
</section>
<section class="hub-section" id="rm-table-section">
  <h2>${esc(t('全屋 6 大空间最佳室内植物与宠物安全速查总表', 'Best houseplants by room: 6-space quick reference', 'Migliori piante per ogni stanza: tabella comparativa'))}</h2>
  <div class="table-scroll">
    <table class="cal-table rm-table">
      <thead>
        <tr>
          <th scope="col">${esc(t('居家空间', 'Room', 'Stanza'))}</th>
          <th scope="col">${esc(t('综合首选代表', 'Top overall picks', 'Migliori scelte'))}</th>
          <th scope="col">${esc(t('ASPCA 猫狗安全首选', 'Top ASPCA pet-safe picks', 'Sicure per animali (ASPCA)'))}</th>
          <th scope="col">${esc(t('核心环境要点', 'Key microclimate note', 'Nota chiave'))}</th>
        </tr>
      </thead>
      <tbody>
${tableRows}
      </tbody>
    </table>
  </div>
</section>
<section class="hub-section hub-note" id="rm-more-tools">
  <h2>${esc(t('进一步核对精确窗向、暗房补光与新株缓苗', 'Verify exact window light, grow lights & acclimation', 'Verifica luce esatta, LED e ambientamento'))}</h2>
  <p><a href="${url('window-light')}">${esc(t('窗向光照与离窗距离精确测算 →', 'Exact Window-Light & Distance Matcher →', 'Abbinamento esatto luce finestra →'))}</a> · <a href="${url('grow-light')}">${esc(t('暗房/无窗卫生间 LED 补光计算器 →', 'LED Grow-Light Calculator for dim rooms →', 'Calcolatore lampada LED per stanze buie →'))}</a> · <a href="${url('acclimate')}">${esc(t('买回家前 30 天缓苗与隔离规划 →', 'New Plant 30-Day Acclimation Planner →', 'Piano ambientamento primi 30 giorni →'))}</a> · <a href="${url('tools')}">${esc(t('全部 53 款免费工具 →', 'All 53 free tools →', 'Tutti i 53 strumenti gratuiti →'))}</a></p>
</section>
<section class="faq-section" id="rm-faq">
  <h2>${esc(t('按房间挑选室内植物常见问题', 'Room-by-room houseplant FAQ', 'Domande frequenti sulle piante per stanza'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="rooms-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>
<script defer src="js/share-card.js"></script>
<script defer src="js/rooms.js"></script>`;
}
