// A guide can be reached from its topic and from an adjacent decision.
const paths=[
 ['pest-article leaf-specks soil-crust fertilizer-guide',
 '白点、虫害还是水垢？','White spots, pests or residue?','Puntini, parassiti o depositi?',
 '先看斑点在叶背还是盆沿。叶背有细网就查虫，土面结硬壳再核对水质和施肥。','Start with the location. Check webbing under leaves for mites and a hard crust on soil for mineral deposits.','Parti dalla posizione. Controlla le ragnatele sotto le foglie e distingui le croste minerali sul terriccio.'],
 ['repotting-guide watering-guide pothos-yellow pothos-rescue snake-soft',
 '盆土还湿，叶子却软了？','Wilting in damp soil?','Foglie flosce con terra umida?',
 '刚换盆先分别摸旧根团和外圈新土。若叶脚发软或根皮脱落，再按植物选择处理方法。','After repotting, compare the old root ball with the new mix. For soft leaf bases or roots that shed their skin, follow the plant-specific checks.','Dopo il rinvaso confronta la zolla originale e la terra nuova. Per basi molli o radici che si sfaldano segui la guida della pianta.'],
 ['article-detail lighting-guide top10-plants large-plant-guide travel-water',
 '新手选盆栽，先看房间还是品种？','What will grow in your room?','Quale pianta scegliere per la stanza?',
 '先记下直射光能照到叶片多久，再量空间。常出差还要考虑花盆多久会干。','Time the direct light at leaf height, then measure the space. If you travel, check how long the pot stays moist.','Misura le ore di sole sulle foglie e lo spazio disponibile. Se viaggi, considera quanto a lungo il vaso resta umido.'],
 ['monstera-support araceae-guide fiddle-leaf-fig-care calathea-care',
 '新叶没展开，还是老叶在脱落？','New growth or older leaf loss?','Foglie nuove o caduta delle vecchie?',
 '沿同一根茎比较新旧叶。不开背、掉叶和午间卷叶各有不同的观察方法。','Compare leaves along a single stem. Choose the closest sign, from missing splits to leaf drop or midday curling.','Confronta le foglie sullo stesso fusto. Scegli tra foglie senza incisioni, caduta e arricciamento a mezzogiorno.'],
 ['propagation-guide hydroponic-guide water-cloudy aquatic-plant-guide',
 '水插生根后，继续水养还是移栽？','Roots in water — what next?','Radici in acqua, come proseguire?',
 '插条先找节，瓶水变浑先查浸水部位。睡莲种在篮里，需要单独量水深。','Find the node on a cutting and inspect submerged parts if water clouds. For a water lily, measure depth above the basket.','Individua il nodo della talea e controlla le parti immerse se l’acqua si intorbida. Per la ninfea misura la profondità sopra il cestello.'],
 ['phalaenopsis-care orchid-buds bulb-flower-guide',
 '花苞没开就掉，还是正常花谢？','Dropped buds or finished blooms?','Boccioli caduti o fine fioritura?',
 '蝴蝶兰落蕾先回想近期搬动，正常花谢再看花梗和根。球根花卉按花期倒推。','For lost orchid buds, review recent moves. After normal flowering, check spikes and roots. Plan bulbs backwards from bloom time.','Per i boccioli caduti ripensa agli spostamenti. A fine fioritura controlla steli e radici. Per i bulbi parti dalla fioritura prevista.'],
 ['succulent-collapse succulent-summer cactus-guide',
 '多肉变软，先看哪里？','Why is a succulent turning soft?','Perché la succulenta si ammorbidisce?',
 '从叶基看软化有没有进入茎，再结合高温和植物种类决定下一步。','Check whether softness has spread from the leaf base to the stem. Then consider summer heat and plant type.','Controlla se il cedimento passa dalla base della foglia al fusto. Valuta poi il caldo e il tipo di pianta.'],
 ['bathroom-light fern-care-guide air-plant-guide',
 '浴室湿度高，光线够吗？','Does the bathroom get enough light?','Il bagno riceve luce sufficiente?',
 '关灯看白天的自然光。蕨类再看卷芽，空气凤梨则要看湿叶能否及时晾干。','Check daylight with the lights off. Inspect young fern fronds or check how well an air plant dries.','Valuta la luce naturale a lampade spente. Osserva i germogli delle felci o verifica come si asciuga la tillandsia.']
].map(([ids,...copy])=>({ids:ids.split(' '),copy}));

export function readingPaths(html,id,i,url,name,t){
 const label=t('按症状和场景查找','Find a guide by situation','Trova la guida per situazione');
 if(id==='index'){
   const links=paths.map(({ids,copy})=>'<a href="'+url(ids[0])+'">'+copy[i]+'</a>').join('');
   const block='<nav class="guide-choices" aria-label="'+label+'"><h2>'+label+'</h2><div>'+links+'</div></nav>';
   return html.replace('<section id="directory"',block+'<section id="directory"');
 }
 const route=paths.find(p=>p.ids.includes(id));
 if(!route)return html;
 const {ids,copy}=route;
 return html.replace(/<nav class="topic-next"[\s\S]*?<\/nav>/,nav=>{
   const extra=ids.filter(k=>k!==id&&!nav.includes('href="'+url(k)+'"'))
     .map(k=>'<a class="guide-step" href="'+url(k)+'">'+name(k)+'</a>').join('');
   const heading='<h2 class="guide-question">'+copy[i]+'</h2><p>'+copy[i+3]+'</p>';
   return nav.replace('</strong>','</strong>'+heading).replace('</nav>',extra+'</nav>');
 });
}
