import {readFileSync} from 'node:fs';
const data=file=>JSON.parse(readFileSync(new URL('./data/'+file+'.json',import.meta.url),'utf8'));
const profiles=data('profile-practice');
const titles=data('source-titles');
const publishers={
 'plants.ces.ncsu.edu':'NC State Extension',
 'www.rhs.org.uk':'Royal Horticultural Society',
 'sites.cortland.edu':'SUNY Cortland',
 'extension.umn.edu':'University of Minnesota Extension',
 'site.extension.uga.edu':'University of Georgia Extension',
 'extension.psu.edu':'Penn State Extension',
 'extension.illinois.edu':'Illinois Extension',
 'extension.missouri.edu':'University of Missouri Extension',
 'www.aos.org':'American Orchid Society'
};
export function reference(url,label=titles[url]){
 const publisher=publishers[new URL(url).hostname];
 if(!publisher||!label)throw Error('Missing citation details for '+url);
 return '<a href="'+url+'">'+publisher+' · '+label+'</a>';
}
export function profileNotes(html,plant,i){
 const {url,label,sections,related,setting}=profiles[plant.id];
 const t=(...values)=>values[i];
 const example=['succulent','fern','evergreen','bear-paw'].includes(plant.slug);
 const scope=example?t('示例物种或类群，其他品种的需水和光照要求可能不同。','Example taxon. Light and moisture needs can differ across the group.','Esempio del gruppo. Luce e umidità richieste possono variare tra specie e varietà.'):
 t('用于核对形态和生长条件。下次检查请以实际环境为准。','For identification and growing conditions. Adapt the checks to your setting.','Per il riconoscimento e le condizioni di crescita. Adatta i controlli al tuo ambiente.');
 const links=[reference(url,label||plant.nameLa)];
 if(related)links.push(reference(related));
 const sources='<section class="plant-sources"><h2>'+t('园艺参考资料','Horticultural sources','Fonti di orticoltura')+'</h2><p>'+scope+'</p>'+links.join('')+'</section>';
 if(!i)return html.replace('<h2>安排下一次检查</h2>',sources+'<h2>安排下一次检查</h2>');
 const [title,observe,act]=sections.map(row=>row[i-1]);
 const pothosNote = plant.id==='plant-pothos' && i===2
   ? '<h3>Accorciare il tralcio o riempire il vaso?</h3><p>Immagina un tralcio con cinque foglie in punta e una lunga parte spoglia alla base. Se vuoi solo ridurne la lunghezza, prima scegli il nodo che resterà sulla pianta madre. Se vuoi coprire il bordo del vaso, controlla anche la parte da staccare: deve avere un nodo proprio.</p><p>Prima di tagliare, appoggia il tralcio sul bordo e indica con due dita i due nodi. Il taglio va tra le dita. Metti in acqua solo il nodo della talea, lasciando la foglia fuori. Quando le radici si sono sviluppate, puoi ripiantare la talea accanto alla base spoglia.</p><p><a href="it-propagation-guide.html">Come seguire la radicazione della talea →</a></p>'
   : '';
 const cases={
  'plant-peacock-calathea':['La foglia si riapre al mattino?', 'Fotografa la stessa foglia di sera e al mattino. Se cambia inclinazione ma la lamina si distende, osserva ancora prima di annaffiare. Se resta stretta a tubo anche di giorno, solleva il vaso e controlla il terriccio sotto la superficie. Con un vaso ancora pesante, svuota il coprivaso e cerca eventuali puntini sotto la foglia.', 'calathea-care.html#calathea-check', 'Confronta luce, acqua e margini secchi'],
  'plant-phalaenopsis':['Cadono i boccioli o i fiori più vecchi?', 'Segna il punto in cui è caduto il primo fiore. Se appassiscono in ordine quelli aperti da più tempo, osserva se i boccioli in punta continuano a gonfiarsi. Se invece cadono ancora chiusi, controlla se il davanzale si raffredda di notte. Prima di bagnare, verifica anche il centro del vaso: le radici esterne possono asciugarsi prima della corteccia interna.', 'orchid-buds.html#orchid-buds-check', 'Controlla boccioli, correnti e radici'],
  'plant-fiddle':['Ha perso una foglia dopo uno spostamento?', 'Annota quali foglie cadono e da quale lato. Una vecchia foglia in basso, con la cima in crescita, è un caso diverso dalla perdita di più foglie verdi in pochi giorni. Se hai spostato il ficus lontano dalla finestra, controlla quanto a lungo rimane umida la zolla prima di ripetere la vecchia routine di annaffiatura.', 'fiddle-leaf-fig-care.html#fiddle-check', 'Valuta insieme luce, macchie e umidità']
 };
 const english={
  'plant-english-ivy':['Speckles on a trailing stem','Compare a leaf near the pot with one at the end of the same stem. Hold white paper underneath each in turn and tap gently. Inspect the underside of the more heavily speckled leaf for moving dots before assuming the pale colour is variegation.'],
  'plant-areca-palm':['Yellow dots or dry tips?','Lay two leaflets from the same frond against white paper. A continuous dry tip looks different from scattered pale dots along the blade. Check the underside of the dotted leaflet before changing your watering routine.'],
  'plant-pothos':['Variegation or new damage?','Compare an older photo of the same leaf with the marks you see today. A cream streak present when the leaf unfurled is different from fresh pinpricks spreading across a green area. Check the underside and the next leaf along the vine.']
 };
 const exampleEn=i===1 && english[plant.id];
 const item=exampleEn?[...exampleEn,'leaf-specks.html#yellow-spots','Compare three leaf patterns']:i===2 && cases[plant.id];
 const note=item?'<h3 id="'+(i===1?'leaf-check':'caso')+'">'+item[0]+'</h3><p>'+item[1]+'</p><p><a href="'+(i===1?'en-':'it-')+item[2]+'">'+item[3]+' →</a></p>':'';
 const field='<section class="field-case"><h2>'+title+'</h2><p>'+observe+'</p><h3>'+t('','What to check next','Come proseguire')+'</h3><p>'+act+'</p>'+pothosNote+note+'</section>';
 const place='<p class="plant-position"><strong>'+t('','Where to grow it','Dove coltivarla')+'</strong> '+setting[i-1]+'</p>';
 return html.replace('</picture>','</picture>'+place).replace('</aside>','</aside>'+field).replace('<nav class="topic-next"',sources+'<nav class="topic-next"');
}
