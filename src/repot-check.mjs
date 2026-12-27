const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function repotCheckFaqs(i) {
  const rows = [
    [
      '刚从花市或网上买回家的植物，需要立刻换盆换土吗？',
      '只要原盆没有明显积水发臭、根颈黑腐或严重虫害，建议先留在原塑料育苗盆里适应新家光照和湿度 2–4 周再换盆。同时更换环境与动根最容易引发大面积黄叶掉叶；如果原土是死板发硬的田园黄泥且浇透后几天仍泥泞发臭，则属于应急洗根换土，不受等待期限制。',
      'Should I repot a brand-new houseplant right after bringing it home?',
      'Unless the nursery mix is waterlogged, sour-smelling, or infested, wait 2–4 weeks so the plant adjusts to your home light and humidity first. Changing rooms and disturbing roots at the same time triggers avoidable leaf drop.',
      'Conviene rinvasare subito una pianta appena comprata?',
      'Se il terriccio del vivaio non è fradicio, maleodorante o infestato, aspetta 2–4 settimane per far adattare la pianta alla luce di casa. Cambiare ambiente e toccare le radici insieme provoca spesso caduta di foglie.',
    ],
    [
      '换盆时新花盆应该比旧盆大多少厘米？一步换大盆为什么容易烂根？',
      '小中盆（原盆直径 ≤ 15 cm）新盆只加大 2–3 cm 直径即可；大盆（> 15 cm）加大 3–5 cm 为宜。若一次跨大 8–10 cm，根团外围厚厚一圈无根新土长期吸饱水干不透，会迅速闷窒息根系引发烂根，尤其对虎皮兰、金钱树、多肉和兰花最致命。',
      'How many centimetres bigger should a new pot be—and why does sizing up too fast cause root rot?',
      'Step up just 2–3 cm (about 1 inch) in diameter for pots up to 15 cm, or 3–5 cm (1.5–2 inches) for larger floor pots. Jumping two sizes leaves a thick ring of empty wet potting mix with no roots to drink it, starving roots of oxygen.',
      'Di quanti centimetri deve essere più grande il nuovo vaso e perché un vaso troppo largo fa marcire le radici?',
      'Aumenta il diametro di soli 2–3 cm per vasi fino a 15 cm, oppure di 3–5 cm per piante grandi da pavimento. Un vaso troppo largo trattiene molta terra umida senza radici, soffocando l’apparato radicale.',
    ],
    [
      '哪些室内植物其实更喜欢“小盆紧一点”，不用急着频繁换盆？',
      '虎皮兰、金钱树、吊兰、白掌、球兰、蟹爪兰和绝大多数附生兰花都偏好略微紧凑的根系空间（通常 2–3 年才换一次盆）。只要植株仍然稳稳站立、浇水能润透且没长出明显硬盐壳，略紧一点反而比大盆更容易开花且少烂根。',
      'Which houseplants actually prefer being slightly root-bound?',
      'Snake plants, ZZ plants, spider plants, peace lilies, hoyas, Christmas cacti, and epiphytic orchids perform best slightly snug in their pots and typically need upsizing only every 2–3 years unless roots crack the pot or stop absorbing water.',
      'Quali piante da interno preferiscono stare leggermente strette nel vaso?',
      'Sansevieria, Zamioculcas, falangio, spatifillo, hoya, cactus di Natale e orchidee epifite crescono meglio in vasi proporzionati e di solito vanno rinvasate solo ogni 2–3 anni.',
    ],
    [
      '冬天室内植物可以换盆吗？什么情况必须立刻应急换盆？',
      '常规“换大一号盆”建议留到春季气温稳定回暖、植物冒新芽时进行，服盆最快；但如果已经出现盆土长期酸臭不干、根系发黑滑烂、或花盆被根撑裂倒伏，无论冬夏都必须立刻脱盆修根换透气新土（且应急救根应换回原尺寸或更小一号盆，绝不能换大盆）。',
      'Can I repot a houseplant in winter, or should I wait until spring?',
      'Save routine upsizing for spring when active growth speeds root recovery. However, if you smell sour rot, see mushy black stems, or roots have cracked the container, perform an emergency rescue repot immediately—using the same size or a slightly smaller pot after trimming dead roots.',
      'Si può rinvasare una pianta da interno in inverno?',
      'Rimanda i rinvasi ordinari alla primavera quando la ripresa vegetativa aiuta le radici. Se però c’è marciume radicale, cattivo odore o il vaso è spaccato, intervieni subito usando un vaso uguale o più piccolo dopo aver pulito le radici marce.',
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function repotCheckFaqJsonLd(i, canonical) {
  const items = repotCheckFaqs(i);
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

export function renderRepotCheckHub(i, url, t) {
  const groups = [
    {
      id: 'aroid',
      label: t('天南星科与快长观叶（龟背竹 / 绿萝 / 心叶蔓绿绒 / 吊兰）', 'Fast-growing foliage & aroids (Monstera, pothos, philodendron, spider)', 'Aracee e fogliame veloce (Monstera, pothos, filodendro, falangio)'),
      short: t('天南星科与观叶', 'Aroids & foliage', 'Aracee e fogliame'),
      snugBonus: 0,
      soilPreset: 'aroid',
      stepSmall: 3,
      stepLarge: 5,
      cadence: t('每 1–2 年', 'Every 1–2 years', 'Ogni 1–2 anni'),
    },
    {
      id: 'snug',
      label: t('喜小盆慢长类（虎皮兰 / 金钱树 / 球兰 / 蟹爪兰 / 白掌）', 'Snug-root lovers (Snake plant, ZZ, hoya, Christmas cactus, peace lily)', 'Amanti dei vasi stretti (Sansevieria, ZZ, hoya, spatifillo)'),
      short: t('喜紧凑慢长类', 'Snug-root lovers', 'Amanti vaso stretto'),
      snugBonus: -18,
      soilPreset: 'snake',
      stepSmall: 2,
      stepLarge: 3,
      cadence: t('每 2–3 年', 'Every 2–3 years', 'Ogni 2–3 anni'),
    },
    {
      id: 'succulent',
      label: t('多肉与沙漠仙人掌（玉树 / 芦荟 / 佛珠 / 桃蛋 / 金琥）', 'Succulents & desert cacti (Jade, aloe, string of pearls, golden barrel)', 'Succulente e cactus (Giada, aloe, rosario, cactus)'),
      short: t('多肉与仙人掌', 'Succulents & cacti', 'Succulente e cactus'),
      snugBonus: -12,
      soilPreset: 'succulent',
      stepSmall: 2,
      stepLarge: 3,
      cadence: t('每 2–3 年', 'Every 2–3 years', 'Ogni 2–3 anni'),
    },
    {
      id: 'orchid',
      label: t('附生兰花（蝴蝶兰 / 石斛兰 — 树皮或水苔基质）', 'Epiphytic orchids (Phalaenopsis, Dendrobium in bark or moss)', 'Orchidee epifite (Phalaenopsis, Dendrobium in corteccia o sfagno)'),
      short: t('附生兰花', 'Orchids', 'Orchidee'),
      snugBonus: -10,
      soilPreset: 'orchid',
      stepSmall: 2,
      stepLarge: 2,
      cadence: t('每 1.5–2 年换新树皮', 'Fresh bark every 1.5–2 yrs', 'Corteccia nuova ogni 1,5–2 anni'),
    },
    {
      id: 'tree',
      label: t('客厅大型木本与棕榈（琴叶榕 / 橡皮树 / 发财树 / 天堂鸟 / 棕榈）', 'Floor trees & palms (Fiddle-leaf fig, rubber plant, money tree, palms)', 'Grandi piante e palme (Ficus lyrata, elastica, pachira, palme)'),
      short: t('大盆树与棕榈', 'Floor trees & palms', 'Grandi piante e palme'),
      snugBonus: -5,
      soilPreset: 'ficus',
      stepSmall: 3,
      stepLarge: 5,
      cadence: t('每 2–3 年或表土换新', 'Every 2–3 yrs or top-dress', 'Ogni 2–3 anni o rincalzo'),
    },
  ];

  const rootClues = [
    { id: 'burst', score: 45, label: t('白根从底孔成团钻出、贴壁绕满厚圈，或花盆已被撑变形', 'Dense circling roots bursting from drainage holes or warping the pot', 'Radici fitte che escono dai fori o deformano il vaso') },
    { id: 'fast', score: 35, label: t('浇水几秒就顺缝哗哗漏底，刚浇透 2–3 天又干到发蔫', 'Water runs straight through in seconds and soil dries in 2–3 days', 'L’acqua scola subito via e il vaso asciuga in 2–3 giorni') },
    { id: 'peek', score: 18, label: t('底孔刚探出 1–2 根细白根尖，土团仍较松软', 'Just 1–2 fine root tips peeking out; mix still holds water well', 'Solo 1–2 punte di radici visibili sotto, terriccio ancora sano') },
    { id: 'none', score: 5, label: t('看不到露根，盆土看着还很宽裕', 'No visible roots crowding the pot or drainage holes', 'Nessuna radice affollata visibile') },
  ];

  const ages = [
    { id: 'new', score: 0, label: t('不到 6 个月（含刚买回不久）', 'Under 6 months (or recently bought)', 'Meno di 6 mesi (o appena comprata)') },
    { id: 'mid', score: 15, label: t('6–18 个月', '6–18 months', '6–18 mesi') },
    { id: 'old', score: 28, label: t('18–36 个月（土表开始结硬或下沉）', '18–36 months (soil compacting or sinking)', '18–36 mesi (terriccio compatto o calato)') },
    { id: 'ancient', score: 38, label: t('超过 3 年未换土（板结、树皮腐烂或长厚白盐霜）', '3+ years (compacted mix, broken-down bark, or heavy salt crust)', 'Oltre 3 anni (terriccio esaurito o crosta salina)') },
  ];

  const seasons = [
    { id: 'spring', score: 20, label: t('春 / 初夏活跃生长期（最佳换盆季）', 'Spring / early summer active growth (ideal)', 'Primavera / inizio estate (stagione ideale)') },
    { id: 'autumn', score: 8, label: t('夏末 / 秋季（温和过渡期）', 'Late summer / autumn (mild transition)', 'Fine estate / autunno (transizione)') },
    { id: 'winter', score: -12, label: t('冬季低温短日照休眠期', 'Winter low-light dormancy', 'Inverno riposo vegetativo') },
  ];

  const healths = [
    { id: 'healthy', label: t('健康生长中（有新芽或状态稳定）', 'Healthy / actively growing', 'Sana / in crescita') },
    { id: 'rot', label: t('疑似烂根应急（土久湿发臭、茎基发软发黑）', 'Suspected root rot (sour soggy mix / mushy stems)', 'Sospetto marciume radicale (odore acre / fusti molli)') },
    { id: 'bloom', label: t('正在满枝开花或刚长出大量花苞', 'In full bloom or carrying developing buds', 'In piena fioritura o piena di boccioli') },
    { id: 'justbought', label: t('刚买回家不到 3 周（还在缓苗适应期）', 'Just brought home < 3 weeks ago', 'Appena portata a casa (< 3 settimane)') },
  ];

  const payload = {
    groups,
    rootClues,
    ages,
    seasons,
    healths,
    labels: {
      statusEmergency: t('立刻应急救根换土！', 'Emergency rescue repot NOW', 'Rinvaso di emergenza SUBITO'),
      statusReady: t('适合现在换盆（得分 {score}/100）', 'Ready to repot now ({score}/100)', 'Pronta al rinvaso ora ({score}/100)'),
      statusSoon: t('暂可缓一缓 · 先换表土或等春季（{score}/100）', 'Wait or top-dress for now ({score}/100)', 'Attendi o rinnova la superficie ({score}/100)'),
      statusHold: t('现在先别换盆！（得分 {score}/100）', 'Hold off on repotting ({score}/100)', 'Non rinvasare ora ({score}/100)'),
      headlineEmergency: t('立刻脱盆修剪黑烂根，换回 {same} cm 同口径（或更小）透气新盆！', 'Unpot immediately, trim mushy roots & repot into a {same} cm (or smaller) airy pot!', 'Svasa subito, elimina le radici marce e usa un vaso da {same} cm o più piccolo!'),
      headlineJustBought: t('刚买回不足 3 周：先原盆缓苗 2–4 周，等稳住再考虑换 {next} cm 盆', 'Wait 2–4 weeks to acclimate first before upsizing from {cur} cm to {next} cm', 'Attendi 2–4 settimane per l’acclimatazione prima di passare da {cur} a {next} cm'),
      headlineBloom: t('正在盛花/孕蕾期：等花谢后再换 {next} cm 新盆，避免震根掉花苞', 'Wait until blooms fade before upsizing to {next} cm so buds don’t drop', 'Attendi fine fioritura prima di passare a {next} cm per non perdere i boccioli'),
      headlineReady: t('可以安排换盆！从 {cur} cm 温和升级到 {next} cm 带底孔新盆', 'Good to repot! Step up gently from {cur} cm to a {next} cm pot with drainage', 'Puoi rinvasare! Passa gradualmente da {cur} cm a un vaso drenante da {next} cm'),
      headlineSoon: t('目前不急着换大盆：可先刮去 3 cm 旧表土换新土，等春季再升到 {next} cm', 'No rush yet: top-dress the top 3 cm with fresh mix or wait for spring ({next} cm)', 'Nessuna fretta: rinnova i primi 3 cm di terriccio e valuta {next} cm in primavera'),
      headlineHold: t('完全不用换盆：继续留在 {cur} cm 原盆里更安全、更不易积水烂根', 'Keep it in its {cur} cm pot—upsizing now adds root-rot risk with little benefit', 'Lasciala nel vaso da {cur} cm: un vaso più largo ora aumenterebbe il rischio marciume'),
      sizeTitle: t('精准新盆口径与增量控制', 'Exact safe pot diameter', 'Diametro sicuro del nuovo vaso'),
      sizeBodyNormal: t('当前盆径 {cur} cm → 推荐新盆直径约 {next} cm（仅单边留出 1–2.5 cm 填土缝隙），约需准备 {litres} 升疏松配土。切忌一步跨大 8 cm 以上。', 'Current {cur} cm → step up to ~{next} cm diameter (leaving just 1–2.5 cm of fresh mix around the root ball), needing roughly {litres} L of airy potting mix.', 'Vaso attuale {cur} cm → passa a ~{next} cm di diametro (solo 1–2,5 cm di margine laterale), preparando circa {litres} L di substrato arioso.'),
      sizeBodyEmergency: t('烂根修剪后根团会变小，切忌换大盆！洗净消毒原 {cur} cm 盆或降级到 {smaller} cm 透气红陶/控根盆，配高颗粒透气土并停肥 6 周。', 'After trimming dead roots, the root ball shrinks—never upsize! Reuse a sanitised {cur} cm pot or downsize to {smaller} cm with chunky airy mix and skip fertiliser for 6 weeks.', 'Dopo aver tagliato le radici marce la zolla si riduce: non allargare il vaso! Riusa il vaso da {cur} cm pulito o scendi a {smaller} cm con substrato molto drenante.'),
      actionTitle: t('操作要点与换后缓苗', 'Step-by-step action & aftercare', 'Passi pratici e cure post-rinvaso'),
      actionReady: t('换盆前 2 天轻微润土方便脱盆；轻抖旧松散土但别暴力扯断细白根；新盆务必有底孔，换完后放明亮散射光处缓苗 10 天、停肥 4–6 周。', 'Water lightly 2 days prior so the root ball slides out cleanly; loosen outer circling roots gently without stripping fine hairs; keep in bright indirect light and skip fertiliser for 4–6 weeks.', 'Bagna leggermente 2 giorni prima per sfilare bene la zolla; allenta piano le radici esterne, tieni in luce diffusa e sospendi il concime per 4–6 settimane.'),
      actionHold: t('对于「{group}」（通常 {cadence} 换一次），略紧凑的根系环境反而能加速干湿循环、减少烂根。若旧土板结，只铲除最表层 2–3 cm 换新营养土即可。', 'For {group} (typically repotted {cadence}), slightly snug roots keep moisture cycling safely. If the surface is crusted, simply refresh the top 2–3 cm of mix.', 'Per {group} (rinvaso tipico {cadence}), radici leggermente raccolte riducono i ristagni. Se la superficie è incrostata, sostituisci solo i primi 2–3 cm.'),
      linksTitle: t('换盆配套计算器', 'Companion repotting tools', 'Strumenti utili per il rinvaso'),
      linkSoil: t('一键生成「{group}」专属配土升数', 'Generate {group} potting mix recipe', 'Ricetta substrato per {group}'),
      linkVol: t('按新盆尺寸精算需买几升土', 'Exact tapered pot litres calculator', 'Calcola litri esatti del vaso'),
      linkGuide: t('完整图文换盆与试盆指南', 'Step-by-step repotting guide', 'Guida completa al rinvaso'),
      statusFmt: t('{group} · 换盆指数 {score}/100 · {status}', '{group} · Repot score {score}/100 · {status}', '{group} · Punteggio rinvaso {score}/100 · {status}'),
      copied: t('已复制当前换盆评估链接', 'Repotting check link copied', 'Link verifica rinvaso copiato'),
      pngSaved: t('已导出 4:5 换盆评估分享卡（PNG）', 'Saved 4:5 Repotting Check PNG card', 'Scheda rinvaso PNG 4:5 salvata'),
      pngEyebrow: t('绿植养护指南 · 换盆时机与口径评估卡', 'PLANT CARE GUIDE · REPOTTING CHECK', 'GUIDA ALLE PIANTE · VERIFICA RINVASO'),
      pngFooter: t('plant-care-guide.xyz/repot-check.html · 免费免登录', 'plant-care-guide.xyz/en-repot-check.html · Free & offline', 'plant-care-guide.xyz/it-repot-check.html · Gratuito'),
    },
  };

  const makeOpts = (list, defIdx = 0) =>
    list.map((x, idx) => `<option value="${x.id}"${idx === defIdx ? ' selected' : ''}>${esc(x.label)}</option>`).join('');

  const tableRows = groups
    .map(
      (g) =>
        `<tr><th scope="row">${esc(g.short)}</th><td>${esc(g.cadence)}</td><td>+${g.stepSmall} cm / +${g.stepLarge} cm</td><td><a href="${url('soil-mix')}?preset=${g.soilPreset}">${esc(t('查看推荐配土 →', 'View ideal mix →', 'Vedi substrato →'))}</a></td></tr>`
    )
    .join('\n');

  const faqs = repotCheckFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '拿不准植物到底该不该换盆、冬天能不能动根、或者新花盆该买大几厘米？根据植物品类、露根信号、距上次换土时长、当前季节与健康状态，30 秒算出换盆准备度评分（0–100）与最安全的新盆口径，避免一步换太大盆导致积水烂根。',
      'Not sure whether your houseplant is truly root-bound, safe to repot this season, or how many centimetres wider the next pot should be? Combine plant group, root clues, soil age, season, and health to get an instant 0–100 Repotting Readiness Score and exact safe pot size.',
      'Non sai se la tua pianta ha davvero bisogno di un rinvaso, se è la stagione giusta o di quanti centimetri allargare il vaso? Combina tipo di pianta, radici, età del terriccio, stagione e stato di salute per ottenere subito il punteggio 0–100 e il diametro sicuro.'
    )
  )}</p>
<form id="rc-form" class="wl-controls" aria-label="${esc(t('评估植物是否需要换盆与安全新盆口径', 'Assess houseplant repotting readiness and safe pot size', 'Valuta se rinvasare e la misura sicura del vaso'))}">
  <div class="wl-grid-inputs">
    <label for="rc-group">${esc(t('1. 植物品类', '1. Plant group', '1. Gruppo di piante'))}
      <select id="rc-group">${makeOpts(groups, 0)}</select>
    </label>
    <label for="rc-roots">${esc(t('2. 根系与浇水信号', '2. Root & watering clues', '2. Segnali radici e acqua'))}
      <select id="rc-roots">${makeOpts(rootClues, 0)}</select>
    </label>
    <label for="rc-age">${esc(t('3. 距上次换土时间', '3. Time since last repot', '3. Tempo dall’ultimo rinvaso'))}
      <select id="rc-age">${makeOpts(ages, 2)}</select>
    </label>
    <label for="rc-season">${esc(t('4. 当前季节', '4. Current season', '4. Stagione attuale'))}
      <select id="rc-season">${makeOpts(seasons, 0)}</select>
    </label>
    <label for="rc-health">${esc(t('5. 当前植株状态', '5. Current health / stage', '5. Stato attuale della pianta'))}
      <select id="rc-health">${makeOpts(healths, 0)}</select>
    </label>
    <label for="rc-pot">${esc(t('6. 当前花盆内径（cm）', '6. Current pot diameter (cm)', '6. Diametro vaso attuale (cm)'))}
      <input id="rc-pot" type="number" min="6" max="60" step="1" value="14" required>
    </label>
  </div>
  <div class="wl-actions">
    <output id="rc-status" aria-live="polite">${esc(
      t('调整上方 6 项条件，即时算出换盆准备度评分与安全新盆直径。', 'Adjust any of the 6 fields above to calculate your repotting score and exact next pot size.', 'Modifica i 6 campi sopra per calcolare punteggio e diametro del nuovo vaso.')
    )}</output>
    <div class="wl-action-btns">
      <button type="button" id="rc-copy" class="pet-swap-btn">${esc(t('复制评估链接', 'Copy check link', 'Copia link'))}</button>
      <button type="button" id="rc-png" class="pet-swap-btn">${esc(t('保存 4:5 评估卡 (PNG)', 'Save 4:5 card (PNG)', 'Salva scheda PNG'))}</button>
      <button type="button" class="pet-swap-btn" data-print-sheet="1">${esc(t('打印评估单', 'Print sheet', 'Stampa scheda'))}</button>
      <button type="button" id="rc-reset" class="clear-query" hidden>${esc(t('恢复默认', 'Reset', 'Ripristina'))}</button>
    </div>
    <span id="rc-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section id="rc-result" class="cal-spotlight" data-verdict="ready" data-score="93" aria-live="polite">
  <h2>${esc(t('可以安排换盆！从 14 cm 温和升级到 17 cm 带底孔新盆', 'Good to repot! Step up gently from 14 cm to a 17 cm pot with drainage', 'Puoi rinvasare! Passa gradualmente da 14 cm a un vaso drenante da 17 cm'))}</h2>
  <p>${esc(
    t(
      '启用 JavaScript 可按烂根应急、花期、刚买缓苗期与喜小盆品种自动纠偏，并算出准确新盆口径与配土升数。',
      'With JavaScript enabled, emergency rot overrides, bloom protection, acclimation holds, and exact pot sizing update live above.',
      'Con JavaScript attivo il calcolo riconosce emergenze di marciume, fioriture, acclimatazione e diametro ideale.'
    )
  )}</p>
</section>
<section class="hub-section" id="rc-table-section">
  <h2>${esc(t('5 大类室内植物换盆频率与安全加盆幅度速查表', 'Repotting cadence & safe pot-size step by plant group', 'Frequenza rinvaso e aumento vaso sicuro per gruppo'))}</h2>
  <div class="table-scroll">
    <table class="cal-table rc-table">
      <thead>
        <tr>
          <th scope="col">${esc(t('植物类别', 'Plant group', 'Gruppo'))}</th>
          <th scope="col">${esc(t('常规换盆周期', 'Typical cadence', 'Frequenza tipica'))}</th>
          <th scope="col">${esc(t('安全加盆直径（小盆/大盆）', 'Safe size step (small / large)', 'Aumento sicuro (piccolo / grande)'))}</th>
          <th scope="col">${esc(t('配套配土', 'Ideal mix', 'Substrato'))}</th>
        </tr>
      </thead>
      <tbody>
${tableRows}
      </tbody>
    </table>
  </div>
</section>
<section class="hub-section hub-note" id="rc-more-tools">
  <h2>${esc(t('换盆前后配套工具', 'Companion tools before & after repotting', 'Strumenti collegati al rinvaso'))}</h2>
  <p><a href="${url('soil-mix')}">${esc(t('室内植物配土配方生成器 →', 'Potting Mix Recipe Generator →', 'Generatore ricette substrato →'))}</a> · <a href="${url('repotting-guide')}#soil-volume">${esc(t('圆台花盆用土升数精确估算 →', 'Exact tapered pot litres →', 'Calcolo litri vaso svasato →'))}</a> · <a href="${url('feed-calc')}">${esc(t('换盆后多久才能施肥？查施肥规划器 →', 'When to resume feeding after repotting →', 'Quando concimare dopo il rinvaso →'))}</a> · <a href="${url('tools')}">${esc(t('全部 50 款免费工具 →', 'All 50 free tools →', 'Tutti i 50 strumenti gratuiti →'))}</a></p>
</section>
<section class="faq-section" id="rc-faq">
  <h2>${esc(t('室内植物换盆常见问题', 'Houseplant repotting FAQ', 'Domande frequenti sul rinvaso'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="repot-check-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>
<script defer src="js/share-card.js"></script>
<script defer src="js/repot-check.js"></script>`;
}
