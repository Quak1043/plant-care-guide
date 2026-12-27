const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function feedCalcFaqs(i) {
  const rows = [
    [
      '为什么刚换完新盆土的室内植物，前 4–6 周千万不要急着施肥？',
      '市售绝大多数通用营养土、泥炭土和观叶配方土在出厂时已经拌入了缓释底肥或启动养分，且刚换盆的细毛根常有微小擦伤。此时再叠加液肥极易让盆内盐分浓度飙升，直接引发“烧根”与叶尖焦黑。等 4–6 周看到新芽稳健冒出后再按半浓度恢复施肥最安全。',
      'Why should I skip fertiliser for 4–6 weeks right after repotting?',
      'Most commercial potting mixes already contain starter nutrients, and freshly disturbed feeder roots are sensitive to excess mineral salts. Adding liquid plant food immediately risks root burn and crispy brown leaf tips—wait 4–6 weeks until fresh growth appears.',
      'Perché conviene non concimare per 4–6 settimane subito dopo un rinvaso?',
      'Quasi tutti i terricci pronti contengono già nutrienti di partenza e le radici appena spostate sono molto sensibili ai sali minerali. Concimare subito può bruciare le punte: attendi 4–6 settimane fino ai nuovi germogli.',
    ],
    [
      '捕蝇草、白发藓等食虫植物和苔藓可以施普通花肥吗？',
      '绝对不可以！捕蝇草、茅膏菜与苔藓原产贫瘠沼泽或酸性岩面，根系对常规氮磷钾矿盐极度敏感，哪怕极少量通用观叶液肥也会在几天内导致根系焦黑死亡。它们只应使用纯净水、雨水或蒸馏水，完全不向基质中施普通化肥。',
      'Can I fertilise a Venus flytrap or terrarium moss with diluted houseplant food?',
      'Never. Venus flytraps and cushion moss evolved in mineral-poor bogs and acidic surfaces—even weak standard NPK fertiliser burns their roots rapidly. Water strictly with distilled water or rainwater and keep soil fertiliser-free.',
      'Posso concimare la dionea o il muschio con concime liquido diluito?',
      'Mai: dionea e muschio vivono in ambienti poverissimi di sali e anche un concime molto diluito brucia rapidamente le radici. Usa solo acqua distillata o piovana senza alcun fertilizzante.',
    ],
    [
      '肥料瓶上的 NPK 比例（如 3-1-2、10-10-10）分别代表什么，室内观叶选哪种？',
      'N 代表氮（促长绿叶与枝茎）、P 代表磷（促根与花芽分化）、K 代表钾（增强抗逆与茎干结实）。绝大多数室内观叶植物（绿萝、龟背竹、琴叶榕、竹芋）最适合偏高氮或均衡型（如 3-1-2、20-20-20 稀释半量）；开花期植物（茉莉、栀子、蟹爪兰）可换含磷钾略高的均衡花肥；兰花则优先选不含尿素（Urea-free）的专用兰花肥。',
      'What do NPK numbers like 3-1-2 or 10-10-10 mean for indoor plants?',
      'N (Nitrogen) drives green foliage, P (Phosphorus) supports roots and blooms, and K (Potassium) strengthens overall vigour. Foliage houseplants thrive on balanced or nitrogen-leaning blends (such as 3-1-2 or half-strength 10-10-10), bloomers benefit from balanced bloom formulas, and epiphytic orchids prefer urea-free orchid fertilisers.',
      'Cosa significano i numeri NPK (es. 3-1-2 o 10-10-10) per le piante da interno?',
      'N (Azoto) favorisce le foglie verdi, P (Fosforo) sostiene radici e fioriture, K (Potassio) rafforza i tessuti. Le piante verdi preferiscono formule bilanciate o ricche di azoto a metà dose; le orchidee epifite richiedono concimi senza urea.',
    ],
    [
      '怎么判断是不是施肥过量烧根？花盆边长白霜该怎么处理？',
      '若老叶边缘焦褐、盆边或土表结出硬白盐霜、浇水后仍萎蔫，大概率是肥盐累积。立刻停肥，将花盆放到水槽里用室温清水缓慢浇透 3–4 倍盆体积的水做“彻底淋洗（Flush）”，让多余盐分从底孔冲走，沥干后至少停肥 1 个月。',
      'How can I fix fertiliser salt burn or white crust on potting mix?',
      'Stop feeding immediately and flush the pot thoroughly in a sink with room-temperature plain water—pouring roughly 3–4× the pot volume slowly through the drainage holes to wash dissolved salts away. Let drain completely and skip feeding for at least a month.',
      'Come rimediare a un eccesso di concime o alla crosta bianca salina sul terriccio?',
      'Sospendi subito il concime e fai un lavaggio abbondante nel lavandino versando lentamente acqua a temperatura ambiente (circa 3–4 volte il volume del vaso) per dilavare i sali dai fori di scolo, poi non concimare per almeno un mese.',
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function feedCalcFaqJsonLd(i, canonical) {
  const items = feedCalcFaqs(i);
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

export function renderFeedCalcHub(i, url, t) {
  const groups = [
    {
      id: 'foliage',
      label: t('常规观叶与天南星科（绿萝 / 龟背竹 / 心叶蔓绿绒 / 吊兰 / 发财树）', 'Tropical foliage & aroids (Pothos, Monstera, philodendron, spider, money tree)', 'Fogliame tropicale e aracee (Pothos, Monstera, filodendro, falangio)'),
      short: t('观叶与天南星科', 'Tropical foliage', 'Fogliame tropicale'),
      npk: '3-1-2 / 20-20-20',
      strength: '50%',
      cadenceSpring: t('每 2–4 周 1 次', 'Every 2–4 weeks', 'Ogni 2–4 settimane'),
      cadenceAutumn: t('每 6 周 1 次（半量）', 'Every 6 weeks (half)', 'Ogni 6 settimane (metà)'),
      flush: t('每 2–3 个月清水淋洗 1 次', 'Flush with plain water every 2–3 months', 'Lavaggio con acqua ogni 2–3 mesi'),
    },
    {
      id: 'sensitive',
      label: t('敏感薄叶类（孔雀竹芋 / 豹纹竹芋 / 波士顿蕨 / 椒草 / 白掌）', 'Salt-sensitive foliage (Calathea, prayer plant, ferns, peace lily, peperomia)', 'Foglie sensibili ai sali (Calatea, maranta, felci, spatifillo)'),
      short: t('竹芋、蕨类与白掌', 'Calathea, ferns & peace lily', 'Calatee, felci e spatifillo'),
      npk: '10-10-10 / 3-1-2',
      strength: '25–50%',
      cadenceSpring: t('每 4 周 1 次（1/4–1/2 浓度）', 'Every 4 weeks at 1/4–1/2 strength', 'Ogni 4 settimane a 1/4–1/2 dose'),
      cadenceAutumn: t('每 6–8 周 1 次（1/4 浓度）', 'Every 6–8 weeks at 1/4 strength', 'Ogni 6–8 settimane a 1/4 dose'),
      flush: t('每月用过滤水淋洗防焦边', 'Flush monthly with filtered water', 'Lavaggio mensile con acqua filtrata'),
    },
    {
      id: 'bloom',
      label: t('开花灌木与节日花（茉莉 / 栀子 / 蟹爪兰 / 天堂鸟）', 'Indoor bloomers (Jasmine, gardenia, Christmas cactus, bird of paradise)', 'Piante da fiore (Gelsomino, gardenia, cactus di Natale, strelitzia)'),
      short: t('室内开花植物', 'Flowering houseplants', 'Piante da fiore'),
      npk: '10-15-10 / 15-30-15',
      strength: '50%',
      cadenceSpring: t('生长期与花苞形成前每 2–3 周 1 次', 'Every 2–3 weeks during active budding', 'Ogni 2–3 settimane in crescita e boccioli'),
      cadenceAutumn: t('促花期前转低氮磷钾肥，盛花后停肥', 'Pause heavy feeding once full bloom opens', 'Sospendi concime pesante a fioritura aperta'),
      flush: t('每 2 个月清水淋洗 1 次', 'Flush every 2 months', 'Lavaggio ogni 2 mesi'),
    },
    {
      id: 'orchid',
      label: t('附生兰花（蝴蝶兰 / 石斛兰 — 务必选无尿素兰花肥）', 'Epiphytic orchids (Phalaenopsis, Dendrobium — urea-free formula)', 'Orchidee epifite (Phalaenopsis, Dendrobium — senza urea)'),
      short: t('附生兰花', 'Epiphytic orchids', 'Orchidee epifite'),
      npk: t('20-20-20（无尿素）', '20-20-20 (Urea-free)', '20-20-20 (Senza urea)'),
      strength: '25%',
      cadenceSpring: t('“薄肥勤施”：每 3 次浇水带 2 次 1/4 肥，第 4 次纯水冲洗', 'Weakly, weekly: 1/4 strength 3× then 1 plain-water flush', '1/4 dose per 3 bagnature poi 1 lavaggio con sola acqua'),
      cadenceAutumn: t('每 3–4 周 1/4 浓度', '1/4 strength every 3–4 weeks', '1/4 dose ogni 3–4 settimane'),
      flush: t('每第 4 次浇水必须纯水淋洗树皮', 'Flush bark every 4th watering', 'Lava la corteccia ogni 4ª bagnatura'),
    },
    {
      id: 'succulent',
      label: t('多肉、仙人掌与耐旱类（玉树 / 芦荟 / 虎皮兰 / 金钱树 / 佛珠）', 'Succulents, cacti, snake & ZZ plants (low-nutrient growers)', 'Succulente, cactus, sansevieria e ZZ (basso fabbisogno)'),
      short: t('多肉与极耐旱类', 'Succulents, snake & ZZ', 'Succulente, sansevieria e ZZ'),
      npk: '2-7-7 / 5-10-10',
      strength: '25–50%',
      cadenceSpring: t('春夏仅每 6–8 周施 1 次低氮薄肥', 'Once every 6–8 weeks in spring/summer only', 'Solo ogni 6–8 settimane in primavera-estate'),
      cadenceAutumn: t('立秋后直接停肥', 'Stop feeding in autumn', 'Sospendi già in autunno'),
      flush: t('半年轻淋洗 1 次防盆壁盐霜', 'Gentle flush every 6 months', 'Lavaggio leggero ogni 6 mesi'),
    },
    {
      id: 'carnivorous',
      label: t('食虫植物与苔藓（捕蝇草 / 白发藓 — 严禁土施化肥！）', 'Carnivorous plants & moss (Venus flytrap, cushion moss — ZERO fertiliser)', 'Carnivore e muschio (Dionea, muschio cuscino — ZERO concime)'),
      short: t('食虫与苔藓（禁肥）', 'Carnivorous & moss (NO feed)', 'Carnivore e muschio (NO concime)'),
      npk: t('严禁施化肥（0-0-0）', 'NEVER fertilise (0-0-0)', 'MAI concimare (0-0-0)'),
      strength: '0%',
      cadenceSpring: t('全年严禁往基质加肥，仅用纯净水/雨水', 'Zero soil fertiliser year-round; distilled/rainwater only', 'Zero concime tutto l’anno; solo acqua distillata o piovana'),
      cadenceAutumn: t('严禁施肥', 'Zero fertiliser', 'Zero concime'),
      flush: t('误加自来水或肥料时立即用纯净水反复淋洗', 'Flush immediately with distilled water if contaminated', 'Lava subito con acqua distillata in caso di errore'),
    },
  ];

  const seasons = [
    { id: 'spring', label: t('春 / 夏季活跃生长期（有新叶新芽）', 'Spring / Summer active growth', 'Primavera / Estate crescita attiva') },
    { id: 'autumn', label: t('秋季生长放缓期', 'Autumn slowing growth', 'Autunno crescita rallentata') },
    { id: 'winter', label: t('冬季低温短日照休眠期（无强补光灯）', 'Winter dormancy (no strong grow light)', 'Inverno riposo (senza lampada potente)') },
  ];

  const states = [
    { id: 'ready', label: t('已定植 2 个月以上且健康生长', 'Established > 2 months & healthy', 'Stabile da oltre 2 mesi e sana') },
    { id: 'repotted', label: t('刚换过新营养土不到 6 周', 'Freshly repotted < 6 weeks ago', 'Appena rinvasata (< 6 settimane)') },
    { id: 'stressed', label: t('正在黄叶、烂根、枯萎或虫害恢复期', 'Stressed, yellowing, root-rot or pest recovery', 'Stressata, foglie gialle o recupero radici') },
  ];

  const payload = {
    groups,
    seasons,
    states,
    labels: {
      statusFeed: t('可以正常按薄肥节奏施用', 'Safe to feed on schedule', 'Puoi concimare regolarmente'),
      statusLight: t('仅施低浓度薄肥', 'Feed lightly (reduced strength)', 'Concima solo a dose ridotta'),
      statusHold: t('现在暂停施肥！', 'PAUSE fertilising right now', 'SOSPENDI il concime ora'),
      statusNever: t('全年禁止向基质施肥！', 'NEVER fertilise soil!', 'NON concimare mai il substrato!'),
      headlineNever: t('{group}：严禁施用任何常规花肥，只需纯净水/雨水！', '{group}: NEVER add fertiliser—distilled or rainwater only!', '{group}: NON usare mai concimi, solo acqua distillata o piovana!'),
      headlineRepotted: t('刚换新土不足 6 周：暂停施肥，避免底肥叠加烧根！', 'Pause feeding for 4–6 weeks—fresh potting mix already holds starter nutrients', 'Sospendi per 4–6 settimane: il terriccio nuovo ha già nutrienti'),
      headlineStressed: t('病弱或黄叶恢复期禁用肥！先排查烂根/光照再谈追肥', 'Hold fertiliser while stressed—feeding a sick plant burns weak roots', 'Non concimare una pianta stressata: risolvi prima radici e luce'),
      headlineWinter: t('冬季休眠期暂停施肥（除非配了全光谱补光灯且持续冒新叶）', 'Pause fertilising during winter rest unless growing actively under LEDs', 'Sospendi il concime in inverno (salvo crescita attiva sotto LED)'),
      headlineFeed: t('{group}：推荐 {npk}（按标签 {strength} 稀释），{cadence}', '{group}: use {npk} at {strength} label strength — {cadence}', '{group}: usa {npk} al {strength} della dose — {cadence}'),
      npkTitle: t('推荐 NPK 配方与稀释比例', 'Recommended NPK & dilution safety', 'Formula NPK e diluizione sicura'),
      npkBody: t('推荐配比：{npk} · 稀释强度：按瓶身标注的 {strength}（永远“先浇少量清水湿土再施液肥”，绝不干土灌浓肥）。', 'Target ratio: {npk} · Safe strength: {strength} of label rate. Always lightly pre-moisten dry soil with plain water before feeding to avoid root burn.', 'Formula: {npk} · Dose sicura: {strength} dell’etichetta. Inumidisci sempre prima il terriccio asciutto per proteggere le radici.'),
      cadenceTitle: t('施肥周期与淋洗防盐霜', 'Cadence & salt-flush schedule', 'Ritmo e lavaggio sali'),
      cadenceBody: t('本季节奏：{cadence}。防盐霜维护：{flush}。', 'Seasonal rhythm: {cadence}. Salt prevention: {flush}.', 'Ritmo stagionale: {cadence}. Prevenzione sali: {flush}.'),
      holdBody: t('施肥是给健康生长中的植物“锦上添花”，绝不是治黄叶的药。此时停肥并用清水保持合理干湿循环，反而恢复最快；若盆边已出现白霜，建议在水槽用清水彻底淋洗。', 'Fertiliser fuels active growth—it is never medicine for yellowing or struggling roots. Pausing plant food now protects delicate feeder roots while the plant recovers.', 'Il concime nutre una pianta sana in crescita, non cura radici deboli o foglie gialle. Sospenderlo ora protegge l’apparato radicale durante la ripresa.'),
      linksTitle: t('精准量取与排障工具', 'Exact dosing & troubleshooting tools', 'Strumenti per dosi e diagnosi'),
      linkDose: t('打开液肥小水壶精确毫升换算器', 'Exact ml-per-jug liquid dose calculator', 'Calcolatore ml esatti per brocca'),
      linkCrust: t('盆边白霜盐渍排查自查', 'White soil-crust & salt-flush check', 'Verifica crosta bianca salina'),
      linkCal: t('查看 12 个月季节施肥日历', '12-month seasonal care calendar', 'Calendario mensile cure'),
      statusFmt: t('{group} · {status} · {npk}', '{group} · {status} · {npk}', '{group} · {status} · {npk}'),
      copied: t('已复制当前施肥规划链接', 'Fertiliser plan link copied', 'Link piano concimazione copiato'),
      pngSaved: t('已导出 4:5 施肥规划分享卡（PNG）', 'Saved 4:5 Feeding Plan PNG card', 'Scheda concimazione PNG 4:5 salvata'),
      pngEyebrow: t('绿植养护指南 · 施肥与 NPK 规划卡', 'PLANT CARE GUIDE · FEEDING & NPK PLAN', 'GUIDA ALLE PIANTE · PIANO CONCIMAZIONE'),
      pngFooter: t('plant-care-guide.xyz/feed-calc.html · 免费免登录', 'plant-care-guide.xyz/en-feed-calc.html · Free & offline', 'plant-care-guide.xyz/it-feed-calc.html · Gratuito'),
    },
  };

  const makeOpts = (list, defIdx = 0) =>
    list.map((x, idx) => `<option value="${x.id}"${idx === defIdx ? ' selected' : ''}>${esc(x.label)}</option>`).join('');

  const tableRows = groups
    .map(
      (g) =>
        `<tr><th scope="row">${esc(g.short)}</th><td>${esc(g.npk)}</td><td>${esc(g.strength)}</td><td>${esc(g.cadenceSpring)}</td><td>${esc(g.flush)}</td></tr>`
    )
    .join('\n');

  const faqs = feedCalcFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '室内植物到底该选哪种 NPK 比例、按标签几倍稀释、多久施一次、冬天和刚换盆能不能施肥？选择植物类别、季节与当前健康状态，立刻拿到安全的 NPK 建议、薄肥周期与防盐霜淋洗节奏，彻底告别手抖烧根。',
      'Unsure which NPK ratio your houseplant needs, whether to dilute to half or quarter strength, or when to pause feeding in winter or after repotting? Pick your plant group, season, and condition for a burn-proof feeding and salt-flush plan.',
      'Non sai quale NPK scegliere, se diluire a metà o un quarto, o quando fermarti in inverno e dopo il rinvaso? Scegli tipo di pianta, stagione e stato per ottenere un piano sicuro senza rischi di bruciature.'
    )
  )}</p>
<form id="fc-form" class="wl-controls" aria-label="${esc(t('规划室内植物 NPK 施肥与稀释方案', 'Plan houseplant NPK fertiliser ratio and cadence', 'Pianifica concimazione NPK e diluizione'))}">
  <div class="wl-grid-inputs">
    <label for="fc-group">${esc(t('1. 植物营养需求类别', '1. Plant feeding group', '1. Gruppo nutrizionale'))}
      <select id="fc-group">${makeOpts(groups, 0)}</select>
    </label>
    <label for="fc-season">${esc(t('2. 当前季节', '2. Current season', '2. Stagione attuale'))}
      <select id="fc-season">${makeOpts(seasons, 0)}</select>
    </label>
    <label for="fc-state">${esc(t('3. 植株与换盆状态', '3. Plant & repot status', '3. Stato pianta e rinvaso'))}
      <select id="fc-state">${makeOpts(states, 0)}</select>
    </label>
  </div>
  <div class="wl-actions">
    <output id="fc-status" aria-live="polite">${esc(
      t('调整上方 3 项条件，自动判断是否该施肥及推荐 NPK 与安全稀释比例。', 'Adjust the 3 fields above to see whether to feed now, your NPK ratio, and safe dilution.', 'Modifica i 3 campi sopra per sapere se concimare, formula NPK e diluizione sicura.')
    )}</output>
    <div class="wl-action-btns">
      <button type="button" id="fc-copy" class="pet-swap-btn">${esc(t('复制施肥方案链接', 'Copy plan link', 'Copia link'))}</button>
      <button type="button" id="fc-png" class="pet-swap-btn">${esc(t('保存 4:5 施肥卡 (PNG)', 'Save 4:5 card (PNG)', 'Salva scheda PNG'))}</button>
      <button type="button" class="pet-swap-btn" data-print-sheet="1">${esc(t('打印施肥单', 'Print sheet', 'Stampa scheda'))}</button>
      <button type="button" id="fc-reset" class="clear-query" hidden>${esc(t('恢复默认', 'Reset', 'Ripristina'))}</button>
    </div>
    <span id="fc-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section id="fc-result" class="cal-spotlight" data-action="feed" aria-live="polite">
  <h2>${esc(t('观叶与天南星科：推荐 3-1-2 / 20-20-20（按标签 50% 稀释），每 2–4 周 1 次', 'Tropical foliage: 3-1-2 / 20-20-20 at 50% strength every 2–4 weeks', 'Fogliame tropicale: 3-1-2 / 20-20-20 al 50% ogni 2–4 settimane'))}</h2>
  <p>${esc(
    t(
      '启用 JavaScript 可自动拦截刚换盆、冬季休眠、病弱黄叶与食虫禁肥情况，并给出防盐霜淋洗节奏。',
      'With JavaScript enabled, freshly repotted holds, winter dormancy pauses, and carnivorous no-fertiliser alerts update live above.',
      'Con JavaScript attivo il piano riconosce rinvasi recenti, riposo invernale e divieto di concime per carnivore.'
    )
  )}</p>
</section>
<section class="hub-section" id="fc-table-section">
  <h2>${esc(t('6 大类室内植物 NPK 比例、稀释强度与淋洗周期速查表', 'Indoor plant NPK ratios, safe dilution & flush reference table', 'Tabella NPK, diluizione sicura e lavaggi per 6 gruppi'))}</h2>
  <div class="table-scroll">
    <table class="cal-table fc-table">
      <thead>
        <tr>
          <th scope="col">${esc(t('植物类别', 'Plant group', 'Gruppo'))}</th>
          <th scope="col">${esc(t('推荐 NPK', 'NPK ratio', 'Formula NPK'))}</th>
          <th scope="col">${esc(t('安全稀释', 'Safe strength', 'Diluizione'))}</th>
          <th scope="col">${esc(t('春夏周期', 'Spring/summer', 'Primavera/estate'))}</th>
          <th scope="col">${esc(t('淋洗防盐霜', 'Salt flush', 'Lavaggio sali'))}</th>
        </tr>
      </thead>
      <tbody>
${tableRows}
      </tbody>
    </table>
  </div>
</section>
<section class="hub-section hub-note" id="fc-more-tools">
  <h2>${esc(t('配套用量换算与排障', 'Exact dosing & related tools', 'Calcolo dosi e strumenti'))}</h2>
  <p><a href="${url('fertilizer-guide')}#dose">${esc(t('按标签换算小水壶实际加几毫升液肥 →', 'Exact ml-per-jug liquid dose calculator →', 'Calcola i ml esatti per brocca →'))}</a> · <a href="${url('repot-check')}">${esc(t('先判断是否该换盆 →', 'Check if your plant needs repotting first →', 'Verifica se serve prima un rinvaso →'))}</a> · <a href="${url('tools')}">${esc(t('全部 50 款免费工具 →', 'All 50 free tools →', 'Tutti i 50 strumenti gratuiti →'))}</a></p>
</section>
<section class="faq-section" id="fc-faq">
  <h2>${esc(t('室内植物施肥与 NPK 常见问题', 'Houseplant fertilising & NPK FAQ', 'Domande frequenti su concimazione e NPK'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="feed-calc-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>
<script defer src="js/share-card.js"></script>
<script defer src="js/feed-calc.js"></script>`;
}
