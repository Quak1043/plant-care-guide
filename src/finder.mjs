import {checks} from './visual-checks.mjs';
const features={
 'pothos-yellow':['Yellow leaves','chlorosis yellowing limp'],
 'pothos-rescue':['Root rot','mushy soggy roots rotting drainage'],
 'repotting-guide':['Repotting','rootbound pot size repot'],
 'leaf-specks':['Yellow spots','speckles mites sunburn spots'],
 'pest-article':['White spots & pests','bugs mites scale mealybugs white fuzz'],
 'watering-guide':['Watering','wilting drooping dry wet soil overwatering underwatering'],
 'lighting-guide':['Light stress','sunburn scorch light'],
};
export function finder(html,id,name){
 if(!['index','encyclopedia','articles'].includes(id))return html;
 const home=id==='index', plants=id==='encyclopedia';
 const rows=[...new Set([...Object.keys(features),...Object.keys(checks)])].map(key=>{
   const labels=checks[key]?.[2].map(c=>c[1]).join(' · ')||'Mites · Sunburn · Leaf spot';
   return [key,features[key]?.[0]||name(key),labels,features[key]?name(key)+' '+features[key][1]:''];
 });
 const picks=plants?['plant-pothos','plant-monstera','plant-snake']:home?['pothos-yellow','pothos-rescue','repotting-guide']:['leaf-specks','pest-article','watering-guide'];
 const cards=picks.map(key=>{
   const [,title,labels]=rows.find(r=>r[0]===key);
   return `<a href="en-${key}.html#${key==='leaf-specks'?'yellow-spots':'visual-check'}"><img width="74" height="62" src="assets/field/${key}.webp" alt="${name(key)}"><span><b>${title}</b><small>${labels}</small></span></a>`;
 }).join('');
 const panel=`<section class="dx" aria-label="Interactive checks">
 <div class="dx-title"><strong>Find a plant check</strong><span>50 plants · 31 guides</span></div>
 <div class="dx-controls" hidden><div class="dx-field"><input type="search" aria-label="Find a plant or symptom" placeholder="Try pothos or brown tips"><button type="button" hidden>Clear</button></div>
 <div class="dx-types" role="group" aria-label="Check type">${['All','Plants','Symptoms & care'].map((x,i)=>`<button type="button" aria-pressed="${!i}">${x}</button>`).join('')}</div></div>
 <div class="dx-status" role="status"></div><div class="dx-links">${cards}</div>
 <script type="application/json">${JSON.stringify(rows).replaceAll('<','\\u003c')}</script></section>`;
 html=html.replace('</head>','<link rel="stylesheet" href="css/finder.css"><script defer src="js/finder.js"></script></head>');
 if(home)return html.replace(/<h1>.*?<\/h1><p>.*?<\/p>/,'<h1>What’s happening<br>to your plant?</h1>'+panel)
   .replace(/(<div class="findplant-wrap">.*?<\/form><\/div><div class="hero-pills">.*?<\/div>)(.*?<\/picture><\/div>)/,'$2<div class="dx-more">$1</div>');
 return html.replace('</h1>','</h1>'+panel)
   .replace('<div class="topics">','<details class="dx-fold"><summary>Browse care topics</summary><div class="topics">')
   .replace('</div></div><label>Search this list','</div></div></details><label>Search this list')
   .replace('<label>Search by plant name','<h2>Browse all plants</h2><label>Search by plant name')
   .replace('<label>Search this list','<h2>All care guides</h2><label>Search this list');
}
