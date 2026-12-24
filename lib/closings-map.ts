// @ts-nocheck
/* Canvas drawing for ClosingsMap. Framework-free so it can be tested alone.
   Data: public/data/closings-map.json. Pins are randomized within each ZIP
   area on purpose. Never replace them with real client addresses. */
export function mountClosingsMap(root) {
const $=i=>root.querySelector('[data-m="'+i+'"]');
const font=getComputedStyle(root).fontFamily||'sans-serif';
let dead=false,ro=null,io=null;
const c=$('c'),g=c.getContext('2d'),tip=$('tip'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mx=l=>l*Math.PI/180,my=l=>Math.log(Math.tan(Math.PI/4+l*Math.PI/360));
const V=[[-79.12,-78.18,35.5,36.12],[-84.4,-75.4,33.8,36.65]];
const L=[['Raleigh',-78.64,35.78,2],['Durham',-78.9,35.99,2],['Cary',-78.79,35.79,1],['Apex',-78.85,35.73,1],['Wake Forest',-78.51,35.98,1],['Fuquay-Varina',-78.8,35.58,1],['Clayton',-78.46,35.65,1],['Holly Springs',-78.83,35.65,1],['Garner',-78.61,35.71,1],['Chapel Hill',-79.05,35.91,1],['Wendell',-78.37,35.78,1],['Zebulon',-78.31,35.82,1],['Knightdale',-78.48,35.79,1],['Youngsville',-78.47,36.03,1],['Smithfield',-78.34,35.51,1],['Greensboro',-79.79,36.07,3],['Charlotte',-80.84,35.23,3],['Wilmington',-77.94,34.23,3],['Asheville',-82.55,35.6,3],['Fayetteville',-78.88,35.05,3],['Outer Banks',-75.7,36,3]];
let D,W,H,k,cx,cy,shown=0,run=0,view=0;
const X=l=>(mx(l)-cx)*k+W/2,Y=l=>H/2-(my(l)-cy)*k;
const fit=i=>{view=i;const[a,b,s,n]=V[i];cx=(mx(a)+mx(b))/2;cy=(my(s)+my(n))/2;k=i?Math.min(W/(mx(b)-mx(a)),H/(my(n)-my(s))):Math.max(W/(mx(b)-mx(a))*.62,H/(my(n)-my(s)));$('v0').setAttribute('aria-pressed',!i);$('v1').setAttribute('aria-pressed',!!i)};
const line=(p,close)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(X(q[0]),Y(q[1])):g.moveTo(X(q[0]),Y(q[1])));if(close)g.closePath()};
const pin=(x,y,s,a)=>{g.globalAlpha=a;g.fillStyle='#8ccb45';g.strokeStyle='#0b1f36';g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x-s*.25,y-s*.55,x-s*.55,y-s*.75,x-s*.55,y-s*1.15);g.arc(x,y-s*1.15,s*.55,Math.PI,0);g.bezierCurveTo(x+s*.55,y-s*.75,x+s*.25,y-s*.55,x,y);g.fill();g.stroke();g.fillStyle='#0b1f36';g.beginPath();g.arc(x,y-s*1.15,s*.2,0,7);g.fill();g.globalAlpha=1};
const draw=()=>{if(!D)return;const z=k/(W<700?9000:20000);g.fillStyle='#0b1f36';g.fillRect(0,0,W,H);g.lineJoin='round';
g.strokeStyle='#1d3550';g.lineWidth=1;D.counties.forEach(p=>{line(p);g.stroke()});
g.fillStyle='#1f4a70';D.lakes.forEach(p=>{line(p,1);g.fill()});
D.roads.forEach(([m,,p])=>{line(p);g.strokeStyle=m?'#5b7590':'#2f4862';g.lineWidth=m?1.8:1;g.stroke()});
g.strokeStyle='#7f95ab';g.lineWidth=1.6;D.state.forEach(p=>{line(p);g.stroke()});
const s=Math.max(6.5,Math.min(15,8*Math.sqrt(z)));
for(let i=0;i<shown;i++){const p=D.points[i],x=X(p[0]),y=Y(p[1]);if(x<-20||x>W+20||y<-20||y>H+40)continue;const t=run?Math.min(1,(shown-i)/40):1;pin(x,y-(1-t)*(1-t)*70,s,t)}
g.textAlign='center';L.forEach(([n,a,b,w])=>{const wide=z<1;if(wide?w==1:w==3&&z>1)return;g.font=`600 ${w>1?17:13.5}px ${font}`;g.strokeStyle='#0b1f36';g.lineWidth=5;const x=X(a),y=Y(b)+s*.5+10;g.strokeText(n,x,y);g.fillStyle='#fff';g.fillText(n,x,y)})};
const stat=()=>{const y=shown?D.points[shown-1][2]:2018;$('n').textContent=shown.toLocaleString('en-US');$('nl').textContent=y>2018?`closings, 2018 through ${y}`:'closings in 2018';$('y').textContent='Through '+y;$('yr').value=y};
const size=()=>{const r=devicePixelRatio||1,w=c.clientWidth,h=c.clientHeight;if(!w)return;const f=W!==w;W=w;H=h;c.width=w*r;c.height=h*r;g.setTransform(r,0,0,r,0,0);if(f)fit(view);draw()};
const play=()=>{if(!D)return;cancelAnimationFrame(run);if(still){shown=D.points.length;stat();draw();return}const t0=performance.now(),N=D.points.length;const f=t=>{const q=Math.min(1,(t-t0)/9000);shown=Math.round(q*N);if(q<1)run=requestAnimationFrame(f);else run=0;stat();draw()};run=requestAnimationFrame(f)};
const stop=()=>{cancelAnimationFrame(run);run=0};
$('play').onclick=play;$('yr').oninput=e=>{stop();shown=D?D.points.filter(p=>p[2]<=+e.target.value).length:0;stat();draw()};
[0,1].forEach(i=>$('v'+i).onclick=()=>{fit(i);draw()});
const zoom=f=>{k=Math.max(W/.3,Math.min(k*f,W*900));draw()};$('zi').onclick=()=>zoom(1.5);$('zo').onclick=()=>zoom(1/1.5);
let d=null;c.onpointerdown=e=>{d=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};c.onpointerup=c.onpointercancel=()=>d=null;c.onpointerleave=()=>tip.style.opacity=0;
c.onpointermove=e=>{if(d){cx-=(e.clientX-d[0])/k;cy+=(e.clientY-d[1])/k;d=[e.clientX,e.clientY];tip.style.opacity=0;draw();return}
if(!D)return;const x=e.offsetX,y=e.offsetY;let b=null,m=34;D.zips.forEach(q=>{const h=Math.hypot(X(q[2])-x,Y(q[3])-y);if(h<m){m=h;b=q}});if(!b){tip.style.opacity=0;return}
tip.textContent=`${b[1]} ${b[0]}: ${b[4]||'fewer than 5'} closings`;tip.style.opacity=1;tip.style.left=Math.min(W-tip.offsetWidth-8,x+14)+'px';tip.style.top=Math.max(4,y-44)+'px'};
fetch('/data/closings-map.json').then(r=>r.json()).then(j=>{j.points.sort((a,b)=>a[2]-b[2]);D=j;shown=j.points.length;size();if(dead)return;ro=new ResizeObserver(size);ro.observe(c);document.fonts?.ready.then(draw);io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io?.disconnect();play()}},{threshold:.35});io.observe(c)}).catch(()=>{$('tip').textContent='The map could not load. Refresh to try again.';tip.style.cssText='opacity:1;left:24px;top:24px'});

return()=>{dead=true;stop();ro?.disconnect();io?.disconnect()};
}
