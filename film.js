/* The film. Scroll picks the scene; the scene then plays on its own clock, with the reference film's
   positions, timings and easings. T is film time in seconds, C[i] is where scene i starts. */
(()=>{
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],R=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('still');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ez=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2,mix=(a,b,t)=>a+(b-a)*t;
/* ordinary sections */
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),io.unobserve(e.target))),{rootMargin:'0px 0px -12% 0px'});
$$('.se h2,.se .f,.why,.plans').forEach(e=>io.observe(e));
const pic=$('#pricing');
const bill=$$('.bill button');bill.forEach((b,i)=>b.addEventListener('click',()=>{bill.forEach(x=>x.setAttribute('aria-pressed',x===b));$('#pricing').classList.toggle('quar',i===1)}));
{const m=$('.mq'),t=$('.tr');let x=0,v=0,d=null,moved=0,hov=0,see=!1,l=0,w=1;
if(calm){m.style.overflowX='auto'}else{[...t.children].forEach(c=>{const k=c.cloneNode(!0);k.setAttribute('aria-hidden','true');$$('a',k).forEach(a=>a.tabIndex=-1);t.append(k)});
const size=()=>{w=t.children[t.children.length/2].offsetLeft-t.children[0].offsetLeft};size();addEventListener('resize',size);
m.addEventListener('pointerdown',e=>{if(e.button)return;d=e.clientX;moved=0;v=0});addEventListener('pointermove',e=>{if(d===null)return;const k=e.clientX-d;d=e.clientX;moved+=Math.abs(k);x+=k;v=k*60;moved>6&&m.classList.add('drag')});
const up=()=>{d=null;m.classList.remove('drag')};addEventListener('pointerup',up);addEventListener('pointercancel',up);m.addEventListener('click',e=>{moved>6&&e.preventDefault()},!0);m.addEventListener('dragstart',e=>e.preventDefault());m.addEventListener('pointerenter',()=>hov=1);m.addEventListener('pointerleave',()=>hov=0);
const f=n=>{if(!see)return;const dt=Math.min(.05,(n-l)/1e3);l=n;if(d===null){x+=(v-(hov?0:34))*dt;v*=Math.exp(-3*dt)}x=((x%w)-w)%w;t.style.transform=`translate3d(${x.toFixed(1)}px,0,0)`;requestAnimationFrame(f)};
new IntersectionObserver(([e])=>{const o=see;see=e.isIntersecting;see&&!o&&(l=performance.now(),requestAnimationFrame(f))}).observe(m)}}
const film=$('#film'),hero=$('#hero');
if(calm){$('#wall').after(film);film.classList.add('flat');$$('.sc',film).forEach(e=>e.classList.add('on'));return}

/* the reference film's easings: out, in-out, in, back */
const outX=i=>i>=1?1:1-2**(-10*i),io4=i=>i<.5?8*i**4:1-(-2*i+2)**4/2,inC=i=>i*i*i,back=i=>1+2.9*(i-1)**3+1.9*(i-1)**2,mod=(i,t)=>(i%t+t)%t;
const DUR=[.1,3,3.2,3.6,2.7,2.9,2.9,2.9,3.7,2.2,3,2.4,2.4,2.8],N=DUR.length-1,C=[];DUR.reduce((a,d)=>(C.push(a),a+d),0);
/* scroll stops: [scene, moment the scene waits at, scroll needed to get there]. Nothing moves on to the next beat until the page is scrolled */
const fin=i=>C[i]+DUR[i]-.001,ST=[[0,fin(0),0],[1,C[1]+1.4,1],[1,fin(1),.55],[2,C[2]+1.93,1],[2,fin(2),.55],[3,C[3]+1.3,1],[3,fin(3),.55],[4,fin(4),1],[5,fin(5),1],[6,fin(6),1],[7,fin(7),1],[8,C[8]+1.42,1],[8,C[8]+2.03,.55],[8,C[8]+2.64,.55],[8,fin(8),.55],[9,fin(9),1],[10,fin(10),1],[11,fin(11),1],[12,fin(12),1],[13,fin(13),1]],SP=[];ST.reduce((a,x)=>(SP.push(a+x[2]),a+x[2]),0);
const stage=$('#stage'),wall=$('#wall'),slots=$$('#wall li'),tiles=$$('#tiles>*'),blocks=$$('#blocks>*'),ords=$$('#ords>*'),F=$('#F'),ph=$('#ph'),k1=$('.k1',F),k2=$('.k2',F),cu=$('#cu'),tog=$('#tog'),srch=$('#srch'),kit=$('#kit'),tabs=$$('.tabs button'),lpt=$('#lpt'),lpr=$('rect',lpt);
let T=0,now=0,Ce=1,Me=1,u=9,tall=!1,Te=80,dn=50,SL=[],spin=0,spinTo=0,last=0,shown=-1,cutting=!1;
const ee=(t,d,e=outX)=>e(cl((T-t)/d));
/* a value that moves through keyframes: [start, value, seconds, ease] */
const track=(first,...k)=>()=>{let e=k.length-1;for(;e>=0&&T<k[e][0]+k[e][2];)e--;let v=e<0?first():k[e][1]();for(let a=e+1;a<k.length&&T>=k[a][0];a++){const[t,to,d,es=io4]=k[a],n=to(),q=es((T-t)/d),r={};for(const p in v)r[p]=mix(v[p],n[p]??v[p],q);v=r}return v};
const P=(x,y,w,h,a=1,r=0)=>({x,y,w,h,a,r}),Fr=(x,y,w,h,o,p,s={})=>({x,y,w,h,pw:w,ph:h,o,p,a:1,dx:0,dy:0,turn:0,gap:1,...s});
const fw=()=>tall?11:14,base=()=>tall?18:21,rowY=i=>tall?[dn-60/u-9,dn-60/u-23,dn-60/u-37][i]:[29,9.4,-10.2][i],tw=()=>tall?[9.6,13,10.2]:[17.5,18.4,18.9],TAU=Math.PI*2;
let kw0=70,ky0=12;const KW=()=>kw0,KH=()=>kw0*.697,KY=()=>ky0;
const slot=n=>SL[n]||P(0,0,10,12);
/* the list held by the brackets: line height, centre and widest line so far, in units */
const lst=$$('#lst>*'),obs=$$('#obs>*'),LH=()=>tall?4.7:6.3,LD=()=>tall?4.2:5,LT=()=>tall?-17:-5.5,LB=k=>LD()+LH()*(k+1)+.6,lw=k=>Math.max(...lst.slice(0,k+1).map(e=>e.offsetWidth))/u+(tall?2.5:4);
const OP=[[-55,-8,-5],[53,-9,4],[-57,13,-5],[55,13,6],[-54,34,5],[54,34,-5]],OT=[[-14,20,-5],[14,19,4],[-16,31,-5],[0,27,6],[2,37,5],[16,33,-5]];
/* the pyramid, right way up: 7, 5, 3 and 1 tiles. The creator climbs it: she posts at the base, sells in the middle, becomes the ad on top */
const gts=$$('#gr>*'),GY=()=>tall?19:17.6,GP=()=>tall?[6.4,10.6]:[13,12.9],GT=()=>tall?[5.9,10]:[12.2,12.1],RY=k=>GY()+(1.5-k)*GP()[1],
 CELL=[];[7,5,3,1].forEach((n,k)=>{for(let j=0;j<n;j++)CELL.push([j-(n-1)/2,k])});
const gbox=(c,q)=>[c*GP()[0]-(GP()[0]-GT()[0]),q*GP()[1]-(GP()[1]-GT()[1])],
 hexc=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),plainOf=b=>hexc(b[1]).map((v,i)=>Math.round(mix(v,b[2]?255:hexc('#7128FE')[i],.2)));
const wallOf=(A,B,q)=>{const on=T>C[4]&&T<C[8]+.75;$('#gr').style.visibility=on?'visible':'hidden';if(!on){gts.forEach(e=>e.style.visibility='hidden');return}
 const pa=plainOf(A),pb=plainOf(B),pc=`rgb(${pa.map((v,i)=>Math.round(mix(v,pb[i],q))).join()})`,[px]=GP(),[w,h]=GT();
 gts.forEach((e,i)=>{const[c,k]=CELL[i],d=Math.abs(c),a=ee(C[4]+.15+k*.2+d*.05,.6,back),x=ee(C[8]+(3-k)*.05+d*.02,.5,inC),
  f0=k<2?(d||k?C[5]+.15+k*.18+d*.06:C[6]+.1):k===2?(d?C[6]+.35+d*.08:C[7]+.1):1e9,f=ee(f0,.5,io4),v=a>0&&x<1&&!(k===3&&T>C[7]+.7);e.style.visibility=v?'visible':'hidden';if(!v)return;
  e.style.width=w*u+'px';e.style.height=h*u+'px';e.style.background=pc;e.firstChild.style.opacity=f>.5?1:0;e.style.opacity=cl(a*2)*(1-x);
  e.style.transform=`translate3d(${Ce/2+c*px*u}px,${Me/2+(RY(k)-(1-a)*16+x*x*30)*u}px,0) translate(-50%,-50%) rotate(${x*c*9}deg) scale(${Math.max(.02,Math.abs(1-2*f))},1)`})};
/* small labels around each level */
const fls=$$('#fls>*').map(e=>({e,k:+e.dataset.k,a:e.dataset.w.split(',').map(Number),b:e.dataset.t.split(',').map(Number)}));
fls.forEach(f=>f.i=fls.filter(x=>x.k===f.k).indexOf(f));
const floats=()=>fls.forEach(({e,k,a,b,i})=>{const t0=C[k]+.6+i*.14,q=ee(t0,.6,back),o=ee(C[k+1]-.02+i*.02,.35,inC),p=tall?b:a,v=T>=t0&&o<1&&p.length>1;e.style.visibility=v?'visible':'hidden';if(!v)return;
 e.style.opacity=cl(q*2)*(1-o);e.style.transform=`translate3d(${Ce/2+p[0]*u}px,${Me/2+(p[1]+(1-q)*6-o*5+Math.sin(now*1.1+i*2)*.35)*u}px,0) translate(-50%,-50%) scale(${mix(.7,1,q)})`});
const frame=track(()=>{const s=slot(11);return Fr(s.x,s.y,s.w,s.h,1,.01)},
 [C[1]+.3,()=>Fr(0,base(),fw()*.95,fw(),1,fw()*.55),1.1,outX],
 [C[2]+2,()=>Fr(0,tall?4:6,17,21,1,11),.9],
 [C[3]+.2,()=>Fr(0,tall?0:2,tall?21:25,tall?27:31,1,15,{gap:3.5}),.8],[C[3]+2.95,()=>Fr(0,tall?0:2,tall?21:25,tall?27:31,1,15),.5,back],
 [C[4],()=>{const b=gbox(7,4),t=GT();return Fr(0,GY(),b[0],b[1],1,tall?12:17,{pw:t[0],ph:t[1],dy:RY(0)-GY()})},1],
 [C[5],()=>{const b=gbox(7,2),t=GT(),y=(RY(0)+RY(1))/2;return Fr(0,y,b[0],b[1],1,tall?10:14,{pw:t[0],ph:t[1],dy:RY(0)-y})},.9],
 [C[6],()=>{const b=gbox(3,1),t=GT();return Fr(0,RY(2),b[0],b[1],1,tall?8:9,{pw:t[0],ph:t[1]})},.95],
 [C[7],()=>{const t=GT(),k=1.3,w=tall?10.4:t[0]*k;return Fr(0,RY(3)-t[1]*(k-1)/2,w,t[1]*k,1,tall?8:8.5)},.95],
 [C[8],()=>Fr(0,LT()+LB(0)/2,lw(0)*.8,LB(0),1,tall?8:12,{a:0}),.7],...[0,1,2].map(k=>[C[8]+.85+k*.6,()=>Fr(0,LT()+LB(k)/2,lw(k),LB(k),1,tall?8:12,{a:0}),.55,outX]),
 [C[9]+.05,()=>Fr(0,tall?-8:-9,2,2.4,0,tall?24:28,{a:0,turn:TAU}),1.1],
 [C[10]+.1,()=>Fr(0,KY(),KW(),KH(),1,tall?12:15,{a:0,turn:TAU}),.9],
 [C[13],()=>Fr(0,tall?-29:-22,8,10,0,tall?5:6,{a:0,turn:TAU}),.9]);
const scan=i=>{const e=Math.max(tall?22:25,(2*Te+24)/9),n=ee(C[3]+1.7,1.45,io4);return P((mod(i+1+n*18+4.5,9)-4.5)*e,tall?0:2,tall?17:20,tall?22:26)};
const path=i=>{const t=tall?Math.min(Te-5,22):64,e=tall?37:32,n=tall?9:14,a=2*(t-n),r=2*(e-n),s=Math.PI*n/2;let c=mod(i,1)*(2*a+2*r+4*s);const l=tall?0:1;
 for(const[d,p]of[[r,d=>[-t,e-n-d]],[s,d=>[-t+n-n*Math.cos(d/n),-e+n-n*Math.sin(d/n)]],[a,d=>[-t+n+d,-e]],[s,d=>[t-n+n*Math.sin(d/n),-e+n-n*Math.cos(d/n)]],[r,d=>[t,-e+n+d]],[s,d=>[t-n+n*Math.cos(d/n),e-n+n*Math.sin(d/n)]],[a,d=>[t-n-d,e]],[s,d=>[-t+n-n*Math.sin(d/n),e-n+n*Math.cos(d/n)]]]){if(c<=d){const A=p(c);return[A[0],A[1]+l]}c-=d}return[-t,e-n+l]};
const loop=i=>{const t=path(i/8+now*.022+spin+ee(C[13],2,io4)*.5);return P(t[0],t[1],tall?7.5:11,tall?9:13.5)};
const tileT=tiles.map((_,t)=>track(()=>P(Te*3,0,4,5,0),
 [C[3]-.02,()=>P(Te*3+t*25,2,20,26),.01],[C[3]+.3+t*.03,()=>scan(t),.9,outX],
 [C[4],()=>{const e=scan(t);return P(e.x*2.2,e.y,e.w,e.h,0)},.6,inC],
 [C[13]-.02,()=>{const e=loop(t);return P(e.x*2.6,e.y*2.6,e.w,e.h,0)},.01],[C[13]+.1+t*.03,()=>loop(t),1.2]));
const RC=[];[5,3].forEach((n,t)=>{for(let e=0;e<n;e++)RC.push([t,e-(n-1)/2])});
const blockT=blocks.map((el,t)=>{const[e,n]=RC[t],sN=+el.dataset.slot,y=()=>blockY(e),o=Math.sign(n)||(t%2?.5:-.5),c=()=>Math.sin(now*1.7)*(2-e)*.5;
 return track(()=>slot(sN),[C[1]+.25+(1-e)*.16+t*3%5*.05,()=>{const a=tall?9:14.5,r=tall?11:13;return P(n*(a+1)+c(),y(),a,r,1,c()*.8)},.75,back],[C[2]+.8+t*7%8*.03,()=>{const a=tall?9:14.5,r=tall?11:13;return P(n*(a+9)+o*10,dn*1.7,a,r,1,o*110)},.88,inC])});
const blockY=t=>base()-(fw()+(tall?11:13))/2-1-(1-t)*((tall?11:13)+1);
const togAt=()=>[0,tall?base()+15:36];
const cursor=[[C[2]-.1,()=>[Te*.7,dn*1.2],''],[C[2]+.05,()=>{const i=togAt();return[i[0]-(tall?9:7),i[1]+1]},'',.6],[C[2]+1.3,()=>[Te*1.5,dn*.6],'',.7],[C[3]+.2,()=>[Te*1.2,tall?32:30],'Scout'],[C[3]+.3,()=>[tall?16:27,tall?31:29],'Scout',.7],[C[4]+.1,()=>[Te*1.5,20],'Scout',.5]];
const BG=[[-9,'#FAF8F2'],[C[2]+.75,'#2A0A66',1],[C[4],'#FAF8F2'],[C[8],'#2A0A66',1],[C[9],'#7128FE',1],[C[10],'#CFAEFF'],[C[11],'#FFF17A'],[C[12],'#7128FE',1],[C[13],'#FAF8F2']];
/* words: every word rises out of its own mask */
const WD=[['s1',C[1]+.7,C[2]],['s2a',C[2]+.75,C[2]+1.95],['s2b',C[2]+2.2,C[3]],['s3',C[3]+.3,C[4]],['s8',C[4]+.3,C[5]],['s8b',C[4]+.9,C[5]],['s9',C[5]+.35,C[6]],['s10',C[6]+.35,C[7]],['s11',C[7]+.35,C[8]],['s12',C[8]+.3,C[9]],['s12c',C[8]+.6,C[9]],['s12b',C[8]+2.68,C[9]],['s13',C[9]+.75,C[10]],['s14',C[10]+.4,C[13]],['r0',C[10]+.8,C[11]],['r1',C[11]+.4,C[12]],['r2',C[12]+.4,C[13]],['s17',C[13]+.7,1e9]].map(([id,a,b])=>{const el=document.getElementById(id);return{id,el,a,b,w:$$('.wd',el).map(e=>({e,i:e.firstChild,d:0})),f:$$('.f',el),on:null}});
const put=(e,t,x='')=>{const n=t.a>.004;e.style.visibility=n?'visible':'hidden';n&&(e.style.width=(t.w*u).toFixed(1)+'px',e.style.height=(t.h*u).toFixed(1)+'px',e.style.opacity=t.a.toFixed(3),e.style.transform=`translate3d(${(Ce/2+t.x*u).toFixed(1)}px,${(Me/2+t.y*u).toFixed(1)}px,0) translate(-50%,-50%) rotate(${(t.r||0).toFixed(2)}deg) ${x}`)};
const chip=(id,x,y,a,b,w)=>{const s=ee(a,.55,back),o=ee(b,.3,inC),on=T>=a&&s>0&&o<1,l=document.getElementById(id);l.style.visibility=on?'visible':'hidden';if(on){w&&(l.style.width=w*u+'px');l.style.opacity=cl(s*2)*(1-o);l.style.transform=`translate3d(${Ce/2+x*u}px,${Me/2+(y+(1-s)*6-o*5)*u}px,0) translate(-50%,-50%) scale(${mix(.7,1,s)})`}};
const win=(a,b,d=.4)=>ee(a,d)*(1-ee(b,d));
/* the AI team: the earlier page's own drawings and their script */
const clampK=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
function kitScene(a){let b=a.dataset.t.split(",").map(Number).reduce((a,b)=>[...a,(a.at(-1)||0)+b],[]),c=b=>[...a.querySelectorAll(b)],e=c("[data-s]"),f=c("[data-row]").map(a=>({e:a,on:a.dataset.row.split(",").map(Number)})),g=c("[data-type]").map(a=>{let b=a.textContent;a.innerHTML='<span></span><span class="rest"></span>';let c={a:a.firstChild,b:a.lastChild,s:b,n:+a.dataset.type,k:-1};return c.a.textContent=b,c}),h=a=>Object.fromEntries(c(`[data-${a}]`).flatMap(b=>b.dataset[a].split(",").map(a=>[a,b]))),i=h("c"),j=h("y"),k=-1,l=e.filter(a=>a.dataset.s%1).map(a=>{var c;let d,e;return{a,at:(d=Math.floor(c=+a.dataset.s),e=c-d,b[d-1]+(e?e*(b[d]-b[d-1]):0))}});return{el:a,end:Math.max(b.at(-1),...g.map(a=>b[a.n-1]+19*a.s.length))+600,set(c){let h=0;for(;h<b.length&&c>=b[h];)h++;for(let b of(c<=0&&k>0&&(a.classList.add("cut"),requestAnimationFrame(()=>requestAnimationFrame(()=>a.classList.remove("cut")))),a.classList.toggle("s0",c>0),l))b.a.classList.toggle("on",c>=b.at);if(h!==k){for(let c in k=h,b.forEach((b,c)=>a.classList.toggle("s"+(c+1),h>c)),j)j[c].classList.toggle("go",h>=+c);for(let a of e)a.dataset.s%1==0&&a.classList.toggle("on",+a.dataset.s<=h);for(let a of f)a.e.classList.toggle("hot",a.on.includes(Math.max(1,h)))}for(let a of g){let e=clampK(Math.floor((c-b[a.n-1])/19),0,a.s.length);e!==a.k&&(a.k=e,a.a.textContent=a.s.slice(0,e),a.b.textContent=a.s.slice(e))}let m=Object.keys(j)[0],n=m&&c>(b[m-1]||0)-1e3;return{n:h,c:((a,d)=>{let e=a[h+1];if(e&&c>(b[h-1]||0)+d)return e;for(let b=h;b>0;b--)if(a[b])return a[b];return a[Object.keys(a)[0]]})(i,i[h]&&i[h].dataset.type?1700:260),y:n?j[m]:null,click:h&&c-b[h-1]<190?j[h]?"y":i[h]||!Object.keys(i).length?"c":"":""}}}}
const AG=['Scout','Seeding manager','Getting posts','Affiliate manager','Creator coach','Ads scout','Reporting'],LA=[[0,1,2],[3,4],[5,6]];
const root=kit.attachShadow({mode:'open'});root.append($('#kitT').content.cloneNode(!0));
const KEL=[...root.querySelectorAll('.scene')],KS=KEL.map(kitScene);KEL.forEach(e=>e.classList.add('play'));KS.forEach(s=>{s.set(1);s.set(0)});
let ag=0,agT=0,agL=-1,cur={x:0,y:0,vx:0,vy:0,on:!1};
const pickA=k=>{ag=k;agT=0;KS[k].set(0)};
const showA=()=>{KEL.forEach((e,k)=>e.classList.toggle('now',k===ag));$$('.crew [data-a]').forEach(e=>{e.classList.toggle('now',e.dataset.a===AG[ag]);e.tagName==='BUTTON'&&e.style.setProperty('--go',e.dataset.a===AG[ag]?1:0)})};
function team(dt){ /* returns the cursor's place, in units, while a layer is on */
 const on=T>C[10]+.1&&T<C[13]+.5;kit.style.visibility=on?'visible':'hidden';kit.style.display=on?'block':'none';if(!on){kit.style.opacity=0;agL=-1;cur.on=!1;return null}
 const L=T<C[11]?0:T<C[12]?1:2;if(L!==agL){agL=L;pickA(LA[L][0]);showA()}
 const f=frame(),sc=f.w/KW(),live=T>C[10]+.9;if(live)agT+=dt*1e3;
 showA();
 const g=1-ee(C[13],.3),e=ee(C[10]+.35,.6);kit.style.width=KW()*u+'px';kit.style.height=KH()*u+'px';kit.style.opacity=(g*cl(e*1.6)).toFixed(3);kit.style.transform=`translate3d(${Ce/2+f.x*u}px,${Me/2+f.y*u}px,0) translate(-50%,-50%) scale(${cl(sc,0,1.2).toFixed(3)})`;
 const v=KS[ag].set(Math.max(0,agT-250));if(!live||T>C[13])return null;
 const o=stage.getBoundingClientRect(),el=v&&v.c;let to=[Ce/2,Me/2+KY()*u];if(el){const b=el.getBoundingClientRect(),[dx,dy]=(el.dataset.at||'.55,.55').split(',').map(Number);to=[b.left+b.width*dx-o.left,b.top+b.height*dy-o.top]}
 if(!cur.on)Object.assign(cur,{x:Ce*1.05,y:Me*.8,vx:0,vy:0,on:!0});const n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;for(let k=0;k<n;k++){cur.vx+=((to[0]-cur.x)*95-17.5*cur.vx)*h;cur.vy+=((to[1]-cur.y)*95-17.5*cur.vy)*h;cur.x+=cur.vx*h;cur.y+=cur.vy*h}
 return[cur.x,cur.y,AG[ag],v.click==='c'?.8:1]}
function draw(dt){
 /* the wall leaves the way the film's opening did: it swells and fades, and nine cards stay behind */
 const i=ee(C[1],.7,inC),ul=wall.lastElementChild,go=T>C[1]+.001;film.classList.toggle('go',go);wall.classList.toggle('leave',go);
 if(go){ul.style.transform=`scale(${1+i*1.4})`;ul.style.setProperty('opacity',1-i,'important');wall.firstElementChild.style.setProperty('opacity',1-ee(C[1],.28,x=>x),'important');slots.forEach((e,k)=>e.style.visibility=HELD.has(k)?'hidden':'');wall.style.setProperty('visibility',i<1?'visible':'hidden','important')}
 else if(wall._w){ul.style.transform='';wall.firstElementChild.style.removeProperty('opacity');ul.style.removeProperty('opacity');ul.style.opacity=1;slots.forEach(e=>e.style.visibility='');wall.style.removeProperty('visibility');wall.style.visibility='visible'}
 wall._w=go;window.__fs=T>C[1]+.8?1:0;if(!go)return;
 /* colour */
 let b=BG.length-1;for(;b>0&&T<BG[b][0];)b--;const[ba,bb]=$('#fb').children,q=b?ee(BG[b][0],.85,io4):1;$('#fb').style.opacity=i<1?0:1;ba.style.background=BG[Math.max(0,b-1)][1];bb.style.background=BG[b][1];const rr=5*u*cl((1-q)*8);bb.style.clipPath=q>=1?'none':`inset(0 0 0 ${((1-q)*100).toFixed(2)}% round ${rr}px 0 0 ${rr}px)`;
 const inv=!!(q>.5?BG[b]:BG[b-1]||BG[0])[2];R.classList.toggle('inv',inv);R.classList.toggle('logow',!!(q>.94?BG[b]:BG[b-1]||BG[0])[2]);
 /* words */
 for(const Y of WD){const on=T>=Y.a&&T<Y.b+.6;if(!on&&Y.on===!1)continue;const live=T>Y.a+.3&&T<Y.b;Y.live!==live&&(Y.live=live,Y.el.classList.toggle('live',live));Y.on=on;Y.el.style.visibility=on?'visible':'hidden';
  Y.w.forEach(k=>{k.i.style.transform=`translateY(${((1-ee(Y.a+k.d,.95))*120-ee(Y.b+k.d*.4,.4,inC)*125).toFixed(1)}%)`});
  Y.f.forEach((k,n)=>{const e=ee(Y.a+(k.classList.contains('pre')?0:.35)+n*.09,.9),o=ee(Y.b,.35,inC);k.style.opacity=cl(e*1.5)*(1-o);k.style.transform=`translateY(${((1-e)*4-o*4)*u}px)`})}
 /* the framed creator */
 const f=frame(),sh=ee(C[2]+.7,1.2,x=>x),jig=sh>0&&sh<1?Math.sin(T*60)*(1-sh)*.7:0;if(T>C[3]+1.7&&T<C[3]+3.15){const e=Math.max(tall?22:25,(2*Te+24)/9);f.dx=(mod(io4(cl((T-C[3]-1.7)/1.45))*18+4.5,9)-4.5)*e}
 const w=f.w*u,h=f.h*u,S=f.p*u,kw=S*44.3/122.56,th=S*28.87/122.56,gp=f.gap*u*.5;
 F.style.transform=`translate3d(${(Ce/2+(f.x+jig)*u).toFixed(1)}px,${(Me/2+f.y*u).toFixed(1)}px,0)`;ph.style.cssText=`width:${(f.pw*u).toFixed(1)}px;height:${(f.ph*u).toFixed(1)}px;border-radius:${(Math.max(Math.min(f.pw,f.ph)*.06,Math.min(1.5,f.pw*.13))*u).toFixed(1)}px;opacity:${(cl(f.a*(f.o>.03?1:0))*1).toFixed(3)};transform:translate(-50%,-50%) translate(${(f.dx*u).toFixed(1)}px,${(f.dy*u).toFixed(1)}px) scale(${cl(f.o,0,1.2).toFixed(3)})`;
 const bx=mix(27.35/122.56*S,w/2+th+gp-kw/2,f.o),by=mix(0,h/2+th+gp-S/2,f.o),tn=f.turn+(T>C[13]?spin*Math.PI*4:0),co=Math.cos(tn),si=Math.sin(tn);
 [[k1,-1],[k2,1]].forEach(([Y,s])=>{Y.style.width=kw+'px';Y.style.height=S+'px';Y.style.fill=(q>.5?BG[b]:BG[b-1]||BG[0])[2]?'var(--lemon)':'';Y.style.opacity=f.p<.3||T<C[1]+.3?0:1;Y.style.transform=`translate(-50%,-50%) translate(${(s*(bx*co-by*si)).toFixed(1)}px,${(s*(bx*si+by*co)).toFixed(1)}px) rotate(${(s>0?180:0)+tn*57.2958}deg)`});
 $('.ad',ph).style.opacity=ee(C[7]+.9,.4)*(1-ee(C[8],.3));$('u',ph).style.opacity=1-ee(C[1]+.3,.35);
 tiles.forEach((Y,k)=>put(Y,T>C[3]-.05?tileT[k]():P(0,0,1,1,0)));
 const bl=T<C[3];$('#blocks').style.visibility=bl?'visible':'hidden';
 blocks.forEach((Y,k)=>{if(!bl){Y.style.visibility='hidden';return}const v=blockT[k](),m=RC[k][0];v.a=1;put(Y,v);Y.style.fontSize=u*(tall?1.9:2.5)+'px';$('u',Y).style.opacity=1-ee(C[1]+.25+(1-m)*.16+k*3%5*.05,.22);});
 $('#blocks').classList.toggle('off',T>C[2]+.75);
 /* orders */
 const O1=T<C[3],I=O1?ee(C[1]+1.9,.3)*(1-ee(C[2]+.75,.2)):ee(C[6]+.9,.3)*(1-ee(C[7],.25));
 ords.forEach((Y,t)=>{const k=mod(now/2.8+t*.4,1),X=O1?(t-2)*(tall?10:15.5):[-1,0,0,1,0][t]*GP()[0]*(tall?1.35:1.1),y=O1?base()-(tall?29:34):RY(2)-GT()[1]*.42,s=((O1&&tall&&t%2)||(!O1&&(t===2||t===4||tall&&t===1))?0:I)*cl(k*8)*cl((1-k)*4);Y.style.visibility=s>.01?'visible':'hidden';Y.style.opacity=s;Y.style.transform=`translate3d(${Ce/2+X*u}px,${Me/2+(y-k*7)*u}px,0) translate(-50%,-50%) scale(${back(cl(k*6))})`});
 /* switch */
 const tv=T>C[1]&&T<C[3]+.5;tog.style.visibility=tv?'visible':'hidden';if(tv){const p=togAt(),a=ee(C[1]+1.5,.6,back),o=ee(C[2]+1.95,.35,inC);tog.style.opacity=cl(a*2)*(1-o);tog.style.transform=`translate3d(${Ce/2+p[0]*u}px,${Me/2+(p[1]+(1-a)*8+o*8)*u}px,0) translate(-50%,-50%)`}const off=T>C[2]+.75;tog.classList.toggle('off',off);tog.setAttribute('aria-checked',!off);$('b',tog).textContent=off?'off':'on';
 /* small labels */
 {const on=T>C[3]&&T<C[4]+.5;srch.style.visibility=on?'visible':'hidden';if(on){const q=ee(C[3]+.1,.6,back),o=ee(C[4],.35,inC),t='customers who post';$('span',srch).textContent=t.slice(0,Math.round(cl((T-C[3]-1.34)/.45)*t.length))||' ';srch.style.opacity=cl(q*2)*(1-o);srch.style.transform=`translate3d(${Ce/2}px,${Me/2+((tall?28:27.5)+(1-q)*10+o*10)*u}px,0) translate(-50%,-50%)`}}
 /* by hand: line by line, each with its own floating thing; then all of it is pulled into the logo */
 {const on=T>C[8]&&T<C[9]+.9,sh=ee(C[9]+.05,.5,inC),n=Math.floor((T-C[8]-.85)/.6);lst.forEach((e,k)=>{const q=ee(C[8]+.85+k*.6,.55,outX),v=on&&q>0&&sh<1;e.style.visibility=v?'visible':'hidden';if(!v)return;e.classList.toggle('old',k<n&&n<4);const y=LT()+LD()+LH()*(k+.5);e.style.opacity=cl(q*1.6)*(1-sh);e.style.transform=`translate3d(${Ce/2}px,${Me/2+mix(y+(1-q)*3,tall?-8:-9,sh)*u}px,0) translate(-50%,-50%) scale(${mix(mix(.92,1,q),.12,sh)})`});
 obs.forEach((e,k)=>{const t0=C[8]+[.8,1.45,2.7,2.05,2.8,2.9][[0,3,2,1,4,5][k]],q=ee(t0,.6,back),h=ee(C[9]+k*.03,.55,inC),v=on&&T>=t0&&h<1,p=(tall?OT:OP)[k];e.style.visibility=v?'visible':'hidden';if(v){e.style.opacity=cl(q*2)*(1-cl((h-.7)/.3));e.style.transform=`translate3d(${Ce/2+mix(p[0]*mix(1.25,1,q),0,h)*u}px,${Me/2+mix(p[1],tall?-8:-9,h)*u}px,0) translate(-50%,-50%) rotate(${mix(p[2]*mix(3,1,q),p[2]*-20,h)}deg) scale(${mix(mix(.4,1,q),.05,h)})`}})}
 wallOf(BG[Math.max(0,b-1)],BG[b],q);floats();
 /* the loop */
 const lv=T>C[13];lpt.style.visibility=lv?'visible':'hidden';if(lv){const x=tall?Math.min(Te-5,22):64,y=tall?37:32,o=tall?0:1;for(const[k,v]of Object.entries({x:-x*u,y:(o-y)*u,width:2*x*u,height:2*y*u,rx:(tall?9:14)*u,pathLength:100,'stroke-dasharray':'100 100','stroke-dashoffset':100*(1-ee(C[13]+.2,1.5,io4))}))lpr.setAttribute(k,v);lpt.style.transform=`translate3d(${Ce/2}px,${Me/2}px,0)`}
 const nx=tall?Math.min(Te-6,21):64,ny=tall?37:32,no=tall?0:1;[[tall?-nx+3:-nx,tall?30:no],[0,no-ny],[tall?nx-3:nx,tall?30:no],[0,no+ny]].forEach(([x,y],k)=>chip('n'+k,x,y,C[13]+.6+k*.32,1e9));
 /* cursor */
 const tc=team(dt);let z=cursor.length-1;for(;z>=0&&T<cursor[z][0];)z--;const cv=tc||z>=0&&T<C[4]+.7;cu.style.visibility=cv?'visible':'hidden';cv||($('span',cu).style.visibility='hidden');
 if(cv){let x,y,l,s=1;if(tc){[x,y,l,s]=tc}else{const Y=cursor[z],to=Y[1](),fr=z?cursor[z-1][1]():to,k=Y[3]?ee(Y[0],Y[3],io4):1;x=Ce/2+mix(fr[0],to[0],k)*u;y=Me/2+mix(fr[1],to[1],k)*u;l=Y[2];s=1-.22*Math.max(0,1-Math.abs(T-C[2]-.7)/.14,1-Math.abs(T-C[3]-1.9)/.14)}
  cu.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s})`;const sp=$('span',cu);sp.textContent!==l&&(sp.textContent=l);sp.style.visibility=l?'visible':'hidden';cu.classList.toggle('l',x+l.length*8.5+40>Ce)}
 const L=T<C[11]?0:T<C[12]?1:2;tabs.forEach((t,k)=>{t.classList.toggle('at',k===L);t.setAttribute('aria-pressed',k===L)})}
const HELD=new Set([11,...blocks.map(b=>+b.dataset.slot)]);
/* scroll picks the scene */
const SPAN=SP[SP.length-1]+.45,frac=()=>matchMedia('(max-width:760px)').matches?1038/1878:1038/2018;window.__fr=frac;
const span=()=>{const h=hero.offsetHeight,L=h*frac();return[hero.offsetTop+h-L-stage.clientHeight,L/SPAN]};
const want=()=>{const[a,q]=span(),x=(scrollY-a)/q;let i=0;for(let k=1;k<ST.length;k++)x>=SP[k]-.3*ST[k][2]&&(i=k);return i};
const first=c=>ST.findIndex(x=>x[0]===c),lastOf=c=>ST.findLastIndex(x=>x[0]===c),posOf=i=>{const[a,q]=span();return a+q*SP[i]+1};
const goto=(i,b='smooth')=>scrollTo({top:posOf(i),behavior:b});
function size(){Ce=stage.clientWidth;Me=stage.clientHeight;tall=Ce/Me<1;u=tall?Math.min(Me/108,Ce/52):Math.min(Me/100,Ce/160);Te=Ce/2/u;dn=Me/2/u;film.style.setProperty('--u',u+'px');film.classList.toggle('tall',tall);
 const ul=wall.lastElementChild,t=ul.style.transform;ul.style.transform='';const o=stage.getBoundingClientRect();SL=slots.map(e=>{const b=e.getBoundingClientRect();return P((b.left-o.left+b.width/2-Ce/2)/u,(b.top-o.top+b.height/2-Me/2)/u,b.width/u,b.height/u)});ul.style.transform=t;
 fitTeam();
 WD.forEach(Y=>{let a=null,r=-1,s=0;Y.on=null;Y.w.forEach(k=>{const c=k.e.offsetTop;(a===null||Math.abs(c-a)>4)&&(a=c,r++,s=0);k.d=r*.1+s++*.025})})}
/* team scene: heading, tabs and card sit as one evenly spaced group, whatever the window's shape */
function fitTeam(){const h=$('#s14');h.style.marginTop='0px';const H=h.offsetHeight/u,top=h.offsetTop/u-dn,br=(tall?12:15)*.2644,foot=tall?21:0,max=tall?42:74,room=2*dn-(top+dn)-H-foot-2*br-(tall?5:6.5);
 kw0=Math.min(max,room/.697)*(tall?.9:.87);const free=Math.max(0,room-kw0*.697),gap=(tall?2.6:4.2)+Math.min(free*.22,4),lift=Math.max(0,(free-(gap-(tall?2.6:4.2)))*.45);h.style.marginTop=lift*u+'px';ky0=top+lift+H+gap+br+kw0*.697/2;
 $$('.crew').forEach(e=>{e.style.top=Me/2+(tall?ky0+kw0*.697/2+br+2:ky0)*u+'px'})}
let was=!1;const noteS=$('#note');
function tick(t){requestAnimationFrame(tick);const dt=Math.min(.05,(t-last)/1e3||.016);last=t;now=t/1e3;spin=mix(spin,spinTo,1-Math.exp(-dt*4));
 const w=want(),land=wall.classList.contains('land');window.__jump=w>=1&&!land;const e=land||T>C[1]?w:0,n=ST[e][1];let a=0;while(a<ST.length-1&&T>ST[a][1]+.002)a++;
 if(!cutting){if(Math.abs(ST[e][0]-ST[a][0])>2){cutting=!0;stage.style.transition='opacity .18s';stage.style.opacity=0;setTimeout(()=>{const r=want();T=!r?0:ST[r-1][0]===ST[r][0]?ST[r-1][1]:C[ST[r][0]]+.02;cutting=!1;stage.style.opacity=''},200)}
  else if(T<n)T=Math.min(n,T+dt*(e>a+1?4.5:e>a?2.6:1));else if(T>n)T=Math.max(n,T-dt*(a-e>1?6:3))}
 const bot=hero.getBoundingClientRect().bottom,on=T>C[1]&&bot>=0;if(bot>=-200)draw(dt);R.classList.toggle('clear',on&&bot>90);
 {const r=pic.getBoundingClientRect();R.classList.toggle('atpr',r.top<40&&r.bottom>40)}
 if(!on){if(was){R.classList.remove('inv','logow');was=!1}{const t=noteS.getBoundingClientRect().top;R.classList.toggle('atnote',t<40);R.classList.toggle('navoff',t<-innerHeight*.12)}return}
 was=!0;R.classList.remove('atnote','navoff')}
$$('#film img').forEach(i=>i.decode&&i.decode().catch(()=>{}));
size();new ResizeObserver(size).observe(stage);document.fonts.ready.then(size);
tabs.forEach(t=>t.addEventListener('click',()=>goto(first(+t.dataset.go))));$$('.nm button').forEach(b=>b.addEventListener('click',()=>{pickA(AG.indexOf(b.dataset.a))}));
tog.addEventListener('click',()=>goto(ST[want()][0]===2?lastOf(1):first(2)));
$$('.lpb button').forEach(b=>b.addEventListener('click',()=>{$('.lt').textContent=b.dataset.t;spinTo+=.25}));
$$('[data-beat]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();goto(first(+a.dataset.beat),'auto')}));
window.__film={C,ST,at:c=>posOf(lastOf(c)),pos:posOf,get want(){return want()},get T(){return T}};
requestAnimationFrame(tick)})();
