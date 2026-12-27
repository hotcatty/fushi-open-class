const source={
 "63": "范圣玺",
 "64": "设计行为、认知与非遗文化",
 "65": "深圳湾文化广场 D/BAY",
 "67": "王云飞",
 "68": "产品设计、服务设计、用户体验",
 "69": "周天歌",
 "70": "音乐科技、智能艺术、科技伦理",
 "71": "AI 未来时尚工作坊",
 "73": "刘安",
 "74": "可持续时尚、智能可穿戴",
 "75": "敦煌元境",
 "76": "赵琦",
 "77": "社区再造、环境心理",
 "124": "https://www.youtube.com/watch?v=IE5ZxZINyZQ",
 "165": "Figma 基础与图形设计",
 "167": "界面设计与视觉层级",
 "169": "设计规范、组件与动态原型",
 "171": "AI 创作工具与设计实践",
 "175": "交互设计第 1 课",
 "179": "服务设计第 1 课",
 "187": "选题与用户研究",
 "191": "交互逻辑与原型",
 "195": "AI 辅助编程与试用",
 "199": "交互演示与作品集编排",
 "205": "现场调研与用户旅程",
 "209": "服务策略与服务蓝图",
 "213": "服务触点与情境演练",
 "217": "服务复盘与作品集编排"
};
const chapters=['解读复试作品集','怎么做作品集','如何面向未来','课程安排'],pages=[];
let chapter=0;
const page=(title,body,style='',steps=[],images=[])=>pages.push({title,body,style,steps,images,chapter});
const head=(title,css='')=>`<h1 class="headline" style="${css}">${title}</h1>`;
const titlePair=(left,right)=>head(left)+el(940,148,580,right,'','text-align:right;font-size:22px;color:var(--text);font-weight:450');
const sign=(x,y,w,s)=>el(x,y,w,tip(s));
const list=(rows,widths,hs=93,cls='',sz=33)=>rows.map(cols=>`<div class="line row ${cls}" style="min-height:${hs}px;font-size:22px">${cols.map((s,i)=>`<div style="width:${widths[i]}px">${s}</div>`).join('')}</div>`).join('');
const by=(x,y,w,words,size=22,cls='')=>el(x,y,w,words,cls,'font-size:'+Math.min(size,22)+'px;line-height:1.6');
const display=(x,y,w,words,size=28,style='')=>el(x,y,w,'<h1 style="font-size:'+(size===51||size>90?51:28)+'px;'+style+'">'+words+'</h1>');
const num=(i,cls='red')=>`<span class="num ${cls}">${pad(i)}</span>`;
const label=(x,y,w,t)=>el(x,y,w,t,'','font-size:22px;font-weight:530');
const vertical=(x,y,h)=>el(x,y,2,'','','background:var(--hr)',h);
page('复试作品集公开课',book,'cover',[],[]);
page('学院要求',()=>titlePair('研究生招生复试方案','2026 年示例 · 135700 设计　01 设计（珠海）')+
 el(99,264,605,`<div class="spread" style="font-size:22px;padding-bottom:20px"><b>复试内容</b><span>面试 · 300 分</span></div>`+
 list([['外国语口语和听力测试',50],['专业问答',100],['设计创意与综合能力问答',150]].map(([s,n])=>[s,'<span style="display:block;text-align:right"><b class="num" style="font-size:26px">'+n+'</b> 分</span>']),[450,155],113,'',32)+
 '<div class="row" style="margin-top:45px;gap:5px">'+[1,2,3].map((n,i)=>'<div style="height:22px;flex:'+n+';background:'+['#bdd1ff','#82a3ff','#214df5'][i]+'"></div>').join('')+'</div>')+
 el(787,253,735,`<div style="font-size:22px;font-weight:520">备注</div><h2 style="font-size:26px;margin:26px 0 30px">复试前提交<em>作品集</em></h2>
 <p style="font-size:22px;line-height:1.86">创意作品　设计方案　策划方案<br>设计教育方案　数字媒体艺术脚本<br>其它形式的创造性艺术设计方案</p>
 <div class="spread" style="font:500 23px/1.3 var(--sans);border-top:1px solid;margin-top:39px;padding-top:25px"><span>PDF 或 JPG</span><span>不超过 20 张</span><span>20M 以内</span></div>`,'','padding:37px 43px 41px;background:#edf3ff;border-radius:22px'),'',[],['234149']);
page('作品集是什么？',()=>head('作品集是什么？')+
 [[80,'平面设计','235039',crop('235039',450,16,16,376,425,600)],[573,'环境建筑','234451',crop('234451',450,17,43,561,634,600)],[1066,'导演编导','235745',crop('235745',450,0,0,600,675,600)]].map(([x,t,id,img],i)=>el(x,258,450,zoom(id,img,'放大'+t+'作品集','paper')+el(0,535,450,num(i+1)+'　<b>'+t+'</b>','','font-size:22px'))).join(''),'',[],['235039','234451','235745']);
page('专业作品的集合',()=>display(161,335,681,'作品集是专业作品的集合。',51)+by(164,452,682,'专业能力　理解力　执行力　审美素养',22)+
 el(163,584,669,'<b>能力、热情以及潜力。</b>','blue','font-size:22px')+heroIcon('folder-open',1170,450,202));
page('作品集不是柜台陈列',()=>display(130,411,540,'作品集不是柜台陈列。',51)+el(678,436,38,flowArrow(38),'blue')+
 el(789,206,648,list(['选题创意来源','设计和思考流程','制作方法','材料或者技术手段','最终带来的成效'].map((t,i)=>[num(i+1),'<b>'+t+'</b>']),[97,550],96,'',24)));
page('作品集传达的两件事',()=>head('作品集传达的两件事')+el(161,350,1280,['我有什么作品？','这个作品我是怎么做出来的？'].map((s,i)=>`<div style="width:558px;padding-top:25px;border-top:1px solid #bec6d8"><div class="num blue" style="font-size:22px">${pad(i+1)}</div><h2 style="font-size:28px;margin-top:27px">${s}</h2></div>`).join(''),'spread')+by(163,643,1270,'我有你需要的能力 / 潜力。',22,'blue'));
page('SFD 在寻找什么样的研究生？',()=>display(100,395,1400,'SFD 在寻找什么样的研究生？',51,'text-align:center;font-weight:500'),'',[],['000618']);
page('面向 21 世纪的世界',()=>
 head('面向 21 世纪的世界')+heroIcon('messages-square',357,505)+
 el(716,275,802,`<div style="font-size:22px;line-height:1.62;color:var(--text)">多元 / 电子化 / 新语言 / 新交流模式，体验感</div><div style="margin-top:45px">${list(['面向未来生活　<b>自我终身学习</b>','跨界思维　<b>综合解决问题</b>','分析与预判　<b>社会发展趋势</b>'].map((s,i)=>[num(i+1),s]),[87,710],136,'',38)}</div>`),'',[],['000618']);
page('理解人',()=>display(167,352,657,'理解<em>人</em>',51)+by(169,447,593,'认知、行为、情感与文化',24)+
 el(876,214,524,['定义问题','判断价值','整合系统'].map((t,i)=>`<div class="line row" style="height:137px;gap:60px">${lineIcon(['scan-search','scale','network'][i],42)}<h2 style="font-size:28px">${t}</h2></div>`).join(''))+
 by(169,679,1258,'人文温度与科技素养　／　用设计回应真实而复杂的问题',22,'dim'));
const abilityParts=[['复杂问题定义','与','系统解决能力'],['跨学科','','整合创新方法'],['设计项目','','全流程管理能力'],['技术工具应用','与','人文伦理审视能力'],['国际前沿视野','与','行业预判能力']];
page('五项能力',()=>head('五项能力')+el(217,232,1166,
 abilityParts.map(([a,b,c],i)=>`<div class="line row ability" style="height:108px"><span style="width:134px;font-size:22px">${num(i+1)}</span><div style="width:139px">${lineIcon(['scan-search','shapes','list-checks','scale','telescope'][i])}</div><h2 style="font-size:26px;width:326px">${a}</h2><span style="font-size:22px;color:var(--red);width:102px">${b||flowArrow(27,6)}</span><b style="font-size:26px">${c}</b></div>`).join('')));
const projectTopics=['各方需求　→　智慧服务系统','AI 拓展表达　／　创作者决定方向与取舍','联合国教科文组织“AI + 设计”优秀实践案例'];
const staff=[63,67,69,73,76],projects=[[65,66],[71,72],[75,78]];
page('教师研究与近年项目',()=>head('教师研究与近年项目')+
 el(80,277,686,'<h2 style="font-size:24px;margin-bottom:25px">教师研究举例</h2>'+list(staff.map(i=>['<b>'+source[i]+'</b>',source[i+1]]),[140,545],96,'',31))+
 el(849,277,674,'<h2 style="font-size:24px;margin-bottom:25px">近年项目</h2>'+projects.map(([i,j],k)=>`<div class="line" style="min-height:160px;padding:17px 0"><b style="font-size:22px;color:var(--blue)">${source[i]}</b><p style="font-size:22px;line-height:1.42;margin-top:13px">${projectTopics[k]}</p></div>`).join('')));
page('三对关键词',()=>head('三对关键词')+
 el(139,225,542,flowSVG())+el(827,236,568,['真实与潜力','思维与逻辑','落地与破局'].map((t,i)=>`<div class="line row" style="height:149px;gap:67px"><div style="font-size:24px">${num(i+1)}</div><h2 style="font-size:28px">${t}</h2></div>`).join('')),'',[],['000823']);
page('本专业考生',()=>head('本专业考生：言之有物，做“真实自己”')+
 el(157,370,616,'<h2 style="font-size:28px">真实性</h2><p style="margin-top:28px;line-height:2">你是谁？<br>个人风格与专业积淀</p>')+
 el(861,370,630,'<h2 style="font-size:28px">设计本质</h2><p style="margin-top:28px;line-height:2">设计推导的闭环</p><div class="row blue" style="gap:34px">发现问题'+flowArrow(26,6)+'解决问题</div>'));
page('传统手工艺',()=>sign(132,354,521,'传统手工艺')+display(130,415,450,'数字资源采集与数字文创设计',28,'line-height:1.28')+el(577,190,954,video('014435',954,510,'传统手工艺录屏')),'dark film',[],['014435']);
const samples=[[169,160,165,84],[388,161,167,83],[606,160,167,84],[824,160,166,84],[1042,159,169,86],[169,321,653,327],[861,321,348,172]];
const dyeDetail=i=>crop('033608',861,...samples[i]);
const dye=['田野调查采集编码','图像矫正处理','绘图工具数字化提取','数字化纹样线稿','色彩还原矫正','数字化成品','提取独立纹样并分类建库'];
page('贵州绕家枫香染',()=>titlePair('贵州绕家枫香染','北师大未来设计学院　PBL 项目')+
 el(80,274,861,zoom('033608',dyeDetail(5),'查看数字化还原过程','textile'))+
 el(82,740,860,'44 张头巾、15 条头带、11 件衣服和 5 件围腰','','font-size:22px')+
 el(1018,255,504,dye.map((s,i)=>`<button class="line row samplePick" aria-pressed="${i===5}" data-sample="${i}"><span>${num(i+1)}</span><b>${s}</b></button>`).join('')),'palette',[],['033608']);
page('数字文创设计',()=>titlePair('数字文创设计','传统手工艺数字资源采集与数字文创设计')+
 el(91,267,835,zoom('033613',crop('033613',835,74,208,616,316)))+
 el(1090,235,345,zoom('033613',crop('033613',345,946,178,243,361)))+
 label(90,776,820,'土特产包装（蓝莓酱）')+label(1090,776,390,'绕家纹样首饰'),'white',[],['033613']);
page('枫香染文化体验课程',()=>head('枫香染文化体验课程')+
 el(75,290,692,zoom('033620',crop('033620',692,51,194,559,410)))+
 el(806,271,450,zoom('033620',crop('033620',450,659,234,339,365)))+
 el(1300,267,270,'<b style="font-size:24px">小小染艺师</b>'+['7–12 岁','理论 1 课时','实践 3 课时'].map((s,i)=>'<div style="margin-top:41px;color:var(--blue);font-size:22px;font-weight:530">'+s+'</div>').join('')),'white',[],['033620']);
const majors=[
 ['商科 / 管理类','市场营销、工商管理、经济学、公共管理','前期　产品定义','后期　服务系统设计','服务设计 / 运营营销',[
 ['商业计划书可视化','将商业逻辑转化为商业模式画布。'],['服务蓝图','清晰展示前台用户行为与后台支撑系统的协作流程。'],['利益相关者地图','展示系统中各方角色的价值交换关系。'],['营销策划全案','包含品牌定位、推广渠道规划、预算控制表。']],
 '前期，产品定义。竞品分析、市场机会点挖掘、定价策略。\n后期，服务系统设计。规划服务流程、商业模式闭环、利益相关者协调。'],
 ['社会科学类','心理学、社会学、人类学、社会工作','前期　用户研究','后期　可用性测试','服务设计 / 体验设计',[
 ['用户研究报告','包含定性访谈记录、定量问卷数据分析图表。'],['用户画像','基于真实调研数据的用户行为模型。'],['用户体验地图','梳理用户在特定场景下的情绪曲线和痛点分布。'],['测试评估报告','使用心理学量表对比方案前后的数据变化。']],
 '前期，用户研究。设计实验或问卷，进行田野调查，挖掘用户真实需求。\n后期，可用性测试。制定评估量表，验证设计方案是否有效，提供数据支持。'],
 ['理工 / 技术类','计算机、机械、材料、电子工程','中期　功能实现、材料与工艺','全程　数据处理','交互设计原型 / 产品原型',[
 ['功能原型','能够运行的代码（附 GitHub 链接）、电路连接图、机械结构爆炸图。'],['实验数据与图表','材料强度测试报告、算法生成的视觉图像、数据可视化图表。'],['技术文档','规范的开发文档或技术说明书。']],
 '中期，功能实现。编写交互代码、搭建硬件电路、设计机械结构。\n中期，材料与工艺。研发新型环保材料，制定生产工艺流程。\n全程，数据处理。建立数据库，进行算法生成。'],
 ['人文 / 艺术 / 教育类','文学、影视编导、戏剧、师范教育、历史','全程　叙事与内容策划','特定　教育课程设计','影像艺术 / 游戏设计 / 教学策划',[
 ['分镜脚本','用连续的画面格展示影视短片、交互装置或服务流程的剧情。'],['世界观设定集','包含人物小传、环境设定、故事背景的详细文档。'],['设计教育教案','将教学过程转化为学习路径图，展示教学工具和预期成果。'],['交互脚本 / 剧本','规范格式的文字脚本，标注交互节点和多媒体配合（声光电）。']],
 '全程，叙事与内容策划。撰写世界观、脚本、解说词，把控情感节奏。\n特定，教育课程设计。针对特定人群（儿童 / 老人）设计学习流程和互动环节。']
];
page('跨专业考生的结合点',()=>head('跨专业考生的“结合点”')+
 el(80,268,1437,'<div style="margin-bottom:37px;font-size:22px" class="spread"><span><b>理工科</b>　严密的逻辑思维与数据分析能力</span><span><b>文科 / 艺术</b>　不同人文视角下对于“人”的洞察</span></div>'+
 '<div>'+list(majors.map(([n,m,a,b],i)=>[num(i+1),'<b>'+n+'</b>','<span style="font-size:22px">'+a+'</span>','<span style="font-size:22px">'+b+'</span>']),[108,451,457,421],116,'',36)+'</div>'),'',[],['033626']);
const evidenceIcons=[
 ['presentation','panels-top-left','users-round','megaphone'],
 ['file-search','user-round','route','clipboard-check'],
 ['box','chart-column','file-code'],
 ['clapperboard','map','book-open','scroll-text']
];
page('学会设计思维和设计表达',k=>{
 const m=majors[k];return head('学会设计思维和设计表达')+el(80,237,1440,tabs(majors.map(a=>a[0]),k))+
 el(80,371,442,`<div class="num" style="color:var(--blue);font-size:28px;line-height:1.1">${pad(k+1)}</div><h2 style="font-size:26px;line-height:1.4;margin-top:20px">${m[4].replaceAll(' / ',' /<br>')}</h2>`,'rise')+
 el(577,355,940,m[5].map(([t,v],i)=>`<button class="line row evidence" data-detail="${i}" aria-expanded="false"><span style="width:52px">${lineIcon(evidenceIcons[k][i],36)}</span><span><b>${t}</b><span class="reveal">${v}</span></span><span class="more">+</span></button>`).join(''),'rise')
},'',majors.map(m=>m[0]),['033642']);
const highlights=[
 ['触点','登录页','合同页面','物流页面','结算页面'],
 ['行为','绑定交易账户','确认购销合同','跟踪物流信息','确认磅单'],
 ['前台交互','自动登录并提示完善信息','提示等待','状态更新','生成账单'],
 ['后台行为','创建用户档案','验证合同合法性','同步货车信息','更新结算信息'],
 ['支持过程','线上客服','财务审核合同','调度协调收货','结算员清算单']
];
const roles=[['用户','购销比价、合同管理、智能结算'],['采购员','气余警示、气采管理、合同管理'],['调度员','智能导航、实时布控、车况管理'],['销售员','上报售价、气销管理、合同管理'],['结算员','磅单管理、合同管理、智能结算']];
page('鲜明的行业属性',k=>titlePair('鲜明的行业属性','基于能源线上交易场景的服务设计优化')+
 el(80,238,1440,'<div class="spread" style="font-size:22px;margin-bottom:18px"><div class="row" style="gap:42px">'+['服务蓝图','角色需求'].map((s,i)=>`<button data-step="${i}" style="padding-bottom:8px;font-weight:530;${k===i?'color:#214df5;border-bottom:4px solid':''}">${s}</button>`).join('')+'</div>'+zoom('033650','原图 ↗','查看完整服务蓝图')+'</div>'+
 (k?list(roles.map(([r,s],i)=>[num(i+1),'<b>'+r+'</b>',s]),[150,364,896],95,'',34):'<div class="blueprint">'+[['','注册阶段','购买阶段','等待阶段','交付与结算阶段'],...highlights].map((row,i)=>`<div class="bpr ${i===0?'bphead':''}">${row.map(c=>'<div>'+c+'</div>').join('')}</div>`).join('')+'</div>'),'rise'),'', ['服务蓝图','角色需求'],['033650']);
page('结合专业的艺术性表达',()=>head('结合专业的艺术性表达')+
 [[81,'戏剧专业','数字舞台设计',[39,124,415,551]],[513,'影视专业','AI 数字短片',[471,125,472,551]],[1043,'机械自动化','艺术装置',[966,125,411,215]],[1043,'信息工程','人因工程 · 脑电波测试',[966,359,411,316]]].map(([x,n,t,s],i)=>el(x,[243,243,219,473][i],[394,463,475,475][i],zoom('033701',crop('033701',[394,463,424,424][i],...s))+el(0,[536,536,224,333][i],[394,463,475,475][i],'<b style="color:#214df5">'+n+'</b>　'+t,'','font-size:22px'))).join(''),'dark',[],['033701']);
page('思维与逻辑 · 落地与破局',()=>
 el(145,227,1280,[['思维与逻辑','问题研究','方案推导'],['落地与破局','真实痛点','系统性解决方案']].map(([t,a,b],i)=>`<div class="line row" style="height:159px;font-size:26px"><div style="width:100px">${num(i+2)}</div><h2 style="width:380px;font-size:28px">${t}</h2><div class="row" style="gap:86px">${a}${flowArrow()}${b}</div></div>`).join(''))+
 display(145,655,1370,'能用<em>“设计思维”</em>解决复杂问题的人。',66));
chapter=1;
page('物、人、流程',()=>head('怎么做作品集？')+sign(1266,148,252,'服务设计思维')+
 el(141,235,1318,svg(1318,440,`<g style="mix-blend-mode:multiply">${['#e3edff','#cbdeff','#afcaff'].map((c,i)=>`<circle cx="${238+i*421}" cy="220" r="231" fill="${c}" class="bubble${i}"/>`).join('')}</g>${['物','人','流程'].map((s,i)=>`<text x="${238+i*421}" y="231" fill="#111815" text-anchor="middle" font-weight="850" font-size="30">${s}</text>`).join('')}`))+
 by(80,764,1440,'重新梳理设计所处的整个系统。',40,'center'),'',[],['021211']);
page('台前与幕后',stageArt,'drama',['台前','幕后','关系全图'],[]),
page('在正确的时间吃正确的药',()=>sign(161,283,1050,'慢性病老年人　/　无心理负担')+display(157,360,1100,'在正确的时间<br>吃正确的药。',106,'line-height:1.22')+heroIcon('clock-check',1120,433,192)+by(161,566,1100,'我们应该怎么做？',50),'butter');
page('头脑风暴',()=>head('头脑风暴')+
 el(80,265,1437,list([['工业设计','橘色的塑料药瓶、带有定时功能的智能药盒'],['平面设计','优化瓶贴上的字体排版'],['交互设计','定时提醒的 App']].map(([n,s],i)=>[num(i+1),'<b>'+n+'</b>',flowArrow(34),s]),[110,229,167,931],134,'',40))+
 by(82,737,1440,'观察吃药的人群　／　生活与行为',43));
const meds=['识别','分药','规律服用','药物管理'];
const actionWords=[
 [['拿出药瓶','戴老花镜','识别标签'],'阅读困难　／　认知和记忆负担'],
 [['拧开瓶盖','倒出药片','分到药盒'],'物理操作困难　／　分发错误'],
 [['等待时间','找到药盒','打开格子','拿出药物','吞下药物'],'记不住是否吃过　／　心理负担'],
 [['药物吃完','联系医生开处方','取药'],'统筹与沟通困难']
];
page('吃药的四个步骤',k=>head('吃药第'+['一','二','三','四'][k]+'步　<em>'+meds[k]+'</em>')+
 el(80,228,1440,tabs(meds,k))+
 heroIcon(['scan-text','pill','clock-check','clipboard-plus'][k],340,540,168)+
 el(714,363,784,'<b style="color:var(--blue);font-size:22px">动作</b><div style="margin-top:20px;line-height:1.7;font-size:24px;font-weight:500">'+actionWords[k][0].map(s=>'<span style="display:inline-block">'+s+'</span>').join(' <span class="stepArrow">→</span> ')+'</div>','rise')+
 el(714,585,795,'<b style="color:var(--red);font-size:22px">痛点</b><p style="font-size:24px;font-weight:520;line-height:1.6;margin-top:16px">'+actionWords[k][1]+'</p>','rise','border-top:1px solid var(--hr);padding-top:23px'),'',meds,['023030']);
page('PillPack',()=>el(80,121,1440,zoom('023043',crop('023043',1440,0,9,1769,716,1769),'放大 PillPack'))+
 el(83,727,790,'<h1 class="num" style="font-size:28px">PillPack</h1>')+
 el(1248,730,265,'<a href="'+source[124]+'" target="_blank" rel="noopener noreferrer" style="font-size:22px;font-weight:530;color:var(--blue)">视频 ↗</a>','','text-align:right'),'pill',[],['023043']);
const studyClips=[['用户画像',26,804,383,122],['用户旅程图',428,799,261,135],['服务蓝图',702,794,272,140],['价值网络图',16,991,462,379],['生态系统图',506,980,431,249]];
page('家庭耕食教育服务',k=>titlePair('家庭耕食教育服务','作品集')+
 el(81,259,548,zoom('023428',crop('023428',548,398,3,421,438,990),'放大作品原图'))+
 el(703,245,812,tabs(['背景','调研'],k)+(k===0?
 '<div style="margin:36px 0 24px;font-size:24px"><b>食物教育</b></div>'+zoom('023428',crop('023428',798,454,519,522,76,990))+'<div style="display:flex;gap:41px;align-items:center;margin-top:32px">'+zoom('023428',crop('023428',352,194,540,253,154,990))+'<div style="font-size:22px;line-height:1.78"><b>服务缺口</b><br>教育方式<br>教育效果<br>服务门槛</div></div>':
 '<div class="row" style="margin-top:29px;gap:18px">'+studyClips.slice(0,3).map(([title,x,y,w,h],i)=>'<div>'+zoom('023428',crop('023428',254,x,y,w,h,990),'查看'+title,'','height:139px;display:flex;align-items:center')+'<b style="display:block;font-size:22px;margin:9px 0">'+title+'</b></div>').join('')+'</div><div class="row" style="margin-top:21px;gap:65px;align-items:flex-start">'+studyClips.slice(3).map(([title,x,y,w,h],i)=>'<div>'+zoom('023428',crop('023428',i?337:245,x,y,w,h,990),'查看'+title,'','height:197px;display:flex;align-items:center')+'<b style="display:block;font-size:22px;margin-top:12px">'+title+'</b></div>').join('')+'</div>'),'rise'),'white',['背景','调研'],['023428']);
page('A Touch of Sin',()=>el(100,125,1400,zoom('234602',crop('234602',1400,1,1,598,193,600)))+
 el(101,655,636,zoom('234602',crop('234602',636,1,202,299,79,600)))+
 el(780,655,347,zoom('234602',crop('234602',347,308,219,129,61,600)))+
 el(1143,655,356,zoom('234602',crop('234602',356,444,205,156,71,600)))+
 display(101,598,450,'Research',28)+display(780,598,729,'Design Development　/　Pattern Making',28),'white',[],['234602']);
const diamonds=[['DISCOVER','发现','研究','发现正确的问题'],['DEFINE','定义','洞察','定义可以解决的问题'],['DEVELOP','建立','创意','提出创造性的设计创意'],['DELIVER','产出','原型、测试','合理地产出作品']];
page('双钻模型',k=>titlePair('双钻模型','Double Diamond Design Process')+
 el(80,243,1440,svg(1440,377,diamonds.map(([en,t,sub],i)=>{
 const x=360*i;return `<g class="diamond" data-step="${i}"><path fill="${k===i?'#214df5':(i<2?'#edf3ff':'#dbe7ff')}" d="${i%2?'M'+x+' 0l360 188 -360 188Z':'M'+x+' 188l360 -188v376Z'}"/><text x="${x+(i%2?125:235)}" y="198" font-size="26" fill="${k===i?'#fff':'#181916'}" font-weight="760" text-anchor="middle">${sub}</text></g>`}).join('')+path('M0 188L360 0L1080 376L1440 188L1080 0L360 376Z','#3b5abb',3)+path('M360 0V376M1080 0V376','#3b5abb',2).replace('<path','<path stroke-dasharray="9 9"')))+
 el(80,643,1440,'<div class="row">'+diamonds.map(([en,t],i)=>`<button data-step="${i}" class="center" style="width:360px;color:${i===k?'var(--red)':'inherit'};font-size:22px"><span class="caps">${en}</span>　<b>${t}</b></button>`).join('')+'</div>')+
 display(80,749,1440,'<div class="center">'+diamonds[k][3]+'</div>',49),'',diamonds.map(a=>a[1]),['023740']);
chapter=2;
page('设计为未来美好生活。',()=>
 el(743,236,752,'<img src="assets/sfd-yuanbai.jpg" width="752" height="423" alt="北京师范大学未来设计学院元白楼鸟瞰" draggable="false">')+
 display(143,405,570,'设计为未来美好生活。',51)+
 el(144,327,302,'<img src="assets/sfd-logo-blue.png" width="302" height="60" alt="北京师范大学未来设计学院标志" draggable="false">'),'cobalt',[],['sfd-yuanbai.jpg','sfd-logo-blue.png']);
page('产品工程师与全栈设计',()=>head('设计与 AI')+
 display(160,316,1400,'懂产品，懂体验。',51)+
 el(163,470,1274,'<div class="row" style="gap:69px;justify-content:space-between;font-size:28px"><b>产品设计师</b><span class="accent">'+flowArrow(54,8)+'</span><b>产品工程师 / 全栈设计</b></div>','','padding-top:53px;border-top:1px solid #c5ccd9')+
 by(164,662,1300,'基本功　／　画图与审美',37));
page('让设计稿更进一步',()=>head('让设计稿更进一步')+
 el(140,272,1320,list([['插画','动画、产品、周边'],['UI 界面','上架 App 或者网页'],['游戏','拿给大家玩']].map(([n,s],i)=>[num(i+1),'<b>'+n+'</b>',flowArrow(42),'<b>'+s+'</b>']),[130,337,299,554],135,'',52))+
 by(140,744,1320,'原型用于测试　／　产出形成解决方案',34),'',[],[]);
page('大模型给予不了的能力',()=>display(153,315,748,'大模型给予不了的能力',51)+el(142,481,218,pic('cat-pose-lie',218),'','mix-blend-mode:multiply')+
 el(889,221,532,list(['前期思考','创意','对生活的发现','审美','本质的判断'].map((s,i)=>[num(i+1),'<b>'+s+'</b>']),[107,425],96,'',49)),'dark');
chapter=3;
page('交互设计课',()=>sign(124,291,415,'交互设计课')+
 display(122,365,490,'AI 融入日常生活，<br>人如何表达与交流？',28,'line-height:1.23')+
 by(125,539,486,'软件　游戏　互动艺术',31)+
 el(558,160,438,video('012827',438,584,'文字与乐器'))+
 el(1018,160,438,video('013224',438,584,'点赞与收藏')),'dark',[],['012827','013224']);
page('服务设计课',()=>sign(124,291,490,'服务设计课')+
 display(122,365,490,'如何通过 AI<br>解决一个真实的问题？',28,'line-height:1.19')+by(125,539,540,'从 0 到 1 探索设计方案，去落地设计。',38)+
 el(666,156,780,video('013643',780,605,'宜家空间设计录屏')),'',[],['013643']);
const stageTimes=['2027 年 1 月 9 日起　周六、周日 09:00','周六交互、周日服务　09:00　具体日期待定'];
const januaryClasses=['01.09 周六','01.10 周日','01.16 周六','01.17 周日','01.23 周六','01.24 周日'];
const lessonTime=day=>`<span class="blue nowrap" style="width:224px;font-variant-numeric:tabular-nums;word-spacing:5px">${day} 09:00</span>`;
page('课程安排',()=>head('课程安排')+
 [['第一阶段','成绩公布前','6 节','公共基础课　／　交互与服务设计导入'],['第二阶段','成绩公布后','4 + 4 节','交互设计项目实战　／　服务设计项目实战']].map(([a,b,c,d],i)=>el(152+i*681,300,569,`<button class="sJump" data-page="${38+i}"><div class="blue">${a}</div><div class="spread" style="margin:30px 0 39px"><h2>${b}</h2><span class="num blue" style="font-size:28px">${c}</span></div><p>${d}</p><p class="blue" style="height:58px;padding-top:7px;font-variant-numeric:tabular-nums">${stageTimes[i]}</p><div class="row" style="gap:7px">${seq(14,j=>'<span style="height:6px;flex:1;background:'+((i===0)===(j<6)?(j<10?'#214df5':'#85a6ef'):'#e4ebfc')+'"></span>')}</div></button>`)).join(''));
const courseLines=[165,167,169,171,175,179,187,191,195,199,205,209,213,217];
const courses=courseLines.map((v,i)=>[source[v].replace(/^第\d+课\s+/,''),'']);
const courseTags=['','','','','AI 产品、游戏与互动艺术','校园与社区的共享服务','真实操作　／　AI 帮忙的环节','表达意图　→　查看反馈　→　修改结果','可操作的原型　／　试用者的犹豫','连续画面与演示视频　／　修改前后','使用者与服务人员　／　交接困难','前台与后台　／　AI 协助与确认','通知与表单　／　意外与接手','现场记录与服务蓝图　／　各方变化'];
const scheduleHead=(start,n)=>el(132,332,412,`<div class="blue" style="margin-bottom:33px">${start===0?'第一阶段':'第二阶段'}　/　${n} 节</div><h1 style="font-size:51px;line-height:1.25">成绩公布<em>${start?'后':'前'}</em></h1><div class="row jumps" style="gap:8px;margin-top:54px">${[0,6,10].map((v,j)=>`<button data-page="${38+j}" class="${v===start?'on':''}" aria-label="${['成绩公布前','交互设计','服务设计'][j]}">${['01–06','07–10','11–14'][j]}</button>`).join('')}</div>`);
page('成绩公布前 · 6 节',()=>scheduleHead(0,6)+el(607,187,849,
 courses.slice(0,6).map(([t],i)=>`<div class="line row" style="min-height:88px"><span class="num" style="width:79px">${pad(i+1)}</span>${lessonTime(januaryClasses[i])}<div>${t}</div><div class="dim" style="margin-left:auto">${['公共基础课','','','','交互与服务设计导入',''][i]}</div></div>`).join('')));
[6,10].forEach((start,j)=>{
 const title=j?'服务设计项目实战':'交互设计项目实战';
 page(title,()=>scheduleHead(start,4)+el(607,185,850,'<div class="spread" style="margin-bottom:22px"><h2 style="font-size:28px;color:var(--blue)">'+title+'</h2><span class="dim">具体日期待定</span></div>'+
 courses.slice(start,start+4).map(([t],i)=>`<div class="line row" style="height:119px"><span class="num" style="width:79px">${pad(start+i+1)}</span>${lessonTime(j?'周日':'周六')}<div><b>${t}</b><p style="font-size:22px;color:#565e6b;margin-top:8px">${courseTags[i+start]}</p></div></div>`).join('')));
});
const alumniWorks=[
 ['01','趣野吧',628],['02','方寸之地',615],['03','梅问几何',332],
 ['04','产品设计',908],['05','Side B',258],['06','零碳小岛',853]
];
page('往届作品集',()=>head('往届作品集')+
 el(80,230,1440,alumniWorks.map(([id,title,width])=>
  `<img src="assets/alumni/${id}.jpg" alt="${title}" width="${width}" height="1350" draggable="false" style="width:auto;height:508px;box-shadow:0 0 0 1px #14254a0d,0 6px 18px #14254a0d">`
 ).join(''),'spread alumni'));
page('火猫学长 · 名片',()=>'<iframe title="火猫学长身份卡" tabindex="0" src="card/index.html" width="1600" height="900" style="position:absolute;inset:0;border:none"></iframe>', 'final',[],[]);
