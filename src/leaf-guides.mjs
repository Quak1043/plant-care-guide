// Paired illustrations for the first observation in each English field case.
// Both the captions and next steps remain available without scripts or colour.
function jade(wrinkled){
 const blade=wrinkled
   ? 'M57 92 Q44 84 39 69 T30 55 Q33 47 28 39 Q31 15 57 11 Q88 9 91 37 Q87 47 89 51 Q86 62 77 66 Q72 83 57 92Z'
   : 'M57 92 C39 80 21 55 27 33 C32 7 72 1 88 25 C105 52 76 81 57 92Z';
 return `<path d="M56 104L57 83" stroke="#816441" stroke-width="9"/>
 <path d="${blade}" fill="${wrinkled?'#92ac68':'#829c60'}" stroke="#275740" stroke-width="2.6"/>
 <path d="M36 40Q38 22 54 21" fill="none" stroke="#e0e9a1" stroke-width="5" stroke-linecap="round"/>
 ${wrinkled?'<path d="M30 43Q47 42 57 54M33 59Q46 56 55 64M85 51Q69 51 65 62M74 70L64 74" stroke="#4c653a" stroke-width="3" fill="none" stroke-linecap="round"/>':'<path d="M28 42Q68 64 92 44Q86 73 57 90Q36 73 28 42" fill="#c6d39a"/><path d="M29 43Q65 62 91 45" stroke="#5b7f54" fill="none" stroke-width="2"/>'}`;
}
function maranta(flexible){
 const veins=[29,41,53,65,77].map((y,i)=>{
  const x=[13,21,24,21,14][i];
  return `<path d="M60 ${y}q-5 -9 -${x} -12 M60 ${y}q5 -9 ${x} -12"/>`;
 }).join('');
 return `<path d="M60 106V78" stroke="#52834b" stroke-width="5"/>
 <path d="M60 5C9 25 22 83 60 93C99 83 111 25 60 5" fill="#365f48" stroke="#1b4639" stroke-width="2"/>
 <path d="M60 8Q46 23 48 43L53 79L60 92L68 76L72 34Q70 19 60 8" fill="#a5bf68"/>
 <g fill="none" stroke="#ec9a82" stroke-width="2.2" stroke-linecap="round">${veins}<path d="M60 9V92"/></g>
 ${!flexible?'<path d="M60 5C94 17 102 49 83 75L83 62L77 54L84 41L77 34L78 25L67 21Z" fill="#a76535" stroke="#edbe79" stroke-width="2"/>':'<path d="M16 62Q7 46 20 29L12 31M20 29L21 38" stroke="#355947" stroke-width="2.3" fill="none"/>'}`;
}
function pilea(coin){
 const leaf=coin?'M60 7C110 9 120 86 60 89C-1 86 11 5 60 7Z':'M60 6L68 15L71 12L77 23L82 21L85 31L90 29L91 41L96 42L93 52L97 55L91 64L94 67Q80 87 60 87Q40 87 26 67L29 64L23 55L27 52L24 42L29 41L30 29L35 31L38 21L43 23L49 12L52 15Z';
 return `<path d="${leaf}" fill="${coin?'#428052':'#759d50'}" stroke="#235440" stroke-width="2.4"/>
 ${coin?'<path d="M57 49L28 34M57 49L43 15M57 49L77 14M57 49L95 37M57 49L87 70M57 49L38 79M57 49L21 55" stroke="#afd589" stroke-width="1.7" fill="none"/><circle cx="57" cy="49" r="6" fill="#d2df8d"/><path d="M57 49Q84 65 80 106" stroke="#74933b" stroke-width="5" fill="none"/>':'<path d="M60 87Q41 58 47 37L60 15L73 37Q83 60 60 87" fill="#614730"/><path d="M60 21V88M60 46L42 25M60 60L32 40M60 73L33 60M60 46L78 25M60 60L88 40M60 73L87 60" fill="none" stroke="#c6d989" stroke-width="2.6"/><path d="M60 85L66 104" stroke="#836443" stroke-width="5"/>'}`;
}

export const leafGuides={
 'plant-jade':{
  question:'Why is a jade leaf soft?',answer:'Check the stem base and the soil below the surface. A wrinkled leaf in dry mix and a glassy leaf in a heavy pot call for different care.',
  anchor:'jade-leaf',jump:'Wrinkled or translucent leaves?',title:'When do soft jade leaves need water?',
  draw:jade,
  pair:[['Wrinkled surface','Dry mix and a firm stem? Water deeply, then drain.'],['Soft, glassy tissue','Heavy pot or soft stem? Check the roots first.']],
  note:'A single leaf can mislead you. Compare the opposite leaf at the same node. If the rest of the plant is firm, look for a bruise or a cold window against that one leaf. For white specks, check whether a flat mark wipes away or cottony tufts collect in the joints.',
  link:'en-pest-article.html',action:'Check cottony clusters and scale',source:'https://hort.extension.wisc.edu/articles/jade-plant-crassula-ovata/',credit:'Wisconsin Extension · Jade plant'
 },
 'plant-prayer-plant':{
  question:'Why is my prayer plant turning brown?',answer:'Check the pattern first. For crispy brown tips on the heater side and moist soil, move the pot out of the draft. If the pot feels light, check for a dry root ball.',
  anchor:'crispy-leaves',jump:'Crispy edges or normal folding?',title:'Crispy prayer plant leaves or normal folding?',
  draw:maranta,
  pair:[['Flexible edge','The blade changes angle by morning. Check it again at the same hour.'],['Brittle margin','The tan strip stays put. Compare the side facing the heater with the sheltered side.']],
  note:'Before changing the water, lift the inner pot. If the mix is dry below the surface and the pot feels light, water evenly and drain. If the mix is moist, check for standing water and warm drafts. Record the newest leaf. A damaged edge stays brown even after conditions improve.',
  link:'en-soil-crust.html',action:'Check deposits on the pot rim',source:'https://yardandgarden.extension.iastate.edu/faq/why-does-my-houseplant-have-brown-leaf-tips-and-edges',credit:'Iowa State Extension · Brown tips and edges'
 },
 'plant-pilea':{
  question:'How much light does Pilea need?',answer:'Give a Chinese money plant bright indirect light. If the leaves by the glass bleach or curl at midday, filter the sun there first.',
  anchor:'pilea-light',jump:'Pilea ID and curling leaves',title:'Which Pilea do you have?',
  draw:pilea,
  pair:[['Pilea peperomioides','Smooth round leaf. The stalk joins the underside away from the edge.'],['Pilea involucrata','Quilted surface with a toothed edge. Check the label for this name.']],
  note:'Both are sold as friendship plants. Start with bright indirect light. For round Pilea peperomioides, look for a hard-edged patch of sun on the leaves at midday. Filter that patch if the exposed side starts to bleach. For textured Pilea involucrata, choose a warm, humid spot out of direct sun. Take stem cuttings when you want to share it.',
  check:'<h3>Why are my Chinese money plant leaves curling?</h3><p>Compare two fully opened leaves at the same height, one facing the window and one facing the room. If only the window side cups and fades in direct sun, try a sheer curtain. Photograph both leaves from the side so you can compare their curves at the same hour next week.</p><p>If both sides curl, check the top 2 cm of mix. When it starts to dry, water and let the pot drain. If it is still damp, empty the outer pot and wait. Curling alone cannot tell you whether the roots need water. Judge the change by the next leaf that opens.</p><small>Care reference · <a href="https://www.rhs.org.uk/plants/pilea">RHS · Growing Pilea</a></small>',
  link:'en-lighting-guide.html',action:'Assess light at leaf height',source:'https://plants.ces.ncsu.edu/plants/pilea-involucrata/',credit:'NC State Extension · Pilea involucrata'
 }
};

export function leafGuide(id){
 const g=leafGuides[id];
 if(!g)return '';
 const cards=g.pair.map(([label,copy],n)=>`<li><svg width="120" height="106" viewBox="0 0 120 106" aria-hidden="true">${g.draw(n===0)}</svg><strong>${label}</strong> ${copy}</li>`).join('');
 return `<section class="leaf-pair" id="${g.anchor}"><h2>${g.title}</h2><ul>${cards}</ul><p>${g.note}</p><p><a href="${g.link}">${g.action} →</a></p><small>Further reading · <a href="${g.source}">${g.credit}</a></small>${g.check||''}</section>`;
}
