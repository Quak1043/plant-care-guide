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
  const toolCta = id === 'bathroom-light'
    ? `<p class="depth-swaps"><a href="${url('rooms')}?room=bathroom">${esc(
        t('按卫生间与暗走廊微气候筛植物 →', 'Filter bathroom & dim-room plants →', 'Filtra piante per bagno e poca luce →')
      )}</a> · <a href="${url('grow-light')}">${esc(
        t('补光灯高度与时长计算器 →', 'LED Grow-Light Calculator →', 'Calcolatore lampada LED →')
      )}</a></p>`
    : id === 'lighting-guide'
      ? `<p class="depth-swaps"><a href="${url('window-light')}">${esc(
          t('用窗向光照匹配器测算你家窗位 →', 'Test your exact window in the Window-Light Plant Matcher →', 'Calcola la tua finestra con lo strumento Luce finestra →')
        )}</a> · <a href="${url('grow-light')}">${esc(
          t('补光灯高度与时长计算器 →', 'LED Grow-Light Calculator →', 'Calcolatore lampada LED →')
        )}</a></p>`
    : id === 'repotting-guide'
      ? `<p class="depth-swaps"><a href="${url('repot-check')}">${esc(
          t('先用换盆时机打分器判断是否真的该换盆 →', 'Score whether your plant is ready to repot →', 'Valuta se è il momento di rinvasare →')
        )}</a> · <a href="${url('soil-mix')}">${esc(
          t('生成精准配土升数配方 →', 'Generate potting mix litres →', 'Genera ricetta substrato →')
        )}</a></p>`
    : ['succulent-summer', 'cactus-guide', 'phalaenopsis-care', 'araceae-guide'].includes(id)
      ? `<p class="depth-swaps"><a href="${url('soil-mix')}">${esc(
          t('用室内植物配土配方生成器按升数算出精准基质比例 →', 'Generate exact potting mix litres & ratios by plant group →', 'Calcola le proporzioni esatte del substrato in litri →')
        )}</a></p>`
      : ['pest-article', 'leaf-specks'].includes(id)
        ? `<p class="depth-swaps"><a href="${url('pests')}">${esc(
            t('按视觉线索秒查 7 大室内害虫与 3 周宠物安全清除方案 →', 'Match 7 indoor pests by visual clues & get a pet-safe 3-week plan →', 'Identifica 7 parassiti per indizi visivi con piano sicuro in 3 settimane →')
          )}</a> · <a href="${url('diagnose')}">${esc(
            t('综合症状诊断向导 →', 'Symptom Diagnosis Wizard →', 'Diagnosi guidata sintomi →')
          )}</a></p>`
      : ['pothos-yellow', 'soil-crust'].includes(id)
        ? `<p class="depth-swaps"><a href="${url('diagnose')}">${esc(
            t('多症状叠加？用症状与虫害综合诊断向导排序排查 →', 'Multiple symptoms? Run the Interactive Symptom Diagnosis Wizard →', 'Più sintomi insieme? Avvia la Diagnosi guidata sintomi →')
          )}</a></p>`
        : id === 'watering-guide'
          ? `<p class="depth-swaps"><a href="${url('watering-calc')}">${esc(
              t('用 50 种室内植物浇水周期计算器按花盆材质与季节测算检查间隔 →', 'Estimate your pot’s exact check interval in the 50-Plant Watering Calculator →', 'Calcola il ritmo di controllo con il Calcolatore annaffiature (50 piante) →')
            )}</a></p>`
          : ['calathea-care', 'fern-care-guide'].includes(id)
            ? `<p class="depth-swaps"><a href="${url('humidity')}">${esc(
                t('用室内植物湿度与 VPD 计算器测暖气/空调房焦边风险 →', 'Check your room’s brown-tip risk in the Humidity & VPD Calculator →', 'Verifica il rischio punte secche con il Calcolatore umidità e VPD →')
              )}</a></p>`
            : id === 'propagation-guide'
              ? `<p class="depth-swaps"><a href="${url('propagate')}">${esc(
                  t('用 50 种室内植物繁殖与生根时间线规划器查切口晾干与见根天数 →', 'Compute exact callous wait & rooting days in the 50-Plant Propagation Planner →', 'Calcola tempi di cicatrizzazione e radicazione per 50 piante →')
                )}</a></p>`
              : id === 'fertilizer-guide'
                ? `<p class="depth-swaps"><a href="${url('feed-calc')}">${esc(
                    t('用施肥与 NPK 营养规划器查安全稀释倍率与淋洗周期 →', 'Plan safe NPK ratios, winter holds & flush cadence →', 'Pianifica NPK sicuro, pause invernali e lavaggi →')
                  )}</a></p>`
                : id === 'travel-water'
                  ? `<p class="depth-swaps"><a href="${url('vacation')}">${esc(
                      t('用出差假期留守养护规划器测续航天数与棉绳导水方案 →', 'Estimate solo vacation survival days & cotton-wick steps →', 'Calcola i giorni di autonomia in vacanza e la guida stoppino →')
                    )}</a></p>`
            : id === 'top10-plants'
              ? `<p class="depth-swaps"><a href="${url('rooms')}">${esc(
                  t('按卧室/客厅/办公桌/北窗筛选 50 种植物 →', 'Match best plants by room (bedroom, office, hallway) →', 'Trova le migliori piante per ogni stanza →')
                )}</a> · <a href="${url('quiz')}">${esc(
                  t('30 秒 5 步选植小测试 →', '30-second 5-Step Plant Quiz →', 'Test in 5 passi →')
                )}</a></p>`
            : id === 'article-detail'
              ? `<p class="depth-swaps"><a href="${url('acclimate')}">${esc(
                  t('刚买回家的植物怎么过前 30 天？用新株缓苗隔离规划器 →', 'Just brought a new plant home? Run the 30-Day Acclimation Planner →', 'Nuova pianta appena comprata? Usa il Piano primi 30 giorni →')
                )}</a> · <a href="${url('quiz')}">${esc(
                  t('5 步选植小测试 →', '5-Step Plant Quiz →', 'Test in 5 passi →')
                )}</a></p>`
              : '';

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
  if (faqScript) out = out.replace('</head>', `${faqScript}\n</head>`);
  return out;
}
