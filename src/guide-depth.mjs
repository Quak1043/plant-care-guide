import { readFileSync } from 'node:fs';

const depthData = JSON.parse(readFileSync(new URL('./data/guide-depth.json', import.meta.url), 'utf8'));

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function guideDepth(html, { id, isArticle, i, t, url }) {
  if (!isArticle) return html;
  const entry = depthData[id];
  if (!entry) throw new Error('Missing guide-depth entry: ' + id);
  if (!html.includes('<section class="case-links">')) {
    throw new Error('Missing case-links anchor on guide ' + id);
  }

  const hasExistingFaq = !i && html.includes('"@type": "FAQPage"');
  const checksHtml = entry.checklist.map((row) => `<li>${esc(row[i])}</li>`).join('');
  const toolRoutes = {
    'bathroom-light': [
      [url('rooms') + '?room=bathroom', t('按卫生间与暗走廊微气候筛植物', 'Filter bathroom & dim-room plants', 'Filtra piante per bagno e poca luce')],
      [url('grow-light'), t('补光灯高度与时长计算器', 'LED Grow-Light Calculator', 'Calcolatore lampada LED')],
    ],
    'lighting-guide': [
      [url('window-light'), t('窗向光照匹配器测算窗位', 'Window-Light Plant Matcher', 'Abbinamento luce finestra')],
      [url('grow-light'), t('补光灯高度与时长计算器', 'LED Grow-Light Calculator', 'Calcolatore lampada LED')],
    ],
    'repotting-guide': [
      [url('repot-check'), t('换盆时机与安全口径打分器', 'Repotting Readiness Scorer', 'Verifica prontezza rinvaso')],
      [url('soil-mix'), t('配土配方与多盆采购生成器', 'Potting Mix & Batch Shopping List', 'Ricetta substrato multi-vaso')],
    ],
    'succulent-summer': [[url('soil-mix') + '?preset=succulent', t('多肉高颗粒配土配方生成器', 'Succulent Potting Mix Generator', 'Ricetta substrato succulente')]],
    'cactus-guide': [[url('soil-mix') + '?preset=succulent', t('仙人掌高颗粒配土生成器', 'Cactus Potting Mix Generator', 'Ricetta substrato cactus')]],
    'phalaenopsis-care': [[url('soil-mix') + '?preset=orchid', t('蝴蝶兰无土松树皮配方生成器', 'Orchid Bark Mix Generator', 'Ricetta corteccia orchidee')]],
    'araceae-guide': [[url('soil-mix') + '?preset=aroid', t('天南星科粗透气配土生成器', 'Chunky Aroid Mix Generator', 'Ricetta substrato aracee')]],
    'pest-article': [
      [url('pests'), t('7 大室内害虫视觉识别与 3 周清除矩阵', '7-Pest Identifier & 3-Week Plan', 'Identificatore 7 parassiti')],
      [url('diagnose') + '?symptom=pests', t('综合症状诊断向导', 'Symptom Diagnosis Wizard', 'Diagnosi guidata sintomi')],
    ],
    'leaf-specks': [
      [url('pests'), t('7 大室内害虫识别与安全清除矩阵', '7-Pest Identifier & Safe Matrix', 'Identificatore 7 parassiti')],
      [url('diagnose') + '?symptom=pests', t('综合症状诊断向导', 'Symptom Diagnosis Wizard', 'Diagnosi guidata sintomi')],
    ],
    'pothos-yellow': [[url('diagnose'), t('黄叶与症状综合诊断向导', 'Symptom Diagnosis Wizard', 'Diagnosi guidata sintomi')]],
    'pothos-rescue': [[url('repot-check'), t('烂根换盆应急评估与安全口径', 'Emergency Root-Rot Repot Scorer', 'Valutazione rinvaso emergenza')]],
    'soil-crust': [
      [url('feed-calc'), t('NPK 施肥与淋洗除盐霜规划器', 'NPK Fertiliser & Salt-Flush Planner', 'Piano concime e lavaggio sali')],
      [url('diagnose'), t('症状综合诊断向导', 'Symptom Diagnosis Wizard', 'Diagnosi guidata sintomi')],
    ],
    'watering-guide': [[url('watering-calc'), t('50 种室内植物浇水周期计算器', '50-Plant Watering Calculator', 'Calcolatore annaffiature (50 piante)')]],
    'calathea-care': [[url('humidity'), t('湿度与 VPD 焦边风险计算器', 'Humidity & VPD Risk Calculator', 'Calcolatore umidità e VPD')]],
    'fern-care-guide': [[url('humidity'), t('湿度与 VPD 干热风险计算器', 'Humidity & VPD Risk Calculator', 'Calcolatore umidità e VPD')]],
    'propagation-guide': [[url('propagate'), t('50 种室内植物繁殖与生根时间线', '50-Plant Propagation Planner', 'Guida tempi di propagazione')]],
    'fertilizer-guide': [[url('feed-calc'), t('室内植物施肥与 NPK 营养规划器', 'Fertiliser & NPK Feeding Planner', 'Piano concimazione e NPK')]],
    'travel-water': [[url('vacation'), t('出差假期室内植物留守规划器', 'Vacation Plant Survival Planner', 'Piano piante in vacanza')]],
    'top10-plants': [
      [url('rooms'), t('按卧室/客厅/办公桌/北窗选植物', 'Room-by-Room Plant Planner', 'Guida piante per stanza')],
      [url('quiz'), t('30 秒 5 步选植小测试', '5-Step Plant Finder Quiz', 'Test scelta pianta in 5 passi')],
    ],
    'article-detail': [
      [url('acclimate'), t('新买植物前 30 天缓苗隔离规划器', 'New Plant 30-Day Acclimation Planner', 'Piano ambientamento 30 giorni')],
      [url('quiz'), t('5 步选植小测试', '5-Step Plant Finder Quiz', 'Test scelta pianta in 5 passi')],
    ],
    'snake-soft': [[url('diagnose') + '?group=succulent', t('软叶与烂根综合诊断向导', 'Succulent & Soft-Leaf Diagnosis', 'Diagnosi foglie molli')]],
    'succulent-collapse': [[url('diagnose') + '?group=succulent', t('多肉化水与黑腐诊断向导', 'Succulent Collapse Diagnosis', 'Diagnosi marciume succulente')]],
    'fiddle-leaf-fig-care': [[url('rooms') + '?room=living', t('客厅大型绿植选位与光照匹配', 'Living Room Floor-Plant Planner', 'Guida grandi piante soggiorno')]],
    'large-plant-guide': [[url('rooms') + '?room=living', t('客厅大型绿植与宠物安全规划', 'Living Room Plant Planner', 'Guida piante per soggiorno')]],
    'monstera-support': [[url('propagate') + '?plant=plant-monstera', t('龟背竹繁殖与生根时间线', 'Monstera Propagation Timeline', 'Tempi propagazione Monstera')]],
    'orchid-buds': [[url('acclimate') + '?group=orchid', t('带花苞兰花前 30 天防掉苞缓苗', 'Orchid 30-Day Acclimation Plan', 'Ambientamento orchidee 30 giorni')]],
    'air-plant-guide': [[url('watering-calc') + '?plant=plant-tillandsia', t('空气凤梨浸泡与晾干周期测算', 'Air Plant Soak Calculator', 'Calcolo immersione Tillandsia')]],
    'hydroponic-guide': [[url('propagate'), t('50 种植物水插生根与转土时间线', 'Water Propagation Timeline', 'Tempi radicazione in acqua')]],
    'water-cloudy': [[url('diagnose') + '?group=water', t('水培浑浊与烂根排查向导', 'Hydroponic Troubleshooting Wizard', 'Diagnosi idrocoltura')]],
    'aquatic-plant-guide': [[url('watering-calc') + '?plant=plant-water-lily', t('水生植物补水与换水节奏', 'Aquatic Care Interval Tool', 'Ritmo cure piante acquatiche')]],
    'bulb-flower-guide': [[url('calendar'), t('12 个月季节球根与室内养护日历', '12-Month Seasonal Care Calendar', 'Calendario cure mensili')]],
  };
  const routeList = toolRoutes[id] || [[url('tools'), t('打开全部 53 款免费养护工具', 'Open all 53 free plant tools', 'Apri tutti i 53 strumenti gratuiti')]];
  const toolCta = `<p class="depth-swaps">${routeList.map(([href, label]) => `<a href="${href}">${esc(label)} →</a>`).join(' · ')}</p>`;
  const tldrBlock = `<aside class="guide-tldr" aria-label="${esc(t('10 秒核心结论与配套工具', '10-second summary & companion tool', 'Sintesi rapida in 10 secondi'))}">
  <p class="guide-tldr__head"><strong>${esc(t('10 秒速查结论', '10-second takeaway', 'In sintesi (10 sec)'))}</strong></p>
  <ul class="guide-tldr__list">
    <li><strong>${esc(t('先做这一步：', 'Check this first: ', 'Primo controllo: '))}</strong>${esc(entry.checklist[0][i])}</li>
    <li><strong>${esc(t('最易踩坑：', 'Avoid this mistake: ', 'Errore da evitare: '))}</strong>${esc(entry.mistakes[i])}</li>
  </ul>
  <div class="guide-tldr__cta">${routeList.map(([href, label]) => `<a class="diag-link" href="${href}">${esc(label)} →</a>`).join('')}</div>
</aside>`;

  let faqBlock = '';
  let faqScript = '';
  if (!hasExistingFaq) {
    const faqItems = entry.faq.map((item) => ({ q: item.q[i], a: item.a[i] }));
    const faqHtml = faqItems
      .map(
        (item) =>
          `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
            item.a
          )}</p></div></details>`
      )
      .join('\n');
    faqBlock = `\n<div class="depth-faq" id="guide-faq">
  <h2>${esc(t('常见问题解答', 'Frequently asked questions', 'Domande frequenti'))}</h2>
  <div class="faq-list">
${faqHtml}
  </div>
</div>`;

    const canonical = html.match(/rel="canonical" href="([^"]+)"/)[1];
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    };
    faqScript = `<script type="application/ld+json">${JSON.stringify(faqSchema).replace(/</g, '\\u003c')}</script>`;
  }

  const section = `<section class="guide-depth" id="guide-deep">
<h2>${esc(t('实操速查清单与避坑要点', 'Quick action checklist & pitfalls to avoid', 'Lista pratica di controllo ed errori da evitare'))}</h2>
<div class="depth-grid">
  <article class="depth-card">
    <h3>${esc(t('动手前 3 步速查', '3-step field checklist', '3 controlli essenziali'))}</h3>
    <ol class="guide-checklist">${checksHtml}</ol>
  </article>
  <article class="depth-card depth-card--warn">
    <h3>${esc(t('最常见避坑要点', 'Common mistake to avoid', 'Errore frequente da evitare'))}</h3>
    <p>${esc(entry.mistakes[i])}</p>
    ${toolCta}
  </article>
</div>${faqBlock}
</section>`;

  let out = html.replace('<section class="case-links">', `${section}\n<section class="case-links">`);
  if (out.includes('<article class="guide">')) {
    out = out.replace('<article class="guide">', `${tldrBlock}\n<article class="guide">`);
  } else if (/<article class="prose(?: quick)?">/.test(out)) {
    out = out.replace(/<article class="prose(?: quick)?">/, (m) => `${tldrBlock}\n${m}`);
  }
  if (faqScript) out = out.replace('</head>', `${faqScript}\n</head>`);
  return out;
}
