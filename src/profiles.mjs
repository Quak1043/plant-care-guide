export function profiles(plants, pages, notes, site, practice) {
  const cases = new Map(practice.trim().split(/\r?\n/).map(line => {
    const [slug, ...fields] = line.split('|');
    return [slug, fields];
  }));
  if (cases.size !== plants.length) throw Error('植物案例数量不符');
  const sources = new Map();
  const bySlug = new Map(notes.trim().split(/\r?\n/).map(line => {
    const [slug, question, answer, water, en, it, guide] = line.split('|');
    return [slug, {question, answer, water, en, it, guide}];
  }));
  function register(id,title,description,html,options={}) {
    const file = id + '.html';
    pages.push({id,file,title,description,kind:'profile',active:'encyclopedia',
      crumb:title,priority:0.65,omitFromSearch:true,...options});
    sources.set(file,html);
  }
  for(const p of plants) {
    const [topic, action, review, link] = cases.get(p.slug);
    const detail = pages.find(x => x.id === link && x.kind === 'article');
    if (!topic || !action || !review || !detail) throw Error(p.slug);
    p.topic = topic;
    const note = bySlug.get(p.slug);
    const guide = pages.find(x=>x.id===note.guide);
    p.care.浇水 = note.water;
    p.faq = note.answer;
    if(['tillandsia','pothos','sundew','moss','orchid','phalaenopsis'].includes(p.slug)) p.tips=note.water;
    const image=p.image.slice(7);
    const other=plants.find(q=>q.id!==p.id && q.categories[1]===p.categories[1]) || plants.find(q=>q.id!==p.id && q.light===p.light);
    register(p.id,p.nameZh+'养护指南 · '+note.question+'？',note.answer,`
<section class="section"><div class="container container--prose prose">
<a href="encyclopedia.html#${p.id}">← 植物百科</a>
<h1>${p.nameZh}养护指南</h1><p lang="la"><i>${p.nameLa}</i></p>
{{picture:${image}|sizes=(max-width:760px) 92vw, 700px|alt=${p.nameZh}|lazy=0|class=}}
<p>${p.summary}</p>
<h2>${note.question}？</h2><p>${note.answer}</p>
<h2>在家怎么照料</h2>
<dl class="facts">${Object.entries(p.care).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
<h2>${topic}</h2>
<p>${action}</p><p><strong>复查时</strong>　${review}</p>
<p><a href="${detail.file}">${detail.title} →</a></p>
<p><a href="${guide.file}">${guide.title} →</a></p>
<h2>安排下一次检查</h2>
<p><a href="garden.html?plant=${p.id}#plan">加入养护日历</a> · <a href="garden.html?plant=${p.id}&amp;other=${other.id}#compare">与${other.nameZh}对比</a> · <a href="index.html#checker">症状自查</a></p>
</div></section>`,{image,crumb:p.nameZh,updated:'2026-12-16'});
  }
  const translations=['en','it'];
  const headExtra=translations.map(lang=>`<link rel="alternate" hreflang="${lang}" href="${site.url}/care-${lang}.html">`).join('\n');
  for(const lang of translations) {
    const it=lang==='it';
    const title=it?'40 piante da appartamento e da balcone':'40 houseplants and balcony plants';
    const intro=it?'Cerca il nome botanico e confronta luce e segnali da osservare. I profili completi sono in cinese.':'Look up the botanical name and compare light needs and signs to watch. Full profiles are in Chinese.';
    const lights=it?['Tollera poca luce','Luce indiretta','Luce intensa']:['Tolerates lower light','Indirect light','Bright light'];
    register('care-'+lang,title,intro,`<section class="section"><div class="container container--prose prose" lang="${lang}">
    <a href="encyclopedia.html">中文</a> · <a href="care-${it?'en':'it'}.html">${it?'English':'Italiano'}</a>
    <h1>${title}</h1><p>${intro}</p>
    <label class="garden">${it?'Cerca':'Search'}<input type="search" id="lookup"></label>
    <div id="entries">${plants.map(p=>`<article><h2>${p.nameLa}</h2><a href="${p.id}.html" lang="zh">${p.nameZh} ↗</a> · ${lights[['耐阴','散射光','强光'].indexOf(p.light)]}<p>${bySlug.get(p.slug)[lang]}</p></article>`).join('')}</div>
    <script defer src="js/lookup.js"></script></div></section>`,{lang,fullTitle:true,headExtra});
  }
  return sources;
}
