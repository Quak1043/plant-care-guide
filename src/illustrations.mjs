import {readdirSync,readFileSync} from 'node:fs';
const assets=new Set(readdirSync(new URL('../assets/field/',import.meta.url)).map(f=>f.replace(/\.webp$/,'')));
const steps=JSON.parse(readFileSync(new URL('./data/step-images.json',import.meta.url),'utf8'));
const profiles=JSON.parse(readFileSync(new URL('./data/profile-images.json',import.meta.url),'utf8'));
const lessons={
 'pothos-rescue':[
 ['pothos-rescue','深色根与浅色根并排。轻捏检查硬度，别只凭颜色剪根。','Compare dark and pale roots. Check firmness before cutting.','Confronta radici scure e chiare. Verifica la consistenza prima di tagliare.'],
 ['strand','左侧根的外皮脱落，露出细芯。检查相邻根是否也发软。','The root on the left has lost its outer layer. Check nearby roots for softness.','A sinistra si vede il filamento interno. Controlla se anche le radici vicine sono molli.'],
 ['node','找叶柄与藤茎相接的节，剪备用枝时保留这个节。','Keep the node where the leaf stalk joins the vine when taking a backup cutting.','Per una talea di riserva conserva il nodo dove il picciolo si unisce al fusto.']],
 'pothos-yellow':[
 ['pothos-yellow','一片叶子几乎全黄。先沿藤查看相邻叶片有没有一起变色。','One leaf is almost entirely yellow. Follow the vine and compare nearby leaves.','Una foglia è quasi tutta gialla. Confrontala con le foglie vicine sullo stesso tralcio.'],
 ['pattern','绿底上有不规则金色斑纹。对照旧照片，看斑纹是否一直存在。','Gold streaks on green tissue can be natural. Compare with an older photo.','Le striature dorate sul verde possono essere naturali. Confrontale con una vecchia foto.'],
 ['glass','水培出现黄叶，先透过杯壁看水是否浑浊，再检查根的硬度。','For cuttings in water, check water clarity and feel whether the roots are firm.','Per le talee in acqua controlla la limpidezza e la consistenza delle radici.']],
 'repotting-guide':[
 ['repotting-guide','托住土团，看根是否沿盆壁密集绕圈。','Support the root ball and look for dense coils of roots along the sides.','Sorreggi la zolla e cerca radici fitte avvolte lungo i bordi.'],
 ['gap','填土前先试盆，检查四周是否只留一圈薄薄的填土空间。','Try the pot before filling it. Look for a narrow gap around the root ball.','Prova il vaso prima di riempirlo. Lascia poco spazio attorno alla zolla.'],
 ['soak','需要浇水时缓慢浇匀，再分别检查原土团和外围新土的湿度。','When water is needed, pour slowly and check both the old root ball and the fresh mix.','Quando serve acqua, versa lentamente e controlla sia la zolla sia il terriccio nuovo.']]
};
export function illustrate(html,id,i,articles,name,plants){
 const plan=steps[id];
 const lesson=lessons[id],guide=articles.some(a=>a.id===id);
 const paths=Object.fromEntries([...articles,...plants].map(a=>[a.image.split("/").pop(),a.id]));
 const src=k=>'assets/field/'+k+'.webp';
 const key=k=>k==='card-monstera'?(id==='category-palm-tree'?'plant-areca-palm':'plant-monstera'):k==='cat-fern-special'?'plant-fern':assets.has(k)?k:paths[k];
 const label=['示意图','Illustration','Illustrazione'][i];
 function step(n){
  const key=n?id+'-step-'+n:id;
  if(!assets.has(key)||!plan.captions[n][i])throw Error('Missing illustration '+key+' '+i);
  return figure([key,...plan.captions[n]],n?'502 374':'374 246');
 }
 function figure(row,size='502 331',kind='field'){
  const caption=row[i+1];
  return '<figure class="'+kind+'"><img src="'+src(row[0])+'" width="'+size.split(' ')[0]+'" height="'+size.split(' ')[1]+'" loading="lazy" decoding="async" alt="'+caption+'"><figcaption><small>'+label+'</small> '+caption+'</figcaption></figure>';
 }
 const start=html.search(/<article class="(?:guide|prose(?: quick)?)">/);
 const end=html.indexOf('</article>',start);
 html=html.replace(/<picture([^>]*)>[\s\S]*?<img ([^>]*?)src="assets\/(?:encyclopedia\/)?([\w-]+?)-\d+\.jpg"([^>]*)>[\s\S]*?<\/picture>/g,(all,attrs,before,old,after,pos)=>{
  const link=html.slice(Math.max(0,pos-350),pos).match(/<a [^>]*href="(?:(?:en|it)-)?([\w-]+)\.html"[^>]*>\s*$/)?.[1];
  const lead=guide&&start>=0&&pos>start&&pos<end&&old!=='propagation-methods';
  if(lead&&plan)return step(0);
  if(lead&&lesson)return figure(lesson[0]);
  const k=lead?id:assets.has(link)?link:key(old);
  if(!assets.has(k))throw Error(id+' '+old);
  const alt=lead?name(id).replaceAll('"','&quot;'):after.match(/alt="([^"]*)"/)?.[1]||'';
  const size=k==='hero'?'1526 1014':k==='propagation-methods'?'1526 1014':lessons[k]||['cat-hydroponic','plant-gardenia','plant-areca-palm','plant-yucca','plant-water-lily','plant-pennywort','plant-tillandsia','plant-sundew','plant-moss'].includes(k)?'502 331':'374 246';
  const lazy=before.includes('loading="lazy"')||after.includes('loading="lazy"');
  const cleanBefore=before.replace(/\s*(?:loading|decoding)="[^"]*"\s*/g,' ').trim();
  const prefix=cleanBefore?cleanBefore+' ':'';
  return '<picture'+attrs+'><img '+prefix+'src="'+src(k)+'" width="'+size.replace(' ','" height="')+'" alt="'+alt+'"'+(lazy?' loading="lazy" decoding="async"':'')+'></picture>';
 });
 if(plan){
  const positions=i?['part-1','part-2']:plan.zh;
  html=html.replace(/<h2[^>]*id="([^"]+)"[^>]*>[^<]*<\/h2>[\s\S]*?(?=<h2|<\/article>)/g,(section,anchor)=>{
   let block=0;
   return section.replace(/<(p|ol|ul)>([\s\S]*?)<\/\1>|<div class="table-scroll"[^>]*>[\s\S]*?<\/div>/g,body=>{
    const location=++block===1?anchor:anchor+':'+block;
    const index=positions.indexOf(location);
    return index<0?body:body+step(index+1);
   });
  });
  if(html.split('class="field"').length!==4)throw Error('Check step placement '+id+' '+i);
 }
 if(lesson){
  if(!i)html=html.replace('</dl>','</dl>'+figure(lesson[0]));
  const anchors={'repotting-guide':['pot-size','aftercare'],'pothos-yellow':['part-1','water-glass'],'pothos-rescue':['brown-roots','no-roots']};
  anchors[id].forEach((anchor,n)=>{
   html=html.replace(new RegExp('(<h2[^>]*id="'+anchor+'">[^<]+</h2>\\s*<p>[\\s\\S]*?</p>)'),'$1'+figure(lesson[n+1]));
  });
  if(html.split('class="field"').length!==4)throw Error(id+i);
 }
 if(plants.some(p=>p.id===id)){
  const pictures=profiles[id].map((translations,n)=>{
   const key=id+'-view-'+(n+1);
   if(!assets.has(key)||!translations[i])throw Error('Missing plant detail '+key+' '+i);
   return figure([key,...translations],'502 374','field botanical');
  });
  if(i){
   const heading=i===1?'What to look for':'Cosa osservare';
   html=html.replace('</aside>','</aside><section class="botanical-pair"><h2>'+heading+'</h2>'+pictures.join('')+'</section>');
  }else{
   let n=0;
   html=html.replace(/<h2>[^<]+<\/h2>\s*<p>[\s\S]*?<\/p>/g,block=>block+(pictures[n++]||''));
  }
  if(html.split('class="field botanical"').length!==3)throw Error('Check plant figures '+id+' '+i);
 }
 return html.replace(/<meta property="og:image:(?:width|height)"[^>]*>\s*/g,'').replace(/<link rel="preload" as="image" [^>]*assets\/hero-[^>]*>/g,'<link rel="preload" as="image" href="assets/field/hero.webp">')
 .replace(/https:\/\/plant-care-guide\.xyz\/assets\/(?:encyclopedia\/)?([\w-]+?)-\d+\.jpg/g,(_,old)=>'https://plant-care-guide.xyz/'+src(assets.has(id)?id:key(old)))
 .replace('<div class="endmark">','<small class="art-note">'+['植物与养护示意图仅供对照参考，请结合实际叶片与盆土状态判断。','Botanical and care illustrations are for visual reference alongside real leaf and soil checks.','Le illustrazioni botaniche e di cura hanno scopo illustrativo; verifica sempre foglie e substrato dal vivo.'][i]+'</small><div class="endmark">');
}
