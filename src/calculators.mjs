const floorCatalog = [
  { id: 'plant-dracaena', spread: 55, height: 150, pet: 'toxic' },
  { id: 'plant-yucca', spread: 55, height: 150, pet: 'toxic' },
  { id: 'plant-fortune', spread: 65, height: 150, pet: 'safe' },
  { id: 'plant-dragon-bone', spread: 65, height: 180, pet: 'caution' },
  { id: 'plant-rubber-plant', spread: 70, height: 170, pet: 'toxic' },
  { id: 'plant-fiddle', spread: 80, height: 190, pet: 'toxic' },
  { id: 'plant-monstera', spread: 90, height: 160, pet: 'toxic' },
  { id: 'plant-areca-palm', spread: 95, height: 180, pet: 'safe' },
  { id: 'plant-bird-of-paradise', spread: 110, height: 200, pet: 'toxic' },
];

export function addCalculators(html, id, i, url, name, t) {
  if (id === 'bulb-flower-guide') {
    const bulbOpts = [
      ['hyacinth', t('风信子（冷处理 12 周 + 催花 3 周）', 'Hyacinth (12w chill + 3w forcing)', 'Giacinto (12 sett. freddo + 3 sett. forzatura)')],
      ['tulip', t('郁金香（冷处理 14 周 + 催花 3 周）', 'Tulip (14w chill + 3w forcing)', 'Tulipano (14 sett. freddo + 3 sett. forzatura)')],
      ['daffodil', t('喇叭水仙（冷处理 13 周 + 催花 3 周）', 'Daffodil (13w chill + 3w forcing)', 'Narciso a tromba (13 sett. freddo + 3 sett. forzatura)')],
      ['paperwhite', t('纸白水仙（免冷处理，水培/土培约 5 周）', 'Paperwhite narcissus (no chill, ~5w)', 'Narciso paperwhite (senza freddo, ~5 sett.)')],
    ]
      .map(([v, label]) => `<option value="${v}">${label}</option>`)
      .join('');
    const stateOpts = [
      ['unchilled', t('普通未预冷种球', 'Unchilled bulb', 'Bulbo non refrigerato')],
      ['prechilled', t('已预冷种球（五度球）', 'Pre-chilled bulb', 'Bulbo già refrigerato')],
    ]
      .map(([v, label]) => `<option value="${v}">${label}</option>`)
      .join('');
    const form =
      '<form class="pot-fit" id="bulb-planner"><h2>' +
      t('球根花期倒推计算器', 'Bulb bloom backwards planner', 'Calcolatore fioritura dei bulbi') +
      '</h2><p>' +
      t(
        '先选定想要看花的日期，倒推出低温春化上盆日和移入明亮暖室的日期。若买的是已预冷「五度球」或纸白水仙，将自动跳过冷处理阶段。',
        'Pick your target bloom date to count backwards to potting/chilling start and the move into a bright warm room. Pre-chilled bulbs and paperwhites skip cold chilling automatically.',
        'Scegli la data di fioritura desiderata per calcolare a ritroso l’inizio del freddo e il passaggio in una stanza luminosa. Bulbi pre-refrigerati e paperwhite saltano la fase fredda.'
      ) +
      '</p><label>' +
      t('球根品种', 'Bulb type', 'Tipo di bulbo') +
      '<select name="bulb">' +
      bulbOpts +
      '</select></label><label>' +
      t('种球状态', 'Bulb state', 'Stato del bulbo') +
      '<select name="chilled">' +
      stateOpts +
      '</select></label><label>' +
      t('目标开花日期', 'Target bloom date', 'Data di fioritura prevista') +
      '<input type="date" name="bloom" required value="2027-02-14"></label><button type="submit">' +
      t('倒推日程', 'Calculate schedule', 'Calcola calendario') +
      '</button><output aria-live="polite"></output><small>' +
      t(
        '按 4–9°C 低温生根、16–20°C 明亮室内催花估算；室温偏暖通常提早 4–7 天，偏冷则延后。',
        'Based on 4–9 °C rooting/chilling and 16–20 °C bright indoor forcing; warmer rooms bloom 4–7 days earlier.',
        'Stima basata su 4–9 °C per il freddo e 16–20 °C in casa alla luce; ambienti più caldi anticipano la fioritura di 4–7 giorni.'
      ) +
      '</small><div class="calc-share" hidden><label>' +
      t('复制含日程的链接', 'Copy link with this bloom schedule', 'Copia il link con questo calendario') +
      '<input type="text" readonly></label></div></form><script defer src="js/calculators.js"></script>';
    return html.replace('<nav class="topic-next"', form + '<nav class="topic-next"');
  }

  if (id === 'large-plant-guide') {
    const data = floorCatalog.map((item) => ({
      id: item.id,
      name: name(item.id),
      url: url(item.id),
      spread: item.spread,
      height: item.height,
      pet: item.pet,
    }));
    const fields = [
      ['width', t('墙角/窗边可用总宽', 'Available corner/wall width', 'Larghezza totale disponibile'), 120, 30, 600],
      ['walkway', t('需保留过道/开门净宽', 'Walkway or door clearance', 'Passaggio o apertura porta'), 40, 0, 300],
      ['height', t('地面到窗顶/天花板高度', 'Floor-to-window/ceiling height', 'Altezza da terra a finestra/soffitto'), 240, 80, 500],
      ['pot', t('计划花盆外径', 'Planned pot diameter', 'Diametro previsto del vaso'), 32, 15, 120],
    ];
    const form =
      '<form class="pot-fit" id="space-fit"><h2>' +
      t('大盆绿植空间与过道适配计算器', 'Large floor plant space & clearance calculator', 'Calcolatore spazio per grandi piante') +
      '</h2><p>' +
      t(
        '输入墙角宽度、开门过道余量、高度和盆径，算清真实可用冠幅，并筛出能摆进这个位置且不挡门的落地绿植。',
        'Enter your corner width, walkway or door clearance, ceiling height and pot diameter to calculate usable canopy spread and see which floor plants fit without blocking traffic.',
        'Inserisci larghezza disponibile, passaggio da lasciare libero, altezza e diametro del vaso per calcolare lo spazio reale della chioma e vedere quali grandi piante entrano senza intralciare.'
      ) +
      '</p>' +
      fields
        .map(
          ([k, label, def, min, max]) =>
            `<label>${label} (cm)<input type="number" name="${k}" min="${min}" max="${max}" step="1" required value="${def}"></label>`
        )
        .join('') +
      '<button type="submit">' +
      t('计算适配品种', 'Check fitting plants', 'Verifica piante adatte') +
      '</button><output aria-live="polite"></output><ul class="calc-results" aria-live="polite"></ul><small>' +
      t(
        '按成熟室内单株冠幅估算；若靠暖气或空调出风口，请额外再留 30–50 厘米缓冲。',
        'Uses typical mature indoor canopy widths; add 30–50 cm extra buffer near heaters or air vents.',
        'Valori basati sulla chioma adulta tipica in casa; aggiungi 30–50 cm di margine vicino a termosifoni o getti d’aria.'
      ) +
      '</small><div class="calc-share" hidden><label>' +
      t('复制含空间尺寸的链接', 'Copy link with these room dimensions', 'Copia il link con queste misure') +
      '<input type="text" readonly></label></div>' +
      '<script type="application/json" id="space-fit-data">' +
      JSON.stringify(data).replace(/</g, '\\u003c') +
      '</script></form><script defer src="js/calculators.js"></script>';
    return html.replace('<nav class="topic-next"', form + '<nav class="topic-next"');
  }

  return html;
}
