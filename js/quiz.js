(() => {
  const dataEl = document.getElementById('quiz-data');
  const form = document.getElementById('qz-form');
  const resultBox = document.getElementById('qz-result');
  const statusOut = document.getElementById('qz-status');
  const pngBtn = document.getElementById('qz-png');
  const copyBtn = document.getElementById('qz-copy');
  const copyStatus = document.getElementById('qz-copy-status');
  const resetBtn = document.getElementById('qz-reset');
  if (!dataEl || !form || !resultBox) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const plants = payload.plants || [];
  const labels = payload.labels || {};
  if (!plants.length) return;

  const petEl = document.getElementById('qz-pet');
  const lightEl = document.getElementById('qz-light');
  const waterEl = document.getElementById('qz-water');
  const sizeEl = document.getElementById('qz-size');
  const goalEl = document.getElementById('qz-goal');
  if (!petEl || !lightEl || !waterEl || !sizeEl || !goalEl) return;

  const valid = {
    pet: new Set(['any', 'safe']),
    light: new Set(['low', 'indirect', 'bright']),
    water: new Set(['high', 'medium', 'low']),
    size: new Set(['any', 'compact', 'medium', 'floor']),
    goal: new Set(['beginner', 'foliage', 'bloom', 'unique']),
  };
  const defaults = { pet: 'any', light: 'indirect', water: 'medium', size: 'any', goal: 'beginner' };
  let lastPicks = [];

  function readState() {
    return {
      pet: valid.pet.has(petEl.value) ? petEl.value : defaults.pet,
      light: valid.light.has(lightEl.value) ? lightEl.value : defaults.light,
      water: valid.water.has(waterEl.value) ? waterEl.value : defaults.water,
      size: valid.size.has(sizeEl.value) ? sizeEl.value : defaults.size,
      goal: valid.goal.has(goalEl.value) ? goalEl.value : defaults.goal,
    };
  }

  function applyState(st) {
    petEl.value = st.pet;
    lightEl.value = st.light;
    waterEl.value = st.water;
    sizeEl.value = st.size;
    goalEl.value = st.goal;
  }

  function scorePlants(st) {
    const lightNum = { low: 0, indirect: 1, bright: 2 };
    const uLight = lightNum[st.light];
    const pool = st.pet === 'safe' ? plants.filter((p) => p.pet === 'safe') : plants;
    const why = labels.why || {};

    return pool
      .map((p) => {
        let score = 40;
        const reasons = [];

        if (st.pet === 'safe') {
          score += 12;
          reasons.push(why.petSafe);
        }

        const pLight = lightNum[p.light];
        if (pLight === uLight) {
          score += 24;
          reasons.push(why.lightExact);
        } else if (uLight > pLight && uLight - pLight === 1) {
          score += 14;
        } else if (pLight > uLight) {
          score -= 18 * (pLight - uLight);
        } else {
          score += 4;
        }

        if (p.drought === st.water) {
          score += 18;
          reasons.push(why.droughtMatch);
        } else if (st.water === 'high' && p.drought === 'low') {
          score -= 22;
        } else if (st.water === 'medium' && p.drought === 'high') {
          score += 8;
        }

        if (st.size !== 'any') {
          if (p.size === st.size) {
            score += 14;
            reasons.push(why.sizeMatch);
          } else {
            score -= 6;
          }
        }

        if (st.goal === 'beginner') {
          if (p.easy) {
            score += 14;
            reasons.push(why.easy);
          } else {
            score -= 12;
          }
          if (['plant-sundew', 'plant-lithops', 'plant-turtle-back', 'plant-moss'].includes(p.id)) {
            score -= 18;
          }
        } else if (st.goal === 'bloom') {
          if (p.bloom) {
            score += 20;
            reasons.push(why.bloom);
          } else {
            score -= 8;
          }
        } else if (st.goal === 'foliage') {
          if (p.foliage) {
            score += 14;
            reasons.push(why.foliage);
          }
        } else if (st.goal === 'unique') {
          if (p.succulent || p.specialty) {
            score += 18;
          }
        }

        if (p.easy && reasons.length < 3 && !reasons.includes(why.easy)) {
          reasons.push(why.easy);
        }
        // A rank is comparative. Flag the main conflict even on a high-scoring card.
        let caution = '';
        if (pLight > uLight) caution = labels.watchLight;
        else if (st.light === 'bright' && pLight < uLight) caution = labels.watchSun;
        else if (st.water === 'high' && p.drought !== 'high') caution = labels.watchWater;
        else if (st.size !== 'any' && p.size !== st.size) caution = labels.watchSize;
        return { plant: p, score, caution, reasons: reasons.filter(Boolean).slice(0, p.placement ? 1 : (caution ? 2 : 3)) };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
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
    const picks = scorePlants(st);
    lastPicks = picks;
    const rankLabels = [labels.rank1, labels.rank2, labels.rank3];

    resultBox.dataset.top = picks[0] ? picks[0].plant.id : '';
    resultBox.dataset.petSafe = st.pet;

    const h2 = document.createElement('h2');
    h2.textContent = (labels.topTitle || 'Top {n}').replace('{n}', String(picks.length));

    const grid = document.createElement('div');
    grid.className = 'diag-cards qz-cards';

    picks.forEach(({ plant, caution, reasons }, idx) => {
      const card = document.createElement('article');
      card.className = idx === 0 ? 'diag-card diag-card--primary qz-card' : 'diag-card qz-card';
      card.dataset.plant = plant.id;
      card.dataset.pet = plant.pet;

      const topRow = document.createElement('div');
      topRow.className = 'wl-match-top';

      const rankBadge = document.createElement('span');
      rankBadge.className = idx === 0 ? 'wl-fit wl-fit--best' : 'wl-fit';
      rankBadge.textContent = rankLabels[idx] || `#${idx + 1}`;

      const petBadge = document.createElement('span');
      petBadge.className = `tile-pet tile-pet--${plant.pet}`;
      petBadge.textContent = plant.petLabel;

      topRow.append(rankBadge, petBadge);

      const h3 = document.createElement('h3');
      const aTitle = document.createElement('a');
      aTitle.href = plant.url;
      aTitle.textContent = plant.name;
      if (plant.image) {
        const image = document.createElement('img');
        image.src = plant.image;
        image.alt = '';
        image.width = 82;
        image.height = 64;
        image.loading = 'lazy';
        image.decoding = 'async';
        h3.append(image);
      }
      h3.append(aTitle);

      const meta = document.createElement('p');
      meta.className = 'wl-latin';
      meta.textContent = `${plant.latin} · ${plant.lightLabel} · ${plant.droughtLabel} · ${plant.sizeLabel}`;

      const ul = document.createElement('ul');
      ul.className = 'cal-focus-list';
      for (const r of reasons) {
        const li = document.createElement('li');
        li.textContent = r;
        ul.append(li);
      }

      if (plant.placement) {
        const tip = document.createElement('li');
        tip.className = 'qz-placement';
        tip.textContent = plant.placement;
        ul.append(tip);
      }
      if (caution) {
        const note = document.createElement('li');
        note.className = 'qz-caution';
        note.textContent = caution;
        ul.append(note);
      }

      const linksWrap = document.createElement('div');
      linksWrap.className = 'diag-links';
      const addLink = (href, txt) => {
        const a = document.createElement('a');
        a.className = 'diag-link';
        a.href = href;
        a.textContent = `${txt} →`;
        linksWrap.append(a);
      };
      addLink(plant.url, labels.profileLink || plant.name);
      addLink(plant.waterUrl, labels.waterLink || 'Watering');
      if (plant.soilUrl) addLink(plant.soilUrl, labels.soilLink || 'Soil mix');

      card.append(topRow, h3, meta, ul, linksWrap);
      grid.append(card);
    });

    const nodes = [h2, grid];

    if (picks.length >= 2 && payload.compareBase) {
      const cmpWrap = document.createElement('p');
      cmpWrap.className = 'qz-compare-cta';
      const cmpA = document.createElement('a');
      cmpA.className = 'diag-link';
      cmpA.href = `${payload.compareBase}#prefill?a=${picks[0].plant.id}&b=${picks[1].plant.id}`;
      cmpA.textContent = labels.compareTop || 'Compare top 2 →';
      cmpWrap.append(cmpA);
      nodes.push(cmpWrap);
    }

    resultBox.replaceChildren(...nodes);

    if (statusOut && picks[0]) {
      statusOut.textContent = (labels.statusFmt || '')
        .replace('{n}', String(picks.length))
        .replace('{top}', picks[0].plant.name);
    }

    if (resetBtn) {
      const changed = Object.keys(defaults).some((k) => st[k] !== defaults[k]);
      resetBtn.hidden = !changed;
    }

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl(st);
  }

  for (const el of [petEl, lightEl, waterEl, sizeEl, goalEl]) {
    el.addEventListener('change', () => render(true));
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    render(true);
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      applyState(defaults);
      render(true);
    });
  }

  if (pngBtn) {
    pngBtn.addEventListener('click', () => {
      if (!lastPicks.length || typeof window === 'undefined' || !window.plantShareCard) return;
      const rankLabels = [labels.rank1, labels.rank2, labels.rank3];
      const ok = window.plantShareCard.download({
        filename: 'houseplant-quiz-matches.png',
        eyebrow: labels.pngEyebrow || 'HOUSEPLANT QUIZ',
        title: (labels.topTitle || 'Top {n}').replace('{n}', String(lastPicks.length)),
        subtitle: statusOut ? statusOut.textContent : '',
        items: lastPicks.map(({ plant, caution, reasons }, idx) => ({
          tag: `${rankLabels[idx] || `#${idx + 1}`} · ${plant.petLabel}`,
          label: `${plant.name} (${plant.latin})`,
          detail: `${plant.lightLabel} · ${plant.droughtLabel} · ${caution || reasons.join(' · ')}`,
        })),
        footerNote: labels.pngFooter || '',
      });
      if (ok && copyStatus) copyStatus.textContent = labels.pngDone || 'PNG saved';
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const link = location.href;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(link);
          if (copyStatus) copyStatus.textContent = labels.copied || link;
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
      const v = params.get(k);
      if (v && valid[k].has(v)) restored[k] = v;
    }
    applyState(restored);
  } catch {
    applyState(defaults);
  }

  render(false);
})();
