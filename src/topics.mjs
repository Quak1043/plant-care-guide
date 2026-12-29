const topicImages={
  "pest-article": [
    "叶腋里的白色团块",
    "White clusters in a leaf axil",
    "Ciuffi bianchi all’ascella della foglia"
  ],
  "pothos-yellow": [
    "绿萝藤上的一片黄叶",
    "A yellow leaf on a pothos vine",
    "Una foglia gialla sul tralcio di pothos"
  ],
  "pothos-rescue": [
    "深浅不同的绿萝根系",
    "Pale and dark pothos roots",
    "Radici chiare e scure di pothos"
  ],
  "repotting-guide": [
    "沿土团外侧盘绕的根",
    "Roots circling the root ball",
    "Radici avvolte attorno alla zolla"
  ],
  "watering-guide": [
    "手指检查盆土湿度",
    "A fingertip checking the potting mix",
    "Controllo del terriccio con un dito"
  ],
  "orchid-buds": [
    "尚未开放的兰花花苞",
    "Unopened orchid buds",
    "Boccioli di orchidea ancora chiusi"
  ]
};
import {cues} from './discovery.mjs';
const routes={
 "pest-article": [
  "leaf-specks",
  "plant-english-ivy"
 ],
 "leaf-specks": [
  "pest-article",
  "plant-rubber-plant"
 ],
 "soil-crust": [
  "fertilizer-guide",
  "watering-guide"
 ],
 "pothos-yellow": [
  "pothos-rescue",
  "watering-guide"
 ],
 "fiddle-leaf-fig-care": [
  "lighting-guide",
  "watering-guide"
 ],
 "fertilizer-guide": [
  "soil-crust",
  "plant-gardenia"
 ],
 "pothos-rescue": [
  "propagation-guide",
  "repotting-guide"
 ],
 "snake-soft": [
  "watering-guide",
  "repotting-guide"
 ],
 "water-cloudy": [
  "hydroponic-guide",
  "plant-lucky-bamboo"
 ],
 "succulent-collapse": [
  "succulent-summer",
  "propagation-guide"
 ],
 "hydroponic-guide": [
  "water-cloudy",
  "propagation-guide"
 ],
 "repotting-guide": [
  "watering-guide",
  "pothos-rescue"
 ],
 "large-plant-guide": [
  "repotting-guide",
  "lighting-guide"
 ],
 "propagation-guide": [
  "hydroponic-guide",
  "repotting-guide"
 ],
 "araceae-guide": [
  "monstera-support",
  "propagation-guide"
 ],
 "monstera-support": [
  "araceae-guide",
  "lighting-guide"
 ],
 "watering-guide": [
  "travel-water",
  "repotting-guide"
 ],
 "travel-water": [
  "watering-guide",
  "plant-spider"
 ],
 "fern-care-guide": [
  "bathroom-light",
  "watering-guide"
 ],
 "air-plant-guide": [
  "bathroom-light",
  "plant-tillandsia"
 ],
 "aquatic-plant-guide": [
  "plant-water-lily",
  "plant-pennywort"
 ],
 "calathea-care": [
  "soil-crust",
  "watering-guide"
 ],
 "succulent-summer": [
  "succulent-collapse",
  "lighting-guide"
 ],
 "orchid-buds": [
  "phalaenopsis-care",
  "pest-article"
 ],
 "lighting-guide": [
  "bathroom-light",
  "monstera-support"
 ],
 "bathroom-light": [
  "lighting-guide",
  "fern-care-guide"
 ],
 "bulb-flower-guide": [
  "plant-hyacinth",
  "lighting-guide"
 ],
 "phalaenopsis-care": [
  "orchid-buds",
  "plant-dendrobium"
 ],
 "cactus-guide": [
  "lighting-guide",
  "plant-golden-barrel"
 ],
 "top10-plants": [
  "article-detail",
  "lighting-guide"
 ],
 "article-detail": [
  "top10-plants",
  "pest-article"
 ]
};
const topics=[
 ['pests',['虫害','Pests','Parassiti'],
 ['叶片白点能擦掉吗？','Yellow dots or white marks?','I puntini bianchi si tolgono?'],
 ['用湿布擦一小块，等干后对比。若白点仍在，把白纸垫在叶下轻拍，观察落下的小点会不会动。','Wipe one mark. If the leaf itself is speckled, compare the pattern on both sides before treating for pests.','Pulisci una piccola zona e lasciala asciugare. Se i segni restano, picchietta la foglia su carta bianca e cerca puntini in movimento.'],
 ['pest-article','leaf-specks','soil-crust'],['english-ivy','areca-palm','parlor-palm','rubber-plant']],
 ['yellow',['黄叶','Yellow leaves','Foglie gialle'],
 ['一片老叶黄，还是整株变色？','One older leaf or several at once?','Una foglia vecchia o più foglie insieme?'],
 ['沿同一根藤找最新展开的叶。若几条藤一起黄，先提起内盆查积水，再比较盆心和外圈的湿度。','Find the newest open leaf on one vine. If several vines turn yellow together, check the outer pot for water and compare moisture at the centre and rim.','Trova la foglia più recente sul tralcio. Se ingialliscono più tralci, verifica i ristagni nel coprivaso e confronta il centro della zolla con il bordo.'],
 ['pothos-yellow','fiddle-leaf-fig-care','fertilizer-guide'],['pothos','gardenia','fiddle','evergreen','dracaena','peace-lily','heartleaf-philodendron','anthurium']],
 ['roots',['烂根','Root rot','Marciume radicale'],
 ['根变褐就要剪吗？','Do brown roots need cutting?','Bisogna tagliare le radici scure?'],
 ['轻捏一小段。结实的根先保留，若外皮滑脱、只剩细芯，再检查相邻根和茎基。水培还要查看瓶底。','Feel a short section. Keep firm roots. If the outer layer slips off, check neighbouring roots and the stem base. In water, inspect the bottom of the jar too.','Tasta un breve tratto. Conserva le radici sode. Se il rivestimento si sfila, verifica le radici vicine e la base del fusto. In acqua controlla anche il fondo del vaso.'],
 ['pothos-rescue','snake-soft','water-cloudy','succulent-collapse','hydroponic-guide'],['snake','lucky-bamboo','fortune','zz','succulent','haworthia','watermelon-peperomia','jade','string-of-pearls','string-of-hearts']],
 ['repot',['换盆','Repotting','Rinvaso'],
 ['花盆要换大多少？','How much space do the roots need?','Quanto spazio serve alle radici?'],
 ['先量根团最宽处，放入空盆试深度。刚换盆就萎蔫时，分别摸旧土和新土，避免外圈已经湿透还继续浇。','Measure the widest part of the root ball and test the depth in an empty pot. If leaves wilt after repotting, feel both the old and new mix before adding water.','Misura la larghezza massima della zolla e prova la profondità del vaso vuoto. Se le foglie si afflosciano dopo il rinvaso, controlla il vecchio e il nuovo terriccio prima di annaffiare.'],
 ['repotting-guide','large-plant-guide','propagation-guide','araceae-guide','monstera-support'],['monstera','spider','bird-of-paradise','aloe','dragon-bone','hoya','pilea']],
 ['water',['浇水','Watering','Annaffiatura'],
 ['表土干了，盆心还湿吗？','Dry surface, damp centre?','Superficie asciutta e centro umido?'],
 ['从盆边避开粗根插入竹签，取出看下段是否粘湿土。再掂盆重，与上次浇透沥干后的重量比较。','Slide a wooden skewer near the rim, avoiding large roots. Look for damp crumbs on the tip. Compare the weight with the same pot just after draining.','Infila uno stecchino vicino al bordo evitando le radici grosse. Cerca terra umida sulla punta. Confronta il peso con quello dello stesso vaso appena scolato.'],
 ['watering-guide','travel-water','fern-care-guide','air-plant-guide','aquatic-plant-guide','calathea-care','succulent-summer'],['fern','tillandsia','moss','pennywort','water-lily','peacock-calathea','pachyphytum','bear-paw','sundew','prayer-plant']],
 ['winter',['冬季养护','Winter care','Cure invernali'],
 ['暖气开了，浇水间隔要改吗？','Does heating change your watering routine?','Come regolarsi con il riscaldamento acceso?'],
 ['在暖气运行时用薄纸条检查叶旁气流，晚上拉上窗帘再看花苞是否贴冷玻璃。记下盆土变轻用了几天，按实测调整检查日期。','Hold a strip of tissue near the leaves while the heating runs. At night, close the curtains and check buds for contact with cold glass. Count the days until the pot feels lighter before planning the next check.','Avvicina una striscia di carta alle foglie con il riscaldamento acceso. La sera chiudi le tende e verifica se i boccioli toccano il vetro freddo. Conta quanti giorni impiega il vaso ad alleggerirsi prima di fissare il prossimo controllo.'],
 ['orchid-buds','lighting-guide','bathroom-light','bulb-flower-guide','phalaenopsis-care','cactus-guide','top10-plants','article-detail'],['orchid','phalaenopsis','dendrobium','hyacinth','golden-barrel','lithops','turtle-back','jasmine','yucca','christmas-cactus','cast-iron-plant']]
];

export function addTopics(html,id,i,url,name,t){
 const link=(key,label,hash='')=>'<a href="'+url(key)+hash+'">'+label+'</a>';
 const topicLink=([key,label])=>link('articles',label[i],'#topic-'+key);
 const heading=t('按问题找答案','Find help by topic','Scegli un argomento');
 if(id==='index'){
  const nav=topics.map(([key,label,,,guides])=>key==='winter'?link('articles',label[i],'#topic-winter'):link(guides[0],label[i])).join('');
  return html.replace('<div class="collection features">','<nav class="topic-nav" aria-label="'+heading+'">'+nav+'</nav><div class="collection features">');
 }
 if(id==='articles'){
  const cards=topics.map(([key,label,question,tip,guides,species])=>{
   const anchor={yellow:'#wet-or-dry',roots:'#brown-roots',repot:'#aftercare'}[key];
   const visualLabel={yellow:'Compare yellow leaves',roots:'Compare root textures',repot:'Compare root balls'}[key];
   const visual=i===1 && visualLabel?link(guides[0],visualLabel+' →','#visual-check'):'';
   const tool=key==='pests'?link('garden',t('病虫害图鉴','Pest guide','Guida ai parassiti'),'#pest-atlas'):key==='repot'?link('repotting-guide',t('计算试盆间隙','Check pot clearance','Calcola lo spazio nel vaso'),'#pot-fit'):
    ['winter','water'].includes(key)?link('garden',t('月度养护','Monthly care','Cure mensili'),'#season-plan'):link('garden',t('症状诊断','Symptom checker','Diagnosi'),'#diagnose');
   return '<section class="topic-card" id="topic-'+key+'"><img loading="lazy" width="100" height="80" src="assets/field/'+guides[0]+'.webp" alt="'+topicImages[guides[0]][i]+'"><small>'+label[i]+'</small><h3>'+question[i]+'</h3><p>'+tip[i]+'</p>'+visual+guides.slice(0,2).map((k,n)=>i===1 && k==='leaf-specks'?link(k,'Yellow spots on leaves: compare three patterns','#yellow-spots'):link(k,name(k),n?'':anchor)).join('')+'<div>'+species.slice(0,2).map(s=>link('plant-'+s,name('plant-'+s))).join(' · ')+'</div>'+tool+'</section>';
  }).join('');
  const panel='<div class="topics"><h2>'+heading+'</h2><nav class="topic-nav" aria-label="'+heading+'">'+topics.map(topicLink).join('')+'</nav><div class="topic-grid">'+cards+'</div></div>';
  return html.replace(i?/<section><h2>[\s\S]*?<\/section>(?=<label>)/:/<section class="section">\s*<div class="container prose-intro">[\s\S]*?<\/div>\s*<\/section>/,panel);
 }
 const topic=topics.find(row=>row[4].includes(id)||row[5].includes(id.replace(/^plant-/,'')));
 if(!topic)return html;
 const related=routes[id]||[];
 const title=related.length?topic[1][i]:t('更多养护问题','More care questions','Altre domande')+' · '+topic[1][i];
 const next='<nav class="topic-next" aria-label="'+heading+'"><strong>'+link('articles',title,'#topic-'+topic[0])+' ↗</strong>'+related.map(k=>{
    const cue=cues[k]?.[i]||t('查看这种植物的养护步骤','Care steps for this species','Cure per questa specie');
    return link(k,'<span>'+cue+'</span>'+name(k));
  }).join('')+'</nav>';
 if(id==='repotting-guide'){
  const labels=[t('根团最宽处','Root ball width','Larghezza della zolla'),t('花盆内径','Inside pot diameter','Diametro interno del vaso')];
  const calc='<form id="pot-fit" class="pot-fit"><h3>'+t('试盆间隙计算器','Pot clearance calculator','Spazio attorno alla zolla')+'</h3>'+labels.map((v,n)=>'<label>'+v+' (cm)<input type="number" name="'+(n?'pot':'ball')+'" min="0.1" step="0.1" required placeholder="'+(n?14:12)+'"></label>').join('')+'<button type="submit">'+t('计算','Calculate','Calcola')+'</button><output aria-live="polite"></output><small>'+t('按圆盆居中估算。还要试放深度，修根后请重新量。','Assumes a centred root ball in a round pot. Check depth and measure again after trimming.','Stima per una zolla centrata in un vaso tondo. Verifica la profondità e misura di nuovo dopo la potatura delle radici.')+'</small></form><script defer src="js/pot-fit.js"></script>';
  const fields=[
    t('土面处内径','Inside diameter at soil line','Diametro interno al livello del terriccio'),
    t('盆底内径','Inside base diameter','Diametro interno alla base'),
    t('盆底到土面高度','Base to soil line','Altezza fino al terriccio'),
    t('根团直径','Root ball diameter','Diametro della zolla'),
    t('根团高度','Root ball height','Altezza della zolla')
  ];
  const soil='<form class="pot-fit" id="soil-volume"><h3>'+t('换盆需要多少升土？','How much potting mix do I need?','Quanto terriccio serve per il rinvaso?')+'</h3><p>'+
    t('量圆盆内部，顶部留出浇水空间。按圆台形花盆减去圆柱形根团估算。空盆时根团两项填 0。','Measure inside a round pot, leaving room for watering. The estimate subtracts a cylindrical root ball from a tapered pot. For an empty pot enter 0 for both root measurements.','Misura il vaso tondo all’interno lasciando spazio per annaffiare. Dal volume del vaso a tronco di cono si sottrae la zolla cilindrica. Per un vaso vuoto inserisci 0 in entrambi i campi della zolla.')+'</p>'+
    fields.map((label,j)=>'<label>'+label+' (cm)<input name="dim'+j+'" type="number" step="0.1" min="'+(j<3?'0.1':'0')+'" max="500" required value="'+[18,12,15,10,10][j]+'"></label>').join('')+
    '<button type="submit">'+t('估算用土量','Estimate litres','Calcola i litri')+'</button><output aria-live="polite"></output><small>'+t('实际用量受根团形状和土壤沉降影响。','Root shape and settling can change the amount needed.','La forma della zolla e l’assestamento del terriccio incidono sul risultato.')+'</small><div hidden><label>'+t('复制含尺寸的链接','Copy the link with these measurements','Copia il link con queste misure')+'<input type="text" readonly></label></div></form>';
  const noScript='<noscript><p>'+t('无 JavaScript 时仍可阅读这个估算示例：内径上口 18 cm、底部 12 cm、高 15 cm 的盆，减去直径 10 cm、高 10 cm 的根团，约需 1.9 L 基质；试盆时，12 cm 根团放入 14 cm 内径盆，每侧约留 1 cm。计算表单保持可见。','Example without JavaScript: an 18 cm top, 12 cm base and 15 cm tall pot, minus a 10 cm diameter by 10 cm high root ball, needs about 1.9 L of mix. A 12 cm root ball in a 14 cm pot leaves about 1 cm on each side. The forms remain visible.','Esempio senza JavaScript: un vaso con diametro superiore di 18 cm, base di 12 cm e altezza di 15 cm, meno una zolla di 10 cm di diametro e 10 cm di altezza, richiede circa 1,9 L di substrato. Una zolla di 12 cm in un vaso da 14 cm lascia circa 1 cm per lato. I moduli restano visibili.')+'</p></noscript>';
  html=html.replace(/(<h2[^>]+id="pot-size"[^>]*>[\s\S]*?<\/figure>)/,'$1'+calc+soil+noScript);
 }
 return html.replace('</main>',next+'</main>');
}
