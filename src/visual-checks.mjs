import {leafGuide,leafGuides} from './leaf-guides.mjs';
import {readFileSync} from 'node:fs';
export const checks = {
  'pothos-yellow': ['Which leaf looks familiar?', 'Look at the leaf, then check the pot before watering.', [
    ['limp','Soft and yellow','Is the pot heavy and the mix still wet below the surface?',
      ['Yes, still wet','Empty the saucer and hold off watering. If the vine keeps wilting in damp soil, check root firmness.','#pothos-check','Check watering and roots'],
      ['No, it feels light','Check the centre of the root ball. Dry soil at the rim alone can be misleading.','#wet-or-dry','Compare wet and dry soil']],
    ['edge','Crisp brown edges','Is the root ball dry through the middle?',
      ['Dry throughout','Water slowly in two passes and let excess drain. Check that the middle actually absorbed water.','#wet-or-dry','Check moisture again'],
      ['Still damp','Skip the extra soak. Check for a recent move near a heater or into direct sun.','#after-move','Review the new position']],
    ['patch','Pale patches','Are the patches confined to the side facing strong sun?',
      ['Only the sunny side','Filter direct sun and compare the next leaf. Existing bleached patches may stay pale.','#after-move','Review light changes'],
      ['Both sides affected','Look underneath for moving specks. Compare the pattern before treating for pests.','en-leaf-specks.html#yellow-spots','Compare spots and patches']]
  ]],
  'pothos-rescue': ['What do the roots feel like?', 'If the plant is already out of its pot, check texture as well as colour.', [
    ['firm','Tan or brown roots','Does the root hold its shape under gentle pressure?',
      ['Firm and springy','Keep it. Staining alone is a poor reason to cut. Check nearby roots for soft stretches.','#brown-roots','Compare root textures'],
      ['Soft or hollow','Keep firm sections. Use clean scissors to remove collapsed tissue and check the stem base.','#recurrence','Plan the recovery']],
    ['slip','Outer layer slips off','Are there still firm roots attached to a solid stem?',
      ['Some roots remain','Remove mushy tissue. Choose a draining pot for the remaining roots, using fresh mix.','en-repotting-guide.html#pot-fit','Size the recovery pot'],
      ['No firm roots','Check for a healthy section of vine with a node above the damage before discarding the plant.','#no-roots','Find a viable node']],
    ['node','Soft stem base','Can you find a firm node above the softened tissue?',
      ['A firm node remains','Take a cutting in sound tissue with a healthy node. Keep leaves above water while rooting.','#no-roots','Follow the cutting steps'],
      ['Only loose leaves','A leaf stalk without a stem node cannot produce a new vine. Inspect other stems before cutting again.','en-propagation-guide.html#part-1','Identify a stem node']]
  ]],
  'repotting-guide': ['Does this plant need a bigger pot?', 'For a healthy houseplant, compare root density and drying time.', [
    ['hole','One root poking out','If the root ball slides out easily, is there still loose mix around the sides?',
      ['Loose mix remains','Keep the current pot if it drains well. A single exploring root does not mean the whole pot is full.','#pot-size','Check the fit'],
      ['Mostly circling roots','Check how fast the pot dries after a full watering. Measure the widest part of the root ball before buying.','#pot-fit','Compare pot diameters']],
    ['coil','Dense circles of roots','Does the centre dry quickly even after a thorough watering?',
      ['Yes, it dries fast','Try a modest increase in pot width. Measure inside the new pot at root level.','#pot-fit','Calculate side clearance'],
      ['Centre stays wet','Check drainage and root condition first. Extra wet mix around slow-drying roots can prolong the problem.','#old-soil','Assess the old mix']],
    ['gap','Wide gap around roots','Has the root ball shrunk after damaged roots were removed?',
      ['Yes, after pruning','Measure the remaining roots. A smaller draining pot may fit better than the old one.','#pot-fit','Check the new fit'],
      ['No, roots are intact','Try a closer fit before filling a large gap. Once the size is right, subtract the root ball from the usable pot volume.','#soil-volume','Estimate fresh mix']]
  ]]
};

function sketch(kind) {
  const line = (d,stroke,width=2) => `<path d="${d}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" fill="none"/>`;
  const vine = line('M42 8Q28 24 33 45L23 71','#32664a',7);
  const roots = colour => line('M35 32Q12 37 23 54T14 70M35 33Q46 45 34 57L36 73M35 32Q60 31 56 50T65 68',colour,4);
  let art;
  if(['limp','edge','patch'].includes(kind)){
    const fill={limp:'#e6bc42',edge:'#bd752f',patch:'#427650'}[kind];
    art=line('M9 10Q23 6 30 24','#497755',4)+
      `<g transform="rotate(${kind==='limp'?22:-12} 40 40)"><path fill="${fill}" d="M25 25C3 48 41 65 64 68C66 43 62 6 36 13Q27 14 25 25Z"/>`+
      (kind==='edge'?'<path fill="#d6ce60" d="M26 26Q19 37 29 47L35 44L40 55L54 57L59 42L54 38L55 28Q42 8 26 26"/>':'')+
      (kind==='patch'?'<path fill="#ffe2a0" d="M32 20Q49 12 56 35L48 34L51 46L38 39L40 30Z"/>':'')+
      line('M23 22Q40 35 59 62M37 37L38 22M45 45L26 42M51 51L53 40','#fff3bd')+'</g>';
  } else if(kind==='node'){
    art=vine+line('M32 36Q48 16 65 24M34 34L19 28','#447b42',5)+line('M23 71L30 52','#663d2e',9)+line('M13 44L49 50','#ae5036',2)+'<circle cx="33" cy="33" r="5" fill="#a5bb53"/>';
  } else if(kind==='firm'||kind==='slip'){
    art=line('M42 8Q28 24 35 33','#32664a',7)+roots('#ae7645')+line('M22 51L11 55M55 50L68 45M41 47L49 57','#af865a');
    if(kind==='slip')art+=line('M35 33Q46 45 34 57L36 73','#f6e8be',5)+line('M35 33Q46 45 34 57L36 73','#75422b',1.5)+line('M35 33Q47 45 43 54L50 64','#633c2b',8);
  } else {
    art=line('M40 25V6M40 19L25 10M40 15L54 7','#357250',5)+
      '<path fill="#c9764d" d="M9 22H71L62 65H18Z"/><path fill="#694d39" d="M14 25H66L58 61H22Z"/>'+
      line('M9 21H71','#a65537',6)+
      (kind==='coil'?line('M40 26C8 27 21 41 46 39S67 28 43 33S13 49 43 48S65 40 42 45S20 59 45 56L55 54','#ffe2ad',3):line('M40 26Q26 34 35 45M40 26Q55 34 46 46M40 29V50','#ffe2ad',3))+
      (kind==='hole'?line('M40 49Q32 61 41 69T56 71','#d4a15b',3):kind==='gap'?line('M17 33H29M21 29L17 33L21 37M26 29L30 33L26 37M51 33H63','#fff',2):'');
  }
  return `<svg aria-hidden="true" width="72" height="72" viewBox="0 0 80 80">${art}</svg>`;
}

const rows=readFileSync(new URL('./data/visual-guides.txt', import.meta.url),'utf8').trim().split(/\r?\n/);
const destinations={
  'watering-guide':['#journal','Open watering log'],
  'lighting-guide':['#lighting-check','Check your light'],
  'pest-article':['#pest-atlas','Compare pest signs']
};
for(let n=0;n<rows.length;n+=4){
  const [id,title,hint]=rows[n].split('|');
  if(!hint || checks[id] || rows.length%4)throw Error('Invalid visual guide '+id);
  const branches=rows.slice(n+1,n+4).map((row,j)=>{
    const parts=row.split('|');
    if(parts.length!==6 || parts.some(x=>!x.trim()))throw Error('Incomplete visual check '+id);
    const [label,question,a,first,b,second]=parts;
    const special={
      'lighting-guide:2:1':['en-leaf-specks.html#yellow-spots','Compare spots'],
      'pest-article:2:1':['en-leaf-specks.html#yellow-spots','Compare spots'],
      'watering-guide:0:1':['#part-1','Check two depths']
    };
    const next=destinations[id] || [j===2?'#part-2':'#part-1',j===2?'See the next step':'Read the guide'];
    const more=special[id+':'+j+':1'] || destinations[id] || [j===2?'#guide-faq':'#guide-deep',j===2?'Common questions':'See the checklist'];
    return [j,label,question,[a,first,...next],[b,second,...more]];
  });
  checks[id]=[title,hint,branches];
}

const plantRows=readFileSync(new URL('./data/plant-checks.txt',import.meta.url),'utf8').trim().split(/\r?\n/);
const links=[['#care-case','See the care example'],['#care-deep','Review daily care'],['#plant-faq','Common questions']];
if(plantRows.length!==200)throw Error('Expected 50 plant checks');
for(let n=0;n<plantRows.length;n+=4){
  const id='plant-'+plantRows[n];
  if(Object.hasOwn(checks,id))throw Error('Duplicate '+id);
  const choices=plantRows.slice(n+1,n+4).map((row,k)=>{
    const fields=row.split('|');
    if(fields.length!==4 || fields.some(x=>!x.trim()) || /[<>&]/.test(row))throw Error('Invalid check '+id);
    const [label,question,yes,no]=fields;
    return [k,label,question,['Yes',yes,...links[k]],['No',no,...links[k]]];
  });
  checks[id]=['What do you notice?', 'Choose the closest match, then check one detail.',choices];
}

export function visualCheck(html,id,i){
  if(i!==1 || !Object.hasOwn(checks,id))return html;
  const [title,hint,choices]=checks[id];
  const photos=[...html.matchAll(/<img src="(assets\/field\/[^"]+)"[^>]*alt="([^"]+)"/g)];
  const cards=choices.map(([kind,label,question,...answers])=>{
    const photo=typeof kind==='number'?photos[kind]:null;
    if(typeof kind==='number' && !photo)throw Error('Missing guide photo '+id);
    const icon=photo?`<img class="vc-photo" src="${photo[1]}" alt="${photo[2]}" width="84" height="66" decoding="async">`:sketch(kind);
    const options=answers.map(([answer,step,href,action])=>
      `<details name="answer-${kind}"><summary>${answer}</summary><p>${step}</p><a href="${href}">${action} →</a></details>`).join('');
    return `<details class="vc-case"><summary>${icon}<span>${label}</span></summary><div><h3>${question}</h3>${options}</div></details>`;
  }).join('');
  const plant=id.startsWith('plant-');
  const marker=plant?'<a class="plant-jump"':'<aside class="guide-tldr"';
  if(!html.includes(marker))throw Error('Missing check location '+id);
  const observation=plant && html.match(/<h3 id="leaf-check">([^<]+)<\/h3>/);
  const jump=observation?`<a class="example-jump" href="#leaf-check">${observation[1]} ↓</a>`:'';
  const guide=leafGuides[id];
  const lead=guide?`<p class="vc-answer">${guide.answer}</p><a class="example-jump" href="#${guide.anchor}">${guide.jump} ↓</a>${jump}`:`<p>${hint}</p>${jump}`;
  const panel=`<section id="visual-check" aria-labelledby="vc-heading"><small>${plant?'Plant check':'Choose a picture'}</small><h2 id="vc-heading">${guide?.question||title}</h2>${lead}<div class="vc-list">${cards}</div></section>${leafGuide(id)}`;
  return html.replace('</head>','<link rel="stylesheet" href="css/visual-check.css"></head>')
    .replace(marker,panel+marker);
}
