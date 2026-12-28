const home=[
 ['室内植物养护指南｜黄叶、烂根排查与 50 种植物图鉴','从叶片白点、黄叶或根系发软开始自查。按植物查浇水和光照需求，跟着图解检查根团、选择花盆、处理绿萝烂根。'],
 ['Houseplant care guide | Yellow leaves, root rot and repotting','Start with a leaf symptom or look up one of 50 houseplants. Compare pest damage, check roots and work out whether your plant needs water or a larger pot.'],
 ['Piante da interno | Foglie gialle, marciume radicale e rinvaso','Consulta le schede di 50 piante da appartamento. Parti dai sintomi sulle foglie, controlla le radici e valuta quando annaffiare o cambiare vaso.']
];
const featured={
 'fertilizer-guide':[
  ['液肥用量计算器｜按标签换算一壶水要加多少毫升','输入标签上的原液毫升数和对应水量，再选升或毫升，换算小水壶用量。施肥前先排查黄叶是否与光照、积水或根系有关。'],
  ['Liquid fertiliser calculator for houseplants | ml per watering can','Enter the concentrate and water amounts from the label, then your jug size in litres or millilitres. Check drainage and light before treating yellow leaves.'],
  ['Calcolatore per concime liquido | Quanti ml per annaffiatoio?','Inserisci la dose e il volume di acqua indicati in etichetta. Calcola i ml per il tuo annaffiatoio e verifica se le foglie gialle dipendono da luce o ristagni.']
 ],
 'watering-guide':[
  ['室内植物多久浇一次水？掂盆重、查干湿，记录浇水时机','盆土表面干了，里面还湿怎么办？比较浇透沥干和接近需水时的盆重，检查根团深处，再用浇水记录本记下每次判断。'],
  ['How often should I water houseplants? Check pot weight and soil','Dry on top but damp below? Compare the weight of the same pot after draining and before watering. Keep a watering log for each plant in your browser.'],
  ['Ogni quanto annaffiare le piante in casa? Controlla vaso e terra','Il terriccio è asciutto in superficie ma umido sotto? Confronta il peso del vaso dopo lo sgrondo e prima di annaffiare. Annota i controlli nel diario.']
 ],

  "pothos-yellow": [
    [
      "绿萝叶子发黄怎么办？先看盆土和黄叶位置",
      "绿萝黄叶是浇多了还是缺水？结合盆土深处的湿度、光照和根系状态判断下一步，再对照水培绿萝和自然老叶的变化。"
    ],
    [
      "Why are my pothos leaves turning yellow? Wet vs dry soil",
      "Check the moisture below the surface, window light and root texture before watering. Compare one older yellow leaf with several leaves changing together."
    ],
    [
      "Pothos con foglie gialle: cosa fare prima di annaffiare",
      "Controlla se il terriccio è umido in profondità. Confronta luce, consistenza delle radici e posizione delle foglie gialle prima di bagnare il pothos."
    ]
  ],
  "pothos-rescue": [
    [
      "绿萝烂根怎么救？判断根系软硬和茎节能否扦插",
      "褐根不一定烂了。先检查根皮是否松脱、茎节是否坚实，再决定保留健康根还是剪取带节的枝条重新生根。"
    ],
    [
      "How to save a pothos with root rot: keep roots or take a cutting?",
      "Check whether roots feel firm or slip out of their outer layer. Find a healthy node for a backup cutting and learn what recovery looks like."
    ],
    [
      "Pothos con radici marce: come salvarlo e quando fare una talea",
      "Verifica se le radici sono sode o si sfaldano. Individua un nodo sano e valuta se conservare le radici rimaste o ripartire da una talea."
    ]
  ]
,

 articles:[
  ['室内植物养护指南｜黄叶、烂根、虫害与换盆排查','从叶片白点、根系变软或盆土久湿开始，在 31 篇图解指南中查找处理步骤。用白纸检查叶背，或根据根团宽度计算换盆余量。'],
  ['Houseplant problems | Yellow leaves, root rot, pests and repotting','Find the right check in 31 illustrated guides. Test white specks for mites, distinguish soft roots from stained ones and measure the gap around a root ball.'],
  ['Cura delle piante in casa | Foglie gialle, parassiti e rinvaso','Scegli fra 31 guide illustrate. Controlla se i puntini sulle foglie si muovono, esamina le radici molli e misura lo spazio tra la zolla e il vaso.']
 ],
 'pest-article':[
  [
    "植物叶片有白点是虫害吗？水渍、红蜘蛛和介壳虫图解",
    "白点能擦掉，也不能排除虫害。用湿棉签和白纸做两步检查，再对照图鉴辨认水印、叶背细网和叶柄上的小硬壳。"
  ],
  [
    "White spots on leaves: water marks, spider mites or scale?",
    "A spot that wipes off can still be a pest. Compare dried droplet rings, fine webbing and raised bumps, then tap a leaf over white paper to check for moving specks."
  ],
  [
    "Macchie bianche sulle foglie: calcare, acari o cocciniglia?",
    "Una macchia che si stacca non esclude i parassiti. Confronta aloni, ragnatele sottili e scudetti. Scuoti la foglia su carta bianca e cerca puntini in movimento."
  ]
 ],
 'repotting-guide':[
  [
    "根从盆底长出来要换盆吗？花盆尺寸和用土量计算",
    "一条根伸出排水孔不一定要换盆。先看根团是否密集绕根，再用 12 厘米根团对比 14 和 18 厘米盆，计算两侧空隙和换盆用土量。"
  ],
  [
    "Roots coming out of drainage holes? Calculate your next pot size",
    "Check for circling roots before repotting. Compare 14 cm and 18 cm pots for a 12 cm root ball, then estimate side clearance and potting mix volume."
  ],
  [
    "Radici dai fori di drenaggio: come scegliere il vaso per il rinvaso",
    "Controlla se le radici girano attorno alla zolla. Confronta vasi da 14 e 18 cm per una zolla di 12 cm e calcola lo spazio per lato e i litri di terriccio."
  ]
 ]
};
export function discover(html,id,i){
 let title,desc;
 if(id==='leaf-specks' && i===1){
   title='Yellow spots on houseplant leaves: mites, sunburn or leaf spot?';
   desc='Compare tiny yellow dots, pale patches facing a window and brown spots with yellow edges. Use a white paper test to check for mites before treating.';
   html=html.replace('<h1>A white paper test for pests</h1>','<h1>What causes yellow spots on houseplant leaves?</h1>');
 }else if(id==='index'){
   [title,desc]=home[i];
 }else if(featured[id]){
   [title,desc]=featured[id][i];
 }else return html;
 html=html.replace(/<title>.*?<\/title>/,()=>'<title>'+title+'</title>')
   .replace(/(<meta (?:name="twitter:title"|property="og:title") content=")[^"]+"/g,(_,start)=>start+title+'"');
 if(desc)html=html.replace(/(<meta (?:name="(?:twitter:)?description"|property="og:description") content=")[^"]+"/g,(_,start)=>start+desc+'"');
 html=html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(full,raw)=>{
   try{
     const obj=JSON.parse(raw);
     const nodes=Array.isArray(obj)?obj:Array.isArray(obj?.['@graph'])?obj['@graph']:[obj];
     let changed=false;
     for(const node of nodes){
       if(node&&node['@type']==='Article'){
         node.headline=title;
         if(desc)node.description=desc;
         changed=true;
       }
     }
     if(changed)return '<script type="application/ld+json">'+JSON.stringify(obj).replace(/</g,'\\u003c')+'</script>';
   }catch{}
   return full;
 });
 return html;
}

// Observable cues for the destination, shared across article routes.
export const cues={
'leaf-specks':['白点密集，没看到虫','Tiny dots but no visible insects','Puntini senza insetti visibili'],
'pest-article':['叶背有细网或硬壳','Webbing or raised bumps','Ragnatele sottili o scudetti'],
'fertilizer-guide':['施肥后出现白霜','Residue after feeding','Patina dopo la concimazione'],
'watering-guide':['表土干了，盆还很重','Dry surface, heavy pot','Superficie asciutta e vaso pesante'],
'pothos-rescue':['绿萝根皮一碰就脱落','Pothos roots slip out of their skin','Le radici del pothos si sfaldano'],
'lighting-guide':['靠窗一面长得更好','Growth favours the window side','La pianta cresce verso la finestra'],
'soil-crust':['盆沿结了一圈白垢','White crust on the rim','Crosta bianca sul bordo'],
'propagation-guide':['还剩健康的茎节','Healthy nodes remain','Restano nodi sani'],
'repotting-guide':['根团挤满花盆','Roots fill the pot','Le radici riempiono il vaso'],
'hydroponic-guide':['想让插条继续水养','Keeping cuttings in water','Talee da lasciare in acqua'],
'succulent-summer':['高温时多肉停止生长','Growth stalls in summer heat','Crescita ferma con il caldo'],
'water-cloudy':['换过水又变浑浊','Water turns cloudy again','L’acqua torna torbida'],
'monstera-support':['龟背竹新叶没有开背','New monstera leaves stay whole','Foglie nuove di monstera senza fori'],
'araceae-guide':['藤蔓开始向侧面倒','Vines lean sideways','Fusti che si piegano di lato'],
'travel-water':['准备离家几天','Leaving for a few days','Qualche giorno fuori casa'],
'bathroom-light':['浴室只有灯光','Bathroom with artificial light only','Bagno con sola luce artificiale'],
'succulent-collapse':['叶片突然透明发软','Leaves turn translucent and soft','Foglie traslucide e molli'],
'phalaenopsis-care':['最后一朵花已凋谢','The last bloom has faded','L’ultimo fiore è appassito'],
'fern-care-guide':['蕨叶边缘变褐','Brown edges on fern fronds','Bordi secchi sulle felci'],
'orchid-buds':['花苞没开就掉落','Buds drop before opening','Boccioli che cadono ancora chiusi'],
'article-detail':['还没买第一盆','Before buying your first plant','Prima di acquistare la prima pianta'],
'top10-plants':['想比较好养的品种','Compare beginner plants','Confronta le piante più facili']
};
