import {checks} from './visual-checks.mjs';

const features = [
  // ZH (i = 0)
  {
    'pothos-yellow': ['黄叶排查', '发黄 叶子黄 老叶黄 积水 缺光'],
    'pothos-rescue': ['烂根抢救', '黑根 软根 根腐 闷根 救活'],
    'repotting-guide': ['换盆判断', '爆盆 盘根 花盆口径 配土 换土'],
    'leaf-specks': ['叶片斑点', '黄点 晒伤 叶斑 红蜘蛛 焦斑'],
    'pest-article': ['白点与虫害', '小黑飞 红蜘蛛 介壳虫 粉蚧 蓟马 蚜虫 粘液'],
    'watering-guide': ['浇水节奏', '蔫了 下垂 干透 浇多 浇少 积水 盆土'],
    'lighting-guide': ['光照与晒伤', '焦边 徒长 弱光 耐阴 补光 北窗 南窗'],
  },
  // EN (i = 1)
  {
    'pothos-yellow': ['Yellow leaves', 'chlorosis yellowing limp'],
    'pothos-rescue': ['Root rot', 'mushy soggy roots rotting drainage'],
    'repotting-guide': ['Repotting', 'rootbound pot size repot'],
    'leaf-specks': ['Yellow spots', 'speckles mites sunburn spots'],
    'pest-article': ['White spots & pests', 'bugs mites scale mealybugs white fuzz'],
    'watering-guide': ['Watering', 'wilting drooping dry wet soil overwatering underwatering'],
    'lighting-guide': ['Light stress', 'sunburn scorch light'],
  },
  // IT (i = 2)
  {
    'pothos-yellow': ['Foglie gialle', 'ingiallimento clorosi flosce ristagno'],
    'pothos-rescue': ['Marciume radicale', 'radici molli nere marce drenaggio recupero'],
    'repotting-guide': ['Rinvaso', 'radici strette diametro vaso terriccio'],
    'leaf-specks': ['Macchie sulle foglie', 'puntini gialli ragnetto scottatura macchie'],
    'pest-article': ['Macchie bianche e parassiti', 'cocciniglia ragnetto rosso sciaridi tripidi afidi'],
    'watering-guide': ['Annaffiatura', 'afflosciate secche umido troppa acqua poca acqua'],
    'lighting-guide': ['Luce e scottature', 'punte secche poca luce sole diretto finestra'],
  },
];

const uiCopy = [
  {
    sectionLabel: '互动排查入口',
    title: '找植物或症状自查',
    count: '50 种植物 · 31 篇指南',
    inputLabel: '搜索植物或症状',
    placeholder: '试试 绿萝、黄叶、烂根 或 焦边',
    clear: '清除',
    groupLabel: '筛选类型',
    types: ['全部', '植物图鉴', '症状与养护'],
    found: '{n} 项匹配自查',
    empty: '未找到匹配项，试试更短的关键词或点清除。',
    prefix: '',
    plantHash: 'care-case',
    guideHash: 'guide-deep',
    leafHash: 'guide-deep',
    browseTopics: '按主题浏览养护指南',
    allPlants: '浏览全部植物',
    allGuides: '全部养护指南',
  },
  {
    sectionLabel: 'Interactive checks',
    title: 'Find a plant check',
    count: '50 plants · 31 guides',
    inputLabel: 'Find a plant or symptom',
    placeholder: 'Try pothos or brown tips',
    clear: 'Clear',
    groupLabel: 'Check type',
    types: ['All', 'Plants', 'Symptoms & care'],
    found: '{n} checks found',
    empty: 'No matches. Try a shorter name or clear the filters.',
    prefix: 'en-',
    plantHash: 'visual-check',
    guideHash: 'visual-check',
    leafHash: 'yellow-spots',
    browseTopics: 'Browse care topics',
    allPlants: 'Browse all plants',
    allGuides: 'All care guides',
  },
  {
    sectionLabel: 'Verifiche interattive',
    title: 'Trova pianta o sintomo',
    count: '50 piante · 31 guide',
    inputLabel: 'Cerca una pianta o un sintomo',
    placeholder: 'Prova pothos, foglie gialle o punte secche',
    clear: 'Azzera',
    groupLabel: 'Tipo di verifica',
    types: ['Tutti', 'Piante', 'Sintomi e cure'],
    found: '{n} verifiche trovate',
    empty: 'Nessun risultato. Prova un nome più corto o azzera i filtri.',
    prefix: 'it-',
    plantHash: 'care-case',
    guideHash: 'guide-deep',
    leafHash: 'guide-deep',
    browseTopics: 'Esplora per argomento',
    allPlants: 'Sfoglia tutte le piante',
    allGuides: 'Tutte le guide',
  },
];

export function finder(html, {id, i, name, plants = [], articles = [], questions = new Map()}) {
  if (!['index', 'encyclopedia', 'articles'].includes(id)) return html;
  const ui = uiCopy[i];
  const feat = features[i];
  const home = id === 'index', isPlants = id === 'encyclopedia';
  const plantMap = new Map(plants.map((p) => [p.id, p]));
  const articleMap = new Map(articles.map((a) => [a.id, a]));

  const keys = [...new Set([...Object.keys(feat), ...Object.keys(checks)])];
  const rows = keys.map((key) => {
    let labels;
    let tags;
    if (i === 1) {
      labels = checks[key]?.[2].map((c) => c[1]).join(' · ') || 'Mites · Sunburn · Leaf spot';
      tags = feat[key] ? name(key) + ' ' + feat[key][1] : '';
    } else if (key.startsWith('plant-')) {
      const p = plantMap.get(key);
      const q = questions.get(key)?.[i] || '';
      const petHint = p?.traits?.pet === 'safe'
        ? (i === 0 ? '猫狗安全 无毒' : 'sicura cani gatti ASPCA')
        : p?.traits?.pet === 'toxic'
          ? (i === 0 ? '宠物有毒' : 'tossica animali')
          : '';
      labels = q || (p?.nameLa || '');
      tags = [p?.nameLa || '', p?.slug?.replaceAll('-', ' ') || '', petHint, feat[key]?.[1] || ''].filter(Boolean).join(' ');
    } else {
      const a = articleMap.get(key);
      labels = feat[key]?.[1]?.split(' ').slice(0, 3).join(' · ') || (i === 0 ? (a?.description?.slice(0, 26) || name(key)) : name(key));
      tags = [name(key), feat[key]?.[1] || '', i === 0 ? (a?.description || '') : ''].filter(Boolean).join(' ');
    }
    return [key, feat[key]?.[0] || name(key), labels, tags];
  });

  const picks = isPlants
    ? ['plant-pothos', 'plant-monstera', 'plant-snake']
    : home
      ? ['pothos-yellow', 'pothos-rescue', 'repotting-guide']
      : ['leaf-specks', 'pest-article', 'watering-guide'];

  const hrefFor = (key) => {
    const hash = key === 'leaf-specks' ? ui.leafHash : key.startsWith('plant-') ? ui.plantHash : ui.guideHash;
    return `${ui.prefix}${key}.html#${hash}`;
  };

  const cards = picks.map((key) => {
    const [, title, labels] = rows.find((r) => r[0] === key);
    return `<a href="${hrefFor(key)}"><img width="74" height="62" src="assets/field/${key}.webp" alt="${name(key)}"><span><b>${title}</b><small>${labels}</small></span></a>`;
  }).join('');

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const panel = `<section class="dx" aria-label="${esc(ui.sectionLabel)}" data-prefix="${esc(ui.prefix)}" data-plant-hash="${esc(ui.plantHash)}" data-guide-hash="${esc(ui.guideHash)}" data-leaf-hash="${esc(ui.leafHash)}" data-found="${esc(ui.found)}" data-empty="${esc(ui.empty)}">
 <div class="dx-title"><strong>${ui.title}</strong><span>${ui.count}</span></div>
 <div class="dx-controls" hidden><div class="dx-field"><input type="search" aria-label="${esc(ui.inputLabel)}" placeholder="${esc(ui.placeholder)}"><button type="button" hidden>${ui.clear}</button></div>
 <div class="dx-types" role="group" aria-label="${esc(ui.groupLabel)}">${ui.types.map((x, idx) => `<button type="button" aria-pressed="${!idx}">${x}</button>`).join('')}</div></div>
 <div class="dx-status" role="status"></div><div class="dx-links">${cards}</div>
 <script type="application/json">${JSON.stringify(rows).replaceAll('<', '\\u003c')}</script></section>`;

  html = html.replace('</head>', '<link rel="stylesheet" href="css/finder.css"><script defer src="js/finder.js"></script></head>');

  if (i === 0) {
    if (home) {
      return html.replace('<div class="shelf">', panel + '<div class="shelf">');
    }
    return html.replace('</header>', '</header><div class="container">' + panel + '</div>');
  }

  if (home) {
    const heroHeading = i === 1
      ? '<h1>What’s happening<br>to your plant?</h1>'
      : '<h1>Cosa succede<br>alla tua pianta?</h1>';
    return html
      .replace(/<h1>.*?<\/h1><p>.*?<\/p>/, heroHeading + panel)
      .replace(/(<div class="findplant-wrap">.*?<\/form><\/div><div class="hero-pills">.*?<\/div>)(.*?<\/picture><\/div>)/, '$2<div class="dx-more">$1</div>');
  }

  if (i === 1) {
    return html
      .replace('</h1>', '</h1>' + panel)
      .replace('<div class="topics">', `<details class="dx-fold"><summary>${ui.browseTopics}</summary><div class="topics">`)
      .replace('</div></div><label>Search this list', '</div></div></details><label>Search this list')
      .replace('<label>Search by plant name', `<h2>${ui.allPlants}</h2><label>Search by plant name`)
      .replace('<label>Search this list', `<h2>${ui.allGuides}</h2><label>Search this list`);
  }

  // Italian directories (care-it.html & it-articles.html)
  return html
    .replace('</h1>', '</h1>' + panel)
    .replace('<div class="topics">', `<details class="dx-fold"><summary>${ui.browseTopics}</summary><div class="topics">`)
    .replace('</div></div><label>Cerca in questo elenco', '</div></div></details><label>Cerca in questo elenco')
    .replace('<label>Cerca per nome della pianta', `<h2>${ui.allPlants}</h2><label>Cerca per nome della pianta`)
    .replace('<label>Cerca in questo elenco', `<h2>${ui.allGuides}</h2><label>Cerca in questo elenco`);
}
