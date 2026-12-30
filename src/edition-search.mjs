import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { checkEntries } from './care-checks.mjs';

export async function writeEditionSearchIndexes(root, plants, articles) {
  const readRows = async (name) =>
    (await readFile(join(root, 'src/data/locales', name + '.txt'), 'utf8'))
      .trim()
      .split(/\r?\n/)
      .map((line) => line.split('|'));

  const plantRows = new Map((await readRows('plants')).map(([slug, ...rest]) => ['plant-' + slug, rest]));
  const articleRows = new Map((await readRows('articles')).map(([slug, ...rest]) => [slug, rest]));
  const categoryRows = await readRows('categories');
  const questionRows = new Map((await readRows('plant-questions')).map(([slug, ...rest]) => ['plant-' + slug, rest]));

  const langs = [
    { lang: 'en', idx: 1, col: 0 },
    { lang: 'it', idx: 2, col: 1 },
  ];

  for (const { lang, idx, col } of langs) {
    const it = lang === 'it';
    const t = (en, ita) => (it ? ita : en);
    const url = (id) => (id === 'encyclopedia' ? `care-${lang}.html` : `${lang}-${id}.html`);
    const lightText = (light) =>
      [t('Low light', 'Poca luce'), t('Indirect light', 'Luce diffusa'), t('Bright light', 'Luce intensa')][
        ['耐阴', '散射光', '强光'].indexOf(light)
      ];
    const petSub = (pet) =>
      ({
        safe: t('Pet-safe', 'Sicura per animali'),
        caution: t('Check species / spines', 'Verifica specie o spine'),
        toxic: t('Toxic to pets', 'Tossica per animali'),
      })[pet || 'caution'];
    const petKeywords = (pet) =>
      pet === 'safe'
        ? t('pet-safe non-toxic cat dog safe pets', 'sicura per animali non tossica gatti cani animali domestici')
        : pet === 'toxic'
          ? t('toxic poisonous keep away from cats dogs pets', 'tossica velenosa tenere lontano da cani gatti animali')
          : t('caution check species spines pets', 'attenzione verifica specie spine animali');
    const droughtKeywords = (drought) =>
      drought === 'high' ? t('drought tolerant low maintenance travel', 'tollera siccita poca acqua vacanza viaggi') : '';
    const sizeKeywords = (size) =>
      ({
        compact: t('compact small desk windowsill', 'compatta piccola scrivania davanzale'),
        medium: t('medium shelf hanging tabletop', 'media mensola ricadente'),
        floor: t('large floor living room tree', 'grande pavimento soggiorno albero'),
      })[size || 'medium'];

    const entries = [];

    for (const p of plants) {
      const row = plantRows.get(p.id);
      if (!row) throw new Error('Missing localized plant row: ' + p.id);
      const q = questionRows.get(p.id)?.[idx] || '';
      const traits = p.traits || {};
      entries.push({
        kind: 'plant',
        title: row[col],
        sub: `${t('Plant', 'Pianta')} · ${lightText(p.light)} · ${petSub(traits.pet)}`,
        url: url(p.id),
        keywords: [
          p.nameLa,
          p.slug.replaceAll('-', ' '),
          lightText(p.light),
          petKeywords(traits.pet),
          droughtKeywords(traits.drought),
          sizeKeywords(traits.size),
          q,
        ]
          .filter(Boolean)
          .join(' '),
      });
    }

    const guideSynonyms = {
      'fertilizer-guide': t('fertilizer fertiliser feeding plant food nutrients', 'concime concimare fertilizzante nutrienti'),
      'watering-guide': t('watering water schedule moisture root rot', 'annaffiare annaffiature acqua umidita'),
      'repotting-guide': t('repot repotting soil mix pot size roots', 'rinvaso rinvasare vaso terriccio substrato'),
      'pest-article': t('pests bugs spider mites scale mealybugs fungus gnats thrips', 'parassiti insetti ragnetto cocciniglia sciaridi tripidi'),
      'lighting-guide': t('light window sun shade grow light', 'luce finestra sole ombra lampada'),
      'propagation-guide': t('propagate propagation stem cutting division roots', 'propagazione talea divisione radici'),
    };
    for (const a of articles) {
      const row = articleRows.get(a.id);
      if (!row) throw new Error('Missing localized article row: ' + a.id);
      const summary = row[col + 2] || '';
      entries.push({
        kind: 'guide',
        title: row[col],
        sub: t('Care guide', 'Guida alla cura'),
        url: url(a.id),
        keywords: [a.id.replaceAll('-', ' '), guideSynonyms[a.id] || '', summary.slice(0, 180)].filter(Boolean).join(' '),
      });
    }

    const coreTools = [
      {
        title: t('Free houseplant tools & calculators hub', 'Strumenti e calcolatori gratuiti'),
        sub: t('Tool hub · 14 calculators, 14 wizards & 26 checks (54 tools)', 'Raccolta strumenti · 14 calcolatori, 14 guide e 26 verifiche (54)'),
        url: url('tools'),
        keywords: t('free tools calculators hub 54 checklist printables diagnostic soil dose bulb space grow light humidity vpd propagate repot feed npk vacation pest id rooms acclimate embed', 'strumenti gratuiti calcolatori 54 verifiche diagnosi terriccio concime bulbi spazio lampada led umidita vpd propagazione rinvaso vacanze parassiti stanze ambientamento'),
      },
      {
        title: t('3D plant care simulator & growth forecast missions', 'Simulatore 3D di cura e crescita delle piante'),
        sub: t('Tool · 6 care missions + 50-plant DLI/VPD/moisture 3D room simulator', 'Strumento · 6 sfide + simulatore 3D DLI/VPD/umidità per 50 piante'),
        url: `${url('garden')}#sim`,
        keywords: t('3d garden room simulator missions predict growth dli vpd moisture root rot terracotta pot potting mix time lapse scorecard', 'giardino 3d simulatore sfide previsione crescita dli vpd umidita marciume terracotta vaso substrato scheda'),
      },
      {
        title: t('Room-by-room houseplant finder & microclimate planner', 'Guida piante per stanza e microclima'),
        sub: t('Tool · Best plants for bedroom, living room, bathroom, office & hallway', 'Strumento · Migliori piante per camera, soggiorno, bagno, ufficio e nord'),
        url: url('rooms'),
        keywords: t('best bedroom plants bathroom plants office desk plants living room floor plants kitchen windowsill dim hallway north window low light pet safe rooms', 'piante camera da letto bagno scrivania ufficio soggiorno cucina davanzale corridoio nord poca luce sicure animali stanze'),
      },
      {
        title: t('New plant first-30-day acclimation & quarantine planner', 'Piano ambientamento e quarantena nuova pianta (30 giorni)'),
        sub: t('Tool · Should I repot right away? 14-day quarantine & shipped rescue', 'Strumento · Rinvasare subito? Quarantena 14 giorni e salvataggio spedizione'),
        url: url('acclimate'),
        keywords: t('new houseplant acclimation quarantine 14 days should i repot right away ikea nursery shipped plant wilted shock mesh plug first 30 days', 'nuova pianta ambientamento quarantena 14 giorni rinvasare subito vivaio ikea spedizione shock radici primi 30 giorni'),
      },
      {
        title: t('Indoor plant pest identifier & safe treatment matrix', 'Identificatore parassiti e piano sicuro in 3 settimane'),
        sub: t('Tool · 7 pests (gnats, mites, mealybugs, scale, thrips) & pet-safe plans', 'Strumento · 7 parassiti (sciaridi, ragnetto, cocciniglia, tripidi) e cure sicure'),
        url: url('pests'),
        keywords: t('pest identifier fungus gnats spider mites webbing mealybugs white cottony fuzz scale brown bumps thrips silvery streaks aphids whiteflies pet safe bti neem soap 3 week', 'identificatore parassiti sciaridi moscerini ragnetto rosso ragnatele cocciniglia cotonosa scudetto tripidi afidi mosca bianca rimedi sicuri animali sapone potassico'),
      },
      {
        title: t('Indoor LED grow-light height & daily hours calculator', 'Calcolatore altezza e ore lampada LED per piante'),
        sub: t('Tool · PPFD, timer hours, scorch height & monthly kWh', 'Strumento · PPFD, ore timer, distanza e kWh mensili'),
        url: url('grow-light'),
        keywords: t('grow light led lamp ppfd dli hours distance height wattage electricity winter dark room bathroom timer', 'lampada led piante luce artificiale ppfd ore timer distanza altezza watt consumo inverno stanza buia'),
      },
      {
        title: t('Indoor humidity, VPD & dry-air risk calculator', 'Calcolatore umidità, VPD e rischio aria secca'),
        sub: t('Tool · Leaf VPD (kPa), brown-tip risk, misting myth & matching plants', 'Strumento · VPD (kPa), punte secche, termosifoni e piante adatte'),
        url: url('humidity'),
        keywords: t('humidity vpd vapor pressure deficit dry air winter heating radiator brown tips crispy edges spider mites misting pebble tray humidifier calathea fern prayer plant', 'umidita vpd aria secca termosifoni riscaldamento punte secche ragnetto rosso nebulizzare sottovaso umidificatore calatea felce maranta'),
      },
      {
        title: t('50-plant propagation & rooting timeline planner', 'Guida tempi di propagazione e radicazione (50 piante)'),
        sub: t('Tool · Callous days, water vs soil rooting & transfer milestones', 'Strumento · Cicatrizzazione, radicazione in acqua/terra e rinvaso'),
        url: url('propagate'),
        keywords: t('propagate propagation rooting timeline cutting node water soil division pups leaf cutting callous monstera pothos snake plant pilea jade string of pearls', 'propagazione talee radicazione tempi acqua terra divisione polloni foglia cicatrizzazione monstera pothos sansevieria pilea giada'),
      },
      {
        title: t('Houseplant repotting readiness & pot-size scorer', 'Verifica prontezza rinvaso e misura vaso'),
        sub: t('Tool · 0–100 score, root-bound check & safe next pot cm', 'Strumento · Punteggio 0–100, radici e diametro nuovo vaso'),
        url: url('repot-check'),
        keywords: t('when to repot root bound pot size how much bigger emergency root rot winter repotting score', 'quando rinvasare radici strette misura vaso quanto piu grande marciume inverno punteggio'),
      },
      {
        title: t('Houseplant fertiliser & NPK feeding planner', 'Piano concimazione e formula NPK piante'),
        sub: t('Tool · Safe NPK ratios, dilution, pauses & salt-flush schedule', 'Strumento · Formula NPK, diluizione sicura, pause e lavaggio sali'),
        url: url('feed-calc'),
        keywords: t('fertiliser fertilizer npk feeding schedule how often dilute burn flush white crust winter post repot carnivorous', 'concime fertilizzante npk frequenza diluizione bruciature lavaggio sali crosta bianca inverno carnivore'),
      },
      {
        title: t('Vacation & travel houseplant watering survival planner', 'Piano sopravvivenza piante in vacanza'),
        sub: t('Tool · Solo survival buffer, cotton wick & 48-hour checklist', 'Strumento · Autonomia giorni, stoppino cotone e lista partenza'),
        url: url('vacation'),
        keywords: t('vacation holiday travel keep plants alive away watering wick globe terracotta sitter checklist 2 weeks', 'vacanze viaggio come lasciare piante acqua stoppino cotone sfere terracotta giorni partenza'),
      },
      {
        title: t('5-step houseplant finder quiz', 'Test: quale pianta da interno scegliere'),
        sub: t('Tool · Match top 3 plants by pets, light & habit', 'Strumento · Trova le 3 piante ideali per casa tua'),
        url: url('quiz'),
        keywords: t('quiz what houseplant should i get beginner finder pet safe low light match recommender', 'test quale pianta da interno scegliere principianti sicura animali poca luce consigli'),
      },
      {
        title: t('Side-by-side houseplant comparison tool', 'Confronto tra due piante da interno'),
        sub: t('Tool · Compare 50 species on light, pet safety & care', 'Strumento · Confronta 50 specie su luce, animali e cure'),
        url: url('compare'),
        keywords: t('compare vs versus monstera pothos philodendron prayer plant maranta snake zz plant areca parlor palm fiddle leaf fig rubber plant peace lily pilea jade christmas cactus string of pearls which easier', 'confronto vs monstera pothos filodendro maranta sansevieria zamioculcas palma areca ficus lyrata elastica spatifillo pilea giada cactus di natale quale scegliere'),
      },
      {
        title: t('50-plant watering schedule calculator', 'Calcolatore frequenza annaffiature (50 piante)'),
        sub: t('Tool · Pot size, terracotta vs plastic, light & .ics reminder', 'Strumento · Vaso, terracotta o plastica, luce e promemoria .ics'),
        url: url('watering-calc'),
        keywords: t('how often to water houseplant watering schedule frequency calculator terracotta plastic winter summer ics reminder', 'ogni quanto annaffiare frequenza annaffiature calcolatore terracotta plastica estate inverno promemoria ics'),
      },
      {
        title: t('Houseplant potting mix recipe generator', 'Generatore ricette substrato per piante'),
        sub: t('Tool · 8 soil ratios in litres & cups (aroid, succulent, orchid)', 'Strumento · 8 ricette substrato in litri e tazze'),
        url: url('soil-mix'),
        keywords: t('potting mix soil recipe ratio monstera aroid succulent cactus orchid bark perlite pumice coco coir litres cups', 'terriccio substrato ricetta proporzioni monstera aracee succulente cactus orchidea corteccia perlite pomice cocco litri'),
      },
      {
        title: t('Interactive symptom & pest diagnosis wizard', 'Diagnosi guidata sintomi e parassiti'),
        sub: t('Tool · Rank causes from leaf, soil & pest clues', 'Strumento · Cause ordinate per foglie, terriccio e parassiti'),
        url: url('diagnose'),
        keywords: t('diagnose wizard yellow leaves brown tips drooping root rot mushy spider mites thrips mould bud drop', 'diagnosi guidata foglie gialle punte secche marciume radicale ragnetto tripidi muffa boccioli'),
      },
      {
        title: t('12-month seasonal houseplant care calendar', 'Calendario cure mensili piante da interno'),
        sub: t('Tool · Northern & Southern Hemisphere monthly tasks', 'Strumento · Cure mese per mese per entrambi gli emisferi'),
        url: url('calendar'),
        keywords: t('calendar monthly seasonal schedule spring summer autumn winter hemisphere repotting fertilising print', 'calendario mensile stagionale primavera estate autunno inverno emisfero rinvaso concime stampa'),
      },
      {
        title: t('Window-light & room plant matcher', 'Abbinamento luce finestra e piante'),
        sub: t('Tool · Match plants by window direction & distance', 'Strumento · Abbina piante per esposizione e distanza'),
        url: url('window-light'),
        keywords: t('window light north south east west facing distance shade dark room grow light matcher', 'finestra luce nord sud est ovest distanza ombra stanza buia lampada abbinamento'),
      },
      {
        title: t('Cat & dog pet-safety plant checker', 'Verifica piante sicure per cani e gatti'),
        sub: t('Tool · ASPCA safety lookup & safe swaps', 'Strumento · Sicurezza ASPCA e alternative'),
        url: url('pet-safety'),
        keywords: t('pet safe cat dog toxic poisonous aspca non-toxic swap alternative checker', 'animali cane gatto tossica sicura non tossica aspca alternative verifica'),
      },
      {
        title: t('My garden planner & care calendar', 'Il mio giardino e calendario cure'),
        sub: t('Tool · Compare, save & export JSON', 'Strumento · Confronta, salva ed esporta JSON'),
        url: url('garden'),
        keywords: t('garden compare schedule calendar ics backup json pet safe light matcher', 'giardino confronta calendario ics backup json sicurezza animali luce'),
      },
      {
        title: t('Potting mix & soil volume calculator', 'Calcolatore del terriccio per rinvaso'),
        sub: t('Tool · Repotting calculator', 'Strumento · Calcolo litri di terriccio'),
        url: url('repotting-guide') + '#soil-volume',
        keywords: t('pot volume litres soil mix calculator repotting measurements', 'vaso volume litri terriccio calcolatore rinvaso misure'),
      },
      {
        title: t('Liquid fertiliser dose calculator', 'Calcolatore dose concime liquido'),
        sub: t('Tool · Fertiliser dilution', 'Strumento · Diluizione concime'),
        url: url('fertilizer-guide') + '#dose',
        keywords: t('fertiliser fertilizer dose ml litres jug dilution calculator', 'concime fertilizzante dose ml litri brocca calcolatore'),
      },
      {
        title: t('Watering log by pot', 'Diario delle annaffiature per vaso'),
        sub: t('Tool · Track soil checks & JSON export', 'Strumento · Diario umidità ed esportazione JSON'),
        url: url('watering-guide') + '#waterLog',
        keywords: t('watering log journal moisture weight pot check backup', 'diario annaffiature umidita peso vaso controlli backup'),
      },
      {
        title: t('Bulb bloom backwards planner', 'Calcolatore fioritura dei bulbi'),
        sub: t('Tool · Chilling & forcing dates', 'Strumento · Date di freddo e forzatura'),
        url: url('bulb-flower-guide') + '#bulb-planner',
        keywords: t('bulb forcing chilling hyacinth tulip daffodil paperwhite bloom date planner calculator', 'bulbi forzatura freddo giacinto tulipano narciso paperwhite data fioritura calcolatore'),
      },
      {
        title: t('Large floor plant space calculator', 'Calcolatore spazio grandi piante'),
        sub: t('Tool · Walkway & canopy clearance', 'Strumento · Passaggio e larghezza chioma'),
        url: url('large-plant-guide') + '#space-fit',
        keywords: t('large floor plant clearance walkway width height pot diameter space fit calculator', 'grande pianta pavimento passaggio larghezza altezza vaso spazio calcolatore'),
      },
    ];
    for (const tool of coreTools) {
      entries.push({ kind: 'tool', ...tool });
    }

    for (const item of checkEntries(idx, url)) {
      entries.push({
        kind: 'tool',
        title: item.title,
        sub: t('Interactive symptom check', 'Verifica guidata interattiva'),
        url: item.url,
        keywords: [item.slug.replaceAll('-', ' '), item.anchor.replaceAll('-', ' '), t('check tool diagnose', 'verifica strumento diagnosi')].join(' '),
      });
    }

    for (const [slug, enName, itName, enDesc, itDesc] of categoryRows) {
      entries.push({
        kind: 'category',
        title: it ? itName : enName,
        sub: t('Plant collection', 'Raccolta piante'),
        url: url('category-' + slug),
        keywords: [slug.replaceAll('-', ' '), (it ? itDesc : enDesc).slice(0, 140)].join(' '),
      });
    }

    const json = JSON.stringify(entries, null, 2) + '\n';
    if (/undefined|[\u4e00-\u9fff]/.test(json)) {
      throw new Error(`Invalid content in js/search-index-${lang}.json`);
    }
    await writeFile(join(root, 'js', `search-index-${lang}.json`), json, 'utf8');
  }
}
