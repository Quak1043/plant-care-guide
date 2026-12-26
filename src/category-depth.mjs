import { readFileSync } from 'node:fs';

const depthData = JSON.parse(readFileSync(new URL('./data/category-depth.json', import.meta.url), 'utf8'));

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function categoryDepth(html, { id, i, t, url }) {
  if (!id.startsWith('category-')) return html;
  const slug = id.slice(9);
  const entry = depthData[slug];
  if (!entry) throw new Error('Missing category-depth entry: ' + slug);

  const tools = [];
  if (entry.soilPreset) {
    tools.push({
      href: `${url('soil-mix')}?preset=${entry.soilPreset}`,
      label: t('生成本类配土配方', 'Potting mix recipe', 'Ricetta substrato'),
    });
  }
  tools.push(
    {
      href: url('window-light'),
      label: t('测算窗向光照匹配', 'Match window light', 'Verifica luce finestra'),
    },
    {
      href: `${url('diagnose')}?group=${entry.diagGroup}`,
      label: t('本类症状综合诊断', 'Diagnose symptoms', 'Diagnosi sintomi'),
    },
    {
      href: url('pet-safety'),
      label: t('猫狗宠物安全自查', 'Pet-safety lookup', 'Sicurezza cani e gatti'),
    },
    {
      href: url('quiz'),
      label: t('5 步选植小测试', '5-step plant quiz', 'Test scelta pianta'),
    }
  );

  const toolStrip = `<div class="plant-tool-strip" aria-label="${esc(
    t('本分类快捷工具', 'Quick tools for this collection', 'Strumenti rapidi per questa raccolta')
  )}">${tools.map((x) => `<a class="diag-link" href="${x.href}">${esc(x.label)} →</a>`).join('')}</div>`;

  const faqItems = entry.faq.map((item) => ({ q: item.q[i], a: item.a[i] }));
  const faqHtml = faqItems
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  const canonical = html.match(/rel="canonical" href="([^"]+)"/)[1];
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${canonical}#cat-faq`,
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
  const faqScript = `<script type="application/ld+json">${JSON.stringify(faqSchema).replace(/</g, '\\u003c')}</script>`;

  const section = `<section class="cat-depth" id="cat-guide">
<h2>${esc(
    t(
      '本分类选养指南、配土与宠物安全',
      'Buying, care & pet-safety guide for this collection',
      'Guida alla scelta, cura e sicurezza di questa raccolta'
    )
  )}</h2>
${toolStrip}
<div class="depth-grid">
  <article class="depth-card">
    <h3>${esc(t('选种与窗位摆放要点', 'How to choose & place plants in this group', 'Come scegliere e posizionare queste piante'))}</h3>
    <p>${esc(entry.selection[i])}</p>
  </article>
  <article class="depth-card depth-card--pet">
    <h3>${esc(t('浇水节奏、基质与猫狗安全', 'Watering rhythm, substrate & pet safety', 'Annaffiature, substrato e sicurezza animali'))}</h3>
    <p>${esc(entry.care[i])}</p>
  </article>
</div>
<div class="depth-faq" id="cat-faq">
  <h2>${esc(t('本分类常见问题', 'Collection questions & answers', 'Domande frequenti su questa raccolta'))}</h2>
  <div class="faq-list">
${faqHtml}
  </div>
</div>
</section>`;

  return html
    .replace('</main>', `${section}\n</main>`)
    .replace('</head>', `${faqScript}\n</head>`);
}
