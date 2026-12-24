(() => {
  const dataEl = document.getElementById('window-light-data');
  const form = document.getElementById('wl-form');
  const bandBox = document.getElementById('wl-band');
  const resultsGrid = document.getElementById('wl-results');
  const countEl = document.getElementById('wl-count');
  const copyBtn = document.getElementById('wl-copy');
  const copyStatus = document.getElementById('wl-copy-status');
  const resetBtn = document.getElementById('wl-reset');
  if (!dataEl || !form || !bandBox || !resultsGrid) return;

  let plants;
  try {
    plants = JSON.parse(dataEl.textContent || '[]');
  } catch {
    return;
  }
  if (!Array.isArray(plants) || !plants.length) return;

  const lang = (document.documentElement.lang || 'zh').slice(0, 2);
  const idx = lang === 'en' ? 1 : lang === 'it' ? 2 : 0;
  const t = (...v) => v[idx];

  const hemEl = document.getElementById('wl-hemisphere');
  const dirEl = document.getElementById('wl-dir');
  const distEl = document.getElementById('wl-dist');
  const obsEl = document.getElementById('wl-obs');
  const petEl = document.getElementById('wl-pet');
  const waterEl = document.getElementById('wl-water');
  if (!hemEl || !dirEl || !distEl || !obsEl || !petEl || !waterEl) return;

  const valid = {
    hem: new Set(['north', 'south']),
    dir: new Set(['south', 'west', 'east', 'north', 'none']),
    dist: new Set(['sill', 'near', 'mid', 'far']),
    obs: new Set(['clear', 'sheer', 'blocked']),
    pet: new Set(['all', 'safe']),
    water: new Set(['all', 'high', 'medium', 'low']),
  };

  const defaults = { hem: 'north', dir: 'south', dist: 'near', obs: 'clear', pet: 'all', water: 'all' };

  function readState() {
    return {
      hem: valid.hem.has(hemEl.value) ? hemEl.value : defaults.hem,
      dir: valid.dir.has(dirEl.value) ? dirEl.value : defaults.dir,
      dist: valid.dist.has(distEl.value) ? distEl.value : defaults.dist,
      obs: valid.obs.has(obsEl.value) ? obsEl.value : defaults.obs,
      pet: valid.pet.has(petEl.value) ? petEl.value : defaults.pet,
      water: valid.water.has(waterEl.value) ? waterEl.value : defaults.water,
    };
  }

  function applyStateToInputs(st) {
    hemEl.value = st.hem;
    dirEl.value = st.dir;
    distEl.value = st.dist;
    obsEl.value = st.obs;
    petEl.value = st.pet;
    waterEl.value = st.water;
  }

  function computeLight(st) {
    if (st.dir === 'none') {
      return {
        band: 'growlight',
        score: 0,
        title: t(
          '自然光不足 — 需要定时植物补光灯',
          'Too dark for daylight alone — add a timed grow light',
          'Luce naturale insufficiente — serve una lampada per piante'
        ),
        summary: t(
          '无窗或纯走廊环境里，即便是耐阴绿植也只是在缓慢消耗储备。建议在植物上方 20–40 cm 加装全光谱 LED 补光灯，每天定时开启 8–10 小时，再从下方耐阴清单选种。',
          'Without daylight, even low-light plants slowly exhaust stored energy. Add a full-spectrum LED grow light 20–40 cm above the foliage on an 8–10 hour daily timer, then pick from the tolerant species below.',
          'Senza luce naturale anche le piante più tolleranti consumano lentamente le riserve. Installa una lampada LED a spettro completo a 20–40 cm per 8–10 ore al giorno con timer, poi scegli tra le specie tolleranti qui sotto.'
        ),
        tip: t(
          '小贴士：普通洗漱照明或办公吸顶灯开灯时间短、距离远，无法替代自然光或近距离植物灯。',
          'Tip: Brief overhead room lights sit too far away to sustain foliage growth on their own.',
          'Consiglio: le comuni luci a soffitto sono troppo lontane per sostenere la crescita nel tempo.'
        ),
      };
    }

    let effDir = st.dir;
    if (st.hem === 'south') {
      if (st.dir === 'south') effDir = 'north';
      else if (st.dir === 'north') effDir = 'south';
    }

    const base = { south: 5.0, west: 4.2, east: 3.6, north: 2.1 }[effDir] ?? 2.1;
    const distMod = { sill: 0, near: -1.1, mid: -2.3, far: -3.6 }[st.dist] ?? 0;
    const obsMod = { clear: 0, sheer: -0.9, blocked: -1.9 }[st.obs] ?? 0;
    const score = Math.max(0, Number((base + distMod + obsMod).toFixed(1)));

    const isHotWest = effDir === 'west' && st.dist === 'sill' && st.obs === 'clear';
    const isEquatorialSill = effDir === 'south' && st.dist === 'sill' && st.obs === 'clear';

    if (score >= 3.6) {
      return {
        band: 'bright',
        score,
        title: t('强光直射位（高光窗台）', 'Bright direct light', 'Luce diretta intensa'),
        summary: t(
          '该位置每天有数小时清晰直射光，最适合喜阳多肉、仙人掌、芦荟、茉莉、天堂鸟和琴叶榕；薄叶观叶植物（如竹芋、蕨类）需拉薄纱帘或退后 1 米避免灼伤。',
          'This spot receives hours of direct sun—ideal for sun-loving succulents, cacti, aloe, Arabian jasmine, bird of paradise, and ficus trees. Thin-leaved tropicals (calatheas, ferns) need a sheer curtain or 1 m setback.',
          'Questa posizione riceve ore di sole diretto: ideale per succulente, cactus, aloe, gelsomino, strelitzia e ficus. Le foglie sottili (calatee, felci) richiedono una tenda leggera o 1 metro di distanza.'
        ),
        tip: isHotWest
          ? t(
              '西晒提醒：午后西窗玻璃后方升温极快，刚买回或刚结束阴雨的植物需循序适应 1–2 周，防止晒出白褐色干斑。',
              'West-window note: Late-afternoon sun behind glass gets hot quickly—acclimatise new plants over 1–2 weeks to prevent scorch.',
              'Nota esposizione ovest: il sole pomeridiano dietro il vetro scalda molto; abitua le piante nuove in 1–2 settimane.'
            )
          : isEquatorialSill
            ? t(
                '向阳窗台提醒：夏季正午阳光最烈，花盆干得比预期更快；喜湿或散射光植物可退后半米摆放。',
                'Sunny sill note: Pots dry fast right on the glass in summer; check deep moisture more often and step foliage plants back slightly if leaves bleach.',
                'Nota davanzale soleggiato: in estate i vasi asciugano in fretta; controlla spesso il terriccio e arretra le piante da foglia se sbiadiscono.'
              )
            : t(
                '柔和直射光非常利于开花与保持多肉紧凑，每 2 周转盆 90° 可防止向窗偏长。',
                'Rotate pots 90° every two weeks so upright stems grow evenly instead of leaning toward the glass.',
                'Ruota i vasi di 90° ogni due settimane per mantenere una crescita dritta e uniforme.'
              ),
      };
    }

    if (score >= 2.0) {
      return {
        band: 'indirect',
        score,
        title: t('明亮散射光位（室内黄金光位）', 'Bright indirect light (sweet spot)', 'Luce diffusa intensa (posizione ideale)'),
        summary: t(
          '大多数经典室内绿植的理想光位：光线柔和明亮、不灼叶，适合龟背竹、吊兰、发财树、蝴蝶兰、孔雀竹芋、西瓜皮椒草、散尾葵和球兰。',
          'The indoor sweet spot for most tropical houseplants: plenty of bright sky view without harsh midday scorch. Ideal for monstera, spider plant, money tree, moth orchid, peacock calathea, peperomia, areca palm, and hoya.',
          'La posizione ideale per la maggior parte delle piante tropicali: tanta luce morbida senza bruciature. Perfetta per monstera, falangio, pachira, Phalaenopsis, calatea, peperomia, palma areca e hoya.'
        ),
        tip: t(
          '对照法：晴天中午把伸开的手掌放在植物高度距墙 20 cm，能看到柔和清晰的边缘手影就说明亮度正好。',
          'Hand-shadow check: At midday on a bright day, a hand held 20 cm from a sheet of paper at leaf height casts a soft, clear shadow here.',
          'Prova dell’ombra: a mezzogiorno la mano a 20 cm da un foglio all’altezza delle foglie proietta un’ombra morbida ma ben leggibile.'
        ),
      };
    }

    if (score >= 0.8) {
      return {
        band: 'low',
        score,
        title: t('耐阴弱光位（低散射光）', 'Low indirect light', 'Luce indiretta bassa (poca luce)'),
        summary: t(
          '离窗较远或朝阴且有遮挡，光线衰减明显。优先选袖珍椰子、绿萝、虎皮兰、金钱树、巴西铁树等耐阴品种；开花植物和多肉在此处容易徒长不开花。',
          'Distance or shade cuts daylight sharply here. Stick to genuinely tolerant species like parlour palm, pothos, snake plant, ZZ plant, or corn plant—sun-loving succulents and flowering plants will stretch or stall.',
          'Distanza o ombreggiamento riducono molto la luce. Scegli specie tolleranti come palma della fortuna, pothos, sansevieria, zamioculcas o tronchetto della felicità: succulente e piante da fiore qui si allungano.'
        ),
        tip: t(
          '弱光浇水铁律：光线越暗，盆土干得越慢！务必比说明书拉长浇水间隔，确认深层变干再浇以防烂根。',
          'Low-light watering rule: Less light means much slower water use—always let soil dry deeper and wait longer between waterings to avoid root rot.',
          'Regola per poca luce: meno luce significa asciugatura lenta; dirada sempre le annaffiature e verifica il substrato in profondità.'
        ),
      };
    }

    return {
      band: 'growlight',
      score,
      title: t(
        '深室内弱光 — 建议靠近窗户或配补光灯',
        'Deep indoor shade — move closer to glass or add a grow light',
        'Ombra profonda — avvicina alla finestra o usa una lampada'
      ),
      summary: t(
        '离窗超过 3 米或被遮挡后，到达叶片的自然光通常不足窗边的 10%。建议移近窗边，或加装定时 8–10 小时的全光谱植物灯，下方列出配灯后最易上手的耐阴物种。',
        'More than 3 m from shaded glass, usable daylight often falls below 10% of the sill. Move closer to the window or add an 8–10 hour LED grow light; the low-light species below are the easiest starting picks once lit.',
        'Oltre 3 metri da una finestra ombreggiata la luce scende spesso sotto il 10%. Avvicina il vaso o aggiungi una lampada LED per 8–10 ore al giorno; qui sotto trovi le specie più tolleranti da cui iniziare.'
      ),
      tip: t(
        '观察新叶判断：如果连续两片新叶越长越小、茎节明显拉长，就说明当前光量仍不够。',
        'Growth check: If two successive new leaves come out smaller with longer stem gaps, light is still too dim.',
        'Verifica sulle foglie nuove: se due foglie consecutive nascono più piccole con internodi lunghi, la luce non basta ancora.'
      ),
    };
  }

  function matchPlants(band, st) {
    const allowedLight = {
      bright: ['bright', 'indirect'],
      indirect: ['indirect', 'low'],
      low: ['low'],
      growlight: ['low'],
    }[band];

    const primaryLight = band === 'growlight' ? 'low' : band;

    return plants
      .filter((p) => {
        if (!allowedLight.includes(p.light)) return false;
        if (st.pet === 'safe' && p.pet !== 'safe') return false;
        if (st.water !== 'all' && p.drought !== st.water) return false;
        return true;
      })
      .map((p) => {
        const isPrimary = p.light === primaryLight;
        const score = (isPrimary ? 10 : 5) + (p.easy ? 2 : 0) + (p.pet === 'safe' ? 1 : 0);
        return { plant: p, isPrimary, score };
      })
      .sort((a, b) => b.score - a.score);
  }

  function syncUrl(st) {
    if (typeof history === 'undefined' || !history.replaceState) return;
    try {
      const next = new URL(location.href);
      for (const [k, def] of Object.entries(defaults)) {
        if (st[k] !== def) next.searchParams.set(k, st[k]);
        else next.searchParams.delete(k);
      }
      history.replaceState(null, '', next);
    } catch {
      // ignore non-standard history environments
    }
  }

  function render(updateUrl = true) {
    const st = readState();
    const res = computeLight(st);
    const matches = matchPlants(res.band, st);

    bandBox.dataset.band = res.band;

    const badge = document.createElement('span');
    badge.className = `wl-band-badge wl-band-badge--${res.band}`;
    badge.textContent =
      res.band === 'growlight'
        ? t('需补光', 'Grow light', 'Lampada LED')
        : res.band === 'bright'
          ? t('强光直射', 'Bright direct', 'Sole diretto')
          : res.band === 'indirect'
            ? t('明亮散射', 'Bright indirect', 'Luce diffusa')
            : t('耐阴弱光', 'Low light', 'Poca luce');

    const h2 = document.createElement('h2');
    h2.textContent = res.title;

    const pSum = document.createElement('p');
    pSum.textContent = res.summary;

    const pTip = document.createElement('p');
    pTip.className = 'wl-band-tip';
    pTip.textContent = res.tip;

    bandBox.replaceChildren(badge, h2, pSum, pTip);

    const cards = [];
    for (const { plant, isPrimary } of matches) {
      const card = document.createElement('a');
      card.className = 'wl-match-card';
      card.href = plant.url;

      const top = document.createElement('div');
      top.className = 'wl-match-top';

      const fitTag = document.createElement('span');
      fitTag.className = isPrimary ? 'wl-fit wl-fit--best' : 'wl-fit';
      fitTag.textContent =
        res.band === 'growlight'
          ? t('配补光灯首选', 'Best with grow light', 'Ideale con lampada')
          : isPrimary
            ? t('光位精准匹配', 'Best light match', 'Luce ideale')
            : res.band === 'bright'
              ? t('需薄帘或退后 1 米', 'Use sheer curtain / step back', 'Usa tenda o arretra')
              : t('亦适应此光位', 'Also adapts well', 'Si adatta bene');

      const petTag = document.createElement('span');
      petTag.className = `tile-pet tile-pet--${plant.pet}`;
      petTag.textContent = plant.petLabel;

      top.append(fitTag, petTag);

      const h3 = document.createElement('h3');
      h3.textContent = plant.name;

      const latin = document.createElement('small');
      latin.className = 'wl-latin';
      latin.textContent = `${plant.latin} · ${plant.lightLabel} · ${plant.droughtLabel}`;

      const note = document.createElement('p');
      note.textContent = plant.tip;

      card.append(top, h3, latin, note);
      cards.push(card);
    }
    resultsGrid.replaceChildren(...cards);

    if (countEl) {
      countEl.textContent = matches.length
        ? t(
            `为你匹配到 ${matches.length} 种适合当前条件的植物`,
            `${matches.length} plants match your window conditions`,
            `${matches.length} piante adatte a questa finestra`
          )
        : t(
            '当前组合条件较严格，暂无完全匹配物种；试试将“浇水习惯”改为不限或放宽窗位。',
            'No exact match for this tight combination — try setting watering habit to Any or moving closer to the window.',
            'Nessuna corrispondenza esatta: prova a impostare le annaffiature su Tutte o ad avvicinarti alla finestra.'
          );
    }

    if (resetBtn) {
      const changed = Object.keys(defaults).some((k) => st[k] !== defaults[k]);
      resetBtn.hidden = !changed;
    }

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl(st);
  }

  for (const el of [hemEl, dirEl, distEl, obsEl, petEl, waterEl]) {
    el.addEventListener('change', () => render(true));
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    render(true);
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      applyStateToInputs(defaults);
      render(true);
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const link = location.href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(link);
          if (copyStatus) copyStatus.textContent = t('已复制当前窗位分享链接', 'Room link copied', 'Link copiato');
          return;
        }
      } catch {
        // fallback below
      }
      if (copyStatus) copyStatus.textContent = link;
    });
  }

  try {
    const params = new URL(location.href).searchParams;
    const restored = { ...defaults };
    for (const k of Object.keys(defaults)) {
      const val = params.get(k);
      if (val && valid[k].has(val)) restored[k] = val;
    }
    applyStateToInputs(restored);
  } catch {
    applyStateToInputs(defaults);
  }

  render(false);
})();
