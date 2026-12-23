(() => {
  const locale = document.documentElement.lang || 'zh-CN';
  const i = locale.startsWith('it') ? 2 : locale.startsWith('en') ? 1 : 0;
  const pick = (zh, en, it) => [zh, en, it][i];

  /* -------------------------------------------- 1. Bulb bloom backwards planner */
  const bulbForm = document.getElementById('bulb-planner');
  if (bulbForm) {
    const profiles = {
      hyacinth: { chillWeeks: 12, forceWeeks: 3 },
      tulip: { chillWeeks: 14, forceWeeks: 3 },
      daffodil: { chillWeeks: 13, forceWeeks: 3 },
      paperwhite: { chillWeeks: 0, forceWeeks: 5 },
    };
    const bulbEl = bulbForm.elements.bulb;
    const chilledEl = bulbForm.elements.chilled;
    const bloomEl = bulbForm.elements.bloom;
    const out = bulbForm.querySelector('output');
    const sharePanel = bulbForm.querySelector('.calc-share');
    const shareInput = bulbForm.querySelector('input[readonly]');

    const isIsoDate = (s) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
      const ms = Date.parse(s + 'T00:00:00Z');
      return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === s;
    };
    const addDays = (iso, delta) => {
      const d = new Date(iso + 'T00:00:00Z');
      d.setUTCDate(d.getUTCDate() + delta);
      return d.toISOString().slice(0, 10);
    };
    const clear = () => {
      out.value = '';
      if (sharePanel) sharePanel.hidden = true;
      if (shareInput) shareInput.value = '';
    };

    const calculate = () => {
      clear();
      const bulb = bulbEl.value;
      const chilled = chilledEl.value;
      const bloom = bloomEl.value;
      if (!Object.hasOwn(profiles, bulb) || !['unchilled', 'prechilled'].includes(chilled) || !isIsoDate(bloom)) {
        out.value = pick('请输入有效的目标开花日期。', 'Enter a valid target bloom date.', 'Inserisci una data di fioritura valida.');
        return;
      }

      const spec = profiles[bulb];
      const chillWeeks = chilled === 'prechilled' ? 0 : spec.chillWeeks;
      const forceDays = spec.forceWeeks * 7;
      const moveDate = addDays(bloom, -forceDays);
      const startDate = addDays(moveDate, -chillWeeks * 7);
      const windowStart = addDays(bloom, -4);
      const windowEnd = addDays(bloom, 4);

      if (chillWeeks > 0) {
        out.value = pick(
          `上盆并开始 4–9°C 冷处理：${startDate}（约 ${chillWeeks} 周） · 移入明亮暖室催花：${moveDate} · 预计花期：${windowStart} 至 ${windowEnd}`,
          `Pot & start 4–9 °C chilling: ${startDate} (${chillWeeks} weeks) · Move to bright room: ${moveDate} · Expected bloom window: ${windowStart} to ${windowEnd}`,
          `Interra e inizia il freddo (4–9 °C): ${startDate} (${chillWeeks} sett.) · Sposta alla luce in casa: ${moveDate} · Fioritura prevista: ${windowStart} – ${windowEnd}`
        );
      } else if (bulb === 'paperwhite') {
        out.value = pick(
          `免低温春化 · 上盆或水培起点：${moveDate}（约 ${spec.forceWeeks} 周） · 预计花期：${windowStart} 至 ${windowEnd}`,
          `No chilling needed · Pot or set over water: ${moveDate} (~${spec.forceWeeks} weeks) · Expected bloom window: ${windowStart} to ${windowEnd}`,
          `Nessun periodo freddo richiesto · Avvio coltivazione: ${moveDate} (~${spec.forceWeeks} sett.) · Fioritura prevista: ${windowStart} – ${windowEnd}`
        );
      } else {
        out.value = pick(
          `已预冷种球可直接跳过冷处理 · 上盆移入明亮暖室：${moveDate}（约 ${spec.forceWeeks} 周） · 预计花期：${windowStart} 至 ${windowEnd}`,
          `Pre-chilled bulb skips cold storage · Start in bright room: ${moveDate} (~${spec.forceWeeks} weeks) · Expected bloom window: ${windowStart} to ${windowEnd}`,
          `Bulbo pre-refrigerato: salta la fase fredda · Avvia alla luce in casa: ${moveDate} (~${spec.forceWeeks} sett.) · Fioritura prevista: ${windowStart} – ${windowEnd}`
        );
      }

      const url = new URL(location.href);
      url.search = '';
      url.hash = `bulb-planner?b=${bulb},${chilled},${bloom}`;
      if (shareInput) shareInput.value = url.href;
      if (sharePanel) sharePanel.hidden = false;
    };

    const restore = () => {
      if (!location.hash.startsWith('#bulb-planner?')) return;
      clear();
      const match = location.hash.match(/^#bulb-planner\?b=([a-z]+),([a-z]+),(\d{4}-\d{2}-\d{2})$/);
      if (!match || !Object.hasOwn(profiles, match[1]) || !['unchilled', 'prechilled'].includes(match[2]) || !isIsoDate(match[3])) {
        out.value = pick('分享链接中的花期参数无效，请重新选择。', 'Invalid schedule in this link. Please choose your bulb and date again.', 'Parametri del calendario non validi nel link. Inseriscili di nuovo.');
        bulbForm.scrollIntoView();
        return;
      }
      bulbEl.value = match[1];
      chilledEl.value = match[2];
      bloomEl.value = match[3];
      calculate();
      bulbForm.scrollIntoView();
    };

    bulbForm.addEventListener('submit', (e) => {
      e.preventDefault();
      calculate();
    });
    bulbForm.addEventListener('input', clear);
    bulbForm.addEventListener('change', clear);
    shareInput?.addEventListener('click', () => shareInput.select());
    window.addEventListener('hashchange', restore);
    restore();
  }

  /* -------------------------------------------- 2. Large floor plant space fit */
  const spaceForm = document.getElementById('space-fit');
  if (spaceForm) {
    const catalogNode = document.getElementById('space-fit-data');
    const catalog = catalogNode ? JSON.parse(catalogNode.textContent) : [];
    const inputs = ['width', 'walkway', 'height', 'pot'].map((k) => spaceForm.elements[k]);
    const out = spaceForm.querySelector('output');
    const list = spaceForm.querySelector('.calc-results');
    const sharePanel = spaceForm.querySelector('.calc-share');
    const shareInput = spaceForm.querySelector('input[readonly]');

    const petNote = (pet) =>
      pet === 'safe'
        ? pick('（猫狗安全）', ' (pet-safe)', ' (sicura per animali)')
        : pet === 'caution'
          ? pick('（带刺需避让）', ' (spiny)', ' (spinosa)')
          : '';

    const clear = () => {
      out.value = '';
      if (list) list.replaceChildren();
      if (sharePanel) sharePanel.hidden = true;
      if (shareInput) shareInput.value = '';
    };

    const calculate = () => {
      clear();
      if (!spaceForm.checkValidity()) return;
      const vals = inputs.map((el) => el.valueAsNumber);
      if (vals.some((n) => !Number.isFinite(n))) return;
      const [width, walkway, height, pot] = vals;
      if (width < 30 || width > 600 || walkway < 0 || walkway > 300 || height < 80 || height > 500 || pot < 15 || pot > 120) {
        out.value = pick('请检查输入的房间尺寸范围。', 'Check the room measurements and try again.', 'Controlla le misure inserite e riprova.');
        return;
      }

      const usableSpread = Math.round(width - walkway);
      const maxPlantHeight = Math.round(height - 30);

      if (usableSpread < pot) {
        out.value = pick(
          `扣除 ${walkway} cm 过道后仅剩 ${usableSpread} cm，连 ${pot} cm 花盆都会挡路，请换更宽位置或缩小盆径。`,
          `Only ${usableSpread} cm remains after ${walkway} cm clearance—even a ${pot} cm pot will block the walkway. Pick a wider spot or smaller pot.`,
          `Restano solo ${usableSpread} cm dopo ${walkway} cm di passaggio: anche un vaso da ${pot} cm intralcia. Scegli un punto più largo o un vaso più piccolo.`
        );
      } else {
        const matches = catalog.filter((p) => p.spread <= usableSpread && p.height <= maxPlantHeight);
        if (!matches.length) {
          out.value = pick(
            `可用冠幅 ${usableSpread} cm、安全株高上限 ${maxPlantHeight} cm：对大型落地植物偏紧，建议改选桌面/中型盆栽或减少过道占用。`,
            `Usable spread ${usableSpread} cm, height headroom ${maxPlantHeight} cm: tight for full floor specimens. Consider medium tabletop plants instead.`,
            `Chioma utile ${usableSpread} cm, altezza utile ${maxPlantHeight} cm: spazio stretto per grandi piante da pavimento. Valuta piante medie da ripiano.`
          );
        } else {
          out.value = pick(
            `可用冠幅 ${usableSpread} cm（净高上限 ${maxPlantHeight} cm），共有 ${matches.length} 种大型绿植适合这个位置：`,
            `Usable spread ${usableSpread} cm (height headroom ${maxPlantHeight} cm) — ${matches.length} floor plants fit comfortably:`,
            `Chioma utile ${usableSpread} cm (altezza utile ${maxPlantHeight} cm): ${matches.length} grandi piante adatte a questo spazio:`
          );
          if (list) {
            for (const p of matches) {
              const li = document.createElement('li');
              const a = document.createElement('a');
              a.href = p.url;
              a.textContent = p.name;
              li.append(
                a,
                pick(
                  ` · 约需冠幅 ${p.spread} cm / 株高 ${p.height} cm${petNote(p.pet)}`,
                  ` · needs ~${p.spread} cm spread / ${p.height} cm height${petNote(p.pet)}`,
                  ` · richiede ~${p.spread} cm larghezza / ${p.height} cm altezza${petNote(p.pet)}`
                )
              );
              list.append(li);
            }
          }
        }
      }

      const url = new URL(location.href);
      url.search = '';
      url.hash = `space-fit?cm=${vals.join(',')}`;
      if (shareInput) shareInput.value = url.href;
      if (sharePanel) sharePanel.hidden = false;
    };

    const restore = () => {
      if (!location.hash.startsWith('#space-fit?')) return;
      clear();
      const match = location.hash.match(/^#space-fit\?cm=(\d{1,3}(?:,\d{1,3}){3})$/);
      const vals = match?.[1].split(',').map(Number);
      if (
        !vals ||
        vals[0] < 30 || vals[0] > 600 ||
        vals[1] < 0 || vals[1] > 300 ||
        vals[2] < 80 || vals[2] > 500 ||
        vals[3] < 15 || vals[3] > 120
      ) {
        inputs.forEach((el) => { el.value = ''; });
        out.value = pick('分享链接中的空间尺寸无效，请重新输入。', 'Invalid room measurements in this link. Enter your dimensions again.', 'Misure della stanza non valide nel link. Inseriscile di nuovo.');
        spaceForm.scrollIntoView();
        return;
      }
      inputs.forEach((el, idx) => { el.value = String(vals[idx]); });
      calculate();
      spaceForm.scrollIntoView();
    };

    spaceForm.addEventListener('submit', (e) => {
      e.preventDefault();
      calculate();
    });
    spaceForm.addEventListener('input', clear);
    shareInput?.addEventListener('click', () => shareInput.select());
    window.addEventListener('hashchange', restore);
    restore();
  }
})();
