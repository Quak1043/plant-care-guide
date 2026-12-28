// Native disclosure keeps every destination available without client-side scripts.
export function directory({articles,plants,groups,url,name,t,subgroups}){
 const sections=[
  [t('叶片和根系异常','Leaf and root problems','Problemi di foglie e radici'),'pest-article leaf-specks pothos-yellow pothos-rescue snake-soft succulent-collapse soil-crust orchid-buds fiddle-leaf-fig-care calathea-care'],
  [t('选植物与日常养护','Choosing and caring for plants','Scelta e cure quotidiane'),'article-detail top10-plants watering-guide lighting-guide bathroom-light travel-water fertilizer-guide repotting-guide propagation-guide hydroponic-guide water-cloudy'],
  [t('不同植物的养法','Care by plant type','Cure per tipo di pianta'),'araceae-guide monstera-support succulent-summer cactus-guide phalaenopsis-care bulb-flower-guide large-plant-guide aquatic-plant-guide fern-care-guide air-plant-guide']
 ];
 const list=(label,ids,related='')=>'<details><summary>'+label+' ('+ids.length+')</summary>'+(related?'<p>'+related+'</p>':'')+'<ul>'+ids.map(k=>'<li><a href="'+url(k)+'">'+name(k)+'</a></li>').join('')+'</ul></details>';
 const known=new Set(sections.flatMap(([,s])=>s.split(' ')));
 if(articles.some(a=>!known.has(a.id)))throw Error('Missing guide in directory');
 const guideList=sections.map(([label,ids])=>list(label,ids.split(' '))).join('');
 const species=groups.map(([slug,en,it],j)=>list(t(['观叶植物','多肉植物','开花植物','大型绿植','水培与水生植物','蕨类与特色植物'][j],en,it),plants.filter(p=>p.categories[0]===slug).map(p=>p.id),subgroups(slug))).join('');
 return '<section id="directory" class="care-directory"><h2>'+t('养护速查目录','Care directory','Indice di consultazione')+'</h2><div><div><h3>'+t('按问题找文章','Browse guides','Guide per argomento')+'</h3>'+guideList+'</div><div><h3>'+t('按种类找植物','Browse plants','Piante per tipo')+'</h3>'+species+'</div></div></section>';
}
