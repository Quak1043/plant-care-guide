(()=>{
 const STORAGE_KEY='plant-care.sim.v1';

 // Species-group physiological parameters grounded in:
 // - Faust & Logan (2018) HortScience 53(9):1250-1257 (DLI bands)
 // - Yan & Hunt (1999) Annals of Botany 84:607-614 (cardinal temperatures)
 // - van Iersel et al. (2013) HortTechnology 23(6):735-743 (substrate VWC)
 // - Bilderback et al. (2005) HortTechnology 15(4):747-751 (AFP hypoxia threshold)
 // - Monteith & Unsworth (2013) Principles of Environmental Physics (VPD)
 const PROFILES={
   lowFoliage:{
     dliLcp:0.6,dliOptMin:2.0,dliOptMax:8.0,dliScorch:15.0,
     tMin:10,tOptMin:18,tOptMax:27,tMax:35,
     mWilt:14,mOptMin:28,mOptMax:55,mHypoxia:76,
     vpdOptMin:0.4,vpdOptMax:1.5,vpdDry:2.1,
     etRate:1.8,newLeafDays:24,
   },
   aroid:{
     dliLcp:1.1,dliOptMin:4.0,dliOptMax:12.0,dliScorch:18.0,
     tMin:13,tOptMin:20,tOptMax:28,tMax:35,
     mWilt:20,mOptMin:40,mOptMax:66,mHypoxia:80,
     vpdOptMin:0.45,vpdOptMax:1.25,vpdDry:1.8,
     etRate:2.6,newLeafDays:18,
   },
   humidFoliage:{
     dliLcp:1.0,dliOptMin:3.0,dliOptMax:9.0,dliScorch:13.5,
     tMin:15,tOptMin:20,tOptMax:27,tMax:33,
     mWilt:30,mOptMin:50,mOptMax:74,mHypoxia:85,
     vpdOptMin:0.35,vpdOptMax:0.95,vpdDry:1.35,
     etRate:3.1,newLeafDays:16,
   },
   succulent:{
     dliLcp:2.8,dliOptMin:9.0,dliOptMax:22.0,dliScorch:34.0,
     tMin:8,tOptMin:20,tOptMax:30,tMax:40,
     mWilt:6,mOptMin:16,mOptMax:38,mHypoxia:64,
     vpdOptMin:0.6,vpdOptMax:2.2,vpdDry:3.0,
     etRate:1.1,newLeafDays:28,
   },
   orchid:{
     dliLcp:1.2,dliOptMin:4.0,dliOptMax:10.0,dliScorch:15.0,
     tMin:14,tOptMin:20,tOptMax:28,tMax:34,
     mWilt:18,mOptMin:36,mOptMax:60,mHypoxia:75,
     vpdOptMin:0.45,vpdOptMax:1.2,vpdDry:1.75,
     etRate:2.0,newLeafDays:30,
   },
   aquatic:{
     dliLcp:1.5,dliOptMin:5.0,dliOptMax:14.0,dliScorch:24.0,
     tMin:14,tOptMin:20,tOptMax:29,tMax:35,
     mWilt:55,mOptMin:75,mOptMax:95,mHypoxia:101,
     vpdOptMin:0.35,vpdOptMax:1.3,vpdDry:2.0,
     etRate:3.4,newLeafDays:14,
   },
 };

 // Container & substrate aeration physics (Bilderback et al. 2005; van Iersel et al. 2013)
 const POTS={
   terracotta:{dryMul:1.28,afpBonus:6,visual:'terracotta'},
   plastic:{dryMul:1.0,afpBonus:0,visual:'ceramic'},
   nodrain:{dryMul:0.72,afpBonus:-12,visual:'slate'},
 };
 const MIXES={
   standard:{dryMul:1.0,afpBonus:0},
   chunky:{dryMul:1.18,afpBonus:8},
   gritty:{dryMul:1.35,afpBonus:12},
   dense:{dryMul:0.78,afpBonus:-10},
 };

 function profileFor(plant){
   const id=plant?.id||'';
   if(plant?.water||['plant-lucky-bamboo','plant-water-lily','plant-pennywort'].includes(id))return PROFILES.aquatic;
   if(['plant-phalaenopsis','plant-dendrobium','plant-orchid'].includes(id))return PROFILES.orchid;
   if(['plant-peacock-calathea','plant-prayer-plant','plant-fern','plant-peace-lily','plant-moss','plant-sundew','plant-anthurium'].includes(id))return PROFILES.humidFoliage;
   if(['plant-snake','plant-zz','plant-cast-iron-plant','plant-pothos','plant-parlor-palm','plant-dracaena','plant-evergreen','plant-heartleaf-philodendron'].includes(id))return PROFILES.lowFoliage;
   if(plant?.drought==='high'||['plant-aloe','plant-jade','plant-succulent','plant-echeveria','plant-pachyphytum','plant-bear-paw','plant-haworthia','plant-golden-barrel','plant-dragon-bone','plant-lithops','plant-string-of-pearls','plant-string-of-hearts','plant-christmas-cactus','plant-yucca'].includes(id))return PROFILES.succulent;
   return PROFILES.aroid;
 }

 function calcVpd(tempC,rh){
   const es=0.61078*Math.exp((17.27*tempC)/(tempC+237.3));
   return Math.max(0.05,es*(1-Math.max(10,Math.min(98,rh))/100));
 }
 function calcDli(ppfd,hours){
   return Math.max(0,ppfd*hours*0.0036);
 }
 const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));

 function simulatePlant(plant,env){
   const prof=profileFor(plant);
   const days=clamp(Math.round(Number(env.days)||30),3,90);
   const temp=clamp(Number(env.temp)||22,5,40);
   const ppfd=clamp(Number(env.ppfd)||120,10,700);
   const hours=clamp(Number(env.hours)||10,2,16);
   const rh=clamp(Number(env.rh)||50,15,95);
   const targetMoisture=clamp(Number(env.moisture)||48,5,95);
   const startHealth=clamp(Number(env.startHealth)||78,30,95);
   const potKey=Object.hasOwn(POTS,env.pot)?env.pot:'plastic';
   const mixKey=Object.hasOwn(MIXES,env.mix)?env.mix:'standard';
   const interval=clamp(Math.round(Number(env.interval)||7),2,28);
   const potCfg=POTS[potKey];
   const mixCfg=MIXES[mixKey];

   const dli=calcDli(ppfd,hours);
   const vpd=calcVpd(temp,rh);

   // 1. Thermal score (Yan & Hunt cardinal curve approximation)
   let tempScore=100;
   let coldStress=0,heatStress=0;
   if(temp<prof.tOptMin){
     const span=Math.max(3,prof.tOptMin-prof.tMin);
     coldStress=clamp((prof.tOptMin-temp)/span,0,1.6);
     tempScore=clamp(100-coldStress*68,5,100);
   }else if(temp>prof.tOptMax){
     const span=Math.max(3,prof.tMax-prof.tOptMax);
     heatStress=clamp((temp-prof.tOptMax)/span,0,1.6);
     tempScore=clamp(100-heatStress*64,8,100);
   }

   // 2. Light / Carbon balance score (Faust & Logan DLI + Q10 dark respiration penalty)
   let lightScore=100;
   let etiolation=0,scorch=0;
   const respPenalty=temp>26&&dli<prof.dliOptMin?clamp((temp-25)*3.5,0,22):0;
   if(dli<prof.dliOptMin){
     const deficit=(prof.dliOptMin-dli)/Math.max(0.8,prof.dliOptMin);
     etiolation=dli<prof.dliOptMin*0.65?clamp(deficit,0,1):0;
     lightScore=clamp(100-deficit*62-respPenalty,10,100);
   }else if(dli>prof.dliScorch){
     scorch=clamp((dli-prof.dliScorch)/Math.max(3,prof.dliScorch*0.45),0,1.4);
     lightScore=clamp(100-scorch*70,12,100);
   }else if(dli>prof.dliOptMax){
     lightScore=clamp(100-((dli-prof.dliOptMax)/(prof.dliScorch-prof.dliOptMax))*24,68,100);
   }

   // 3. Leaf microclimate VPD score (Monteith & Unsworth)
   let vpdScore=100;
   let dryAirStress=0,stagnantStress=0;
   if(vpd>prof.vpdOptMax){
     dryAirStress=clamp((vpd-prof.vpdOptMax)/Math.max(0.4,prof.vpdDry-prof.vpdOptMax),0,1.5);
     vpdScore=clamp(100-dryAirStress*60,15,100);
   }else if(vpd<prof.vpdOptMin){
     stagnantStress=clamp((prof.vpdOptMin-vpd)/Math.max(0.2,prof.vpdOptMin),0,1.2);
     vpdScore=clamp(100-stagnantStress*42,35,100);
   }

   // 4. Day-by-day coupled wet-dry sawtooth cycle with pot & substrate aeration
   let health=startHealth;
   let rotAccum=0,wiltAccum=0,growthUnits=0,newLeafDay=0;
   let moisture=targetMoisture;
   const baseEt=prof.etRate*(0.35+0.65*(vpd/0.9))*(0.55+0.45*(Math.min(dli,14)/8))*(0.65+0.35*(tempScore/100));
   const dailyEt=clamp(baseEt*potCfg.dryMul*mixCfg.dryMul,0.4,13.5);
   const hypoxiaEff=prof.mHypoxia>100?101:clamp(prof.mHypoxia+potCfg.afpBonus+mixCfg.afpBonus-(temp<16?6:0)-(dli<prof.dliLcp*1.3?5:0),48,96);

   const series=[{day:0,health:Math.round(health),moisture:Math.round(moisture)}];
   let waterScoreSum=0;

   for(let d=1;d<=days;d++){
     if(d%interval===0){
       const perched=potKey==='nodrain'&&targetMoisture>60?4:0;
       moisture=clamp(Math.max(moisture,targetMoisture)+perched,5,96);
     }else{
       moisture=clamp(moisture-dailyEt,4,96);
     }

     let dayWaterScore=100;
     if(moisture>hypoxiaEff){
       const over=(moisture-hypoxiaEff)/Math.max(8,100-hypoxiaEff);
       dayWaterScore=clamp(100-over*84,6,100);
       rotAccum+=over*(temp<16?1.45:1.0)*(vpd<0.45?1.2:1.0)*(potKey==='nodrain'?1.3:1.0);
     }else if(moisture>prof.mOptMax){
       const mild=(moisture-prof.mOptMax)/Math.max(6,hypoxiaEff-prof.mOptMax);
       dayWaterScore=clamp(100-mild*24,64,100);
       rotAccum+=mild*0.10;
     }else if(moisture<prof.mWilt){
       const dry=(prof.mWilt-moisture)/Math.max(6,prof.mWilt);
       dayWaterScore=clamp(100-dry*84,8,100);
       wiltAccum+=dry*(vpd>prof.vpdOptMax?1.35:1.0);
     }else if(moisture<prof.mOptMin){
       const mild=(prof.mOptMin-moisture)/Math.max(6,prof.mOptMin-prof.mWilt);
       dayWaterScore=clamp(100-mild*24,66,100);
       wiltAccum+=mild*0.12;
     }else{
       rotAccum=Math.max(0,rotAccum-0.28);
       wiltAccum=Math.max(0,wiltAccum-0.28);
     }
     waterScoreSum+=dayWaterScore;

     const minFactor=Math.min(dayWaterScore,lightScore,tempScore,vpdScore);
     const meanFactor=(dayWaterScore*0.36+lightScore*0.28+tempScore*0.20+vpdScore*0.16);
     const targetHealth=clamp(meanFactor*0.62+minFactor*0.38-Math.min(28,rotAccum*2.2)-Math.min(24,wiltAccum*2.0),4,100);
     const rate=targetHealth<health?0.13:0.088;
     health=clamp(health+(targetHealth-health)*rate,4,100);

     if(health>=76&&dli>=prof.dliOptMin*0.85&&temp>=prof.tOptMin-1&&rotAccum<1.5&&wiltAccum<1.5){
       growthUnits+=(health/100)*(Math.min(dli,prof.dliOptMax)/prof.dliOptMin)*0.6;
       if(!newLeafDay&&growthUnits>=prof.newLeafDays*0.55)newLeafDay=d;
     }
     series.push({day:d,health:Math.round(health),moisture:Math.round(moisture)});
   }

   const waterScore=Math.round(waterScoreSum/days);
   const finalHealth=Math.round(health);
   const rotRisk=rotAccum>=days*0.16||rotAccum>=3.2;
   const wiltRisk=wiltAccum>=days*0.18||wiltAccum>=3.2;
   const scorchRisk=scorch>=0.45;
   const etiolRisk=etiolation>=0.42&&days>=14;
   const coldRisk=coldStress>=0.55;
   const dryTipRisk=dryAirStress>=0.55;

   let visualState='stable';
   if(finalHealth<45||(rotRisk&&finalHealth<60)||(coldRisk&&finalHealth<58))visualState='critical';
   else if(scorchRisk&&finalHealth<74)visualState='scorched';
   else if(etiolRisk&&finalHealth<78)visualState='etiolated';
   else if(finalHealth<70||wiltRisk||(dryTipRisk&&finalHealth<76))visualState='stressed';
   else if(finalHealth>=82&&!rotRisk&&!wiltRisk&&!etiolRisk)visualState='thriving';

   return {
     days,temp,ppfd,hours,rh,moisture:targetMoisture,pot:potKey,mix:mixKey,interval,
     potVisual:plant?.water?'glass':potCfg.visual,
     hypoxiaLimit:Math.round(hypoxiaEff),
     dli:Number(dli.toFixed(1)),
     vpd:Number(vpd.toFixed(2)),
     dailyEt:Number(dailyEt.toFixed(1)),
     score:finalHealth,
     visualState,
     sub:{
       water:waterScore,
       light:Math.round(lightScore),
       temp:Math.round(tempScore),
       vpd:Math.round(vpdScore),
     },
     flags:{rotRisk,wiltRisk,scorchRisk,etiolRisk,coldRisk,dryTipRisk,stagnant:stagnantStress>=0.5,newLeafDay,nodrainTrap:potKey==='nodrain'&&rotRisk},
     series,
     prof,
   };
 }

 function drawScorecardPng({title,eyebrow,plantName,latin,badge,score,stateLabel,metrics,series,summary,footer,filename}){
   const canvas=document.createElement('canvas');
   canvas.width=1080;canvas.height=1350;
   const ctx=canvas.getContext('2d');
   if(!ctx)return false;

   const rr=(x,y,w,h,r)=>{
     ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);
     ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
   };
   const wrap=(txt,maxW,maxL)=>{
     const s=String(txt||'').trim();if(!s)return [];
     const sp=/\s/.test(s);const toks=sp?s.split(/\s+/):Array.from(s);const j=sp?' ':'';
     const out=[];let cur='';
     for(const tok of toks){
       const cand=cur?cur+j+tok:tok;
       if(ctx.measureText(cand).width<=maxW)cur=cand;
       else{if(cur)out.push(cur);cur=tok;if(out.length>=maxL-1)break;}
     }
     if(cur&&out.length<maxL)out.push(cur);
     return out;
   };

   // Warm botanical paper backdrop
   const bg=ctx.createLinearGradient(0,0,0,1350);
   bg.addColorStop(0,'#f6f4ea');bg.addColorStop(1,'#e6eee2');
   ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1350);

   // Top editorial green header band
   ctx.fillStyle='#194a36';rr(54,54,972,216,28);ctx.fill();
   ctx.fillStyle='#a8d5b8';ctx.font='700 26px system-ui,sans-serif';
   ctx.fillText(eyebrow,96,118);
   ctx.fillStyle='#ffffff';ctx.font='700 46px Georgia,"Noto Serif SC",serif';
   ctx.fillText(title.slice(0,34),96,184);
   ctx.fillStyle='#d8eadc';ctx.font='600 26px system-ui,sans-serif';
   ctx.fillText(badge,96,232);

   // Main white hero score card
   ctx.fillStyle='#ffffff';rr(54,296,972,226,28);ctx.fill();
   ctx.strokeStyle='#cfdacc';ctx.lineWidth=3;ctx.stroke();

   // Score circle
   const passedColor=score>=82?'#227a52':score>=62?'#c7811c':'#be4330';
   ctx.fillStyle=passedColor;ctx.beginPath();ctx.arc(870,409,84,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#ffffff';ctx.textAlign='center';
   ctx.font='800 54px system-ui,sans-serif';ctx.fillText(String(score),870,418);
   ctx.font='600 22px system-ui,sans-serif';ctx.fillText('/ 100',870,454);
   ctx.textAlign='left';

   ctx.fillStyle='#153b2d';ctx.font='700 48px Georgia,"Noto Serif SC",serif';
   ctx.fillText(plantName,96,374);
   if(latin){
     ctx.fillStyle='#556f61';ctx.font='italic 26px Georgia,serif';
     ctx.fillText(latin,96,416);
   }
   ctx.fillStyle=passedColor;ctx.font='700 30px system-ui,sans-serif';
   ctx.fillText(stateLabel,96,474);

   // 2x3 Scientific Parameters Grid
   const cw=472,ch=104,gx=28,gy=20;
   metrics.slice(0,6).forEach(([k,v],idx)=>{
     const col=idx%2,row=Math.floor(idx/2);
     const x=54+col*(cw+gx),y=548+row*(ch+gy);
     ctx.fillStyle='#ffffff';rr(x,y,cw,ch,20);ctx.fill();
     ctx.strokeStyle='#d3ded0';ctx.lineWidth=2;ctx.stroke();
     ctx.fillStyle='#556f61';ctx.font='600 22px system-ui,sans-serif';
     ctx.fillText(k,x+24,y+40);
     ctx.fillStyle='#153b2d';ctx.font='700 29px system-ui,sans-serif';
     ctx.fillText(String(v).slice(0,26),x+24,y+82);
   });

   // Embedded Health & Sawtooth Moisture Trajectory Sparkline
   const cy=924,cwFull=972,chFull=212;
   ctx.fillStyle='#ffffff';rr(54,cy,cwFull,chFull,24);ctx.fill();
   ctx.strokeStyle='#d3ded0';ctx.lineWidth=2;ctx.stroke();
   const maxD=Math.max(1,series.at(-1).day);
   const px0=102,px1=984,py0=cy+34,py1=cy+chFull-44;
   const xOf=d=>px0+(d/maxD)*(px1-px0);
   const yOf=v=>py1-(clamp(v,0,100)/100)*(py1-py0);
   ctx.strokeStyle='#e3ebe0';ctx.lineWidth=2;
   for(const g of [0,50,100]){
     const yg=yOf(g);ctx.beginPath();ctx.moveTo(px0,yg);ctx.lineTo(px1,yg);ctx.stroke();
   }
   // Moisture dashed blue sawtooth
   ctx.save();ctx.strokeStyle='#4a8db7';ctx.lineWidth=4;ctx.setLineDash([10,8]);ctx.beginPath();
   series.forEach((s,i)=>{const x=xOf(s.day),y=yOf(s.moisture);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);});
   ctx.stroke();ctx.restore();
   // Health bold green line
   ctx.strokeStyle='#227a52';ctx.lineWidth=6;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
   series.forEach((s,i)=>{const x=xOf(s.day),y=yOf(s.health);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y);});
   ctx.stroke();
   ctx.fillStyle='#556f61';ctx.font='600 20px system-ui,sans-serif';
   ctx.fillText('Day 0',px0,cy+chFull-14);
   ctx.textAlign='right';ctx.fillText(`Day ${maxD}`,px1,cy+chFull-14);ctx.textAlign='left';

   // Summary + Footer
   ctx.fillStyle='#1f4736';ctx.font='500 24px system-ui,sans-serif';
   wrap(summary,972,3).forEach((ln,i)=>ctx.fillText(ln,54,1184+i*34));

   ctx.fillStyle='#556f61';ctx.font='600 22px system-ui,sans-serif';
   ctx.fillText(footer,54,1306);

   canvas.toBlob(blob=>{
     if(!blob)return;
     const a=document.createElement('a');
     a.href=URL.createObjectURL(blob);
     a.download=filename;
     a.click();
     setTimeout(()=>URL.revokeObjectURL(a.href),30000);
   },'image/png');
   return true;
 }

 function init(){
   const stage=window.garden3dStage;
   if(!stage)return;
   const {simSide,simMount,catalog,lang,renderSimStage}=stage;

   const T=lang==='zh'?{
     heading:'3D 植物养护挑战与预测实验室',
     starsFmt:(n,tot)=>`★ 已通关 ${n}/${tot}`,
     missionLbl:'选择挑战任务（或自由实验）',
     plantLbl:'选择模拟植物（全站 50 种任选）',
     potLbl:'花盆材质',
     mixLbl:'配土透气结构',
     pots:[['terracotta','红陶透气盆（快干 +6% 含氧）'],['plastic','塑料 / 釉面盆（标准）'],['nodrain','无底孔套盆（易闷根 -12%）']],
     mixes:[['standard','通用营养土（标准）'],['chunky','粗颗粒 / 树皮土（+8% 透气）'],['gritty','多肉矿石颗粒土（+12% 透气）'],['dense','板结泥炭老土（-10% 闷根）']],
     potShort:{terracotta:'红陶透气盆',plastic:'塑料/釉面盆',nodrain:'无孔套盆'},
     mixShort:{standard:'通用营养土',chunky:'粗颗粒透气土',gritty:'多肉颗粒土',dense:'板结老土'},
     moistLbl:'每次浇透目标含水量 (VWC)',
     intervalLbl:'浇水间隔（形成干湿锯齿循环）',
     everyFmt:d=>`每 ${d} 天浇一次`,
     tempLbl:'室内温度',
     lightLbl:'光照强度 (PPFD)',
     hoursLbl:'每日受光时长',
     rhLbl:'空气相对湿度 (RH)',
     daysLbl:'预测时长',
     dayUnit:'天',
     playBtn:'▶ 播放生长快进',
     stopBtn:'■ 停止播放',
     resetBtn:'恢复任务初始环境',
     pngBtn:'🖼️ 导出 4:5 成绩卡 (.png)',
     shareBtn:'🔗 复制实验链接',
     saveGardenBtn:'🏡 保存方案到我的花园',
     copiedMsg:'已复制实验链接，打开可复现完全一致的 3D 模拟参数！',
     pngMsg:'已生成并下载 4:5 成绩分享卡 (.png)',
     savedGardenMsg:(n,d)=>`已将「${n}」与本套养护参数存入我的 3D 花园（下次检查 ${d}）`,
     loadedFromRoom:n=>`已从你的 3D 房间载入「${n}」，拖动滑块即可模拟未来 30 天长势！`,
     lightBands:v=>v<50?'暗弱北窗':v<130?'柔和散射光':v<260?'明亮散射光':v<450?'半日直射窗':'强晒南窗',
     mBands:v=>v<20?'极干':v<40?'偏干微潮':v<68?'润而不涝':v<82?'偏湿':'积水缺氧',
     passBadge:'🏆 任务通关！',
     failBadge:'⚠ 暂未达到通关目标',
     freeBadge:'🧪 自由模拟预测结果',
     cardEyebrow:'PLANT CARE GUIDE · 3D 植物养护实验室',
     cardFooter:'plant-care-guide.xyz/garden.html#sim · 基于 6 篇园艺与植物生理文献',
     stateNames:{thriving:'长势旺盛 · 抽新叶',stable:'状态平稳 · 缓慢生长',etiolated:'光照不足 · 徒长风险',stressed:'轻中度胁迫 · 需调环境',scorched:'强光灼伤 · 叶片焦斑',critical:'高危预警 · 烂根/冻伤风险'},
     kpis:['每日光积分 (DLI)','饱和水汽压差 (VPD)','日均蒸散失水','预测新叶节点'],
     kpiUnits:['mol/m²/d','kPa','%/天'],
     noNewLeaf:'暂缓抽新叶',
     newLeafFmt:d=>`约第 ${d} 天抽新叶`,
     chartTitle:'生长健康度与干湿循环含水量预测曲线',
     legHealth:'健康度 (0–100)',
     legMoist:'盆土干湿循环含水量 (%)',
     subTitle:'四大生理因子评分（含盆器/配土通气修正）',
     subNames:['根区含氧与水分','光合碳平衡 (DLI)','温度适宜度','叶面微气候 (VPD)'],
     symTitle:'预测可见症状与调优建议',
     mileTitle:'关键时间节点预测',
     mileDay:d=>`第 ${d} 天`,
     refsTitle:'模型方程与同行评审参考文献（点击展开）',
     goalPrefix:'通关目标：',
     sym:{
       rot:'根区长期超通气孔隙上限（Bilderback 2005），缺氧易诱发腐霉/疫霉烂根与底叶发黄。建议拉长浇水间隔、下调含水量至 35–60%，或换成红陶盆 + 粗颗粒透气土。',
       nodrain:'无底孔套盆会形成悬停积水层，使根区缺氧阈值骤降 12%——建议立刻更换带底孔红陶盆或塑料盆！',
       wilt:'两次浇水间隔间盆土掉入萎蔫区（van Iersel 2013），叶片出现失水下垂、干瘪起皱。建议缩短浇水间隔或提高浇透目标含水量。',
       scorch:'日累计光积分 DLI 超过耐受上限（Faust & Logan 2018），强光引发光抑制与晒斑焦边。建议拉远窗距或加一层薄纱帘。',
       etiol:'日累计光积分低于该种最优区间且持续超过 14 天，新叶变小、节间距拉长（徒长）。建议移近明亮窗边或补光灯延长至 10–12 小时。',
       cold:'温度低于热带植物冷害阈值（Yan & Hunt 1999），根系吸水受阻且低温叠高湿极易黑腐。建议远离冷窗风口并保持 18–26 °C。',
       dryTip:'叶面水汽压差 VPD 偏高（Monteith & Unsworth 2013），蒸腾过猛易致叶尖干焦并诱发红蜘蛛。建议远离暖气或把湿度提升至 50–65%。',
       stagnant:'VPD 极低且蒸腾缓慢，盆土久湿不干易生小黑飞与灰霉。建议增强空气流动并延长浇水间隔。',
       newLeaf:d=>`水、光、温、湿与根区通气均处于理想稳态，光合碳盈余充足，预计在第 ${d} 天左右萌发健康新叶或新芽！`,
       steady:'整体生理指标平稳，可微调浇水周期、光照 DLI 或换粗颗粒配土以进一步加速抽新叶。',
     },
     missions:[
       {id:'free',name:'🧪 自由实验室（50 种植物任选）',plantId:'plant-monstera',room:'living',desc:'任选全站 50 种植物，自由搭配花盆材质、配土结构、浇水间隔、温湿度与光照，模拟 7–90 天真实干湿循环与生理状态。',goal:'自由探索无通关限制',init:{moisture:56,temp:23,ppfd:160,hours:10,rh:55,days:30,pot:'terracotta',mix:'chunky',interval:7,startHealth:80},check:null},
       {id:'m1',name:'🌱 任务 1：30 天养出龟背竹健康新叶',plantId:'plant-monstera',room:'living',desc:'你刚把一盆龟背竹搬进偏暗又浇得太湿的客厅角落，请调好光、温、水（也可换透气红陶盆/粗颗粒土），让它在 30 天内顺利抽出健康新叶！',goal:'第 30 天健康度 ≥ 84、0 烂根/0 徒长，且成功触发抽新叶',init:{moisture:84,temp:17,ppfd:35,hours:7,rh:45,days:30,pot:'plastic',mix:'standard',interval:4,startHealth:68},check:r=>r.days>=30&&r.score>=84&&!r.flags.rotRisk&&!r.flags.etiolRisk&&r.flags.newLeafDay>0},
       {id:'m2',name:'🚑 任务 2：14 天抢救积水烂根绿萝',plantId:'plant-pothos',room:'bedroom',desc:'这盆绿萝每 3 天就浇透导致盆土含水量高达 90%、室温偏冷，叶子已经发软发黄。请在 14 天内把它从烂根边缘救回来！',goal:'第 14 天健康度 ≥ 78 且消除根区缺氧风险',init:{moisture:90,temp:14,ppfd:30,hours:6,rh:72,days:14,pot:'plastic',mix:'standard',interval:3,startHealth:52},check:r=>r.days>=14&&r.score>=78&&!r.flags.rotRisk},
       {id:'m3',name:'☀️ 任务 3：60 天防徒长养成紧凑玉树',plantId:'plant-jade',room:'balcony',desc:'多肉玉树在阴暗窗台越长越瘦长还差点烂茎。试试红陶盆 + 多肉颗粒土 + 拉长浇水间隔的高光干湿循环，稳稳熬过 60 天！',goal:'第 60 天健康度 ≥ 85、0 徒长且 0 烂根',init:{moisture:76,temp:19,ppfd:55,hours:7,rh:62,days:60,pot:'plastic',mix:'dense',interval:5,startHealth:66},check:r=>r.days>=60&&r.score>=85&&!r.flags.etiolRisk&&!r.flags.rotRisk},
       {id:'m4',name:'❄️ 任务 4：暖气房 30 天保住孔雀竹芋不焦边',plantId:'plant-peacock-calathea',room:'bedroom',desc:'冬天暖气开到 27 °C、空气湿度跌到 24%，孔雀竹芋叶缘疯狂焦卷！请调控微气候 VPD、光照与保湿盆器，保住 30 天翠绿状态。',goal:'第 30 天健康度 ≥ 82、0 焦边/0 晒伤',init:{moisture:24,temp:27,ppfd:290,hours:10,rh:24,days:30,pot:'terracotta',mix:'gritty',interval:10,startHealth:62},check:r=>r.days>=30&&r.score>=82&&!r.flags.dryTipRisk&&!r.flags.scorchRisk&&!r.flags.wiltRisk},
       {id:'m5',name:'🌸 任务 5：45 天稳住蝴蝶兰不掉蕾',plantId:'plant-phalaenopsis',room:'office',desc:'刚买回的蝴蝶兰放在无底孔套盆里、被冷风直吹又闷湿，花苞摇摇欲坠。换透气盆器与树皮土，调出兰花最稳的温湿节律！',goal:'第 45 天健康度 ≥ 84、0 冷害且 0 烂根',init:{moisture:82,temp:12,ppfd:35,hours:6,rh:32,days:45,pot:'nodrain',mix:'dense',interval:4,startHealth:64},check:r=>r.days>=45&&r.score>=84&&!r.flags.coldRisk&&!r.flags.rotRisk&&!r.flags.dryTipRisk},
       {id:'m6',name:'🏢 任务 6：暗北窗工位 30 天养活耐阴一叶兰',plantId:'plant-cast-iron-plant',room:'office',desc:'北窗办公桌自然光有限（PPFD 仅约 50–90），新手最常犯的错就是光弱还频繁浇水！试试怎么让耐阴无毒的一叶兰稳健生长。',goal:'在 PPFD ≤ 110 的弱光条件下，第 30 天健康度 ≥ 82 且 0 烂根',init:{moisture:82,temp:21,ppfd:70,hours:8,rh:45,days:30,pot:'plastic',mix:'dense',interval:4,startHealth:70},check:r=>r.days>=30&&r.ppfd<=110&&r.score>=82&&!r.flags.rotRisk},
     ],
     refs:[
       'Faust, J. E. & Logan, J. (2018). Daily Light Integral: A Research Review and High-Resolution Maps of the United States. HortScience, 53(9), 1250–1257.（每日光积分 DLI 公式与观叶/多肉光需区间）',
       'Monteith, J. L. & Unsworth, M. H. (2013). Principles of Environmental Physics (4th ed., Academic Press) / Tetens 方程.（饱和水汽压差 VPD 与叶片蒸腾胁迫模型）',
       'van Iersel, M. W., Chappell, M., & Lea-Cox, J. D. (2013). Sensors for Improved Efficiency of Irrigation in Greenhouse and Nursery Production. HortTechnology, 23(6), 735–743.（基质体积含水量 VWC 干湿循环与萎蔫阈值）',
       'Bilderback, T. E. et al. (2005). Healthy Substrates Need Physicals Too! HortTechnology, 15(4), 747–751.（容器基质通气孔隙度 AFP、花盆排水与根区缺氧烂根阈值）',
       'Yan, W. & Hunt, L. A. (1999). An Equation for Modelling the Temperature Response of Plants Using Only the Cardinal Temperatures. Annals of Botany, 84(5), 607–614.（植物基点温度响应曲线与冷害/热胁迫）',
       'Poole, R. T. & Conover, C. A. (1981) / UF/IFAS & UMN Extension. Foliage Plant Production & Indoor Houseplant Care Guidelines.（室内观叶植物光补偿点、红陶透气蒸发与缓苗依据）',
     ],
   }:lang==='it'?{
     heading:'Laboratorio 3D · Sfide & Simulatore',
     starsFmt:(n,tot)=>`★ Completate ${n}/${tot}`,
     missionLbl:'Scegli una sfida (o laboratorio libero)',
     plantLbl:'Scegli una delle 50 piante',
     potLbl:'Materiale del vaso',
     mixLbl:'Struttura del substrato',
     pots:[['terracotta','Terracotta traspirante (+6% O₂)'],['plastic','Plastica / ceramica (standard)'],['nodrain','Portavaso senza fori (-12% O₂)']],
     mixes:[['standard','Terriccio universale (standard)'],['chunky','Mix arioso con corteccia (+8% O₂)'],['gritty','Minerale per succulente (+12% O₂)'],['dense','Torba compatta vecchia (-10% O₂)']],
     potShort:{terracotta:'Terracotta',plastic:'Plastica / Ceramica',nodrain:'Senza fori'},
     mixShort:{standard:'Universale',chunky:'Arioso / Corteccia',gritty:'Minerale drenante',dense:'Torba compatta'},
     moistLbl:'Umidità dopo annaffiatura (VWC)',
     intervalLbl:'Frequenza annaffiatura (ciclo umido-secco)',
     everyFmt:d=>`Ogni ${d} giorni`,
     tempLbl:'Temperatura stanza',
     lightLbl:'Intensità luce (PPFD)',
     hoursLbl:'Ore di luce al giorno',
     rhLbl:'Umidità relativa aria (RH)',
     daysLbl:'Orizzonte previsione',
     dayUnit:'g',
     playBtn:'▶ Anima crescita',
     stopBtn:'■ Ferma',
     resetBtn:'Ripristina sfida',
     pngBtn:'🖼️ Scheda risultato 4:5 (.png)',
     shareBtn:'🔗 Copia link esperimento',
     saveGardenBtn:'🏡 Salva nel giardino 3D',
     copiedMsg:'Link copiato: apre esattamente questa simulazione 3D!',
     pngMsg:'Scheda risultato 4:5 salvata (.png)',
     savedGardenMsg:(n,d)=>`${n} salvata nel tuo giardino 3D con questa routine (prossimo controllo ${d})`,
     loadedFromRoom:n=>`${n} caricata dalla tua stanza 3D: regola i cursori per simulare 30 giorni!`,
     lightBands:v=>v<50?'Angolo buio':v<130?'Luce diffusa morbida':v<260?'Luce diffusa viva':v<450?'Sole parziale':'Sole diretto forte',
     mBands:v=>v<20?'Molto secco':v<40?'Leggermente asciutto':v<68?'Umido equilibrato':v<82?'Molto umido':'Saturo / ipossia',
     passBadge:'🏆 Sfida superata!',
     failBadge:'⚠ Obiettivo non ancora raggiunto',
     freeBadge:'🧪 Previsione fisiologica libera',
     cardEyebrow:'GUIDA ALLE PIANTE · LABORATORIO 3D',
     cardFooter:'plant-care-guide.xyz/it-garden.html#sim · Modello da 6 fonti scientifiche',
     stateNames:{thriving:'Rigogliosa · Nuova foglia',stable:'Stabile · Crescita lenta',etiolated:'Poca luce · Eziolatura',stressed:'Stress moderato',scorched:'Scottatura da luce eccessiva',critical:'Rischio alto · Marciume o freddo'},
     kpis:['Integrale luce (DLI)','Deficit vapore (VPD)','Perdita idrica/g','Nuova foglia stimata'],
     kpiUnits:['mol/m²/d','kPa','%/g'],
     noNewLeaf:'Crescita in pausa',
     newLeafFmt:d=>`Nuova foglia ~giorno ${d}`,
     chartTitle:'Curva prevista di salute e ciclo umido-secco del substrato',
     legHealth:'Salute (0–100)',
     legMoist:'Ciclo umidità substrato (%)',
     subTitle:'4 indici fisiologici (con vaso e substrato)',
     subNames:['Ossigeno radici e acqua','Bilancio luce (DLI)','Comfort termico','Microclima foglia (VPD)'],
     symTitle:'Sintomi previsti e correzioni',
     mileTitle:'Tappe principali',
     mileDay:d=>`Giorno ${d}`,
     refsTitle:'Equazioni e riferimenti scientifici',
     goalPrefix:'Obiettivo: ',
     sym:{
       rot:'Substrato saturo oltre il limite di porosità d’aria (Bilderback 2005): ipossia radicale e alto rischio marciume. Dirada le annaffiature, riduci l’umidità al 35–60% o passa a terracotta e mix arioso.',
       nodrain:'Un vaso senza fori di drenaggio crea ristagno sul fondo e riduce del 12% la soglia di ossigeno radicale: usa un vaso drenante!',
       wilt:'Tra un’annaffiatura e l’altra il substrato scende sotto la soglia di turgore (van Iersel 2013): accorcia l’intervallo o aumenta l’umidità.',
       scorch:'DLI oltre la soglia di fotoinibizione (Faust & Logan 2018): rischio macchie chiare e scottature. Filtra il sole diretto.',
       etiol:'DLI sotto l’ottimale per oltre 14 giorni: internodi lunghi e foglie più piccole. Avvicina alla finestra o aggiungi luce.',
       cold:'Temperatura sotto la soglia tropicale di danno da freddo (Yan & Hunt 1999). Porta la stanza tra 18 e 26 °C.',
       dryTip:'VPD elevato (Monteith & Unsworth 2013): punte secche e rischio ragnetto rosso. Alza l’umidità o allontana dal termosifone.',
       stagnant:'VPD molto basso: substrato che resta umido a lungo e favorisce sciaridi. Aumenta ricircolo d’aria.',
       newLeaf:d=>`Condizioni ottimali di luce, acqua, vaso, temperatura e VPD: prevista nuova foglia sana intorno al giorno ${d}!`,
       steady:'Parametri in equilibrio: piccoli ritocchi a DLI, vaso o frequenza accelereranno la nuova crescita.',
     },
     missions:[
       {id:'free',name:'🧪 Laboratorio libero (50 piante)',plantId:'plant-monstera',room:'living',desc:'Seleziona qualsiasi pianta e regola vaso, substrato, frequenza, temperatura, luce e umidità per simulare 7–90 giorni.',goal:'Esplorazione libera',init:{moisture:56,temp:23,ppfd:160,hours:10,rh:55,days:30,pot:'terracotta',mix:'chunky',interval:7,startHealth:80},check:null},
       {id:'m1',name:'🌱 Sfida 1: Nuova foglia di Monstera in 30g',plantId:'plant-monstera',room:'living',desc:'La Monstera è in un angolo buio e troppo bagnato. Trova l’equilibrio di luce, acqua e vaso per farle emettere una nuova foglia entro 30 giorni!',goal:'Giorno 30: salute ≥ 84, zero marciume/eziolatura e nuova foglia',init:{moisture:84,temp:17,ppfd:35,hours:7,rh:45,days:30,pot:'plastic',mix:'standard',interval:4,startHealth:68},check:r=>r.days>=30&&r.score>=84&&!r.flags.rotRisk&&!r.flags.etiolRisk&&r.flags.newLeafDay>0},
       {id:'m2',name:'🚑 Sfida 2: Salva il Pothos fradicio in 14g',plantId:'plant-pothos',room:'bedroom',desc:'Annaffiato ogni 3 giorni al 90% in stanza fredda: il Pothos sta marcendo. Ripristina ossigeno alle radici entro 14 giorni!',goal:'Giorno 14: salute ≥ 78 senza rischio marciume',init:{moisture:90,temp:14,ppfd:30,hours:6,rh:72,days:14,pot:'plastic',mix:'standard',interval:3,startHealth:52},check:r=>r.days>=14&&r.score>=78&&!r.flags.rotRisk},
       {id:'m3',name:'☀️ Sfida 3: Crassula compatta per 60 giorni',plantId:'plant-jade',room:'balcony',desc:'Abbina terracotta, mix minerale, intervalli lunghi e alto DLI per 60 giorni senza eziolatura né marciume.',goal:'Giorno 60: salute ≥ 85, zero eziolatura e zero marciume',init:{moisture:76,temp:19,ppfd:55,hours:7,rh:62,days:60,pot:'plastic',mix:'dense',interval:5,startHealth:66},check:r=>r.days>=60&&r.score>=85&&!r.flags.etiolRisk&&!r.flags.rotRisk},
       {id:'m4',name:'❄️ Sfida 4: Calathea d’inverno senza punte secche',plantId:'plant-peacock-calathea',room:'bedroom',desc:'Termosifone a 27 °C e 24% RH: bilancia VPD, vaso e luce morbida per 30 giorni.',goal:'Giorno 30: salute ≥ 82, zero punte secche o scottature',init:{moisture:24,temp:27,ppfd:290,hours:10,rh:24,days:30,pot:'terracotta',mix:'gritty',interval:10,startHealth:62},check:r=>r.days>=30&&r.score>=82&&!r.flags.dryTipRisk&&!r.flags.scorchRisk&&!r.flags.wiltRisk},
       {id:'m5',name:'🌸 Sfida 5: Proteggi i boccioli di Phalaenopsis (45g)',plantId:'plant-phalaenopsis',room:'office',desc:'Vaso senza fori, freddo e muschio saturo minacciano i boccioli. Passa a drenaggio arioso e temperatura stabile per 45 giorni.',goal:'Giorno 45: salute ≥ 84, zero freddo e zero marciume',init:{moisture:82,temp:12,ppfd:35,hours:6,rh:32,days:45,pot:'nodrain',mix:'dense',interval:4,startHealth:64},check:r=>r.days>=45&&r.score>=84&&!r.flags.coldRisk&&!r.flags.rotRisk&&!r.flags.dryTipRisk},
       {id:'m6',name:'🏢 Sfida 6: Aspidistra su scrivania a nord (30g)',plantId:'plant-cast-iron-plant',room:'office',desc:'Con luce bassa (PPFD ≤ 110), l’errore tipico è bagnare troppo spesso. Mantienila sana per 30 giorni!',goal:'Con PPFD ≤ 110, giorno 30 salute ≥ 82 e zero marciume',init:{moisture:82,temp:21,ppfd:70,hours:8,rh:45,days:30,pot:'plastic',mix:'dense',interval:4,startHealth:70},check:r=>r.days>=30&&r.ppfd<=110&&r.score>=82&&!r.flags.rotRisk},
     ],
     refs:[
       'Faust, J. E. & Logan, J. (2018). Daily Light Integral: A Research Review. HortScience, 53(9), 1250–1257.',
       'Monteith, J. L. & Unsworth, M. H. (2013). Principles of Environmental Physics (4th ed., Academic Press) — VPD & transpiration.',
       'van Iersel, M. W., Chappell, M., & Lea-Cox, J. D. (2013). Sensors for Improved Efficiency of Irrigation. HortTechnology, 23(6), 735–743.',
       'Bilderback, T. E. et al. (2005). Healthy Substrates Need Physicals Too! HortTechnology, 15(4), 747–751.',
       'Yan, W. & Hunt, L. A. (1999). Cardinal Temperature Response of Plants. Annals of Botany, 84(5), 607–614.',
       'Poole, R. T. & Conover, C. A. (1981) / UF/IFAS & UMN Extension Foliage Plant Guidelines.',
     ],
   }:{
     heading:'3D Care Lab · Missions & Growth Simulator',
     starsFmt:(n,tot)=>`★ Cleared ${n}/${tot}`,
     missionLbl:'Choose a care mission (or free sandbox)',
     plantLbl:'Choose any of 50 houseplants',
     potLbl:'Pot material',
     mixLbl:'Substrate structure',
     pots:[['terracotta','Terracotta porous (+6% O₂)'],['plastic','Plastic / glazed ceramic (std)'],['nodrain','No-drain cachepot (-12% O₂)']],
     mixes:[['standard','Standard potting mix (std)'],['chunky','Chunky bark / perlite (+8% O₂)'],['gritty','Gritty succulent mineral (+12% O₂)'],['dense','Compacted old peat (-10% O₂)']],
     potShort:{terracotta:'Terracotta',plastic:'Plastic / Ceramic',nodrain:'No-drain pot'},
     mixShort:{standard:'Standard mix',chunky:'Chunky airy mix',gritty:'Gritty mineral mix',dense:'Dense peat'},
     moistLbl:'Post-watering moisture (VWC)',
     intervalLbl:'Watering interval (wet-dry cycle)',
     everyFmt:d=>`Every ${d} days`,
     tempLbl:'Room temperature',
     lightLbl:'Light intensity (PPFD)',
     hoursLbl:'Daily photoperiod',
     rhLbl:'Air relative humidity (RH)',
     daysLbl:'Forecast horizon',
     dayUnit:'d',
     playBtn:'▶ Play time-lapse',
     stopBtn:'■ Stop',
     resetBtn:'Reset mission setup',
     pngBtn:'🖼️ Save 4:5 Scorecard (.png)',
     shareBtn:'🔗 Copy experiment link',
     saveGardenBtn:'🏡 Save setup to My 3D Room',
     copiedMsg:'Experiment link copied—anyone can replay this exact 3D setup!',
     pngMsg:'Saved 4:5 simulator scorecard (.png)',
     savedGardenMsg:(n,d)=>`Saved ${n} & this care setup to My 3D Room (next check ${d})`,
     loadedFromRoom:n=>`Loaded ${n} from your 3D Room—adjust any slider to forecast 30 days ahead!`,
     lightBands:v=>v<50?'Dim north corner':v<130?'Soft indirect':v<260?'Bright indirect':v<450?'Part direct sun':'Harsh south sun',
     mBands:v=>v<20?'Bone dry':v<40?'Lightly dry':v<68?'Evenly moist':v<82?'Very wet':'Waterlogged / hypoxic',
     passBadge:'🏆 Mission Cleared!',
     failBadge:'⚠ Mission goal not yet met',
     freeBadge:'🧪 Physiology Forecast',
     cardEyebrow:'PLANT CARE GUIDE · 3D CARE LAB',
     cardFooter:'plant-care-guide.xyz/en-garden.html#sim · 6 peer-reviewed physiology models',
     stateNames:{thriving:'Thriving · New Leaf',stable:'Stable · Slow Growth',etiolated:'Low Light · Etiolating',stressed:'Moderate Stress',scorched:'Photoinhibition Scorch',critical:'Critical · Rot or Chilling'},
     kpis:['Daily Light Integral (DLI)','Vapour Pressure Deficit (VPD)','Daily ET drawdown','New leaf estimate'],
     kpiUnits:['mol/m²/d','kPa','%/day'],
     noNewLeaf:'Growth paused',
     newLeafFmt:d=>`New leaf ~Day ${d}`,
     chartTitle:'Predicted Health & Wet-Dry Moisture Cycle',
     legHealth:'Health score (0–100)',
     legMoist:'Substrate wet-dry cycle (%)',
     subTitle:'4 Physiological Sub-Scores (with Pot & Mix AFP)',
     subNames:['Root O₂ & Hydration','Carbon / Light Balance (DLI)','Thermal Comfort','Leaf Microclimate (VPD)'],
     symTitle:'Predicted Symptoms & Adjustments',
     mileTitle:'Key Forecast Milestones',
     mileDay:d=>`Day ${d}`,
     refsTitle:'Model Equations & Peer-Reviewed References',
     goalPrefix:'Win target: ',
     sym:{
       rot:'Sustained moisture exceeds container air-filled porosity limits (Bilderback 2005), causing root hypoxia and yellowing/rot risk. Stretch watering intervals, lower moisture to 35–60%, or switch to terracotta + chunky mix.',
       nodrain:'A no-drain cachepot creates a perched water table, cutting root-zone aeration tolerance by 12%—switch to a draining terracotta or plastic pot!',
       wilt:'Between waterings, substrate drops below the turgor threshold (van Iersel 2013), triggering wilting. Shorten watering interval or raise moisture.',
       scorch:'Daily Light Integral exceeds photoinhibition tolerance (Faust & Logan 2018), risking bleached scorch marks. Pull back from direct glass or add a sheer curtain.',
       etiol:'DLI stays below optimal for 14+ days, causing stretched internodes and smaller leaves (etiolation). Move closer to bright light or run a grow light 10–12h.',
       cold:'Temperature falls into tropical chilling injury range (Yan & Hunt 1999), impairing root uptake—especially lethal when combined with wet mix. Keep 18–26 °C.',
       dryTip:'High leaf VPD (Monteith & Unsworth 2013) accelerates desiccation, crispy brown tips, and spider-mite risk. Move off radiators or raise humidity to 50–65%.',
       stagnant:'Very low VPD slows transpiration, keeping mix wet for days and inviting fungus gnats. Improve room airflow.',
       newLeaf:d=>`Moisture cycle, pot aeration, DLI, temperature, and VPD stay in a healthy positive-carbon zone—expect a fresh leaf unfurling around Day ${d}!`,
       steady:'Physiological stress is low; fine-tuning DLI, pot aeration, or watering interval will speed up new growth.',
     },
     missions:[
       {id:'free',name:'🧪 Free Lab Sandbox (All 50 Plants)',plantId:'plant-monstera',room:'living',desc:'Pick any of 50 houseplants and tune pot material, potting mix, watering interval, temperature, PPFD light, and humidity to forecast 7–90 days ahead.',goal:'Open-ended science sandbox',init:{moisture:56,temp:23,ppfd:160,hours:10,rh:55,days:30,pot:'terracotta',mix:'chunky',interval:7,startHealth:80},check:null},
       {id:'m1',name:'🌱 Mission 1: Grow a New Monstera Leaf in 30d',plantId:'plant-monstera',room:'living',desc:'Your Monstera starts in a dim, overwatered living-room corner. Tune light, temperature, moisture (and optional terracotta/chunky mix) to spark a healthy new leaf within 30 days!',goal:'Day 30 health ≥ 84, zero root rot/etiolation, and new leaf triggered',init:{moisture:84,temp:17,ppfd:35,hours:7,rh:45,days:30,pot:'plastic',mix:'standard',interval:4,startHealth:68},check:r=>r.days>=30&&r.score>=84&&!r.flags.rotRisk&&!r.flags.etiolRisk&&r.flags.newLeafDay>0},
       {id:'m2',name:'🚑 Mission 2: Rescue a Waterlogged Pothos in 14d',plantId:'plant-pothos',room:'bedroom',desc:'Watered every 3 days to 90% moisture in a chilly 14 °C room, this Golden pothos is sliding into root rot. Restore root oxygen within 14 days!',goal:'Day 14 health ≥ 78 with root-rot risk cleared',init:{moisture:90,temp:14,ppfd:30,hours:6,rh:72,days:14,pot:'plastic',mix:'standard',interval:3,startHealth:52},check:r=>r.days>=14&&r.score>=78&&!r.flags.rotRisk},
       {id:'m3',name:'☀️ Mission 3: Compact Jade Plant for 60 Days',plantId:'plant-jade',room:'balcony',desc:'Combine terracotta, gritty mineral mix, longer dry cycles, and high DLI for 60 days—zero etiolation and zero stem rot.',goal:'Day 60 health ≥ 85, zero etiolation & zero rot risk',init:{moisture:76,temp:19,ppfd:55,hours:7,rh:62,days:60,pot:'plastic',mix:'dense',interval:5,startHealth:66},check:r=>r.days>=60&&r.score>=85&&!r.flags.etiolRisk&&!r.flags.rotRisk},
       {id:'m4',name:'❄️ Mission 4: Save a Calathea in Winter Radiator Heat',plantId:'plant-peacock-calathea',room:'bedroom',desc:'Radiators pushed room heat to 27 °C and humidity down to 24%, scorching Peacock calathea tips. Balance VPD, moisture-retaining pot, and soft light for 30 days!',goal:'Day 30 health ≥ 82, zero dry-tip or scorch stress',init:{moisture:24,temp:27,ppfd:290,hours:10,rh:24,days:30,pot:'terracotta',mix:'gritty',interval:10,startHealth:62},check:r=>r.days>=30&&r.score>=82&&!r.flags.dryTipRisk&&!r.flags.scorchRisk&&!r.flags.wiltRisk},
       {id:'m5',name:'🌸 Mission 5: Keep Phalaenopsis Buds Safe (45d)',plantId:'plant-phalaenopsis',room:'office',desc:'A no-drain pot, cold 12 °C drafts, and compacted wet peat threaten orchid buds. Switch to an airy pot/chunky mix and steady warmth for 45 days!',goal:'Day 45 health ≥ 84, zero chilling & zero root rot',init:{moisture:82,temp:12,ppfd:35,hours:6,rh:32,days:45,pot:'nodrain',mix:'dense',interval:4,startHealth:64},check:r=>r.days>=45&&r.score>=84&&!r.flags.coldRisk&&!r.flags.rotRisk&&!r.flags.dryTipRisk},
       {id:'m6',name:'🏢 Mission 6: Thrive on a Dim North Desk (30d)',plantId:'plant-cast-iron-plant',room:'office',desc:'Under a low-light north office desk (PPFD ≤ 110), beginners kill plants by watering too often. Keep a pet-safe Cast iron plant thriving for 30 days!',goal:'With PPFD ≤ 110, reach Day 30 health ≥ 82 & zero root rot',init:{moisture:82,temp:21,ppfd:70,hours:8,rh:45,days:30,pot:'plastic',mix:'dense',interval:4,startHealth:70},check:r=>r.days>=30&&r.ppfd<=110&&r.score>=82&&!r.flags.rotRisk},
     ],
     refs:[
       'Faust, J. E. & Logan, J. (2018). Daily Light Integral: A Research Review and High-Resolution Maps of the United States. HortScience, 53(9), 1250–1257.',
       'Monteith, J. L. & Unsworth, M. H. (2013). Principles of Environmental Physics (4th ed., Academic Press) / Tetens equation — VPD & transpiration.',
       'van Iersel, M. W., Chappell, M., & Lea-Cox, J. D. (2013). Sensors for Improved Efficiency of Irrigation in Greenhouse and Nursery Production. HortTechnology, 23(6), 735–743.',
       'Bilderback, T. E. et al. (2005). Healthy Substrates Need Physicals Too! HortTechnology, 15(4), 747–751 — container air-filled porosity, drainage & root hypoxia.',
       'Yan, W. & Hunt, L. A. (1999). An Equation for Modelling the Temperature Response of Plants Using Only the Cardinal Temperatures. Annals of Botany, 84(5), 607–614.',
       'Poole, R. T. & Conover, C. A. (1981) / UF/IFAS & UMN Extension Indoor Foliage Plant Production Guidelines.',
     ],
   };

   const el=(tag,text,props={})=>Object.assign(document.createElement(tag),text?{textContent:text}:{},props);
   function loadCleared(){
     try{
       const arr=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');
       return new Set(Array.isArray(arr)?arr:[]);
     }catch{return new Set();}
   }
   function saveCleared(set){
     try{localStorage.setItem(STORAGE_KEY,JSON.stringify([...set]));}catch{}
   }

   const cleared=loadCleared();
   const totalMissions=T.missions.filter(m=>m.check).length;
   let curMission=T.missions[1];
   let state={...curMission.init,plantId:curMission.plantId,room:curMission.room};
   let playTimer=null,playDay=null,copyStatus='';

   // Restore shared experiment parameters from URL query string if present
   const qp=new URLSearchParams(location.search);
   if(qp.has('m')||qp.has('p')||qp.has('pot')){
     const mFound=T.missions.find(x=>x.id===qp.get('m'));
     if(mFound){curMission=mFound;state={...mFound.init,plantId:mFound.plantId,room:mFound.room};}
     if(qp.get('p')&&catalog.has(qp.get('p')))state.plantId=qp.get('p');
     if(Object.hasOwn(POTS,qp.get('pot')))state.pot=qp.get('pot');
     if(Object.hasOwn(MIXES,qp.get('mix')))state.mix=qp.get('mix');
     const numParam=(k,lo,hi)=>{const v=Number(qp.get(k));return Number.isFinite(v)?clamp(Math.round(v),lo,hi):null;};
     const w=numParam('w',5,95);if(w!==null)state.moisture=w;
     const t=numParam('t',6,38);if(t!==null)state.temp=t;
     const l=numParam('l',15,650);if(l!==null)state.ppfd=l;
     const h=numParam('h',4,14);if(h!==null)state.hours=h;
     const rh=numParam('rh',20,85);if(rh!==null)state.rh=rh;
     const d=numParam('d',7,90);if(d!==null)state.days=d;
     const iv=numParam('iv',2,28);if(iv!==null)state.interval=iv;
   }

   function buildShareUrl(){
     const u=new URL(location.href);
     u.searchParams.set('mode','sim');
     u.searchParams.set('m',curMission.id);
     u.searchParams.set('p',state.plantId);
     u.searchParams.set('pot',state.pot);
     u.searchParams.set('mix',state.mix);
     u.searchParams.set('w',String(state.moisture));
     u.searchParams.set('iv',String(state.interval));
     u.searchParams.set('t',String(state.temp));
     u.searchParams.set('l',String(state.ppfd));
     u.searchParams.set('h',String(state.hours));
     u.searchParams.set('rh',String(state.rh));
     u.searchParams.set('d',String(state.days));
     u.hash='sim';
     return u.href;
   }

   simSide.innerHTML=`
     <div class="gsim-missions">
       <div class="gsim-mission-head">
         <h3>${T.heading}</h3>
         <span class="gsim-stars" id="gsim-stars"></span>
       </div>
       <div class="gsim-controls">
         <label class="gsim-row"><span>${T.missionLbl}</span><select id="gsim-mission"></select></label>
         <div class="gsim-brief" id="gsim-brief"></div>
         <label class="gsim-row" id="gsim-plant-wrap"><span>${T.plantLbl}</span><select id="gsim-plant"></select></label>
         <div class="gsim-pair">
           <label class="gsim-row"><span>${T.potLbl}</span><select id="gsim-pot"></select></label>
           <label class="gsim-row"><span>${T.mixLbl}</span><select id="gsim-mix"></select></label>
         </div>
         <label class="gsim-row"><span class="gsim-row-top"><span>${T.moistLbl}</span><span class="gsim-val" id="gsim-v-moist"></span></span><input type="range" id="gsim-moisture" min="5" max="95" step="1"></label>
         <label class="gsim-row"><span class="gsim-row-top"><span>${T.intervalLbl}</span><span class="gsim-val" id="gsim-v-interval"></span></span><input type="range" id="gsim-interval" min="2" max="28" step="1"></label>
         <label class="gsim-row"><span class="gsim-row-top"><span>${T.tempLbl}</span><span class="gsim-val" id="gsim-v-temp"></span></span><input type="range" id="gsim-temp" min="6" max="38" step="1"></label>
         <label class="gsim-row"><span class="gsim-row-top"><span>${T.lightLbl}</span><span class="gsim-val" id="gsim-v-light"></span></span><input type="range" id="gsim-ppfd" min="15" max="650" step="5"></label>
         <label class="gsim-row"><span class="gsim-row-top"><span>${T.hoursLbl}</span><span class="gsim-val" id="gsim-v-hours"></span></span><input type="range" id="gsim-hours" min="4" max="14" step="1"></label>
         <label class="gsim-row"><span class="gsim-row-top"><span>${T.rhLbl}</span><span class="gsim-val" id="gsim-v-rh"></span></span><input type="range" id="gsim-rh" min="20" max="85" step="1"></label>
         <div class="gsim-row">
           <span class="gsim-row-top"><span>${T.daysLbl}</span><span class="gsim-val" id="gsim-v-days"></span></span>
           <div class="gsim-days" id="gsim-days"></div>
         </div>
         <div class="gsim-cta-row">
           <button type="button" id="gsim-play" class="g3d-btn g3d-btn--primary">${T.playBtn}</button>
           <button type="button" id="gsim-reset" class="g3d-btn">${T.resetBtn}</button>
         </div>
       </div>
     </div>`;

   const missionSel=simSide.querySelector('#gsim-mission');
   const plantWrap=simSide.querySelector('#gsim-plant-wrap');
   const plantSel=simSide.querySelector('#gsim-plant');
   const potSel=simSide.querySelector('#gsim-pot');
   const mixSel=simSide.querySelector('#gsim-mix');
   const briefEl=simSide.querySelector('#gsim-brief');
   const starsEl=simSide.querySelector('#gsim-stars');
   const inpMoist=simSide.querySelector('#gsim-moisture');
   const inpInterval=simSide.querySelector('#gsim-interval');
   const inpTemp=simSide.querySelector('#gsim-temp');
   const inpPpfd=simSide.querySelector('#gsim-ppfd');
   const inpHours=simSide.querySelector('#gsim-hours');
   const inpRh=simSide.querySelector('#gsim-rh');
   const daysBar=simSide.querySelector('#gsim-days');
   const playBtn=simSide.querySelector('#gsim-play');
   const resetBtn=simSide.querySelector('#gsim-reset');

   for(const m of T.missions)missionSel.append(el('option',m.name,{value:m.id}));
   for(const p of catalog.values())plantSel.append(el('option',p.name,{value:p.id}));
   for(const [k,lbl] of T.pots)potSel.append(el('option',lbl,{value:k}));
   for(const [k,lbl] of T.mixes)mixSel.append(el('option',lbl,{value:k}));
   for(const d of [7,14,30,45,60,90]){
     const b=el('button',d+T.dayUnit,{type:'button'});
     b.dataset.days=String(d);
     b.onclick=()=>{stopPlay();state.days=d;copyStatus='';run();};
     daysBar.append(b);
   }

   function stopPlay(){
     if(playTimer){clearInterval(playTimer);playTimer=null;}
     playDay=null;
     playBtn.textContent=T.playBtn;
   }

   function syncInputs(){
     missionSel.value=curMission.id;
     plantSel.value=state.plantId;
     potSel.value=state.pot;
     mixSel.value=state.mix;
     plantWrap.hidden=curMission.id!=='free';
     inpMoist.value=String(state.moisture);
     inpInterval.value=String(state.interval);
     inpTemp.value=String(state.temp);
     inpPpfd.value=String(state.ppfd);
     inpHours.value=String(state.hours);
     inpRh.value=String(state.rh);
     daysBar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.days)===state.days)));
   }

   function renderChart(series){
     const w=460,h=152,padL=34,padR=14,padT=14,padB=26;
     const iw=w-padL-padR,ih=h-padT-padB;
     const maxD=Math.max(1,series.at(-1).day);
     const xOf=d=>padL+(d/maxD)*iw;
     const yOf=v=>padT+ih-(clamp(v,0,100)/100)*ih;
     const ptsH=series.map(s=>`${xOf(s.day).toFixed(1)},${yOf(s.health).toFixed(1)}`).join(' ');
     const ptsM=series.map(s=>`${xOf(s.day).toFixed(1)},${yOf(s.moisture).toFixed(1)}`).join(' ');
     const grid=[0,25,50,75,100].map(v=>`<line x1="${padL}" y1="${yOf(v).toFixed(1)}" x2="${w-padR}" y2="${yOf(v).toFixed(1)}" stroke="currentColor" stroke-opacity=".14"/><text x="${padL-6}" y="${(yOf(v)+4).toFixed(1)}" text-anchor="end" font-size="10" fill="currentColor" opacity=".68">${v}</text>`).join('');
     const last=series.at(-1);
     return `<svg class="gsim-chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${T.chartTitle}">
       ${grid}
       <polyline fill="none" stroke="#4a8db7" stroke-width="2" stroke-dasharray="5 4" points="${ptsM}"/>
       <polyline fill="none" stroke="#248458" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${ptsH}"/>
       <circle cx="${xOf(last.day).toFixed(1)}" cy="${yOf(last.health).toFixed(1)}" r="4.5" fill="#248458"/>
       <text x="${padL}" y="${h-6}" font-size="10.5" fill="currentColor" opacity=".72">Day 0</text>
       <text x="${(w-padR)}" y="${h-6}" text-anchor="end" font-size="10.5" fill="currentColor" opacity=".72">Day ${maxD}</text>
     </svg>`;
   }

   function run(previewDay=null){
     const plant=catalog.get(state.plantId)||catalog.values().next().value;
     const res=simulatePlant(plant,state);
     const passed=curMission.check?curMission.check(res):null;
     if(passed===true&&!cleared.has(curMission.id)){
       cleared.add(curMission.id);
       saveCleared(cleared);
     }
     starsEl.textContent=T.starsFmt(cleared.size,totalMissions);
     briefEl.innerHTML=`<strong>${curMission.desc}</strong><span>${T.goalPrefix}${curMission.goal}</span>`;

     simSide.querySelector('#gsim-v-moist').textContent=`${state.moisture}% · ${T.mBands(state.moisture)}`;
     simSide.querySelector('#gsim-v-interval').textContent=T.everyFmt(state.interval);
     simSide.querySelector('#gsim-v-temp').textContent=`${state.temp} °C`;
     simSide.querySelector('#gsim-v-light').textContent=`${state.ppfd} µmol/m²/s · ${T.lightBands(state.ppfd)}`;
     simSide.querySelector('#gsim-v-hours').textContent=`${state.hours} h`;
     simSide.querySelector('#gsim-v-rh').textContent=`${state.rh}%`;
     simSide.querySelector('#gsim-v-days').textContent=`${state.days}${T.dayUnit}`;
     syncInputs();

     // Update Live 3D Room Stage (including dynamic pot material!)
     const showDay=previewDay!==null?Math.min(previewDay,res.days):res.days;
     const pt=res.series[showDay]||res.series.at(-1);
     let vis=res.visualState;
     if(previewDay!==null&&showDay<res.days){
       vis=pt.health>=80?'thriving':pt.health<48?'critical':pt.health<68?'stressed':'stable';
     }
     renderSimStage({
       plantId:plant.id,
       room:state.room,
       ppfd:state.ppfd,
       temp:state.temp,
       moisture:pt.moisture,
       potVisual:res.potVisual,
       score:pt.health,
       day:showDay,
       totalDays:res.days,
       visualState:vis,
     });

     const notes=[];
     if(res.flags.nodrainTrap)notes.push(T.sym.nodrain);
     if(res.flags.rotRisk)notes.push(T.sym.rot);
     if(res.flags.wiltRisk)notes.push(T.sym.wilt);
     if(res.flags.scorchRisk)notes.push(T.sym.scorch);
     if(res.flags.etiolRisk)notes.push(T.sym.etiol);
     if(res.flags.coldRisk)notes.push(T.sym.cold);
     if(res.flags.dryTipRisk)notes.push(T.sym.dryTip);
     if(res.flags.stagnant)notes.push(T.sym.stagnant);
     if(!notes.length){
       notes.push(res.flags.newLeafDay?T.sym.newLeaf(res.flags.newLeafDay):T.sym.steady);
     }

     const mileDays=[...new Set([Math.min(3,res.days),Math.min(7,res.days),Math.round(res.days/2),res.days])].sort((a,b)=>a-b);
     const mileCards=mileDays.map(d=>{
       const mpt=res.series[d]||res.series.at(-1);
       const tag=mpt.health>=82?T.stateNames.thriving:mpt.health>=70?T.stateNames.stable:mpt.health>=50?T.stateNames.stressed:T.stateNames.critical;
       return `<div class="gsim-mile"><strong>${T.mileDay(d)} · ${mpt.health}/100</strong>${tag}</div>`;
     }).join('');

     const tier=passed===true?'pass':passed===false?(res.score>=68?'warn':'fail'):(res.score>=80?'thriving':res.score>=62?'warn':'fail');
     const badgeTxt=passed===true?T.passBadge:passed===false?T.failBadge:T.freeBadge;
     const subVals=[res.sub.water,res.sub.light,res.sub.temp,res.sub.vpd];
     const barsHtml=subVals.map((v,idx)=>{
       const lvl=v>=78?'ok':v>=55?'mid':'low';
       return `<div class="gsim-bar-row"><div class="gsim-bar-head"><span>${T.subNames[idx]}</span><span>${v}%</span></div><div class="gsim-bar-track"><div class="gsim-bar-fill" data-lvl="${lvl}" style="width:${v}%"></div></div></div>`;
     }).join('');

     simMount.innerHTML=`
       <div class="gsim-report" id="gsim-report" data-mission="${curMission.id}" data-passed="${passed===true?'true':'false'}" data-pot="${res.pot}" data-mix="${res.mix}">
         <div class="gsim-verdict" data-tier="${tier}">
           <div class="gsim-verdict-top">
             <h3>${badgeTxt} · ${T.stateNames[res.visualState]}</h3>
             <span class="gsim-score-pill" id="gsim-score">${res.score}/100</span>
           </div>
           <p>${notes[0]}</p>
           <div class="gsim-share-row">
             <button type="button" id="gsim-png" class="g3d-btn g3d-btn--primary">${T.pngBtn}</button>
             <button type="button" id="gsim-share" class="g3d-btn">${T.shareBtn}</button>
             <button type="button" id="gsim-save-garden" class="g3d-btn">${T.saveGardenBtn}</button>
             <span class="gsim-copy-status" id="gsim-copy-status" role="status">${copyStatus}</span>
           </div>
         </div>
         <div class="gsim-grid">
           <div class="gsim-metric"><small>${T.kpis[0]}</small><strong>${res.dli}</strong><span>${T.kpiUnits[0]}</span></div>
           <div class="gsim-metric"><small>${T.kpis[1]}</small><strong>${res.vpd}</strong><span>${T.kpiUnits[1]}</span></div>
           <div class="gsim-metric"><small>${T.kpis[2]}</small><strong>-${res.dailyEt}</strong><span>${T.kpiUnits[2]}</span></div>
           <div class="gsim-metric"><small>${T.kpis[3]}</small><strong>${res.flags.newLeafDay?T.newLeafFmt(res.flags.newLeafDay):T.noNewLeaf}</strong><span>${plant.name}</span></div>
         </div>
         <div class="gsim-split">
           <div class="gsim-box">
             <h4>${T.chartTitle}</h4>
             ${renderChart(res.series)}
             <div class="gsim-legend"><span><i style="background:#248458"></i>${T.legHealth}</span><span><i style="background:#4a8db7"></i>${T.legMoist}</span></div>
             <h4>${T.mileTitle}</h4>
             <div class="gsim-timeline">${mileCards}</div>
           </div>
           <div class="gsim-box">
             <h4>${T.subTitle}</h4>
             <div class="gsim-bars">${barsHtml}</div>
             <h4>${T.symTitle}</h4>
             <ul class="gsim-list">${notes.map(n=>`<li>${n}</li>`).join('')}</ul>
           </div>
         </div>
         <details class="gsim-refs">
           <summary>${T.refsTitle}</summary>
           <ol>${T.refs.map(r=>`<li>${r}</li>`).join('')}</ol>
         </details>
       </div>`;

     simMount.querySelector('#gsim-png').onclick=()=>{
       drawScorecardPng({
         title:curMission.name.replace(/^[^\s]+\s*/,''),
         eyebrow:T.cardEyebrow,
         plantName:plant.name,
         latin:plant.nameLa||'',
         badge:`${badgeTxt} · ${T.starsFmt(cleared.size,totalMissions)} · ${res.days}${T.dayUnit}`,
         score:res.score,
         stateLabel:T.stateNames[res.visualState],
         metrics:[
           [T.kpis[0],`${res.dli} ${T.kpiUnits[0]}`],
           [T.kpis[1],`${res.vpd} ${T.kpiUnits[1]}`],
           [T.potLbl,T.potShort[res.pot]],
           [T.mixLbl,T.mixShort[res.mix]],
           [T.intervalLbl,`${T.everyFmt(res.interval)} (${res.moisture}%)`],
           [T.kpis[3],res.flags.newLeafDay?T.newLeafFmt(res.flags.newLeafDay):T.noNewLeaf],
         ],
         series:res.series,
         summary:notes[0],
         footer:T.cardFooter,
         filename:`plant-sim-${plant.slug||'plant'}-${res.days}d.png`,
       });
       copyStatus=T.pngMsg;
       const st=simMount.querySelector('#gsim-copy-status');if(st)st.textContent=copyStatus;
     };
     simMount.querySelector('#gsim-share').onclick=async()=>{
       const shareUrl=buildShareUrl();
       try{history.replaceState(null,'',shareUrl);}catch{}
       copyStatus=T.copiedMsg;
       const st=simMount.querySelector('#gsim-copy-status');if(st)st.textContent=copyStatus;
       try{await navigator.clipboard?.writeText(shareUrl);}catch{}
     };
     simMount.querySelector('#gsim-save-garden').onclick=()=>{
       const store=window.gardenStore;
       if(!store)return;
       const now=new Date();
       const todayIso=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
       const [y,m,d]=todayIso.split('-').map(Number);
       const nextDate=new Date(Date.UTC(y,m-1,d+state.interval)).toISOString().slice(0,10);
       store.set(plant.id,nextDate);
       const prevMeta=store.loadMeta(id=>catalog.has(id))[plant.id]||{room:'',health:'',note:''};
       const noteSummary=`${T.potShort[res.pot]} · ${T.mixShort[res.mix]} · ${T.everyFmt(res.interval)}`.slice(0,80);
       const healthTag=res.score>=80?'thriving':res.score<62?'watch':prevMeta.health||'';
       store.setMeta(plant.id,{...prevMeta,room:state.room||prevMeta.room||'living',health:healthTag,note:noteSummary});
       stage.selectPlant?.(plant.id);
       store.notifyExternal?.();
       copyStatus=T.savedGardenMsg(plant.name,nextDate);
       const st=simMount.querySelector('#gsim-copy-status');if(st)st.textContent=copyStatus;
     };
   }

   missionSel.onchange=()=>{
     stopPlay();copyStatus='';
     curMission=T.missions.find(m=>m.id===missionSel.value)||T.missions[0];
     state={...curMission.init,plantId:curMission.plantId,room:curMission.room};
     run();
   };
   plantSel.onchange=()=>{stopPlay();copyStatus='';state.plantId=plantSel.value;run();};
   potSel.onchange=()=>{stopPlay();copyStatus='';state.pot=potSel.value;run();};
   mixSel.onchange=()=>{stopPlay();copyStatus='';state.mix=mixSel.value;run();};
   inpMoist.oninput=()=>{stopPlay();copyStatus='';state.moisture=Number(inpMoist.value);run();};
   inpInterval.oninput=()=>{stopPlay();copyStatus='';state.interval=Number(inpInterval.value);run();};
   inpTemp.oninput=()=>{stopPlay();copyStatus='';state.temp=Number(inpTemp.value);run();};
   inpPpfd.oninput=()=>{stopPlay();copyStatus='';state.ppfd=Number(inpPpfd.value);run();};
   inpHours.oninput=()=>{stopPlay();copyStatus='';state.hours=Number(inpHours.value);run();};
   inpRh.oninput=()=>{stopPlay();copyStatus='';state.rh=Number(inpRh.value);run();};
   resetBtn.onclick=()=>{stopPlay();copyStatus='';state={...curMission.init,plantId:curMission.plantId,room:curMission.room};run();};
   playBtn.onclick=()=>{
     if(playTimer){stopPlay();run();return;}
     playDay=0;
     playBtn.textContent=T.stopBtn;
     const step=Math.max(1,Math.ceil(state.days/18));
     playTimer=setInterval(()=>{
       playDay=Math.min(state.days,playDay+step);
       run(playDay);
       if(playDay>=state.days){stopPlay();}
     },140);
   };

   window.addEventListener('garden3d:mode',e=>{
     if(e.detail?.mode==='sim')run();
     else stopPlay();
   });
   window.addEventListener('garden3d:simulate',e=>{
     const det=e.detail||{};
     if(!det.plantId||!catalog.has(det.plantId))return;
     stopPlay();
     const target=catalog.get(det.plantId);
     const prof=profileFor(target);
     curMission=T.missions[0];
     const optDli=(prof.dliOptMin+prof.dliOptMax)/2;
     state={
       moisture:Math.round((prof.mOptMin+prof.mOptMax)/2),
       temp:Math.round((prof.tOptMin+prof.tOptMax)/2),
       ppfd:clamp(Math.round((optDli/(10*0.0036))/5)*5,40,420),
       hours:10,
       rh:prof.vpdOptMax<1.1?62:52,
       days:30,
       pot:target.drought==='high'?'terracotta':'plastic',
       mix:target.drought==='high'?'gritty':'chunky',
       interval:target.drought==='high'?12:7,
       startHealth:78,
       plantId:target.id,
       room:det.room||'living',
     };
     copyStatus=T.loadedFromRoom(target.name);
     run();
   });
   if(stage.getMode()==='sim')run();
   window.plantCareSim={simulatePlant,calcDli,calcVpd,buildShareUrl};
 }

 if(window.garden3dStage)init();
 else window.addEventListener('garden3d:ready',init,{once:true});
})();
