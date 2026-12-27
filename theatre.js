// A single lighting cue drives the lamps, the projection and the control desk.
let cueWarm=false;
function setShowCue(warm){
 cueWarm=warm;
 const deck=document.querySelector('.concert');
 if(!deck)return;
 deck.classList.toggle('sunset',warm);
 deck.querySelectorAll('[data-light]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.light==='warm')===warm)));
 deck.classList.remove('fired');void deck.offsetWidth;deck.classList.add('fired');
}
function stageArt(k){
 const ink='#eff4ff',lit='var(--lit)',spot='var(--spot)',glow='var(--glow)';
 const xy=(x,y,art,extra='')=>`<g transform="translate(${x} ${y}) ${extra}">${art}</g>`;
 const rect=(x,y,w,h,c,r=0,attr='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${attr}/>`;
 const circle=(x,y,r,c,attr='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${attr}/>`;
 const ring=(x,y,r,c,t=1,attr='')=>circle(x,y,r,'none',`stroke="${c}" stroke-width="${t}" ${attr}`);
 const ellipse=(x,y,w,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`;
 const lg=(id,colors,v=true)=>`<linearGradient id="${id}" x1="0" x2="${v?0:1}" y1="0" y2="${v?1:0}">${colors.map(([c,a=1,t],j)=>`<stop offset="${t??j/(colors.length-1)}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
 const rg=(id,c,a=1)=>`<radialGradient id="${id}"><stop stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
 const txt=(x,y,t,size=22,c='white',align='start')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="660" fill="${c}" text-anchor="${align}">${t}</text>`;
 const star=(x,y,r,c)=>xy(x,y,path('M-1 0 Q0 0 0 -1Q0 0 1 0Q0 0 0 1Q0 0 -1 0Z','none',0,c),'scale('+r+')');
 const portrait=(x,y,r,id)=>xy(x,y,`<clipPath id="moon${id}">${circle(0,0,r,'white')}</clipPath><g clip-path="url(#moon${id})">${circle(0,0,r,lit)}<image href="assets/cat.png" x="${-r}" y="${-r-6}" width="${r*2}" height="${r*2}" preserveAspectRatio="xMidYMin slice" filter="url(#catInk)"/><g opacity=".26">${rect(-r,-r,r*2,2*r,'url(#led)')}</g></g>`+ring(0,0,r,'#fff6cb',2));
 const defs=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
 <filter id="catInk" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%"><feColorMatrix type="matrix" values="0 0 0 0 .02  0 0 0 0 .03  0 0 0 0 .07  -1 0 0 0 1"/></filter>
 <pattern id="led" width="4" height="4" patternUnits="userSpaceOnUse">${circle(1,1,1.1,'#140938')}</pattern>
 
 ${rg('softshadow','#6a8ab2',.41)}${rg('burst',spot,.45)}${rg('glare',lit)}${rg('haze',glow,.31)}
 ${lg('ray',[[lit,.94],[spot,.42],[glow,.07],[glow,0]])}
 ${lg('floor',[[glow,.4],['#f8faff',1],['#ffffff',0]])}
 ${lg('edge',[['#8f9fb0'],['#313344'],['#adb9d4'],['#94a6c9'],['#768cb8']])}
 ${lg('steel',[['#85889d'],['#363748'],['#171725'],['#10101e']])}
 ${lg('console',[['#f2f6ff'],['#d7e0f1'],['#e4edff']])}
 ${lg('handle',[['#fafafa'],['#aaaabd'],['#55576b'],['#aeb2c0']])}
 ${lg('seat',[['#f2f6ff'],['#d2e0fa'],['#a9c0ea']])}
 ${lg('glass',[['#17182c'],['#050814']])}
 <clipPath id="hallclip">${rect(0,0,1100,706,'white',6)}</clipPath>
 </defs></svg>`;
 const rand=i=>(Math.sin(i*47.632)*83231.04%1+1)%1;
 const beam=(x,y,ang,len,wide,i)=>xy(x,y,`<g class="sweep s${i%2}" style="animation-delay:-${i*.54}s">
 ${path(`M-5 0L-${wide} ${len} L${wide} ${len} L5 0Z`,'none',0,'url(#ray)')}
 ${path(`M-2 0L-${wide*.41} ${len} L${wide*.28} ${len} L2 0Z`,'none',0,'url(#ray)')}
 ${rect(-16,-32,32,32,'#222337',6)}${ellipse(0,0,15,5,lit)}${circle(0,0,46,'url(#glare)')}${circle(0,0,5,'white')}</g>`,'rotate('+ang+')');
 const concert=()=>{
 const arch=xy(550,423,
  seq(14,i=>`<path d="M-${221+i*14} 56V0a${221+i*14} ${221+i*14} 0 0 1 ${(221+i*14)*2} 0v56" fill="none" stroke="${i%4?glow:spot}" stroke-width="${i%4?1.1:2.3}" opacity="${.93-i*.049}"/>`)+
  seq(63,i=>`<g transform="rotate(${i*180/62-90})">${rect(-1,-412,2,166,spot,1,'opacity=".19"')}${rect(-2,-376,4,rand(i+35)*47+15,lit,2,'class="pulse" style="animation-delay:-'+(i%18)*.17+'s"')}</g>`));
 const rays=[beam(144,116,-19,445,92,0),beam(267,68,-34,589,106,1),beam(828,68,34,589,106,0),beam(956,116,19,445,92,1)].join('');
 const rows=seq(3,j=>seq(13,i=>{
  const x=550+(i-6)*(70+j*5)+(j%2?32:0),y=543+j*39-44*Math.pow((x-550)/551,2),w=59+j*5,h=56+j*5;
  return xy(x,y,rect(-w/2,1,w,h,'#e1ebff',18,'stroke="'+glow+'" stroke-width="1.2" stroke-opacity=".57"')+rect(-w/2+3,4,w-6,h,'url(#seat)',15)+path('M-17 2H17',spot,1.1)+circle(-w/2-2,24,1.9,i%2?lit:spot));
 }));
 return svg(1100,706,`<g clip-path="url(#hallclip)">
 ${ellipse(550,331,550,388,'url(#haze)')}${ellipse(550,345,435,303,'url(#burst)')}${arch}
 ${seq(170,i=>circle(88+rand(i)*935,45+rand(i+11)*410,rand(i+93)*1.75,'#597bce','opacity="'+rand(i+13)+'"'))}
 ${rect(0,462,1100,225,'url(#floor)')}${ellipse(550,473,526,112,'url(#haze)')}
 ${seq(19,i=>path('M'+(550+(i-9)*31)+' 460L'+(550+(i-9)*154)+' 652',glow,.97))}
 ${seq(5,i=>ellipse(550,487+i*5,351-i*3,36-i*.4,i===0?lit:'#cae0fa'))}
 ${ellipse(550,483,350,34,lit)}${ellipse(550,478,350,34,'#eef2fa')}${ellipse(550,473,352,31,spot)}${ellipse(550,470,352,32,'#eff6ff')}${ellipse(550,464,341,31,'url(#burst)')}
 ${rays}
 ${xy(550,285,'<g class="projection">'+circle(0,0,224,'url(#glare)')+ring(0,0,169,lit,2)+ring(0,0,182,lit,1,'stroke-dasharray="1 6"')+portrait(0,0,155,'screen')+'</g>')}
 ${seq(12,i=>xy(i<6?165+i*31:935-(i-6)*31,460,rect(-10,-11,20,16,'#2b3969',4)+circle(0,-10,5,lit)+circle(0,-10,20,'url(#glare)')))}
 ${star(355,186,24,'#fff')}${star(739,302,25,'#fff')}${star(681,109,12,'#fff')}${star(288,377,15,lit)}
 ${rows}
 </g>`);
 };
 function desk(){
 const screw=(x,y)=>circle(x,y,5,'#11121c')+circle(x,y,3.3,'#6f7482')+path('M'+(x-2)+' '+(y+1)+'l4 -2','#343442',1.6);
 const button=(x,y,w,h,c,on)=>rect(x-2,y-2,w+4,h+7,'#a3abc7',6)+rect(x,y+4,w,h,'#4b4857',4)+rect(x,y,w,h,c,4)+rect(x+4,y+3,w-8,2,'#ffffff44',1)+(on?ellipse(x+w/2,y+h/2,w*1.3,h*1.3,'url(#burst)'):'');
 const wheel=(x,y,r)=>xy(x,y,circle(0,5,r+3,'#070811')+circle(0,0,r,'url(#steel)')+circle(0,0,r-6,'#20212d')+path('M-6 -9L-10 -'+(r-8),lit,3));
 const channel=(i,x)=>xy(x,0,rect(0,0,62,185,'#bac8e0',4)+rect(7,9,7,100,'#efeff5',2)+seq(13,j=>rect(8,9+j*8,5,5,j<(i%5+2)?'#262734':j<5?lit:spot,1,'class="meter" style="animation-delay:-'+((i+j)*.15)+'s"'))+
  rect(35,13,4,104,'#03050e',2)+seq(9,j=>rect(19,15+j*12,j%2?5:9,1.5,'#84879a'))+xy(37,23+Math.floor(rand(i+8)*62),'<g class="fader" style="animation-delay:-'+i*1.15+'s">'+rect(-14,-3,28,24,'#04050a',4)+rect(-14,-7,28,24,'url(#handle)',3)+rect(-14,3,28,3,'#161720')+'</g>')+
  button(10,131,43,17,i%3===0?lit:'#64667a',i===0)+rect(9,161,44,12,'#0a0f1b',2)+rect(12,165,28,3,spot,1));
 const monitor=(x,scene)=>xy(x,39,
  rect(139,202,55,73,'url(#steel)',3)+rect(84,268,169,9,'#55566d',4)+
  rect(-5,-5,345,229,'#c4cfe1',15)+rect(-4,-1,343,229,'#444e63',14)+rect(7,9,320,195,'url(#glass)',9)+
  (scene?ellipse(168,104,170,104,'url(#burst)')+portrait(168,108,71,'desk')+ring(168,108,78,lit,1)+ring(168,108,88,spot,1,'stroke-dasharray="2 5"')+path('M24 40V23H41M310 40V23H293M24 171V188H41M310 171V188H293','#d4d6e6',2):
  seq(11,i=>rect(31+i*27,36,1,140,'#272738'))+seq(6,i=>rect(31,36+i*28,270,1,'#272738'))+seq(6,i=>rect(42,52+i*20,253,12,'#222538',2)+rect(44+(i%3)*37,52+i*20,80+rand(i+4)*96,12,i%3===1?lit:spot,2))+rect(83,33,2,146,'white',0,'class="playhead"')+circle(83,33,5,'#fff','class="playhead"'))+
  circle(318,215,3,lit)+txt(120,258,scene?'影像':'灯光',26,'#303954','end'));
 const face=rect(0,0,924,323,'#c2cfe5',22)+rect(0,-6,924,314,'url(#edge)',18)+rect(8,-11,908,302,'url(#console)',15)+
  [20,904].map(x=>screw(x,3)+screw(x,277)).join('')+
  rect(35,14,497,253,'#dfe9f7',9,'stroke="#a7b9d2" stroke-width="1.4"')+
  seq(7,i=>wheel(85+i*66,47,20)+xy(53+i*66,70,channel(i,0)))+
  rect(551,15,336,252,'#c4cfe7',8)+rect(564,27,309,76,'#0a0c18',7)+seq(32,i=>rect(575+i*9,66-Math.abs(Math.sin(i*.43)*24),6,Math.abs(Math.sin(i*.43)*48)+3,i%2?lit:spot,2,'class="meter" style="animation-delay:-'+(i*.13)+'s"'))+
  seq(3,j=>seq(4,i=>button(569+i*57,122+j*46,46,32,i+j===2?spot:i===j?lit:'#646c84',i===j)))+
  wheel(836,154,32)+button(805,205,60,42,lit,true);
 return svg(1100,706,ellipse(550,388,520,309,'url(#haze)')+ellipse(550,597,503,100,'url(#softshadow)')+
  monitor(180,false)+monitor(585,true)+
  xy(89,331,`<g class="consoleFace">${face}</g>`)+
  ellipse(546,635,442,16,'url(#burst)')+rect(146,634,813,3,spot,1));
 }
 const nav=`<div class="actbar">${['台前','幕后','关系全图'].map((t,i)=>`<button data-step="${i}" aria-pressed="${k===i}">${t}</button>`).join('')}</div>`;
 const toggle=`<div class="cueButtons"><button data-light="cool" aria-pressed="${!cueWarm}"><i></i>冷光</button><button data-light="warm" aria-pressed="${cueWarm}"><i></i>暖光</button></div>`;
 const single=k<2;
 const scene=single?
   el(145,346,498,`<h1 style="font-size:28px;letter-spacing:0">${k?'幕后':'台前'}</h1><div style="font-size:22px;line-height:1.8;margin:27px 0 0;font-weight:350;color:#343a44">${k?'用户看不见的准备、<br>分工和流程。':'用户看得见、<br>能亲身参与的体验。'}</div>`)+
   el(578,180,881,k?desk():concert(),'stagePic '+(k?'deckPic':'housePic')):
   el(126,244,645,'<h2>台前</h2>用户看得见的体验','duet')+el(902,244,603,'<h2>幕后</h2>准备、分工和流程','duet')+
   el(58,296,691,concert(),'stagePic housePic')+el(870,284,681,desk(),'stagePic deckPic')+
   el(799,153,1,'<span>可见线</span>','sightline','',565);
 return head('台前与幕后')+'<div class="concert still '+(cueWarm?'sunset':'')+'">'+defs+scene+el(136,766,702,nav)+el(937,766,404,toggle)+'</div>';
}
