import {readFileSync} from 'node:fs';
const notes=readFileSync(new URL('./data/locales/group-observations.txt',import.meta.url),'utf8').trim().split(/\r?\n/);
const comparisons=new Map();
for(let n=0;n<notes.length;n+=4){
 const slug='category-'+notes[n];
 const translations=notes.slice(n+1,n+4);
 if(comparisons.has(slug)||translations.length!==3||translations.some(note=>!note.trim()||/[<>&]/.test(note)))throw Error('Invalid comparison '+slug);
 comparisons.set(slug,translations);
}

// An editorial row pairs one observation with a specific follow-up guide.
export function checkpoint(html,{id,i,t,rows,url,name,plants,questions}){
 const row=rows.get(id);
 if(!row)return html;
 const [guide,...translations]=row;
 const text=translations[i];
 const next='<a class="next-check" href="'+url(guide)+'">'+name(guide)+' →</a>';
 const wrap=body=>'<section class="care-check" id="next-check">'+body+next+'</section>';
 if(id.startsWith('category-')){
   const group=plants.filter(p=>p.categories.includes(id.slice(9)));
   const cases=group.map(p=>'<li><a href="'+url(p.id)+'#care-case"><b>'+name(p.id)+'</b> '+questions.get(p.id)[i]+'</a></li>');
   const label=html.match(/<h1>(.*?)<\/h1>/)[1];
   const title=label+t('｜',' | ',' | ')+text;
   html=html.replace(/<title>.*?<\/title>/,'<title>'+title+'</title>')
     .replace(/(<meta (?:name="twitter:title"|property="og:title") content=")[^"]+"/g,(_,s)=>s+title+'"')
     .replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,(_,open,raw,close)=>{
       const obj=JSON.parse(raw);
       for(const entry of obj['@graph']||[])if(['WebPage','CollectionPage'].includes(entry['@type']))entry.name=title;
       return open+JSON.stringify(obj,null,2)+close;
     });
   const list='<ul>'+cases.join('')+'</ul>';
   const observation=comparisons.get(id)?.[i];
   if(!observation)throw Error('Missing comparison '+id);
   const panel=wrap('<h2>'+text+'</h2><p>'+observation+'</p>'+(cases.length>4?'<details><summary>'+t('展开植物案例','Browse plant cases','Consulta i casi')+' ('+cases.length+')</summary>'+list+'</details>':list));
   return i?html.replace('<div class="grid">',panel+'<div class="grid">'):html.replace(/(<div class="section-head">\s*)?<h2>该分类植物<\/h2>/,heading=>panel+heading);
 }
 const profile=id.startsWith('plant-');
 const heading=profile?t('下次复查时','At your next check','Al prossimo controllo'):t('动手前先确认','Before you start','Prima di iniziare');
 const examples=[];
 if(!profile){
   for(const slug of comparisons.keys()){
     const [target,...labels]=rows.get(slug);
     if(target===id)examples.push('<li><a href="'+url(slug)+'#next-check">'+labels[i]+'</a></li>');
   }
 }
 const list=examples.length?'<ul>'+examples.join('')+'</ul>':'';
 const panel=wrap('<h2>'+heading+'</h2><p>'+text+'</p>'+list);
 if(profile)return html.replace('<section class="plant-sources">',panel+'<section class="plant-sources">');
 return html.replace(/<article class="(?:guide|prose(?: quick)?)">[\s\S]*?<\/article>/,article=>{
   const anchor=article.match(/(?:<section>\s*)?<h2\b[^>]*>/)?.[0];
   return anchor?article.replace(anchor,panel+anchor):article.replace('</article>',panel+'</article>');
 });
}
