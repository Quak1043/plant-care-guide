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
  const specialCare={
   'plant-tillandsia':t('检查叶腋和支架是否积水，沥干后保持通风。','Check the leaf joints and holder for pooled water. Let both drain in open air.','Controlla se ristagna acqua tra le foglie o nel supporto. Lascia sgocciolare entrambi all’aria.'),
   'plant-lucky-bamboo':t('水养时核对瓶上标线，盖住根部，避免深浸茎段。土养先查盆心。','In water, check the marked level. Cover the roots without submerging long stretches of cane. In soil, check the root ball.','In acqua controlla il livello segnato. Copri le radici senza immergere troppo il fusto. In terra controlla la zolla.'),
   'plant-water-lily':t('检查水位标记，沿池壁缓慢补水，不要冲散种植篮内的土。','Check the basin mark. Top up gently at the edge without disturbing the planting basket.','Controlla il livello segnato. Rabbocca lungo il bordo senza smuovere il cestello.'),
   'plant-pennywort':t('检查浅盘水位和土面，缓慢补水，避免冲起泥土。','Check tray level and surface moisture. Add water gently to avoid stirring up sediment.','Controlla il livello nella vaschetta e la superficie del terreno. Rabbocca senza sollevare il fango.'),
   'plant-moss':t('检查瓶底积水和苔垫下方湿度，不要见到玻璃干了就喷水。','Check beneath the cushion and look for pooled water. Clear glass alone is no reason to mist.','Controlla sotto il cuscino e cerca ristagni. Il vetro limpido da solo non richiede nebulizzazioni.'),
   'plant-sundew':t('用主人备好的低矿物质水，保持基质湿润。不要触发捕虫夹或施肥。','Use the supplied low-mineral water. Keep the medium moist. Leave traps alone and do not fertilise.','Usa l’acqua povera di minerali preparata dal proprietario. Mantieni il substrato umido. Non stimolare le trappole e non concimare.'),
   'plant-lithops':t('换叶期间不要为了让老叶饱满而浇水，依照主人留下的生长阶段说明。','Follow the owner’s growth-stage notes. Do not water to plump up old leaves during replacement.','Segui le indicazioni sulla fase di crescita. Durante la muta non bagnare per rigonfiare le foglie vecchie.')
  }[id];
  const sitterBox=isPlant?'<section class="sitter-card-note" aria-hidden="true"><h2>'+t('托养与浇水记录卡','Plant sitter check-off card','Scheda per chi cura la pianta')+'</h2><p>'+(specialCare||t('打印后贴在花盆旁或交给代养人：每次补水前先摸土掂重，记录日期与状态。','Leave beside the pot for a plant sitter: check soil and pot weight before watering and note each visit.','Lascia accanto al vaso: controlla terriccio e peso prima di bagnare e annota ogni controllo.'))+'</p><div class="sitter-lines"><span>'+(specialCare?t('日期 / 观察 / 处理','Date / Observation / Action','Data / Osservazione / Intervento'):t('日期 / 盆土干湿 / 处理','Date / Soil check / Action','Data / Terreno / Intervento'))+'</span><span></span><span></span></div></section>':'';
  const headScripts='<script defer src="js/reader.js"></script>'+(isPlant?'<script defer src="js/garden-store.js"></script><script defer src="js/garden-quick.js"></script>':'');
  let out=html.replace('</head>',headScripts+'</head>')
    .replace('</h1>','</h1><div class="read-options"><button type="button" aria-pressed="false" hidden><span aria-hidden="true">Aa</span> '+label+'</button>'+saveBtn+printBtn+saveStatus+'</div>')
    .replace(/<img [^>]*src="assets\/field\/[^>]*>/,tag=>tag.replace('loading="lazy"','fetchpriority="high"'));
  if(sitterBox)out=out.replace('</main>',sitterBox+'</main>');
  return out;
}
