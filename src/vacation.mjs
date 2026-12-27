const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function vacationFaqs(i) {
  const rows = [
    [
      '出门旅行 7–14 天，把花盆放进装满水的托盘或浴缸里泡着靠谱吗？',
      '千万别让普通土培花盆长时间直接泡在深水里！头 2–3 天看着湿润，但超过 4 天根系就会彻底缺氧窒息腐烂，回家后反而全株发黑烂根。正确做法是用「棉绳毛细吸水法」（把盛水容器垫高或平放，让湿透的棉绳把水缓慢引到湿土里），或者拉离烈日窗台 1 米以减缓蒸发。',
      'Should I leave my houseplants sitting in a tray or bathtub of water during vacation?',
      'No—leaving potted soil submerged for more than 2–3 days suffocates roots and causes root rot far faster than mild dryness. Instead, pull plants slightly back from blazing sun to slow evaporation, use a pre-wetted cotton capillary wick from a separate water jar, or arrange a mid-trip sitter for trips over 12 days.',
      'Conviene lasciare i vasi immersi in acqua nel lavandino o nella vasca durante le vacanze?',
      'No: tenere le radici immerse per più di 2–3 giorni toglie ossigeno e provoca marciume radicale molto più velocemente della sete. Meglio spostare i vasi leggermente indietro dal sole forte, usare uno stoppino di cotone da un barattolo separato o affidarsi a qualcuno oltre i 12 giorni.',
    ],
    [
      '玻璃浇水球（自动渗水球）真的适合出门 2 周用吗？',
      '体验很两极：在疏松细土中能顶 5–7 天，但在粗树皮/高颗粒土里水会几小时全漏光，在紧实泥炭土里又经常被泥堵死一滴不出。出发前至少提前 3–5 天在家里先试跑一次，或者改用提前浸湿的纯棉绳毛细导水或陶土渗水锥（配矿泉水瓶）更稳妥。',
      'Do glass watering globes actually work for a two-week holiday?',
      'Results are hit-or-miss: globes drain within hours in chunky aroid mix and clog solid in dense peat. Always test any self-watering globe or terracotta spike 3–5 days before you leave, or use a tested cotton capillary wick that feeds moisture gradually.',
      'Le sfere in vetro per irrigazione automatica funzionano davvero per 2 settimane?',
      'Dipende dal substrato: nei terricci molto ariosi si svuotano in poche ore, mentre in quelli compatti si intasano subito. Provale sempre 3–5 giorni prima di partire oppure preferisci uno stoppino in cotone già testato.',
    ],
    [
      '出门前是不是应该把植物全部搬进拉上窗帘的黑屋子里减少蒸腾？',
      '不要搬进完全漆黑的房间！适度把窗边植物往室内退 1–1.5 米（避开南/西向烈日直晒）就能安全降低 30%–40% 的耗水速度；如果完全断光超过 1 周，植物反而会因光合作用停摆、盆土长期不干而黄叶烂根。',
      'Should I close all curtains or put plants in a dark bathroom while away?',
      'Avoid total darkness. Pulling pots 1–1.5 m back from hot south or west glass cuts water loss by 30–40% safely without starving leaves of daylight. Pitch-dark rooms stop transpiration completely and trigger yellowing and soggy-soil rot.',
      'Conviene chiudere tutte le tapparelle o spostare le piante al buio quando si parte?',
      'Evita il buio totale: arretrare i vasi di 1–1,5 m dal sole diretto riduce i consumi del 30–40% in sicurezza, mentre il buio completo blocca la fotosintesi e provoca foglie gialle e ristagni.',
    ],
    [
      '哪些室内植物不用任何装置就能轻松撑过 14–21 天无人照料？',
      '虎皮兰、金钱树、芦荟、玉树、金琥、玉露、球兰和生石花都属于顶级耐旱选手：出发前 2 天确认盆土已干透后再正常浇透沥干（千万别给还没干的盆重复灌水），避开烈日直晒，轻松安心度过 2–3 周假期。',
      'Which houseplants easily survive 14–21 days with zero watering gadgets?',
      'Snake plants, ZZ plants, aloe vera, jade plants, Haworthia, hoyas, and desert cacti routinely handle 2–3 weeks solo—just soak and drain thoroughly 1–2 days before departure if soil is already dry, and slide them slightly out of blazing midday sun.',
      'Quali piante da interno resistono 14–21 giorni senza alcun dispositivo?',
      'Sansevieria, Zamioculcas, aloe vera, albero di giada, Haworthia, hoya e cactus superano senza problemi 2–3 settimane: basta bagnare e scolare bene 1–2 giorni prima di partire se il terriccio è asciutto.',
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function vacationFaqJsonLd(i, canonical) {
  const items = vacationFaqs(i);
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

export function renderVacationHub(i, url, t) {
  const groups = [
    {
      id: 'drought',
      label: t('极耐旱类（虎皮兰 / 金钱树 / 玉树 / 芦荟 / 仙人掌 / 球兰）', 'Drought champs (Snake plant, ZZ, jade, aloe, cacti, hoya)', 'Ultra resistenti (Sansevieria, ZZ, giada, aloe, cactus, hoya)'),
      short: t('极耐旱耐出差类', 'Drought-tolerant plants', 'Piante resistenti siccità'),
      safeDays: 21,
      setup: t('行前若土已干透正常浇透沥干即可；若刚浇过绝不补浇，零装置轻松过关。', 'Water thoroughly 1–2 days prior only if already dry; skip watering if damp—no gadget needed.', 'Bagna bene 1–2 giorni prima solo se asciutte; nessun dispositivo necessario.'),
    },
    {
      id: 'standard',
      label: t('常规观叶类（绿萝 / 龟背竹 / 心叶蔓绿绒 / 吊兰 / 橡皮树 / 镜面草）', 'Standard foliage (Pothos, Monstera, philodendron, spider, rubber, Pilea)', 'Fogliame standard (Pothos, Monstera, filodendro, falangio, Pilea)'),
      short: t('常规室内观叶', 'Standard foliage', 'Fogliame standard'),
      safeDays: 10,
      setup: t('出发当天早晨彻底浇透沥空托盘，从烈日窗边退回 1 米并聚拢摆放；超过 10 天加棉绳毛细吸水。', 'Soak and drain fully the morning you leave, pull 1 m back from hot glass, and group pots; add a cotton wick beyond 10 days.', 'Bagna e scola bene la mattina della partenza, arretra di 1 m dal sole e raggruppa i vasi; usa uno stoppino oltre 10 giorni.'),
    },
    {
      id: 'thirsty',
      label: t('喜湿易蔫类（波士顿蕨 / 孔雀竹芋 / 豹纹竹芋 / 白掌 / 茉莉 / 栀子）', 'Thirsty & humidity-loving (Ferns, calathea, prayer plant, peace lily, jasmine)', 'Assetate e da umidità (Felci, calatea, maranta, spatifillo, gelsomino)'),
      short: t('喜湿易蔫类', 'Thirsty foliage & ferns', 'Felci, calatee e spatifillo'),
      safeDays: 5,
      setup: t('这类植物 5–6 天就会明显垂头焦边：6–12 天必须提前测试纯棉绳毛细导水或自吸水盆，超过 12 天优先托人中途检查 1 次。', 'These droop in 5–6 days: use a pre-tested cotton capillary wick or self-watering pot for 6–12 days, or schedule one mid-trip sitter visit beyond 12 days.', 'Si afflosciano in 5–6 giorni: usa uno stoppino in cotone testato per 6–12 giorni oppure chiedi un controllo a metà viaggio oltre 12 giorni.'),
    },
    {
      id: 'orchid',
      label: t('附生兰花与空气凤梨（蝴蝶兰 / 石斛兰 / 空气凤梨）', 'Epiphytic orchids & air plants (Phalaenopsis, Dendrobium, Tillandsia)', 'Orchidee epifite e Tillandsia (Phalaenopsis, Dendrobium)'),
      short: t('兰花与空气凤梨', 'Orchids & air plants', 'Orchidee e Tillandsia'),
      safeDays: 12,
      setup: t('出发前一天给树皮彻底浸盆 15 分钟并完全沥干（空凤浸泡 30 分钟后倒扣晾干叶心），放凉爽柔和散射光处可安稳度过约 10–14 天。', 'Soak orchid bark 15 min and drain fully (or soak air plants 30 min and dry upside down) the day before, then keep in cool soft indirect light.', 'Immergi la corteccia per 15 min e scola bene il giorno prima (Tillandsia 30 min poi asciuga a testa in giù), tenendole in luce morbida fresca.'),
    },
  ];

  const trips = [
    { id: 'short', days: 4, label: t('短途 3–5 天（小长假 / 周末）', '3–5 days (long weekend)', '3–5 giorni (weekend lungo)') },
    { id: 'week', days: 8, label: t('中短途 6–10 天（一周假期）', '6–10 days (one-week trip)', '6–10 giorni (una settimana)') },
    { id: 'two', days: 14, label: t('长途 11–16 天（两周出差/探亲）', '11–16 days (two-week holiday)', '11–16 giorni (due settimane)') },
    { id: 'long', days: 24, label: t('超长途 17–30 天（三到四周）', '17–30 days (three to four weeks)', '17–30 giorni (3–4 settimane)') },
  ];

  const pots = [
    { id: 'plastic', factor: 1.0, label: t('塑料盆 / 釉面瓷盆 / 自吸水盆（保水较好）', 'Plastic, glazed ceramic or self-watering pot', 'Plastica, ceramica smaltata o riserva d’acqua') },
    { id: 'terracotta', factor: 0.72, label: t('透气红陶盆 / 迷你小盆 ≤10 cm（干得快约 30%）', 'Breathable terracotta or tiny pot ≤10 cm (dries ~30% faster)', 'Terracotta traspirante o vaso piccolo ≤10 cm (asciuga prima)') },
  ];

  const climates = [
    { id: 'cool', factor: 1.15, label: t('凉爽室温（16–21°C · 窗帘留散射光）', 'Cool room (16–21°C / 61–70°F)', 'Stanza fresca (16–21°C)') },
    { id: 'warm', factor: 0.78, label: t('偏热或暖气直吹（23–28°C · 蒸发更快）', 'Warm or heated room (23–28°C / 73–82°F)', 'Stanza calda o riscaldata (23–28°C)') },
  ];

  const payload = {
    groups,
    trips,
    pots,
    climates,
    labels: {
      statusSolo: t('放心出行 · 无需托人或加装置', 'Travel stress-free · No helper needed', 'Parti tranquillo · Nessun aiuto necessario'),
      statusPrep: t('需要棉绳导水 / 减蒸腾布置', 'Pre-trip prep + cotton wick recommended', 'Prepara stoppino in cotone e posizione'),
      statusSitter: t('强烈建议安排中途托人代养！', 'Schedule a plant-sitter visit!', 'Organizza un controllo a metà viaggio!'),
      headlineSolo: t('{group} 出行 {trip} 天：行前正常浇透沥干即可安稳过关（预估续航 ~{cap} 天）', '{group} for {trip} days: safe solo with normal pre-trip soak (~{cap}-day buffer)', '{group} per {trip} giorni: resistono da sole con bagnatura pre-partenza (~{cap} giorni)'),
      headlinePrep: t('{group} 出行 {trip} 天：行前退离强光 + 装棉绳毛细吸水（原续航 ~{cap} 天）', '{group} for {trip} days: move back from hot glass + add a cotton wick (~{cap}-day solo limit)', '{group} per {trip} giorni: arretra dal sole + usa stoppino in cotone (autonomia base ~{cap} g)'),
      headlineSitter: t('{group} 出行 {trip} 天：超出独立续航（~{cap} 天），建议打印托养手册请人中途查一次', '{group} for {trip} days: exceeds solo limit (~{cap} days) — print a sitter sheet for 1 mid-trip check', '{group} per {trip} giorni: supera l’autonomia (~{cap} g) — stampa la scheda per un controllo a metà'),
      prepTitle: t('出发前 48 小时准备清单', '48-hour pre-departure checklist', 'Lista 48 ore prima di partire'),
      prepSolo: t('① 出发前 1–2 天摸土确认已干后再浇透并倒空托盘积水（切忌“保险起见”反复浇湿盆）；② 停肥；③ 窗边花盆向室内退 1 米但保留散射光，切勿关进黑屋。', '1) Water thoroughly 1–2 days before leaving ONLY if soil is ready—drain saucers dry. 2) Skip fertiliser. 3) Slide pots 1 m back from hot glass while keeping indirect daylight (never pitch dark).', '1) Bagna bene 1–2 giorni prima solo se serve e svuota i sottovasi. 2) Niente concime. 3) Arretra i vasi di 1 m dal sole mantenendo luce diffusa.'),
      prepWick: t('① 提前 3 天组装并测试「纯棉绳毛细导水」：把浸湿的粗棉绳一端插进湿润盆土 5 cm 深、另一端垂进旁边盛水罐（水面略低于盆土防倒灌）；② 把多盆聚拢在柔和散射光位；③ 倒空所有托盘积水。', '1) Test a pre-wetted cotton capillary wick 3 days before departure: bury one end 5 cm in moist mix and drop the other into a water jar placed slightly below the pot rim. 2) Group pots in soft indirect light. 3) Never leave pots standing in water.', '1) Testa 3 giorni prima uno stoppino in cotone già bagnato (5 cm nel terriccio, l’altro capo in un barattolo sotto il livello del bordo). 2) Raggruppa le piante in luce morbida. 3) Non lasciare acqua nei sottovasi.'),
      prepSitter: t('① 提前给每盆贴上纸条，或一键打印「我的花园托养手册」标明哪几盆只需摸土检查、哪几盆严禁多浇；② 聚拢需水相近的盆减少代养人漏浇；③ 提前把水壶接好静置晾水。', '1) Print our My Garden Sitter Handbook so your helper knows exactly which pots need water and which drought plants to leave dry. 2) Group thirsty pots together in one easy spot. 3) Pre-fill a watering can at room temperature.', '1) Stampa la scheda di cura da Il mio giardino indicando quali vasi bagnare e quali lasciare asciutti. 2) Raggruppa insieme le piante più assetate. 3) Lascia l’annaffiatoio già pronto.'),
      returnTitle: t('回家第一天恢复检查', 'First-day return check', 'Controllo al rientro'),
      returnBody: t('回家先掂盆摸土再补水：若土团干缩脱离盆壁，不要一口气猛灌，改用温水浸盆 15 分钟让干土均匀吸饱后沥干；再逐步挪回原窗位，剪除少量枯黄老叶即可。', 'Feel soil before pouring: if potting mix shrank away from pot walls, bottom-water in a sink for 15 minutes so dry peat rehydrates evenly, drain completely, and return pots to normal light.', 'Controlla il terriccio prima di bagnare: se la zolla si è ritirata dai bordi, immergi il vaso per 15 minuti per reidratarlo in modo uniforme, poi scola bene.'),
      linksTitle: t('假期托养配套工具', 'Companion travel care tools', 'Strumenti per le vacanze'),
      linkSitter: t('打开「我的花园」一键打印托养照料手册', 'Print your My Garden plant-sitter handbook', 'Stampa la scheda per chi cura le piante'),
      linkGuide: t('出门 15 天分组排查实操指南', '15-day travel grouping guide & check', 'Guida pratica per 15 giorni fuori casa'),
      linkWater: t('核对单盆精确浇水周期', 'Check exact species watering interval', 'Calcolatore frequenza annaffiature'),
      statusFmt: t('{group} · 出行 {trip} 天 · 预估独立续航约 {cap} 天 · {status}', '{group} · {trip}-day trip · ~{cap}-day solo buffer · {status}', '{group} · Viaggio {trip} giorni · Autonomia ~{cap} g · {status}'),
      copied: t('已复制当前出行养护方案链接', 'Vacation plan link copied', 'Link piano vacanze copiato'),
      pngSaved: t('已导出 4:5 出行养护分享卡（PNG）', 'Saved 4:5 Vacation Prep PNG card', 'Scheda vacanze PNG 4:5 salvata'),
      pngEyebrow: t('绿植养护指南 · 出行假期留守养护卡', 'PLANT CARE GUIDE · VACATION CARE PLAN', 'GUIDA ALLE PIANTE · PIANO VACANZE'),
      pngFooter: t('plant-care-guide.xyz/vacation.html · 免费免登录', 'plant-care-guide.xyz/en-vacation.html · Free & offline', 'plant-care-guide.xyz/it-vacation.html · Gratuito'),
    },
  };

  const makeOpts = (list, defIdx = 0) =>
    list.map((x, idx) => `<option value="${x.id}"${idx === defIdx ? ' selected' : ''}>${esc(x.label)}</option>`).join('');

  const tableRows = groups
    .map(
      (g) =>
        `<tr><th scope="row">${esc(g.short)}</th><td>~${g.safeDays} d</td><td>${esc(g.setup)}</td></tr>`
    )
    .join('\n');

  const faqs = vacationFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '过节探亲、出差旅行 5 天、10 天甚至 3 周，家里植物怎么留守才不渴死又不烂根？输入出行天数、植物耐旱类别、花盆材质与室内温度，立刻判断是否需要托人代养，并生成出发前 48 小时清单与棉绳导水方案。',
      'Heading out for 4 days, 2 weeks, or a month? Enter your trip length, plant thirst level, pot material, and room warmth to see whether plants survive solo, need a cotton capillary wick, or require a mid-trip plant sitter—complete with a 48-hour prep checklist.',
      'Parti per 4 giorni, 2 settimane o un mese? Inserisci durata del viaggio, tipo di pianta, vaso e temperatura di casa per sapere se le piante resistono da sole, se serve uno stoppino in cotone o un controllo a metà viaggio.'
    )
  )}</p>
<form id="vc-form" class="wl-controls" aria-label="${esc(t('规划假期出行室内植物留守养护方案', 'Plan houseplant vacation watering survival strategy', 'Pianifica le cure delle piante durante le vacanze'))}">
  <div class="wl-grid-inputs">
    <label for="vc-trip">${esc(t('1. 出行离开天数', '1. Trip length', '1. Durata del viaggio'))}
      <select id="vc-trip">${makeOpts(trips, 1)}</select>
    </label>
    <label for="vc-group">${esc(t('2. 植物耐旱类别', '2. Plant thirst group', '2. Gruppo di piante'))}
      <select id="vc-group">${makeOpts(groups, 1)}</select>
    </label>
    <label for="vc-pot">${esc(t('3. 花盆材质与大小', '3. Pot material & size', '3. Materiale e misura vaso'))}
      <select id="vc-pot">${makeOpts(pots, 0)}</select>
    </label>
    <label for="vc-climate">${esc(t('4. 离家期间室温', '4. Room temperature while away', '4. Temperatura di casa'))}
      <select id="vc-climate">${makeOpts(climates, 0)}</select>
    </label>
  </div>
  <div class="wl-actions">
    <output id="vc-status" aria-live="polite">${esc(
      t('调整上方 4 项条件，即时测算留守续航天数与出行准备清单。', 'Adjust the 4 fields above to compute your safe solo window and departure checklist.', 'Modifica i 4 campi sopra per calcolare l’autonomia e la lista pre-partenza.')
    )}</output>
    <div class="wl-action-btns">
      <button type="button" id="vc-copy" class="pet-swap-btn">${esc(t('复制出行方案链接', 'Copy plan link', 'Copia link'))}</button>
      <button type="button" id="vc-png" class="pet-swap-btn">${esc(t('保存 4:5 出行卡 (PNG)', 'Save 4:5 card (PNG)', 'Salva scheda PNG'))}</button>
      <button type="button" class="pet-swap-btn" data-print-sheet="1">${esc(t('打印出行单', 'Print sheet', 'Stampa scheda'))}</button>
      <button type="button" id="vc-reset" class="clear-query" hidden>${esc(t('恢复默认', 'Reset', 'Ripristina'))}</button>
    </div>
    <span id="vc-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section id="vc-result" class="cal-spotlight" data-tier="solo" aria-live="polite">
  <h2>${esc(t('常规室内观叶出行 8 天：行前正常浇透沥干即可安稳过关', 'Standard foliage for 8 days: safe solo with a normal pre-trip soak', 'Fogliame standard per 8 giorni: resiste da solo con bagnatura pre-partenza'))}</h2>
  <p>${esc(
    t(
      '启用 JavaScript 可按红陶快干、高温加速蒸发与喜湿植物自动切换棉绳导水或托养方案。',
      'With JavaScript enabled, terracotta drying rates, warm-room evaporation, and thirsty foliage automatically compute wick vs sitter guidance.',
      'Con JavaScript attivo il calcolo considera terracotta, calore della stanza e piante assetate.'
    )
  )}</p>
</section>
<section class="hub-section" id="vc-table-section">
  <h2>${esc(t('4 大类室内植物假期独立留守续航速查表', 'Solo vacation survival buffer by houseplant group', 'Autonomia in vacanza per 4 gruppi di piante'))}</h2>
  <div class="table-scroll">
    <table class="cal-table vc-table">
      <thead>
        <tr>
          <th scope="col">${esc(t('植物类别', 'Plant group', 'Gruppo'))}</th>
          <th scope="col">${esc(t('常规塑料盆舒适续航', 'Typical solo buffer', 'Autonomia tipica'))}</th>
          <th scope="col">${esc(t('关键准备做法', 'Key prep strategy', 'Preparazione chiave'))}</th>
        </tr>
      </thead>
      <tbody>
${tableRows}
      </tbody>
    </table>
  </div>
</section>
<section class="hub-section hub-note" id="vc-more-tools">
  <h2>${esc(t('一键准备代养清单与分组自查', 'Print sitter sheets & check intervals', 'Stampa scheda cure e controlla ritmi'))}</h2>
  <p><a href="${url('garden')}#plan">${esc(t('在「我的花园」打印每盆代养托养手册 →', 'Print My Garden plant-sitter handbook →', 'Stampa la scheda da Il mio giardino →'))}</a> · <a href="${url('travel-water')}#travel-check">${esc(t('出门 15 天三组盆栽分类自查 →', '15-day travel grouping check →', 'Verifica raggruppamento 15 giorni →'))}</a> · <a href="${url('tools')}">${esc(t('全部 50 款免费工具 →', 'All 50 free tools →', 'Tutti i 50 strumenti gratuiti →'))}</a></p>
</section>
<section class="faq-section" id="vc-faq">
  <h2>${esc(t('假期出差植物留守常见问题', 'Vacation houseplant care FAQ', 'Domande frequenti sulle piante in vacanza'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="vacation-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>
<script defer src="js/share-card.js"></script>
<script defer src="js/vacation.js"></script>`;
}
