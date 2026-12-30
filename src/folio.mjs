import {finder} from './finder.mjs';
import {readingPaths,compareGuide} from './reading-paths.mjs';
import {checkpoint} from './checkpoints.mjs';
import {checkRoutes} from './check-routes.mjs';
import {plantSearch} from './plant-search.mjs';
import {plantDepth} from './plant-depth.mjs';
import {guideDepth} from './guide-depth.mjs';
import {categoryDepth} from './category-depth.mjs';
import {caseLinks} from './case-links.mjs';
import {directory} from './directory.mjs';
import {discover} from './discovery.mjs';
import {mobile} from './mobile.mjs';
import {profileNotes} from './references.mjs';
import {toolkit} from './toolkit.mjs';
import {addTopics} from './topics.mjs';
import {addCalculators} from './calculators.mjs';
import {illustrate} from './illustrations.mjs';
import {writeEditionSearchIndexes} from './edition-search.mjs';
import {readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {visual} from './visual.mjs';

export async function publishLayout(root,built,plants,pages,categories){
 const read=async n=>(await readFile(join(root,'src/data/locales',n+'.txt'),'utf8')).trim().split(/\r?\n/).map(x=>x.split('|'));
 const local=new Map([...(await read('plants')).map(([slug,...args])=>['plant-'+slug,args]),...(await read('articles')).map(([slug,...args])=>[slug,args])]);
 const rows=new Map((await read('checkpoints')).map(([id,...data])=>[id,data]));
 const questions=new Map((await read('plant-questions')).map(([slug,...row])=>['plant-'+slug,row]));
 const labels=new Map((await read('categories')).map(([slug,en,it])=>[slug,[en,it]]));
 const groups=Array.from(labels,([slug,names])=>[slug,...names]).slice(0,6);
 const practice=JSON.parse(await readFile(join(root,'src/data/profile-practice.json'),'utf8'));
 const topics=[new Map((await readFile(join(root,'src/data/plant-practice.txt'),'utf8')).trim().split(/\r?\n/).map(line=>{
   const [slug,title]=line.split('|');
   return ['plant-'+slug,title];
 })),...[0,1].map(n=>new Map(Object.entries(practice).map(([id,p])=>[id,p.sections[0][n]])))];
 const dates=JSON.parse(await readFile(join(root,'src/data/content-dates.json'),'utf8'));
 const articles=pages.filter(x=>x.kind==='article');
 await writeEditionSearchIndexes(root,plants,articles);
 for(const item of built){
  const path=join(root,item.file);
  let html=await readFile(path,'utf8');
  const lang=html.match(/<html[^>]+lang="([^"]+)/)[1].slice(0,2);
  const i=['zh','en','it'].indexOf(lang);
  const t=(...x)=>x[i];
  const id=item.file.replace(/^(en|it)-/,'').replace('.html','').replace(/^care-(en|it)$/,'encyclopedia');
  const url=k=>!i?k+'.html':k==='encyclopedia'?'care-'+lang+'.html':lang+'-'+k+'.html';
  const name=k=>i?local.get(k)[i-1]:plants.find(p=>p.id===k)?.nameZh||articles.find(p=>p.id===k).title;
  const brand=t('绿植养护指南','Plant Care Guide','Guida alle piante');
  const guide=t('养护指南','Guides','Guide'),library=t('植物百科','Plants','Piante'),garden=t('我的花园','My garden','Il mio giardino'),toolsNav=t('工具箱','Tools','Strumenti'),petNav=t('宠物安全','Pet safety','Animali');
  const language=html.match(/<nav class="editions".*?<\/nav>/)[0].replace('lang="'+(i?lang:'zh-CN')+'"','aria-current="page" lang="'+(i?lang:'zh-CN')+'"');
  const logo=`<a class="wordmark" href="${url('index')}"><img src="assets/sprig.svg" width="38" height="42" alt="">${brand}</a>`;
  const theme=i?`<button type="button" class="theme-toggle" id="themeToggle" aria-label="${t('','Toggle dark mode','Attiva o disattiva modalità scura')}" aria-pressed="false"><svg class="icon icon--sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg><svg class="icon icon--moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg></button>`:html.match(/<button type="button" class="theme-toggle"[\s\S]*?<\/button>/)[0];
  const header=`<header class="mast"><div>${logo}<nav class="routes" aria-label="${t('主导航','Main navigation','Navigazione principale')}">${[['encyclopedia',library],['articles',guide],['tools',toolsNav],['pet-safety',petNav],['garden',garden]].map(([k,v])=>`<a href="${url(k)}"${id===k?' aria-current="page"':''}>${v}</a>`).join('')}<a href="${url('index')}#visual-check">${t('症状自查','Leaf check','Diagnosi')}</a></nav>${language}${theme}</div></header>`;
  html=html.replace(/<div style="padding:\.6rem 5%;text-align:right;font-size:\.95rem">.*?<\/div>/,'')
   .replace(i?/<header>.*?<\/header>/:/<header class="navbar">[\s\S]*?<\/header>/,header)
   .replaceAll('assets/favicon.svg','assets/sprig.svg')
   .replace('</head>','<link rel="stylesheet" href="css/folio.css"><script defer src="js/pwa.js"></script></head>');
  const photo=(src,alt,hero=false)=>{
   const widths=hero?[640,960,1368]:src.startsWith('card-')?[400,800]:[320,640];
   const set=widths.map(w=>'assets/'+src+'-'+w+'.avif '+w+'w').join(', ');
   return `<picture><source type="image/avif" srcset="${set}" sizes="${hero?'(min-width:900px) 52vw, 100vw':'(max-width:620px) 85vw, 380px'}"><img ${hero?'fetchpriority="high"':'loading="lazy"'} src="assets/${src}-${widths.at(-1)}.jpg" alt="${alt}"></picture>`;
  };
  if(id==='index'){
   const hero=t('读懂叶片，<br>养好每一盆。','Get to know<br>your plants.','Conosci le<br>tue piante.');
   const intro=t('从窗边的光线到盆里的水分，找到适合你家植物的照料方法。','From window light to soil moisture, find care advice for the plants you live with.','Dalla luce della finestra all’umidità del terreno, scopri come curare le piante di casa.');
   const search=i?`<div class="findplant-wrap"><form class="findplant" action="${url('encyclopedia')}"><input name="q" type="search" aria-label="${t('','Search plants, guides and tools','Cerca piante, guide e strumenti')}" placeholder="${t('','Search plants, guides & tools…','Cerca piante, guide e strumenti…')}"><button aria-label="${library}">→</button></form></div>`:html.match(/<div class="search">[\s\S]*?id="searchResults"><\/div>\s*<\/div>/)[0].replace(/placeholder="[^"]+"/,'placeholder="搜索植物或养护问题…"');
   const heading=(label,k,all)=>`<div class="shelf"><h2>${label}</h2><a href="${url(k)}">${all} ↗</a></div>`;
   const cards=(list,cls)=>`<div class="collection ${cls}">${list.map(([k,img,label])=>`<a href="${url(k)}">${photo(img,name(k))}<span>${label}</span><strong>${name(k)}</strong></a>`).join('')}</div>`;
   const featured=[['repotting-guide','card-repot',t('换盆','Repotting','Rinvaso')],['pothos-rescue','encyclopedia/plant-pothos',t('烂根','Root rot','Marciume radicale')],['pothos-yellow','encyclopedia/plant-pothos',t('黄叶','Yellow leaves','Foglie gialle')]];
   const picks=['monstera','pothos','phalaenopsis','snake'].map(s=>['plant-'+s,'encyclopedia/plant-'+s,plants.find(p=>p.slug===s).nameLa]);
   const extras=i?'':html.slice(html.indexOf('<section class="checker"'),html.indexOf('</main>'));
   const daily=i?'':html.match(/<div class="daily-tip reveal">[\s\S]*?<\/section>/)?.[0];
   const types=groups.map(([slug,en,it],j)=>`<a href="${url('category-'+slug)}">${t(['观叶植物','多肉植物','开花植物','大型绿植','水生植物','蕨类与特色植物'][j],en,it)}</a>`).join('');
   const heroPills=`<div class="hero-pills"><a href="${url('garden')}#sim">${t('🧪 3D 养花模拟器','🧪 3D care simulator','🧪 Simulatore 3D')}</a><a href="${url('quiz')}">${t('5 步选植测试','5-step plant quiz','Test scelta pianta')}</a><a href="${url('rooms')}">${t('按房间选植','By room','Per stanza')}</a><a href="${url('pests')}">${t('7 大虫害识别','7-pest ID','Parassiti')}</a><a href="${url('acclimate')}">${t('新株 30 天缓苗','New plant 30d','Nuova pianta')}</a><a href="${url('humidity')}">${t('湿度与 VPD','Humidity & VPD','Umidità e VPD')}</a><a href="${url('tools')}">${t('全部 54 款工具','All 54 free tools','Tutti i 54 strumenti')} →</a></div>`;
   const proofBar=`<div class="proof-bar" aria-label="${t('站点核验与特色','Editorial standards & highlights','Standard editoriali e punti di forza')}"><div class="proof-item"><strong>${t('50 种核验植物','50 verified species','50 specie verificate')}</strong><span>${t('对照大学农技推广资料编写','Cross-checked with Extension guides','Verificate su fonti orticole universitarie')}</span></div><div class="proof-item"><strong>${t('19 种猫狗安全','19 ASPCA pet-safe','19 sicure ASPCA')}</strong><span>${t('含同光照无毒替代推荐','Instant same-light non-toxic swaps','Con alternative sicure alla stessa luce')}</span></div><div class="proof-item"><strong>${t('54 款免费工具','54 free offline tools','54 strumenti gratuiti')}</strong><span>${t('免登录 · 导出 .ics、PNG 与打印单','No login · .ics, PNG & print sheets','Senza account · .ics, PNG e stampa')}</span></div><div class="proof-item"><strong>${t('中 / EN / IT 三语','Trilingual & dark mode','Trilingue e tema scuro')}</strong><span>${t('按 / 键秒搜 · 320px 移动友好','Press / to search · Offline PWA','Premi / per cercare · PWA offline')}</span></div></div>`;
   const home=`<div class="front"><div class="cover"><div class="copy"><small>${t('室内植物手册 · 50 种植物 · 54 款免费工具','Houseplant handbook · 50 species · 54 free tools','Manuale da interno · 50 specie · 54 strumenti gratuiti')}</small><h1>${hero}</h1><p>${intro}</p>${search}${heroPills}<a href="#visual-check">${t('叶子发黄或下垂？看图排查','Yellow or drooping leaves? Check symptoms','Foglie gialle o flosce? Controlla i sintomi')} →</a></div>${photo('hero',t('窗边的室内植物','Houseplants by a sunny window','Piante accanto alla finestra'),true)}</div>${proofBar}
   ${heading(t('从这三件事开始','Three essentials','Tre gesti essenziali'),'articles',guide)}
   ${cards(featured,'features')}${visual(lang)}
   ${heading(t('认识你的植物','Meet the plants','Scopri le piante'),'encyclopedia',library)}
   ${cards(picks,'species')}<div class="type-links" id="collections">${types}</div>
   <a class="gardenband" href="${url('garden')}"><strong>${garden} ↗</strong><span>${t('3D 室内房间摆花、3D 模拟养花实验室、复查记录本、.ics 提醒与托养手册。','3D sunlit room garden, 3D care simulator, recovery log, .ics reminders & printable sitter sheets.','Giardino 3D in stanza, simulatore di crescita 3D, diario recupero, .ics e scheda cure.')}</span></a>
   <div class="hub-strip"><a href="${url('garden')}#sim"><strong>${t('3D 植物养护模拟器','3D plant care simulator','Simulatore 3D di cura')} ↗</strong><span>${t('调水、光、温、湿，预测 7–90 天长势 + 6 大闯关任务','Tune water, light, heat & humidity to forecast 7–90 days + 6 missions','Regola acqua, luce e clima: previsione 7–90 giorni + 6 sfide')}</span></a><a href="${url('quiz')}"><strong>${t('5 步选植小测试','5-step plant finder quiz','Test 5 passi: quale pianta')} ↗</strong><span>${t('30 秒匹配最适合你家的 Top 3 + 4:5 PNG 分享卡','Match your top 3 from 50 species + 4:5 PNG card','Trova le 3 piante ideali tra 50 specie + scheda PNG')}</span></a><a href="${url('pests')}"><strong>${t('7 大室内害虫识别与清除矩阵','Indoor pest identifier & treatment','Identificatore parassiti da interno')} ↗</strong><span>${t('按线索识别小黑飞/红蜘蛛/粉蚧 + 3 周猫狗安全方案','Match gnats, mites, mealybugs & thrips + 3-week plan','Riconosci sciaridi, ragnetto, cocciniglia e tripidi')}</span></a><a href="${url('watering-calc')}"><strong>${t('50 种植物浇水周期计算器','50-plant watering calculator','Calcolatore annaffiature')} ↗</strong><span>${t('按花盆、材质、光照与季节算间隔 + .ics 提醒','Estimate check intervals by pot, light & season + .ics','Calcola ritmo per vaso, luce e stagione + .ics')}</span></a><a href="${url('soil-mix')}"><strong>${t('室内配土配方生成器','Potting mix recipe generator','Generatore ricette substrato')} ↗</strong><span>${t('8 套科属配方 + 按升数/杯数与湿度调比例','8 plant-group ratios in litres & cups by humidity','8 ricette substrato in litri e tazze per umidità')}</span></a><a href="${url('grow-light')}"><strong>${t('补光灯高度与时长计算器','LED grow-light calculator','Calcolatore lampada LED')} ↗</strong><span>${t('算 PPFD、安全防晒高度、每日定时与月耗电','Estimate PPFD, scorch-safe height, timer & kWh','Stima PPFD, altezza sicura, timer e kWh mensili')}</span></a><a href="${url('humidity')}"><strong>${t('湿度与 VPD 干热风险计算器','Humidity & VPD risk calculator','Calcolatore umidità e VPD')} ↗</strong><span>${t('测暖气/空调房焦边与红蜘蛛风险 + 适配植物','Check winter dry-air VPD, brown-tip risk & matches','Calcola VPD invernale, punte secche e piante adatte')}</span></a><a href="${url('repot-check')}"><strong>${t('换盆时机与安全口径打分器','Repotting readiness scorer','Verifica prontezza rinvaso')} ↗</strong><span>${t('0–100 换盆评分 + 应急烂根识别与安全加盆口径','0–100 readiness score, root-rot override & pot size','Punteggio 0–100, controllo radici e diametro vaso')}</span></a><a href="${url('vacation')}"><strong>${t('出差假期植物留守规划器','Vacation plant survival planner','Piano piante in vacanza')} ↗</strong><span>${t('算独立续航天数 + 棉绳毛细导水与 48 小时清单','Solo survival days, cotton wick & 48-hour checklist','Autonomia in viaggio, stoppino e lista 48 ore prima')}</span></a><a href="${url('pet-safety')}"><strong>${t('猫狗宠物安全自查','Cat & dog pet-safety checker','Piante sicure per cani e gatti')} ↗</strong><span>${t('50 种 ASPCA 毒性核查（19 种安全）+ 同光照替代','50 ASPCA toxicity checks (19 safe) + safe swaps','50 verifiche ASPCA (19 sicure) + alternative')}</span></a></div>
   </div>${daily?'<section class="section"><div class="container">'+daily:''}${extras}`;
   html=html.replace(/(<main[^>]*>)[\s\S]*?<\/main>/,(_,start)=>start+home+'</main>');
   if(i)html=html.replace('</head>','<script defer src="js/edition-search.js"></script></head>');
  }
  const current=articles.find(a=>a.id===id);
  if(current){
    const changed=dates[item.file];
    if(changed){
      const [y,m,d]=changed.split('-').map(Number);
      html=html.replace(/("dateModified"\s*:\s*")[^"]+"/g,(_,start)=>start+changed+'"')
        .replace(/更新于 <time datetime="[^"]+">[^<]+<\/time>/,'更新于 <time datetime="'+changed+'">'+y+'年'+m+'月'+d+'日</time>');
    }
    if(i && current.image.startsWith('card-')){
      html=html.replace(/(<article class="guide">[\s\S]*?)<picture>[\s\S]*?<\/picture>/,(_,intro)=>intro+photo(current.image,name(id)));
    }
    html=html.replace('<body','<body data-reading="true"')
      .replace(/<span class="card__tag">[^<]*<\/span>\s*<h1>/,'<h1>')
      .replace(/(<article class="prose">\s*<div[^>]*>\s*)(<picture>[\s\S]*?<\/picture>)\s*(<p>[\s\S]*?<\/p>)/,'$1$3$2');
    let toc=[];
    html=html.replace(/<article class="(?:guide|prose(?: quick)?)">[\s\S]*?<\/article>/,art=>{
      const content=art.replace(/<h2([^>]*)>([^<]+)<\/h2>/g,(_,attrs,title)=>{
       const key=attrs.match(/id="([^"]+)"/)?.[1]||'part-'+(toc.length+1);
       toc.push(`<li><a href="#${key}">${title}</a></li>`);
       return '<h2'+attrs+(attrs.includes('id="')?'':' id="'+key+'"')+'>'+title+'</h2>';
      });
      if(toc.length<2||content.includes('class="prose quick"'))return content;
      return content.replace('</p>',`</p><details class="contents"><summary>${t('文章目录','In this guide','In questa guida')}</summary><ol>${toc.join('')}</ol></details>`);
    });
  }
  if(i && id==='articles')html=html.replace(/<li><a href="([a-z]+-[^"#]+\.html)">([^<]+)<\/a><\/li>/g,(all,href,title)=>{
   const p=articles.find(x=>url(x.id)===href);
   if(i===1 && p?.id==='leaf-specks'){
     title='Yellow spots on leaves of houseplants: mites, sunburn or leaf spot?';
     href+='#yellow-spots';
    }
    return p?`<li><a class="story" href="${href}">${photo(p.image,title)}<strong>${title}</strong></a></li>`:all;
  });
  html=html.replace(/<footer( class="footer")?>/,'<footer$1><div class="endmark">'+logo+'</div>');
  if(html.match(/<h1[ >]/g)?.length!==1)throw Error(item.file);
  const plant=plants.find(p=>p.id===id);
  const link=cat=>'<a href="'+url('category-'+cat.slug)+'">'+(i?labels.get(cat.slug)[i-1]:cat.name)+'</a>';
  const subgroups=parent=>categories.filter(cat=>cat.parent===parent).map(link).join(' · ');
  if(id==='index')html=html.replace('</main>',directory({articles,plants,groups,url,name,t,subgroups})+'</main>');
  html=html.replace('<div class="endmark">'+logo,'<div class="endmark">'+logo+'<a class="directory-link" href="'+url('index')+'#directory">'+t('养护速查目录','Care directory','Indice di consultazione')+'</a>')
    .replaceAll('href="index.html','href="./');
  if(id==='encyclopedia'){
   const label=t('按植物类别浏览','Browse by plant group','Esplora per gruppo');
   const branches=categories.filter(cat=>cat.level===1).map(group=>{
    return '<li><strong>'+link(group)+'</strong><br>'+subgroups(group.id)+'</li>';
   });
   const tree='<details id="plant-groups" style="line-height:1.9;overflow-wrap:anywhere"><summary>'+label+'</summary><ul>'+branches.join('')+'</ul></details>';
   html=i?html.replace(/(<h1>[^<]+<\/h1>)<details>[\s\S]*?<\/details>/,'$1'+tree)
         :html.replace(/(<header class="page-header">[\s\S]*?)(<\/div>\s*<\/header>)/,'$1'+tree+'$2');
   if(html.split('id="plant-groups"').length!==2)throw Error('Missing plant directory '+lang);
  }
  if(i===2 && id==='encyclopedia'){
   html=html.replace('<label>Cerca in questo elenco', '<details id="casi-pratici"><summary>Foglie arrotolate, boccioli persi o foglie cadute?</summary><ul><li><a href="it-plant-peacock-calathea.html#caso">Calathea: confronta la stessa foglia di sera e al mattino</a></li><li><a href="it-plant-phalaenopsis.html#caso">Phalaenopsis: distingui i boccioli chiusi dai fiori a fine ciclo</a></li><li><a href="it-plant-fiddle.html#caso">Ficus lyrata: controlla cosa è cambiato dopo lo spostamento</a></li></ul></details>$&');
  }
  const rendered=toolkit(addCalculators(addTopics(illustrate(html,id,i,articles,name,plants),id,i,url,name,t),id,i,url,name,t),id,i,url,t);
  const page=readingPaths(discover(plant?profileNotes(rendered,plant,i):rendered,id,i),id,i,url,name,t);
  const linked=guideDepth(caseLinks(checkRoutes(page,id,i,url,t),id,i,name,url,t,topics[i]),{id,isArticle:Boolean(current),i,t,url});
  const output=mobile(compareGuide(categoryDepth(checkpoint(plantDepth(plantSearch(linked,{id,plant,plants,i,t,name,url,questions}),{plant,plants,i,t,name,url}),{id,i,t,rows,url,name,plants,questions}),{id,i,t,url}),id,i),id,plant||current,t);
  let final=finder(output,{id,i,name,plants,articles,questions});
  if(id==='garden'){
    final=final.replace('</head>','<link rel="stylesheet" href="css/garden-3d.css"><link rel="stylesheet" href="css/garden-sim.css"><script defer src="js/garden-3d.js"></script><script defer src="js/garden-sim.js"></script></head>');
  }
  if(id==='garden'||(i===1&&(id==='leaf-specks'||output.includes('class="vc-case"')))||(i!==1&&(Boolean(plant)||Boolean(current)))){
    final=final.replace('</head>','<link rel="stylesheet" href="css/recovery.css"><script defer src="js/recovery.js"></script></head>');
  }
  // Presets are client-side form state, not distinct crawlable documents.
  final=final.replace(/href="((?:(?:en|it)-)?(?:garden|soil-mix|watering-calc|diagnose|propagate|compare|rooms|acclimate|pet-safety|grow-light)\.html)\?([^"#]+)(?:#(compare|plan))?"/g,
    (_,file,params,section)=>`href="${file}#prefill?${params}${section?'&amp;section='+section:''}"`);
  await writeFile(path,final);
 }
}
