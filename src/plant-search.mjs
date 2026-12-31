import {profileSummary} from './references.mjs';
const hubs=[
 ['室内植物百科｜50 种植物的浇水、光照与常见问题','按植物名称、学名或症状查找 50 种植物的养护方法。对照叶片、根系和新芽，判断卷叶、掉叶或不开花时先检查什么。'],
 ['Houseplant care guide | 50 plants by name or symptom','Search 50 plant profiles by common name, botanical name or symptom. Check watering and light needs, then examine causes of leaf curl, brown tips or missing blooms.'],
 ['Piante da appartamento | 50 schede di cura per nome o sintomo','Cerca tra 50 schede per nome comune, nome botanico o sintomo. Controlla luce e annaffiature e scopri cosa osservare se le foglie si arricciano o cadono.']
];
function snippet(text,i){
 const sentences=text.split(i?/(?<=[.!?])\s+/:/(?<=。)/);
 const min=i?75:45,max=i?158:84;
 let result='';
 for(const sentence of sentences){
   const next=result+(i&&result?' ':'')+sentence;
   if(result&&next.length>max){
     if(result.length<min){
       const cut=next.slice(0,max);
       result=i?cut.replace(/\s+\S*$/,'')+'…':cut.slice(0,-1)+'…';
     }
     break;
   }
   result=next;
 }
 return result;
}
function facetBar(i,t,url){
 const groups=[
   ['light',t('','Light','Luce'),[['all',t('','All','Tutte')],['low',t('','Low light','Poca luce')],['indirect',t('','Indirect','Luce diffusa')],['bright',t('','Bright','Luce intensa')]]],
   ['pet',t('','Pet safety','Animali'),[['all',t('','All','Tutte')],['safe',t('','Pet-safe','Sicure')],['caution',t('','Caution / spines','Attenzione / spine')],['toxic',t('','Toxic','Tossiche')]]],
   ['care',t('','Care','Cura'),[['all',t('','All','Tutte')],['easy',t('','Easy care','Facili')],['drought',t('','Drought-tolerant','Tollera siccità')]]],
   ['size',t('','Size','Dimensione'),[['all',t('','All','Tutte')],['compact',t('','Compact','Compatta')],['medium',t('','Medium','Media')],['floor',t('','Floor plant','Grande')]]]
 ];
 const rows=groups.map(([key,label,opts])=>'<div class="facet-group" role="group" aria-label="'+label+'"><span class="facet-label" aria-hidden="true">'+label+'</span><div class="facet-pills">'+
   opts.map(([val,text])=>'<button type="button" class="facet-pill" data-facet="'+key+'" data-value="'+val+'" aria-pressed="'+(val==='all'?'true':'false')+'">'+text+'</button>').join('')+'</div></div>').join('');
 const note=t('','Pet-safety badges follow ASPCA guidance for cats and dogs; verify exact cultivars for group entries and keep spiny or toxic plants out of reach.','Le etichette per animali seguono il riferimento ASPCA per cani e gatti; per le schede multi-genere verifica la specie esatta e tieni fuori portata piante spinose o tossiche.');
 const petLink=' <a href="'+url('pet-safety')+'">'+t('','Open pet-safety checker & safe swaps →','Apri verifica animali e alternative →')+'</a>';
 return '<section class="facet-bar" aria-label="'+t('','Filter plants','Filtra le piante')+'">'+rows+'<p class="facet-note">'+note+petLink+'</p></section>';
}
export function plantSearch(html,{id,plant,plants,i,t,name,url,questions}){
 const hub=id==='encyclopedia';
 if(!hub&&!plant)return html;
 const canonical=html.match(/rel="canonical" href="([^"]+)"/)[1];
 const library=t('植物百科','Houseplant guide','Schede delle piante');
 let [title,desc]=hubs[i];
 if(hub){
   const intro=t('输入植物名、学名或问题，例如“卷叶”','Search by plant name or problem, e.g. “roots”','Cerca per nome o problema, ad esempio “radici”');
   html=html.replace(/<h1>.*?<\/h1>/,'<h1>'+t('50 种植物养护图鉴','50 plant care profiles','50 schede per la cura delle piante')+'</h1>')
     .replace('Search this list ',intro+' ').replace('Cerca in questo elenco ',intro+' ')
     .replace('<section class="filter-section" aria-label="植物筛选">','$&<div class="container"><label class="plant-query">'+intro+'<input id="plant-query" type="search"></label></div>');
   if(i)html=html.replace('<output id="count" aria-live="polite"></output>',facetBar(i,t,url)+'$&');
   for(const p of plants){
     const question=questions.get(p.id)[i];
     if(i){
       const start=html.indexOf('<a class="tile" href="'+url(p.id)+'"');
       if(start<0)throw Error(p.id);
       const end=html.indexOf('</a>',start);
       html=html.slice(0,end)+'<span class="plant-question">'+question+'</span>'+html.slice(end);
     }else{
       html=html.replace('href="'+url(p.id)+'">'+name(p.id)+' ↗</a></h3>','$&<a class="plant-question" href="'+url(p.id)+'#care-case">'+question+'</a>');
     }
   }
 }else{
   const question=questions.get(id)[i];
   const common=name(id);
   const englishTitle={
     'plant-prayer-plant':'Prayer plant care',
     'plant-pilea':'Chinese money plant',
     'plant-jade':'Jade plant leaf care'
   }[id] || common+' care';
   title=t(common+'养护｜',englishTitle+' | ',common+' | ')+question;
   const body=html.match(/<h2 id="care-case">.*?<\/h2>\s*<p>(.*?)<\/p>/s)[1].replace(/<[^>]+>/g,'');
   const subject=['Fern','Succulent'].includes(plant.nameLa)?common:plant.nameLa;
   desc=(i===1 && profileSummary(id)) || snippet(subject+' · '+body,i);

   const target=url('encyclopedia');
   const jump='<a class="plant-jump" href="#care-case">'+question+' ↓</a>';
   html=html.replace('</h1>','</h1>'+jump);
   if(i){
     const crumbs=[ [t('首页','Home','Home'),url('index')],[library,target],[common,url(id)] ];
     const schema={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map(([name,path],n)=>({'@type':'ListItem',position:n+1,name,item:new URL(path,canonical).href}))};
     html=html.replace('<main>','<main><nav class="plant-trail" aria-label="'+t('路径','Breadcrumbs','Percorso')+'">'+crumbs.map(([label,path],n)=>n===2?label:'<a href="'+path+'">'+label+'</a>').join(' › ')+'</nav>')
       .replace('</head>','<script type="application/ld+json">'+JSON.stringify(schema)+'</script></head>');
   }
 }
 desc=desc.replaceAll('"','&quot;');
 html=html.replace(/<title>.*?<\/title>/,'<title>'+title+'</title>')
   .replace(/(<meta (?:name="twitter:title"|property="og:title") content=")[^"]+"/g,(_,s)=>s+title+'"')
   .replace(/(<meta (?:name="(?:twitter:)?description"|property="og:description") content=")[^"]+"/g,(_,s)=>s+desc+'"');
 if(!i)html=html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/,(_,data)=>{
   const graph=JSON.parse(data);
   for(const page of graph['@graph'])if(page['@type']==='WebPage'||page['@type']==='CollectionPage'){
     page.name=title;
     page.description=desc;
   }
   return '<script type="application/ld+json">\n'+JSON.stringify(graph,null,2)+'\n</script>';
 });
 return html;
}
