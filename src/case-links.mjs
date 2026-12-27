// Choose cases by the question a reader is trying to resolve.
const examples={
 'watering-guide':'snake orchid peacock-calathea turtle-back',
 'top10-plants':'pothos spider zz snake',
 'propagation-guide':'pothos pachyphytum dendrobium pilea',
 'article-detail':'parlor-palm zz orchid',
 'lighting-guide':'aloe succulent bear-paw english-ivy jade cast-iron-plant',
 'repotting-guide':'zz fortune parlor-palm',
 'fertilizer-guide':'spider gardenia',
 'pest-article':'areca-palm fiddle rubber-plant',
 'araceae-guide':'monstera pothos evergreen peace-lily heartleaf-philodendron anthurium',
 'calathea-care':'peacock-calathea prayer-plant',
 'succulent-summer':'lithops haworthia bear-paw',
 'cactus-guide':'golden-barrel dragon-bone christmas-cactus',
 'phalaenopsis-care':'phalaenopsis orchid dendrobium jasmine',
 'bulb-flower-guide':'hyacinth',
 'large-plant-guide':'yucca bird-of-paradise dracaena',
 'fiddle-leaf-fig-care':'fiddle rubber-plant',
 'hydroponic-guide':'lucky-bamboo pothos',
 'aquatic-plant-guide':'water-lily pennywort',
 'fern-care-guide':'fern',
 'air-plant-guide':'tillandsia',
 'pothos-yellow':'pothos',
 'pothos-rescue':'pothos',
 'snake-soft':'snake',
 'monstera-support':'monstera hoya',
 'succulent-collapse':'haworthia pachyphytum lithops string-of-pearls string-of-hearts',
 'orchid-buds':'phalaenopsis orchid gardenia',
 'travel-water':'snake peacock-calathea',
 'bathroom-light':'fern moss dracaena',
 'soil-crust':'spider sundew',
 'leaf-specks':'fiddle areca-palm watermelon-peperomia',
 'water-cloudy':'lucky-bamboo pennywort'
};
export function caseLinks(html,id,i,name,url,t,topics){
 const title=topics.get(id);
 if(title){
   const heading='<h2>'+title+'</h2>';
   if(!html.includes(heading))throw Error('Missing case '+id);
   return html.replace(heading,'<h2 id="care-case">'+title+'</h2>');
 }
 if(!examples[id])return html;
 const links=examples[id].split(' ').map(slug=>{
   const key='plant-'+slug;
   return '<a href="'+url(key)+'#care-case"><strong>'+name(key)+'</strong><span>'+topics.get(key)+'</span></a>';
 });
 const panel='<section class="case-links"><h2>'+t('按植物查看养护实例','Care examples by plant','Casi pratici per pianta')+'</h2>'+links.join('')+'</section>';
 return i?html.replace(/<h2>(?:Plant profiles|Schede delle piante)<\/h2><ul>.*?<\/ul>/,panel):html.replace('</article>','</article>'+panel);
}
