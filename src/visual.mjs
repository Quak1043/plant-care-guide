import {readFileSync} from 'node:fs';
const cases=readFileSync(new URL('./data/visual-check.txt',import.meta.url),'utf8').trim().split(/\r?\n/).map(x=>x.split('|'));

function leaf(n){
 const fill=['#edc856','#649669','#43795a','#63935b'][n];
 const edge=['M32 77 Q14 39 71 15 Q90 71 32 77','M32 77 Q16 41 70 15 Q76 68 32 77','M32 77 Q7 35 71 15 Q92 61 32 77','M24 28 Q80 8 73 84 Q31 75 24 28'][n];
 const detail=['<path d="M32 77Q35 59 49 51L53 72Z" fill="#a2af46"/>','<path d="M42 25Q55 23 70 15Q73 35 68 44L57 34L56 40Z" fill="#9d512d"/>','<g fill="#f3e5a5">'+[[39,40],[52,34],[34,50],[57,54],[62,47],[42,60],[64,29],[48,44],[51,62],[38,54],[56,41],[65,51]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')+'</g>',''][n];
 return `<svg viewBox="0 0 100 100" width="86" height="86" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#eff3df"/><path d="${edge}" fill="${fill}"/>${detail}<path d="${n===3?'M16 62Q20 5 55 48L70 79':'M19 89Q43 69 67 22M42 62L37 44M42 62L60 57M55 45L51 34M55 45L67 41'}" fill="none" stroke="#30563d" stroke-width="2.3" stroke-linecap="round"/></svg>`;
}

export function visual(lang){
 const i=['zh','en','it'].indexOf(lang);
 const t=(...values)=>values[i];
 const labels=[['叶片发黄','Yellow leaves','Foglie gialle'],['叶尖干焦','Crisp tips','Punte secche'],['斑点虫迹','Specks and marks','Macchie e puntini'],['叶片下垂','Drooping leaves','Foglie flosce']];
 const prefix=i?lang+'-':'';
 const steps=labels.map((row,n)=>{
  const choices=cases.filter(x=>+x[0]===n);
  if(choices.length!==3||choices.some(x=>x.length!==8))throw Error('Missing visual check');
  return `<details class="symptom" name="sign"><summary>${leaf(n)}${row[i]}</summary><div class="answers"><strong>${t('哪种情况更接近？','What else do you notice?','Cos’altro osservi?')}</strong>
  ${choices.map(x=>`<details name="answer-${n}"><summary>${x[2+i]}</summary><p>${x[5+i]}</p><a href="${prefix+x[1]}.html">${t('查看排查步骤','See detailed steps','Vedi i passaggi')} →</a></details>`).join('')}</div></details>`;
 }).join('');
 const season=[
 ['春季 · 新芽','Spring · New shoots','Primavera · Nuovi germogli','先标记一个生长点，等新叶展开、盆土干得更快时，再调整检查间隔。','Mark one growing tip. Shorten the interval between checks as leaves expand and the pot dries faster.','Segna un germoglio. Controlla più spesso quando le foglie si aprono e il vaso asciuga più velocemente.','repotting-guide'],
 ['夏季 · 西晒','Summer · Afternoon sun','Estate · Sole pomeridiano','放下遮阳篷后，重新记录叶片受到直射的时段。热浪过后检查向阳面的干斑。','Map direct light again after lowering awnings. After hot days inspect the window side for dry patches.','Dopo aver abbassato le tende da sole registra le ore di luce diretta. Dopo il caldo cerca chiazze secche sul lato del vetro.','succulent-summer'],
 ['秋季 · 入室','Autumn · Moving indoors','Autunno · Rientro in casa','搬回室内前检查叶背和盆沿。将新搬入的盆与原有植物分开观察，用白纸检查活动虫体。','Inspect leaf backs and pot rims before bringing pots inside. Keep arrivals apart and tap leaves over white paper to spot moving insects.','Controlla il retro delle foglie e il bordo dei vasi prima del rientro. Tieni separate le piante e scuoti le foglie su carta bianca per vedere eventuali insetti.','leaf-specks'],
 ['冬季 · 暖气','Winter · Radiators','Inverno · Termosifoni','暖气开启后检查窗帘与玻璃之间的冷区，也要摸盆心。叶缘被热风吹干时，根团可能仍湿。','Check the cold pocket behind curtains after heating starts. Feel the centre of the pot before watering. A radiator can dry leaf edges while roots remain damp.','Quando parte il riscaldamento controlla la zona fredda tra tenda e vetro. Tocca il centro della zolla. Il termosifone può seccare i bordi mentre le radici sono ancora umide.','watering-guide']
 ];
 return `<section class="triage" id="visual-check"><h2>${t('看叶片，找原因','Read the leaves','Osserva le foglie')}</h2><p>${t('适用于常见土培室内植物。选图后再核对一个线索，结果仅供初步排查。','For houseplants grown in potting mix. Pick an illustration, then check a second clue. Results are provisional.','Per piante da interno in terriccio. Scegli un disegno e verifica un secondo indizio. Il risultato è indicativo.')}</p>
 <div class="signs">${steps}</div>
 <details class="seasons"><summary>${t('欧洲家庭四季养护提示','Seasonal checks for European homes','Controlli stagionali in casa in Europa')}</summary>
 ${season.map(x=>`<h3><a href="${prefix+x[6]}.html">${x[i]} ↗</a></h3><p>${x[3+i]}</p>`).join('')}</details></section>`;
}
