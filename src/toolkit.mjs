import {checkDirectory} from './care-checks.mjs';
import {readFileSync} from 'node:fs';
const rows=file=>readFileSync(new URL('./data/'+file+'.txt',import.meta.url),'utf8').trim().split(/\r?\n/).map(x=>x.split('|'));
const cases=rows('visual-check');
const notes=rows('plant-notes');
const signs=[
 ['叶片发黄','Yellow leaves','Foglie gialle'],['叶尖干焦','Dry tips','Punte secche'],['斑点虫迹','Spots and pests','Macchie e parassiti'],['叶片下垂','Drooping leaves','Foglie flosce'],['根系异常','Root problems','Problemi alle radici'],['落花落蕾','Bud or flower drop','Caduta di fiori o boccioli']
];
const extra=[
 [4,'pothos-rescue','褐根仍坚实','Brown but firm roots','Radici scure ma sode','保留坚实部分，观察是否出现软烂或异味。','Keep firm roots and watch for softening or a sour smell.','Conserva le radici sode e controlla se si ammorbidiscono o emanano cattivo odore.'],
 [4,'repotting-guide','盆壁密集盘根，水很快流走','Tight coils and rapid runoff','Radici fitte e acqua che scorre subito','检查根团中心是否仍干，量根团宽度，试放有排水孔的盆。','Check for a dry core. Measure the root ball and try a pot with drainage holes.','Controlla se il centro è secco. Misura la zolla e prova un vaso con fori di drenaggio.'],
 [4,'pothos-rescue','根皮滑脱，留下细芯','Root covering slips away','Il rivestimento si sfila','先倒掉积水，区分坚实和软烂的根，检查茎基是否也发软。','Drain standing water. Separate firm roots from mushy ones and check the stem base.','Elimina i ristagni. Distingui le radici sode da quelle molli e controlla la base del fusto.'],
 [5,'orchid-buds','花苞贴着冷窗','Buds touch cold glass','Boccioli contro il vetro freddo','夜间拉帘后再看花梗位置，移开冷玻璃，标记两个饱满花苞复查。','Close curtains at night, move buds away from cold glass and track two plump buds.','Chiudi le tende la sera, allontana i boccioli dal vetro freddo e osserva due boccioli turgidi.'],
 [5,'leaf-specks','花瓣银痕，褶里有黑点','Silver streaks with dark flecks','Strie argentate e punti neri','先隔离，轻拍花朵到白纸上，放大检查细长的移动小虫。','Isolate and tap a flower over white paper. Magnify any slender moving insects.','Isola la pianta, scuoti un fiore su carta bianca e cerca con una lente insetti sottili in movimento.'],
 [5,'phalaenopsis-care','蝴蝶兰老花依次凋谢','Older moth orchid blooms fade in order','I fiori più vecchi della Phalaenopsis appassiscono in ordine','若花梗仍绿、根系坚实，先记录花期和花梗状态。','If the spike stays green and roots feel firm, record flowering time and spike condition.','Se lo stelo è verde e le radici sode, annota durata della fioritura e stato dello stelo.']
];
const monthly=[
 ['摸盆心再决定浇水，别按夏季频率补水。','Check the centre before watering. Reassess the summer routine.','Controlla il centro della zolla e rivedi il ritmo estivo.'],
 ['拍下枝梢，对照窗边日照恢复后的新生长。','Photograph shoot tips to track growth as days lengthen.','Fotografa gli apici per seguire la ripresa con le giornate più lunghe.'],
 ['查看排水孔。确认盘根且恢复生长后再考虑换盆。','Inspect drainage holes. Consider repotting if roots are crowded and growth has resumed.','Controlla i fori. Valuta il rinvaso se le radici sono fitte e la crescita è ripresa.'],
 ['检查新叶大小和节间，逐步适应更强的光。','Compare leaf size and node spacing. Increase light gradually.','Confronta foglie e internodi e aumenta la luce gradualmente.'],
 ['翻看嫩叶和叶腋，在虫害扩散前记录变化。','Inspect new leaves and joints for early pest activity.','Controlla foglie giovani e ascelle per trovare i primi parassiti.'],
 ['午后检查朝窗面的干斑，调整薄帘。','Check for dry patches facing afternoon sun and adjust the curtain.','Cerca chiazze secche verso il sole pomeridiano e regola la tenda.'],
 ['热天早晚比较盆重，先查土再补水。','Compare pot weight morning and evening during heat. Check the mix before watering.','Con il caldo confronta il peso mattina e sera e verifica il terriccio prima di annaffiare.'],
 ['出门前试跑供水方案，观察完整干湿周期。','Test holiday watering over a full drying cycle before leaving.','Prova il sistema per le vacanze durante un ciclo completo di asciugatura.'],
 ['入室前分开放置，检查叶背和盆沿。','Separate returning plants and inspect leaf undersides and pot rims.','Al rientro separa le piante e controlla il retro delle foglie e il bordo dei vasi.'],
 ['日照变短后重新记录盆土变轻所需天数。','Count days until the pot feels lighter as daylight decreases.','Con meno luce conta i giorni necessari perché il vaso si alleggerisca.'],
 ['暖气开启后，用纸条在叶片旁检查热风。','Use a strip of tissue near leaves to test for hot draughts.','Con il riscaldamento acceso usa una striscia di carta per rilevare correnti calde.'],
 ['夜间拉帘后，检查叶尖与花苞是否贴冷玻璃。','After closing curtains, check for leaves and buds touching cold glass.','Dopo aver chiuso le tende controlla se foglie e boccioli toccano il vetro freddo.']
];
const pests=[
 ['红蜘蛛','Spider mites','Ragnetto rosso','叶背细网伴浅色针点。垫白纸轻拍，放大看移动的小点。','Fine webs and pale stippling. Tap over white paper and magnify moving dots.','Ragnatele sottili e puntini chiari. Scuoti su carta bianca e cerca punti mobili con una lente.','leaf-specks','<path d="M5 10L78 47M10 45L70 6M34 4L46 50M12 14Q40 40 66 13" stroke="white" fill="none"/><circle cx="36" cy="27" r="5" fill="#ae4532"/><circle cx="55" cy="17" r="3" fill="#ae4532"/>'],
 ['介壳虫','Scale insects','Cocciniglie a scudetto','沿叶脉或叶柄找突起的小壳，侧光下比较它和扁平斑纹。','Look along veins for raised shells. Side light distinguishes them from flat markings.','Cerca scudetti in rilievo sulle nervature e confrontali con macchie piatte in luce laterale.','pest-article','<g fill="#945733" stroke="#f1c581"><ellipse cx="22" cy="37" rx="8" ry="5"/><ellipse cx="42" cy="27" rx="7" ry="5"/><ellipse cx="59" cy="18" rx="6" ry="4"/></g>'],
 ['蓟马','Thrips','Tripidi','嫩叶有银痕和黑点，打开折缝检查细长虫体。','Silver streaks and dark specks. Inspect folded growth for slender insects.','Strie argentate e punti neri. Cerca insetti sottili nelle pieghe.','leaf-specks','<path d="M8 32L40 10M33 44L71 22" stroke="#e1e3cc" stroke-width="5"/><path d="M29 24l7 -4M49 32l7 -3" stroke="#36251b" stroke-width="3"/><circle cx="22" cy="19" r="2"/><circle cx="59" cy="38" r="2"/>'],
 ['粉蚧','Mealybugs','Cocciniglie cotonose','重点检查枝杈里的白色棉团。与均匀覆盖叶面的天然粉层对比。','Check joints for white tufts. Compare with the even waxy bloom on some leaves.','Cerca ciuffi bianchi alle biforcazioni. Confrontali con la pruina uniforme di alcune foglie.','pest-article','<g fill="#fffdf3" stroke="#d7ddc6" stroke-dasharray="2"><circle cx="31" cy="30" r="9"/><circle cx="43" cy="23" r="8"/><circle cx="45" cy="34" r="6"/></g>'],
 ['小黑飞','Fungus gnats','Sciaridi','轻动花盆，看小飞虫是否从湿土表面飞起。记录出现位置。','Move the pot slightly. Watch for tiny flies rising from damp soil.','Muovi leggermente il vaso e osserva se i moscerini si alzano dal terriccio umido.','pest-article','<path fill="#775336" d="M0 39Q18 32 40 39T80 36V54H0Z"/><g fill="#ddebec"><ellipse cx="33" cy="18" rx="10" ry="5"/><ellipse cx="49" cy="18" rx="10" ry="5"/></g><path stroke="#302a29" stroke-width="4" d="M41 14v15"/>']
];
export function toolkit(html,id,i,url,t){
 const options=arr=>arr.map((r,j)=>'<option value="'+j+'">'+r[i]+'</option>').join('');
 const atlas='<section class="kit" id="pest-atlas"><h2>'+t('病虫害图鉴','Pest identification','Guida ai parassiti')+'</h2><p>'+t('示意图仅供比对。先隔离可疑盆栽，再用放大镜确认。','Illustrations are clues. Separate suspect plants and verify with a lens.','Le illustrazioni sono indicative. Isola la pianta e verifica con una lente.')+'</p>'+pests.map((r,n)=>'<details><summary><svg aria-hidden="true" viewBox="0 0 80 54"><rect width="80" height="54" rx="9" fill="#668355"/><path d="M0 50L80 8" stroke="#aec57c" stroke-width="3"/>'+r[7]+'</svg>'+r[i]+'</summary><p>'+r[i+3]+'</p><a href="'+url(r[6])+(r[6]==='pest-article'?'#part-'+(i?1:[2,3,2,3,4][n]):'')+'">'+t('检查步骤','Inspection steps','Come controllare')+' →</a></details>').join('')+'</section>';
 if(id==='pest-article'){
  const pestLink='<p><a href="'+url('pests')+'">'+t('打开七类常见害虫识别器 →','Open the 7-pest identifier →','Apri l’identificatore di 7 parassiti →')+'</a></p>';
  return html.replace('<nav class="topic-next"',pestLink+atlas+'<nav class="topic-next"');
 }
 if(id!=='garden')return html;
 const data={cases:[...cases,...extra].map(r=>[+r[0],url(r[1]),r[i+2],r[i+5]]),months:monthly.map(r=>r[i]),tips:Object.fromEntries(notes.map(r=>['plant-'+r[0],r[[2,4,5][i]]]))};
 const symptom=t('症状诊断','Symptom checker','Diagnosi'),light=t('光照匹配','Light finder','Luce'),month=t('月度养护','Monthly care','Cure mensili');
 const nav=[['diagnose',symptom],['pest-atlas',t('虫害图鉴','Pest guide','Parassiti')],['window-test',light],['season-plan',month],['compare',t('养护对比','Compare','Confronta')],['plan',t('收藏与日程','Saved plants','Piante salvate')],['mix',t('配土','Potting mix','Substrato')]];
 const menu='<nav class="topic-nav kit-links" aria-label="'+t('工具导航','Garden tools','Strumenti del giardino')+'">'+nav.map(([key,label])=>'<a href="#'+key+'">'+label+'</a>').join('')+'<a href="'+url('repotting-guide')+'#pot-fit">'+t('试盆','Pot fit','Rinvaso')+'</a><a href="'+url('repotting-guide')+'#soil-volume">'+t('用土量','Soil volume','Litri di terriccio')+'</a><a href="'+url('fertilizer-guide')+'#dose">'+t('肥液换算','Fertiliser dose','Dose di concime')+'</a></nav>';
 const tools=`<section class="kit" id="diagnose"><h2>${symptom}</h2><div class="kit-row">
 <label>${t('最明显的症状','Main symptom','Sintomo principale')}<select id="sign-choice">${options(signs)}</select></label>
 <label id="detail-choice-label" hidden>${t('再看一处','Second clue','Secondo indizio')}<select id="detail-choice" hidden></select></label></div>
 <div class="kit-answer" aria-live="polite"><strong id="clue"></strong><p id="advice"></p><a id="follow" href="${url(cases[0][1])}">${t('查看详细排查步骤','See the full guide','Leggi la guida')} →</a></div>${checkDirectory(i,url)}</section>
 <section class="kit" id="window-test"><h2>${light}</h2><label>${t('白天关灯，在叶片高度看白纸上的手影','With lights off, check your hand shadow on paper at leaf height','A luci spente osserva l’ombra della mano su carta all’altezza delle foglie')}
 <select id="shadow">${options([['有窗但影子很淡','Faint shadow near a window','Ombra debole vicino alla finestra'],['光线明亮，影子边缘柔和','Bright with soft shadows','Luce diffusa e ombre morbide'],['直射光形成清晰手影','Sharp shadow in direct sun','Ombra netta al sole'],['无窗且没有补光','No window or grow light','Senza finestra né lampada per piante']])}</select></label>
 <p>${t('早、中、晚各看一次。强光植物也要逐渐适应直射光。','Check morning, noon and afternoon. Introduce direct sun gradually.','Ripeti mattina, mezzogiorno e pomeriggio. Abitua le piante al sole gradualmente.')}</p>
 <button type="button" id="apply-light">${t('按光线筛选下方植物','Filter plants below','Filtra le piante qui sotto')}</button></section>`;
 const calendar=`<section class="kit" id="season-plan"><h2>${month}</h2><p>${t('按温带季节提供检查提示。以实际光照、温度和生长状态为准。','Seasonal prompts assume a temperate climate. Adjust for actual light, temperature and growth.','Indicazioni per climi temperati. Adattale a luce, temperatura e crescita reali.')}</p>
 <div class="kit-row"><label id="care-month-label" hidden>${t('月份','Month','Mese')}<select id="care-month" hidden></select></label><label>${t('地区','Hemisphere','Emisfero')}<select id="hemisphere">${options([['北半球','Northern','Nord'],['南半球','Southern','Sud']])}</select></label></div>
 <label id="care-plant-label" hidden>${t('选择植物','Choose a plant','Scegli una pianta')}<select id="care-plant" hidden></select></label>
 <div aria-live="polite" class="kit-answer"><p id="month-note"></p><p id="plant-note"></p></div>
 <p id="date-preview"></p><button id="apply-date" type="button">${t('带入下方日程，确认后保存','Fill in the schedule for review','Compila il calendario e verifica')}</button></section>`;
 const scripts='<script type="application/json" id="kit-data">'+JSON.stringify(data).replaceAll('<','\\u003c')+'</script><script defer src="js/kit.js"></script>';
 if(i)html=html.replace('<div class="pair">','<div class="pair" id="compare">').replace('<details><summary>',menu+tools+'<details id="choose" open><summary>').replace('<ul id="matches">','<label>'+t('','Routine','Abitudini')+'<select id="habit">'+options([['','Any','Tutte'],['','Often away','Spesso fuori casa'],['','Water culture','Coltura in acqua']])+'</select></label><ul id="matches">').replace('<form id="plan">',calendar+'<form id="plan">');
 else html=html.replace('<section id="choose">',menu+tools+'<section id="choose">').replace('<section id="plan">',calendar+'<section id="plan">');
 const fallback='<noscript><p>'+t('此页的下拉工具需要 JavaScript。你仍可直接使用','JavaScript is needed for the empty selectors. You can still browse','I menu a discesa richiedono JavaScript. Puoi comunque consultare')+' <a href="'+url('pests')+'">'+t('害虫识别器','the pest identifier','l’identificatore dei parassiti')+'</a>、<a href="'+url('encyclopedia')+'">'+t('植物百科','the plant encyclopedia','l’enciclopedia delle piante')+'</a> '+t('和静态','and the static','e il calendario statico')+' <a href="'+url('calendar')+'">'+t('月历','care calendar','delle cure')+'</a>.</p></noscript>';
 return html.replace('</main>',fallback+atlas+scripts+'</main>');
}
