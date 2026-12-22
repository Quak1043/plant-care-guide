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
    const petNote = p.traits?.pet === 'safe'
      ? '对猫狗无毒（参考 ASPCA；仍建议避免大量啃食）'
      : p.traits?.pet === 'toxic'
        ? '对猫狗有毒（参考 ASPCA），请置于宠物接触不到的高处或隔离养护'
        : ['plant-golden-barrel', 'plant-dragon-bone'].includes(p.id)
          ? '尖刺易造成物理刺伤，建议摆在猫狗接触不到的位置'
          : p.id === 'plant-fern'
            ? '波士顿蕨、铁线蕨等真蕨对猫狗无毒，但需核对非天门冬属（如文竹/武竹）'
            : ['plant-orchid', 'plant-succulent'].includes(p.id)
              ? '条目涵盖多个科属，请按具体品种标签核对猫狗安全性'
              : '尚缺权威猫狗毒理记录或易引起肠胃不适，建议与宠物保持距离';
    const droughtNote = { high: '极耐旱（干透再浇，适合常出差）', medium: '中等耐旱（表土干后再浇）', low: '喜湿或水养（不宜长时间断水）' }[p.traits?.drought || 'medium'];
    const sizeNote = { compact: '桌面或窗台小盆', medium: '书架、台面或垂吊中型盆栽', floor: '客厅或落地大型盆栽' }[p.traits?.size || 'medium'];
    const facts = { ...p.care, 宠物安全: petNote, 耐旱程度: droughtNote, 成熟株型: sizeNote };
    register(p.id,p.nameZh+'养护指南 · '+note.question+'？',note.answer,`
<section class="section"><div class="container container--prose prose">
<a href="encyclopedia.html#${p.id}">← 植物百科</a>
<h1>${p.nameZh}养护指南</h1><p lang="la"><i>${p.nameLa}</i></p>
{{picture:${image}|sizes=(max-width:760px) 92vw, 700px|alt=${p.nameZh}|lazy=0|class=}}
<p>${p.summary}</p>
<h2>${note.question}？</h2><p>${note.answer}</p>
<h2>在家怎么照料</h2>
<dl class="facts">${Object.entries(facts).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
<h2>${topic}</h2>
<p>${action}</p><p><strong>复查时</strong>　${review}</p>
<p><a href="${detail.file}">${detail.title} →</a></p>
<p><a href="${guide.file}">${guide.title} →</a></p>
<h2>安排下一次检查</h2>
<p><a href="garden.html?plant=${p.id}#plan">加入养护日历</a> · <a href="garden.html?plant=${p.id}&amp;other=${other.id}#compare">与${other.nameZh}对比</a> · <a href="index.html#checker">症状自查</a></p>
</div></section>`,{image,crumb:p.nameZh,updated:'2026-12-16'});
  }
  return sources;
}
