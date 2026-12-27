const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function growLightFaqs(i) {
  const rows = [
    [
      '室内植物补光灯每天应该开几个小时？可以 24 小时一直开着吗？',
      '不可以 24 小时常亮。绝大多数室内植物需要至少 8 小时连续暗期来完成呼吸作用和代谢修复。配合定时插座，观叶植物一般每天开 8–12 小时、多肉和强光开花植物开 10–14 小时即可；光线偏弱时宁可适当拉近安全灯距，也不要整夜亮灯。',
      'How many hours a day should I run a houseplant grow light—can I leave it on 24/7?',
      'Never run grow lights 24 hours a day. Houseplants need at least 8 hours of uninterrupted darkness for cellular respiration and healthy growth. Put your lamp on a simple plug-in timer for 8–12 hours daily for foliage plants or 10–14 hours for sun-loving succulents and cacti.',
      'Per quante ore al giorno tenere accesa una lampada per piante? Si può lasciare accesa 24 ore?',
      'Mai 24 ore su 24: le piante hanno bisogno di almeno 8 ore di buio continuo per respirare e rigenerarsi. Usa un semplice timer da presa per 8–12 ore al giorno con piante da foglia o 10–14 ore con succulente e cactus.',
    ],
    [
      '普通家用白色 LED 台灯或吸顶灯能代替全光谱植物补光灯吗？',
      '普通吸顶灯离花盆通常超过 2 米，到达叶片的有效光子通量（PPFD）几乎可以忽略不计；但如果是一盏 10–15 W 以上、色温 4000K–6500K、带聚光灯罩的亮白 LED 灯泡放在耐阴绿萝或袖珍椰子上方 20–30 cm 处，确实能起到基础补光作用。想养龟背竹、开花植物或多肉，仍建议选择标明真实瓦数与全光谱（CRI ≥ 90）的专用植物 LED 灯。',
      'Can a regular white LED desk bulb replace a full-spectrum grow light?',
      'Ceiling lights sit too far away to help plants, but a bright 4000K–6500K household LED bulb (10–15 W+ with a directional reflector) positioned 20–30 cm above low-light pothos or parlour palms can support modest maintenance growth. For monsteras, flowering plants, or succulents, choose a dedicated full-spectrum LED bulb or bar with verified wattage.',
      'Una normale lampadina LED bianca può sostituire una lampada da coltivazione?',
      'Le luci a soffitto sono troppo lontane per aiutare le piante, ma una lampadina LED bianca fredda/neutra (4000K–6500K, almeno 10–15 W direzionale) a 20–30 cm sopra piante da poca luce come pothos o palma da salotto offre un discreto supporto. Per monstera, fiori o succulente serve invece una lampada LED a spettro completo dedicata.',
    ],
    [
      '补光灯离叶子太近会不会烤伤叶片？怎么看是不是光太强了？',
      '会。即使 LED 摸着不烫手，过高强度的光子能量同样会引起“光漂白”和焦斑，特别是天南星科、孔雀竹芋、玉露和刚出苗的插穗。若靠近灯头的顶叶出现发白褪绿、叶缘发红干卷或叶片向下躲避，立刻将灯具抬高 10–15 cm 或缩短 2 小时开灯时长。',
      'Can LED grow lights still scorch leaves even if they feel cool to the touch?',
      'Yes. Even cool-running LEDs can cause photo-bleaching and crispy edges when hung too close—especially over calatheas, ferns, Haworthia, or fresh cuttings. If top leaves directly under the beam turn pale, bleached, reddish, or curl away, raise the lamp 10–15 cm or cut runtime by 2 hours.',
      'Le lampade LED possono bruciare le foglie anche se non scaldano molto?',
      'Sì: anche un LED poco caldo può causare sbiancamento fotografico e bordi secchi se è troppo vicino, soprattutto su calatee, felci, Haworthia o talee giovani. Se le foglie superiori scoloriscono o si arricciano, alza la lampada di 10–15 cm o riduci di 2 ore il timer.',
    ],
    [
      '为什么宣传“100W 等效”的廉价夹子 USB 植物灯，多肉照了还是徒长？',
      '很多 USB 鹅颈灯标注的是“等效卤素灯瓦数”，实际插电功耗只有 5–12 W，在离叶 30 cm 处有效光强往往低于 50 µmol/m²/s，勉强够耐阴绿萝保命，远远达不到多肉和仙人掌所需的 300+ µmol/m²/s。买灯务必看“实际消耗功率（Actual Wattage）”或灯厂公布的 30 cm PPFD 实测图。',
      'Why do cheap “100W equivalent” clip-on USB grow lights still let succulents stretch?',
      'Many USB gooseneck lamps advertise incandescent-equivalent numbers while drawing only 5–12 actual watts—delivering under 50 µmol/m²/s at 30 cm. That is barely enough for low-light foliage and nowhere near the 300+ µmol/m²/s succulents need to stay compact. Always check actual draw wattage or published PPFD charts at 30 cm.',
      'Perché le lampade USB economiche dichiarate “100W equivalenti” fanno comunque filare le succulente?',
      'Molte lampade USB indicano un valore equivalente ma consumano in realtà solo 5–12 W, erogando meno di 50 µmol/m²/s a 30 cm: abbastanza per mantenere in vita un pothos, ma molto al di sotto dei 300+ µmol/m²/s necessari alle succulente. Controlla sempre i watt reali assorbiti o i valori PPFD a 30 cm.',
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function growLightFaqJsonLd(i, canonical) {
  const items = growLightFaqs(i);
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

export function renderGrowLightHub(i, url, t) {
  const groups = [
    {
      id: 'low',
      label: t('耐阴观叶与蕨类（绿萝 / 虎皮兰 / 金钱树 / 袖珍椰子 / 蕨类）', 'Low-light foliage & ferns (Pothos, snake, ZZ, parlour palm, ferns)', 'Fogliame da poca luce e felci (Pothos, sansevieria, ZZ, palma, felci)'),
      short: t('耐阴观叶与蕨类', 'Low-light foliage & ferns', 'Fogliame da poca luce e felci'),
      minPpfd: 40,
      maxPpfd: 120,
      targetDli: 3.0,
      maxSafePpfd: 220,
      examples: t('绿萝、虎皮兰、金钱树、袖珍椰子、巴西铁树、波士顿蕨', 'Pothos, snake plant, ZZ plant, parlour palm, corn plant, Boston fern', 'Pothos, sansevieria, zamioculcas, palma da salotto, dracena, felci'),
      heightHint: '30–50 cm',
      hoursHint: '8–10 h',
    },
    {
      id: 'indirect',
      label: t('明亮散射光观叶与兰花（龟背竹 / 孔雀竹芋 / 椒草 / 蝴蝶兰 / 吊兰）', 'Bright indirect tropicals & orchids (Monstera, calathea, peperomia, Phalaenopsis)', 'Tropicali da luce diffusa e orchidee (Monstera, calatea, peperomia, Phalaenopsis)'),
      short: t('散射光观叶与兰花', 'Bright indirect & orchids', 'Luce diffusa e orchidee'),
      minPpfd: 100,
      maxPpfd: 240,
      targetDli: 6.5,
      maxSafePpfd: 360,
      examples: t('龟背竹、孔雀竹芋、西瓜皮椒草、蝴蝶兰、发财树、吊兰、空气凤梨', 'Monstera, peacock calathea, peperomia, moth orchid, money tree, spider plant, air plant', 'Monstera, calatea pavone, peperomia, Phalaenopsis, pachira, falangio, Tillandsia'),
      heightHint: '25–40 cm',
      hoursHint: '9–12 h',
    },
    {
      id: 'bright',
      label: t('喜强光大树与开花花卉（琴叶榕 / 天堂鸟 / 橡皮树 / 茉莉 / 栀子）', 'Bright floor trees & flowering plants (Fiddle-leaf fig, bird of paradise, jasmine)', 'Grandi piante da luce intensa e fiori (Ficus lyrata, strelitzia, gelsomino)'),
      short: t('强光大树与开花花', 'Bright trees & bloomers', 'Grandi piante e fiorite'),
      minPpfd: 200,
      maxPpfd: 420,
      targetDli: 11.0,
      maxSafePpfd: 600,
      examples: t('琴叶榕、橡皮树、天堂鸟、荷兰铁、茉莉花、栀子花、铜钱草', 'Fiddle-leaf fig, rubber plant, bird of paradise, yucca, Arabian jasmine, gardenia', 'Ficus lyrata, Ficus elastica, strelitzia, yucca, gelsomino, gardenia'),
      heightHint: '20–35 cm',
      hoursHint: '10–13 h',
    },
    {
      id: 'succulent',
      label: t('全日照多肉、仙人掌与食虫植物（桃蛋 / 熊童子 / 芦荟 / 金琥 / 捕蝇草）', 'Sun-loving succulents, cacti & flytraps (Echeveria, aloe, golden barrel, Lithops)', 'Succulente da pieno sole, cactus e dionea (Echeveria, aloe, cactus, Lithops)'),
      short: t('多肉与沙漠仙人掌', 'Succulents, cacti & flytraps', 'Succulente, cactus e dionea'),
      minPpfd: 300,
      maxPpfd: 620,
      targetDli: 15.5,
      maxSafePpfd: 850,
      examples: t('景天多肉、桃蛋、熊童子、芦荟、金琥、量天尺、生石花、捕蝇草', 'Echeveria, Graptopetalum, bear paw, aloe, golden barrel, Lithops, Venus flytrap', 'Echeveria, Graptopetalum, aloe, cuscino della suocera, Lithops, dionea'),
      heightHint: '15–25 cm',
      hoursHint: '12–14 h',
    },
    {
      id: 'cutting',
      label: t('水培插穗、幼苗与刚换盆缓苗植株（温和防灼伤）', 'Cuttings, seedlings & newly repotted plants (gentle root recovery)', 'Talee, semenzali e piante appena rinvasate (luce delicata)'),
      short: t('扦插与缓苗幼苗', 'Cuttings & recovery', 'Talee e ripresa'),
      minPpfd: 80,
      maxPpfd: 170,
      targetDli: 5.0,
      maxSafePpfd: 240,
      examples: t('绿萝/龟背竹水插、多肉叶插、吊兰小苗、刚修根缓苗株', 'Pothos/Monstera stem cuttings, succulent leaf props, spiderettes, recovering roots', 'Talee di pothos e monstera, foglie succulente, stoloni di falangio'),
      heightHint: '30–45 cm',
      hoursHint: '10–12 h',
    },
  ];

  const lamps = [
    {
      id: 'usb',
      label: t('USB 鹅颈夹子 LED 植物灯（实测约 10–15 W）', 'Clip-on gooseneck USB LED (10–15 W actual draw)', 'Lampada LED USB a collo d’oca (10–15 W reali)'),
      defaultWatts: 12,
      ppfd30: 45,
      minSafeCm: 12,
    },
    {
      id: 'bulb',
      label: t('全光谱 E27 球泡植物灯（15–24 W，如陶瓷灯杯）', 'Full-spectrum E26/E27 LED grow bulb (15–24 W)', 'Lampadina LED a spettro completo E27 (15–24 W)'),
      defaultWatts: 18,
      ppfd30: 125,
      minSafeCm: 20,
    },
    {
      id: 'bar',
      label: t('高亮全光谱灯条 / 36 W 强光球泡（30–40 W）', 'High-output LED bar or 36 W grow bulb (30–40 W)', 'Barra LED potente o lampadina 36 W (30–40 W)'),
      defaultWatts: 36,
      ppfd30: 225,
      minSafeCm: 22,
    },
    {
      id: 'panel',
      label: t('高功率量子板 / 悬吊 LED 植物灯板（60–100 W）', 'Quantum board / high-output LED panel (60–100 W)', 'Pannello LED ad alta potenza / quantum board (60–100 W)'),
      defaultWatts: 75,
      ppfd30: 440,
      minSafeCm: 30,
    },
  ];

  const ambientOptions = [
    { id: 'none', dli: 0, label: t('无窗暗室 / 卫生间 / 深角落（几乎无自然光）', 'Windowless room / dark bathroom / deep corner', 'Stanza senza finestra / bagno cieco / angolo buio') },
    { id: 'dim', dli: 1.5, label: t('朝北窗或离窗 2 米以上（微弱散射光）', 'North window or > 2 m from glass (dim daylight)', 'Finestra a nord o oltre 2 m dal vetro (luce debole)') },
    { id: 'winter', dli: 2.5, label: t('冬季短日照 / 阴天较多的窗边（补充日长）', 'Short cloudy winter window (supplemental boost)', 'Finestra invernale con giornate corte e nuvolose') },
    { id: 'indirect', dli: 4.5, label: t('明亮东/南窗散射光（仅作锦上添花）', 'Bright east/south indirect window (light top-up)', 'Finestra luminosa a est/sud (integrazione leggera)') },
  ];

  const payload = {
    groups,
    lamps,
    ambient: ambientOptions,
    labels: {
      statusOptimal: t('光强与灯距刚好匹配', 'Ideal intensity & height', 'Intensità e distanza ideali'),
      statusClose: t('灯距偏近：小心灼伤漂白！', 'Too close: leaf-scorch risk!', 'Troppo vicina: rischio scottature!'),
      statusFar: t('当前灯距偏远：光强不足', 'Too far: light too weak for this plant', 'Troppo lontana: luce insufficiente'),
      statusSufficient: t('窗光已基本够用（可短时补光）', 'Window light covers most needs', 'La luce della finestra è quasi sufficiente'),
      runTimer: t('建议每天定时开灯 {min}–{max} 小时', 'Run timer {min}–{max} hours / day', 'Imposta il timer per {min}–{max} ore al giorno'),
      runShort: t('自然光已很足：阴天每天补开 {min}–{max} 小时即可', 'Daylight is strong: run {min}–{max} h on dull days', 'Luce naturale già buona: basta {min}–{max} ore nei giorni nuvolosi'),
      raiseTo: t('建议先把灯抬高到约 {cm} cm，每天开 {min}–{max} 小时', 'Raise lamp to ~{cm} cm first, then run {min}–{max} h/day', 'Alza prima la lampada a ~{cm} cm, poi usa {min}–{max} ore/giorno'),
      lowerTo: t('建议拉近到约 {cm} cm（或换更高功率灯具），每天开 {min}–{max} 小时', 'Lower to ~{cm} cm (or upgrade fixture) and run {min}–{max} h/day', 'Avvicina a ~{cm} cm (o usa una lampada più potente) per {min}–{max} ore/giorno'),
      intensityTitle: t('预估叶面光强（PPFD）与日积分', 'Estimated PPFD & daily light (DLI)', 'PPFD stimato e luce giornaliera (DLI)'),
      intensityBody: t('距顶叶 {dist} cm 处约 {ppfd} µmol/m²/s（本类植物目标 {minP}–{maxP}）；叠加自然光后可达目标日照总量 {dli} mol/m²/d。', '~{ppfd} µmol/m²/s at {dist} cm above foliage (target {minP}–{maxP} for this group), reaching ~{dli} mol/m²/d total DLI with ambient light.', 'Circa {ppfd} µmol/m²/s a {dist} cm dalle foglie (obiettivo {minP}–{maxP}), per un DLI totale di ~{dli} mol/m²/d con la luce ambiente.'),
      heightTitle: t('安全灯距与防晒伤建议', 'Safe hanging height & scorch guard', 'Distanza sicura e prevenzione scottature'),
      heightOptimal: t('当前 {dist} cm 处于本灯具安全区间（推荐 {recMin}–{recMax} cm）。若新叶发白或叶缘卷红，再抬高 5–10 cm。', '{dist} cm sits safely in the sweet spot for this fixture (recommended {recMin}–{recMax} cm). Raise 5–10 cm if top blades ever pale or curl.', '{dist} cm rientra nella fascia ottimale per questa lampada ({recMin}–{recMax} cm consigliati). Alza di 5–10 cm se le foglie superiori sbiadiscono.'),
      heightClose: t('当前 {dist} cm 对{plant}偏强（已超过 {maxSafe} µmol/m²/s 安全上限），极易晒出白斑或焦边！请立刻把灯抬高至 {recMin}–{recMax} cm。', '{dist} cm exceeds the safe intensity ceiling ({maxSafe} µmol/m²/s) for {plant}, risking bleached or crispy top leaves. Raise immediately to {recMin}–{recMax} cm.', '{dist} cm supera la soglia sicura ({maxSafe} µmol/m²/s) per {plant}, con rischio di bruciature. Alza subito a {recMin}–{recMax} cm.'),
      heightFar: t('当前 {dist} cm 有效光强偏弱，植物容易徒长拉长或停止长新叶。请拉近至约 {recMin}–{recMax} cm；若是 USB 小夹灯养多肉，建议升级到 24–36 W 全光谱灯泡或灯条。', 'At {dist} cm the beam spreads too thin and stems will stretch. Lower to {recMin}–{recMax} cm—or step up to a 24–36 W full-spectrum bulb/bar if growing succulents.', 'A {dist} cm la luce è troppo debole e i fusti fileranno. Avvicina a {recMin}–{recMax} cm oppure passa a una lampada LED da 24–36 W se coltivi succulente.'),
      powerTitle: t('定时插座与月度耗电估算', 'Timer schedule & monthly electricity', 'Timer giornaliero e consumo mensile'),
      powerBody: t('按 {watts} W 每天运行 {avgH} 小时计算，每月耗电约 {kwh} 度（kWh）。务必搭配机械/智能定时插座固定开关灯，并保证夜间至少 8 小时连续黑暗。', 'At {watts} W for ~{avgH} h/day, power use is ~{kwh} kWh/month. Use a plug-in timer for consistent cycles and always guarantee 8+ hours of dark night rest.', 'Con {watts} W per ~{avgH} ore/giorno il consumo è di ~{kwh} kWh/mese. Usa un timer fisso e garantisci sempre almeno 8 ore di buio notturno.'),
      linksTitle: t('配套工具与指南：', 'Companion lighting tools & guides:', 'Strumenti e guide collegati:'),
      links: [
        { href: url('window-light'), label: t('先测算你家窗向自然光位', 'Measure natural window light first', 'Calcola prima la luce della finestra') },
        { href: url('lighting-guide'), label: t('室内光照判断完整指南', 'Indoor lighting guide', 'Guida completa alla luce') },
        { href: url('bathroom-light'), label: t('无窗卫生间养植自查', 'Windowless bathroom light check', 'Verifica bagno senza finestra') },
        { href: url('quiz'), label: t('5 步选植小测试', '5-step houseplant quiz', 'Test scelta pianta') },
      ],
      copied: t('已复制当前补光灯测算链接', 'Grow-light setup link copied', 'Link configurazione lampada copiato'),
      pngSaved: t('已导出 4:5 高清补光灯配置卡（PNG）', 'Saved 4:5 Grow-Light PNG card', 'Scheda lampada LED PNG 4:5 salvata'),
      pngEyebrow: t('绿植养护指南 · 补光灯配置卡', 'PLANT CARE GUIDE · LED GROW-LIGHT CARD', 'GUIDA ALLE PIANTE · SCHEDA LAMPADA LED'),
      pngStatPpfd: t('预估光强 PPFD', 'Est. PPFD', 'PPFD stimato'),
      pngStatHours: t('每日定时', 'Daily timer', 'Timer giornaliero'),
      pngStatHeight: t('安全灯距', 'Safe height', 'Altezza sicura'),
      pngStatPower: t('月度耗电', 'Est. power', 'Consumo mensile'),
      pngFooter: t('plant-care-guide.xyz/grow-light.html · 免费免登录', 'plant-care-guide.xyz/en-grow-light.html · Free & offline', 'plant-care-guide.xyz/it-grow-light.html · Gratuito'),
      statusFmt: t('{plant} · {dist} cm · 约 {ppfd} µmol/m²/s · {headline}', '{plant} · {dist} cm · ~{ppfd} µmol/m²/s · {headline}', '{plant} · {dist} cm · ~{ppfd} µmol/m²/s · {headline}'),
    },
  };

  const groupOpts = groups
    .map((g, idx) => `<option value="${g.id}"${idx === 1 ? ' selected' : ''}>${esc(g.label)}</option>`)
    .join('');
  const lampOpts = lamps
    .map((l, idx) => `<option value="${l.id}"${idx === 1 ? ' selected' : ''}>${esc(l.label)}</option>`)
    .join('');
  const ambOpts = ambientOptions
    .map((a, idx) => `<option value="${a.id}"${idx === 1 ? ' selected' : ''}>${esc(a.label)}</option>`)
    .join('');

  const tableRows = groups
    .map(
      (g) =>
        `<tr><th scope="row">${esc(g.short)}</th><td>${g.minPpfd}–${g.maxPpfd} µmol/m²/s</td><td>${esc(g.heightHint)}</td><td>${esc(g.hoursHint)}</td><td>${esc(g.examples)}</td></tr>`
    )
    .join('\n');

  const faqs = growLightFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '冬季日照变短、房间朝北或卫生间无窗时，植物补光灯到底该挂多高、每天开几小时才既不徒长又不晒伤？选择你的植物品类、灯具类型、灯距叶面厘米数和自然光情况，立刻算出预估光强（PPFD）、推荐定时小时数、安全高度与每月耗电量。',
      'Not sure how high to hang an LED grow light or how many hours to set your timer during dark winter months? Pick your plant group, fixture type, height above the canopy, and ambient window light to estimate PPFD, daily timer hours, scorch-safe distance, and monthly kWh.',
      'Non sai a che altezza appendere una lampada LED per piante o per quante ore impostare il timer in inverno? Scegli tipo di pianta, lampada, distanza dalle foglie e luce naturale per stimare PPFD, ore giornaliere, distanza sicura e kWh mensili.'
    )
  )}</p>
<form id="gl-form" class="wl-controls" aria-label="${esc(t('计算室内植物补光灯高度与每天时长', 'Calculate grow-light height and daily timer hours', 'Calcola altezza e ore lampada per piante'))}">
  <div class="wl-grid-inputs">
    <label for="gl-plant">${esc(t('1. 补光植物品类', '1. Plant light group', '1. Gruppo di piante'))}
      <select id="gl-plant">${groupOpts}</select>
    </label>
    <label for="gl-lamp">${esc(t('2. 补光灯具类型', '2. LED grow-light fixture', '2. Tipo di lampada LED'))}
      <select id="gl-lamp">${lampOpts}</select>
    </label>
    <label for="gl-dist">${esc(t('3. 灯头距最高叶片距离（cm）', '3. Lamp distance above top leaves (cm)', '3. Distanza dalla cima delle foglie (cm)'))}
      <input id="gl-dist" type="number" min="10" max="90" step="5" value="30" required>
    </label>
    <label for="gl-ambient">${esc(t('4. 房间现有自然窗光', '4. Ambient natural daylight', '4. Luce naturale già presente'))}
      <select id="gl-ambient">${ambOpts}</select>
    </label>
    <label for="gl-watts">${esc(t('5. 实际消耗功率（W，用于算月耗电）', '5. Actual draw wattage (W, for kWh)', '5. Potenza reale assorbita (W, per kWh)'))}
      <input id="gl-watts" type="number" min="5" max="300" step="1" value="18" required>
    </label>
  </div>
  <div class="wl-actions">
    <output id="gl-status" aria-live="polite">${esc(
      t('调整上方 5 项参数，实时算出安全灯距、每日开灯小时与月度耗电量。', 'Adjust any of the 5 fields above to calculate safe height, daily timer hours, and kWh.', 'Modifica i 5 campi sopra per calcolare altezza sicura, ore al giorno e consumo.')
    )}</output>
    <div class="wl-action-btns">
      <button type="button" id="gl-copy" class="pet-swap-btn">${esc(t('复制配置链接', 'Copy setup link', 'Copia link'))}</button>
      <button type="button" id="gl-png" class="pet-swap-btn">${esc(t('保存 4:5 补光卡 (PNG)', 'Save 4:5 card (PNG)', 'Salva scheda PNG'))}</button>
      <button type="button" class="pet-swap-btn" data-print-sheet="1">${esc(t('打印补光单', 'Print sheet', 'Stampa scheda'))}</button>
      <button type="button" id="gl-reset" class="clear-query" hidden>${esc(t('恢复默认', 'Reset', 'Ripristina'))}</button>
    </div>
    <span id="gl-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section id="gl-result" class="cal-spotlight" data-status="optimal" aria-live="polite">
  <h2>${esc(t('散射光观叶与兰花：30 cm 处每天定时约 10–12 小时', 'Bright indirect tropicals: ~10–12 hours/day at 30 cm', 'Luce diffusa e orchidee: ~10–12 ore al giorno a 30 cm'))}</h2>
  <p>${esc(
    t(
      '启用 JavaScript 可按灯具功率、灯距叶面厘米数和房间自然光即时测算光强与安全高度；也可对照下方 5 大植物品类补光参考表。',
      'With JavaScript enabled, live PPFD, timer hours, scorch-safe height, and monthly electricity update here—or use the 5-group indoor grow-light table below.',
      'Con JavaScript attivo qui si aggiornano in tempo reale PPFD, ore consigliate, altezza sicura e kWh; in basso trovi la tabella di riferimento per tutti i gruppi.'
    )
  )}</p>
</section>
<section class="hub-section" id="gl-table-section">
  <h2>${esc(t('5 大类室内植物补光灯 PPFD、灯距与时长速查表', 'Indoor grow-light PPFD, height & daily hours reference table', 'Tabella PPFD, altezza e ore per 5 gruppi di piante'))}</h2>
  <div class="table-scroll">
    <table class="cal-table gl-table">
      <thead>
        <tr>
          <th scope="col">${esc(t('植物类别', 'Plant group', 'Gruppo'))}</th>
          <th scope="col">${esc(t('目标光强 (PPFD)', 'Target PPFD', 'PPFD ideale'))}</th>
          <th scope="col">${esc(t('常见 18–36W 推荐灯距', 'Typical 18–36W height', 'Altezza 18–36W'))}</th>
          <th scope="col">${esc(t('每日时长', 'Daily timer', 'Timer giornaliero'))}</th>
          <th scope="col">${esc(t('代表植物', 'Examples', 'Esempi'))}</th>
        </tr>
      </thead>
      <tbody>
${tableRows}
      </tbody>
    </table>
  </div>
</section>
<section class="hub-section hub-note" id="gl-more-tools">
  <h2>${esc(t('自然光与补光搭配使用', 'Combine natural daylight with grow lights', 'Abbina luce naturale e lampade'))}</h2>
  <p><a href="${url('window-light')}">${esc(t('先用窗向光照匹配器测房间自然光 →', 'Measure your window light first →', 'Calcola la luce della finestra →'))}</a> · <a href="${url('humidity')}">${esc(t('冬季暖气房湿度与 VPD 测算 →', 'Check winter humidity & VPD →', 'Calcola umidità e VPD invernali →'))}</a> · <a href="${url('watering-calc')}">${esc(t('开补光灯后盆土干得更快？重算浇水周期 →', 'Recalculate watering under brighter light →', 'Ricalcola le annaffiature con più luce →'))}</a> · <a href="${url('tools')}">${esc(t('全部免费工具箱 →', 'All 46 free tools →', 'Tutti i 46 strumenti gratuiti →'))}</a></p>
</section>
<section class="faq-section" id="gl-faq">
  <h2>${esc(t('植物补光灯常见问题', 'Indoor grow-light FAQ', 'Domande frequenti sulle lampade per piante'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="grow-light-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>
<script defer src="js/share-card.js"></script>
<script defer src="js/grow-light.js"></script>`;
}
