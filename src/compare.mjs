import { petSafetyNote } from './hubs.mjs';

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Shared single-source mapping from each of our 50 plant IDs to its matching soil-mix preset & diagnose group.
export function plantToolMeta(plant) {
  const id = plant.id;
  const cats = plant.categories || [];

  let soilPreset = 'general';
  if (['plant-pothos', 'plant-monstera', 'plant-evergreen', 'plant-peace-lily', 'plant-christmas-cactus', 'plant-heartleaf-philodendron', 'plant-anthurium'].includes(id)) soilPreset = 'aroid';
  else if (['plant-succulent', 'plant-pachyphytum', 'plant-bear-paw', 'plant-haworthia', 'plant-golden-barrel', 'plant-dragon-bone', 'plant-turtle-back', 'plant-aloe', 'plant-lithops', 'plant-jade', 'plant-string-of-pearls', 'plant-string-of-hearts'].includes(id)) soilPreset = 'succulent';
  else if (['plant-snake', 'plant-zz', 'plant-dracaena', 'plant-yucca', 'plant-hoya', 'plant-cast-iron-plant'].includes(id)) soilPreset = 'snake';
  else if (['plant-fern', 'plant-peacock-calathea', 'plant-prayer-plant'].includes(id)) soilPreset = 'fern';
  else if (['plant-fiddle', 'plant-rubber-plant', 'plant-fortune', 'plant-areca-palm', 'plant-parlor-palm', 'plant-bird-of-paradise'].includes(id)) soilPreset = 'ficus';
  else if (['plant-orchid', 'plant-phalaenopsis', 'plant-dendrobium'].includes(id)) soilPreset = 'orchid';
  else if (['plant-lucky-bamboo', 'plant-water-lily', 'plant-pennywort', 'plant-tillandsia', 'plant-moss', 'plant-sundew'].includes(id)) soilPreset = null;

  let diagGroup = 'any';
  if (cats.includes('hydroponic')) diagGroup = 'water';
  else if (cats.includes('araceae')) diagGroup = 'aroid';
  else if (cats.includes('succulent') || ['plant-snake', 'plant-zz'].includes(id)) diagGroup = 'succulent';
  else if (cats.includes('orchid') || cats.includes('bulb-flower')) diagGroup = 'orchid';
  else if (cats.includes('fern-special') || cats.includes('calathea')) diagGroup = 'fern';
  else if (cats.includes('large-plants')) diagGroup = 'palm';

  return { soilPreset, diagGroup };
}

export function compareFaqs(i) {
  const rows = [
    [
      '虎皮兰和金钱树，哪一种更适合暗房间或经常出差的人？',
      '两者都是顶级耐阴耐旱选手，都能在弱光下撑过 2–4 周不浇水。如果家里空间偏窄或想要挺拔线条感，选虎皮兰；如果想要油亮圆润的羽状叶且更耐办公楼低光，选金钱树。注意：两者按 ASPCA 记录都对猫狗有毒，养宠家庭可改选袖珍椰子。',
      'Snake plant vs ZZ plant: which is better for low light and frequent travel?',
      'Both thrive on neglect and go 2–4 weeks between waterings. Pick a snake plant for an upright architectural look in narrow corners, or a ZZ plant for glossy arching stems in dim offices. Both are toxic to cats and dogs per ASPCA—pet homes can swap to parlour palm instead.',
      'Sansevieria o Zamioculcas: quale scegliere per poca luce e viaggi frequenti?',
      'Entrambe tollerano settimane senza acqua e poca luce. Scegli la sansevieria per un portamento verticale compatto, oppure la Zamioculcas per fusti lucidi ad arco in uffici poco luminosi. Entrambe sono tossiche per cani e gatti (ASPCA): come alternativa sicura scegli la palma della fortuna.',
    ],
    [
      '龟背竹和绿萝，新手应该先养哪一盆？',
      '小桌面、书架或光线略暗的角落优先选绿萝：它更耐阴、不占地，剪段带节藤蔓插水里一周就能发根；如果你家有宽敞的明亮散射光客厅角落，且想看大气裂叶，龟背竹会带来更强的视觉主角感。',
      'Monstera vs pothos: which is easier for beginners and small rooms?',
      'Choose pothos for shelves, desks, or dimmer rooms—it stays compact or trails neatly and roots effortlessly in water. Choose Monstera deliciosa when you have bright indirect light and floor space for dramatic fenestrated leaves.',
      'Monstera o pothos: quale è più facile per principianti e stanze piccole?',
      'Scegli il pothos per mensole, scrivanie o angoli con luce media: è ricadente e radica facilmente in acqua. Scegli la Monstera deliciosa se hai luce diffusa intensa e spazio a terra per le grandi foglie intagliate.',
    ],
    [
      '散尾葵和袖珍椰子对猫狗都安全吗？两者有什么区别？',
      '是的！按 ASPCA 毒理资料，散尾葵和袖珍椰子都对猫狗无毒。区别在于体型与光照：袖珍椰子是紧凑桌面小棕榈，极耐阴，适合暗窗台和书桌；散尾葵是高大落地客厅绿植，需要更明亮的散射光与更高空气湿度。',
      'Areca palm vs parlour palm: are both safe for cats and dogs?',
      'Yes—both are ASPCA non-toxic to cats and dogs. The main difference is scale and light: parlour palm stays compact and tolerates low light on desks or shelves, whereas areca palm grows into a tall floor specimen needing brighter indirect light and higher humidity.',
      'Palma areca o palma della fortuna: sono entrambe sicure per cani e gatti?',
      'Sì, entrambe sono non tossiche secondo ASPCA. La differenza principale è dimensione e luce: la palma della fortuna resta compatta e tollera poca luce su scrivanie o mensole, mentre la palma areca diventa una grande pianta da pavimento che vuole più luce diffusa e umidità.',
    ],
    [
      '琴叶榕和橡皮树，哪一种在室内更不容易掉叶子？',
      '橡皮树（Ficus elastica）比琴叶榕（Ficus lyrata）明显皮实得多：叶片更厚实耐干，搬动或季节交替时的落叶反应更轻微，新手成功率高得多；琴叶榕对固定强散射光、忌冷风与规律浇水要求更严格。',
      'Fiddle-leaf fig vs rubber plant: which drops fewer leaves indoors?',
      'Rubber plant (Ficus elastica) is significantly more forgiving than fiddle-leaf fig (Ficus lyrata). Its thicker leaves tolerate drier air and minor light shifts far better, while fiddle-leaf figs react quickly to draughts, relocation, or uneven watering.',
      'Ficus lyrata o Ficus elastica: quale perde meno foglie in casa?',
      'Il Ficus elastica è molto più robusto e tollerante del Ficus lyrata: le foglie spesse sopportano meglio aria secca e piccoli cambi di luce, mentre il Ficus lyrata reagisce subito a correnti, spostamenti o annaffiature irregolari.',
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function compareFaqJsonLd(i, canonical) {
  const items = compareFaqs(i);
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

export function renderCompareHub(i, url, t, plants, name, lightText) {
  const lightRank = { 耐阴: 0, 散射光: 1, 强光: 2 };
  const petLabels = {
    safe: t('对猫狗安全（ASPCA）', 'Pet-safe (ASPCA)', 'Sicura per animali (ASPCA)'),
    caution: t('需核对品种或防刺', 'Caution / spines', 'Verifica specie / spine'),
    toxic: t('对猫狗有毒（ASPCA）', 'Toxic to pets (ASPCA)', 'Tossica per animali (ASPCA)'),
  };
  const droughtLabels = {
    high: t('极耐旱（2–4 周检查，出差友好）', 'High (drought-tolerant / travel-friendly)', 'Alta (tollera siccità / viaggi)'),
    medium: t('中等（约每周检查一次）', 'Moderate (weekly soil check)', 'Moderata (controllo settimanale)'),
    low: t('喜湿 / 水养（需勤查防干透）', 'Low (keep evenly moist or wet)', 'Bassa (umidità costante o acqua)'),
  };
  const humidityLabels = {
    low: t('耐干燥（普通室内即可）', 'Low (handles dry heated air)', 'Bassa (tollera aria secca)'),
    medium: t('中等（40%–55% 舒适）', 'Moderate (40–55% RH)', 'Media (40–55% UR)'),
    high: t('偏高（喜湿润，忌暖气直吹）', 'High (keep clear of dry vents)', 'Alta (lontano da termosifoni)'),
  };
  const sizeLabels = {
    compact: t('紧凑小盆（桌面 / 窗台）', 'Compact (desk or windowsill)', 'Compatta (scrivania / davanzale)'),
    medium: t('中型盆栽 / 垂吊藤本', 'Medium tabletop or trailing', 'Media da ripiano o ricadente'),
    floor: t('大型落地绿植（客厅主角）', 'Large floor specimen', 'Grande pianta da pavimento'),
  };
  const soilPresetNames = {
    aroid: t('天南星科粗颗粒土', 'Chunky aroid mix', 'Substrato arioso aracee'),
    succulent: t('多肉/仙人掌高颗粒土', 'Fast-draining succulent mix', 'Substrato drenante succulente'),
    snake: t('耐旱观叶透气土', 'Airy drought-tolerant mix', 'Substrato arioso resistenti'),
    fern: t('蕨类/竹芋保水透气土', 'Moisture-retentive fern mix', 'Substrato per felci e calatee'),
    ficus: t('客厅大盆树稳根土', 'Floor-plant tree mix', 'Substrato grandi piante'),
    orchid: t('附生兰花无土树皮配方', 'Soil-free orchid bark mix', 'Corteccia per orchidee'),
    general: t('通用室内观叶入门土', 'All-purpose foliage mix', 'Substrato universale da interno'),
  };

  const dataset = plants.map((p) => {
    const meta = plantToolMeta(p);
    const pet = p.traits?.pet || 'caution';
    const drought = p.traits?.drought || 'medium';
    const humidity = p.traits?.humidity || 'medium';
    const size = p.traits?.size || 'medium';
    const easy = p.difficulty === '新手';
    return {
      id: p.id,
      name: name(p.id),
      latin: p.nameLa,
      url: url(p.id),
      waterUrl: `${url('watering-calc')}?plant=${p.id}`,
      soilPreset: meta.soilPreset,
      soilLabel: meta.soilPreset
        ? soilPresetNames[meta.soilPreset]
        : t('水培 / 无土 / 专用介质', 'Hydroponic / soil-free / specialty', 'Idrocoltura / senza terra'),
      soilUrl: meta.soilPreset ? `${url('soil-mix')}?preset=${meta.soilPreset}` : `${url('diagnose')}?group=${meta.diagGroup}`,
      diagUrl: `${url('diagnose')}?group=${meta.diagGroup}`,
      lightRank: lightRank[p.light] ?? 1,
      lightLabel: lightText(p),
      easy,
      diffLabel: easy ? t('新手友好', 'Beginner-friendly', 'Facile (principianti)') : t('进阶养护', 'Intermediate care', 'Cura intermedia'),
      pet,
      petLabel: petLabels[pet],
      petNote: petSafetyNote(p, i),
      drought,
      droughtLabel: droughtLabels[drought],
      humidity,
      humidityLabel: humidityLabels[humidity],
      size,
      sizeLabel: sizeLabels[size],
    };
  });

  const matchups = [
    ['plant-monstera', 'plant-pothos'],
    ['plant-snake', 'plant-zz'],
    ['plant-fiddle', 'plant-rubber-plant'],
    ['plant-areca-palm', 'plant-parlor-palm'],
    ['plant-fern', 'plant-peacock-calathea'],
    ['plant-aloe', 'plant-haworthia'],
    ['plant-phalaenopsis', 'plant-dendrobium'],
    ['plant-spider', 'plant-pothos'],
  ];

  const byId = new Map(dataset.map((p) => [p.id, p]));

  const payload = {
    plants: dataset,
    labels: {
      sameWarn: t(
        '你两边选择了同一种植物——换选另一盆植物即可生成完整对比结论。',
        'You selected the same plant on both sides—pick a different second plant to compare.',
        'Hai scelto la stessa pianta su entrambi i lati: seleziona una seconda specie diversa per confrontarle.'
      ),
      colFeature: t('对比维度', 'Comparison', 'Confronto'),
      rowLight: t('光照需求', 'Light needs', 'Esposizione luce'),
      rowPet: t('猫狗宠物安全', 'Cat & dog safety', 'Sicurezza animali'),
      rowDiff: t('养护难度', 'Care difficulty', 'Difficoltà'),
      rowDrought: t('耐旱与出差', 'Drought tolerance', 'Tolleranza siccità'),
      rowHumidity: t('湿度偏好', 'Humidity', 'Umidità'),
      rowSize: t('成熟株型', 'Mature size', 'Dimensione'),
      rowSoil: t('推荐配土', 'Ideal mix', 'Substrato ideale'),
      rowTools: t('直达计算器', 'Pre-filled tools', 'Strumenti diretti'),
      waterLink: t('浇水周期', 'Watering calc', 'Calcolo acqua'),
      profileLink: t('养护档案', 'Full profile', 'Scheda completa'),
      pickTitleFmt: t('什么情况选「{name}」？', 'Choose {name} if…', 'Scegli {name} se…'),
      reasons: {
        petSafe: t('家里有爱啃叶的猫狗，需要 ASPCA 确认无毒品种。', 'You live with cats or dogs and want an ASPCA non-toxic choice.', 'Hai cani o gatti e vuoi una scelta sicura secondo ASPCA.'),
        lowerLight: t('房间自然光偏弱或离窗较远，需要更耐阴的品种。', 'Your room has softer daylight and needs better low-light tolerance.', 'La stanza ha poca luce e serve maggiore tolleranza all’ombra.'),
        drought: t('经常出差或容易忘浇水，偏爱极耐旱的省心盆栽。', 'You travel often or prefer a drought-tolerant plant that forgives missed waterings.', 'Viaggi spesso o preferisci una pianta molto resistente alla siccità.'),
        easy: t('刚入门养花，希望容错率更高、少掉叶折腾。', 'You want the more forgiving, beginner-friendly option.', 'Cerchi l’opzione più facile e tollerante per principianti.'),
        compact: t('桌面、窗台或书架空间有限，需要紧凑小株型。', 'You have limited shelf or windowsill space and need a compact footprint.', 'Hai poco spazio su mensola o davanzale e ti serve una taglia compatta.'),
        floor: t('想在客厅角落摆一盆有存在感的大型落地主角绿植。', 'You want a tall statement floor plant for a living room corner.', 'Vuoi una grande pianta scenografica da pavimento per il soggiorno.'),
        bright: t('你家正好有阳光充足的向阳窗台，可以养喜阳品种。', 'You have a bright sunny sill that rewards sun-loving growth.', 'Hai un davanzale molto soleggiato adatto a specie amanti della luce.'),
        fallback: t('更喜欢它的叶形气质，且家里能满足它的光照与浇水节奏。', 'You prefer its foliage style and can match its light and watering routine.', 'Preferisci il suo aspetto e puoi offrirle la luce e l’acqua richieste.'),
      },
      copied: t('已复制当前双株对比分享链接', 'Comparison link copied', 'Link confronto copiato'),
      pngSaved: t('已导出 4:5 高清双株对比分享卡（PNG）', 'Saved 4:5 comparison PNG card', 'Scheda confronto PNG 4:5 salvata'),
      pngEyebrow: t('绿植养护指南 · 双株对比分享卡', 'PLANT CARE GUIDE · PLANT COMPARISON CARD', 'GUIDA ALLE PIANTE · SCHEDA CONFRONTO'),
      pngFooter: t('plant-care-guide.xyz/compare.html · 免费免登录', 'plant-care-guide.xyz/en-compare.html · Free & offline', 'plant-care-guide.xyz/it-compare.html · Gratuito'),
      statusFmt: t('正在对比：{a} vs {b}', 'Comparing: {a} vs {b}', 'Confronto: {a} vs {b}'),
    },
  };

  const optionsA = dataset
    .map((p) => `<option value="${p.id}"${p.id === 'plant-monstera' ? ' selected' : ''}>${esc(p.name)} (${esc(p.latin)})</option>`)
    .join('');
  const optionsB = dataset
    .map((p) => `<option value="${p.id}"${p.id === 'plant-pothos' ? ' selected' : ''}>${esc(p.name)} (${esc(p.latin)})</option>`)
    .join('');

  const presetButtons = matchups
    .map(([aId, bId]) => {
      const pa = byId.get(aId);
      const pb = byId.get(bId);
      return `<button type="button" class="facet-pill cmp-preset-btn" data-a="${aId}" data-b="${bId}">${esc(pa.name)} vs ${esc(pb.name)}</button>`;
    })
    .join('');

  const staticMatchupRows = matchups
    .map(([aId, bId]) => {
      const pa = byId.get(aId);
      const pb = byId.get(bId);
      return `<tr>
        <th scope="row"><a href="${pa.url}">${esc(pa.name)}</a> vs <a href="${pb.url}">${esc(pb.name)}</a></th>
        <td>${esc(pa.lightLabel)} / ${esc(pb.lightLabel)}</td>
        <td>${esc(pa.petLabel)} / ${esc(pb.petLabel)}</td>
        <td>${esc(pa.sizeLabel)} / ${esc(pb.sizeLabel)}</td>
      </tr>`;
    })
    .join('\n');

  const faqs = compareFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '纠结客厅买琴叶榕还是橡皮树？卧室选虎皮兰还是金钱树？从全站 50 种室内植物中任选两盆，同屏对比光照需求、ASPCA 猫狗宠物安全性、耐旱出差表现、湿度、成熟株型与推荐配土，并自动生成「选哪盆更适合你」建议。',
      'Deciding between a Monstera and pothos, snake plant and ZZ, or fiddle-leaf fig and rubber plant? Compare any two of our 50 houseplants side by side on window light, ASPCA pet safety, drought tolerance, humidity, mature size, and ideal potting mix.',
      'Indeciso tra Monstera e pothos, sansevieria e Zamioculcas, o Ficus lyrata e Ficus elastica? Confronta due delle nostre 50 piante da interno su luce, sicurezza animali ASPCA, siccità, umidità, dimensione e substrato ideale.'
    )
  )}</p>
<form id="cmp-form" class="wl-controls" aria-label="${esc(t('选择两盆室内植物进行对比', 'Choose two houseplants to compare', 'Scegli due piante da confrontare'))}">
  <div class="wl-grid-inputs">
    <label for="cmp-a">${esc(t('植物 A', 'Plant A', 'Pianta A'))}
      <select id="cmp-a">${optionsA}</select>
    </label>
    <label for="cmp-b">${esc(t('植物 B', 'Plant B', 'Pianta B'))}
      <select id="cmp-b">${optionsB}</select>
    </label>
  </div>
  <div class="facet-group" role="group" aria-label="${esc(t('热门双株对决快选', 'Popular houseplant matchups', 'Confronti più richiesti'))}">
    <span class="facet-label" aria-hidden="true">${esc(t('一键看 8 组热门对决', '8 popular matchups', '8 confronti popolari'))}</span>
    <div class="facet-pills">${presetButtons}</div>
  </div>
  <div class="wl-actions">
    <output id="cmp-status" aria-live="polite">${esc(
      t('切换上方两盆植物或点击热门对决，立即生成同屏对比结论。', 'Pick any two species or tap a popular matchup above to compare side by side.', 'Scegli due specie o un confronto rapido qui sopra per il verdetto.')
    )}</output>
    <div class="wl-action-btns">
      <button type="button" id="cmp-swap" class="pet-swap-btn">${esc(t('对调 A / B', 'Swap A / B', 'Inverti A / B'))}</button>
      <button type="button" id="cmp-copy" class="pet-swap-btn">${esc(t('复制对比链接', 'Copy comparison link', 'Copia link confronto'))}</button>
      <button type="button" id="cmp-png" class="pet-swap-btn">${esc(t('保存 4:5 对比卡 (PNG)', 'Save 4:5 card (PNG)', 'Salva scheda PNG'))}</button>
      <button type="button" class="pet-swap-btn" data-print-sheet="1">${esc(t('打印对比单', 'Print sheet', 'Stampa scheda'))}</button>
      <button type="button" id="cmp-reset" class="clear-query" hidden>${esc(t('恢复默认', 'Reset', 'Ripristina'))}</button>
    </div>
    <span id="cmp-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section id="cmp-result" class="cal-spotlight" data-a="plant-monstera" data-b="plant-pothos" aria-live="polite">
  <h2>${esc(byId.get('plant-monstera').name)} vs ${esc(byId.get('plant-pothos').name)}</h2>
  <p>${esc(t('启用 JavaScript 可自由对比全站 50 种植物的任意组合；也可直接查看下方 8 组热门植物对比速查表。', 'Compare any two of 50 houseplants interactively above, or scan the 8 most popular matchups below.', 'Confronta interattivamente 2 delle 50 piante qui sopra oppure consulta la tabella dei confronti più comuni.'))}</p>
</section>
<section class="hub-section" id="cmp-popular-table">
  <h2>${esc(t('8 组最常见室内植物热门对决速查', '8 popular houseplant matchups at a glance', '8 confronti popolari a colpo d’occhio'))}</h2>
  <div class="table-scroll">
    <table class="cal-table cmp-table">
      <thead>
        <tr>
          <th scope="col">${esc(t('对比组合', 'Matchup', 'Confronto'))}</th>
          <th scope="col">${esc(t('光照需求', 'Light', 'Luce'))}</th>
          <th scope="col">${esc(t('猫狗安全（ASPCA）', 'Pet safety (ASPCA)', 'Sicurezza animali'))}</th>
          <th scope="col">${esc(t('成熟株型', 'Mature size', 'Dimensione'))}</th>
        </tr>
      </thead>
      <tbody>
${staticMatchupRows}
      </tbody>
    </table>
  </div>
</section>
<section class="hub-section hub-note" id="cmp-more-tools">
  <h2>${esc(t('选完品种后继续规划', 'Next steps once you choose', 'Prossimi passi dopo la scelta'))}</h2>
  <p><a href="${url('window-light')}">${esc(t('用窗向光照匹配器核对摆位 →', 'Verify your spot in Window-Light Matcher →', 'Verifica la finestra con Luce finestra →'))}</a> · <a href="${url('watering-calc')}">${esc(t('50 种植物浇水周期计算器 →', '50-Plant Watering Calculator →', 'Calcolatore annaffiature →'))}</a> · <a href="${url('soil-mix')}">${esc(t('配土配方生成器 →', 'Potting Mix Recipe Generator →', 'Generatore ricette substrato →'))}</a> · <a href="${url('pet-safety')}">${esc(t('猫狗安全自查表 →', 'Pet-Safety Checker →', 'Verifica sicurezza animali →'))}</a></p>
</section>
<section class="faq-section" id="cmp-faq">
  <h2>${esc(t('室内植物选购对比常见问题', 'Houseplant comparison FAQ', 'Domande frequenti sul confronto piante'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="compare-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>
<script defer src="js/share-card.js"></script>
<script defer src="js/compare.js"></script>`;
}
