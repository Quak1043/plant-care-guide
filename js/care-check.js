(() => {
  const rules = {
    snake: ([spot, soil, env]) => {
      const primary = spot === 2 ? 3 : spot === 0 ? 0 : soil === 1 ? 3 : soil === 2 ? 2 : 1;
      return env ? [primary, env + 3] : [primary];
    },
    succulent: ([leaves, stem, form]) => {
      const primary = stem === 2 ? 3 : stem === 1 ? 2 : leaves === 0 ? 0 : 1;
      return form ? [primary, form + 3] : [primary];
    },
    travel: ([days, cycle, helper]) => {
      let primary;
      if (cycle === 0) primary = 0;
      else if (days === 0 || (cycle === 2 && days === 1)) primary = 1;
      else if (helper === 0) primary = 2;
      else if (helper === 1) primary = 3;
      else primary = 4;
      return cycle !== 0 && days >= 1 ? [primary, 5] : [primary];
    },
    cloudy: ([sample, tissue, env]) => {
      const primary = tissue === 2 || sample === 2 ? 3 : tissue === 1 ? 2 : sample === 0 ? 0 : 1;
      return env ? [primary, env + 3] : [primary];
    },
    orchid: ([drop, air, pot]) => {
      const primary = drop === 2 ? 3 : drop === 0 ? 0 : air > 0 ? 1 : pot === 2 ? 4 : 2;
      return drop === 1 ? [primary, 5] : [primary];
    },
    crust: ([where, test, habit]) => {
      const primary = where === 2 || test === 2 ? 3 : test === 0 ? 0 : where === 1 ? 1 : 2;
      return habit ? [primary, habit + 3] : [primary];
    },
    bathroom: ([win, spot, fan]) => {
      const primary = win === 0 ? 0 : win === 2 ? 3 : spot === 0 ? 1 : 2;
      return fan ? [primary, fan + 3] : [primary];
    },
    fiddle: ([loss, soil, change]) => {
      const primary = soil === 2 ? 2 : loss === 0 ? 0 : loss === 1 ? 4 : soil === 1 ? 1 : 3;
      return change ? [primary, 5] : [primary];
    },
    calathea: ([pattern, weight, water]) => {
      const primary = pattern === 2 ? 4 : pattern === 0 ? 0 : weight === 1 ? 1 : weight === 2 ? 2 : 3;
      const out = [primary];
      if (water === 1) out.push(5);
      else if (water === 2 && primary !== 3) out.push(3);
      return out;
    },
    monstera: ([leaves, light, stem]) => {
      const primary = leaves === 2 ? 2 : leaves === 1 || light === 1 ? 1 : 0;
      const out = [primary];
      if (stem === 1) out.push(3);
      else if (stem === 2) out.push(5);
      if (light === 2) out.push(4);
      return out;
    },
    specks: ([wipe, paper, webs]) => {
      const primary = paper === 2 ? 3 : (paper === 1 || webs === 1) ? 2 : wipe === 0 ? 0 : wipe === 2 ? 1 : 4;
      const out = [primary];
      if (paper === 1 || paper === 2 || webs === 1) out.push(5);
      else if (primary === 1) out.push(4);
      return out;
    },
    phalaenopsis: ([spike, core, growth]) => {
      const out = [spike];
      if (core === 1) out.push(3);
      else if (core === 2) out.push(4);
      if (growth > 0) out.push(5);
      return out;
    },
    summer: ([group, leaf, heat]) => {
      const out = [group === 0 ? 5 : group === 1 ? 0 : 2];
      if (leaf >= 1) out.push(3);
      if (heat === 1) out.push(1);
      else if (heat === 2) out.push(4);
      return out;
    },
    fern: ([kind, edge, pot]) => {
      const out = [pot === 2 ? 2 : pot === 1 ? 1 : edge === 0 ? 0 : 5];
      if (kind === 0) out.push(4);
      else out.push(3);
      return out;
    },
    airplant: ([mount, drying, curl]) => {
      const out = [curl === 2 ? 5 : curl === 1 ? 4 : 0];
      if (mount >= 1) out.push(1);
      out.push(drying === 1 ? 3 : 2);
      return out;
    },
    propagation: ([material, method, sign]) => {
      const out = [material === 1 ? 0 : material === 2 || method === 2 ? 3 : method === 1 ? 2 : 1];
      if (sign === 1) out.push(4);
      else if (sign === 2) out.push(5);
      return out;
    },
    lighting: ([shadow, spot, response]) => {
      const out = [shadow === 0 ? 0 : shadow === 1 ? 1 : 2];
      if (spot === 2) out.push(3);
      if (response === 1) out.push(4);
      else if (response === 2) out.push(5);
      return out;
    },
    hydroponic: ([goal, water, roots]) => {
      const out = [water === 2 ? 2 : water === 1 ? 1 : 0];
      if (goal === 0 && roots === 1) out.push(3);
      else if (goal === 2) out.push(5);
      else out.push(4);
      return out;
    },
    cactus: ([type, change, mix]) => {
      const out = [change === 2 ? 3 : change === 1 ? 2 : 0];
      if (mix === 1) out.push(1);
      else if (mix === 2) out.push(4);
      else out.push(5);
      return out;
    },
    aquatic: ([plant, depth, issue]) => {
      const out = [plant === 2 ? 2 : plant === 1 ? 1 : depth === 1 ? 3 : 0];
      if (issue === 1) out.push(4);
      else if (issue === 2 || depth === 2) out.push(5);
      return out;
    },
    top10: ([space, routine, trap]) => {
      const out = [routine === 2 ? 3 : space === 2 ? 2 : space === 1 ? 1 : 0];
      if (trap === 1) out.push(4);
      else if (trap === 2) out.push(5);
      return out;
    },
    starter: ([light, space, care]) => {
      const out = [light === 0 ? 0 : space === 2 ? 3 : light === 2 ? 4 : care === 1 || space === 0 ? 1 : 2];
      if (care === 2) out.push(5);
      return out;
    },
    araceae: ([plant, tie, leaf]) => {
      const out = [tie === 1 ? 1 : tie === 2 ? 2 : 0];
      if (tie === 0) out.push(3);
      if (leaf === 1) out.push(4);
      else if (leaf === 2) out.push(5);
      return out;
    },
    bulb: ([cold, medium, progress]) => {
      const out = [cold === 0 ? 0 : 1, medium === 2 ? 3 : 2];
      if (progress === 1) out.push(4);
      else if (progress === 2) out.push(5);
      return out;
    },
    large: ([fit, height, care]) => {
      const out = [fit === 2 ? 1 : 0];
      if (height === 1) out.push(2);
      else if (height === 2) out.push(3);
      if (care === 1) out.push(4);
      else if (care === 2) out.push(5);
      return out;
    },
  };

  for (const box of document.querySelectorAll('[data-decision]')) {
    const pick = rules[box.dataset.decision];
    const form = box.querySelector('form');
    const tips = box.querySelectorAll('[aria-live] p');
    if (!pick || !form || !tips.length) continue;
    const reset = () => tips.forEach((p) => { p.hidden = true; });
    reset();
    form.hidden = false;
    form.addEventListener('change', reset);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const values = Array.from(form.querySelectorAll('select'), (s) => (s.value === '' ? NaN : Number(s.value)));
      if (values.some((n) => !Number.isInteger(n) || n < 0)) return;
      reset();
      for (const index of pick(values)) {
        if (tips[index]) tips[index].hidden = false;
      }
    });
  }
})();
