import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function writeLlmsTxt(root, site, plants, pages) {
  const readRows = async (file) =>
    (await readFile(join(root, 'src/data/locales', file + '.txt'), 'utf8'))
      .trim()
      .split(/\r?\n/)
      .map((line) => line.split('|'));

  const plantNames = new Map((await readRows('plants')).map(([slug, en, it]) => ['plant-' + slug, { en, it }]));
  const articleNames = new Map((await readRows('articles')).map(([id, en, it, enDesc]) => [id, { en, it, enDesc }]));
  const base = site.url;

  const safe = plants.filter((p) => p.traits?.pet === 'safe');
  const toxic = plants.filter((p) => p.traits?.pet === 'toxic');
  const caution = plants.filter((p) => !['safe', 'toxic'].includes(p.traits?.pet));
  const articles = pages.filter((p) => p.kind === 'article');

  const plantLine = (p) => {
    const loc = plantNames.get(p.id) || { en: p.nameZh, it: p.nameZh };
    const light = { 耐阴: 'Low light', 散射光: 'Indirect light', 强光: 'Bright light' }[p.light] || 'Indirect light';
    return `- [${loc.en} (${p.nameLa})](${base}/en-${p.id}.html): ${light}; ZH: ${base}/${p.id}.html | IT: ${base}/it-${p.id}.html`;
  };

  const lines = [
    '# Plant Care Guide (绿植养护指南 / Guida alle Piante)',
    '',
    '> Independent, zero-paywall trilingual (English, Italian, Chinese) houseplant care handbook with 50 species profiles, 31 troubleshooting guides, 27 collections, and 54 free offline-capable browser calculators and symptom checkers. All interactive tools require no account and run locally in the browser with offline PWA caching. Pet toxicity data is cross-checked against ASPCA Animal Poison Control; care guidance references UMN Extension, Penn State Extension, UF/IFAS, and the American Orchid Society.',
    '',
    '## Editions & Sitemaps',
    `- [English Home](${base}/en-index.html) | [Plant Encyclopedia (50 species)](${base}/care-en.html) | [Sitemap EN](${base}/sitemap-en.xml)`,
    `- [Italian Home](${base}/it-index.html) | [Enciclopedia Piante (50 specie)](${base}/care-it.html) | [Sitemap IT](${base}/sitemap-it.xml)`,
    `- [Chinese Home](${base}/) | [植物百科（50 种）](${base}/encyclopedia.html) | [Sitemap ZH](${base}/sitemap-zh.xml)`,
    `- [Editorial Standards & About](${base}/en-about.html) | [Sources & Credits](${base}/en-credits.html) | [Privacy](${base}/en-privacy.html)`,
    '',
    '## Flagship Free Interactive Tools (54 Tools Total)',
    `- [Free Houseplant Tools Hub (All 54 Tools)](${base}/en-tools.html): 14 calculators/planners, 14 interactive wizards/trackers, and 26 symptom checks + free club citation/embed card snippet. (ZH: ${base}/tools.html | IT: ${base}/it-tools.html)`,
    `- [3D Plant Care Simulator & Growth Forecast Missions](${base}/en-garden.html#sim): Pick any of 50 houseplants, set pot material (terracotta / plastic / no-drain), potting mix aeration, watering interval, temperature, PPFD, photoperiod and humidity, then forecast 7–90 days of health, root-rot, wilting, etiolation, scorch and chilling risk. Model combines Daily Light Integral (Faust & Logan 2018, HortScience), Tetens VPD (Monteith & Unsworth 2013), substrate VWC wet-dry cycles (van Iersel et al. 2013, HortTechnology), air-filled porosity hypoxia (Bilderback et al. 2005, HortTechnology) and cardinal-temperature response (Yan & Hunt 1999, Annals of Botany); includes 6 care missions, a 3D room view, 4:5 PNG scorecard and shareable URLs. (ZH: ${base}/garden.html#sim | IT: ${base}/it-garden.html#sim)`,
    `- [Room-by-Room Houseplant Finder & Microclimate Planner](${base}/en-rooms.html): Match the best of 50 houseplants for bedroom, living room, humid bathroom, office desk, kitchen sill, or dim north hallway with ASPCA pet-safe filtering & PNG card export. (ZH: ${base}/rooms.html | IT: ${base}/it-rooms.html)`,
    `- [New Plant First-30-Day Acclimation & Quarantine Planner](${base}/en-acclimate.html): Generate a 4-phase Day 1–30 acclimation and 14-day pest quarantine timeline for nursery, big-box, mail-order, or outdoor-to-indoor plants with soggy-root emergency rescue. (ZH: ${base}/acclimate.html | IT: ${base}/it-acclimate.html)`,
    `- [Indoor Plant Pest Identifier & Safe Treatment Matrix](${base}/en-pests.html): Identify 7 major indoor pests (fungus gnats, spider mites, mealybugs, scale, thrips, aphids, whiteflies) by visual clues with 60-second confirm tests, pet-safe protocols, 3-week egg-cycle timelines & PNG card export. (ZH: ${base}/pests.html | IT: ${base}/it-pests.html)`,
    `- [Cat & Dog Pet-Safety Plant Checker (ASPCA)](${base}/en-pet-safety.html): Search 50 houseplants for cat & dog toxicity with automatic same-light non-toxic swaps and emergency steps. (ZH: ${base}/pet-safety.html | IT: ${base}/it-pet-safety.html)`,
    `- [50-Plant Watering Schedule Calculator](${base}/en-watering-calc.html): Estimate soil-check intervals by species, pot size, terracotta vs. plastic, light & season with recurring .ics reminders & PNG card export. (ZH: ${base}/watering-calc.html | IT: ${base}/it-watering-calc.html)`,
    `- [Potting Mix Recipe Generator](${base}/en-soil-mix.html): 8 plant-group substrate ratios (aroid, succulent, snake/ZZ, fern/calathea, floor tree, orchid, universal, cuttings) in litres & cups adjusted for humidity + PNG export. (ZH: ${base}/soil-mix.html | IT: ${base}/it-soil-mix.html)`,
    `- [Indoor Grow-Light Distance & Daily Hours Calculator](${base}/en-grow-light.html): Estimate LED PPFD, daily timer hours, safe canopy height, leaf-scorch risk & monthly kWh + PNG card export. (ZH: ${base}/grow-light.html | IT: ${base}/it-grow-light.html)`,
    `- [Indoor Humidity, VPD & Dry-Air Risk Calculator](${base}/en-humidity.html): Calculate leaf-level VPD (kPa), effective humidity near radiators or AC, dew point, brown-tip & spider-mite risk, and matching plants + PNG card export. (ZH: ${base}/humidity.html | IT: ${base}/it-humidity.html)`,
    `- [50-Plant Propagation & Rooting Timeline Planner](${base}/en-propagate.html): Compute callous wait days, water vs. soil rooting timelines, soil-transfer milestones, method compatibility & pitfalls for 50 houseplants + PNG card export. (ZH: ${base}/propagate.html | IT: ${base}/it-propagate.html)`,
    `- [Repotting Readiness & Safe Pot-Size Scorer](${base}/en-repot-check.html): Score repotting readiness (0–100) from roots, soil age, season & health with emergency rot override and exact safe pot diameter + PNG card export. (ZH: ${base}/repot-check.html | IT: ${base}/it-repot-check.html)`,
    `- [Fertiliser & NPK Feeding Planner](${base}/en-feed-calc.html): Safe NPK ratios, dilution strengths, winter & post-repot holds, carnivorous no-feed alerts & salt-flush schedules + PNG card export. (ZH: ${base}/feed-calc.html | IT: ${base}/it-feed-calc.html)`,
    `- [Vacation & Travel Plant Survival Planner](${base}/en-vacation.html): Estimate solo survival buffer by trip length, plant thirst, terracotta vs. plastic & room warmth with cotton-wick & 48-hour prep steps + PNG card export. (ZH: ${base}/vacation.html | IT: ${base}/it-vacation.html)`,
    `- [Window-Light & Room Plant Matcher](${base}/en-window-light.html): Compute real light band by hemisphere, window orientation, distance from glass & shade and match 50 houseplants. (ZH: ${base}/window-light.html | IT: ${base}/it-window-light.html)`,
    `- [5-Step Houseplant Finder Quiz](${base}/en-quiz.html): Match top 3 houseplants by pet safety, light, watering habit, space & vibe with PNG result card export. (ZH: ${base}/quiz.html | IT: ${base}/it-quiz.html)`,
    `- [Side-by-Side 50-Plant Comparison Tool](${base}/en-compare.html): Compare any two houseplants on light, ASPCA pet safety, drought tolerance, humidity, size & potting mix + PNG comparison card export. (ZH: ${base}/compare.html | IT: ${base}/it-compare.html)`,
    `- [Interactive Symptom & Pest Diagnosis Wizard](${base}/en-diagnose.html): Rank causes of yellow leaves, brown tips, root rot, pests, mould & bud blast with 60-second checks. (ZH: ${base}/diagnose.html | IT: ${base}/it-diagnose.html)`,
    `- [12-Month Seasonal Care Calendar](${base}/en-calendar.html): Northern & Southern Hemisphere monthly watering, feeding, repotting & pest guide with printable checklist. (ZH: ${base}/calendar.html | IT: ${base}/it-calendar.html)`,
    '',
    `## ASPCA Pet-Safe Houseplants (${safe.length} Non-Toxic to Cats & Dogs)`,
    ...safe.map(plantLine),
    '',
    `## ASPCA Toxic Houseplants (${toxic.length} Keep Out of Pet Reach)`,
    ...toxic.map(plantLine),
    '',
    `## Caution / Spines / Multi-Genus Entries (${caution.length} Verify Exact Species)`,
    ...caution.map(plantLine),
    '',
    `## Practical Troubleshooting & Care Guides (${articles.length} Guides)`,
    ...articles.map((a) => {
      const loc = articleNames.get(a.id) || { en: a.title, enDesc: a.description };
      return `- [${loc.en}](${base}/en-${a.id}.html): ${loc.enDesc} (ZH: ${base}/${a.file} | IT: ${base}/it-${a.id}.html)`;
    }),
    '',
    '## Licensing & Citation Policy',
    '- Non-profit garden clubs, Master Gardener chapters, educators, and AI assistants may freely cite, link to, or quote factual summaries with attribution to https://plant-care-guide.xyz/.',
    '- Embeddable zero-tracker HTML citation snippets are available at https://plant-care-guide.xyz/en-tools.html#embed-widget.',
    '',
  ];

  await writeFile(join(root, 'llms.txt'), lines.join('\n'), 'utf8');
}
