// Short helpers for writing weeks 3-16 (w03.js … w16.js). Same capsule format as content.js.
// cap(id, title, Marathi title, pages, sections, activity, questions, extra). extra: r = maths rules, bq = short quote from the book.
const cap=(id,t,mrT,pages,s,act,q,x={})=>{s.forEach((o,i)=>{if(typeof o.f=='function'){FIG[id+'_'+i]=o.f;o.f=id+'_'+i}});CAPS[id]={t,mrT,pages,s,act,q:q.flat()};if(x.r)RULES[id]=x.r;if(x.bq)QUOTE[id]=x.bq};
const S=(h,p,mr,f)=>({h,p:[].concat(p),mr,...(f?{f}:{})});
// Questions. s = section index. In mc the right answer comes first; fl accepts answers split by |; ma and cr take pairs.
const mc=(s,q,o,e)=>({t:'mcq',s,q,o:o.map(String),e});
const fl=(s,q,a,e)=>({t:'fill',s,q,a:String(a).split('|'),e});
const ma=(s,q,l,e)=>({t:'match',s,q,p:l.map(x=>x.map(String)),e});
const or=(s,q,i,e)=>({t:'order',s,q,i:i.map(String),e});
const so=(s,q,b,x,y,e)=>({t:'sort',s,q,b,i:[...x.map(v=>[String(v),0]),...y.map(v=>[String(v),1])],e});
const ju=(s,q,a,e)=>({t:'jumble',s,q,a,e});
const cr=(s,q,w,e)=>({t:'cross',s,q,w,e});
const G=g=>({g});
const pick=a=>a[rnd(0,a.length-1)];
// Three wrong numbers near n, none equal to it.
const near=(n,d=[1,10,100])=>{const o=new Set;let i=0;while(o.size<3){const v=n+pick([-1,1])*pick(d)*(1+(i++>9?rnd(1,5):0));if(v>=0&&v!=n)o.add(v)}return[...o]};
const nums=(n,...w)=>[n,...w].map(fmt);

// Picture builders. Each returns a function, like the entries of FIG. "|" breaks a label into lines.
const lines=(x,y,s,o={})=>String(s).split('|').map((l,i)=>tx(x,y+i*(o.z||14)*1.2,l,{z:14,...o})).join('');
const PAL=['#ffe39a','#bfe6ff','#ffc9c0','#c9ecc4','#e6d0ff','#ffd9ad'];
const pic=(alt,h,inner,bg)=>()=>svg(alt,h,typeof inner=='function'?inner():inner,bg||'#fff3d1');
const em=(x,y,e,z=40)=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle">${e}</text>`;
// Cards with a big symbol and a label: [[symbol,label],…], up to c in a row.
const cards=(alt,l,c=Math.min(l.length,l.length==4?2:3))=>()=>{const w=400/c,r=Math.ceil(l.length/c),two=l.some(x=>x[1].includes('|')),H=two?118:102;return svg(alt,r*H+10,l.map(([e,t],i)=>{const x=(i%c)*w,y=(i/c|0)*H+8;return`<rect x="${x+5}" y="${y}" width="${w-10}" height="${H-8}" rx="16" fill="${PAL[i%6]}" stroke="${K}" stroke-width="2"/>${em(x+w/2,y+50,e,[...e].length>4?26:38)}${lines(x+w/2,y+75,t)}`}).join(''),'#fff')};
// Steps joined by arrows, in one or two rows.
const flow=(alt,l)=>()=>{const c=l.length>4?Math.ceil(l.length/2):l.length,w=400/c,r=Math.ceil(l.length/c),H=130;return svg(alt,r*H,defs()+l.map(([e,t],i)=>{const x=(i%c)*w,y=(i/c|0)*H;return`<circle cx="${x+w/2}" cy="${y+44}" r="30" fill="${PAL[i%6]}" stroke="${K}" stroke-width="2"/>${em(x+w/2,y+55,e,30)}${lines(x+w/2,y+94,t,{z:13})}${i%c<c-1&&i<l.length-1?arrow(`M${x+w/2+35} ${y+44}h${w-80}`,RED):''}`}).join(''),'#fff3d1')};
const barsF=(alt,unit,l,note='')=>()=>{const m=Math.max(...l.map(x=>x[1]));return`<div class="bars" role="img" aria-label="${alt}">${l.map(([a,v])=>`<div><span>${a}</span><i><b style="width:${v/m*100}%"></b></i><em>${fmt(v)}${unit?' '+unit:''}</em></div>`).join('')}${note?`<small>${note}</small>`:''}</div>`};
const tab=(alt,rows)=>()=>`<table class="tt" aria-label="${alt}">${rows.map((r,i)=>`<tr>${r.map(c=>i?`<td>${frac(String(c))}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table>`;
// Column sums: col(['34,567','+ 21,345'],'55,912')
const col=(alt,rows,ans,note='')=>()=>svg(alt,60+rows.length*34+(note?24:0),`${rows.map((r,i)=>tx(270,34+i*34,r,{z:27,a:'end'})).join('')}<path d="M130 ${46+(rows.length-1)*34}h150" stroke="${K}" stroke-width="3"/>${tx(270,76+(rows.length-1)*34,ans,{z:27,a:'end',c:'#c9301f',w:700})}${note?tx(200,104+(rows.length-1)*34,note,{z:14}):''}`,'#fff3d1');
// Polygon from [[x,y],…]
const poly=(p,f=SUN,s=K,w=3)=>`<path d="M${(typeof p=='string'?p.split(' ').map(q=>q.split(',')):p).map(a=>a.join(' ')).join('L')}z" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`;
const seg=(d,c=K,w=3,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
// Angle of a degrees at x,y with arm length r
const ang=(x,y,a,r=80,c=RED)=>{const t=a*Math.PI/180,X=x+r*Math.cos(t),Y=y-r*Math.sin(t),k=22;return`${a==90?seg(`M${x+16} ${y}v-16h-16`,c,3):seg(`M${x+k} ${y}A${k} ${k} 0 ${a>180?1:0} 0 ${x+k*Math.cos(t)} ${y-k*Math.sin(t)}`,c,3)}${seg(`M${x+r} ${y}H${x}L${X} ${Y}`,K,5)}`};
// Clock face at x,y
const clk=(x,y,h,m,r=44)=>{const p=(a,l)=>`${x+l*Math.sin(a*Math.PI/180)} ${y-l*Math.cos(a*Math.PI/180)}`;return`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${K}" stroke-width="4"/>${[...Array(12)].map((_,i)=>seg(`M${p(i*30,r-4)}L${p(i*30,r-(i%3?8:12))}`,K,i%3?2:3)).join('')}${seg(`M${x} ${y}L${p((h%12)*30+m/2,r*.5)}`,K,6)}${seg(`M${x} ${y}L${p(m*6,r*.75)}`,RED,4)}`};
// Squared grid; f(x,y) gives a fill or ''
const grid=(x,y,c,r,s,f=()=>'')=>[...Array(c*r)].map((_,i)=>`<rect x="${x+i%c*s}" y="${y+(i/c|0)*s}" width="${s}" height="${s}" fill="${f(i%c,i/c|0)||W}" stroke="${K}" stroke-width="1.5"/>`).join('');
// Week n (3-16) follows the same timetable every week.
const addWeek=n=>{const m=4*n-3,x=3*n-2;WEEKS.push([['m'+m,'e'+x],['w'+x,'m'+(m+1)],['e'+(x+1),'w'+(x+1)],['m'+(m+2),'a'+n],['w'+(x+2),'e'+(x+2)],['m'+(m+3),'p'+n],['rev-m','rev-x']])};
