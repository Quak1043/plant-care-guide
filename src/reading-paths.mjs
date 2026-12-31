import {pothosCheck} from './pothos-check.mjs';
import {careCheck} from './care-checks.mjs';
import {visualCheck} from './visual-checks.mjs';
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

const comparisons={
  "pest-article": [
    [
      "白点擦得掉，就能排除虫害吗？",
      "只擦一处，留一处作对照。白圈沿水滴边缘分布、擦后叶色正常，可能是水渍。若擦下的是棉絮状小团，检查叶腋里是否还有同样的团块。",
      "擦不掉的浅色针点可能是叶组织受损。把白纸垫在同一片叶下轻拍，再用放大镜找移动的小点。只有旧斑点，不能证明还有活虫。",
      "对照虫害图鉴"
    ],
    [
      "If the white spots wipe off, can I rule out pests?",
      "Leave one spot untouched for comparison. A ring that follows a dried droplet and wipes away to reveal green tissue suggests residue. If a cottony tuft comes off, look for more where the leaf meets the stem.",
      "Pale pinpricks that stay put may be damaged tissue. Tap that leaf over white paper and use a magnifier to check for moving specks. Old marks alone cannot tell you whether mites are still present.",
      "Compare mite webs and scale insects"
    ],
    [
      "Se le macchie vanno via, posso escludere i parassiti?",
      "Lascia intatta una macchia per confronto. Se un alone a forma di goccia si stacca e sotto la foglia è verde, potrebbe essere un deposito minerale. Se si stacca un ciuffetto cotonoso, cercane altri alle ascelle delle foglie.",
      "I puntini chiari che restano possono indicare danni al tessuto. Scuoti la stessa foglia su carta bianca e cerca con una lente eventuali puntini in movimento. I vecchi segni da soli non confermano la presenza di acari vivi.",
      "Confronta le tracce di acari e cocciniglie"
    ]
  ],
  "repotting-guide": [
    [
      "根团宽 12 厘米，选 14 还是 18 厘米的盆？",
      "按根团最宽处所在高度量盆内径。把根团居中，14 厘米的盆每边留 1 厘米，18 厘米的盆每边留 3 厘米。盆口外径不能代替这个数。",
      "如果只露出一条根，土团侧面仍有不少松土，可以先用原盆。若根已密集绕圈、浇透后又很快干，先试放较小的候选盆，确认根不用折弯。",
      "用自己的尺寸计算"
    ],
    [
      "A 12 cm root ball in two pots",
      "One root through a hole? If there is still loose mix around the sides, keep the same pot. If roots circle densely and the pot dries quickly after watering, try the 14 cm pot first.",
      "Measure inside the pot at the widest part of the root ball. Centre the ball, then divide the spare width by two.",
      "Calculate the gap for your pot"
    ],
    [
      "Per una zolla di 12 cm serve un vaso da 14 o da 18 cm?",
      "Misura il diametro interno del vaso alla stessa altezza del punto più largo della zolla. Con la zolla al centro, nel vaso da 14 cm resta 1 cm per lato. In quello da 18 cm ne restano 3. Il bordo esterno può trarre in inganno.",
      "Se spunta una sola radice e ai lati resta terriccio sciolto, puoi tenere il vaso attuale. Se le radici formano una rete fitta attorno alla zolla e il terriccio asciuga in fretta dopo una buona annaffiatura, prova prima il vaso più piccolo senza piegare le radici.",
      "Calcola lo spazio per lato"
    ]
  ]
};
// These two guides already repeat the companion links in the checklist.
function leadWithExample(html,example){
 return html.replace(/<aside class="guide-tldr"[^>]*>[\s\S]*?<\/aside>/,()=>example);
}

function potExample(heading,decision,measure,action,soil){
 // One drawing unit per millimetre. Keep both root balls at the same scale.
 const pot=width=>`<li><strong>${width} cm pot</strong>
 <svg aria-hidden="true" viewBox="-96 -96 192 192" width="104" height="104">
 <circle r="${width*5}" fill="#f3d9b8" stroke="#975934" stroke-width="4"/>
 <circle r="60" fill="#255642"/><text x="0" y="7" text-anchor="middle" fill="#fff" font-size="24">12 cm</text>
 </svg><b>${(width-12)/2} cm</b> each side</li>`;
 return `<section class="pot-example" id="compare">
<h2>${heading}</h2><p>${decision}</p>
<ul>${pot(14)}${pot(18)}</ul>
<p>${measure} For the smaller pot, (14 − 12) ÷ 2 gives 1 cm on each side.</p>
<p><strong>When the pot tapers.</strong> A pot sold as 14 cm across the rim might narrow to 12 cm halfway down. If the widest roots sit there, the gap disappears. Try a straighter pot with drainage holes before bending roots to fit.</p>
<p>Extra mix can stay wet around the roots. See <a href="https://hort.extension.wisc.edu/articles/houseplant-care/">Wisconsin Extension’s advice on pot size</a>.</p>
<div><a href="#pot-fit">${action} →</a><a href="#soil-volume">${soil} →</a></div>
</section>`;
}
export function compareGuide(html,id,i){
 html=visualCheck(html,id,i);
 if(i===1 && id==='leaf-specks'){
   html=html.replace('</head>','<link rel="stylesheet" href="css/leaf-patterns.css"></head>');
   const leaf=marks=>`<svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true"><path fill="#26664b" d="M12 52Q1 8 57 6Q57 61 12 52"/><path d="M6 59L51 13M21 44L19 27M32 33L48 32M35 29L34 16" stroke="#abd49a" stroke-width="2" fill="none"/><g fill="#fadb66">${marks}</g></svg>`;
   const dots=[[20,24],[25,28],[24,19],[32,22],[38,17],[42,23],[29,36],[40,39],[35,43],[46,30],[19,36],[27,42]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8"/>`).join('');
   const key=`<section id="yellow-spots" class="leaf-key">
<h2>Yellow spots on a green leaf?</h2>
<p class="leaf-hint">Look at the underside for tiny pests. A single bleached patch calls for a light check.</p>
<details><summary>${leaf(dots)}<span>Tiny yellow dots</span></summary>
<p>Look underneath the dotted area with a magnifier, especially along veins. Fine strands and moving specks make mites more likely. Set the plant apart and <a href="#specks-check">try the white paper test</a>. A single empty sheet cannot rule out mites.</p>
</details><details><summary>${leaf('<path fill="#f4df9f" d="M26 17Q35 10 54 9L50 24Q39 23 37 31L29 26Z"/>')}<span>Pale patch near glass</span></summary>
<p>Did you move the pot into direct sun or take down a curtain? Compare an exposed leaf with one shaded by another leaf. If only exposed tissue has turned pale and papery, filter the strongest sun and <a href="en-lighting-guide.html">check the light at leaf height</a>.</p>
</details><details><summary>${leaf('<circle cx="27" cy="27" r="10"/><circle fill="#783f26" cx="27" cy="27" r="6"/><circle cx="41" cy="39" r="6"/><circle fill="#783f26" cx="41" cy="39" r="3"/>')}<span>Yellow rim, brown centre</span></summary>
<p>Keep the foliage dry and separate the plant if spots are spreading. Compare the photo with the same leaf in two days. A widening edge or fresh spots on nearby leaves warrant a closer look. A yellow rim alone cannot distinguish a bacterial infection from a fungal one. Ask a plant clinic before choosing a treatment.</p>
</details><p><a href="en-pothos-yellow.html#wet-or-dry">Whole leaf turning yellow? Check moisture first →</a></p></section>`;
   const example=`<section class="leaf-example" id="track-spots">
<h2>Did the spots spread or did the light change?</h2>
<p>On a smooth pothos leaf, wipe one small patch with a damp cloth and let it dry. If the ring lifts but yellow dots remain, keep those two observations separate. Skip the cloth on fuzzy leaves or leaves with a powdery coating.</p>
<ol>
<li><strong>First photo.</strong> Pick a fork in a vein. Frame the triangle between two side veins and the leaf edge. Take a picture in diffuse light, then photograph the underside.</li>
<li><strong>Two days later.</strong> Use the same angle and light. In this example you count seven dots today and four in the first photo. Check where each extra dot falls. Three dots beyond the edge of the first frame tell you nothing about spread.</li>
<li><strong>What changes your next step?</strong> If all three new dots sit inside that same triangle, inspect the underside with a lens and <a href="#specks-check">tap the leaf over white paper</a>. Look for movement. A rising count alone cannot identify a pest.</li>
</ol>
<p>A bleached patch on the window side and fresh pinpricks on a shaded vine can have different causes. Compare <a href="en-plant-pothos.html#leaf-check">natural markings on golden pothos</a> before treating either leaf.</p>
<h3>Which part of the leaf changed?</h3>
<p>On a patterned leaf, compare the marks with a second blade. See how the markings follow the veins on a <a href="en-plant-peacock-calathea.html#leaf-check">peacock plant</a>, interrupt a stripe on a <a href="en-plant-spider.html#leaf-check">spider plant</a> or appear beside a vein on a <a href="en-plant-prayer-plant.html#leaf-check">prayer plant</a>.</p>
<p>For a single patch, check the edge first. A <a href="en-plant-monstera.html#leaf-check">crease along a monstera split</a>, a <a href="en-plant-rubber-plant.html#leaf-check">ring on a rubber plant</a> and a <a href="en-plant-phalaenopsis.html#leaf-check">pale oval on a moth orchid</a> each call for a different check.</p>
<p>Further reading: <a href="https://extension.umd.edu/resource/diagnose-indoor-plant-problems">University of Maryland Extension’s indoor plant diagnostic guide</a>.</p></section>`;
   html=leadWithExample(html,key)
     .replace('<section class="care-check" id="next-check">',example+'$&')
     .replace('<summary>In this guide</summary><ol>','$&<li><a href="#track-spots">Compare two photos of the same leaf</a></li><li><a href="#specks-check">White paper test</a></li>');
 }
 if(i===1){
   const paths={
    'lighting-guide':['en-plant-pilea.html#pilea-light','A Pilea leaning toward a window','Compare a stem following the light with a leaf that curls only when the sun reaches the glass.'],
    'calathea-care':['en-plant-prayer-plant.html#crispy-leaves','Crispy edges on a prayer plant','If the label says Maranta, compare normal evening movement with a margin that stays brittle in the morning.'],
    'watering-guide':['en-plant-jade.html#jade-leaf','A soft jade leaf in a heavy pot','Check the lower stem and compare a wrinkled leaf with a translucent one before pouring more water.']
   };
   const example=paths[id];
   if(example){
     const [href,heading,detail]=example;
     html=html.replace('<section class="care-check" id="next-check">', `<aside class="guide-example"><a href="${href}">${heading} →</a><p>${detail}</p></aside>$&`);
   }
 }
 if(i===1 && id==='pest-article'){
   html=html.replace('<section class="care-check" id="next-check">','<p>Seeing yellow marks instead? <a href="en-leaf-specks.html#yellow-spots">Compare mite stippling, sun damage and spreading leaf spots</a>.</p>$&');
 }
 if(id==='pothos-yellow'||id==='pothos-rescue'){
   html=html.replace(/<section class="care-check" id="next-check"[\s\S]*?<\/section>/,match=>match+pothosCheck(i));
 }
 const decisionTool=careCheck(id,i);
 if(decisionTool){
   html=html.replace(/<section class="care-check" id="next-check"[\s\S]*?<\/section>/,match=>match+decisionTool);
 }
 if(Object.hasOwn(comparisons,id)){
   const [heading,first,second,action]=comparisons[id][i];
   const target=id==='pest-article'?'pest-atlas':'pot-fit';
   const soil=['估算换盆用土量','Estimate potting mix volume','Stima i litri di terriccio'][i];
   if(i===1 && id==='repotting-guide'){
     return leadWithExample(html,potExample(heading,first,second,action,soil))
       .replace('<section id="visual-check"', '<a class="example-jump" href="#compare">Compare 14 cm and 18 cm pots ↓</a>$&')
       .replace('<summary>In this guide</summary><ol>','$&<li><a href="#pot-fit">Calculate the gap around the roots</a></li><li><a href="#soil-volume">Estimate potting mix volume</a></li>')
       .replace(/<div><ul><li><a href="#aftercare">[^<]+<\/a><\/li>(?:<li><a href="#[a-z-]+">[^<]+<\/a><\/li>){2}<\/ul><\/div>/,'');
   }
   const extra=id==='repotting-guide'?'<p><a href="#soil-volume">'+soil+' →</a></p>':'';
   const block='<section class="care-check" id="compare"><h2>'+heading+'</h2><p>'+first+'</p><p>'+second+'</p><a href="#'+target+'">'+action+' →</a>'+extra+'</section>';
   html=html.replace(/<section class="care-check" id="next-check"[\s\S]*?<\/section>/,match=>match+block);
 }
 return html;
}
export function readingPaths(html,id,i,url,name,t){
 const label=t('按症状和场景查找','Find a guide by situation','Trova la guida per situazione');
 if(i===1 && id==='articles'){
   const lead='<section class="care-check spot-intro"><h2>Yellow spots on green leaves</h2><p>First check whether the yellow was there when the leaf opened. Old cream streaks can be part of the pattern. New pinpricks crossing a green patch need a closer look.</p><ul><li><a href="en-leaf-specks.html#yellow-spots">Tiny dots, pale patches or rings? Compare three leaf drawings →</a></li><li><a href="en-leaf-specks.html#track-spots">Spots spreading? Compare the same leaf in two photos →</a></li><li><a href="en-pothos-yellow.html#wet-or-dry">Whole leaf fading? Check the root ball →</a></li></ul><p>See examples on <a href="en-plant-pothos.html#leaf-check">variegated pothos</a>, <a href="en-plant-areca-palm.html#leaf-check">areca palm leaflets</a> and <a href="en-plant-english-ivy.html#leaf-check">trailing ivy</a>.</p></section>';
   return html.replace('<div class="topics">',lead+'$&');
 }
 if(i===1 && id==='encyclopedia'){
   const cases='<section class="care-check"><h2>Which leaves changed first?</h2><p>On new growth, compare <a href="en-plant-fiddle.html#leaf-check">red freckles on a fiddle-leaf fig</a> with <a href="en-plant-gardenia.html#leaf-check">yellow tissue between green veins on a gardenia</a>. On older growth, trace <a href="en-plant-peace-lily.html#leaf-check">a single yellow peace lily leaf</a> back to its fan.</p></section>';
   return html.replace('<details id="plant-groups"',cases+'<details id="plant-groups"');
 }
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
