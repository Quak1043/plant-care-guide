import { readFileSync } from 'node:fs';
import { pickSafeSwaps } from './hubs.mjs';
import { plantToolMeta } from './compare.mjs';

const depthData = JSON.parse(readFileSync(new URL('./data/plant-depth.json', import.meta.url), 'utf8'));

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function plantDepth(html, { plant, plants, i, t, name, url }) {
  if (!plant) return html;
  const entry = depthData[plant.id];
  if (!entry) throw new Error('Missing plant-depth entry: ' + plant.id);
  if (!html.includes('<section class="plant-sources">')) {
    throw new Error('Missing plant-sources anchor on ' + plant.id);
  }

  const petStatus = plant.traits?.pet || 'caution';
  let swapBlock = '';
  if (petStatus === 'safe') {
    swapBlock = `<p class="depth-swaps"><a href="${url('pet-safety')}?status=safe">${esc(
      t('查看全部 18 种猫狗安全植物 →', 'Browse all 18 cat & dog safe plants →', 'Vedi tutte le 18 piante sicure per animali →')
    )}</a></p>`;
  } else {
    const swaps = pickSafeSwaps(plant, plants, 3);
    const links = swaps.map((s) => `<a href="${url(s.id)}">${esc(name(s.id))}</a>`).join(' · ');
    swapBlock = `<p class="depth-swaps"><strong>${esc(
      t('同光照无毒替代：', 'Pet-safe swaps in similar light: ', 'Alternative sicure con luce simile: ')
    )}</strong>${links} · <a href="${url('pet-safety')}?plant=${plant.id}">${esc(
      t('完整宠物安全自查 →', 'Full pet-safety checker →', 'Verifica completa animali →')
    )}</a></p>`;
  }

  const faqItems = entry.faq.map((item) => ({ q: item.q[i], a: item.a[i] }));
  const faqHtml = faqItems
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  const toolMeta = plantToolMeta(plant);
  const localName = name(plant.id);
  const partnerId = plant.id === 'plant-pothos' ? 'plant-monstera' : 'plant-pothos';
  const toolBtns = [
    `<a class="diag-link" href="${url('watering-calc')}?plant=${plant.id}">${esc(
      t(`${localName}浇水周期计算 →`, `${localName} watering schedule →`, `Calcolo acqua: ${localName} →`)
    )}</a>`,
    toolMeta.soilPreset
      ? `<a class="diag-link" href="${url('soil-mix')}?preset=${toolMeta.soilPreset}">${esc(
          t('一键生成推荐配土比例 →', 'Generate ideal potting mix →', 'Ricetta substrato ideale →')
        )}</a>`
      : '',
    `<a class="diag-link" href="${url('diagnose')}?group=${toolMeta.diagGroup}">${esc(
      t('叶片异常症状诊断 →', 'Diagnose leaf symptoms →', 'Diagnosi sintomi foglie →')
    )}</a>`,
    `<a class="diag-link" href="${url('propagate')}?plant=${plant.id}">${esc(
      t('繁殖方法与生根周期 →', 'Propagation timeline →', 'Tempi di propagazione →')
    )}</a>`,
    `<a class="diag-link" href="${url('compare')}?a=${plant.id}&amp;b=${partnerId}">${esc(
      t('与其他植物对比 →', 'Compare with another plant →', 'Confronta con un’altra pianta →')
    )}</a>`,
  ]
    .filter(Boolean)
    .join('');

  const section = `<section class="plant-depth" id="care-deep">
<h2>${esc(t('四季养护、繁殖与宠物安全', 'Seasonal care, propagation & pet safety', 'Cure stagionali, propagazione e sicurezza animali'))}</h2>
<div class="plant-tool-strip" aria-label="${esc(t('针对本品种的专属互动工具', 'Pre-filled interactive tools for this plant', 'Strumenti interattivi per questa pianta'))}">${toolBtns}</div>
<div class="depth-grid">
  <article class="depth-card">
    <h3>${esc(t('春夏与秋冬养护节奏', 'Seasonal care rhythm', 'Ritmo stagionale'))}</h3>
    <p>${esc(entry.season[i])}</p>
  </article>
  <article class="depth-card">
    <h3>${esc(t('繁殖方法与时机', 'How & when to propagate', 'Come e quando propagare'))}</h3>
    <p>${esc(entry.propagation[i])}</p>
  </article>
  <article class="depth-card depth-card--pet">
    <h3>${esc(t('猫狗宠物安全说明', 'Cat & dog safety details', 'Sicurezza per cani e gatti'))}</h3>
    <p>${esc(entry.pet[i])}</p>
    ${swapBlock}
  </article>
</div>
<div class="depth-faq" id="plant-faq">
  <h2>${esc(t('常见养护问答', 'Frequently asked questions', 'Domande frequenti'))}</h2>
  <div class="faq-list">
${faqHtml}
  </div>
</div>
</section>`;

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
  const faqScript = `<script type="application/ld+json">${JSON.stringify(faqSchema).replace(/</g, '\\u003c')}</script>`;

  return html
    .replace('<section class="plant-sources">', `${section}\n<section class="plant-sources">`)
    .replace('</head>', `${faqScript}\n</head>`);
}
