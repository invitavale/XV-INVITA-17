const $=s=>document.querySelector(s),R=Math.random,B=document.body,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
scrollTo(0,0);if('scrollRestoration' in history)history.scrollRestoration='manual';
// divisiones: las rosas siguen la curva; se alternan con una curva sencilla
{const C={bl:'#fff',ro:'#fde9ee',of:'#f8d5de'},S=[...document.querySelectorAll('section')],FL='img/rosas-curva.webp',HJ='img/hojas-rosa.webp';S.forEach((s,i)=>{const c=C[s.className],p=i?C[S[i-1].className]:null;let h='';
 if(!i)h='<svg class="cv" style="bottom:calc(100% - 1px)" viewBox="0 0 390 32" preserveAspectRatio="none"><path fill="'+c+'" d="M0 0Q195 60 390 0V32H0Z"/></svg><img class="fl" style="top:calc(var(--u)*-105)" src="'+FL+'" alt="">';
 else if(i%2==0||i==S.length-1)h='<svg class="cv" style="top:-1px" viewBox="0 0 390 32" preserveAspectRatio="none"><path fill="'+p+'" d="M0 0Q195 60 390 0Z"/></svg><img class="fl" src="'+FL+'" alt="">';
 else h='<svg class="cv" style="bottom:calc(100% - 1px)" viewBox="0 0 390 32" preserveAspectRatio="none"><path fill="'+c+'" d="M0 32Q195 -28 390 32Z"/><path pathLength="1" fill="none" stroke="#cfa469" stroke-width="1.3" d="M0 31Q195 -28 390 31"/></svg>';
 h+='<img class="hj '+(i%2?'i':'d')+'" style="bottom:12%" src="'+HJ+'" alt="">';s.insertAdjacentHTML('afterbegin',h)})}
// entrada
const en=$('#en'),au=$('#au'),mu=$('#mu');let ent=0,fin=0,T1=0;
function entra(){if(fin)return;fin=1;T1=performance.now();B.classList.remove('no')}
const ic=()=>mu.querySelector('path').setAttribute('d',au.paused?'M7 4l13 8-13 8z':'M6 4h4v16H6zM14 4h4v16h-4z');
for(let i=0;i<13;i++){const e=document.createElement('em');e.style.cssText='left:'+(6+R()*88)+'%;top:'+(18+R()*70)+'%;animation-delay:'+(-R()*5)+'s;animation-duration:'+(4+R()*4)+'s';en.insertBefore(e,$('#fo'))}
en.onclick=()=>{if(ent)return;ent=1;mu.style.display='grid';au.volume=.6;au.play().catch(()=>{}).then(ic);if(RM){entra();en.style.display='none';return}
 en.classList.add('lu');const an=(q,k,o)=>$(q).animate(k,{fill:'forwards',...o});
 // chispa, titubea y prende
 const pr=[{opacity:0},{opacity:.75,offset:.1},{opacity:.12,offset:.2},{opacity:.9,offset:.34},{opacity:.5,offset:.44},{opacity:1,offset:.7},{opacity:1}];
 an('#fo .l1',pr,{duration:1300});an('.n1',pr.map(k=>({...k,opacity:k.opacity*.95})),{duration:1700});
 an('.ha',[{opacity:0,transform:'scale(.12)'},{opacity:.5,transform:'scale(.2)',offset:.06},{opacity:.12,transform:'scale(.16)',offset:.11},{opacity:.6,transform:'scale(.26)',offset:.2},{opacity:.72,transform:'scale(.34)',offset:.55,easing:'cubic-bezier(.6,0,.8,.4)'},{opacity:1,transform:'scale(1.5)'}],{duration:3500});
 setTimeout(salen,2300);
 setTimeout(()=>{entra();$('#po').animate([{scale:1.16},{scale:1}],{duration:2600,easing:'cubic-bezier(.2,.7,.2,1)'});const t0=performance.now();(function ab(){const t=Math.min(1,(performance.now()-t0)/1700),r=130*t*t*(3-2*t),m='radial-gradient(circle farthest-side at 50% 46%,transparent '+Math.max(0,r*1.5-45)+'%,#000 '+r*1.5+'%)';en.style.webkitMask=en.style.mask=m;en.style.opacity=t>.75?(1-t)*4:1;t<1?requestAnimationFrame(ab):en.style.display='none'})()},3150)};
mu.onclick=()=>{au.paused?au.play().catch(()=>{}):au.pause();ic()};
// cuenta
const T=new Date(B.dataset.ivFecha);function cu(){let s=Math.max(0,(T-Date.now())/1e3|0),d=s/86400|0,h=s%86400/3600|0,m=s%3600/60|0;s%=60;const p=(n,a)=>n+' '+a+(n==1?'':'s');[d,h,m,s].forEach((v,i)=>{const e=$('#cu').children[i].firstChild;if(e.textContent!=v)e.textContent=v})}cu();setInterval(cu,1000);
// aparecer
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting&&x.intersectionRatio>=.15)x.target.classList.add('on');else if(!x.isIntersecting)x.target.classList.remove('on')}),{threshold:[0,.15]});document.querySelectorAll('.a').forEach(x=>io.observe(x));
const una=(el,f,t)=>{const o=new IntersectionObserver(e=>{if(e[0].isIntersecting&&fin){o.disconnect();f()}},{threshold:t});o.observe(el)};
document.querySelectorAll('.an').forEach(x=>una($('#pie'),()=>x.classList.add('on'),.5));
const pi=$('#po img');const PR=[...document.querySelectorAll('.fl,.cv,.hj')],pt=$('#pt');
function des(){const H=innerHeight,f=Math.min(1,scrollY/H);if(RM)return PR.forEach(e=>e.style.setProperty('--p',1));
 if(f<1){pi.style.transform='scale('+(1+.16*f)+')';pi.style.filter=f>.02?'blur('+(f*7).toFixed(1)+'px)':'';[...pt.children].forEach((e,i)=>{e.style.transform='translateY('+(-f*(150-i*38))+'px)';e.style.opacity=1-f*1.5})}
 for(const e of PR){const s=e.parentNode.getBoundingClientRect(),y=e.classList.contains('hj')?s.bottom-s.height*.3:s.top;let p=s.top+scrollY<H*1.2&&e.classList.contains('fl')?1:(H*1.02-y)/(H*.42);p=p<0?0:p>1?1:p;e.style.setProperty('--p',(1-(1-p)*(1-p)).toFixed(3))}}
addEventListener('scroll',des,{passive:true});addEventListener('resize',des);des();
// mariposas: alas que se doblan en 3D, cuerpo y vuelo propio
const AW=108,AH=170,CY=78,AL=[];{const im=new Image;im.onload=()=>{for(let k=0;k<3;k++){AL[k]=[];for(let b=0;b<6;b++){const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},c=mk(216,340),x=c.getContext('2d');x.drawImage(im,k*216,0,216,340,0,0,216,340);
 x.globalCompositeOperation='source-atop';const v=[-.3,-.18,-.08,.04,.18,.38][b];x.fillStyle=v<0?'rgba(128,44,58,'+-v+')':'rgba(255,240,205,'+v+')';x.fillRect(0,0,216,340);const s=mk(36,56);s.getContext('2d').drawImage(c,0,0,36,56);AL[k][b]=[c,s]}}};im.src='img/alas.webp'}
const nz=v=>{const l=Math.hypot(...v)||1;return v.map(a=>a/l)},cz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// f: hacia dónde mira; g: inclinación; ph: fase del aleteo; am: cuánto aletea
function vuela(c,x,y,s,f,g,ph,am,k,luz,lejos,al){if(!AL[k])return;f=nz(f);let u=[g,-.25,-1];const dt=u[0]*f[0]+u[1]*f[1]+u[2]*f[2];u=nz(u.map((a,i)=>a-dt*f[i]));const rr=cz(f,u);
 const an=l=>{const p=ph-l;return .32+am*(.62+.78*Math.sin(p+.45*Math.sin(p)))*.8};
 c.globalAlpha=al;const alas=[1,-1].map(sd=>{const T=[0,1,2].map(j=>{const q=an(j*.34);return rr.map((a,i)=>a*sd*Math.cos(q)+u[i]*Math.sin(q))});return{T,z:T[0][2]+T[1][2]+T[2][2]}}).sort((a,b)=>b.z-a.z);
 const ala=w=>{let ox=0,oy=0;for(let j=0;j<3;j++){const v=w.T[j];let n=cz(v,f),L=Math.abs(n[2]*.55+n[1]*.5+n[0]*.25);const b=Math.max(0,Math.min(5,Math.round(L*4.6+.5+luz*2.6))),im=AL[k][b][lejos?1:0],q=im.width/3;
  c.save();c.transform(v[0]*s,v[1]*s,-f[0]*s,-f[1]*s,x+ox,y+oy);c.drawImage(im,j*q,0,q,im.height,0,-CY,36.6,AH);c.restore();ox+=v[0]*36*s;oy+=v[1]*36*s}};
 ala(alas[0]);
 const X=(d,o)=>x+f[0]*d*s+rr[0]*o*s,Y=(d,o)=>y+f[1]*d*s+rr[1]*o*s;c.lineCap='round';c.strokeStyle=c.fillStyle=luz>.8?'#9a6a52':'#4b2430';
 c.lineWidth=Math.max(.5,1.1*s);for(const o of[-1,1]){c.beginPath();c.moveTo(X(20,o),Y(20,o));c.quadraticCurveTo(X(40,o*5),Y(40,o*5),X(54,o*17),Y(54,o*17));c.stroke()}
 for(const[a,b,w]of[[-36,2,4.6],[0,14,7.4],[15,20,5.4]]){c.lineWidth=w*s;c.beginPath();c.moveTo(X(a,0),Y(a,0));c.lineTo(X(b,0),Y(b,0));c.stroke()}
 ala(alas[1]);c.globalAlpha=1}
const M=[0,1,2,3].map(i=>({l:i%2,y:.12+i*.24,f:i*1.7+R(),k:i%3,ph:R()*6,s:.26+R()*.12,px:0,py:0}));
// al entrar: una bandada sale de la luz y cada una toma su rumbo
let sal=0;function salen(){if(RM||sal)return;sal=1;const C=$('#sa'),c=C.getContext('2d'),dp=Math.min(devicePixelRatio||1,2),w=C.clientWidth,h=C.clientHeight;C.width=w*dp;C.height=h*dp;const cx=w*.5,cy=h*.46,F=500;
 const V=[...Array(30)].map((_,i)=>{const cerca=i%9==4,a=-1.57+(R()+R()+R()-1.5)*2.5;return{t:i<3?i*.22:.5+Math.pow(R(),1.5)*2.2,x:(R()-.5)*190,y:(R()-.5)*190,z:2500+R()*700,a,sp:cerca?70+R()*60:170+R()*150,vz:cerca?620+R()*120:430+R()*230,zf:cerca?95:300+R()*260,
  n:[R()*6,R()*6,R()*6],q:[1.1+R()*1.3,2.3+R()*1.9],w:11+R()*5,ph:R()*6,k:R()*3|0,e:.8+R()*.45,vx:0,vy:0,gi:R()*6}});
 const pv=[];let t0=0,ta=0;(function an(n){if(!t0)t0=ta=n;const t=(n-t0)/1e3,d=Math.min(.04,(n-ta)/1e3);ta=n;c.setTransform(dp,0,0,dp,0,0);c.clearRect(0,0,w,h);
  const br=Math.max(0,Math.min(1,t*2,(3.6-t)/1.6));if(br){const r=w*(.34+.05*Math.sin(t*5)),g=c.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba(255,250,226,'+.9*br+')');g.addColorStop(.25,'rgba(255,232,170,'+.5*br+')');g.addColorStop(1,'rgba(255,220,150,0)');c.fillStyle=g;c.fillRect(0,0,w,h)}
  let viva=0;V.sort((a,b)=>b.z-a.z);for(const b of V){const l=t-b.t;if(l<0){viva=1;continue}if(b.fin)continue;viva=1;
   const ab=es2((l-.35)/1.5),fl=.72+.28*Math.sin(l*1.7+b.gi),pl=Math.max(0,Math.sin(l*1.25+b.gi)-.72)*3;
   b.ph+=b.w*d*(1-.75*Math.min(1,pl));
   const tx=Math.cos(b.a)*b.sp*ab+Math.sin(l*b.q[0]*2+b.n[0])*120+Math.sin(l*b.q[1]*2+b.n[1])*48,ty=Math.sin(b.a)*b.sp*ab*1.25+Math.cos(l*b.q[0]*1.8+b.n[2])*85-Math.sin(b.ph)*34+pl*60;
   b.vx+=(tx-b.vx)*Math.min(1,d*4.5);b.vy+=(ty-b.vy)*Math.min(1,d*6);const vz=b.z>b.zf?b.vz*Math.min(1,(b.z-b.zf)/260+.12)*(1+Math.max(0,b.z-900)/650):14;b.x+=b.vx*d;b.y+=b.vy*d;b.z-=vz*d;
   const p=F/b.z,sx=cx+b.x*p,sy=cy+b.y*p,s=p*b.e*.5;if(b.z<70||sx<-130||sx>w+130||sy<-150||sy>h+150||l>9){b.fin=1;continue}
   const lz=Math.max(0,Math.min(1,(b.z-520)/1300)),al=Math.min(1,l*2.4)*(1-lz*.25);
   vuela(c,sx,sy,s,[b.vx*.9,b.vy*.55-150,-vz*.22],Math.max(-.8,Math.min(.8,b.vx/260)),b.ph,1-.7*Math.min(1,pl),b.k,lz,p>2.6,al);
   if(R()<d*5&&p>.5)pv.push({x:sx,y:sy,l:1,v:8+R()*16,z:3+R()*4})}
  for(const q of pv){q.l-=d*.9;q.y+=q.v*d;if(q.l>0){const g=c.createRadialGradient(q.x,q.y,0,q.x,q.y,q.z);g.addColorStop(0,'rgba(255,244,205,'+q.l*.9+')');g.addColorStop(1,'rgba(255,214,130,0)');c.fillStyle=g;c.fillRect(q.x-q.z,q.y-q.z,q.z*2,q.z*2)}}
  viva?requestAnimationFrame(an):c.clearRect(0,0,w,h)})(performance.now())}
const es2=x=>x<0?0:x>1?1:x*x*(3-2*x);
// pétalos
const L=$('#pp'),lx=L.getContext('2d');let W,H,D;function ta(){D=Math.min(devicePixelRatio||1,2);W=L.clientWidth;H=innerHeight;L.width=W*D;L.height=H*D}ta();addEventListener('resize',ta);
const PC=['#f3b3c3','#f8ccd6','#e892a8'],PT=[...Array(9)].map(()=>({x:R(),y:R(),z:4+R()*4,f:R()*6.3,v:.5+R(),c:PC[R()*3|0]}));let bu=[];
function pet(c,x,y,z,g,k){c.save();c.translate(x,y);c.rotate(g);c.scale(1,k);c.beginPath();c.moveTo(0,-z);c.bezierCurveTo(z*1.2,-z*.8,z*.9,z*.8,0,z);c.bezierCurveTo(-z*.9,z*.8,-z*1.2,-z*.8,0,-z);c.fill();c.restore()}
function lluvia(el){const r=el.getBoundingClientRect(),x=r.left+r.width/2-(innerWidth-W)/2,y=r.top+r.height/2;for(let i=0;i<34;i++){const a=R()*6.3,v=2+R()*6;bu.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-4,z:5+R()*5,f:R()*6,c:PC[R()*3|0],l:1})}}
function cua(t){lx.setTransform(D,0,0,D,0,0);lx.clearRect(0,0,W,H);if(fin){for(const p of PT){const y=((p.y*H+t*.022*p.v-scrollY*.15)%(H+30)+H+30)%(H+30)-15,x=p.x*W+Math.sin(t*5e-4*p.v+p.f)*34;lx.globalAlpha=.25+.6*Math.abs(x/W-.5)*2;lx.fillStyle=p.c;pet(lx,x,y,p.z,t*4e-4*p.v+p.f,.55+.4*Math.sin(t*1e-3+p.f))}
 for(const p of bu){p.x+=p.vx;p.y+=p.vy;p.vy+=.16;p.vx*=.98;p.l-=.011;lx.globalAlpha=Math.max(0,p.l);lx.fillStyle=p.c;pet(lx,p.x,p.y,p.z,p.f+p.l*7,.7)}bu=bu.filter(p=>p.l>0);
 for(const m of M){const e=es2((t-T1-2600-m.f*300)/2400),n=Math.sin(t*3.3e-4+m.f)+.4*Math.sin(t*9.1e-4+m.f*3),pl=Math.max(0,Math.sin(t*8e-4+m.f*2)-.3)*1.6;m.ph+=(7+m.f%1.5)*Math.min(.05,(t-(m.t||t))/1e3)*(1-.8*Math.min(1,pl));m.t=t;
  const x=(m.l?W*.92:W*.07)+n*W*.04+(m.l?1:-1)*(1-e)*90,yb=((m.y*H-t*.014-scrollY*.1)%(H+120)+H+120)%(H+120)-60,y=yb+Math.sin(t*1.3e-3+m.f)*18-Math.sin(m.ph)*3;const vx=x-(m.px||x);m.px=x;if(e)vuela(lx,x,y,m.s,[vx*26+n*10,-40,-14],n*.45,m.ph,1-.75*Math.min(1,pl),m.k,.3,0,e)}}
 if(!RM)requestAnimationFrame(cua)}requestAnimationFrame(cua);
// polaroids
const pa=$('#pa');let PQ=[...pa.children].reverse(),oc=0,x0=null,mv=0;const RO=[-2,4,-6];
function ac(){PQ.forEach((e,i)=>{e.style.zIndex=9-i;e.style.transform='rotate('+RO[i]+'deg) scale('+(1-i*.02)+')'})}ac();
function pasa(d){if(oc)return;oc=1;const e=PQ[0];$('#ca2').classList.add('k');$('#fs').classList.remove('k');void $('#fs').offsetWidth;$('#fs').classList.add('k');e.style.transform='translateX('+d*118+'%) rotate('+d*16+'deg)';setTimeout(()=>{PQ.push(PQ.shift());ac();$('#ca2').classList.remove('k')},430);setTimeout(()=>oc=0,1050)}
pa.addEventListener('pointerdown',e=>{x0=e.clientX;mv=0});pa.addEventListener('pointermove',e=>{if(x0===null||oc)return;mv=e.clientX-x0;PQ[0].style.transition='none';PQ[0].style.transform='translateX('+mv+'px) rotate('+(mv/18-2)+'deg)'});
const su=()=>{if(x0===null)return;x0=null;PQ[0].style.transition='';Math.abs(mv)>50?pasa(Math.sign(mv)):ac()};pa.addEventListener('pointerup',su);pa.addEventListener('pointercancel',su);pa.addEventListener('pointerleave',su);pa.addEventListener('dragstart',e=>e.preventDefault());pa.onclick=()=>{if(Math.abs(mv)<=8)pasa(1);mv=0};
// el hada forma el código con pétalos
// EDITAR: enlace del álbum compartido (el mismo del botón Subir fotos)
const ALBUM='https://invitavale.com/XV-INVITA-17/';
const qb=$('#qr'),qc=qb.firstChild,qx=qc.getContext('2d'),q=qrcode(0,'M');q.addData(ALBUM);q.make();const n=q.getModuleCount(),P=[];qc.width=1014;qc.height=954;const S=600/n,X0=40,Y0=70,VX=676,VY=640;
for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))P.push({x:X0+(c+.5)*S,y:Y0+(r+.5)*S,d:R()*1500,g:R()*6.3,k:120+R()*260,c:PC[R()*3|0]});
let t0=0,ani=0;const es=x=>x<0?0:x>1?1:x*x*(3-2*x);
function dq(e){qx.clearRect(0,0,1014,954);const w=es((e-2700)/800);if(w){qx.globalAlpha=w;qx.fillStyle='#fff';qx.fillRect(X0-40,Y0-40,680,680);qx.globalAlpha=1}for(const p of P){const m=es((e-p.d)/1300);if(!m)continue;const b=Math.sin(m*3.1416),x=VX+(p.x-VX)*m+Math.cos(p.g)*p.k*b,y=VY+(p.y-VY)*m+Math.sin(p.g)*p.k*b;
 if(w<1){qx.globalAlpha=1-w;qx.fillStyle=p.c;pet(qx,x,y,15,p.g+m*5,.75)}if(w){qx.globalAlpha=w;qx.fillStyle='#3a4524';qx.beginPath();qx.arc(x,y,S*.52,0,6.3);qx.fill()}}qx.globalAlpha=1}
function qa(t){const e=t-t0;dq(e);e<3600?requestAnimationFrame(qa):(ani=0,dq(1e4))}
function qi(){if(ani)return;if(RM)return dq(1e4);ani=1;t0=performance.now();requestAnimationFrame(qa)}qb.onclick=qi;una(qb,qi,.5);
const IV='img/vestimenta-ella.webp',IT='img/vestimenta-el.webp';
// ventanas y confirmación
const dg=$('#dg');document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{if(b.dataset.link)return open(b.dataset.link,'_blank','noopener');let[a,c]=b.dataset.d.split('|');c=c.replace(/#([12])#/g,(m,i)=>i==1?IV:IT);dg.children[0].textContent=a;dg.children[1].innerHTML=c;dg.showModal()});dg.lastElementChild.onclick=()=>dg.close();dg.onclick=e=>{if(e.target==dg)dg.close()};

{const g=$('#gf'),dr=$('#dr'),o=()=>dr.showModal();dr.lastElementChild.onclick=()=>dr.close();dr.onclick=e=>{if(e.target==dr)dr.close()};$('#br').onclick=()=>{g.classList.remove('k');void g.offsetWidth;g.classList.add('k');lluvia(g);setTimeout(o,650)}}
document.addEventListener('invitavale:respondido',e=>{if(e.detail.asiste)setTimeout(()=>lluvia($('#iv-confirmar')),600)});
