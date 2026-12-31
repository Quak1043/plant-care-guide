import { profilePlacement } from './references.mjs';
import { plantToolMeta } from './compare.mjs';

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function quizFaqs(i) {
  const rows = [
    [
      '从来没养过花、总把植物养死，选哪几种室内植物最不容易翻车？',
      '新手成功率最高的三类是：耐旱耐阴的虎皮兰和金钱树（2–4 周浇一次水）、耐阴好水插的绿萝，以及对猫狗完全安全又省心的袖珍椰子和吊兰。选对之后牢记“土不干透别急着浇”，基本就能轻松养活。',
      'Which houseplant should I start with?',
      'Choose for the spot you actually have. A spider plant suits a bright shelf with room for trailing shoots. A cast iron plant tolerates a dimmer position and a longer gap between checks. Make sure the inner pot drains and check moisture before watering.',
      'Quali piante da interno sono le più facili per chi è alle prime armi?',
      'Le scelte più tolleranti per iniziare sono sansevieria e Zamioculcas (poche annaffiature), pothos e le sicure per animali palma della fortuna o falangio. Usa sempre un vaso con fori di drenaggio e controlla il substrato prima di bagnare.',
    ],
    [
      '选了猫狗筛选后，还需要核对植物名称吗？',
      '需要。测试会排除本站标为有毒或需要核对的植物。购买前请核对学名和 ASPCA 的猫狗植物名录。即使是无毒植物，被啃食后也可能引起肠胃不适。',
      'What does the cat and dog filter exclude?',
      'It removes entries marked toxic or caution in our guide. Check the botanical name on the nursery label against the ASPCA plant list. Even a plant listed as non-toxic can upset a pet’s stomach if chewed.',
      'Cosa esclude il filtro per cani e gatti?',
      'Il filtro esclude le voci indicate come tossiche o da verificare nella guida. Controlla il nome botanico sull’etichetta e consulta le liste ASPCA. Anche una pianta non tossica può causare disturbi gastrointestinali se ingerita.',
    ],
    [
      '如果房间几乎没有阳光直射，应该选什么植物？',
      '若能看到明亮天空散射光（如无遮挡北窗或离亮窗 1–2 米），可优先选袖珍椰子、绿萝、虎皮兰、金钱树或巴西铁树；若属于完全无窗的暗房间或走廊，任何植物都需要配一盏每天定时 8–10 小时的全光谱 LED 补光灯才能长期健康生长。',
      'What should I choose if my room gets no direct sunlight at all?',
      'A room with a clear view of the sky can have plenty of indirect daylight. Check the shelf itself at midday. For a windowless spot, move the plant to daylight or provide a suitable grow light before choosing a species.',
      'Cosa scegliere se la stanza non riceve mai sole diretto?',
      'Con luce naturale indiretta (davanzale a nord o 1–2 metri da una finestra chiara) crescono bene palma della fortuna, pothos, sansevieria, zamioculcas e tronchetto. In stanze completamente cieche abbina sempre una lampada LED con timer per 8–10 ore al giorno.',
    ],
    [
      '测出前 3 名植物后，怎么知道具体该放哪扇窗、几天浇水、配什么土？',
      '可从每张推荐卡打开档案和浇水检查。适合常规配土的植物另有配方入口。挑选前可对比前两名需要的光照和空间。',
      'How do I use my three matches?',
      'Each result links to a care profile and a watering check. Where there is a suitable mix recipe, a soil link appears too. Compare the first two results for their light and space needs before choosing.',
      'Una volta ottenute le 3 piante consigliate, come organizzo annaffiature, terriccio e luce?',
      'Ogni scheda rimanda alla guida e al controllo delle annaffiature. Se disponibile, trovi anche una ricetta per il substrato. Confronta luce e spazio delle prime due proposte.',
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function quizFaqJsonLd(i, canonical) {
  const items = quizFaqs(i);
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

export function renderQuizHub(i, url, t, plants, name, lightText) {
  const lightKey = (light) => ['low', 'indirect', 'bright'][['耐阴', '散射光', '强光'].indexOf(light)] || 'indirect';
  const petLabels = {
    safe: t('猫狗安全（ASPCA）', 'Non-toxic listing', 'Sicura (ASPCA)'),
    caution: t('需核对/防刺', 'Caution / spines', 'Cautela / spine'),
    toxic: t('对猫狗有毒', 'Toxic to pets', 'Tossica'),
  };
  const droughtLabels = {
    high: t('极耐旱省心', 'Drought-tolerant', 'Tollera siccità'),
    medium: t('每周检查一次', 'Weekly check', 'Controllo settimanale'),
    low: t('喜湿 / 勤照料', 'Likes moisture', 'Ama umidità'),
  };
  const sizeLabels = {
    compact: t('桌面/窗台小盆', 'Compact desk/sill', 'Compatta da tavolo'),
    medium: t('中型/垂吊', 'Medium / trailing', 'Media / ricadente'),
    floor: t('客厅落地大盆', 'Floor statement', 'Grande da pavimento'),
  };

  const dataset = plants.map((p) => {
    const meta = plantToolMeta(p);
    const cats = p.categories || [];
    return {
      id: p.id,
      name: name(p.id),
      latin: p.nameLa,
      placement: i===1 ? profilePlacement(p.id) : undefined,
      image: `assets/field/${p.id}.webp`,
      url: url(p.id),
      waterUrl: `${url('watering-calc')}#prefill?plant=${p.id}`,
      soilUrl: meta.soilPreset ? `${url('soil-mix')}#prefill?preset=${meta.soilPreset}` : null,
      light: lightKey(p.light),
      lightLabel: lightText(p),
      pet: p.traits?.pet || 'caution',
      petLabel: petLabels[p.traits?.pet || 'caution'],
      drought: p.traits?.drought || 'medium',
      droughtLabel: droughtLabels[p.traits?.drought || 'medium'],
      size: p.traits?.size || 'medium',
      sizeLabel: sizeLabels[p.traits?.size || 'medium'],
      easy: p.difficulty === '新手',
      bloom: cats.includes('flowering'),
      foliage: cats.includes('foliage') || cats.includes('large-plants'),
      succulent: cats.includes('succulent'),
      specialty: cats.includes('hydroponic') || cats.includes('fern-special'),
    };
  });

  const payload = {
    plants: dataset,
    compareBase: url('compare'),
    labels: {
      topTitle: t('为你精选最匹配的 Top {n} 室内植物', 'Your top {n} houseplant matches', 'Le {n} piante più adatte a te'),
      watchLight: t('这里可能太暗，请换到更亮的位置。', 'Needs more light than this spot offers.', 'Qui potrebbe servire più luce.'),
      watchSun: t('避免强光直晒，先用纱帘过滤。', 'Filter direct sun before placing it here.', 'Filtra il sole diretto prima di sistemarla qui.'),
      watchSize: t('请核对成株尺寸和可用空间。', 'Check the mature size against your space.', 'Verifica lo spazio per la pianta adulta.'),
      watchWater: t('可能需要更频繁地检查水分。', 'May need more frequent moisture checks.', 'Potrebbe servire un controllo più frequente del terriccio.'),
      rank1: t('首选推荐', 'Top pick', 'Scelta #1'),
      rank2: t('备选佳作', 'Runner-up', 'Scelta #2'),
      rank3: t('风格之选', 'Third pick', 'Scelta #3'),
      compareTop: t('把前 2 名送进双株对比工具 →', 'Compare my top 2 matches side by side →', 'Confronta le prime 2 scelte fianco a fianco →'),
      profileLink: t('养护档案', 'Care profile', 'Scheda'),
      waterLink: t('浇水周期', 'Watering', 'Acqua'),
      soilLink: t('配土配方', 'Soil mix', 'Substrato'),
      why: {
        petSafe: t('ASPCA 确认对猫狗无毒', 'Passes the cat and dog filter', 'Sicura per cani e gatti (ASPCA)'),
        lightExact: t('精准匹配你家的窗边采光', 'Fits your light category', 'Perfetta per la luce della stanza'),
        lightFlex: t('能较好适应当前房间亮度', 'Can use a more sheltered position', 'Si adatta bene alla tua luce'),
        droughtMatch: t('契合你偏好的浇水频率', 'Fits your watering routine', 'In linea con il tuo ritmo di cura'),
        sizeMatch: t('株型大小刚好放进预定空间', 'Fits your available space', 'Dimensione adatta allo spazio'),
        easy: t('新手友好、容错率高', 'Beginner-friendly and forgiving', 'Facile e tollerante per iniziare'),
        bloom: t('能赏花或带清香', 'Rewards you with blooms or scent', 'Regala fiori o profumo'),
        foliage: t('叶片舒展大气、四季常绿', 'Lush year-round foliage presence', 'Fogliame rigoglioso tutto l’anno'),
      },
      copied: t('已复制你的选植测试结果链接', 'Quiz result link copied', 'Link risultato test copiato'),
      pngDone: t('已生成并下载 4:5 选植推荐分享图 (.png)', 'Saved 4:5 share card (.png)', 'Scheda condivisibile salvata (.png)'),
      pngEyebrow: t('5 步室内选植测试结果', '5-STEP HOUSEPLANT QUIZ', 'TEST SCELTA PIANTA'),
      pngFooter: t('免费三语室内植物养护工具 · 50 种图鉴与 ASPCA 宠物安全核查', 'Check the botanical name before buying', 'Strumenti gratuiti senza account · Verifica sicurezza ASPCA'),
      statusFmt: t('已为你从 50 种植物中筛选出前 {n} 名（首选：{top}）', 'First choice · {top}', 'Selezionate le prime {n} su 50 specie (Scelta #1: {top})'),
    },
  };

  const cheatRows = [
    [
      t('纯新手 / 怕养死', 'First-time beginner', 'Principiante assoluto'),
      ['plant-pothos', 'plant-snake', 'plant-spider'],
      t('容错率极高，浇水略早略晚都不易立刻死亡', 'Forgives minor lighting and watering slip-ups', 'Tollerano bene piccoli errori di luce e acqua'),
    ],
    [
      t('有爱啃叶子的猫狗', 'Cat & dog safe home', 'Casa con cani e gatti'),
      ['plant-parlor-palm', 'plant-spider', 'plant-fortune'],
      t('ASPCA 确认无毒，覆盖低光、散射光与客厅大盆', 'Check the botanical name before buying', 'Non tossiche ASPCA per poca luce, mensole e pavimento'),
    ],
    [
      t('经常出差 / 健忘星人', 'Frequent traveller', 'Chi viaggia spesso'),
      ['plant-zz', 'plant-snake', 'plant-aloe'],
      t('极耐旱，2–4 周浇一次水依然状态挺拔', 'Check the mix before and after a trip', 'Resiste 2–4 settimane tra un’annaffiatura e l’altra'),
    ],
    [
      t('采光偏暗 / 北窗工位', 'Low-light room / north sill', 'Poca luce / finestra a nord'),
      ['plant-parlor-palm', 'plant-zz', 'plant-pothos'],
      t('耐阴能力强，弱光下只需拉长浇水间隔', 'Handles softer daylight—just stretch watering intervals', 'Tollera poca luce diradando sempre le annaffiature'),
    ],
    [
      t('向阳南窗 / 多肉花朵', 'Bright sunny windowsill', 'Davanzale molto soleggiato'),
      ['plant-aloe', 'plant-jasmine', 'plant-pachyphytum'],
      t('爱晒太阳，直射光越足株型越紧凑、开花越多', 'Thrives in direct sun with compact growth or blooms', 'Ama il sole diretto per crescita compatta o fiori'),
    ],
    [
      t('客厅大盆视觉主角', 'Living-room floor statement', 'Grande pianta da soggiorno'),
      ['plant-monstera', 'plant-areca-palm', 'plant-rubber-plant'],
      t('气场足、辨识度高（养宠优先选散尾葵或发财树）', 'Bold architectural silhouette (pick areca palm for pets)', 'Grande impatto visivo (palma areca se hai animali)'),
    ],
  ];

  const byId = new Map(dataset.map((p) => [p.id, p]));
  const cheatHtml = cheatRows
    .map(([label, ids, note]) => {
      const links = ids
        .map((id) => byId.get(id))
        .filter(Boolean)
        .map((p) => `<a href="${p.url}">${esc(p.name)}</a>`)
        .join(' · ');
      return `<tr><th scope="row">${esc(label)}</th><td>${links}</td><td>${esc(note)}</td></tr>`;
    })
    .join('\n');

  const faqs = quizFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  return `<p class="hub-lead">${esc(
    t(
      '面对花市里几十种室内植物不知从哪一盆入手？回答下面 5 个日常居住问题（宠物安全、房间采光、浇水习惯、空间大小与喜好风格），30 秒从 50 种常见室内植物里算出最适合你家的 Top 3，并直接生成每盆的浇水周期与配土方案。',
      'Choose a spot and answer five questions to compare three plants.',
      'Non sai quale pianta da appartamento sopravviverà davvero a casa tua? Rispondi a 5 domande rapide su animali, luce, abitudini di annaffiatura, spazio e stile per scoprire le 3 specie migliori tra 50 piante, con link pronti a calcolo acqua e substrato.'
    )
  )}</p>
<form id="qz-form" class="wl-controls" aria-label="${esc(t('5 步选出最适合你家的室内植物', '5-question houseplant finder quiz', 'Test in 5 passi per scegliere la pianta ideale'))}">
  <div class="wl-grid-inputs">
    <label for="qz-pet">${esc(t('1. 家里有会啃叶子的猫狗吗？', '1. Cats or dogs at home?', '1. Hai cani o gatti che mordicchiano le foglie?'))}
      <select id="qz-pet">
        <option value="any" selected>${esc(t('没有宠物 / 宠物碰不到花架', 'No filter', 'Nessun animale / mensole irraggiungibili'))}</option>
        <option value="safe">${esc(t('有猫狗！只推荐 ASPCA 无毒植物（严格过滤）', 'Cat and dog filter', 'Sì — SOLO piante sicure ASPCA'))}</option>
      </select>
    </label>
    <label for="qz-light">${esc(t('2. 预定摆放位置的自然采光', '2. Light at leaf level', '2. Luce naturale del punto scelto'))}
      <select id="qz-light">
        <option value="low">${esc(t('偏暗角落 / 朝北窗 / 办公桌', 'Low daylight', 'Poca luce / finestra a nord / scrivania'))}</option>
        <option value="indirect" selected>${esc(t('明亮散射光（窗边 0.5–2 米，无暴晒）', 'Bright indirect light', 'Luce diffusa intensa (vicino a finestra)'))}</option>
        <option value="bright">${esc(t('向阳强光窗台（每天 3–4 小时以上直射光）', 'Direct sun', 'Sole diretto intenso (davanzale a sud/ovest)'))}</option>
      </select>
    </label>
    <label for="qz-water">${esc(t('3. 坦白说，你的浇水习惯是？', '3. How often can you check?', '3. Qual è la tua abitudine con l’acqua?'))}
      <select id="qz-water">
        <option value="high">${esc(t('常出差 / 容易忘浇水（越耐旱越好）', 'I often travel', 'Viaggio spesso o dimentico (molto resistente)'))}</option>
        <option value="medium" selected>${esc(t('每周能顺手检查摸土一次（中等）', 'About weekly', 'Posso controllare una volta a settimana'))}</option>
        <option value="low">${esc(t('喜欢隔两三天照料喷水 / 水培也没问题', 'Every few days', 'Amo curarle spesso tra umidità o idrocoltura'))}</option>
      </select>
    </label>
    <label for="qz-size">${esc(t('4. 你想摆多大的株型？', '4. Space to grow', '4. Dimensione preferita?'))}
      <select id="qz-size">
        <option value="any" selected>${esc(t('大小不限，好养就行', 'Any size works', 'Qualsiasi dimensione'))}</option>
        <option value="compact">${esc(t('小巧桌面 / 窄窗台盆栽', 'Desk or sill', 'Compatta per scrivania o davanzale'))}</option>
        <option value="medium">${esc(t('中型盆栽 / 书架垂吊藤本', 'Table or shelf', 'Media da mensola o ricadente'))}</option>
        <option value="floor">${esc(t('高大落地客厅主角绿植', 'Floor plant', 'Grande pianta da pavimento'))}</option>
      </select>
    </label>
    <label for="qz-goal">${esc(t('5. 你的经验与审美偏好', '5. What matters most?', '5. Esperienza e stile desiderato'))}
      <select id="qz-goal">
        <option value="beginner" selected>${esc(t('新手入门：皮实好活最重要', 'Easy care', 'Facile e indistruttibile prima di tutto'))}</option>
        <option value="foliage">${esc(t('热带观叶：看大叶片或精致叶纹', 'Patterned leaves', 'Fogliame tropicale decorativo'))}</option>
        <option value="bloom">${esc(t('赏花闻香：希望开花或有花香', 'Flowers', 'Piante da fiore o profumate'))}</option>
        <option value="unique">${esc(t('个性趣植：多肉 / 空气凤梨 / 迷你造景', 'Unusual shapes', 'Succulente scultoree, Tillandsia o curiosità'))}</option>
      </select>
    </label>
  </div>
  <div class="wl-actions">
${i===1?'<a class="qz-jump" href="#qz-result">See my three matches ↓</a>':''}
    <output id="qz-status" aria-live="polite">${esc(
      t('调整上方 5 个问题，即时为你算出最匹配的 Top 3 室内植物。', 'Adjust any of the 5 answers above to rank your top 3 houseplant matches.', 'Modifica le 5 risposte sopra per calcolare le tue 3 piante ideali.')
    )}</output>
    <div class="wl-action-btns">
      <button type="button" id="qz-png" class="pet-swap-btn">${esc(t('保存分享图 (.png)', 'Save share card (.png)', 'Salva scheda (.png)'))}</button>
      <button type="button" class="pet-swap-btn" data-print-sheet="1">${esc(t('打印推荐单', 'Print sheet', 'Stampa scheda'))}</button>
      <button type="button" id="qz-copy" class="pet-swap-btn">${esc(t('复制测试结果链接', 'Copy result link', 'Copia link risultato'))}</button>
      <button type="button" id="qz-reset" class="clear-query" hidden>${esc(t('重新测试', 'Start over', 'Ricomincia'))}</button>
    </div>
    <span id="qz-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section id="qz-result" class="cal-spotlight" tabindex="-1">
  <h2>${esc(t('新手明亮散射光推荐：吊兰、绿萝与袖珍椰子', 'Starter picks for bright indirect light', 'Scelte consigliate per luce diffusa'))}</h2>
  <p>${esc(
    t(
      '启用 JavaScript 可根据你的 5 项条件从 50 种植物里精准打分排序；也可直接查看下方按场景整理的选植速查表。',
      'For a first comparison, look at a spider plant for a shelf and a Chinese money plant for a small sill. The table below works without JavaScript.',
      'Con JavaScript attivo qui compaiono le tue 3 migliori scelte in tempo reale, oppure consulta subito la tabella rapida qui sotto.'
    )
  )}</p>
</section>
${i===1?`<section class="qz-method" id="quiz-method">
  <h2>Why these three plants?</h2>
  <p>Start with 50 profiles. The optional pet filter removes entries marked toxic or caution. The quiz ranks the remaining plants by light, care routine, space and preference. A light match adds 24 points, a watering match adds 18 and a size match adds 14. Ties follow the order of the plant guide.</p>
  <h3>One shelf, two routines</h3>
  <p>Imagine a small shelf with bright indirect light. If you often travel, compare how long the mix stays moist before choosing a plant. A <a href="${url('plant-prayer-plant')}#crispy-leaves">prayer plant beside a heater</a> can need attention sooner than a <a href="${url('plant-pilea')}#pilea-light">Chinese money plant</a> on the same shelf. If direct sun reaches it for hours, check the <a href="${url('plant-jade')}#jade-leaf">jade plant guide</a> and its pet warning before buying.</p>
  <p>Have pets? Cross-check the botanical name in the <a href="https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants">ASPCA plant list</a>. Keep plants out of chewing reach.</p>
</section>`:''}
<section class="hub-section" id="qz-cheat-section">
  <h2>${esc(t('6 大常见居住场景选植速查表', 'Plants to compare by room and routine', 'Tabella rapida: pianta giusta per ogni stile di casa'))}</h2>
  <div class="table-scroll">
    <table class="cal-table qz-table">
      <thead>
        <tr>
          <th scope="col">${esc(t('居住场景', 'Home lifestyle', 'Situazione'))}</th>
          <th scope="col">${esc(t('首选植物', 'Top picks', 'Scelte migliori'))}</th>
          <th scope="col">${esc(t('为什么适合', 'Why they work', 'Perché funzionano'))}</th>
        </tr>
      </thead>
      <tbody>
${cheatHtml}
      </tbody>
    </table>
  </div>
</section>
<section class="hub-section hub-note" id="qz-more-tools">
  <h2>${esc(t('进一步精确选植与规划', 'Fine-tune your pick', 'Affina la tua scelta'))}</h2>
  <p><a href="${url('window-light')}">${esc(t('按具体窗户朝向与距离测光 →', 'Check light by the window →', 'Misura esposizione e distanza finestra →'))}</a> · <a href="${url('compare')}">${esc(t('50 种植物双株对比工具 →', 'Compare two plants side by side →', 'Confronta due piante →'))}</a> · <a href="${url('pet-safety')}">${esc(t('ASPCA 宠物安全全表 →', 'Check plant names and pet risks →', 'Tabella sicurezza animali →'))}</a> · <a href="${url('tools')}">${esc(t('全部免费工具箱 →', 'All free plant tools →', 'Tutti gli strumenti gratuiti →'))}</a></p>
</section>
<section class="faq-section" id="qz-faq">
  <h2>${esc(t('新手选植常见问题', 'Houseplant finder FAQ', 'Domande frequenti sulla scelta delle piante'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="quiz-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>
<script defer src="js/share-card.js"></script>
<script defer src="js/quiz.js"></script>`;
}
