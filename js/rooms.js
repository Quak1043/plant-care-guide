(() => {
  const dataEl = document.getElementById('rooms-data');
  const form = document.getElementById('rm-form');
  const resultBox = document.getElementById('rm-result');
  const statusOut = document.getElementById('rm-status');
  const copyBtn = document.getElementById('rm-copy');
  const pngBtn = document.getElementById('rm-png');
  const copyStatus = document.getElementById('rm-copy-status');
  const resetBtn = document.getElementById('rm-reset');
  if (!dataEl || !form || !resultBox) return;

  let payload;
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch {
    return;
  }
  const rooms = payload.rooms || [];
  const plants = payload.plants || [];
  const labels = payload.labels || {};
  if (!rooms.length || !plants.length) return;

  const roomMap = new Map(rooms.map((r) => [r.id, r]));
  const roomEl = document.getElementById('rm-room');
  const petEl = document.getElementById('rm-pet');
  const careEl = document.getElementById('rm-care');
  if (!roomEl || !petEl || !careEl) return;

  const validPets = new Set(['all', 'safe']);
  const validCares = new Set(['all', 'easy', 'drought']);
  const defaults = { room: 'bedroom', pet: 'all', care: 'all' };
  let lastCardSpec = null;

  function readState() {
    return {
      room: roomMap.has(roomEl.value) ? roomEl.value : defaults.room,
      pet: validPets.has(petEl.value) ? petEl.value : defaults.pet,
      care: validCares.has(careEl.value) ? careEl.value : defaults.care,
    };
  }

  function applyState(st) {
    roomEl.value = st.room;
    petEl.value = st.pet;
    careEl.value = st.care;
  }

  function syncUrl(st) {
    if (typeof history === 'undefined' || !history.replaceState) return;
    try {
      const next = new URL(location.href);
      if (next.hash.startsWith('#prefill?')) next.hash = '';
      for (const [k, def] of Object.entries(defaults)) {
        if (st[k] !== def) next.searchParams.set(k, st[k]);
        else next.searchParams.delete(k);
      }
      history.replaceState(null, '', next);
    } catch {
      // ignore non-standard history environments
    }
  }

  function rankPlants(room, st) {
    const pickOrder = new Map((room.picks || []).map((id, idx) => [id, idx]));
    const out = [];
    for (const p of plants) {
      if (st.pet === 'safe' && p.pet !== 'safe') continue;
      if (st.care === 'easy' && !p.easy) continue;
      if (st.care === 'drought' && p.drought !== 'high') continue;
      const inLight = (room.bestLights || []).includes(p.light);
      const isCurated = pickOrder.has(p.id);
      if (room.id === 'hallway' && p.light !== 'low') continue;
      if (!inLight && !isCurated) continue;
      let score = 0;
      if (isCurated) score += 30 - pickOrder.get(p.id);
      if (inLight) score += 10;
      if ((room.preferSizes || []).includes(p.size)) score += 6;
      if ((room.preferDrought || []).includes(p.drought)) score += 4;
      if ((room.preferHumidity || []).includes(p.humidity)) score += 4;
      if (p.easy) score += 3;
      out.push({ plant: p, score, isCurated });
    }
    out.sort((a, b) => b.score - a.score);
    return out.slice(0, 8).map((x) => x.plant);
  }

  function render(updateUrl = true) {
    const st = readState();
    const room = roomMap.get(st.room);
    const matches = rankPlants(room, st);

    resultBox.dataset.room = room.id;
    resultBox.dataset.count = String(matches.length);
    resultBox.dataset.pet = st.pet;

    const badge = document.createElement('span');
    badge.className = 'cal-season-badge cal-season-badge--spring';
    badge.textContent = room.badge;

    const h2 = document.createElement('h2');
    h2.textContent = room.label;

    const briefGrid = document.createElement('div');
    briefGrid.className = 'cal-grid';

    const c1 = document.createElement('article');
    c1.className = 'cal-card';
    const h1 = document.createElement('h3');
    h1.textContent = labels.climateTitle || '';
    const p1 = document.createElement('p');
    p1.textContent = room.climate;
    c1.append(h1, p1);

    const c2 = document.createElement('article');
    c2.className = 'cal-card diag-avoid';
    const h2c = document.createElement('h3');
    h2c.textContent = labels.avoidTitle || '';
    const p2 = document.createElement('p');
    p2.textContent = room.avoid;
    c2.append(h2c, p2);

    briefGrid.append(c1, c2);

    const mHeading = document.createElement('h3');
    mHeading.textContent = (labels.matchesTitle || 'Matches ({n})').replace('{n}', String(matches.length));

    const nodes = [badge, h2, briefGrid, mHeading];

    if (!matches.length) {
      const empty = document.createElement('p');
      empty.textContent = labels.emptyNote || '';
      nodes.push(empty);
    } else {
      const grid = document.createElement('div');
      grid.className = 'wl-match-grid';
      matches.forEach((p, idx) => {
        const card = document.createElement('article');
        card.className = 'wl-match-card';
        card.dataset.plant = p.id;
        card.dataset.pet = p.pet;

        const top = document.createElement('div');
        top.className = 'wl-match-top';
        if (idx < 3) {
          const fit = document.createElement('span');
          fit.className = 'wl-fit wl-fit--best';
          fit.textContent = `#${idx + 1} ${labels.topPickTag || 'Top'}`;
          top.append(fit);
        }
        const petBadge = document.createElement('span');
        petBadge.className = `tile-pet tile-pet--${p.pet}`;
        petBadge.textContent = (labels.petLabels && labels.petLabels[p.pet]) || p.pet;
        top.append(petBadge);
        if (p.easy) {
          const easy = document.createElement('span');
          easy.className = 'wl-fit';
          easy.textContent = labels.easyTag || 'Easy';
          top.append(easy);
        }

        const title = document.createElement('h3');
        const link = document.createElement('a');
        link.href = p.url;
        link.textContent = p.name;
        title.append(link);

        const latin = document.createElement('small');
        latin.className = 'wl-latin';
        latin.textContent = `${p.latin} · ${p.lightLabel}`;

        const note = document.createElement('p');
        note.textContent = p.petNote;

        const actionRow = document.createElement('div');
        actionRow.className = 'diag-links';
        const profA = document.createElement('a');
        profA.className = 'diag-link';
        profA.href = p.url;
        profA.textContent = `${labels.profileLink || 'Profile'} →`;
        const waterA = document.createElement('a');
        waterA.className = 'diag-link';
        waterA.href = p.waterUrl;
        waterA.textContent = `${labels.waterLink || 'Watering'} →`;
        actionRow.append(profA, waterA);

        card.append(top, title, latin, note, actionRow);
        grid.append(card);
      });
      nodes.push(grid);

      if (matches.length >= 2) {
        const prefix = location.pathname.includes('/en-') || location.pathname.endsWith('en-rooms.html')
          ? 'en-'
          : location.pathname.includes('/it-') || location.pathname.endsWith('it-rooms.html')
            ? 'it-'
            : '';
        const cta = document.createElement('p');
        cta.className = 'qz-compare-cta';
        const cmpA = document.createElement('a');
        cmpA.className = 'diag-link';
        cmpA.href = `${prefix}compare.html?a=${matches[0].id}&b=${matches[1].id}`;
        cmpA.textContent =
          (labels.compareCta || 'Compare {a} vs {b}')
            .replace('{a}', matches[0].name)
            .replace('{b}', matches[1].name) + ' →';
        cta.append(cmpA);
        nodes.push(cta);
      }
    }

    resultBox.replaceChildren(...nodes);

    if (statusOut) {
      statusOut.textContent = (labels.statusFmt || '')
        .replace('{room}', room.short)
        .replace('{n}', String(matches.length))
        .replace('{filter}', st.pet === 'safe' ? labels.filterSafe || 'Pet-safe' : labels.filterAll || 'All');
    }

    if (resetBtn) {
      const changed = Object.keys(defaults).some((k) => st[k] !== defaults[k]);
      resetBtn.hidden = !changed;
    }

    lastCardSpec = {
      filename: `room-plants-${room.id}-${st.pet}.png`,
      eyebrow: labels.pngEyebrow || 'PLANT CARE GUIDE · ROOM PLANNER',
      title: room.short,
      subtitle: `${room.badge} · ${st.pet === 'safe' ? labels.filterSafe || '' : labels.filterAll || ''}`,
      items: matches.slice(0, 3).map((p, idx) => ({
        tag: `#${idx + 1} · ${(labels.petLabels && labels.petLabels[p.pet]) || p.pet}`,
        label: `${p.name} (${p.latin})`,
        detail: `${p.lightLabel} · ${p.petNote}`,
      })),
      footerNote: labels.pngFooter || 'plant-care-guide.xyz',
    };

    if (copyStatus) copyStatus.textContent = '';
    if (updateUrl) syncUrl(st);
  }

  for (const el of [roomEl, petEl, careEl]) {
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
        // fallback
      }
      if (copyStatus) copyStatus.textContent = link;
    });
  }

  if (pngBtn) {
    pngBtn.addEventListener('click', () => {
      if (lastCardSpec && window.plantShareCard && window.plantShareCard.download(lastCardSpec)) {
        if (copyStatus) copyStatus.textContent = labels.pngSaved || 'PNG saved';
      }
    });
  }

  try {
    const params = location.hash?.startsWith('#prefill?')
      ? new URLSearchParams(location.hash.slice('#prefill?'.length))
      : new URL(location.href).searchParams;
    const restored = { ...defaults };
    if (roomMap.has(params.get('room'))) restored.room = params.get('room');
    if (validPets.has(params.get('pet'))) restored.pet = params.get('pet');
    if (validCares.has(params.get('care'))) restored.care = params.get('care');
    applyState(restored);
  } catch {
    applyState(defaults);
  }

  render(false);
})();
