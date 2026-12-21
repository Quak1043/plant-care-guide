const home=[
 ['室内植物养护指南｜黄叶、烂根排查与 40 种植物图鉴','从叶片白点、黄叶或根系发软开始自查。按植物查浇水和光照需求，跟着图解检查根团、选择花盆、处理绿萝烂根。'],
 ['Houseplant care guide | Yellow leaves, root rot and repotting','Start with a leaf symptom or look up one of 40 houseplants. Compare pest damage, check roots and work out whether your plant needs water or a larger pot.'],
 ['Piante da interno | Foglie gialle, marciume radicale e rinvaso','Consulta le schede di 40 piante da appartamento. Parti dai sintomi sulle foglie, controlla le radici e valuta quando annaffiare o cambiare vaso.']
];
const featured={
 articles:[
  ['室内植物养护指南｜黄叶、烂根、虫害与换盆排查','从叶片白点、根系变软或盆土久湿开始，在 31 篇图解指南中查找处理步骤。用白纸检查叶背，或根据根团宽度计算换盆余量。'],
  ['Houseplant problems | Yellow leaves, root rot, pests and repotting','Find the right check in 31 illustrated guides. Test white specks for mites, distinguish soft roots from stained ones and measure the gap around a root ball.'],
  ['Cura delle piante in casa | Foglie gialle, parassiti e rinvaso','Scegli fra 31 guide illustrate. Controlla se i puntini sulle foglie si muovono, esamina le radici molli e misura lo spazio tra la zolla e il vaso.']
 ],
 'pest-article':[
  ['叶子有白点是红蜘蛛吗？白纸测试与介壳虫辨别','把白纸垫在叶下轻拍，看看小点会不会动。再对照叶背细网、叶柄褐壳和黏液，判断该检查红蜘蛛还是介壳虫。'],
  ['White spots on leaves? Test for spider mites and scale','Tap a leaf over white paper to look for moving specks. Compare fine webbing under leaves with raised scale on stems and check for fresh damage.'],
  ['Puntini bianchi sulle foglie? Ragnetto rosso o cocciniglia','Scuoti una foglia sopra un foglio bianco e osserva se i puntini si muovono. Confronta le ragnatele sotto le foglie con gli scudetti sui fusti.']
 ],
 'repotting-guide':[
  ['根从盆底钻出来要换盆吗？附花盆尺寸计算器','先看根团是否挤满盆，再输入根团宽度和新盆内径，算出两侧余量。了解旧土怎么处理、换盆后何时浇水。'],
  ['Roots out of the pot? When to repot and what size to choose','Check the root ball before moving up a size. Enter its width and the inside diameter of a new pot to calculate the gap on each side, then check watering needs.'],
  ['Radici fuori dai fori? Quando rinvasare e quale vaso scegliere','Controlla la zolla prima di rinvasare. Inserisci la larghezza della zolla e il diametro interno del vaso per calcolare lo spazio su ogni lato.']
 ]
};
export function discover(html,id,i){
 let title,desc;
 if(id==='index'){
   [title,desc]=home[i];
 }else if(featured[id]){
   [title,desc]=featured[id][i];
 }else return html;
 html=html.replace(/<title>.*?<\/title>/,()=>'<title>'+title+'</title>')
   .replace(/(<meta (?:name="twitter:title"|property="og:title") content=")[^"]+"/g,(_,start)=>start+title+'"');
 if(desc)html=html.replace(/(<meta (?:name="(?:twitter:)?description"|property="og:description") content=")[^"]+"/g,(_,start)=>start+desc+'"');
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
