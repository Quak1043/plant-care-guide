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
   let etiolation=0,scorch=0,carbonDeficit=0;
   const respPenalty=temp>26&&dli<prof.dliOptMin?clamp((temp-25)*3.5,0,22):0;
   if(dli<prof.dliOptMin){
     const deficit=(prof.dliOptMin-dli)/Math.max(0.8,prof.dliOptMin);
     carbonDeficit=clamp(deficit,0,1.2);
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

   // 4. Day-by-day coupled moisture / root-oxygen / health integration
   let health=startHealth;
   let rotAccum=0,wiltAccum=0,growthUnits=0,newLeafDay=0;
   let moisture=targetMoisture;
   const dailyEt=prof.etRate*(0.35+0.65*(vpd/0.9))*(0.55+0.45*(Math.min(dli,14)/8))*(0.65+0.35*(tempScore/100));

   const series=[{day:0,health:Math.round(health),moisture:Math.round(moisture)}];
   let waterScoreSum=0;

   for(let d=1;d<=days;d++){
     // Natural substrate drawdown & cyclic re-watering toward user's chosen moisture regime
     const swing=Math.min(18,dailyEt*1.4);
     const wave=Math.sin((d/Math.max(3,Math.min(9,16/Math.max(0.8,dailyEt))))*Math.PI*2);
     moisture=clamp(targetMoisture+wave*(swing*0.35),4,98);

     let dayWaterScore=100;
     // Hypoxia penalty intensifies when cold + dim + wet (Bilderback 2005 AFP limit)
     const hypoxiaEff=prof.mHypoxia-(temp<16?6:0)-(dli<prof.dliLcp*1.3?5:0);
     if(moisture>hypoxiaEff){
       const over=(moisture-hypoxiaEff)/Math.max(8,100-hypoxiaEff);
       dayWaterScore=clamp(100-over*82,6,100);
       rotAccum+=over*(temp<16?1.45:1.0)*(vpd<0.45?1.2:1.0);
     }else if(moisture>prof.mOptMax){
       const mild=(moisture-prof.mOptMax)/Math.max(6,hypoxiaEff-prof.mOptMax);
       dayWaterScore=clamp(100-mild*26,62,100);
       rotAccum+=mild*0.12;
     }else if(moisture<prof.mWilt){
       const dry=(prof.mWilt-moisture)/Math.max(6,prof.mWilt);
       dayWaterScore=clamp(100-dry*82,8,100);
       wiltAccum+=dry*(vpd>prof.vpdOptMax?1.35:1.0);
     }else if(moisture<prof.mOptMin){
       const mild=(prof.mOptMin-moisture)/Math.max(6,prof.mOptMin-prof.mWilt);
       dayWaterScore=clamp(100-mild*26,65,100);
       wiltAccum+=mild*0.14;
     }else{
       rotAccum=Math.max(0,rotAccum-0.25);
       wiltAccum=Math.max(0,wiltAccum-0.25);
     }
     waterScoreSum+=dayWaterScore;

     // Daily equilibrium health target weighted by limiting Liebig stress
     const minFactor=Math.min(dayWaterScore,lightScore,tempScore,vpdScore);
     const meanFactor=(dayWaterScore*0.36+lightScore*0.28+tempScore*0.20+vpdScore*0.16);
     const targetHealth=clamp(meanFactor*0.62+minFactor*0.38-Math.min(28,rotAccum*2.2)-Math.min(24,wiltAccum*2.0),4,100);
     const rate=targetHealth<health?0.13:0.085;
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
   if(finalHealth<45||rotRisk&&finalHealth<60||coldRisk&&finalHealth<58)visualState='critical';
   else if(scorchRisk&&finalHealth<74)visualState='scorched';
   else if(etiolRisk&&finalHealth<78)visualState='etiolated';
   else if(finalHealth<70||wiltRisk||dryTipRisk&&finalHealth<76)visualState='stressed';
   else if(finalHealth>=82&&!rotRisk&&!wiltRisk&&!etiolRisk)visualState='thriving';

   return {
     days,temp,ppfd,hours,rh,moisture:targetMoisture,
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
     flags:{rotRisk,wiltRisk,scorchRisk,etiolRisk,coldRisk,dryTipRisk,stagnant:stagnantStress>=0.5,newLeafDay},
     series,
     prof,
   };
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
     moistLbl:'盆土含水量 (VWC)',
     tempLbl:'室内温度',
     lightLbl:'光照强度 (PPFD)',
     hoursLbl:'每日受光时长',
     rhLbl:'空气相对湿度 (RH)',
     daysLbl:'预测时长',
     dayUnit:'天',
     playBtn:'▶ 播放生长快进',
     stopBtn:'■ 停止播放',
     resetBtn:'恢复任务初始环境',
     lightBands:v=>v<50?'暗弱北窗':v<130?'柔和散射光':v<260?'明亮散射光':v<450?'半日直射窗':'强晒南窗',
     mBands:v=>v<20?'极干':v<40?'偏干微潮':v<68?'润而不涝':v<82?'偏湿':'积水缺氧',
     passBadge:'🏆 任务通关！',
     failBadge:'⚠ 暂未达到通关目标',
     freeBadge:'🧪 自由模拟预测结果',
     stateNames:{thriving:'长势旺盛 · 抽新叶',stable:'状态平稳 · 缓慢生长',etiolated:'光照不足 · 徒长风险',stressed:'轻中度胁迫 · 需调环境',scorched:'强光灼伤 · 叶片焦斑',critical:'高危预警 · 烂根/冻伤风险'},
     kpis:['每日光积分 (DLI)','饱和水汽压差 (VPD)','日均蒸散失水','预测新叶节点'],
     kpiUnits:['mol/m²/d','kPa','%/天'],
     noNewLeaf:'暂缓抽新叶',
     newLeafFmt:d=>`约第 ${d} 天抽新叶`,
     chartTitle:'生长健康度与盆土含水量预测曲线',
     legHealth:'健康度 (0–100)',
     legMoist:'盆土含水量 (%)',
     subTitle:'四大生理因子评分（基于文献模型）',
     subNames:['根区含氧与水分','光合碳平衡 (DLI)','温度适宜度','叶面微气候 (VPD)'],
     symTitle:'预测可见症状与调优建议',
     mileTitle:'关键时间节点预测',
     mileDay:d=>`第 ${d} 天`,
     refsTitle:'模型方程与同行评审参考文献（点击展开）',
     goalPrefix:'通关目标：',
     sym:{
       rot:'根区长期超气孔率上限（Bilderback 2005），缺氧易诱发腐霉/疫霉烂根、底叶发黄与茎基发软。建议将含水量下调至 35–60% 并加强通风。',
       wilt:'盆土含水量低于膨压维持下限（van Iersel 2013），叶片出现失水下垂、干瘪起皱。建议提高目标含水量并采用浸盆或缓慢浇透。',
       scorch:'日累计光积分 DLI 超过耐受上限（Faust & Logan 2018），强光引发光抑制与晒斑焦边。建议拉远窗距或加一层薄纱帘。',
       etiol:'日累计光积分低于该种最优区间且持续超过 14 天，新叶变小、节间距拉长（徒长）。建议移近明亮窗边或补光灯延长至 10–12 小时。',
       cold:'温度低于热带植物冷害阈值（Yan & Hunt 1999），根系吸水受阻且低温叠高湿极易黑腐。建议远离冷窗风口并保持 18–26 °C。',
       dryTip:'叶面水汽压差 VPD 偏高（Monteith & Unsworth 2013），蒸腾过猛易致叶尖干焦并诱发红蜘蛛。建议远离暖气或把湿度提升至 50–65%。',
       stagnant:'VPD 极低且蒸腾缓慢，盆土久湿不干易生小黑飞与灰霉。建议增强空气流动并延长浇水间隔。',
       newLeaf:d=>`水、光、温、湿均处于理想稳态，光合碳盈余充足，预计在第 ${d} 天左右萌发健康新叶或新芽！`,
       steady:'整体生理指标平稳，虽未触发显著胁迫，可微调光照 DLI 与湿度以加速抽新叶。',
     },
     missions:[
       {id:'free',name:'🧪 自由实验室（50 种植物任选）',plantId:'plant-monstera',room:'living',desc:'任选全站 50 种植物，自由调节含水量、温度、光照与湿度，模拟 3–90 天后的真实生理状态。',goal:'自由探索无通关限制',init:{moisture:52,temp:23,ppfd:160,hours:10,rh:55,days:30,startHealth:80},check:null},
       {id:'m1',name:'🌱 任务 1：30 天养出龟背竹健康新叶',plantId:'plant-monstera',room:'living',desc:'你刚把一盆龟背竹搬进偏暗又浇得太湿的客厅角落，请调好光、温、水，让它在 30 天内顺利抽出健康新叶！',goal:'第 30 天健康度 ≥ 84、0 烂根/0 徒长，且成功触发抽新叶',init:{moisture:84,temp:17,ppfd:35,hours:7,rh:45,days:30,startHealth:68},check:r=>r.days>=30&&r.score>=84&&!r.flags.rotRisk&&!r.flags.etiolRisk&&r.flags.newLeafDay>0},
       {id:'m2',name:'🚑 任务 2：14 天抢救积水烂根绿萝',plantId:'plant-pothos',room:'bedroom',desc:'这盆绿萝连续闷水导致盆土含水量高达 90%、室温偏冷，叶子已经发软发黄。请在 14 天内把它从烂根边缘救回来！',goal:'第 14 天健康度 ≥ 78 且消除根区缺氧风险',init:{moisture:90,temp:14,ppfd:30,hours:6,rh:72,days:14,startHealth:52},check:r=>r.days>=14&&r.score>=78&&!r.flags.rotRisk},
       {id:'m3',name:'☀️ 任务 3：60 天防徒长养成紧凑玉树',plantId:'plant-jade',room:'balcony',desc:'多肉玉树在阴暗窗台越长越瘦长还差点烂茎。请配出高 DLI、低含水量的多肉黄金参数，稳稳熬过 60 天！',goal:'第 60 天健康度 ≥ 85、0 徒长且 0 烂根',init:{moisture:76,temp:19,ppfd:55,hours:7,rh:62,days:60,startHealth:66},check:r=>r.days>=60&&r.score>=85&&!r.flags.etiolRisk&&!r.flags.rotRisk},
       {id:'m4',name:'❄️ 任务 4：暖气房 30 天保住孔雀竹芋不焦边',plantId:'plant-peacock-calathea',room:'bedroom',desc:'冬天暖气开到 27 °C、空气湿度跌到 24%，孔雀竹芋叶缘疯狂焦卷！请调控微气候 VPD 与光照，保住 30 天翠绿状态。',goal:'第 30 天健康度 ≥ 82、0 焦边/0 晒伤',init:{moisture:24,temp:27,ppfd:290,hours:10,rh:24,days:30,startHealth:62},check:r=>r.days>=30&&r.score>=82&&!r.flags.dryTipRisk&&!r.flags.scorchRisk&&!r.flags.wiltRisk},
       {id:'m5',name:'🌸 任务 5：45 天稳住蝴蝶兰不掉蕾',plantId:'plant-phalaenopsis',room:'office',desc:'刚买回的蝴蝶兰被冷风直吹、水苔闷湿又缺光，花苞摇摇欲坠。请调出兰花最稳的温湿与透气节律。',goal:'第 45 天健康度 ≥ 84、0 冷害且 0 烂根',init:{moisture:82,temp:12,ppfd:35,hours:6,rh:32,days:45,startHealth:64},check:r=>r.days>=45&&r.score>=84&&!r.flags.coldRisk&&!r.flags.rotRisk&&!r.flags.dryTipRisk},
       {id:'m6',name:'🏢 任务 6：暗北窗工位 30 天养活耐阴一叶兰',plantId:'plant-cast-iron-plant',room:'office',desc:'北窗办公桌自然光有限（PPFD 仅约 50–90），新手最常犯的错就是光弱还拼命浇水！试试怎么让耐阴无毒的一叶兰稳健生长。',goal:'在 PPFD ≤ 110 的弱光条件下，第 30 天健康度 ≥ 82 且 0 烂根',init:{moisture:82,temp:21,ppfd:70,hours:8,rh:45,days:30,startHealth:70},check:r=>r.days>=30&&r.ppfd<=110&&r.score>=82&&!r.flags.rotRisk},
     ],
     refs:[
       'Faust, J. E. & Logan, J. (2018). Daily Light Integral: A Research Review and High-Resolution Maps of the United States. HortScience, 53(9), 1250–1257.（每日光积分 DLI 公式与观叶/多肉光需区间）',
       'Monteith, J. L. & Unsworth, M. H. (2013). Principles of Environmental Physics (4th ed., Academic Press) / Tetens 方程.（饱和水汽压差 VPD 与叶片蒸腾胁迫模型）',
       'van Iersel, M. W., Chappell, M., & Lea-Cox, J. D. (2013). Sensors for Improved Efficiency of Irrigation in Greenhouse and Nursery Production. HortTechnology, 23(6), 735–743.（基质体积含水量 VWC 与萎蔫/适宜阈值）',
       'Bilderback, T. E. et al. (2005). Healthy Substrates Need Physicals Too! HortTechnology, 15(4), 747–751.（容器基质通气孔隙度 AFP 与根区积水缺氧烂根阈值）',
       'Yan, W. & Hunt, L. A. (1999). An Equation for Modelling the Temperature Response of Plants Using Only the Cardinal Temperatures. Annals of Botany, 84(5), 607–614.（植物基点温度响应曲线与冷害/热胁迫）',
       'Poole, R. T. & Conover, C. A. (1981) / UF/IFAS & UMN Extension. Foliage Plant Production & Indoor Houseplant Care Guidelines.（室内观叶植物光补偿点、缓苗与病虫害微气候依据）',
     ],
   }:lang==='it'?{
     heading:'Laboratorio 3D · Sfide & Simulatore',
     starsFmt:(n,tot)=>`★ Completate ${n}/${tot}`,
     missionLbl:'Scegli una sfida (o laboratorio libero)',
     plantLbl:'Scegli una delle 50 piante',
     moistLbl:'Umidità substrato (VWC)',
     tempLbl:'Temperatura stanza',
     lightLbl:'Intensità luce (PPFD)',
     hoursLbl:'Ore di luce al giorno',
     rhLbl:'Umidità relativa aria (RH)',
     daysLbl:'Orizzonte previsione',
     dayUnit:'g',
     playBtn:'▶ Anima crescita',
     stopBtn:'■ Ferma',
     resetBtn:'Ripristina sfida',
     lightBands:v=>v<50?'Angolo buio':v<130?'Luce diffusa morbida':v<260?'Luce diffusa viva':v<450?'Sole parziale':'Sole diretto forte',
     mBands:v=>v<20?'Molto secco':v<40?'Leggermente asciutto':v<68?'Umido equilibrato':v<82?'Molto umido':'Saturo / ipossia',
     passBadge:'🏆 Sfida superata!',
     failBadge:'⚠ Obiettivo non ancora raggiunto',
     freeBadge:'🧪 Previsione fisiologica libera',
     stateNames:{thriving:'Rigogliosa · Nuova foglia',stable:'Stabile · Crescita lenta',etiolated:'Poca luce · Eziolatura',stressed:'Stress moderato',scorched:'Scottatura da luce eccessiva',critical:'Rischio alto · Marciume o freddo'},
     kpis:['Integrale luce (DLI)','Deficit vapore (VPD)','Perdita idrica/g','Nuova foglia stimata'],
     kpiUnits:['mol/m²/d','kPa','%/g'],
     noNewLeaf:'Crescita in pausa',
     newLeafFmt:d=>`Nuova foglia ~giorno ${d}`,
     chartTitle:'Curva prevista di salute e umidità substrato',
     legHealth:'Salute (0–100)',
     legMoist:'Umidità substrato (%)',
     subTitle:'4 indici fisiologici (modello da letteratura)',
     subNames:['Ossigeno radici e acqua','Bilancio luce (DLI)','Comfort termico','Microclima foglia (VPD)'],
     symTitle:'Sintomi previsti e correzioni',
     mileTitle:'Tappe principali',
     mileDay:d=>`Giorno ${d}`,
     refsTitle:'Equazioni e riferimenti scientifici',
     goalPrefix:'Obiettivo: ',
     sym:{
       rot:'Substrato saturo oltre il limite di porosità d’aria (Bilderback 2005): ipossia radicale e alto rischio marciume. Riduci l’umidità al 35–60%.',
       wilt:'Umidità sotto la soglia di turgore (van Iersel 2013): foglie afflosciate e secche. Aumenta gradualmente l’irrigazione.',
       scorch:'DLI oltre la soglia di fotoinibizione (Faust & Logan 2018): rischio macchie chiare e scottature. Filtra il sole diretto.',
       etiol:'DLI sotto l’ottimale per oltre 14 giorni: internodi lunghi e foglie più piccole. Avvicina alla finestra o aggiungi luce.',
       cold:'Temperatura sotto la soglia tropicale di danno da freddo (Yan & Hunt 1999). Porta la stanza tra 18 e 26 °C.',
       dryTip:'VPD elevato (Monteith & Unsworth 2013): punte secche e rischio ragnetto rosso. Alza l’umidità o allontana dal termosifone.',
       stagnant:'VPD molto basso: substrato che resta umido a lungo e favorisce sciaridi. Aumenta ricircolo d’aria.',
       newLeaf:d=>`Condizioni ottimali di luce, acqua, temperatura e VPD: prevista nuova foglia sana intorno al giorno ${d}!`,
       steady:'Parametri in equilibrio: piccoli ritocchi a DLI e umidità accelereranno la nuova crescita.',
     },
     missions:[
       {id:'free',name:'🧪 Laboratorio libero (50 piante)',plantId:'plant-monstera',room:'living',desc:'Seleziona qualsiasi pianta e regola acqua, temperatura, luce e umidità per simulare 3–90 giorni.',goal:'Esplorazione libera',init:{moisture:52,temp:23,ppfd:160,hours:10,rh:55,days:30,startHealth:80},check:null},
       {id:'m1',name:'🌱 Sfida 1: Nuova foglia di Monstera in 30g',plantId:'plant-monstera',room:'living',desc:'La Monstera è in un angolo buio e troppo bagnato. Trova l’equilibrio per farle emettere una nuova foglia entro 30 giorni!',goal:'Giorno 30: salute ≥ 84, zero marciume/eziolatura e nuova foglia',init:{moisture:84,temp:17,ppfd:35,hours:7,rh:45,days:30,startHealth:68},check:r=>r.days>=30&&r.score>=84&&!r.flags.rotRisk&&!r.flags.etiolRisk&&r.flags.newLeafDay>0},
       {id:'m2',name:'🚑 Sfida 2: Salva il Pothos fradicio in 14g',plantId:'plant-pothos',room:'bedroom',desc:'Substrato al 90% in stanza fredda: il Pothos sta marcendo. Ripristina ossigeno alle radici entro 14 giorni!',goal:'Giorno 14: salute ≥ 78 senza rischio marciume',init:{moisture:90,temp:14,ppfd:30,hours:6,rh:72,days:14,startHealth:52},check:r=>r.days>=14&&r.score>=78&&!r.flags.rotRisk},
       {id:'m3',name:'☀️ Sfida 3: Crassula compatta per 60 giorni',plantId:'plant-jade',room:'balcony',desc:'Evita fusti allungati e marciume alla base con alto DLI e substrato arioso per 60 giorni.',goal:'Giorno 60: salute ≥ 85, zero eziolatura e zero marciume',init:{moisture:76,temp:19,ppfd:55,hours:7,rh:62,days:60,startHealth:66},check:r=>r.days>=60&&r.score>=85&&!r.flags.etiolRisk&&!r.flags.rotRisk},
       {id:'m4',name:'❄️ Sfida 4: Calathea d’inverno senza punte secche',plantId:'plant-peacock-calathea',room:'bedroom',desc:'Termosifone a 27 °C e 24% RH: bilancia VPD e luce morbida per 30 giorni.',goal:'Giorno 30: salute ≥ 82, zero punte secche o scottature',init:{moisture:24,temp:27,ppfd:290,hours:10,rh:24,days:30,startHealth:62},check:r=>r.days>=30&&r.score>=82&&!r.flags.dryTipRisk&&!r.flags.scorchRisk&&!r.flags.wiltRisk},
       {id:'m5',name:'🌸 Sfida 5: Proteggi i boccioli di Phalaenopsis (45g)',plantId:'plant-phalaenopsis',room:'office',desc:'Aria fredda e muschio saturo minacciano i boccioli. Stabilizza temperatura e radici per 45 giorni.',goal:'Giorno 45: salute ≥ 84, zero freddo e zero marciume',init:{moisture:82,temp:12,ppfd:35,hours:6,rh:32,days:45,startHealth:64},check:r=>r.days>=45&&r.score>=84&&!r.flags.coldRisk&&!r.flags.rotRisk&&!r.flags.dryTipRisk},
       {id:'m6',name:'🏢 Sfida 6: Aspidistra su scrivania a nord (30g)',plantId:'plant-cast-iron-plant',room:'office',desc:'Con luce bassa (PPFD ≤ 110), l’errore tipico è bagnare troppo. Mantienila sana per 30 giorni!',goal:'Con PPFD ≤ 110, giorno 30 salute ≥ 82 e zero marciume',init:{moisture:82,temp:21,ppfd:70,hours:8,rh:45,days:30,startHealth:70},check:r=>r.days>=30&&r.ppfd<=110&&r.score>=82&&!r.flags.rotRisk},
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
     moistLbl:'Soil moisture (VWC)',
     tempLbl:'Room temperature',
     lightLbl:'Light intensity (PPFD)',
     hoursLbl:'Daily photoperiod',
     rhLbl:'Air relative humidity (RH)',
     daysLbl:'Forecast horizon',
     dayUnit:'d',
     playBtn:'▶ Play time-lapse',
     stopBtn:'■ Stop',
     resetBtn:'Reset mission setup',
     lightBands:v=>v<50?'Dim north corner':v<130?'Soft indirect':v<260?'Bright indirect':v<450?'Part direct sun':'Harsh south sun',
     mBands:v=>v<20?'Bone dry':v<40?'Lightly dry':v<68?'Evenly moist':v<82?'Very wet':'Waterlogged / hypoxic',
     passBadge:'🏆 Mission Cleared!',
     failBadge:'⚠ Mission goal not yet met',
     freeBadge:'🧪 Physiology Forecast',
     stateNames:{thriving:'Thriving · New Leaf',stable:'Stable · Slow Growth',etiolated:'Low Light · Etiolating',stressed:'Moderate Stress',scorched:'Photoinhibition Scorch',critical:'Critical · Rot or Chilling'},
     kpis:['Daily Light Integral (DLI)','Vapour Pressure Deficit (VPD)','Daily ET drawdown','New leaf estimate'],
     kpiUnits:['mol/m²/d','kPa','%/day'],
     noNewLeaf:'Growth paused',
     newLeafFmt:d=>`New leaf ~Day ${d}`,
     chartTitle:'Predicted Health & Substrate Moisture Trajectory',
     legHealth:'Health score (0–100)',
     legMoist:'Soil moisture (%)',
     subTitle:'4 Physiological Sub-Scores (Literature Model)',
     subNames:['Root O₂ & Hydration','Carbon / Light Balance (DLI)','Thermal Comfort','Leaf Microclimate (VPD)'],
     symTitle:'Predicted Symptoms & Adjustments',
     mileTitle:'Key Forecast Milestones',
     mileDay:d=>`Day ${d}`,
     refsTitle:'Model Equations & Peer-Reviewed References',
     goalPrefix:'Win target: ',
     sym:{
       rot:'Sustained substrate moisture exceeds container air-filled porosity limits (Bilderback 2005), causing root hypoxia and yellowing/rot risk. Lower moisture to 35–60% and boost airflow.',
       wilt:'Volumetric water drops below turgor threshold (van Iersel 2013), triggering wilting and leaf collapse. Raise target moisture and soak evenly.',
       scorch:'Daily Light Integral exceeds photoinhibition tolerance (Faust & Logan 2018), risking bleached scorch marks. Pull back from direct glass or add a sheer curtain.',
       etiol:'DLI stays below optimal for 14+ days, causing stretched internodes and smaller leaves (etiolation). Move closer to bright light or run a grow light 10–12h.',
       cold:'Temperature falls into tropical chilling injury range (Yan & Hunt 1999), impairing root uptake—especially lethal when combined with wet mix. Keep 18–26 °C.',
       dryTip:'High leaf VPD (Monteith & Unsworth 2013) accelerates desiccation, crispy brown tips, and spider-mite risk. Move off radiators or raise humidity to 50–65%.',
       stagnant:'Very low VPD slows transpiration, keeping mix wet for days and inviting fungus gnats. Improve room airflow.',
       newLeaf:d=>`Moisture, DLI, temperature, and VPD stay in a healthy positive-carbon zone—expect a fresh leaf unfurling around Day ${d}!`,
       steady:'Physiological stress is low; fine-tuning DLI and humidity into the optimal band will speed up new growth.',
     },
     missions:[
       {id:'free',name:'🧪 Free Lab Sandbox (All 50 Plants)',plantId:'plant-monstera',room:'living',desc:'Pick any of 50 houseplants and tune moisture, temperature, PPFD light, hours, and humidity to forecast 3–90 days ahead.',goal:'Open-ended science sandbox',init:{moisture:52,temp:23,ppfd:160,hours:10,rh:55,days:30,startHealth:80},check:null},
       {id:'m1',name:'🌱 Mission 1: Grow a New Monstera Leaf in 30d',plantId:'plant-monstera',room:'living',desc:'Your Monstera starts in a dim, overwatered living-room corner. Tune light, temperature, and moisture to spark a healthy new leaf within 30 days!',goal:'Day 30 health ≥ 84, zero root rot/etiolation, and new leaf triggered',init:{moisture:84,temp:17,ppfd:35,hours:7,rh:45,days:30,startHealth:68},check:r=>r.days>=30&&r.score>=84&&!r.flags.rotRisk&&!r.flags.etiolRisk&&r.flags.newLeafDay>0},
       {id:'m2',name:'🚑 Mission 2: Rescue a Waterlogged Pothos in 14d',plantId:'plant-pothos',room:'bedroom',desc:'Sitting at 90% soggy moisture in a chilly 14 °C room, this Golden pothos is sliding into root rot. Restore root oxygen within 14 days!',goal:'Day 14 health ≥ 78 with root-rot risk cleared',init:{moisture:90,temp:14,ppfd:30,hours:6,rh:72,days:14,startHealth:52},check:r=>r.days>=14&&r.score>=78&&!r.flags.rotRisk},
       {id:'m3',name:'☀️ Mission 3: Compact Jade Plant for 60 Days',plantId:'plant-jade',room:'balcony',desc:'Keep a Jade plant compact and firm for 60 days using high DLI and dry-cycle watering—zero etiolation and zero stem rot.',goal:'Day 60 health ≥ 85, zero etiolation & zero rot risk',init:{moisture:76,temp:19,ppfd:55,hours:7,rh:62,days:60,startHealth:66},check:r=>r.days>=60&&r.score>=85&&!r.flags.etiolRisk&&!r.flags.rotRisk},
       {id:'m4',name:'❄️ Mission 4: Save a Calathea in Winter Radiator Heat',plantId:'plant-peacock-calathea',room:'bedroom',desc:'Radiators pushed room heat to 27 °C and humidity down to 24%, scorching Peacock calathea tips. Balance VPD and soft light for 30 days!',goal:'Day 30 health ≥ 82, zero dry-tip or scorch stress',init:{moisture:24,temp:27,ppfd:290,hours:10,rh:24,days:30,startHealth:62},check:r=>r.days>=30&&r.score>=82&&!r.flags.dryTipRisk&&!r.flags.scorchRisk&&!r.flags.wiltRisk},
       {id:'m5',name:'🌸 Mission 5: Keep Phalaenopsis Buds Safe (45d)',plantId:'plant-phalaenopsis',room:'office',desc:'Cold drafts (12 °C) and soaked moss threaten fresh orchid buds. Dial in steady warmth, gentle light, and aerated bark moisture.',goal:'Day 45 health ≥ 84, zero chilling & zero root rot',init:{moisture:82,temp:12,ppfd:35,hours:6,rh:32,days:45,startHealth:64},check:r=>r.days>=45&&r.score>=84&&!r.flags.coldRisk&&!r.flags.rotRisk&&!r.flags.dryTipRisk},
       {id:'m6',name:'🏢 Mission 6: Thrive on a Dim North Desk (30d)',plantId:'plant-cast-iron-plant',room:'office',desc:'Under a low-light north office desk (PPFD ≤ 110), beginners kill plants by overwatering. Keep a pet-safe Cast iron plant thriving for 30 days!',goal:'With PPFD ≤ 110, reach Day 30 health ≥ 82 & zero root rot',init:{moisture:82,temp:21,ppfd:70,hours:8,rh:45,days:30,startHealth:70},check:r=>r.days>=30&&r.ppfd<=110&&r.score>=82&&!r.flags.rotRisk},
     ],
     refs:[
       'Faust, J. E. & Logan, J. (2018). Daily Light Integral: A Research Review and High-Resolution Maps of the United States. HortScience, 53(9), 1250–1257.',
       'Monteith, J. L. & Unsworth, M. H. (2013). Principles of Environmental Physics (4th ed., Academic Press) / Tetens equation — VPD & transpiration.',
       'van Iersel, M. W., Chappell, M., & Lea-Cox, J. D. (2013). Sensors for Improved Efficiency of Irrigation in Greenhouse and Nursery Production. HortTechnology, 23(6), 735–743.',
       'Bilderback, T. E. et al. (2005). Healthy Substrates Need Physicals Too! HortTechnology, 15(4), 747–751 — container air-filled porosity & root hypoxia.',
       'Yan, W. & Hunt, L. A. (1999). Modelling the Temperature Response of Plants Using Cardinal Temperatures. Annals of Botany, 84(5), 607–614.',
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
   let curMission=T.missions[1]; // Default to Mission 1 so user immediately sees an exciting challenge!
   let state={...curMission.init,plantId:curMission.plantId,room:curMission.room};
   let playTimer=null,playDay=null;

   // Build Right-Side Controls Panel (simSide)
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
         <label class="gsim-row"><span class="gsim-row-top"><span>${T.moistLbl}</span><span class="gsim-val" id="gsim-v-moist"></span></span><input type="range" id="gsim-moisture" min="5" max="95" step="1"></label>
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
   const briefEl=simSide.querySelector('#gsim-brief');
   const starsEl=simSide.querySelector('#gsim-stars');
   const inpMoist=simSide.querySelector('#gsim-moisture');
   const inpTemp=simSide.querySelector('#gsim-temp');
   const inpPpfd=simSide.querySelector('#gsim-ppfd');
   const inpHours=simSide.querySelector('#gsim-hours');
   const inpRh=simSide.querySelector('#gsim-rh');
   const daysBar=simSide.querySelector('#gsim-days');
   const playBtn=simSide.querySelector('#gsim-play');
   const resetBtn=simSide.querySelector('#gsim-reset');

   for(const m of T.missions){
     missionSel.append(el('option',m.name,{value:m.id}));
   }
   for(const p of catalog.values()){
     plantSel.append(el('option',p.name,{value:p.id}));
   }
   for(const d of [7,14,30,45,60,90]){
     const b=el('button',d+T.dayUnit,{type:'button'});
     b.dataset.days=String(d);
     b.onclick=()=>{stopPlay();state.days=d;run();};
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
     plantWrap.hidden=curMission.id!=='free';
     inpMoist.value=String(state.moisture);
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
     simSide.querySelector('#gsim-v-temp').textContent=`${state.temp} °C`;
     simSide.querySelector('#gsim-v-light').textContent=`${state.ppfd} µmol/m²/s · ${T.lightBands(state.ppfd)}`;
     simSide.querySelector('#gsim-v-hours').textContent=`${state.hours} h`;
     simSide.querySelector('#gsim-v-rh').textContent=`${state.rh}%`;
     simSide.querySelector('#gsim-v-days').textContent=`${state.days}${T.dayUnit}`;
     syncInputs();

     // Update Live 3D Room Stage!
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
       score:pt.health,
       day:showDay,
       totalDays:res.days,
       visualState:vis,
     });

     // Build symptoms & adjustments
     const notes=[];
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

     // Key milestones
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
       <div class="gsim-report" id="gsim-report" data-mission="${curMission.id}" data-passed="${passed===true?'true':'false'}">
         <div class="gsim-verdict" data-tier="${tier}">
           <div class="gsim-verdict-top">
             <h3>${badgeTxt} · ${T.stateNames[res.visualState]}</h3>
             <span class="gsim-score-pill" id="gsim-score">${res.score}/100</span>
           </div>
           <p>${notes[0]}</p>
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
   }

   missionSel.onchange=()=>{
     stopPlay();
     curMission=T.missions.find(m=>m.id===missionSel.value)||T.missions[0];
     state={...curMission.init,plantId:curMission.plantId,room:curMission.room};
     run();
   };
   plantSel.onchange=()=>{stopPlay();state.plantId=plantSel.value;run();};
   inpMoist.oninput=()=>{stopPlay();state.moisture=Number(inpMoist.value);run();};
   inpTemp.oninput=()=>{stopPlay();state.temp=Number(inpTemp.value);run();};
   inpPpfd.oninput=()=>{stopPlay();state.ppfd=Number(inpPpfd.value);run();};
   inpHours.oninput=()=>{stopPlay();state.hours=Number(inpHours.value);run();};
   inpRh.oninput=()=>{stopPlay();state.rh=Number(inpRh.value);run();};
   resetBtn.onclick=()=>{stopPlay();state={...curMission.init,plantId:curMission.plantId,room:curMission.room};run();};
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
   if(stage.getMode()==='sim')run();
   window.plantCareSim={simulatePlant,calcDli,calcVpd};
 }

 if(window.garden3dStage)init();
 else window.addEventListener('garden3d:ready',init,{once:true});
})();
