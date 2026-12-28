const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function pestsFaqs(i) {
  const rows = [
    [
      '为什么只喷了一次杀虫剂，过一周虫子又卷土重来了？',
      '几乎所有室内害虫（红蜘蛛、介壳虫、蓟马、白粉虱）的虫卵外壳或土壤里的幼虫都不受常规接触型喷剂影响。第 1 天清掉成虫后，隐藏的卵会在 5–7 天内孵化出新一代。必须按「第 1 天 → 第 6 天 → 第 13 天 → 第 21 天复查」连续完成 3 轮处理，才能彻底打断繁殖周期。',
      'Why do houseplant pests come right back a week after spraying?',
      'Most contact sprays—including insecticidal soap, horticultural oil, and rubbing alcohol—kill active adults and nymphs but do not penetrate pest eggs or soil-dwelling pupae. Hatching takes 5–7 days indoors, so a single treatment leaves the next wave intact. Repeat on Day 1, Day 6, and Day 13, then inspect on Day 21 to break the life cycle.',
      'Perché i parassiti delle piante tornano dopo una settimana dal primo trattamento?',
      'Quasi tutti i trattamenti da contatto eliminano gli adulti ma non distruggono le uova né le pupe nascoste nel terriccio. Le uova si schiudono in 5–7 giorni: per interrompere il ciclo occorrono 3 passaggi (Giorno 1, Giorno 6 e Giorno 13) con controllo finale al Giorno 21.',
    ],
    [
      '家里有猫狗，室内除虫最安全的居家方法有哪些？',
      '首选无毒物理与生物法：① 隔离病盆并在浴室花洒下用微温水流反复冲洗叶背；② 用 70% 医用酒精棉签点擦介壳虫/粉蚧（擦后通风晾干，勿让宠物舔食）；③ 针对小黑飞用黄色粘虫板 + 盆土控干 + 苏云金杆菌以色列亚种（BTI 蚊虫缓释颗粒，对猫狗安全）；④ 必要时选用标明宠物安全、不含菊酯与精油的钾盐杀虫皂，并等叶面完全干透后再放回客厅。',
      'What are the safest indoor pest treatments for homes with cats and dogs?',
      'Start with mechanical and biological controls: isolate the pot and shower leaf undersides with lukewarm water, dab mealybugs or scale with a 70% isopropyl alcohol cotton swab (keep pets away until dry), use yellow sticky traps plus BTI (Bacillus thuringiensis israelensis) soil drench for fungus gnats, and choose fragrance-free potassium-salts insecticidal soap—never pyrethroid or essential-oil sprays around cats.',
      'Quali sono i rimedi antiparassitari più sicuri in casa con cani e gatti?',
      'Parti sempre da metodi meccanici e biologici: isola il vaso e risciacqua bene il retro delle foglie sotto la doccia tiepida, rimuovi la cocciniglia con cotton fioc e alcol al 70% (tenendo lontani gli animali finché asciuga), usa trappole cromotropiche gialle e BTI contro gli sciaridi e preferisci sapone molle potassico senza profumi né piretroidi.',
    ],
    [
      '喷完苦楝油或杀虫皂后叶片反而大片发黑晒伤怎么办？',
      '苦楝油与矿物油类在直射阳光或强补光灯下会产生镜片效应和气孔堵塞，导致数小时内剧烈灼伤；而带白粉的多肉（景天、玉露）和娇嫩蕨类对油剂与酒精尤其敏感。每次喷施前务必移到阴凉散射光处、先选 1 片隐蔽老叶做 24 小时小面积试喷，并避开高温直晒 24–48 小时。',
      'Why did my plant leaves turn black or scorched right after spraying neem oil or soap?',
      'Oils and concentrated soaps damage leaf cuticles under direct sun, strong grow lights, or heat above 29°C (85°F), and can strip protective farina from succulents or burn thin fern fronds. Always spray in shade at dusk, patch-test one hidden leaf for 24 hours first, and keep foliage out of direct sun for 24–48 hours.',
      'Perché le foglie si sono bruciate o annerite dopo aver spruzzato olio di neem o sapone?',
      'Oli e saponi concentrati provocano ustioni fogliari se esposti al sole diretto, a lampade potenti o a temperature elevate, e rovinano la pruina delle succulente e le fronde delicate delle felci. Tratta sempre la sera all’ombra, fai prima una prova su una foglia per 24 ore ed evita il sole diretto per 24–48 ore.',
    ],
    [
      '土表小黑飞和叶片小白点（红蜘蛛/蓟马），怎么在 60 秒内快速分清？',
      '看位置和动作就能一眼分清：小黑飞只在潮湿土表爬行或贴着盆边缓慢低飞，叶片本身无细网无银斑，插一片生土豆在土表过夜就能看到透明幼虫；红蜘蛛藏在干热环境的叶背并结极细丝网，把白纸垫在叶下轻拍会出现会爬行的微小红褐小点；蓟马多见于新叶正面银白色刮痕配黑胡椒状小黑点粪便。',
      'How can I tell fungus gnats, spider mites, and thrips apart in 60 seconds?',
      'Check location and do one quick test: fungus gnats crawl on damp soil and hover clumsily around pots (press a raw potato slice onto soil overnight to spot translucent larvae); spider mites hide under dry leaves with fine silk webbing (tap a leaf over white paper to see moving specks); thrips leave silvery scraped streaks studded with tiny black pepper-like frass dots on new foliage.',
      'Come distinguere sciaridi, ragnetto rosso e tripidi in 60 secondi?',
      'Osserva dove si trovano e fai una prova rapida: gli sciaridi volano lenti vicino al terriccio umido (una fettina di patata sul terreno attira le larve in una notte); il ragnetto rosso vive sotto le foglie con ragnatele sottilissime (scuotendo su un foglio bianco si vedono puntini che si muovono); i tripidi lasciano striature argentee con puntini neri sulle foglie giovani.',
    ],
  ];
  return rows.map((r) => ({ q: r[i * 2], a: r[i * 2 + 1] }));
}

export function pestsFaqJsonLd(i, canonical) {
  const items = pestsFaqs(i);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${canonical}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
  return `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`;
}

export function renderPestsHub(i, url, t) {
  const pests = [
    {
      id: 'fungus-gnats',
      clue: 'flies',
      loc: 'soil',
      risk: 'soil',
      riskLabel: t('土传 · 优先控湿', 'Soil-borne · Moisture fix', 'Dal terriccio · Riduci umidità'),
      name: t('小黑飞（蕈蚊）', 'Fungus Gnats', 'Moscerini dei funghi (Sciaridi)'),
      latin: 'Bradysia spp.',
      clueSummary: t('潮湿土表爬行或贴盆缓慢低飞的微小黑色飞虫，常伴随长期未干透的泥炭土。', 'Tiny dark flies crawling on damp potting mix or hovering lazily near pots and windows.', 'Piccoli moscerini scuri che camminano sul terriccio umido o volano lenti attorno ai vasi.'),
      confirm: t('切一片 5 mm 厚的生土豆片贴在土表静置一夜：若翌晨背面爬满 2–5 mm 半透明黑头小幼虫，即可 100% 确诊。', 'Press a raw 5 mm potato slice onto damp soil overnight: tiny translucent larvae with black heads on the underside confirm fungus gnats 100%.', 'Appoggia una fettina di patata cruda sul terriccio umido per una notte: se al mattino sotto ci sono piccole larve traslucide con testa nera, sono sciaridi.'),
      petSafe: t('对猫狗最安全方案：先让表土 3–5 cm 彻底干透（不伤植物前提下），花盆边插黄色粘虫板抓成虫，再用 BTI 生物缓释颗粒（苏云金杆菌以色列亚种，对宠物和人完全无毒）泡水浇土 2–3 次杀灭幼虫。', 'Pet-safe protocol: let top 3–5 cm of soil dry out, place yellow sticky traps at pot level for adults, and water 2–3 times with BTI (Bacillus thuringiensis israelensis) mosquito-bit tea to wipe out soil larvae safely.', 'Metodo sicuro per animali: lascia asciugare i primi 3–5 cm di terriccio, usa trappole cromotropiche gialle per gli adulti e irriga 2–3 volte con acqua trattata con BTI (innocuo per cani e gatti) per eliminare le larve.'),
      timeline: [
        t('第 1 天：停止频繁浇水并倒空托盘，表土插黄板抓成虫，下次该浇水时用 BTI 水彻底浇透。', 'Day 1: Pause top watering, empty saucers, add yellow sticky traps, and drench with BTI tea at the next scheduled soak.', 'Giorno 1: Sospendi le bagnature frequenti, svuota i sottovasi, inserisci trappole gialle e irriga con BTI al prossimo turno.'),
        t('第 7 天：重复一次 BTI 浇土并检查换新黄板，若土表有腐烂落叶及时清理干净。', 'Day 7: Repeat BTI soil drench, clear decaying fallen leaves from the soil surface, and check trap count.', 'Giorno 7: Ripeti il trattamento BTI nel terriccio, rimuovi foglie marce dalla superficie e controlla le trappole.'),
        t('第 14–21 天：做第 3 轮 BTI 巩固并改用浸盆法（底部吸水）保持表土干燥；连续 7 天无新飞虫即根除。', 'Days 14–21: Apply a 3rd BTI drench and switch to bottom watering so the top layer stays dry; 7 fly-free days means clear.', 'Giorni 14–21: Esegui il 3° passaggio BTI e passa all’annaffiatura dal basso per tenere asciutta la superficie.'),
      ],
      mistake: t('只靠喷洒叶面或往土里倒醋/洗洁精——成虫在土外飞、幼虫在土里啃腐殖质，盲目往湿土里浇液体只会让土更潮湿、爆更多小黑飞并诱发烂根。', 'Spraying leaves or pouring vinegar/dish soap into soggy soil—this never breaks the larval cycle and keeps potting mix even wetter, worsening both gnats and root rot.', 'Spruzzare le foglie o versare aceto/detersivo nel terreno: non elimina le larve e mantiene il substrato ancora più bagnato favorendo il marciume.'),
      keywords: t('小黑飞 蕈蚊 黑虫 飞虫 土表 幼虫', 'fungus gnats tiny black flies soil larvae potting mix', 'moscerini sciaridi terriccio umido larve moscerini neri'),
    },
    {
      id: 'spider-mites',
      clue: 'webbing',
      loc: 'underside',
      risk: 'high',
      riskLabel: t('高传染 · 立即隔离', 'High spread · Isolate now', 'Alta diffusione · Isola subito'),
      name: t('红蜘蛛（二斑叶螨）', 'Spider Mites', 'Ragnetto rosso'),
      latin: 'Tetranychus urticae',
      clueSummary: t('叶面出现密密麻麻失绿针尖小白点，叶背或叶柄分叉处可见极细白色丝网，暖气/干燥房高发。', 'Fine yellow/pale stippling across leaves plus faint silky webbing under leaves or at petiole joints—thrives in dry heated air.', 'Fitta punteggiatura giallastra sulle foglie e sottilissime ragnatele sul retro o sui piccioli, tipiche di stanze calde e secche.'),
      confirm: t('白纸轻拍测试：把一张纯白 A4 纸垫在发黄叶片下方轻弹 3 下；若纸上掉落极细红褐色或浅黄色微粒，且静置 10 秒后开始爬行，即为红蜘蛛。', 'White-paper tap test: hold plain white paper beneath a stippled leaf and tap firmly 3 times. Tiny reddish or tan dust specks that begin crawling within 10 seconds confirm spider mites.', 'Prova del foglio bianco: scuoti una foglia punteggiata sopra un foglio bianco. Se minuscoli puntini rossastri o chiari iniziano a muoversi entro 10 secondi, è ragnetto rosso.'),
      petSafe: t('对猫狗最安全方案：立刻隔离！先套塑料袋护住盆土，搬到淋浴间用微温水流重点强力冲洗叶背与叶腋（冲掉 80% 虫口与丝网），晾干后在阴凉处用无香钾盐杀虫皂全面喷透叶背，同时把周边湿度提升到 50%+。', 'Pet-safe protocol: isolate immediately! Wrap the pot soil in a bag, shower leaf undersides thoroughly with lukewarm water (dislodges ~80% of mites and webbing), let dry, then coat undersides with fragrance-free insecticidal potassium soap in shade and raise room RH above 50%.', 'Metodo sicuro per animali: isola subito il vaso, proteggi il terriccio con un sacchetto e lava con forza il retro delle foglie sotto la doccia tiepida (rimuove l’80% degli acari); una volta asciutto applica sapone potassico neutro all’ombra e alza l’umidità sopra il 50%.'),
      timeline: [
        t('第 1 天：隔离病盆并彻底冲洗全株叶背，剪除严重黄化结网的老叶，阴凉处喷透杀虫皂并静置晾干。', 'Day 1: Isolate pot, prune heavily webbed leaves, blast all leaf undersides in the shower, and apply insecticidal soap in shade.', 'Giorno 1: Isola la pianta, rimuovi le foglie più colpite, fai una doccia energica sul retro delle foglie e applica sapone potassico all’ombra.'),
        t('第 5 天：高温干燥环境下螨卵 3–5 天就孵化！必须再次冲洗 + 喷透叶背与叶柄缝隙。', 'Day 5: In warm dry rooms eggs hatch in just 3–5 days—repeat the thorough underside rinse and soap spray.', 'Giorno 5: Al caldo le uova si schiudono in 3–5 giorni: ripeti doccia e trattamento sul retro delle foglie.'),
        t('第 10 天 & 第 21 天：第 10 天完成第 3 轮处理；第 21 天再做一次白纸轻拍测试确认零爬行微粒再解除隔离。', 'Days 10 & 21: Complete round 3 on Day 10; repeat the white-paper tap test on Day 21 before returning the pot near other plants.', 'Giorni 10 e 21: Terzo trattamento al Giorno 10; ripeti la prova del foglio bianco al Giorno 21 prima di rimettere la pianta vicino alle altre.'),
      ],
      mistake: t('只朝叶面轻喷水雾而不冲洗叶背——短暂喷水既冲不掉藏在丝网下的螨虫，也提高不了持续湿度；另外在强光下喷油剂会瞬间烧叶。', 'Lightly misting the top of leaves instead of washing undersides—misting never dislodges mites beneath webbing, and spraying oil in direct sunlight scorches leaves within hours.', 'Nebulizzare leggermente sopra le foglie senza lavare il retro: non rimuove gli acari e non alza stabilmente l’umidità; inoltre gli oli al sole bruciano le foglie.'),
      keywords: t('红蜘蛛 叶螨 丝网 白点 干热', 'spider mites fine webbing stippling yellow specks dry air', 'ragnetto rosso acari ragnatele puntini gialli aria secca'),
    },
    {
      id: 'mealybugs',
      clue: 'cotton',
      loc: 'joints',
      risk: 'high',
      riskLabel: t('高传染 · 易藏缝隙', 'High spread · Hides in crevices', 'Alta diffusione · Si nasconde nei nodi'),
      name: t('粉蚧（白色棉絮状介壳虫）', 'Mealybugs', 'Cocciniglia cotonosa'),
      latin: 'Pseudococcus spp.',
      clueSummary: t('叶腋、茎节、新叶卷筒内或花盆边缘出现一团团白色棉絮/蜡粉状软虫，常伴随透明黏手蜜露。', 'White cottony or waxy tufts tucked into stem joints, unfurling leaves, and pot rims, often with sticky honeydew.', 'Batuffoli bianchi simili a cotone o cera nascosti nei nodi, nelle ascelle fogliari e sotto il bordo del vaso, spesso con melata appiccicosa.'),
      confirm: t('用牙签或棉签轻触白团：若像拉丝棉花一样有弹性且沾上 70% 酒精后立刻变深褐或溶解露出身躯，即可确诊为粉蚧（珍珠岩则是硬脆颗粒）。', 'Touch a white tuft with a toothpick or 70% alcohol swab: cottony wax that dissolves on alcohol contact to reveal a soft tan/pink oval bug confirms mealybugs (unlike hard perlite crumbs).', 'Tocca un batuffolo bianco con un cotton fioc imbevuto di alcol al 70%: se la cera si scioglie subito rivelando un insetto ovale morbido, è cocciniglia cotonosa.'),
      petSafe: t('对猫狗最安全方案：隔离病盆，用 70% 医用酒精棉签逐一精准点杀所有肉眼可见的白色虫团（酒精瞬间破蜡层灭虫、几分钟挥发不留残毒；带粉多肉切忌大面积喷洒以免洗掉白粉），随后温水冲洗叶面并在阴凉处喷一次钾盐杀虫皂。', 'Pet-safe protocol: isolate pot, dab every visible white tuft directly with a 70% isopropyl alcohol cotton swab (dissolves waxy armor instantly and evaporates cleanly—never drench powdery succulents), rinse sticky honeydew, and follow with shade-applied insecticidal soap.', 'Metodo sicuro per animali: isola il vaso, rimuovi ogni batuffolo toccandolo con un cotton fioc e alcol al 70% (scioglie subito la cera protettiva ed evapora rapidamente; evita di spruzzarlo su succulente con pruina), poi pulisci la melata e applica sapone potassico all’ombra.'),
      timeline: [
        t('第 1 天：彻底隔离，翻开叶鞘、新叶卷筒和盆沿底边逐一酒精点擦，同时检查盆土表层有无根粉蚧。', 'Day 1: Isolate plant, inspect leaf sheaths, unfurling scrolls, and pot rims, swab every bug with 70% alcohol, and peek at top roots.', 'Giorno 1: Isola la pianta, controlla guaine fogliari, germogli e bordi del vaso, elimina ogni insetto con alcol al 70% e controlla il colletto.'),
        t('第 7 天：粉蚧若虫极小会从缝隙爬出，再次用手电斜照检查所有茎节并酒精点杀 + 杀虫皂轻喷。', 'Day 7: Tiny crawler nymphs emerge from crevices—inspect all nodes with a flashlight, spot-swab survivors, and apply insecticidal soap.', 'Giorno 7: Le giovani neanidi escono dalle fessure: ispeziona i nodi con una torcia, elimina i residui con alcol e passa sapone potassico.'),
        t('第 14–21 天：每周复检 1 次持续 3 周，连擦盆外壁与窗台托盘，确认无新棉絮再回归花架。', 'Days 14–21: Weekly flashlight checks for 3 straight weeks (plus wipe pot rim and saucer); return to shelf after 2 clean inspections.', 'Giorni 14–21: Controlli settimanali per 3 settimane (pulisci anche vaso e sottovaso) prima di riunire la pianta alle altre.'),
      ],
      mistake: t('只擦叶面却忘了检查花盆外壁凹槽、托盘底部和未展开的新叶卷心——粉蚧极擅长把卵囊藏在暗缝里导致反复爆发。', 'Wiping leaves while skipping pot rims, saucers, and tight leaf sheaths—mealybugs hide egg sacs in dark crevices and re-colonize fast.', 'Pulire solo le foglie dimenticando il bordo del vaso, il sottovaso e le guaine dei germogli dove restano le uova.'),
      keywords: t('粉蚧 白色棉絮 棉花 介壳虫 蜜露', 'mealybugs white cottony fuzz sticky crevices alcohol', 'cocciniglia cotonosa batuffoli bianchi cotone melata nodi'),
    },
    {
      id: 'scale',
      clue: 'bumps',
      loc: 'joints',
      risk: 'medium',
      riskLabel: t('中传染 · 硬壳难透药', 'Moderate spread · Armored shell', 'Diffusione media · Scudo resistente'),
      name: t('盾蚧与硬壳介壳虫', 'Armored & Soft Scale', 'Cocciniglia a scudetto'),
      latin: 'Coccoidea',
      clueSummary: t('茎干、叶脉或叶背紧紧贴着棕色/米色椭圆小硬壳凸起，不会移动，下方叶片与桌面常发亮黏手。', 'Immobile brown, tan, or beige oval bumps stuck tightly along woody stems and leaf midribs, often with sticky glossy sap below.', 'Piccoli scudetti ovali marroni o beige immobili attaccati a fusti e nervature, spesso con melata lucida e appiccicosa sotto le foglie.'),
      confirm: t('指甲轻刮测试：用指甲或湿棉签轻轻一推，硬壳会完整脱落且下方露出湿润浅色软体（不伤表皮），这就是介壳虫；若是植物自身木质化斑点或水肿瘤则推不动、强抠会撕裂叶肉。', 'Fingernail flick test: gently nudge a bump with a fingernail or alcohol swab—scale pops off cleanly without tearing leaf skin, whereas natural corking or oedema blisters stay fused to plant tissue.', 'Prova dell’unghia: spingi delicatamente una crosticina con un cotton fioc o un’unghia; la cocciniglia si stacca intera senza lacerare il tessuto, a differenza della suberificazione naturale.'),
      petSafe: t('对猫狗最安全方案：成虫蜡质硬壳挡水挡药，直接喷药几乎无效！必须先用 70% 酒精棉签或软毛旧牙刷人工刮除所有硬壳，再擦净下方蜜露防止煤污病，随后每隔 7 天在阴凉处喷无香杀虫皂专门消灭刚孵化的无壳若虫。', 'Pet-safe protocol: adult armor blocks sprays—physically scrape off every bump with a 70% alcohol swab or soft toothbrush first, wipe sticky honeydew off leaves and table, then spray fragrance-free insecticidal soap every 7 days to hit vulnerable newly hatched crawlers.', 'Metodo sicuro per animali: lo scudo blocca gli spray; rimuovi prima manualmente tutti gli scudetti con alcol al 70% o uno spazzolino morbido, lava la melata e applica sapone potassico ogni 7 giorni contro le giovani forme mobili.'),
      timeline: [
        t('第 1 天：隔离病盆，沿主茎、叶柄和主叶脉人工刮除全部硬壳，湿布擦掉所有黏腻蜜露。', 'Day 1: Isolate pot, manually scrape every scale bump along stems and midribs with alcohol swabs, and wash away sticky sap.', 'Giorno 1: Isola la pianta, rimuovi manualmente ogni scudetto lungo fusti e nervature con alcol e lava la melata.'),
        t('第 7 天：检查有没有漏网硬壳或新出现的极小扁平嫩虫，全面喷施阴凉处杀虫皂。', 'Day 7: Re-check stems for missed bumps and spray undersides/stems with insecticidal soap to stop emerging crawlers.', 'Giorno 7: Ricontrolla fusti e nervature e applica sapone potassico contro le nuove neanidi appena schiuse.'),
        t('第 14–21 天：第 14 天再查刮一次并补喷；因介壳虫发育慢，满 3–4 周无新凸起再放回原位。', 'Days 14–21: Repeat inspection and soap pass on Day 14; watch through Week 3–4 since scale develops slowly.', 'Giorni 14–21: Ripeti controllo e lavaggio al Giorno 14 e monitora fino alla 3ª–4ª settimana.'),
      ],
      mistake: t('不人工刮壳就反复喷药——成虫的蜡质盾壳像防弹衣一样把药液挡在外面；同时别把木质茎正常皮孔误当介壳虫抠伤树皮。', 'Spraying repeatedly without scraping off armored adults first—their waxy shields repel sprays; also avoid scraping normal woody lenticels off tree bark.', 'Spruzzare senza staccare prima gli scudetti adulti: la corazza cerosa li protegge completamente; evita però di graffiare le lenticelle naturali dei fusti legnosi.'),
      keywords: t('介壳虫 盾蚧 棕色硬壳 凸起 黏手 蜜露', 'scale insects brown bumps sticky sap armored shells', 'cocciniglia a scudetto crosticine marroni melata fusti'),
    },
    {
      id: 'thrips',
      clue: 'silvery',
      loc: 'underside',
      risk: 'high',
      riskLabel: t('高传染 · 会飞难缠', 'High spread · Winged & persistent', 'Alta diffusione · Alati e tenaci'),
      name: t('蓟马', 'Thrips', 'Tripidi'),
      latin: 'Thysanoptera',
      clueSummary: t('新叶与嫩叶出现银白色或青铜色刮痕斑块、叶形扭曲畸形，斑块上散落极细黑胡椒状小黑点粪便。', 'Silvery or bronzed scraped patches and distorted new leaves dotted with tiny black pepper-like frass specks.', 'Chiazze argentee o bronzee e foglie nuove deformate cosparse di minuscoli puntini neri simili a pepe.'),
      confirm: t('拿手机微距或手电细看银白刮痕附近：能看到 1–2 mm 细长条形（淡黄幼体或深褐成虫）、动作敏捷像微型米粒的小虫，加上不会擦掉的银色刮伤表皮和针尖黑粪点即可确诊。', 'Inspect silvery patches under bright light: look for slender 1–2 mm rice-grain bugs (pale yellow larvae or dark slender adults) scurrying quickly next to tiny black tar-like specks.', 'Osserva le zone argentee con una luce forte: cerca insetti sottili e allungati di 1–2 mm (giallini o scuri) che corrono veloci accanto a puntini neri di escrementi.'),
      petSafe: t('对猫狗最安全方案：立即单间隔离并剪掉重度畸形的老叶/花苞（卵产在叶肉内部！）。用花洒彻底冲洗正反叶面，悬挂蓝色粘虫板监测成虫，每 5 天阴凉处喷透无香钾盐杀虫皂覆盖全部叶片与叶鞘；重症可考虑向植物专用的捕食螨（如斯氏钝绥螨，对宠物零毒）寻求生物防治。', 'Pet-safe protocol: quarantine in another room immediately, prune heavily scarred buds/leaves (eggs are laid inside leaf tissue), shower foliage thoroughly, add blue sticky traps, and spray fragrance-free insecticidal soap every 5 days—or release beneficial predatory mites (Amblyseius) for chemical-free control.', 'Metodo sicuro per animali: isola subito in un’altra stanza, pota i germogli più rovinati (le uova sono dentro la foglia), lava bene sotto la doccia, usa trappole blu e tratta con sapone potassico ogni 5 giorni oppure con acari predatori utili.'),
      timeline: [
        t('第 1 天：彻底隔离，剪除严重扭曲叶与花蕾（密封丢弃），淋浴强冲正反面 + 阴凉处喷透杀虫皂 + 挂蓝板。', 'Day 1: Quarantine immediately, bag and discard heavily damaged buds/leaves, shower plant, spray insecticidal soap, and place blue sticky traps.', 'Giorno 1: Quarantena immediata, elimina i germogli colpiti in un sacchetto chiuso, lava sotto la doccia, applica sapone potassico e trappole blu.'),
        t('第 5–6 天：叶肉里的卵孵化出幼体，必须做第 2 轮冲洗 + 喷皂，同时检查紧邻花架的其他龟背竹/蔓绿绒。', 'Days 5–6: Larvae hatch from inside leaf tissue—repeat full shower and soap spray, and inspect neighboring monstera or philodendrons.', 'Giorni 5–6: Le larve escono dal tessuto fogliare: ripeti lavaggio e trattamento e controlla tutte le piante vicine (soprattutto Monstera e filodendri).'),
        t('第 11 天 & 第 21 天：第 11 天第 3 轮处理 + 清理土表（部分蓟马在土表化蛹），第 21 天观察新展叶片光滑无银斑才算过关。', 'Days 11 & 21: Round 3 on Day 11 plus refresh top 2 cm of soil where pupae hide; confirm fresh unfurling leaves emerge clean by Day 21.', 'Giorni 11 e 21: Terzo passaggio al Giorno 11 rinnovando i primi 2 cm di terriccio; verifica che le nuove foglie crescano pulite al Giorno 21.'),
      ],
      mistake: t('因为成虫很小不容易看到就拖延隔离，或处理 1 次见好就收——蓟马把卵产在叶片组织里面且成虫会短距飞跳，不坚持 3 周极易传遍整屋天南星科植物。', 'Delaying quarantine or stopping after one spray—thrips lay eggs inside leaf cells and adults hop/fly easily across an entire aroid collection if not treated for 3 full weeks.', 'Rimandare la quarantena o fermarsi al primo trattamento: i tripidi depongono uova dentro le foglie e si spostano facilmente su tutta la collezione di aracee.'),
      keywords: t('蓟马 银斑 银白色 刮痕 黑点 畸形 龟背竹', 'thrips silvery streaks black dots frass distorted leaves monstera', 'tripidi striature argentee puntini neri foglie deformate monstera'),
    },
    {
      id: 'aphids',
      clue: 'clusters',
      loc: 'tips',
      risk: 'medium',
      riskLabel: t('中传染 · 聚堆嫩芽', 'Moderate spread · Clusters on tips', 'Diffusione media · Sui germogli'),
      name: t('蚜虫', 'Aphids', 'Afidi'),
      latin: 'Aphidoidea',
      clueSummary: t('成群扎堆趴在最嫩的新芽、花苞和茎尖上，梨形软体（绿、黑、黄或粉红色），常带白色蜕皮壳与黏手蜜露。', 'Clusters of soft pear-shaped green, black, yellow, or pink bugs packed on tender new shoots and flower buds, with white shed skins and sticky honeydew.', 'Colonie di piccoli insetti molli a forma di pera (verdi, neri o gialli) ammassati su germogli teneri e boccioli, con esuvie bianche e melata.'),
      confirm: t('翻开最新展开的嫩芽尖和花苞基部：若看到密密麻麻不爱动的小圆胖虫聚在一起，下方叶片还散落像头皮屑一样的白色空蜕皮壳，就是蚜虫。', 'Peek under the newest tender shoots and flower buds: tightly packed pear-shaped soft bugs plus tiny white papery shed skins on lower leaves confirm aphids immediately.', 'Controlla la punta dei nuovi germogli e i boccioli: colonie fitte di insetti molli con tante minuscole pellicine bianche (mute) sulle foglie sottostanti confermano gli afidi.'),
      petSafe: t('对猫狗最安全方案：蚜虫体壁最娇嫩、最好清！隔离后直接在水槽或花洒下用凉水/微温水把嫩芽上的虫群彻底冲掉（水冲就能清掉 90%），再在阴凉处给嫩梢补喷一次无香钾盐杀虫皂，5–7 天复喷一次即可稳妥根除。', 'Pet-safe protocol: aphids are soft-bodied and easy to knock down—isolate pot, blast shoots firmly under a sink tap or lukewarm shower (removes ~90% instantly), then mist tender tips with fragrance-free insecticidal soap in shade and repeat once 5–7 days later.', 'Metodo sicuro per animali: gli afidi hanno corpo tenero e si eliminano facilmente; isola il vaso, rimuovi la colonia con un getto d’acqua tiepida nel lavandino o in doccia (elimina il 90% subito) e applica sapone potassico all’ombra ripetendo dopo 5–7 giorni.'),
      timeline: [
        t('第 1 天：隔离病盆，剪掉个别严重卷曲的残花，水流彻底冲净嫩芽与叶背，阴凉处喷一次杀虫皂。', 'Day 1: Isolate pot, pinch heavily distorted flower spikes if needed, rinse clusters off under running water, and apply insecticidal soap in shade.', 'Giorno 1: Isola la pianta, elimina eventuali boccioli troppo compromessi, lava via le colonie con acqua corrente e passa sapone potassico all’ombra.'),
        t('第 6 天：检查新梢是否还有漏网个体（单只雌蚜即可孤雌繁殖），再次冲洗或补喷杀虫皂。', 'Day 6: Inspect new tips closely (a single missed aphid can reproduce without mating) and do a second quick rinse or soap pass.', 'Giorno 6: Ricontrolla le punte giovani (basta un singolo afide rimasto per riformare la colonia) e ripeti il passaggio.'),
        t('第 14 天：停施高氮肥避免催出过多娇嫩徒长芽吸引复发；连续一周嫩尖干净即可归位。', 'Day 14: Pause high-nitrogen fertiliser (which pushes soft aphid-magnet growth); return to shelf after a clean Week 2 check.', 'Giorno 14: Sospendi i concimi troppo ricchi di azoto che stimolano germogli teneri; se al 14° giorno è pulita, la pianta è guarita.'),
      ],
      mistake: t('一边除蚜虫一边猛施高氮液肥——高氮肥催出的柔嫩新梢含糖汁液最招蚜虫，会导致刚清完又反复回潮。', 'Feeding heavy nitrogen plant food during an outbreak—nitrogen surges produce tender, sap-rich shoots that trigger rapid aphid rebounds.', 'Concimare con molto azoto durante l’infestazione: i nuovi germogli teneri e zuccherini fanno esplodere di nuovo gli afidi.'),
      keywords: t('蚜虫 腻虫 嫩芽 花苞 蜜露 绿虫 黑虫', 'aphids shoots buds sticky clusters honeydew green black bugs', 'afidi germogli boccioli colonie melata insetti verdi neri'),
    },
    {
      id: 'whiteflies',
      clue: 'moths',
      loc: 'underside',
      risk: 'high',
      riskLabel: t('高传染 · 一碰成群飞', 'High spread · Cloud when shaken', 'Alta diffusione · Volano se toccati'),
      name: t('白粉虱', 'Whiteflies', 'Mosca bianca (Aleurodidi)'),
      latin: 'Aleyrodidae',
      clueSummary: t('轻碰花盆时从叶背呼啦飞起一群 1–2 mm 白色小飞蛾，叶背贴着半透明扁圆若虫且伴随发黏蜜露。', 'Clouds of tiny 1–2 mm white moth-like flies flutter up when leaves are brushed; translucent flat nymphs cling underneath with sticky honeydew.', 'Nuvole di minuscole farfalline bianche di 1–2 mm che si alzano in volo appena tocchi la pianta; sotto le foglie restano ninfe piatte e melata.'),
      confirm: t('轻摇枝叶 + 翻看叶背：一摇就炸起一群雪白微型飞虫，且翻开叶背可见米粒大小贴叶静止的浅黄/半透明小圆片若虫，即可确认是白粉虱（区别于只在土表爬的小黑飞）。', 'Shake test + underside check: a sudden flurry of tiny snowy-white flyers plus flat pale-green/translucent oval nymphs stuck to leaf undersides confirms whiteflies (unlike dark soil-hugging fungus gnats).', 'Scuoti la pianta e guarda il retro delle foglie: una nuvoletta di insetti bianchi alati insieme a scagliette ovali chiare sotto le foglie conferma la mosca bianca.'),
      petSafe: t('对猫狗最安全方案：趁清晨低温白粉虱不爱飞时，把花盆套袋移至浴室彻底冲洗叶背，或在叶边用小型手持吸尘器低档吸走飞虫，盆边挂黄色粘虫板抓成虫，再用无香钾盐杀虫皂每 5 天重点喷透叶背若虫与卵（连做 3–4 次）。', 'Pet-safe protocol: move the pot early in the morning when whiteflies are sluggish, rinse undersides thoroughly in the shower (or gently vacuum hovering adults on low suction), place yellow sticky traps near foliage, and spray leaf undersides with fragrance-free insecticidal soap every 5 days for 3–4 rounds.', 'Metodo sicuro per animali: sposta il vaso al mattino presto quando sono meno attive, lava bene il retro delle foglie in doccia, posiziona trappole cromotropiche gialle vicino alla chioma e applica sapone potassico sotto le foglie ogni 5 giorni per 3–4 cicli.'),
      timeline: [
        t('第 1 天：隔离并在清晨喷冲洗净叶背，插好黄色粘虫板抓残余成虫，阴凉处喷透杀虫皂。', 'Day 1: Isolate pot, wash leaf undersides in cool morning hours, set yellow sticky traps at leaf height, and spray insecticidal soap in shade.', 'Giorno 1: Isola il vaso, lava il retro delle foglie al mattino, metti trappole gialle all’altezza della chioma e tratta con sapone potassico.'),
        t('第 5 天：叶背半透明若虫和刚孵化的新成虫最易反弹，完成第 2 轮叶背喷皂并检查黄板。', 'Day 5: Re-spray leaf undersides with insecticidal soap to catch newly hatched nymphs before they grow wings.', 'Giorno 5: Ripeti il trattamento sul retro delle foglie per colpire le nuove ninfe prima che diventino adulte.'),
        t('第 10–21 天：第 10 天与第 15 天各补喷 1 次；第 21 天摇动枝叶无白虫飞起、叶背干净即可解除隔离。', 'Days 10–21: Apply rounds 3 and 4 on Days 10 & 15; shake foliage on Day 21—zero white flyers confirms eradication.', 'Giorni 10–21: Ripeti al Giorno 10 e al Giorno 15; al Giorno 21 scuoti la pianta per verificare che non voli più nulla.'),
      ],
      mistake: t('大白天直接把病盆在客厅端来端去或只喷叶正面——受惊的成虫会立刻四散飞到相邻所有盆栽上，而且 95% 的卵与若虫都躲在叶背。', 'Carrying the disturbed pot past other plants midday or spraying only the tops of leaves—adults scatter instantly and 95% of eggs and nymphs live underneath.', 'Spostare il vaso di giorno vicino ad altre piante o spruzzare solo sopra le foglie: gli adulti volano via subito e il 95% di uova e ninfe sta sotto le foglie.'),
      keywords: t('白粉虱 小白飞 飞蛾 叶背 蜜露', 'whiteflies tiny white flies fluttering moths underside honeydew', 'mosca bianca aleurodidi farfalline bianche retro foglie melata'),
    },
  ];

  const clues = [
    { id: 'all', label: t('全部视觉线索（查看全部 7 种）', 'All visual clues (show all 7 pests)', 'Tutti gli indizi visivi (7 parassiti)') },
    { id: 'flies', label: t('土表爬行或贴盆低飞的小黑虫', 'Tiny dark flies crawling on damp soil', 'Piccoli moscerini scuri sul terriccio umido') },
    { id: 'webbing', label: t('叶背极细丝网 + 针尖失绿小白点', 'Fine silk webbing + tiny pale stippling', 'Ragnatele sottili + puntini giallastri') },
    { id: 'cotton', label: t('叶腋/茎节白色棉絮或蜡粉虫团', 'White cottony or waxy tufts in crevices', 'Batuffoli bianchi cotonosi nei nodi') },
    { id: 'bumps', label: t('茎脉棕色椭圆硬壳凸起 + 黏手蜜露', 'Hard brown/tan bumps + sticky sap', 'Scudetti marroni immobili + melata') },
    { id: 'silvery', label: t('新叶银白色刮痕斑块 + 微小黑点粪便', 'Silvery scraped streaks + tiny black dots', 'Striature argentee + puntini neri') },
    { id: 'clusters', label: t('嫩芽/花苞聚堆软体绿黑小虫', 'Clusters of soft bugs on tender tips/buds', 'Colonie di insetti molli su germogli/boccioli') },
    { id: 'moths', label: t('轻碰枝叶惊起一群微型小白飞蛾', 'Tiny white moth-like flyers when shaken', 'Nuvoletta di farfalline bianche al tocco') },
  ];

  const locs = [
    { id: 'all', label: t('全部出没部位', 'All locations', 'Tutte le zone') },
    { id: 'soil', label: t('盆土表层与盆边', 'Soil surface & pot rim', 'Superficie terriccio e bordo vaso') },
    { id: 'underside', label: t('叶片背面与叶脉', 'Leaf undersides & veins', 'Retro delle foglie e nervature') },
    { id: 'joints', label: t('茎干、叶腋与隐蔽缝隙', 'Stem joints, axils & crevices', 'Fusti, nodi e ascelle fogliari') },
    { id: 'tips', label: t('最嫩新芽与花苞', 'Soft new shoots & flower buds', 'Nuovi germogli teneri e boccioli') },
  ];

  const payload = {
    pests,
    labels: {
      confirmTitle: t('60 秒居家确诊测试', '60-second confirmation test', 'Test di conferma in 60 secondi'),
      petSafeTitle: t('猫狗与家庭安全优先方案（无刺激化学药）', 'Pet-safe & fragrance-free first-line protocol', 'Protocollo sicuro per cani, gatti e casa'),
      timelineTitle: t('为什么喷一次会复发？3 周断代清除时间线', '3-week egg-cycle eradication timeline', 'Piano in 3 settimane per interrompere il ciclo delle uova'),
      mistakeTitle: t('最容易翻车的避坑提醒', 'Common mistake to avoid', 'Errore frequente da evitare'),
      linksTitle: t('配套诊断与养护工具', 'Companion diagnostic tools', 'Strumenti di supporto'),
      linkDiag: t('多症状叠加？打开综合诊断向导', 'Multiple symptoms? Open Diagnosis Wizard', 'Più sintomi? Apri la Diagnosi guidata'),
      linkHumidity: t('测房间干热与红蜘蛛风险（VPD 计算器）', 'Check dry-air spider-mite risk (VPD calc)', 'Calcola rischio aria secca (VPD)'),
      linkGuide: t('阅读室内病虫害隔离与防治全指南', 'Read full indoor pest-control guide', 'Leggi la guida completa ai parassiti'),
      statusFmt: t('匹配到 {shown} / {total} 种常见室内害虫 · 当前查看：{name}', 'Showing {shown} of {total} indoor pests · Viewing: {name}', 'Mostrati {shown} di {total} parassiti · Scheda attiva: {name}'),
      emptyTitle: t('当前筛选下暂无完全匹配的害虫', 'No exact pest match for those filters', 'Nessun parassita corrisponde ai filtri attuali'),
      emptyBody: t('请点击「重置筛选」或放宽出没部位，也可以直接打开综合症状诊断向导排查非虫害原因（如盐霜、水肿或根腐）。', 'Click Reset or broaden the location filter, or open our Symptom Diagnosis Wizard to rule out non-pest causes like mineral crust, oedema, or root rot.', 'Premi Ripristina o amplia il filtro zona, oppure apri la Diagnosi guidata per escludere cause non parassitarie come sali minerali o edema.'),
      copied: t('已复制当前虫害处理方案链接', 'Pest protocol link copied', 'Link protocollo parassiti copiato'),
      pngSaved: t('已导出 4:5 虫害清除方案卡（PNG）', 'Saved 4:5 Pest Protocol PNG card', 'Scheda antiparassitaria PNG 4:5 salvata'),
      pngEyebrow: t('绿植养护指南 · 室内害虫安全清除卡', 'PLANT CARE GUIDE · PEST ERADICATION CARD', 'GUIDA ALLE PIANTE · SCHEDA PARASSITI'),
      pngFooter: t('plant-care-guide.xyz/pests.html · 3 周断代复查', 'plant-care-guide.xyz/en-pests.html · 3-week egg-cycle plan', 'plant-care-guide.xyz/it-pests.html · Piano 3 settimane'),
      stepLabel: t('阶段', 'Step', 'Fase'),
      selectBtn: t('查看 3 周方案', 'View 3-week plan', 'Vedi piano 3 sett.'),
      selectedBtn: t('当前查看中', 'Viewing now', 'Scheda attiva'),
    },
  };

  const makeOpts = (list) => list.map((x, idx) => `<option value="${x.id}"${idx === 0 ? ' selected' : ''}>${esc(x.label)}</option>`).join('');

  const cardsHtml = pests
    .map(
      (p, idx) =>
        `<article class="ps-card${idx === 0 ? ' ps-card--active' : ''}" data-pest-card="${p.id}" data-clue="${p.clue}" data-loc="${p.loc}">
  <div class="ps-card__top"><span class="ps-risk ps-risk--${p.risk}">${esc(p.riskLabel)}</span></div>
  <h3>${esc(p.name)}</h3>
  <p class="ps-card__latin"><i>${esc(p.latin)}</i></p>
  <p class="ps-card__clue">${esc(p.clueSummary)}</p>
  <button type="button" class="ps-card__btn" data-select-pest="${p.id}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${esc(idx === 0 ? payload.labels.selectedBtn : payload.labels.selectBtn)}</button>
</article>`
    )
    .join('\n');

  const tableRows = pests
    .map(
      (p) =>
        `<tr><th scope="row">${esc(p.name)}<br><small><i>${esc(p.latin)}</i></small></th><td>${esc(p.clueSummary)}</td><td>${esc(p.confirm)}</td><td>${esc(p.riskLabel)}</td></tr>`
    )
    .join('\n');

  const faqs = pestsFaqs(i)
    .map(
      (item) =>
        `<details class="faq"><summary class="faq__q">${esc(item.q)}</summary><div class="faq__a"><p>${esc(
          item.a
        )}</p></div></details>`
    )
    .join('\n');

  const first = pests[0];

  return `<p class="hub-lead">${esc(
    t(
      '叶片冒白点、茎节长白棉絮、叶背发黏还是土表飞小黑虫？按肉眼可见的线索与出没部位秒查室内 7 大常见害虫，获取 60 秒居家确诊测试、猫狗安全无刺激处理法与 3 周断代清除时间线。',
      'Spot white fuzz, fine webbing, sticky sap, silvery streaks, or tiny soil flies? Match visual clues and hiding spots across the 7 most common indoor houseplant pests for a 60-second confirm test, pet-safe treatment plan, and 3-week egg-cycle timeline.',
      'Noti batuffoli bianchi, ragnatele sottili, melata appiccicosa, striature argentee o moscerini sul terriccio? Abbina gli indizi visivi tra i 7 principali parassiti da interno per ottenere prova in 60 secondi, rimedi sicuri per animali e piano in 3 settimane.'
    )
  )}</p>
<form id="ps-form" class="wl-controls" aria-label="${esc(t('筛选并识别室内植物常见害虫', 'Filter and identify common indoor plant pests', 'Filtra e identifica i parassiti delle piante da interno'))}">
  <div class="wl-grid-inputs">
    <label for="ps-clue">${esc(t('1. 最明显的视觉线索', '1. Most obvious visual clue', '1. Indizio visivo principale'))}
      <select id="ps-clue">${makeOpts(clues)}</select>
    </label>
    <label for="ps-loc">${esc(t('2. 主要出没部位', '2. Where you see it', '2. Dove si trova'))}
      <select id="ps-loc">${makeOpts(locs)}</select>
    </label>
    <label for="ps-query">${esc(t('3. 关键词快搜（按 / 键聚焦）', '3. Keyword filter (press / to focus)', '3. Cerca parola chiave (premi /)'))}
      <input type="search" id="ps-query" placeholder="${esc(t('如：小黑飞 / 白棉絮 / 丝网 / 黏手…', 'e.g. webbing, cotton, sticky, flies…', 'es. ragnatele, cotone, melata, moscerini…'))}">
    </label>
  </div>
  <div class="wl-actions">
    <output id="ps-status" aria-live="polite">${esc(
      payload.labels.statusFmt.replace('{shown}', '7').replace('{total}', '7').replace('{name}', first.name)
    )}</output>
    <div class="wl-action-btns">
      <button type="button" id="ps-copy" class="pet-swap-btn">${esc(t('复制除虫方案链接', 'Copy protocol link', 'Copia link'))}</button>
      <button type="button" id="ps-png" class="pet-swap-btn">${esc(t('保存 4:5 除虫卡 (PNG)', 'Save 4:5 card (PNG)', 'Salva scheda PNG'))}</button>
      <button type="button" id="ps-print" class="pet-swap-btn" data-print-sheet="1">${esc(t('打印除虫单', 'Print sheet', 'Stampa scheda'))}</button>
      <button type="button" id="ps-reset" class="clear-query" hidden>${esc(t('重置筛选', 'Reset filters', 'Ripristina'))}</button>
    </div>
    <span id="ps-copy-status" role="status" aria-live="polite" class="wl-copy-status"></span>
  </div>
</form>
<section class="hub-section" id="ps-cards-section">
  <h2>${esc(t('7 大室内植物害虫快速点选（点击卡片切换完整方案）', '7 major indoor pests (pick a card for its 3-week protocol)', '7 principali parassiti da interno (scegli una scheda)'))}</h2>
  <div id="ps-grid" class="ps-grid">
${cardsHtml}
  </div>
</section>
<section id="ps-result" class="cal-spotlight" data-pest="${first.id}" data-risk="${first.risk}" aria-live="polite">
  <span class="ps-risk ps-risk--${first.risk}">${esc(first.riskLabel)}</span>
  <h2>${esc(first.name)} (<i>${esc(first.latin)}</i>)</h2>
  <p>${esc(first.clueSummary)}</p>
  <div class="cal-grid">
    <article class="cal-card"><h3>${esc(payload.labels.confirmTitle)}</h3><p>${esc(first.confirm)}</p></article>
    <article class="cal-card"><h3>${esc(payload.labels.petSafeTitle)}</h3><p>${esc(first.petSafe)}</p></article>
  </div>
</section>
<section class="hub-section" id="ps-table-section">
  <h2>${esc(t('7 种室内常见害虫识别与确诊速查总表', 'Quick identification matrix for 7 indoor plant pests', 'Tabella comparativa di 7 parassiti da interno'))}</h2>
  <div class="table-scroll">
    <table class="cal-table ps-table">
      <thead>
        <tr>
          <th scope="col">${esc(t('害虫名称', 'Pest', 'Parassita'))}</th>
          <th scope="col">${esc(t('典型视觉线索', 'Visual clues', 'Indizi visivi'))}</th>
          <th scope="col">${esc(t('60 秒确诊方法', '60-second confirm test', 'Test in 60 secondi'))}</th>
          <th scope="col">${esc(t('传染与隔离级别', 'Spread & quarantine', 'Diffusione'))}</th>
        </tr>
      </thead>
      <tbody>
${tableRows}
      </tbody>
    </table>
  </div>
</section>
<section class="hub-section hub-note" id="ps-more-tools">
  <h2>${esc(t('延伸排查与环境防复发工具', 'Rule out non-pest issues & prevent flare-ups', 'Escludi altre cause e previeni ricadute'))}</h2>
  <p><a href="${url('diagnose')}">${esc(t('打开症状与虫害综合诊断向导 →', 'Open Interactive Symptom Diagnosis Wizard →', 'Apri la Diagnosi guidata sintomi →'))}</a> · <a href="${url('humidity')}">${esc(t('湿度与 VPD 计算器（测红蜘蛛干热风险）→', 'Humidity & VPD Calculator (spider-mite dry-air risk) →', 'Calcolatore umidità e VPD (rischio ragnetto rosso) →'))}</a> · <a href="${url('tools')}">${esc(t('全部 53 款免费工具 →', 'All 53 free tools →', 'Tutti i 53 strumenti gratuiti →'))}</a></p>
</section>
<section class="faq-section" id="ps-faq">
  <h2>${esc(t('室内植物除虫与宠物安全常见问题', 'Indoor pest identification & safe treatment FAQ', 'Domande frequenti su parassiti e rimedi sicuri'))}</h2>
  <div class="faq-list">
${faqs}
  </div>
</section>
<script type="application/json" id="pests-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>
<script defer src="js/share-card.js"></script>
<script defer src="js/pests.js"></script>`;
}
