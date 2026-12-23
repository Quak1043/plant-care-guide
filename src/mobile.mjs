function previews(html,id){

  if(id==='index'&&html.includes('rel="canonical" href="https://plant-care-guide.xyz/"'))html=html.replace('<head>','<head>\n<meta name="msvalidate.01" content="F601300BF8ECAAE37373F1C8C6FFAB21" />');
  const image=html.split('<main').pop().match(/<img\b[^>]*\bsrc="(assets\/field\/[\w-]+\.webp)"[^>]*>/);
  if(!image)throw Error('Missing cover '+id);
  const attr=name=>image[0].match(new RegExp(' '+name+'="([^"]+)"'))[1];
  const canonical=html.match(/rel="canonical" href="([^"]+)"/)[1];
  const title=html.match(/<title>(.*?)<\/title>/)[1].replaceAll('"','&quot;');
  const description=html.match(/name="description" content="([^"]+)"/)[1];
  const cover=new URL(image[1],canonical).href;
  const tags={
    'og:title':title,'og:description':description,'og:url':canonical,
    'og:type':id==='index'?'website':'article','og:image':cover,
    'og:image:alt':attr('alt'),'og:image:width':attr('width'),'og:image:height':attr('height'),
    'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,
    'twitter:image':cover,'twitter:image:alt':attr('alt')
  };
  if(!html.includes('name="robots"'))tags.robots='max-image-preview:large';
  html=html.replace(/<meta (?:name|property)="([^"]+)"[^>]*>/g,(tag,k)=>Object.hasOwn(tags,k)?'':tag);
  const meta=Object.entries(tags).map(([k,v])=>'<meta '+(k.startsWith('og:')?'property':'name')+'="'+k+'" content="'+v+'">').join('\n');
  return html.replace('</head>',()=>meta+'\n</head>');
}

export function mobile(html,id,reading,t){
  if(/id="(?:plant-query|filter)"/.test(html))html=html.replace('<head>','<head><script defer src="js/list-filter.js"></script>');
  if(id==='garden')html=html.replace(/<script [^>]*src="js\/(?:garden|editions)\.js"/,'<script defer src="js/garden-store.js"></script>$&');
  if(reading||id==='index')html=previews(html,id);
  if(!/id="(?:plan|exposure)"/.test(html)){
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
  const isPlant=id.startsWith('plant-');
  const saveBtn=isPlant?'<button type="button" class="save-garden" data-plant="'+id+'" aria-pressed="false" hidden>'+t('加入我的花园','Save to garden','Salva in giardino')+'</button>':'';
  const printBtn=isPlant?'<button type="button" class="print-card" hidden>'+t('打印养护卡','Print care card','Stampa scheda')+'</button>':'';
  const saveStatus=isPlant?'<span class="save-garden-status" role="status" aria-live="polite"></span>':'';
  const sitterBox=isPlant?'<section class="sitter-card-note" aria-hidden="true"><h2>'+t('托养与浇水记录卡','Plant sitter check-off card','Scheda per chi cura la pianta')+'</h2><p>'+t('打印后贴在花盆旁或交给代养人：每次补水前先摸土掂重，记录日期与状态。','Leave beside the pot for a plant sitter: check soil and pot weight before watering and note each visit.','Lascia accanto al vaso: controlla terriccio e peso prima di bagnare e annota ogni controllo.')+'</p><div class="sitter-lines"><span>'+t('日期 / 盆土干湿 / 处理','Date / Soil check / Action','Data / Terreno / Intervento')+'</span><span></span><span></span></div></section>':'';
  const headScripts='<script defer src="js/reader.js"></script>'+(isPlant?'<script defer src="js/garden-store.js"></script><script defer src="js/garden-quick.js"></script>':'');
  let out=html.replace('</head>',headScripts+'</head>')
    .replace('</h1>','</h1><div class="read-options"><button type="button" aria-pressed="false" hidden><span aria-hidden="true">Aa</span> '+label+'</button>'+saveBtn+printBtn+saveStatus+'</div>')
    .replace(/<img [^>]*src="assets\/field\/[^>]*>/,tag=>tag.replace('loading="lazy"','fetchpriority="high"'));
  if(sitterBox)out=out.replace('</main>',sitterBox+'</main>');
  return out;
}
