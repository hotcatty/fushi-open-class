const pad=n=>String(n).padStart(2,'0'), seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const box=(x,y,w,h='',css='')=>'left:'+x+'px;top:'+y+'px;width:'+w+'px;'+(h?'height:'+h+'px;':'')+css;
const el=(x,y,w,content,cls='',css='',h='')=>'<div class="abs '+cls+'" style="'+box(x,y,w,h,css)+'">'+content+'</div>';
const svg=(w,h,body,extra='')=>'<svg viewBox="0 0 '+w+' '+h+'" width="100%" xmlns="http://www.w3.org/2000/svg" '+extra+'>'+body+'</svg>';
const mark=(color='var(--verm)')=>svg(48,36,`<g fill="${color}"><path d="M0 5H12L8 31H-4Z"/><path d="M16 5H28L24 31H12Z"/><path d="M32 5H44L40 31H28Z"/></g>`,'style="width:44px;margin-left:4px"');
const tip=t=>'<div class="sign"><i class="tip"></i>'+t+'</div>';
const path=(d,color='currentColor',width=4,fill='none')=>`<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const go=(w=90,stroke=4)=>svg(w,42,path('M1 21 H'+(w-4)+'m-18 -18 18 18 -18 18','currentColor',stroke),'style="flex:none;width:'+w+'px"');
const crop=(id,width,x,y,w,h,base=1400)=>`<span class="crop" style="width:${width}px;height:${width*h/w}px"><img draggable="false" alt="" src="assets/${id}.png" style="width:${base/w*100}%;top:${-y/h*100}%;left:${-x/w*100}%"></span>`;
const zoom=(id,body,title='查看原图',cls='',css='')=>`<button data-zoom="${id}" aria-label="${title}" title="${title}" class="zoom ${cls}" style="${css}">${body}</button>`;
const pic=(id,w,css='',alt='')=>`<img draggable="false" src="assets/${id}.png" width="${w}" style="${css}" alt="${alt}">`;
const tabs=(labels,k)=>`<div class="tabbar">${labels.map((t,i)=>`<button data-step="${i}" aria-pressed="${k===i}"><span class="num">${pad(i+1)}</span>${t}</button>`).join('')}</div>`;
const video=(id,w,h,label)=>`<div class="frameVideo" data-film="${id}" style="width:${w}px;height:${h}px" role="group" aria-label="${label}"><video preload="metadata" loop muted playsinline poster="assets/${id}.jpg" src="assets/${id}.mp4" aria-label="${label}"></video><div class="switch"><button data-video="play">暂停</button><button data-video="mute">开声音</button><button data-video="restart">重播</button></div><div class="progress"></div></div>`;
const book=()=>`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs> <symbol id="arrow" viewBox="0 0 32 32"><path d="M3 16h25M17 5l11 11-11 11" stroke="currentColor" stroke-width="2.2" fill="none"/></symbol> <symbol id="replay" viewBox="0 0 24 24"><path d="M3 4v6h6M3.5 10a9 9 0 1 1 .2 5" stroke="currentColor" stroke-width="2" fill="none"/></symbol> <symbol id="aster" viewBox="0 0 100 100"><path d="M50 0v100M0 50h100M14 14l72 72M86 14L14 86" stroke="currentColor" stroke-width="16" /></symbol></defs></svg>
<div class="hero"><div class="pretitle">北师大未来设计学院</div>
<h1>复试作品集<br>公开课<svg><use href="#aster"/></svg></h1>
<div class="date">2026.12.27　周日 19:00</div></div>
<div id="desk"><div id="book"><div class="leaf"></div>     <button class="bookcover" data-cmd="next" title="打开作品集" aria-label="打开黑猫作品集">      <img class="coverCat" src="assets/cat.png" alt="橘底像素黑猫">      <div class="ink"><b>PORTFOLIO</b><div><span>DESIGN</span><i></i><span>SFD</span></div></div>      <div class="badge" aria-hidden="true"><svg viewBox="0 0 100 100"><path id="ring" fill="none" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1 -76 0"/><text><textPath href="#ring" textLength="237">OPEN CLASS　✳　OPEN CLASS　✳　</textPath></text><use href="#aster" x="24" y="24" width="52" height="52"/></svg></div>      <div class="spine"></div>     </button></div></div>
<button class="jump" data-cmd="next"><svg><use href="#arrow"/></svg>翻开作品集</button>`;
// Stroke weights are in slide pixels, independent of the 24-unit icon grid.
const lineIcon=(name,size=38,weight=1.7)=>svg(24,24,lectureIcons[name],
 `class="lineIcon" data-icon="${name}" aria-hidden="true" style="width:${size}px;height:${size}px" fill="none" stroke="currentColor" stroke-width="${24*weight/size}" stroke-linejoin="round" stroke-linecap="round"`);
const heroIcon=(name,cx,cy,size=180)=>el(cx-size/2,cy-size/2,size,lineIcon(name,size,2.5),'blue');
// Keep small arrowheads even when the space between the two terms is wide.
const flowArrow=(w=38,head=7)=>svg(w,20,path(`M2 10H${w-2}m-${head} -${head} ${head} ${head} -${head} ${head}`,'currentColor',1.4),
 `class="flowArrow" aria-hidden="true" style="width:${w}px;height:20px;flex:none"`);
const flowSVG=()=>svg(720,670,`<g fill="none" stroke="#282d3c" stroke-width="1.35"><circle cx="360" cy="228" r="217"/><circle cx="220" cy="454" r="217"/><circle cx="500" cy="454" r="217"/></g><clipPath id="h"><circle cx="360" cy="228" r="216"/></clipPath><clipPath id="r"><circle cx="500" cy="454" r="216"/></clipPath><g clip-path="url(#h)"><g clip-path="url(#r)"><circle cx="220" cy="454" r="216" fill="#214df5"/></g></g><g font-weight="520" font-size="31" text-anchor="middle" fill="currentColor"><text x="360" y="185">思维深度</text><text x="164" y="496">交叉学科</text><text x="556" y="496">落地创新</text></g>`);
