const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const sheet=$('#sheet'),modal=$('#modal'),controls=$('#controls');
const total=pages.length;
let wheelAt=0, wheelSum=0, wheelLock=false;
let pn=0,st=0,controlTimer,msgTimer,lastMove=0,touchOrigin=null,slideVideo=null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),stepCount=n=>Math.max(1,pages[n].steps.length),current=()=>pages[pn];
function hashState(){
 const [p,s]=location.hash.slice(1).split('.').map(Number);
 const i=clamp((p|0)-1,0,total-1);return [i,clamp((s|0)-1,0,stepCount(i)-1)];
}
function scaleSheet(){
 let w=innerWidth,h=innerHeight,r=Math.min(w/1600,h/900);
 sheet.style.transform='translate('+((w-1600*r)/2)+'px,'+((h-900*r)/2)+'px) scale('+r+')';
}
function markup(i,k){
 const p=pages[i],s=p.steps.length>1?'　'+(k+1)+' / '+p.steps.length:'';
 const body=p.body(k);
 const hdr=i===total-1?'':`<header class="head modern spread">
 <button class="brand" data-cmd="first" aria-label="研岸设计史论考研、有所设计研习社，返回封面">
  <img src="assets/yanan.svg" alt="研岸设计史论考研">
  <img src="assets/yousuo.svg" alt="有所设计研习社">
 </button>
 <nav>${['解读作品集','怎么做作品集','如何面向未来','课程安排'].map((t,j)=>'<button data-page="'+[1,22,31,35][j]+'" '+(i>0&&j===p.chapter?'aria-current="true"':'')+'>'+t+'</button>').join('')}</nav>
 <div class="row toolbar"><button data-cmd="index" aria-label="打开目录" title="目录（O）"><svg viewBox="0 0 24 24"><path d="M2 5h20M2 12h20M2 19h14"/></svg></button><button data-cmd="full" aria-label="全屏" title="全屏（F）"><svg viewBox="0 0 24 24"><path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/></svg></button></div></header>
 <div class="folio still"><button data-cmd="index" aria-label="当前页，打开目录">${pad(i+1)} <span>/ ${total}</span></button><button data-cmd="prev" aria-label="上一步" ${i===0?'disabled':''}>${go(49,3)}</button><button data-cmd="next" aria-label="下一步">${go(49,3)}</button></div>
 <div class="meterLine still" style="width:${100*(i+1)/total}%"></div>`;
 return `<article aria-label="${p.title}${s}" class="slide ${p.style} fresh">${hdr}${body}</article>`;
}
function show(n,k=0,force=false){
 if(!Number.isInteger(n)||n<0||n>=total)return;
 k=clamp(k|0,0,stepCount(n)-1);
 if(!force&&n===pn&&st===k&&sheet.childElementCount)return;
 closeModal();hideControls();pn=n;st=k;
 $$('#sheet video').forEach(v=>{v.pause();v.muted=true});
 sheet.innerHTML=markup(n,k);sheet.dataset.folio=pn+1;sheet.dataset.phase=k+1;
 const h='#'+(n+1)+(k?'.'+(k+1):'');
 if(location.hash!==h){try{history.replaceState(null,'',h)}catch{location.hash=h}}
 $('#at').textContent=pad(n+1)+' / '+total+(current().steps.length?' · '+(k+1)+'/'+stepCount(n):'');
 slideVideo=null;
 $$('#sheet video').forEach(v=>{
  const wrap=v.parentElement,btn=wrap.querySelector('[data-video=play]');
  v.ontimeupdate=()=>{wrap.querySelector('.progress').style.width=100*(v.currentTime/v.duration||0)+'%'};
  const state=()=>{wrap.classList.toggle('paused',v.paused);btn.textContent=v.paused?'播放':'暂停'};
  v.onplay=v.onpause=state;
  v.onerror=()=>{if(v.isConnected){const link=document.createElement('a');link.className='hint';link.href=v.src;link.textContent='打开本地视频 ↗';link.target='_blank';wrap.append(link)}};
  v.muted=true;v.play().catch(state);
 });
}
function move(d,skip=false){
 if(!modal.hidden){closeModal();return}
 if(pn===0&&d===1&&!skip&&window.matchMedia('(prefers-reduced-motion:no-preference)').matches){
  if(sheet.querySelector('.opening'))return;
  const book=sheet.querySelector('#book');book?.classList.add('opening');
  setTimeout(()=>{if(book?.isConnected)show(1)},470);return
 }
 if(!skip&&st+d>=0&&st+d<stepCount(pn)){show(pn,st+d);return}
 if(pn+d<0||pn+d>=total)return;
 show(pn+d,d===-1&&!skip?stepCount(pn-1)-1:0);
}
function closeModal(){modal.hidden=true;modal.replaceChildren()}
function backdrop(body){
 if(!modal.hidden){closeModal();return}
 modal.innerHTML='<button class="close" aria-label="关闭" data-cmd="escape">×</button>'+body;
 modal.hidden=false;modal.scrollTop=0;hideControls();modal.querySelector('.on')?.scrollIntoView({block:'nearest'});
}
function index(){
 const group=(start,end)=>pages.slice(start,end).map((p,j)=>{
  const i=j+start;
  return (i===1||pages[i-1]?.chapter!==p.chapter&&i!==0?'<h2>'+pad(p.chapter+1)+'　'+chapters[p.chapter]+'</h2>':'')+`<button class="${i===pn?'on':''}" data-page="${i}"><span class="num">${pad(i+1)}</span>${p.title}</button>`;
 }).join('');
 backdrop('<div class="idx"><div>'+group(0,14)+'</div><div>'+group(14,28)+'</div><div>'+group(28,total)+'</div></div>');
}
function help(){backdrop('<div class="keys"><h2>放映快捷键</h2>'+[['前进 / 后退','→　←'],['前进一页 / 后退一页','↓　↑'],['播放或暂停视频','V'],['视频声音','M'],['剧场灯光','L'],['重播当前页','R'],['放映目录','O'],['切换全屏','F'],['封面 / 名片','Home　End'],['关闭','Esc']].map(a=>'<div class="spread"><span>'+a[0]+'</span><b>'+a[1]+'</b></div>').join('')+'</div>')}
function enlarge(id){
 const full=['023428','235039','234451'].includes(id);
 backdrop(`<div class="enlarge ${full?'detail':''}" data-cmd="escape"><img alt="作品原图" src="assets/${id}.png"></div>`);
}
function videoAction(op,v){
 const all=$$('#sheet video');if(!all.length)return;
 let targets=v?[v]:op==='mute'?[slideVideo||all[0]]:all;
 if(v)slideVideo=v;
 const play=targets.some(v=>v.paused);
 for(const vid of targets){
  if(op==='play'){if(play)vid.play().catch(()=>{});else vid.pause()}
  if(op==='restart'){vid.currentTime=0;vid.play().catch(()=>{})}
  if(op==='mute'){
   const sound=vid.muted;
   all.forEach(a=>{a.muted=a!==vid||!sound;a.parentElement.querySelector('[data-video=mute]').textContent=a.muted?'开声音':'静音'});
   if(sound)vid.play().catch(()=>{});
  }
 }
}
function toast(s){clearTimeout(msgTimer);$('#toast').textContent=s;$('#toast').hidden=false;msgTimer=setTimeout(()=>$('#toast').hidden=true,2700)}
function hidesoon(){clearTimeout(controlTimer);controlTimer=setTimeout(hideControls,2300)}
function hideControls(){controls.classList.remove('show');if(controls.contains(document.activeElement))document.activeElement.blur()}
function toolsOn(){if(!modal.hidden)return;controls.classList.add('show');hidesoon()}
async function full(){
 try{if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);else await (document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen).call(document.documentElement)}
 catch{toast('请用浏览器菜单进入全屏')}
}
function run(cmd){
 switch(cmd){
 case 'lighting':if(current().style==='drama')setShowCue(!cueWarm);break;case 'prev':move(-1);break;case 'next':move(1);break;
 case 'prevpage':move(-1,true);break;case 'nextpage':move(1,true);break;
 case 'first':show(0);break;case 'last':show(total-1);break;
 case 'replay':show(pn,st,true);break;
 case 'play':case 'mute':videoAction(cmd);break;
 case 'index':index();break;case 'help':help();break;case 'full':full();break;
 case 'escape':closeModal();break;
 }
}
const bindings={ArrowRight:'next',ArrowLeft:'prev',ArrowDown:'nextpage',ArrowUp:'prevpage',PageUp:'prev',PageDown:'next',' ':'next',Enter:'next',Backspace:'prev',Home:'first',End:'last',Escape:'escape',f:'full',o:'index',v:'play',m:'mute',l:'lighting',r:'replay','?':'help'};
function handleKey(e){
 if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing||e.target?.matches('select,input,textarea'))return;
 if((e.key==='Enter'||e.key===' ')&&e.target?.matches('button:focus-visible,a:focus-visible')&&e.target.dataset.byTab)return;
 const key=e.key.length===1?e.key.toLowerCase():e.key;
 if(e.key==='Tab'){toolsOn();return}
 if(!modal.hidden&&['ArrowDown','ArrowUp','PageDown','PageUp'].includes(e.key))return;
 const op=bindings[key];
 if(!op)return;e.preventDefault();if(e.repeat&&op!=='prev'&&op!=='next')return;
 run(op);
}
addEventListener('keydown',handleKey);
addEventListener('message',e=>{
 const d=e.data||{};
 if(d.tag==='lecture-card'&&e.source===$('#sheet iframe')?.contentWindow){if(d.key==='move')toolsOn();else if(bindings[d.key])run(bindings[d.key])}
});
function audienceInit(){
 scaleSheet();addEventListener('resize',scaleSheet);
 show(...hashState(),true);
 addEventListener('hashchange',()=>show(...hashState()));
 addEventListener('pointermove',e=>{if(e.clientY>innerHeight-36&&Math.abs(e.clientX-innerWidth/2)<innerWidth*.24)toolsOn()});
 addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey||!modal.hidden||Math.abs(e.deltaY)<Math.abs(e.deltaX))return;
  e.preventDefault();const now=Date.now();
  if(now-wheelAt>205){wheelSum=0;wheelLock=false}
  wheelAt=now;if(wheelLock)return;
  wheelSum+=e.deltaY*(e.deltaMode?28:1);
  if(Math.abs(wheelSum)>53){wheelLock=true;move(wheelSum>0?1:-1)}
 },{passive:false});
 addEventListener('touchstart',e=>{touchOrigin=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});
 addEventListener('touchend',e=>{if(!touchOrigin||!modal.hidden)return;const dx=e.changedTouches[0].clientX-touchOrigin[0],dy=e.changedTouches[0].clientY-touchOrigin[1];touchOrigin=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4){lastMove=Date.now();move(dx<0?1:-1)}else if(e.changedTouches[0].clientY>innerHeight-45&&!e.target.closest('button,a')){lastMove=Date.now();toolsOn()}},{passive:true});
 addEventListener('click',e=>{
  if(Date.now()-lastMove<340)return;
  if(e.target.closest('a'))return;
  const row=e.target.closest('[data-detail]');
  if(row){const open=row.getAttribute('aria-expanded')==='true';$$('[data-detail]').forEach(r=>r.setAttribute('aria-expanded','false'));row.setAttribute('aria-expanded',String(!open));return}
  const sample=e.target.closest('[data-sample]');
  if(sample){$$('[data-sample]').forEach(r=>r.setAttribute('aria-pressed',String(r===sample)));$('.textile').innerHTML=dyeDetail(+sample.dataset.sample);return}
  if(e.target.closest('.deckPic')){setShowCue(!cueWarm);return}
  const light=e.target.closest('[data-light]');if(light){setShowCue(light.dataset.light==='warm');return}const obj=e.target.closest('[data-cmd],[data-step],[data-page],[data-zoom],.frameVideo');
  if(obj){
   const d=obj.dataset;
   if(d.cmd){run(d.cmd);if(controls.contains(obj))obj.blur();return}
   if(d.page!=null){closeModal();show(+d.page);return}
   if(d.step!=null){show(pn,+d.step);return}
   if(d.zoom){enlarge(d.zoom);return}
   if(obj.matches('.frameVideo')){videoAction(e.target.closest('[data-video]')?.dataset.video||'play',obj.querySelector('video'));return}
  }
  if(!modal.hidden){if(e.target===modal)closeModal();return}
  if(!e.target.closest('#controls'))move(e.clientX<innerWidth*.11?-1:1);
 });
 addEventListener('focusin',e=>{if(e.target.matches('button:focus-visible,a:focus-visible'))e.target.dataset.byTab='1'});
 addEventListener('focusout',e=>{if(e.target.dataset)delete e.target.dataset.byTab});
}
audienceInit();
