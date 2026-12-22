const fields=[
 [
  [
   "根团中部",
   "Centre of the root ball",
   "Centro della zolla"
  ],
  [
   "没检查",
   "Unchecked",
   "Non controllato"
  ],
  [
   "仍湿",
   "Still wet",
   "Ancora umido"
  ],
  [
   "接近干透",
   "Almost dry",
   "Quasi asciutto"
  ]
 ],
 [
  [
   "白天的光照",
   "Daylight",
   "Luce diurna"
  ],
  [
   "明亮散射光",
   "Bright indirect light",
   "Luce indiretta intensa"
  ],
  [
   "偏暗",
   "Dim",
   "Scarsa"
  ],
  [
   "强烈直晒",
   "Strong direct sun",
   "Sole diretto intenso"
  ]
 ],
 [
  [
   "可见根系",
   "Visible roots",
   "Radici visibili"
  ],
  [
   "看不到",
   "Not visible",
   "Non visibili"
  ],
  [
   "摸起来坚实",
   "Firm",
   "Sode"
  ],
  [
   "软烂或脱皮",
   "Mushy or peeling",
   "Molli o sfaldate"
  ]
 ]
];
const tips=[
 [
  "先在盆边和根团中间各检查一次。表面干不代表根团也干。",
  "Check near the rim and again in the middle. A dry surface can hide a damp centre.",
  "Controlla vicino al bordo e al centro. La superficie asciutta può nascondere una zolla umida."
 ],
 [
  "先暂停浇水，倒掉套盆积水。若多片叶持续变黄，检查排水和根系。",
  "Hold off watering and empty the outer pot. If several more leaves turn yellow, inspect drainage and roots.",
  "Aspetta ad annaffiare e svuota il coprivaso. Se ingialliscono altre foglie, controlla il drenaggio e le radici."
 ],
 [
  "确认盆底有排水孔，再慢慢浇透并沥干。复查叶柄是否恢复挺立，已黄的叶片未必转绿。",
  "Check for drainage holes, then water slowly and let the pot drain. Look for firmer leaf stalks. Yellow leaves may stay yellow.",
  "Verifica i fori di drenaggio, annaffia lentamente e lascia scolare. Osserva se i piccioli riprendono vigore. Le foglie gialle possono restare tali."
 ],
 [
  "先看根系。软烂或外皮滑脱提示根受损，先别补水。找出坚实的根和健康茎节，再按救根步骤处理。",
  "Inspect roots first. Soft, slipping tissue suggests damage. Pause watering and locate firm roots and a healthy node before starting rescue work.",
  "Controlla prima le radici. I tessuti molli che si sfaldano indicano possibili danni. Prima di annaffiare cerca radici sode e un nodo sano."
 ],
 [
  "光线较弱时盆土可能干得更慢。移近有散射光的窗边，再观察干湿变化。",
  "The mix may dry more slowly in low light. Move nearer a window with indirect light and track drying.",
  "Con poca luce il terriccio può asciugare più lentamente. Avvicina il vaso a una finestra con luce indiretta e osserva la zolla."
 ],
 [
  "比较向阳面和背阴面。若只有向阳面出现漂白干斑，先用纱帘过滤强光。",
  "Compare shaded and exposed leaves. If only exposed leaves show dry bleached patches, filter the sun with a sheer curtain.",
  "Confronta le foglie esposte e quelle in ombra. Se solo quelle al sole hanno chiazze secche e scolorite, filtra la luce con una tenda leggera."
 ]
];
export function pothosCheck(i){
 const t=(...values)=>values[i];
 const selects=fields.map(([label,...options])=>'<label>'+label[i]+'<select required><option value="">'+t('请选择','Choose','Scegli')+'</option>'+options.map((v,j)=>'<option value="'+j+'">'+v[i]+'</option>').join('')+'</select></label>').join('');
 const guide=['','en-','it-'][i]+'garden.html#window-test';
 return '<section class="kit" id="pothos-check"><h2>'+t('土培绿萝今天要浇水吗？','Should I water my potted pothos today?','Devo annaffiare il pothos in terra oggi?')+'</h2><p>'+t('仅适用于土培。无需专门脱盆检查。','For plants in potting mix. Leave the plant in its pot for this check.','Solo per piante in terriccio. Per questa verifica lascia la pianta nel vaso.')+' <a href="'+guide+'">'+t('测窗边光照','Check window light','Valuta la luce')+'</a></p><form hidden>'+selects+'<button type="submit">'+t('查看下一步','Show next step','Vedi cosa fare')+'</button></form><div aria-live="polite">'+tips.map((row,k)=>'<p><strong>'+fields[k<3?0:k===3?2:1][k<3?k+1:k===3?3:k-2][i]+' · </strong>'+row[i]+'</p>').join('')+'</div><small>'+t('养护参考','Care reference','Fonte')+' · <a href="https://hgic.clemson.edu/factsheet/how-to-grow-pothos-indoors-epipremnum-spp-care-cultivars-and-common-problems/">Clemson Extension · Pothos</a></small></section><script defer src="js/pothos-check.js"></script>';
}
