// Reader choices point to a relevant guide, including when scripts are disabled.
const paths={
 'pest-article':[
  ['leaf-specks','只有针尖白点，找不到虫体','Pinprick spots but no visible insects','Puntini senza insetti visibili'],
  ['soil-crust','白垢集中在盆沿和土面','White deposits on the rim and soil','Depositi bianchi sul bordo e sul terriccio']
 ],
 'repotting-guide':[
  ['watering-guide','换盆后外圈干、盆心湿','New soil dries while the centre stays damp','Terriccio nuovo asciutto e centro ancora umido'],
  ['pothos-rescue','脱盆发现绿萝根皮脱落','Pothos roots lose their outer layer','Le radici del pothos si sfaldano']
 ],
 'pothos-yellow':[
  ['pest-article','黄叶背面带细网','Fine webs under yellow leaves','Ragnatele sotto le foglie gialle'],
  ['water-cloudy','水养绿萝的瓶水也变浑浊','Cloudy water around the cuttings','Acqua torbida intorno alle talee']
 ],
 'pothos-rescue':[
  ['propagation-guide','只剩带节的健康茎段','Only healthy stem nodes remain','Restano solo tratti di fusto con nodi sani'],
  ['hydroponic-guide','准备把插条留在水里养','Keeping cuttings in water long term','Coltivare le talee in acqua a lungo']
 ]
};
export function checkRoutes(html,id,i,url,t){
 if(id==='articles'){
   return html.replace(/<h1>.*?<\/h1>/,'<h1>'+t('室内植物养护与问题排查','Houseplant care and troubleshooting','Cura delle piante e problemi comuni')+'</h1>');
 }
 if(!paths[id])return html;
 const prompt=t('还有这些迹象？','Seeing another sign?','Noti anche questi segnali?');
 const links=paths[id].map(([key,...labels])=>'<a href="'+url(key)+'">'+labels[i]+' →</a>').join('');
 const panel='<aside class="sign-links"><strong>'+prompt+'</strong>'+links+'</aside>';
 return html.replace(/<article class="(?:guide|prose(?: quick)?)">[\s\S]*?<\/p>/,intro=>intro+panel);
}
