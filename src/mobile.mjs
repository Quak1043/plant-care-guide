export function mobile(html,id,reading,t){
  if(!/id="(?:filter|plan|dose|exposure)"/.test(html)){
    html=html.replace('<script defer src="js/editions.js"></script>','');
  }
  if(id==='index'){
    html=html.replace('<link rel="preload" as="image" href="assets/field/hero.webp">','')
      .replace(/<img [^>]*src="assets\/field\/([\w-]+)\.webp"[^>]*>/g,(tag,key)=>{
        const hero=key==='hero';
        const widths=hero?[480,768,1080]:[256];
        const candidates=widths.map(w=>'assets/mobile/'+key+'-'+w+'.webp '+w+'w');
        candidates.push('assets/field/'+key+'.webp '+tag.match(/width="(\d+)"/)[1]+'w');
        const sizes=hero?'(max-width:980px) 94vw, (max-width:1326px) 46vw, 610px':
          '(max-width:680px) '+(key.startsWith('plant-')?'43vw':'29vw')+', 340px';
        return tag.replace('<img ','<img srcset="'+candidates.join(', ')+'" sizes="'+sizes+'" ');
      });
  }
  if(id==='index'){
    const set=[480,768,1080,1526].map(w=>'assets/mobile/hero-'+w+'.avif '+w+'w').join(', ');
    const sizes=html.match(/<img srcset="assets\/mobile\/hero-[^"]+" sizes="([^"]+)"/)[1];
    const preload='<link rel="preload" as="image" type="image/avif" imagesrcset="'+set+'" imagesizes="'+sizes+'" fetchpriority="high">';
    html=html.replace('</title>','</title>'+preload)
      .replace('<picture><img srcset="assets/mobile/hero-', '<picture><source type="image/avif" srcset="'+set+'" sizes="'+sizes+'"><img srcset="assets/mobile/hero-');
  }
  if(!reading)return html;
  const label=t('大字阅读','Large text','Testo grande');
  return html.replace('</head>','<script defer src="js/reader.js"></script></head>')
    .replace('</h1>','</h1><div class="read-options"><button type="button" aria-pressed="false" hidden><span aria-hidden="true">Aa</span> '+label+'</button></div>')
    .replace(/<img [^>]*src="assets\/field\/[^>]*>/,tag=>tag.replace('loading="lazy"','fetchpriority="high"'));
}
