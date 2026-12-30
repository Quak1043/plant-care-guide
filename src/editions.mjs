import {reference} from './references.mjs';
import {visual} from './visual.mjs';
import {renderToolsHub,renderPetSafetyHub,petSafetyFaqJsonLd,renderWindowLightHub,windowLightFaqJsonLd} from './hubs.mjs';
import {renderDiagnoseHub,diagnoseFaqJsonLd,renderCalendarHub,calendarFaqJsonLd} from './diagnose-calendar.mjs';
import {renderSoilMixHub,soilMixFaqJsonLd} from './soil-mix.mjs';
import {renderWateringCalcHub,wateringCalcFaqJsonLd} from './watering-calc.mjs';
import {renderCompareHub,compareFaqJsonLd} from './compare.mjs';
import {renderQuizHub,quizFaqJsonLd} from './quiz.mjs';
import {renderGrowLightHub,growLightFaqJsonLd} from './grow-light.mjs';
import {renderHumidityHub,humidityFaqJsonLd} from './humidity.mjs';
import {renderPropagateHub,propagateFaqJsonLd} from './propagate.mjs';
import {renderRepotCheckHub,repotCheckFaqJsonLd} from './repot-check.mjs';
import {renderFeedCalcHub,feedCalcFaqJsonLd} from './feed-calc.mjs';
import {renderVacationHub,vacationFaqJsonLd} from './vacation.mjs';
import {renderPestsHub,pestsFaqJsonLd} from './pests.mjs';
import {renderRoomsHub,roomsFaqJsonLd} from './rooms.mjs';
import {renderAcclimateHub,acclimateFaqJsonLd} from './acclimate.mjs';
import {readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';

export async function editions(root,site,plants,pages,categories,built){
 const rows=async file=>(await readFile(join(root,'src/data',file+'.txt'),'utf8')).trim().split(/\r?\n/).map(x=>x.split('|'));
 const trans=new Map();
 for(const file of ['plants','articles']){
  for(const [id,...fields] of await rows('locales/'+file)){
   if(fields.length!==4 || fields.some(v=>!v)) throw Error(id);
   trans.set(file==='plants'?'plant-'+id:id,fields);
  }
 }
 const notes=new Map((await rows('plant-notes')).map(([id,...r])=>[id,r]));
 const practice=new Map((await rows('plant-practice')).map(([id,...r])=>[id,r.at(-1)]));
 const cats=categories.filter(c=>[1,2].includes(c.level));
 const catNames={};
 for(const [slug,...values] of await rows('locales/categories')){
  const key='category-'+slug;
  if(catNames[key] || values.length!==4 || values.some(x=>!x.trim())) throw Error(key);
  catNames[key]=values;
 }
 if(cats.length!==Object.keys(catNames).length || cats.some(c=>!catNames['category-'+c.slug])) throw Error('Category translations mismatch');
 const articles=pages.filter(x=>x.kind==='article');
 const sections=JSON.parse(await readFile(join(root,'src/data/locales/guide-sections.json'),'utf8'));
 if(Object.keys(sections).length!==articles.length) throw Error('Guide count mismatch');
 for(const {id} of articles){
  const blocks=sections[id];
  if(blocks?.length!==2 || blocks.some(row=>row.length!==4 || row.some(x=>!x.trim()))) throw Error(id);
 }
 const langs=['en','it'];
 const file=(id,l)=>!l?id+'.html':id==='encyclopedia'?'care-'+l+'.html':l+'-'+id+'.html';
 const absolute=(id,l)=>site.url+'/'+(!l&&id==='index'?'':file(id,l));
 const alts=id=>[['zh-CN',''],['en','en'],['it','it'],['x-default','']].map(([tag,l])=>`<link rel="alternate" hreflang="${tag}" href="${absolute(id,l)}">`).join('\n');
 const switcher=id=>`<nav class="editions" aria-label="Language"><a lang="zh-CN" href="${file(id,'')}">中文</a> · <a lang="en" href="${file(id,'en')}">English</a> · <a lang="it" href="${file(id,'it')}">Italiano</a></nav>`;
 const questions = new Map();
 const lines = await rows('root-questions');
 for(let n=0;n<lines.length;n+=2){
  const [id,anchor,...titles]=lines[n];
  const answers=lines[n+1];
  if(titles.length!==3 || answers?.length!==3 || !articles.some(p=>p.id===id)) throw Error(id);
  if(!questions.has(id)) questions.set(id,[]);
  questions.get(id).push({anchor,titles,answers});
 }
 function questionLinks(id,lang){
  const k=['zh','en','it'].indexOf(lang);
  const own=questions.get(id);
  const directory=id==='articles';
  if(!own && !directory)return '';
  const related=[...questions].filter(([key])=>key!==id).map(([key,[q]])=>
    `<li><a href="${file(key,k?lang:'')}#${q.anchor}">${q.titles[k]}</a></li>`).join('');
  const heading=['换盆、烂根与黄叶排查','Repotting, root rot and yellow leaves','Rinvaso, marciume radicale e foglie gialle'][k];
  if(directory)return `<section><h2>${heading}</h2><ul>${related}</ul></section>`;
  const nav=own.map(q=>`<li><a href="#${q.anchor}">${q.titles[k]}</a></li>`).join('');
  const body=own.map(q=>`<h2 style="scroll-margin-top:6rem" id="${q.anchor}">${q.titles[k]}</h2><p>${q.answers[k]}</p>`).join('\n');
  return {nav:`<div><ul>${nav}</ul></div>`,body:body+`<h3>${['继续排查','Related questions','Domande correlate'][k]}</h3><ul>${related}</ul>`};
 }
 const ids=built.map(x=>x.file.slice(0,-5));
 for(const id of ids){
  const path=join(root,file(id,''));
  const extra=questionLinks(id,'zh');
  const zh=(await readFile(path,'utf8'))
    .replace('<!-- root-nav -->',extra.nav||'')
    .replace('<!-- root-answers -->',extra.body||'')
    .replace('<!-- root-directory -->',id==='articles'?extra:'')
    .replace('<section class="checker" id="checker">',()=>'<div class="container">'+(id==='index'?visual('zh'):'')+'</div><section class="checker" id="checker">')
    .replace('</head>',id==='index'?'<link rel="stylesheet" href="css/triage.css"></head>':'</head>').replace('</head>',alts(id)+'\n</head>').replace('<main id="main">','<main id="main">\n<div style="padding:.6rem 5%;text-align:right;font-size:.95rem">'+switcher(id)+'</div>');
  if(!zh.includes('class="editions"')) throw Error(id);
  await writeFile(path,zh);
 }
 const urls=[];
 for(const [i,l] of langs.entries()){
  const t=(a,b)=>i?b:a;
  const brand=t('Plant Care Guide','Guida alle piante');
  const labels={index:brand,articles:t('Guides','Guide'),encyclopedia:t('Plants','Piante'),garden:t('My garden','Il mio giardino'),tools:t('Free plant tools','Strumenti gratuiti'),['pet-safety']:t('Pet-safe plant checker','Piante sicure per animali'),['window-light']:t('Window-light plant matcher','Abbinamento luce finestra'),['grow-light']:t('Grow-light calculator','Calcolatore lampada LED'),humidity:t('Humidity & VPD calculator','Calcolatore umidità e VPD'),propagate:t('Propagation timeline planner','Guida tempi di propagazione'),['repot-check']:t('Repotting readiness scorer','Verifica prontezza rinvaso'),['feed-calc']:t('Fertiliser & NPK planner','Piano concimazione e NPK'),vacation:t('Vacation plant care planner','Piano piante in vacanza'),pests:t('Indoor pest identifier','Identificatore parassiti'),rooms:t('Room-by-room plant planner','Guida piante per stanza'),acclimate:t('New plant 30-day planner','Ambientamento nuova pianta'),diagnose:t('Symptom diagnosis wizard','Diagnosi guidata sintomi'),calendar:t('Monthly plant care calendar','Calendario cure mensili'),['soil-mix']:t('Potting mix recipe generator','Generatore ricette substrato'),['watering-calc']:t('Houseplant watering calculator','Calcolatore annaffiature piante'),compare:t('Houseplant comparison tool','Confronto tra piante da interno'),quiz:t('Houseplant finder quiz','Test: quale pianta scegliere'),about:t('About','Chi siamo'),privacy:t('Privacy','Privacy'),credits:t('Credits','Crediti'),contact:t('Contact','Contatti')};
  const name=id=>labels[id]||catNames[id]?.[i]||trans.get(id)[i];
  const a=(id,txt=name(id),query='')=>`<a href="${file(id,l)}${query}">${txt}</a>`;
  const light=p=>[t('Tolerates lower light','Tollera poca luce'),t('Indirect light','Luce diffusa'),t('Bright light','Luce intensa')][['耐阴','散射光','强光'].indexOf(p.light)];
  const lightKey=p=>['low','indirect','bright'][['耐阴','散射光','强光'].indexOf(p.light)];
  const petTag=p=>({
    safe:t('Pet-safe','Sicura per animali'),
    caution:t('Check species / spines','Verifica specie o spine'),
    toxic:t('Toxic to pets','Tossica per animali'),
  })[p.traits?.pet||'caution'];
  const petDetail=p=>{
    const status=p.traits?.pet||'caution';
    if(status==='safe')return t('Non-toxic to cats and dogs (ASPCA reference; heavy chewing can still upset stomachs).','Non tossica per cani e gatti (riferimento ASPCA; un’ingestione abbondante può comunque irritare lo stomaco).');
    if(status==='toxic')return t('Toxic to cats and dogs (ASPCA reference); keep out of reach.','Tossica per cani e gatti (riferimento ASPCA); tenere fuori dalla loro portata.');
    if(['plant-golden-barrel','plant-dragon-bone'].includes(p.id))return t('Sharp spines can injure pets; place out of reach.','Le spine rigide possono ferire gli animali; tenere fuori portata.');
    if(p.id==='plant-fern')return t('True Boston and maidenhair ferns are non-toxic, but confirm it is not an asparagus fern.','Le vere felci (Nephrolepis, Adiantum) sono sicure, ma verifica che non sia un Asparagus.');
    if(['plant-orchid','plant-succulent'].includes(p.id))return t('Group entry covering multiple genera; verify the exact species for pets.','Scheda multi-genere: verifica la specie esatta prima di esporla agli animali.');
    return t('Unlisted or mildly irritating for pets; keep out of chewing reach.','Non confermata come sicura o lievemente irritante: tieni la pianta fuori portata.');
  };
  const droughtLabel=p=>({
    high:t('Drought-tolerant (travel-friendly)','Tollera la siccità (adatta a chi viaggia)'),
    medium:t('Moderate watering','Annaffiature moderate'),
    low:t('Keep evenly moist or wet','Richiede umidità costante o acqua'),
  })[p.traits?.drought||'medium'];
  const sizeLabel=p=>({
    compact:t('Compact (desk or sill)','Compatta (scrivania o davanzale)'),
    medium:t('Medium tabletop or trailing','Media da ripiano o ricadente'),
    floor:t('Large floor specimen','Grande pianta da pavimento'),
  })[p.traits?.size||'medium'];
  const photo=(p,hero=false)=>`<picture><source type="image/avif" srcset="${p.image}-320.avif 320w, ${p.image}-640.avif 640w" sizes="${hero?'(max-width:720px) 90vw, 640px':'(max-width:520px) 90vw, 320px'}"><img ${hero?'':'loading="lazy"'} src="${p.image}-640.jpg" alt="${name(p.id)}"></picture>`;
  const grid=list=>'<div class="grid">'+list.map(p=>`<a class="tile" href="${file(p.id,l)}" data-light="${lightKey(p)}" data-diff="${p.difficulty==='新手'?'easy':'advanced'}" data-pet="${p.traits?.pet||'caution'}" data-drought="${p.traits?.drought||'medium'}" data-size="${p.traits?.size||'medium'}">${photo(p)}<strong>${name(p.id)}</strong><small>${p.nameLa}</small><span class="tile-pet tile-pet--${p.traits?.pet||'caution'}">${petTag(p)}</span></a>`).join('')+'</div>';
  const links=list=>'<ul>'+list.map(x=>'<li>'+a(x.id)+'</li>').join('')+'</ul>';
  const fields=p=>`<p><i>${p.nameLa}</i> · ${light(p)}</p><p>${trans.get(p.id)[i+2]}</p><aside>${notes.get(p.slug)[3+i]}</aside><dl class="plant-traits"><div><dt>${t('Pets (cats & dogs)','Animali (cani e gatti)')}</dt><dd>${petDetail(p)}</dd></div><div><dt>${t('Watering tolerance','Tolleranza alla siccità')}</dt><dd>${droughtLabel(p)}</dd></div><div><dt>${t('Mature size','Dimensione')}</dt><dd>${sizeLabel(p)}</dd></div></dl>`;
  const filter=`<label>${t('Search this list','Cerca in questo elenco')} <input type="search" id="filter"></label><output id="count" aria-live="polite"></output>`;
  const options=plants.map(p=>`<option value="${p.id}">${name(p.id)}</option>`).join('');
  const journal=`<h2 id="journal">${t('Watering log by pot','Diario delle annaffiature per vaso')}</h2><p>${t('Use the same pot name each time. Filter by pot to compare soil readings and actions. A check may mean you skipped watering. Download all entries before clearing browser data.','Usa sempre lo stesso nome per ogni vaso. Filtra per vaso e confronta umidità e interventi. Un controllo può concludersi senza annaffiare. Scarica le voci prima di cancellare i dati del browser.')}</p><form id="waterLog" hidden><label>${t('Pot name','Nome del vaso')}<input name="pot" list="pots" required maxlength="60"></label><datalist id="pots"></datalist>
  <label>${t('Date','Data')}<input name="day" type="date" required></label>
  <label>${t('Soil moisture and pot weight','Umidità e peso del vaso')}<input name="soil" required></label>
  <label>${t('Action','Intervento')}<input name="action"></label><label>Note<input name="memo"></label>
  <button>${t('Save check','Salva controllo')}</button></form><p id="logStatus" role="status"></p><ul id="waterEntries"></ul><script defer src="js/water-log.js"></script>`;
  const dose=`<form id="dose" hidden><h3>${t('Liquid fertiliser calculator','Calcolatore per concime liquido')}</h3>
  <p>${t('Use only for liquid concentrate labelled in ml for a given volume of water. Copy both numbers from the label.','Solo per concentrati liquidi con dosi in ml per un volume di acqua. Copia entrambi i valori riportati in etichetta.')}</p>
  <label>${t('Concentrate on label (ml)','Concentrato in etichetta (ml)')}<input name="concentrate" type="number" step="any" min="0.000001" required placeholder="10"></label>
  <label>${t('Water on label (L)','Acqua in etichetta (L)')}<input name="baseWater" type="number" step="any" min="0.000001" required placeholder="5"></label>
  <label>${t('Water in your jug','Acqua nella brocca')}<input name="water" type="number" step="any" min="0.000001" required></label>
  <label>${t('Jug unit','Unità della brocca')}<select name="unit"><option>L</option><option>ml</option></select></label>
  <button type="submit">${t('Calculate','Calcola')}</button><output aria-live="polite"></output></form><script defer src="js/dose.js"></script>`;
  const garden=`<div id="sim"></div><p>${t('Compare needs and schedule a check. Always inspect the plant before watering.','Confronta le esigenze e programma un controllo. Verifica sempre le condizioni prima di bagnare.')}</p>
  <details><summary>${t('Choose by light and experience','Scegli per luce ed esperienza')}</summary>
  <select id="exposure" aria-label="${t('Light','Luce')}">${['耐阴','散射光','强光'].map(v=>'<option>'+light({light:v})+'</option>').join('')}</select>
  <label><input id="simple" type="checkbox" style="display:inline;width:auto"> ${t('Easy care only','Solo piante facili')}</label>
  <label><input id="pet-safe-only" type="checkbox" style="display:inline;width:auto"> ${t('Pet-safe only (cats & dogs)','Solo sicure per cani e gatti')}</label><ul id="matches"></ul></details>
  <div class="pair">${['first','second'].map((id,n)=>`<div><label>${n?t('Compare with','Confronta con'):labels.encyclopedia}<select id="${id}">${options}</select></label><div id="${id}Info"></div></div>`).join('')}</div>
  <p>${t('Save one check per plant in this browser. Import the calendar file for a 09:00 event with a reminder 15 minutes earlier.','Salva un controllo per pianta in questo browser. Importa il file per un evento alle 9 con avviso 15 minuti prima.')}</p><form id="plan"><label>${t('Next check','Prossimo controllo')} <input type="date" id="day"></label>
  <label>${t('Room (optional)','Stanza (opzionale)')} <select id="room"><option value="">${t('Any room','Nessuna stanza')}</option><option value="living">${t('Living room','Soggiorno')}</option><option value="bedroom">${t('Bedroom','Camera da letto')}</option><option value="balcony">${t('Balcony / sill','Balcone / davanzale')}</option><option value="office">${t('Office / desk','Studio / scrivania')}</option><option value="bathroom">${t('Bathroom','Bagno')}</option></select></label>
  <label>${t('Plant health (optional)','Stato pianta (opzionale)')} <select id="health"><option value="">${t('Normal','Normale')}</option><option value="thriving">${t('Thriving','In salute')}</option><option value="watch">${t('Watch closely','Da monitorare')}</option><option value="recover">${t('Recovering / quarantine','In ripresa / quarantena')}</option></select></label>
  <label>${t('Pot note (optional)','Nota vaso (opzionale)')} <input type="text" id="note" maxlength="80" placeholder="${t('e.g. 14cm terracotta, south sill','es. terracotta 14cm, finestra sud')}"></label>
  <button>${t('Save plant','Salva pianta')}</button><button type="button" id="calendar">${t('Download calendar event','Scarica evento')}</button></form>
  <p id="status" role="status"></p><ul id="saved"></ul>
  <h2>${t('Potting mix by volume','Substrato in volume')}</h2><form id="mix"><label>${t('Total litres','Litri totali')}<input type="number" min=".01" step="any" value="5" required></label>
  ${['A','B','C'].map((x,n)=>`<label>${t(['Base mix','Aeration material','Bark'][n],['Terriccio','Materiale drenante','Corteccia'][n])} (${t('parts','parti')})<input type="number" min="0" step="any" required value="${n?1:2}"></label>`).join('')}
  <button>${t('Calculate','Calcola')}</button><output></output></form>
  <script type="application/json" id="data">${JSON.stringify(Object.fromEntries(plants.map(p=>[p.id,{slug:p.slug,nameLa:p.nameLa,light:light(p),easy:p.difficulty==='新手',pet:p.traits?.pet||'caution',petLabel:petTag(p),drought:p.traits?.drought||'medium',size:p.traits?.size||'medium',water:p.categories.includes('hydroponic'),waterNote:notes.get(p.slug)[3+i],name:name(p.id),html:fields(p)+a(p.id),url:file(p.id,l)}])))}</script>`;
  const info={
   about:t(
    'Plant Care Guide is an independent, zero-paywall trilingual reference (Chinese, English, and Italian) built to help indoor growers make practical decisions from real room light, pot weight, soil moisture, and new leaf growth rather than rigid calendar rules.</p>'+
    '<h2>Editorial Standards &amp; Sources</h2>'+
    '<p>Our 50 species profiles, 31 troubleshooting guides, and 54 interactive tools are cross-checked against public horticultural extension publications—including University of Minnesota Extension, Penn State Extension, University of Florida IFAS, and the American Orchid Society—as well as the ASPCA Toxic and Non-Toxic Plants database for cat and dog safety ratings. Every plant profile separates observable physical clues from suggested follow-up checks so you can diagnose problems safely before watering, repotting, or pruning.</p>'+
    '<h2>How Our Interactive Tools Work</h2>'+
    '<p>All calculators and matchers run locally in your browser with transparent, inspectable formulas: tapered-pot soil volume uses truncated-cone geometry minus root-ball displacement; the Window-Light Matcher applies hemisphere sun orientation, distance-from-glass decay, and shade factors; the 50-Plant Watering Calculator adjusts species baselines by pot size, terracotta versus plastic drying rates, light, and season; and the Pet-Safety Checker filters ASPCA records to suggest same-light non-toxic swaps.</p>'+
    '<h2>Transparency &amp; Corrections</h2>'+
    '<p>Every guide, plant profile, and interactive tool undergoes manual editorial review, factual cross-checking against public university extension documents and ASPCA toxicology lists, and a 14-stage automated verification suite covering links, accessibility, and multi-language accuracy. If you spot a botanical inaccuracy, toxicity update, or calculation edge case, please email <a href="mailto:'+site.email+'">'+site.email+'</a> or send the page address, plant label, and growing setup via our contact page so we can review and update the guide promptly.</p>'+
    '<h2>Explore Key Resources</h2>'+
    '<ul><li>'+a('tools')+' — browse all 54 free calculators, wizards, and symptom checks.</li><li>'+a('pet-safety')+' — audit 50 houseplants for cats and dogs with safe swaps.</li><li>'+a('quiz')+' — match your top 3 indoor plants in 5 quick questions.</li><li>'+a('privacy')+' &amp; '+a('credits')+' — read our local-data policy and source attributions.</li></ul><p>',
    'Guida alle Piante è un riferimento indipendente, gratuito e trilingue (cinese, inglese e italiano) progettato per aiutare chi coltiva piante da interno a decidere in base a luce reale della finestra, peso del vaso, umidità del substrato e nuova crescita invece di calendari rigidi.</p>'+
    '<h2>Metodo editoriale e fonti</h2>'+
    '<p>Le nostre 50 schede botaniche, 31 guide pratiche e 54 strumenti interattivi sono verificati rispetto a pubblicazioni di istituzioni orticole e universitarie—tra cui University of Minnesota Extension, Penn State Extension, University of Florida IFAS e American Orchid Society—e alla banca dati ASPCA per la sicurezza di cani e gatti. Ogni scheda distingue gli indizi osservabili dai controlli consigliati per evitare errori comuni di annaffiatura o rinvaso.</p>'+
    '<h2>Come funzionano gli strumenti interattivi</h2>'+
    '<p>Tutti i calcolatori lavorano localmente nel browser con formule trasparenti: il volume del terriccio calcola il tronco di cono del vaso sottraendo la zolla; lo strumento Luce finestra considera emisfero, esposizione, distanza dal vetro e ostacoli; il Calcolatore annaffiature adatta il ritmo per specie, misura e materiale del vaso (terracotta o plastica), luce e stagione; la Verifica sicurezza animali propone alternative non tossiche ASPCA adatte alla stessa luce.</p>'+
    '<h2>Trasparenza e correzioni</h2>'+
    '<p>Ogni guida, scheda botanica e strumento interattivo segue un controllo editoriale dedicato, la verifica incrociata su fonti orticole universitarie e banca dati ASPCA e una suite automatica di 14 controlli su link, accessibilità e qualità multilingue. Se noti un errore botanico o un caso particolare, scrivici a <a href="mailto:'+site.email+'">'+site.email+'</a> o segnalaci pagina, specie e condizioni tramite la pagina dei contatti.</p>'+
    '<h2>Risorse principali</h2>'+
    '<ul><li>'+a('tools')+' — esplora tutti i 54 calcolatori, guide interattive e verifiche sintomi.</li><li>'+a('pet-safety')+' — controlla 50 piante per cani e gatti con alternative sicure.</li><li>'+a('quiz')+' — trova le 3 piante ideali per casa tua in 5 domande.</li><li>'+a('privacy')+' e '+a('credits')+' — consulta politica sui dati locali e fonti.</li></ul><p>'
   ),
   contact:t(
    'We welcome factual corrections, botanical taxonomy updates, pet-safety reports, tool suggestions, and enquiries from garden clubs or educators linking to our free resources.</p>'+
    '<h2>Direct Email</h2>'+
    '<p>Reach our editorial team directly at <a href="mailto:'+site.email+'">'+site.email+'</a>. We review messages regularly and prioritise factual corrections, ASPCA toxicity updates, and broken-tool reports.</p>'+
    '<h2>What to Include for Faster Help</h2>'+
    '<ul><li><strong>Care or taxonomy corrections:</strong> the exact page URL, the botanical or nursery-tag name, and the reference source or observed growing conditions (window direction, pot size, potting mix, and watering interval).</li>'+
    '<li><strong>Tool or calculator bug reports:</strong> which tool you used, the inputs you entered, and your browser or device model so we can reproduce and fix the issue.</li>'+
    '<li><strong>Garden clubs &amp; educators:</strong> non-profit clubs, Master Gardener chapters, and teachers are welcome to link to or print our care sheets and monthly calendars without permission—feel free to let us know if you would like a specific calculator added.</li>'+
    '<li><strong>Image or copyright enquiries:</strong> include the exact page URL and details of the asset in question; verified concerns are addressed promptly.</li></ul>'+
    '<h2>Editorial Independence Policy</h2>'+
    '<p>Plant Care Guide is an independent educational reference. We do not sell paid link insertions, paid guest posts, sponsored product placements, or undisclosed affiliate slots, and we decline commercial link-exchange pitches so every recommendation stays focused solely on plant health and household safety. Verified botanical or tool updates are applied directly to the affected pages across all three language editions.</p>'+
    '<h2>Need Immediate Plant Troubleshooting?</h2>'+
    '<p>Before emailing a sick-plant question, try our interactive '+a('diagnose')+' for a 60-second root and leaf check, check '+a('pet-safety')+' if a cat or dog chewed a leaf (for urgent pet ingestion, contact a veterinarian immediately rather than waiting for email), or browse all tools on '+a('tools')+'.</p><p>',
    'Accogliamo con piacere segnalazioni di errori botanici, aggiornamenti sulla sicurezza per animali domestici, suggerimenti per nuovi calcolatori e richieste da parte di associazioni di giardinaggio o insegnanti.</p>'+
    '<h2>Email diretta</h2>'+
    '<p>Puoi scrivere direttamente alla redazione all’indirizzo <a href="mailto:'+site.email+'">'+site.email+'</a>. Leggiamo regolarmente le segnalazioni dando priorità alle correzioni tecniche, agli aggiornamenti ASPCA e ai problemi degli strumenti interattivi.</p>'+
    '<h2>Informazioni utili da includere</h2>'+
    '<ul><li><strong>Correzioni botaniche o di coltivazione:</strong> indirizzo esatto della pagina, nome botanico o sul cartellino e condizioni reali (esposizione finestra, diametro vaso, substrato e frequenza annaffiature).</li>'+
    '<li><strong>Segnalazione bug sugli strumenti:</strong> nome del calcolatore, valori inseriti e dispositivo o browser utilizzato.</li>'+
    '<li><strong>Garden club e divulgatori:</strong> club di giardinaggio, scuole e blog divulgativi possono linkare liberamente i nostri strumenti gratuiti e stampare le schede mensili senza necessità di autorizzazione preventiva.</li>'+
    '<li><strong>Richieste su immagini o diritti:</strong> indica l’URL esatto della pagina e l’elemento interessato per una verifica tempestiva.</li></ul>'+
    '<h2>Indipendenza editoriale</h2>'+
    '<p>Guida alle Piante è un manuale educativo indipendente. Non vendiamo inserimenti di link a pagamento, articoli sponsorizzati, recensioni commerciali né spazi affiliati non dichiarati, così ogni indicazione resta centrata esclusivamente sulla salute delle piante e sulla sicurezza domestica. Le correzioni tecniche verificate vengono aggiornate in modo sincronizzato nelle tre edizioni linguistiche del sito.</p>'+
    '<h2>Cerchi aiuto immediato per una pianta?</h2>'+
    '<p>Prima di scrivere, puoi provare la nostra '+a('diagnose')+' per una verifica rapida in 60 secondi, controllare '+a('pet-safety')+' in caso di cani o gatti (per ingestioni urgenti contatta subito il veterinario) oppure esplorare '+a('tools')+'.</p><p>'
   ),
   credits:t(
    'Plant Care Guide combines original structured care tables, interactive browser tools, institutional horticultural references, and custom botanical illustrations created specifically for this handbook.</p>'+
    '<h2>Horticultural &amp; Toxicology References</h2>'+
    '<p>Care recommendations, pest diagnostics, bulb forcing timelines, and pet toxicity ratings are cross-checked against public guidance from recognised institutions:</p>'+
    '<ul><li><strong>ASPCA Animal Poison Control</strong> — Toxic and Non-Toxic Plants database used to classify all 50 species for cats and dogs on '+a('pet-safety')+'.</li>'+
    '<li><strong>University of Minnesota Extension</strong> — indoor watering, lighting, cacti and succulents, and houseplant troubleshooting references.</li>'+
    '<li><strong>Penn State Extension &amp; University of Florida IFAS</strong> — indoor pest identification (spider mites, scale, mealybugs, thrips), root diseases, and tropical foliage management.</li>'+
    '<li><strong>American Orchid Society (AOS)</strong> — Phalaenopsis and Dendrobium root health, bud blast causes, and post-bloom care.</li></ul>'+
    '<h2>Open Web Architecture &amp; Accessibility</h2>'+
    '<p>Every page and interactive calculator is authored in lightweight, dependency-free HTML, CSS, and vanilla JavaScript so pages load cleanly on slow connections and continue working offline via Service Worker caching. Before every release, our 14-stage automated verification suite checks semantic landmarks, keyboard navigation, large-text reading mode, 320px mobile responsiveness, structured JSON-LD data, and strict trilingual isolation across all 402 pages.</p>'+
    '<h2>Illustrations, Icons &amp; Reuse Policy</h2>'+
    '<p>Plant visuals, step-by-step care diagrams, and category headers on this site are custom digital botanical illustrations produced specifically for this handbook rather than third-party stock photos. Interface icons are inline vector SVGs. Non-profit garden clubs, Master Gardener resource lists, and educators are welcome to link directly to any page or print individual care sheets and seasonal calendars for personal or classroom use. For commercial reuse or copyright enquiries, contact us with the exact page address via '+a('contact')+'.</p><p>',
    'Guida alle Piante unisce schede strutturate originali, strumenti interattivi nel browser, riferimenti istituzionali di orticoltura e illustrazioni botaniche realizzate appositamente per questo manuale.</p>'+
    '<h2>Fonti orticole e tossicologiche</h2>'+
    '<p>Le indicazioni su annaffiature, parassiti, forzatura dei bulbi e tossicità per animali domestici sono verificate rispetto a pubblicazioni pubbliche di enti riconosciuti:</p>'+
    '<ul><li><strong>ASPCA Animal Poison Control</strong> — banca dati delle piante tossiche e non tossiche utilizzata per classificare tutte le 50 specie per cani e gatti su '+a('pet-safety')+'.</li>'+
    '<li><strong>University of Minnesota Extension</strong> — linee guida su annaffiature, illuminazione interna, succulente e cactus.</li>'+
    '<li><strong>Penn State Extension e University of Florida IFAS</strong> — riconoscimento parassiti da interno (ragnetto rosso, cocciniglia, tripidi), marciumi radicali e cura delle piante tropicali.</li>'+
    '<li><strong>American Orchid Society (AOS)</strong> — cura di Phalaenopsis e Dendrobium, caduta dei boccioli e gestione post-fioritura.</li></ul>'+
    '<h2>Architettura web leggera e accessibilità</h2>'+
    '<p>Tutte le pagine e i calcolatori interattivi sono realizzati in HTML, CSS e JavaScript standard senza librerie pesanti, così si aprono rapidamente anche su connessioni lente e restano utilizzabili offline tramite Service Worker. Prima di ogni pubblicazione, una suite automatica di 14 controlli verifica accessibilità da tastiera, lettura a caratteri grandi, visualizzazione mobile a 320 px, dati strutturati JSON-LD e separazione linguistica su tutte le 402 pagine.</p>'+
    '<h2>Illustrazioni, icone e riutilizzo</h2>'+
    '<p>Le immagini botaniche, le illustrazioni passo-passo e le testate di categoria sono illustrazioni digitali originali realizzate appositamente per questo manuale e non provengono da archivi fotografici di terzi; le icone dell’interfaccia sono vettoriali SVG. Club di giardinaggio, scuole e lettori possono linkare liberamente qualsiasi pagina e stampare le schede di cura o il calendario mensile per uso personale o didattico. Per segnalazioni su diritti o riutilizzo commerciale scrivi tramite '+a('contact')+'.</p><p>'
   ),
   privacy:t(
    'Plant Care Guide requires no user account or login. All three language editions load Google AdSense and Google’s certified Consent Management Platform (CMP) to display advertising and manage consent preferences; Chinese pages also load Google Analytics 4 with analytics cookies denied by default.',
    'Guida alle Piante non richiede account né registrazione. Tutte e tre le edizioni linguistiche caricano Google AdSense e la piattaforma di gestione del consenso (CMP) certificata da Google per mostrare annunci e gestire le preferenze privacy; le pagine in cinese caricano inoltre Google Analytics 4 con cookie statistici negati per impostazione predefinita.'
   ),
  };
  for(const id of ids){
   const p=plants.find(x=>x.id===id),cat=cats.find(x=>'category-'+x.slug===id),article=articles.find(x=>x.id===id);
   let body,desc;
   if(p){
    desc=name(id)+' · '+trans.get(id)[i+2];
    const guides=[...new Set([notes.get(p.slug).at(-1),practice.get(p.slug)])];
    body=photo(p,true)+fields(p)+a('garden',labels.garden+' →','?plant='+id)+' · '+a('index',t('Check symptoms','Controlla i sintomi'),'#visual-check')+'<h2>'+labels.articles+'</h2>'+links(guides.map(id=>({id})))+cats.filter(c=>p.categories.includes(c.id)).map(c=>a('category-'+c.slug)).join(' · ');
   }else if(article){
    desc=trans.get(id)[i+2];
    let examples=plants.filter(q=>practice.get(q.slug)===id||notes.get(q.slug).at(-1)===id);
    if(!examples.length) examples=plants.filter(q=>q.categories.some(c=>article.categories?.includes(c)));
    if(!examples.length) examples=plants;
    const focus={'travel-water':'zz','bathroom-light':'fern','phalaenopsis-care':'phalaenopsis','orchid-buds':'phalaenopsis','hydroponic-guide':'pothos','leaf-specks':'english-ivy'}[id];
    if(focus) examples=[plants.find(q=>q.slug===focus),...examples.filter(q=>q.slug!==focus)];
    const sample=examples[0];
    const refs=[...new Set([...((await readFile(join(root,'src/pages',article.file),'utf8')).matchAll(/href="(https:\/\/[^"]+)"/g))].map(m=>m[1]))];
    const extra=questionLinks(id,l);
    const steps=sections[id].map(row=>`<section><h2>${row[i]}</h2><p>${row[i+2]}</p></section>`).join('\n');
    const tool=id==='watering-guide'?journal:id==='fertilizer-guide'?dose:'';
    const sources=refs.map(u=>reference(u)).join('<br>');
    body=`<article class="guide"><p>${desc}</p>${extra.nav||''}${photo(sample,true)}
    ${steps}${extra.body||''}${tool}</article>
    <h2>${t('Plant profiles','Schede delle piante')}</h2>${links(examples.slice(0,4))}
    ${refs.length?'<h2>'+t('References','Riferimenti')+'</h2>'+sources:''}`;
   }else if(cat){
    const members=plants.filter(q=>q.categories.includes(cat.id));
    desc=catNames[id][i+2];
    const guides=new Set(articles.filter(x=>x.categories?.includes(cat.id)).map(x=>x.id));
    for(const q of members){
     guides.add(notes.get(q.slug).at(-1));
     guides.add(practice.get(q.slug));
    }
    body='<p>'+desc+'</p>'+grid(members)+
     members.map(q=>'<p>'+a(q.id)+' · '+light(q)+'<br>'+notes.get(q.slug)[3+i]+'</p>').join('')+
     '<h2>'+labels.articles+'</h2>'+links([...guides].map(id=>({id})));
   }else if(id==='index'){
    desc=t('Choose a plant, check the growing conditions and plan its next care visit.','Scegli una pianta, verifica le condizioni e programma il prossimo controllo.');
    body='<p>'+desc+'</p>'+visual(l)+grid(plants.slice(0,3))+'<h2>'+labels.articles+'</h2>'+links(articles.slice(-10))+a('articles',labels.articles+' →');
   }else if(id==='encyclopedia'){
    body='<details><summary>'+t('Browse by group','Esplora per gruppo')+'</summary>'+links(cats.map(c=>({id:'category-'+c.slug})))+'</details>'+filter+grid(plants);
   }else if(id==='articles') body=questionLinks(id,l)+filter+links(articles);
   else if(id==='garden'){
    desc=t('Match houseplants by window light, care routine and pet safety, compare two plants side by side, save check dates and calculate potting mix by volume.','Scegli le piante per luce, abitudini e sicurezza per animali, confronta due specie, salva le date dei controlli e calcola il substrato in volume.');
    body=garden;
   }
   else if(id==='tools'){
    desc=t('Free no-login houseplant calculators, cat & dog pet-safety lookup, watering log, garden planner and 26 interactive symptom checks that work offline in your browser.','Calcolatori gratuiti senza registrazione per terriccio, concime, bulbi e spazio, verifica piante sicure per animali, diario annaffiature e 26 verifiche guidate offline.');
    body=renderToolsHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en);
   }
   else if(id==='pet-safety'){
    desc=t('Check 50 common houseplants for cat and dog toxicity using ASPCA guidance, filter by window light and get instant non-toxic plant swaps plus emergency steps.','Verifica 50 piante da interno per cani e gatti secondo i dati ASPCA, filtra per luce e scopri subito alternative non tossiche con le istruzioni di emergenza.');
    body=renderPetSafetyHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en,plants,name,light);
   }
   else if(id==='window-light'){
    desc=t('Calculate your real indoor window light band by hemisphere, direction, distance from glass and shade, then match 50 houseplants with optional pet-safe filtering.','Calcola la luce reale della finestra per emisfero, esposizione, distanza dal vetro e ostacoli, poi abbina 50 piante da interno anche con filtro sicurezza animali.');
    body=renderWindowLightHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en,plants,name,light);
   }
   else if(id==='diagnose'){
    desc=t('Diagnose yellowing leaves, crispy brown tips, drooping stems, root rot, white specks, mould and bud drop by combining plant group, symptom and soil clues with 60-second checks.','Identifica foglie gialle, punte secche, marciume radicale, puntini bianchi, muffa e caduta boccioli combinando pianta, sintomo e stato del terriccio con verifiche in 60 secondi.');
    body=renderDiagnoseHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en);
   }
   else if(id==='calendar'){
    desc=t('Month-by-month indoor houseplant care calendar for Northern and Southern Hemispheres covering watering, light, fertilising, repotting and pest alerts with a printable sheet.','Calendario mensile delle cure per piante da interno per emisfero nord e sud: annaffiature, luce, concime, rinvasi e parassiti mese per mese con scheda stampabile.');
    body=renderCalendarHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en);
   }
   else if(id==='soil-mix'){
    desc=t('Generate custom houseplant potting mix ratios in litres and cups for aroids, succulents, snake plants, ferns, floor trees, orchids and cuttings, adjusted for home humidity.','Genera ricette di substrato in litri e tazze per aracee, succulente, sansevieria, felci, grandi piante, orchidee e talee, adattate all’umidità di casa.');
    body=renderSoilMixHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en);
   }
   else if(id==='watering-calc'){
    desc=t('Estimate realistic soil-check watering intervals for 50 common houseplants based on pot size, terracotta vs plastic material, window light and season, with .ics reminders.','Calcola il ritmo realistico di controllo annaffiature per 50 piante da interno in base a vaso, materiale, luce e stagione, con promemoria .ics scaricabile.');
    body=renderWateringCalcHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en,plants,name);
   }
   else if(id==='compare'){
    desc=t('Compare any two of 50 houseplants side by side on window light, ASPCA cat & dog safety, drought tolerance, humidity, mature size and ideal potting mix with clear verdicts.','Confronta due delle 50 piante da interno su luce, sicurezza animali ASPCA, siccità, umidità, dimensione e substrato ideale con consigli chiari per la scelta.');
    body=renderCompareHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en,plants,name,light);
   }
   else if(id==='quiz'){
    desc=t('Take a 5-question houseplant finder quiz covering pets (ASPCA safe filter), window light, watering habit, space and style to match your top 3 indoor plants from 50 species.','Fai il test in 5 domande su sicurezza animali (ASPCA), luce, annaffiature, spazio e stile per scoprire le 3 piante da appartamento migliori tra 50 specie.');
    body=renderQuizHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en,plants,name,light);
   }
   else if(id==='grow-light'){
    desc=t('Calculate LED grow-light distance above foliage, daily timer hours, estimated PPFD, leaf-scorch safety height and monthly electricity (kWh) for 5 houseplant groups.','Calcola distanza della lampada LED dalle foglie, ore giornaliere del timer, PPFD stimato, altezza anti-scottature e consumo mensile (kWh) per 5 gruppi di piante.');
    body=renderGrowLightHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en);
   }
   else if(id==='humidity'){
    desc=t('Calculate indoor houseplant VPD (kPa), effective humidity near radiators or AC, brown-tip and spider-mite risk, and match species that thrive naturally at your room humidity.','Calcola il VPD (kPa) per piante da interno, l’umidità effettiva vicino a termosifoni o clima, il rischio di punte secche e ragnetto rosso e le piante adatte alla tua stanza.');
    body=renderHumidityHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en,plants,name);
   }
   else if(id==='propagate'){
    desc=t('Plan houseplant propagation for 50 species with callous wait days, water vs soil rooting timelines, soil-transfer milestones and species pitfalls for cuttings and divisions.','Pianifica la propagazione di 50 piante da interno con tempi di cicatrizzazione, radicazione in acqua o substrato, trapianto e consigli anti-marciume per talee e divisioni.');
    body=renderPropagateHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en,plants,name);
   }
   else if(id==='repot-check'){
    desc=t('Score houseplant repotting readiness (0–100) from plant group, root clues, soil age, season and health, then compute the exact safe next pot diameter to avoid root rot.','Calcola il punteggio di prontezza al rinvaso (0–100) per gruppo, radici, età del terriccio, stagione e stato di salute e scopri il diametro sicuro del nuovo vaso.');
    body=renderRepotCheckHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en);
   }
   else if(id==='feed-calc'){
    desc=t('Plan indoor plant NPK fertiliser ratios, safe dilution strengths, seasonal pauses, post-repot holds and salt-flush schedules across 6 plant feeding groups.','Pianifica formule NPK, diluizioni sicure, pause invernali o post-rinvaso e lavaggi salini per 6 gruppi nutrizionali di piante da interno.');
    body=renderFeedCalcHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en);
   }
   else if(id==='vacation'){
    desc=t('Plan vacation houseplant watering survival by trip length, plant thirst level, terracotta vs plastic pot and room warmth with a 48-hour checklist and cotton wick guide.','Pianifica la sopravvivenza delle piante in vacanza per durata viaggio, sete della pianta, vaso e temperatura con lista 48 ore prima e guida allo stoppino.');
    body=renderVacationHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en);
   }
   else if(id==='pests'){
    desc=t('Identify 7 common indoor plant pests (fungus gnats, spider mites, mealybugs, scale, thrips, aphids, whiteflies) by visual clues with 60-second confirm tests and pet-safe 3-week plans.','Identifica 7 parassiti comuni delle piante da interno (sciaridi, ragnetto rosso, cocciniglia, tripidi, afidi, mosca bianca) per indizi visivi con test in 60 secondi e piani sicuri in 3 settimane.');
    body=renderPestsHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en);
   }
   else if(id==='rooms'){
    desc=t('Find the best indoor plants for bedroom, living room, humid bathroom, office desk, bright kitchen sill or dim north hallway from 50 species, with ASPCA pet-safe filtering.','Trova le migliori piante per camera da letto, soggiorno, bagno, scrivania, cucina o corridoio a nord tra 50 specie, anche con filtro sicurezza cani e gatti ASPCA.');
    body=renderRoomsHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en,plants,name,light);
   }
   else if(id==='acclimate'){
    desc=t('Plan the first 30 days after bringing home or unboxing a shipped houseplant: 14-day pest quarantine, gentle light ramp, when to repot, and soggy-root emergency rescue.','Pianifica i primi 30 giorni dopo l’acquisto o la spedizione di una nuova pianta da interno: quarantena 14 giorni, luce graduale, quando rinvasare e salvataggio radici.');
    body=renderAcclimateHub(i+1,k=>file(k,l),(zh,en,it)=>i?it:en);
   }
   else if(id==='privacy'){
    body='<p>'+info.privacy+'</p><h2>'+t('Advertising, cookies &amp; consent (GDPR / CCPA)','Pubblicità, cookie e consenso (GDPR / CCPA)')+'</h2><p>'+
     t('We use Google AdSense to help keep our houseplant guides and 54 interactive tools free for everyone. Google and its advertising partners may use cookies (including the DART cookie) or similar technologies to serve ads, cap frequency, measure performance, and—where you grant consent—show personalised ads. You can review how Google uses data in <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google Advertising Privacy &amp; Terms</a>, adjust personalisation in <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>, or learn about industry opt-outs at <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">YourAdChoices</a>.','Utilizziamo Google AdSense per mantenere gratuite le nostre guide e i 54 strumenti interattivi. Google e i suoi partner pubblicitari possono utilizzare cookie (incluso il cookie DART) o tecnologie simili per erogare annunci, limitare la frequenza, misurare le prestazioni e—previo tuo consenso—mostrare annunci personalizzati. Puoi consultare le <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Norme sulla privacy pubblicitaria di Google</a>, gestire le preferenze in <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Impostazioni annunci Google</a> oppure visitare <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">YourAdChoices</a>.')+'</p><p>'+
     t('Visitors in the European Economic Area (EEA), the UK, and Switzerland are prompted through Google’s certified CMP (Funding Choices) before ad cookies are set, and can review or withdraw consent at any time using the “Privacy settings” button in the page footer. We do not sell personal information under the CCPA. For privacy requests, email <a href="mailto:'+site.email+'">'+site.email+'</a>.','I visitatori nello Spazio Economico Europeo (SEE), nel Regno Unito e in Svizzera possono esprimere la propria scelta tramite la CMP certificata di Google (Funding Choices) prima dell’impostazione dei cookie pubblicitari, e modificare o revocare il consenso in qualsiasi momento tramite il pulsante “Impostazioni privacy” nel piè di pagina. Non vendiamo dati personali ai sensi del CCPA. Per richieste sulla privacy scrivi a <a href="mailto:'+site.email+'">'+site.email+'</a>.')+'</p><h2>'+t('What stays in this browser','Dati salvati nel browser')+'</h2><p>'+
     t('All three languages share your garden, watering log, large-text setting and light/dark theme preference in this browser profile. Clearing site data removes them all. No personal account, email, or cloud sync is required to use any tool.','Le tre lingue condividono il giardino, il diario delle annaffiature, la preferenza per il testo grande e il tema chiaro/scuro nello stesso profilo del browser. Cancellando i dati del sito li rimuovi tutti. Non è richiesto alcun account né sincronizzazione cloud.')+'</p><ul><li>'+
     a('garden')+' — '+t('Manage saved plants and check dates here, or export and import JSON backups (stored locally under garden:v1). Calendar events (.ics) and downloaded JSON backups stay on your device after you clear site data. Recovery notes (plant-care.recovery.v1), 3D room pot positions (plant-care.3d.spots.v1), and 3D simulator challenge progress (plant-care.sim.v1) also stay in this browser with JSON backup export/import for recovery logs in My garden.','Qui puoi gestire le piante salvate e le date dei controlli, oppure esportare e importare backup JSON (salvati localmente in garden:v1). Gli eventi del calendario (.ics) e i file JSON scaricati restano sul dispositivo anche dopo la cancellazione dei dati del sito. Le note del diario di recupero (plant-care.recovery.v1), le posizioni dei vasi 3D (plant-care.3d.spots.v1) e i progressi delle sfide 3D (plant-care.sim.v1) restano nello stesso browser.')+'</li><li>'+
     a('watering-guide',t('Watering log','Diario delle annaffiature'),'#waterLog')+' — '+t('Pot names, dates, moisture checks, actions and notes stay in local storage (plant-care.water.v1). You can filter by pot, delete individual entries, download all entries as JSON or merge-import JSON backups. Files you download stay on your device after you clear site data.','Nomi dei vasi, date, umidità, interventi e note restano nella memoria locale (plant-care.water.v1). Puoi filtrare per vaso, eliminare singole voci, scaricare tutto in JSON o importare backup JSON. I file scaricati restano sul dispositivo anche dopo la cancellazione dei dati del sito.')+'</li><li>'+
     t('Offline reading cache (Service Worker): once visited, core HTML, stylesheets, and calculator scripts are cached locally in your browser so tools like the Watering Calculator, Potting Mix Generator, and Pet-Safety Checker remain usable offline.','Cache offline (Service Worker): dopo la prima visita le pagine principali, i fogli di stile e gli script dei calcolatori vengono salvati nella cache del browser per restare utilizzabili anche senza connessione.')+'</li></ul><h2>'+
     t('What you share','Dati che condividi')+'</h2><p>'+a('repotting-guide',t('Potting mix calculator','Calcolatore del terriccio'),'#soil-volume')+' · '+a('soil-mix')+' · '+a('watering-calc')+' · '+a('window-light')+' · '+a('diagnose')+' · '+a('bulb-flower-guide',t('Bulb bloom planner','Calcolatore bulbi'),'#bulb-planner')+' · '+a('large-plant-guide',t('Space calculator','Calcolatore spazio'),'#space-fit')+' — '+
     t('Anyone with a result link you copy can see the measurements, plant choices, or dates encoded in that URL query string. Nothing is transmitted to a remote database when you calculate or filter locally. Email links open your own mail app directly.','Chi riceve un link di risultato copiato può vedere le misure, le piante o le date incluse nei parametri dell’URL. Nessun dato viene inviato a server esterni durante i calcoli locali. I link email aprono direttamente il tuo programma di posta.')+'</p><p>'+a('about')+' · '+a('credits')+' · '+a('contact')+'</p>';
   }
   else if(info[id]) body='<p>'+info[id]+(id==='contact'?a('about')+' · '+a('tools')+' · '+a('privacy'):id==='credits'?a('about')+' · '+a('privacy')+' · '+a('tools'):a('contact'))+'</p>';
   else throw Error(id);
   const title=(cat?t('Collection · ','Raccolta · '):'')+name(id)+(id==='index'?'':' · '+brand);
   const metaDesc=(desc||info[id]?.split('<')[0]||title).split(/(?<=[.!?]) /).reduce((a,b)=>a.length>=100?a:(a+' '+b).trim(),'');
   const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;');
   const ogImagePath=p?p.image+'-640.jpg':article?'assets/'+article.image+(article.image.startsWith('card-')?'-800.jpg':'-640.jpg'):cat?plants.find(q=>q.categories.includes(cat.id)).image+'-640.jpg':'assets/hero-960.jpg';
   const ogImage=site.url+'/'+ogImagePath;
   const ogImageAlt=p?name(id):article?name(id)+' — '+desc:cat?name(id)+' — '+desc:name(id);
   const canonical=absolute(id,l);
   const ogTags=`<meta property="og:type" content="${article?'article':'website'}">
<meta property="og:site_name" content="${esc(brand)}">
<meta property="og:locale" content="${i?'it_IT':'en_US'}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(metaDesc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:alt" content="${esc(ogImageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(metaDesc)}">
<meta name="twitter:image" content="${ogImage}">`;
   const toolIds=new Set(['tools','pet-safety','window-light','grow-light','humidity','propagate','repot-check','feed-calc','vacation','pests','rooms','acclimate','diagnose','calendar','soil-mix','watering-calc','compare','quiz','garden']);
   const webAppSchema=toolIds.has(id)?`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'WebApplication','@id':canonical+'#app',name:title,description:metaDesc,url:canonical,applicationCategory:'LifestyleApplication',operatingSystem:'Any',inLanguage:l,isAccessibleForFree:true,offers:{'@type':'Offer',price:'0',priceCurrency:i?'EUR':'USD'},publisher:{'@type':'Organization',name:brand,url:site.url}}).replace(/</g,'\\u003c')}</script>`:'';
   const articleSchema=(article?`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Article',headline:title,description:metaDesc,inLanguage:l,dateModified:article.updated||article.date||'',author:{'@type':'Organization',name:brand},publisher:{'@type':'Organization',name:brand,url:site.url},mainEntityOfPage:canonical,image:ogImage}).replace(/</g,'\\u003c')}</script>`:id==='pet-safety'?petSafetyFaqJsonLd(i+1,canonical):id==='window-light'?windowLightFaqJsonLd(i+1,canonical):id==='grow-light'?growLightFaqJsonLd(i+1,canonical):id==='humidity'?humidityFaqJsonLd(i+1,canonical):id==='propagate'?propagateFaqJsonLd(i+1,canonical):id==='repot-check'?repotCheckFaqJsonLd(i+1,canonical):id==='feed-calc'?feedCalcFaqJsonLd(i+1,canonical):id==='vacation'?vacationFaqJsonLd(i+1,canonical):id==='pests'?pestsFaqJsonLd(i+1,canonical):id==='rooms'?roomsFaqJsonLd(i+1,canonical):id==='acclimate'?acclimateFaqJsonLd(i+1,canonical):id==='diagnose'?diagnoseFaqJsonLd(i+1,canonical):id==='calendar'?calendarFaqJsonLd(i+1,canonical):id==='soil-mix'?soilMixFaqJsonLd(i+1,canonical):id==='watering-calc'?wateringCalcFaqJsonLd(i+1,canonical):id==='compare'?compareFaqJsonLd(i+1,canonical):id==='quiz'?quizFaqJsonLd(i+1,canonical):'')+webAppSchema;
   const siteSchema=`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'Organization','@id':site.url+'/#organization',name:brand,url:site.url,logo:site.url+'/assets/favicon.svg'},{'@type':'WebSite','@id':site.url+'/#website',name:brand,url:site.url,inLanguage:l,publisher:{'@id':site.url+'/#organization'}}]}).replace(/</g,'\\u003c')}</script>`;
   const adsTags=site.adsense?`<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});</script>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsense}" crossorigin="anonymous"></script>
<script async src="https://fundingchoicesmessages.google.com/i/${site.adsense}?ers=1"></script>`:'';
   const html=`<!doctype html>
<html lang="${l}"><head><meta charset="utf-8"><script>!function(){try{var t=localStorage.getItem("theme");if(t?t==="dark":window.matchMedia("(prefers-color-scheme:dark)").matches)document.documentElement.setAttribute("data-theme","dark")}catch(e){}}();</script><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${esc(metaDesc)}">
<link rel="canonical" href="${canonical}">
${ogTags}
${alts(id)}
${articleSchema}
${adsTags}
${id==='index'?'<link rel="stylesheet" href="css/triage.css">':''}<meta name="theme-color" content="#184936"><link rel="icon" href="assets/favicon.svg"><link rel="apple-touch-icon" href="assets/apple-touch-icon.png"><link rel="manifest" href="manifest.webmanifest"><link rel="stylesheet" href="css/editions.css"><script defer src="js/editions.js"></script></head>
<body><a class="skip-link" href="#content">${t('Skip to main content','Vai al contenuto principale')}</a><header>${switcher(id)}<nav>${['index','encyclopedia','articles','garden'].map(x=>a(x)).join(' ')}</nav></header>
<div id="content" tabindex="-1"></div><main><h1>${name(id)}</h1>${body}</main>
<footer>${['tools','quiz','rooms','acclimate','pests','compare','watering-calc','soil-mix','grow-light','humidity','propagate','repot-check','feed-calc','vacation','diagnose','calendar','window-light','pet-safety','about','privacy','credits','contact'].map(x=>a(x)).join(' · ')} <button type="button" class="footer__privacy" id="privacySettings" hidden>${t('Privacy settings','Impostazioni privacy')}</button></footer></body></html>\n`;
   const pageHtml=html.replace('</footer></body>','</footer>'+siteSchema+'</body>');
   if(/undefined|[一-鿿]/.test(pageHtml.replace('中文','')))throw Error(id+' '+pageHtml.replace('中文','').match(/.{0,30}(?:undefined|[一-鿿]).{0,30}/));
   await writeFile(join(root,file(id,l)),pageHtml);
   built.push({file:file(id,l),size:Buffer.byteLength(pageHtml)});
   urls.push('  <url><loc>'+absolute(id,l)+'</loc></url>');
  }
 }
 return urls.join('\n');
}
