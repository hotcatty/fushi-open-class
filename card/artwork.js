(()=>{
  const repeat = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
  function engrave(svg, back) {
    const prefix = back ? 'verso-' : 'recto-';
    const paint = key => `url(#${prefix}${key})`;
    const gradient = (key, colors, x=1, y=1) =>
      `<linearGradient id="${prefix}${key}" x2="${x}" y2="${y}">` +
      colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('') +
      '</linearGradient>';
    const defs = `<defs>
      ${gradient('pearl',back ? ['#daeaf9','#f2fafa','#f5fcf7','#c7eff2'] : ['#c8edf3','#eef0fc','#f4faf3','#d0f5ee','#d2e7fa'])}
      ${gradient('foil',['#669aca','#68c7d8','#e0a8b8','#ebcd8a','#6dc4ac','#71a8ec','#a397cf'],.95,.2)}
      ${gradient('west',['#9cdce7','#5ab7c5','#4679ad'],.45,1)}
      ${gradient('east',['#e0f6df','#87dfc8','#6eb0ba'],.25,.9)}
      ${gradient('roof',['#d4fcfe','#ffffff','#a8f1dd'],.95,.35)}
      <pattern id="${prefix}hatch" patternUnits="userSpaceOnUse" width="4" height="4"><path d="M0 0V4" stroke="#1f6685" stroke-width="1"/></pattern>
      <pattern id="${prefix}lattice" patternUnits="userSpaceOnUse" width="52" height="30">
        <path d="M0 0L52 30M52 0L0 30M26 15V0M0 15V30M52 15V30" fill="none" stroke="#257298" stroke-width=".9"/>
      </pattern>
    </defs>`;
    // Each course of the isometric relief is drawn from the back toward the front.
    function relief(x,y,unit,levels,opacity) {
      const dx=unit, dy=unit*.57735;
      const blocks=levels.flatMap((row,r)=>row.map((h,c)=>({u:c-r,v:c+r,h})))
        .filter(b=>b.h).sort((a,b)=>a.v-b.v);
      return `<g transform="translate(${x} ${y})" opacity="${opacity}" stroke-linejoin="round" stroke="#266889" stroke-width=".95">` +
        blocks.map(({u,v,h})=>{
          const a=dx-1.6,b=dy-.92,z=h*dy;
          const left=`M0 0l${-a} ${-b}v${-z}l${a} ${b}Z`;
          const right=`M0 0l${a} ${-b}v${-z}l${-a} ${b}Z`;
          return `<g transform="translate(${u*dx} ${v*dy})">
            <path d="${left}" fill="${paint('west')}"/>
            <path d="${left}" fill="${paint('hatch')}" stroke="none" opacity=".42"/>
            <path d="${right}" fill="${paint('east')}"/>
            <path d="M0 ${-z}l${-a} ${-b} ${a} ${-b} ${a} ${b}Z" fill="${paint('roof')}"/>
            <path d="M0 ${-z+2}V-2M2 ${-z+1}l${a-4} ${-b+2}" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="1.15"/>
            <path d="${repeat(h-1,k=>`M1 ${-(k+1)*dy}l${a-2} ${1-b}`)}" stroke-opacity=".5" stroke-width=".8"/>
          </g>`;
        }).join('')+'</g>';
    }
    // Interleaved fine lines run into the edges. Keep a quiet field behind the type.
    function ribbon(n,curve,opacity) {
      return `<g fill="none" stroke="${paint('foil')}" opacity="${opacity}">`+
        repeat(n,i=>`<path d="${curve(i/(n-1))}" stroke-width="${i%6===0 ? 1.9 : 1.15}"/>`)+'</g>';
    }
    const top = ribbon(28,t=>`M${352+t*245} -40 C${642+t*73} ${53+t*218} ${700+t*195} ${202-t*326} 1060 ${-10+t*216}`,back ? .32 : .59);
    const left = ribbon(32,t=>`M-22 ${32+t*495} C${160+t*85} ${118+t*360} ${305-t*58} ${346+t*177} ${124-t*158} 642`,back ? .13 : .7);
    const base = ribbon(42,t=>`M-40 ${474+t*194} C${344+t*183} ${665-t*217} ${581+t*186} ${403+t*334} 1035 ${530-t*211}`,back ? .3 : .67);
    const side = ribbon(21,t=>`M${688+t*207} 612 C${1052-t*75} ${386-t*47} ${783+t*111} ${154+t*134} 1060 ${122+t*131}`,.67);
    const profile = back
      ? relief(1010,264,26,[[3,1],[6,4,2],[4,7,4],[2,4,5,2],[0,2,3,2]],.5)
      : relief(944,256,26,[[5,4,2,2],[7,5,3,1],[3,6,3,2],[2,4,5,3,2],[0,2,3,2,1],[0,0,1,2]],.84)+
        relief(184,489,19,[[1,2,4,2,1,0,1],[2,3,2,5,3,2,0,1],[1,1,2,3,2,1,1],[0,0,1,2,1]],.71);
    svg.innerHTML=defs+`<rect width="1000" height="590" fill="${paint('pearl')}"/>
      <path d="M790 0H1000V590H842L949 355Z" opacity=".16" fill="${paint('lattice')}"/>
      <path d="M-4 472L200 369L432 591H0Z" opacity="${back ? .06 : .19}" fill="${paint('lattice')}"/>
      <g transform="translate(0 -44)">${top}</g>
      ${left}
      <g transform="translate(0 32)">${base}</g>
      <g opacity="${back ? .45 : .85}">${side}</g>
      <g fill="${paint('foil')}">
        <rect x="22" y="50" width="5" height="490" rx="2"/>
        <rect x="31" y="50" width="1.5" height="490"/>
      </g>
      <path stroke="#277393" stroke-opacity=".44" stroke-width="1.2" d="${repeat(87,i=>`M36 ${54+i*5.6}h${i%5?4:11}`)}"/>
      ${profile}
      <rect x="8" y="8" width="984" height="574" rx="31" fill="none" stroke="white" stroke-opacity=".75" stroke-width="1.5"/>`;
  }
  engrave(document.querySelector('.front .art'),false);
  engrave(document.querySelector('.back .art'),true);
})();
