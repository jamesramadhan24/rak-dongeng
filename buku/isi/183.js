window.T={"DUR":82.6,"judul":["Jamur yang Bersinar di Musim Dingin"],"S":[{"id":"title","st":0,"d":4.6,"L":[{"t":0.9,"d":1.6,"x":""}]},{"id":"tidur","st":4.6,"d":6.0,"L":[{"t":0.55,"d":5.0,"x":"Di sebuah hutan bersalju, jamur-jamur sedang tidur di bawah topi putih kecil mereka."}]},{"id":"cari","st":10.6,"d":6.0,"L":[{"t":0.55,"d":5.0,"x":"Di antara kepingan salju, seekor cerpelai kecil sedang mencari sarangnya."}]},{"id":"jejak","st":16.6,"d":4.8,"L":[{"t":0.55,"d":3.13,"x":"Salju sudah menghapus jejak kakinya."}]},{"id":"dingin","st":21.4,"d":6.6,"L":[{"t":0.55,"d":5.6,"x":"*Kaki-kaki kecilnya kedinginan dan ia tidak tahu bagaimana cara pulang.*"}]},{"id":"bangun","st":28.0,"d":4.8,"L":[{"t":0.55,"d":3.52,"x":"Tangisannya membangunkan jamur-jamur itu."}]},{"id":"bersinar","st":32.8,"d":5.6,"L":[{"t":0.55,"d":4.14,"x":"Terharu, mereka pun mulai bersinar *pelan-pelan*."}]},{"id":"jalan","st":38.4,"d":7.0,"L":[{"t":0.55,"d":6.0,"x":"Satu demi satu, mereka menyalakan cahayanya, melukis *jalan setapak bercahaya*."}]},{"id":"pulang","st":45.4,"d":8.4,"L":[{"t":0.55,"d":7.4,"x":"Dan begitulah, dari satu cahaya kecil ke cahaya kecil berikutnya, si cerpelai *sampai di rumah*."}]},{"id":"tempat","st":53.8,"d":5.2,"L":[{"t":0.55,"d":4.2,"x":"Saudara-saudaranya membuatkan tempat kecil untuknya."}]},{"id":"meringkuk","st":59.0,"d":5.2,"L":[{"t":0.55,"d":4.2,"x":"Ia meringkuk di antara mereka, *hangat dan tenang*."}]},{"id":"tidurnyenyak","st":64.2,"d":5.4,"L":[{"t":0.55,"d":3.6,"x":"Ia memejamkan mata dan berhenti menggigil."}]},{"id":"mimpi","st":69.6,"d":13.0,"L":[{"t":0.55,"d":7.0,"x":"Jamur-jamur itu, senang melihatnya selamat, menyelimuti diri dengan salju dan *kembali bermimpi*."}]}],"no":183,"nama":"Jamur yang Bersinar di Musim Dingin","penulis":"Karya Inés Bosovsky","sumber":"Runruneando","url":"https://runruneando.com/id-id/cerita/jamur-yang-bersinar-di-musim-dingin"};
window.SC={};{
const W=1080,H=1920,TAU=Math.PI*2;
const cv=document.createElement('canvas');const main=cv.getContext('2d');
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k;
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,k)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(lerp(v,b[i],clamp(k))).toString(16).padStart(2,'0')).join('')};
const rgba=(h,a)=>`rgba(${hex(h).join()},${a})`;
const wob=(t,s=0)=>Math.sin(t*1.7+s)*.6+Math.sin(t*2.9+s*2.3)*.4;
// ---- primitives
function samp(p,n=16){const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];
 for(let k=0;k<n+(i==p.length-2?1:0);k++){const t=k/n,q=[0,1,2].map(j=>.5*((2*b[j])+(-a[j]+c[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(-a[j]+3*b[j]-3*c[j]+d[j])*t*t*t));o.push(q)}}return o}
function blob(s,P=new Path2D){for(const[x,y,r]of s){P.moveTo(x+r,y);P.arc(x,y,Math.max(r,.1),0,TAU)}return P}
const tube=(p,P)=>blob(samp(p),P);
const ell=(c,x,y,a,b,f,r=0)=>{c.beginPath();c.ellipse(x,y,Math.max(a,.01),Math.max(b,.01),r,0,TAU);c.fillStyle=f;c.fill()};
const line=(c,col,w,f)=>{c.beginPath();f(c);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()};
const sprites={};
function glow(c,x,y,r,col,a,sy=1,mode='lighter'){if(a<=.003)return;let s=sprites[col];if(!s){s=sprites[col]=mk(256,256);const g=s.getContext('2d'),G=g.createRadialGradient(128,128,0,128,128,128);
 for(let i=0;i<=10;i++){const k=i/10;G.addColorStop(k,rgba(col,Math.pow(1-k,2.2)))}g.fillStyle=G;g.fillRect(0,0,256,256)}
 c.save();c.globalCompositeOperation=mode;c.globalAlpha*=clamp(a);c.drawImage(s,x-r,y-r*sy,2*r,2*r*sy);c.restore()}
const lg=(c,y0,y1,...st)=>{const g=c.createLinearGradient(0,y0,0,y1);st.forEach(([k,v])=>g.addColorStop(k,v));return g};
// ---- forest
function conifer(c,x,y,h,col,snow,r){const w=h*.3,n=5;c.fillStyle=mix(col,'#0a0d24',.35);c.fillRect(x-h*.018,y-h*.12,h*.036,h*.14);
 for(let i=0;i<n;i++){const k=i/n,ty=y-h*.08-h*.9*k,tw=w*(1-k*.82),th=h*(.34-.12*k),j=(r()-.5)*tw*.12;
  const P=new Path2D;P.moveTo(x,ty-th);P.quadraticCurveTo(x+tw*.32,ty-th*.35,x+tw+j,ty);P.quadraticCurveTo(x+tw*.5,ty+th*.13,x,ty+th*.07);P.quadraticCurveTo(x-tw*.5,ty+th*.13,x-tw+j,ty);P.quadraticCurveTo(x-tw*.32,ty-th*.35,x,ty-th);
  c.fillStyle=mix(col,'#0a0d24',.25-.05*i);c.fill(P);
  c.save();c.clip(P);c.beginPath();c.moveTo(x-tw*1.1,ty+th*.02);
  for(let q=0;q<=6;q++){const u=q/6,xx=lerp(x-tw,x+tw,u);c.quadraticCurveTo(xx-tw*.16,ty-th*(.02+.2*r())-Math.sin(u*Math.PI)*th*.12,xx,ty-th*(.13+.16*Math.sin(u*Math.PI)))}
  c.lineTo(x+tw,ty-th*1.2);c.lineTo(x-tw,ty-th*1.2);c.closePath();c.fillStyle=snow;c.fill();c.restore()}}
const LW=2400;
function layer(seed,n,base,h0,h1,col,snow,fogc,foga){const s=mk(LW,H),c=s.getContext('2d'),r=rng(seed);const T=[];for(let i=0;i<n;i++)T.push([(i+.2+.6*r())*LW/n,lerp(h0,h1,r()),r()]);T.sort((a,b)=>b[1]-a[1]);
 for(const[x,h,q]of T)for(const d of[-LW,0,LW])if(x+d>-h&&x+d<LW+h)conifer(c,x+d,base+q*24,h,col,snow,rng(seed+x|0));
 c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,base-h1,base+30,[0,rgba(fogc,0)],[1,rgba(fogc,foga)]);c.fillRect(0,0,LW,H);return s}
const L={far:layer(3,17,1190,330,590,'#3d4c8c','#7787c0','#7d8fcb',.75),mid:layer(8,10,1230,430,800,'#27356f','#8c9cd2','#5a6cb0',.6),near:layer(21,4,1290,620,980,'#182352','#9fafe0','#3f4f94',.45)};
function lay(c,s,x){x=((x%LW)+LW)%LW;c.drawImage(s,-x,0);if(x>LW-W-400)c.drawImage(s,LW-x,0)}
const stars=(()=>{const r=rng(5);return Array.from({length:90},()=>[r()*W*1.2-100,r()*900,r()*2+.8,r()*9])})();
function sky(c,t,moon=[800,520]){c.fillStyle=lg(c,0,1250,[0,'#0d1338'],[.45,'#1f2c66'],[.8,'#4a5ba3'],[1,'#8797cf']);c.fillRect(-300,-600,W+600,H+1200);
 for(const[x,y,r,p]of stars)ell(c,x,y,r,r,`rgba(225,232,255,${.35+.3*Math.sin(t*1.5+p)})`);
 if(moon){glow(c,moon[0],moon[1],420,'#a9b8f5',.55);ell(c,moon[0],moon[1],74,74,'#eef1ff');ell(c,moon[0]-20,moon[1]-14,14,12,'#d9e0fa');ell(c,moon[0]+22,moon[1]+20,20,16,'#dfe5fc');ell(c,moon[0]+16,moon[1]-32,8,7,'#d9e0fa')}}
function forest(c,t,cam=0,o={}){sky(c,t,o.moon===undefined?[800,600]:o.moon);const dy=o.dy||0;c.save();c.translate(0,dy);lay(c,L.far,200+cam*.12);glow(c,540,1200,900,'#7f92d8',.35,.35);lay(c,L.mid,700+cam*.28);if(!o.noNear)lay(c,L.near,(o.nx||0)+cam*.5);c.restore()}
function hill(c,cam,y,amp,f,ph,top,bot,edge){const g=x=>y+Math.sin((x+cam)*f+ph)*amp+Math.sin((x+cam)*f*2.3+ph*2)*amp*.35;
 c.beginPath();c.moveTo(-300,H+600);for(let x=-300;x<=W+300;x+=20)c.lineTo(x,g(x));c.lineTo(W+300,H+600);c.closePath();c.fillStyle=lg(c,y-amp,y+650,[0,top],[1,bot]);c.fill();
 line(c,edge,5,c=>{for(let x=-300;x<=W+300;x+=20)x==-300?c.moveTo(x,g(x)+2):c.lineTo(x,g(x)+2)});return g}
const SN=['#b9c6f0','#5667ad','rgba(235,241,255,.75)'];
function sparkle(c,cam,y0,y1,t,seed=4){const r=rng(seed);for(let i=0;i<70;i++){const x=((r()*1500-cam)%1500+1500)%1500-200,y=lerp(y0,y1,r()),p=r()*9;const a=Math.max(0,Math.sin(t*1.3+p));ell(c,x,y,2.4,2.4,`rgba(255,255,255,${a*.7})`)}}
function trunk(c,x,w,col='#0f1740',sn='#8fa0d8',seed=1){const r=rng(seed);const P=new Path2D;P.moveTo(x-w*.5,-600);P.bezierCurveTo(x-w*.42,500,x-w*.55,1300,x-w*.8,H+200);P.lineTo(x+w*.8,H+200);P.bezierCurveTo(x+w*.55,1300,x+w*.42,500,x+w*.5,-600);c.fillStyle=col;c.fill(P);c.save();c.clip(P);
 for(let i=0;i<26;i++){const y=r()*H,xx=x+(r()-.5)*w;line(c,'rgba(120,138,205,.16)',5,c=>{c.moveTo(xx,y);c.quadraticCurveTo(xx+6,y+60,xx-2,y+90+r()*90)})}c.restore();
 for(let i=0;i<4;i++){const y=300+i*380+r()*160,s=r()<.5?-1:1;ell(c,x+s*w*.36,y,w*.2,13,sn,s*.25)}}
const flakes=(()=>{const r=rng(77);return Array.from({length:230},()=>[r(),r(),r(),r()])})();
function snow(c,t,k=1,wind=25){for(let i=0;i<flakes.length*k;i++){const[a,b,d,p]=flakes[i],z=d*d,sp=70+z*190,m=W+200;const y=(b*H+t*sp)%(H+80)-40,x=(((a*m+t*wind*(.5+z*2)+Math.sin(t*(.6+p)+p*9)*24)%m)+m)%m-100;
 const r=2+z*7;if(z>.72)glow(c,x,y,r*2.6,'#e8eeff',.6,1,'source-over');else ell(c,x,y,r,r,`rgba(236,241,255,${.45+.4*d})`)}}
// ---- fur
const fur=(w,tint=0)=>({b:mix(mix('#f3f5ff','#fff3df',w),'#e6cdb0',tint),s:mix(mix('#9aa8dc','#e2a878',w),'#a87c5c',tint*.6),l:mix('#6472b4','#b27850',w),d:mix(mix('#c3ccf0','#f0cfa4',w),'#c9a585',tint*.8)});
const INK='#1c1b3a';
function furFill(c,P,F,y0,y1,far){c.fillStyle=far?F.d:F.b;c.fill(P);c.save();c.clip(P);c.fillStyle=lg(c,y0,y1,[0,rgba(F.s,0)],[.45,rgba(F.s,.08)],[1,rgba(F.s,.75)]);c.fillRect(-600,-700,1200,1400);c.restore()}
function eye(c,x,y,r,o,look=[0,0],sd=0){if(o<.12){line(c,INK,r*.36,c=>{c.moveTo(x-r*1.05,y);c.quadraticCurveTo(x,y+r*.95,x+r*1.05,y)});return}
 c.save();c.beginPath();c.ellipse(x,y+r*(1-o)*.35,r,r*1.12*o,0,0,TAU);c.fillStyle=INK;c.fill();c.clip();ell(c,x+look[0]*r*.2,y+r*.55,r*.72,r*.42,'rgba(110,100,180,.55)');ell(c,x-r*.3+look[0]*r*.35,y-r*.38+look[1]*r*.3,r*.36,r*.36,'#fff');ell(c,x+r*.34+look[0]*r*.3,y+r*.3+look[1]*r*.3,r*.16,r*.16,'#fff');c.restore();
 if(o<.8)line(c,INK,r*.26,c=>{const q=.38*sd*r;c.moveTo(x-r*1.1,y-r*.55*o+r*.3-q);c.quadraticCurveTo(x,y-r*1.35*o+r*.15,x+r*1.1,y-r*.55*o+r*.3+q)})}
function drop(c,x,y,r,a=1){c.save();c.globalAlpha*=a;c.beginPath();c.moveTo(x,y-r*2);c.bezierCurveTo(x+r*.4,y-r,x+r,y-r*.4,x+r,y+r*.1);c.arc(x,y+r*.1,r,0,Math.PI);c.bezierCurveTo(x-r,y-r*.4,x-r*.4,y-r,x,y-r*2);c.fillStyle='#a8dcff';c.fill();ell(c,x-r*.3,y,r*.26,r*.36,'#fff');c.restore()}
// front head, center origin
function headF(c,F,o){const e=o.eye??1,sad=o.sad||0,sm=o.smile||0,lk=o.look||[0,0],bl=o.blush??.5;
 for(const s of[-1,1]){const ex=s*52,ey=-48+sad*10;ell(c,ex,ey,25,26,F.b);ell(c,ex,ey,25,26,rgba(F.s,.25));if(!o.back)ell(c,ex+s*-1,ey+4,14,15,mix('#e8a5b8','#f0a58a',o.warm||0))}
 const P=new Path2D;P.ellipse(0,-6,72,60,0,0,TAU);P.moveTo(78,20);P.ellipse(0,20,74,46,0,0,TAU);furFill(c,P,F,-10,85);
 if(o.back)return;
 for(const s of[-1,1])ell(c,s*47,26,17,11,`rgba(245,130,140,${bl*.55})`);
 const lx=lk[0]*4,ly=lk[1]*3;
 ell(c,lx-11,27+ly,17,14,F.b);ell(c,lx+11,27+ly,17,14,F.b);
 for(const s of[-1,1]){eye(c,s*32+lx,2+ly,13.5,e,lk,s);if(sad)line(c,F.l,4,c=>{c.moveTo(s*42+lx,-22+ly);c.quadraticCurveTo(s*32+lx,-28+ly,s*21+lx,-31+ly-sad*2)});
  line(c,rgba(F.l,.45),2,c=>{c.moveTo(s*30,28);c.quadraticCurveTo(s*62,24,s*92,28);c.moveTo(s*30,33);c.quadraticCurveTo(s*62,36,s*88,44)})}
 c.beginPath();c.moveTo(lx-9,14+ly);c.quadraticCurveTo(lx,10+ly,lx+9,14+ly);c.quadraticCurveTo(lx+5,23+ly,lx,24+ly);c.quadraticCurveTo(lx-5,23+ly,lx-9,14+ly);c.fillStyle='#d9647c';c.fill();
 const m=o.cry||0;if(m>.05){ell(c,lx,39+ly,8+m*3,3+9*m,'#7c2f4e');ell(c,lx,43+ly+4*m,6,3+2*m,'#e07b8e')}else line(c,INK,3,c=>{const k=lerp(-3,6,(sm+1)/2);c.moveTo(lx-13,32+ly+(sm<0?5:0));c.quadraticCurveTo(lx-6,32+ly+k,lx,28+ly);c.quadraticCurveTo(lx+6,32+ly+k,lx+13,32+ly+(sm<0?5:0))});
 if(o.tear!=null)for(const s of[-1,1])for(const q of[0,.5]){const u=(o.tear+q+(s>0?.23:0))%1;drop(c,s*(36+u*16)+lx,22+u*62,7,Math.min(1,u*6)*(1-ss(.8,1,u)))}
 }
function tail(c,p,F,y0,y1){const s=samp(p,22);furFill(c,blob(s),F,y0,y1);const k=Math.floor(s.length*.66);c.fillStyle='#1d1c38';c.fill(blob(s.slice(k)))}
// sitting, front (or back)
function sit(c,o){const F=fur(o.warm||0,o.tint),t=o.t||0,sh=(o.shiver||0)*Math.sin(t*55)*3.2;c.save();c.translate(o.x,o.y);c.scale(o.s,o.s);
 ell(c,0,2,125,20,'rgba(40,52,120,.35)');c.translate(sh,0);const br=Math.sin(t*2.6)*2;
 const w=wob(t*.8)*8;tail(c,[[50,-26,24],[112,-18,25],[158,-44+w*.4,22],[172,-92+w,15],[160+w,-132+w,7]],F,-90,10);
 const la=(o.step||0);const f1=Math.max(0,Math.sin(t*5))*14*la,f2=Math.max(0,-Math.sin(t*5))*14*la;
 for(const[s,f]of[[-1,f1],[1,f2]]){const P=new Path2D;P.ellipse(s*40,-13-f,31,17,0,0,TAU);furFill(c,P,F,-34-f,6-f);for(const q of[-10,2,14])line(c,rgba(F.l,.5),2.5,c=>{c.moveTo(s*40+q-2,-6-f);c.lineTo(s*40+q-2,0-f)})}
 furFill(c,tube([[0,-205,46],[0,-140+br,60],[0,-66,76]]),F,-190,0);
 if(!o.back){ell(c,0,-120,34,50,'rgba(255,255,255,.4)');
 for(const s of[-1,1]){const rub=Math.sin(t*9)*3*(o.rub||0);const P=tube([[s*46,-156,17],[s*42,-122,16],[s*13,-108+s*rub,14]]);c.save();c.shadowColor=rgba(F.s,.8);c.shadowBlur=10*o.s;c.shadowOffsetY=3*o.s;c.fillStyle=F.b;c.fill(P);c.restore();furFill(c,P,F,-150,-70)}}
 c.save();c.translate(0,-238+br);c.rotate(o.tilt||0);headF(c,F,o);c.restore();c.restore()}
// side view, facing right
function side(c,o){const F=fur(o.warm||0),t=o.t||0,ph=(o.phase||0)*TAU,g=o.run||0,wk=o.walk||0;c.save();c.translate(o.x,o.y);c.scale(o.s*(o.dir||1),o.s);
 const hop=g*Math.max(0,Math.sin(ph))*46;ell(c,0,4,140-hop*.6,16,'rgba(40,52,120,.35)');c.translate((o.shiver||0)*Math.sin(t*55)*2.5,-hop);
 const ar=g*Math.cos(ph)*22,bob=wk*Math.sin(ph*2)*3;c.rotate(g*Math.cos(ph)*-.09);
 const leg=(hx,hy,p,far,A,back)=>{const a=ph+p*TAU,fx=hx+(wk*Math.cos(a)*A+g*Math.cos(ph+(back?Math.PI:0)+p*.7)*62),up=wk*Math.max(0,-Math.sin(a))*20+g*(14+14*Math.sin(ph));
  const P=tube([[hx,hy,back?30:24],[lerp(hx,fx,.45)+(back?-9:6),lerp(hy,-14-up,.55),15],[fx,-13-up,12],[fx+13,-10-up,10]],new Path2D);furFill(c,P,F,-70,10,far)};
 leg(-76,-62,.5,1,26,1);leg(78,-62,0,1,26,0);
 const w=wob(t)*10;tail(c,[[-104,-72,20],[-158,-78+ar*.5,23],[-212,-98+w-g*14,20],[-252,-122+w*1.6-g*8,12],[-276,-136+w*2,5]],F,-130,-50);
 const hu=o.up||0,hx=136,hy=-146-hu*22+bob;
 furFill(c,tube([[-86,-72+bob,45],[-30,-84+bob-ar,43],[40,-80+bob-ar*.7,40],[84,-84+bob,38],[112,-116-hu*10+bob,33],[hx,hy,32]]),F,-120,-28);
 leg(-68,-58,0,0,26,1);leg(86,-58,.5,0,26,0);
 c.translate(hx,hy);c.rotate((o.head||0)-hu*.28);
 ell(c,-26,-34,17,19,F.d,-.3);ell(c,-25,-31,9,11,'#e8a5b8',-.3);
 furFill(c,tube([[0,-2,45],[24,8,32],[50,15,17]]),F,-14,60);
 ell(c,-6,-40,17,18,F.b,-.2);ell(c,-5,-36,9.5,11,'#eba9b6',-.2);
 ell(c,12,18,14,9,'rgba(245,130,140,.35)');eye(c,24,-3,9.5,o.eye??1,[.4,o.lookY||0]);
 if(o.sad)line(c,F.l,3.5,c=>{c.moveTo(12,-18);c.quadraticCurveTo(22,-25,33,-25)});
 ell(c,66,8,7.5,6,'#d9647c',.2);line(c,INK,2.8,c=>{c.moveTo(60,20);c.quadraticCurveTo(50,o.sad?22:32,40,o.sad?29:25)});
 line(c,rgba(F.l,.5),2,c=>{c.moveTo(48,18);c.quadraticCurveTo(28,30,4,34);c.moveTo(50,22);c.quadraticCurveTo(36,38,18,46)});
 if(o.tear!=null){const u=o.tear%1;drop(c,26-u*4,16+u*46,5.5,Math.min(1,u*6)*(1-ss(.8,1,u)))}
 c.restore()}
// ---- mushroom
const G1='#ffc65c',G2='#ff9d4a';
function shroomLight(c,m){if(m.glow>0)glow(c,m.x,m.y+14*m.s,360*m.s,'#ffdc96',m.glow*.95,.3,'source-over')}
function shroom(c,m){const g=m.glow||0,t=m.t||0,sd=m.seed||0,ln=(m.lean||0)*40+Math.sin(t*1.2+sd)*3,br=Math.sin(t*1.8+sd*2)*2.2,sw=m.snow??1,wd=(m.w||1);
 c.save();c.translate(m.x+(m.shake||0)*Math.sin(t*40+sd)*2,m.y);c.scale(m.s,m.s);
 if(g)glow(c,ln,-170,400,G2,g*.5);
 const sc=mix('#aeb6e6','#ffe7ba',g),sd2=mix('#6c74b8','#e08a4e',g);
 const S=tube([[0,4,60],[ln*.3,-60,54],[ln*.8,-130,42],[ln,-175,40]]);c.save();c.beginPath();c.rect(-300,-400,600,412);c.clip();c.fillStyle=sc;c.fill(S);c.clip(S);c.fillStyle=lg(c,-190,20,[0,g>.02?rgba(mix('#6c74b8','#fff6cf',g),.8):rgba(sd2,.8)],[.35,rgba(sd2,0)],[1,rgba(sd2,.75)]);c.fillRect(-120,-250,240,300);c.restore();
 // gills
 c.save();c.translate(ln,-172-br);c.rotate((m.lean||0)*.16);const w=138*wd,h=128*(m.h||1);
 const gp=new Path2D;gp.ellipse(0,0,w*.96,36,0,0,Math.PI);gp.lineTo(-w*.96,-10);gp.lineTo(w*.96,-10);c.fillStyle=mix('#4a4f92','#fff1b5',g);c.fill(gp);c.save();c.clip(gp);for(let i=-9;i<=9;i++){const u=i/9.5;line(c,mix('#373b7c','#f2a749',g),3,c=>{c.moveTo(u*w*.35,-8);c.lineTo(Math.sin(u*1.5)*w,40)})}c.restore();
 const D=new Path2D;D.moveTo(-w,2);D.bezierCurveTo(-w*1.06,-h*.75,-w*.55,-h*1.12,0,-h*1.12);D.bezierCurveTo(w*.55,-h*1.12,w*1.06,-h*.75,w,2);D.quadraticCurveTo(w*.98,12,w*.88,11);D.quadraticCurveTo(0,22,-w*.88,11);D.quadraticCurveTo(-w*.98,12,-w,2);
 const c0=mix(m.col||'#8d6fae','#ff9f56',g),c1=mix(mix(m.col||'#8d6fae','#2d2c66',.5),'#ffd27a',g);c.fillStyle=lg(c,-h,16,[0,c0],[1,c1]);c.fill(D);
 c.save();c.clip(D);for(const[x,y,r]of[[-.62,-.3,13],[-.2,-.2,17],[.3,-.34,14],[.7,-.22,11],[.05,-.52,9]])ell(c,x*w,y*h,r*1.2,r*.85,mix('#b9a2d6','#fff3c4',g));c.restore();
 // snow hat
 if(sw>0){const lo=lerp(-.95,-.42,clamp(sw)),up=16*sw;c.beginPath();const E=y=>w*Math.sqrt(Math.max(0,1-Math.pow(-y/(1.12),2.3)));const X=E(lo)+7;c.moveTo(-X,h*lo);c.bezierCurveTo(-X*.95,-h*.95-up*.6,-w*.5,-h*1.14-up,0,-h*1.14-up);c.bezierCurveTo(w*.5,-h*1.14-up,X*.95,-h*.95-up*.6,X,h*lo);
  const n=5;for(let i=0;i<n;i++){const x0=lerp(X,-X,i/n),x1=lerp(X,-X,(i+1)/n),d=(14+((i*7+sd*5)%4)*7)*clamp(sw);c.bezierCurveTo(x0-4,h*lo+d*1.5,x1+4,h*lo+d*1.5,x1,h*lo+(i==n-1?0:2))}c.closePath();
  c.fillStyle=lg(c,-h*1.2-up,h*lo+28,[0,'#ffffff'],[.6,mix('#dfe6fd','#fff1da',g)],[1,mix('#a5b3e4','#ffc98a',g)]);c.fill()}
 c.restore();
 // face
 c.translate(ln*.6+(m.look||0)*5,-88-br*.4);const e=m.open||0,lc=INK;for(const s of[-1,1]){eye(c,s*21,0,8.5,e,[m.look||0,-(m.lookY||0)]);ell(c,s*34,13,9,6,rgba('#ff8f8f',.35+.3*g))}
 const o=m.oh||0;if(o>.1)ell(c,0,16,5*o+1,6*o+1,'#5e2c55');else line(c,lc,3,c=>{const k=m.smile||0;c.moveTo(-7-k*3,14);c.quadraticCurveTo(0,17+k*8,7+k*3,14)});
 c.restore();
 // snow mound at the foot
 c.save();c.translate(m.x,m.y);c.scale(m.s,m.s);const mh=20+(m.mound||0)*42,mt=mix('#dfe6fd','#fff0cc',g*.9),mb=mix(m.gr||'#b4c1ee','#ffe0a4',g*.8);c.beginPath();c.moveTo(-135,24);c.bezierCurveTo(-95,18-mh,-45,12-mh,0,14-mh*.9);c.bezierCurveTo(50,8-mh,98,18-mh*.8,135,24);c.bezierCurveTo(90,44,-90,44,-135,24);c.closePath();c.fillStyle=lg(c,8-mh,40,[0,mt],[.55,mb],[1,rgba(mb,0)]);c.fill();c.restore();
 if(g)glow(c,m.x+ln*m.s,m.y-165*m.s,200*m.s,'#ffe9a8',g*.35)}
function motes(c,t,x,y,rx,ry,n,a,seed=9){const r=rng(seed);for(let i=0;i<n;i++){const p=r(),q=r(),k=r(),u=(p+t*(.05+.06*k))%1;glow(c,x+(q-.5)*2*rx+Math.sin(t+k*9)*24,y-u*ry,9+10*k,'#ffdf8c',a*Math.sin(u*Math.PI))}}

// [name, dur, caption]
const FX=.8;
const zoom=(c,t,d,z0,z1,cx=540,cy=1100,px=0,py=0)=>{const k=ss(0,d,t),z=lerp(z0,z1,k);c.translate(cx+px*k,cy+py*k);c.scale(z,z);c.translate(-cx,-cy)};
const CL=[{x:300,y:1290,s:.85,w:.9,lean:-.5,seed:1,col:'#7d72b5'},{x:795,y:1300,s:.95,w:1,lean:.45,seed:2,col:'#8a6aa8'},{x:545,y:1370,s:1.5,w:1,lean:.05,seed:3,col:'#93689f'},{x:215,y:1500,s:1.0,w:1.05,h:.85,lean:-.2,seed:4,col:'#8f6fae'},{x:860,y:1530,s:1.12,w:.95,lean:.25,seed:5,col:'#7a6db2'}];
function cluster(c,t,f,list=CL){const M=list.map((m,i)=>({...m,t,...f(i)}));M.forEach(m=>shroomLight(c,m));M.forEach(m=>shroom(c,m))}
const ground=(c,cam=0,y=1240)=>{hill(c,cam*.8,y,26,.0045,1,SN[0],SN[1],SN[2]);return hill(c,cam,y+150,22,.0036,3.2,'#c3cff5','#5a69b0',SN[2])};
// winding path
const HY=985,pz=z=>[540+Math.sin(2.05+(1-1/z)*6.4)*275/Math.pow(z,.4)+(1-1/z)*40,HY+(1700-HY)/z,1/z];
const PM=Array.from({length:14},(_,i)=>{const z=1.2*Math.pow(1.135,i),[x,y,s]=pz(z),d=i%2?1:-1;return{x:x+d*265*s,y:y+8*s,s:s*(.56+.09*((i*7)%3)),seed:i,lean:d*.35,w:.95+.1*(i%3),col:['#7d72b5','#93689f','#8a6aa8'][i%3],i}});
const litAt=i=>.7+i*.36;
function denTree(c,x,y,s,g,t,peek){c.save();c.translate(x,y);c.scale(s,s);
 const P=new Path2D;P.moveTo(-330,40);P.bezierCurveTo(-190,10,-175,-120,-160,-420);P.bezierCurveTo(-150,-800,-190,-1200,-260,-5200);P.lineTo(260,-5200);P.bezierCurveTo(170,-1200,140,-800,165,-420);P.bezierCurveTo(180,-120,210,10,350,40);P.closePath();
 c.fillStyle=lg(c,-1500,40,[0,'#121a48'],[1,'#2c2f63']);c.fill(P);c.save();c.clip(P);const r=rng(12);for(let i=0;i<34;i++){const xx=(r()-.5)*380,y=-r()*1500;line(c,'rgba(120,128,200,.18)',8,c=>{c.moveTo(xx,y);c.quadraticCurveTo(xx+14,y+90,xx-4,y+190)})}glow(c,0,-90,460,G2,.55*g);c.restore();
 ell(c,-190,-690,70,20,'#c9d4f8',-.2);line(c,'#232a60',50,c=>{c.moveTo(-150,-640);c.quadraticCurveTo(-250,-680,-330,-800)});line(c,'#d5defb',16,c=>{c.moveTo(-190,-684);c.quadraticCurveTo(-270,-730,-338,-822)});
 const D=new Path2D;D.moveTo(-112,30);D.bezierCurveTo(-125,-120,-85,-215,0,-215);D.bezierCurveTo(85,-215,125,-120,112,30);D.closePath();c.lineWidth=26;c.strokeStyle='#1a1d4a';c.stroke(D);c.fillStyle=lg(c,-215,30,[0,mix('#3b2440','#c9713c',g)],[1,mix('#51304a','#ffcf7a',g)]);c.fill(D);
 glow(c,0,-60,430,G1,.6*g);c.save();c.clip(D);peek&&peek(c);c.restore();
 line(c,'#e4eafe',20,c=>{c.moveTo(-104,-150);c.bezierCurveTo(-70,-238,70,-238,104,-150)});
 c.beginPath();c.moveTo(-420,60);c.bezierCurveTo(-300,-30,-200,30,-100,24);c.quadraticCurveTo(0,34,100,24);c.bezierCurveTo(210,30,310,-30,440,60);c.closePath();const dc=mix('#c3cff5','#ffe6bd',g*.7);c.fillStyle=lg(c,0,60,[0,dc],[.45,dc],[1,rgba(dc,0)]);c.fill();c.restore()}
// burrow
const denBG=()=>{const s=mk(W+400,H+400),c=s.getContext('2d');c.translate(200,200);c.fillStyle='#1b1230';c.fillRect(-200,-200,W+400,H+400);const r=rng(31);
 for(let i=0;i<60;i++){const x=r()*1400-160,y=r()*2200-140,q=20+r()*50;ell(c,x,y,q,q*.7,`rgba(90,60,90,${.1+r()*.14})`,r())}
 c.beginPath();c.ellipse(540,1230,640,690,0,0,TAU);c.fillStyle=lg(c,540,1800,[0,'#3a2238'],[.5,'#6d3f3d'],[1,'#8f5a42']);c.fill();
 c.beginPath();c.ellipse(540,1290,540,560,0,0,TAU);c.fillStyle=lg(c,730,1800,[0,'#5a3440'],[1,'#a96a48']);c.fill();
 for(const[a,b,d,w]of[[80,-200,60,34],[330,-200,-70,22],[760,-200,50,26],[1010,-200,-60,38],[560,-200,30,14]]){line(c,'#2a1a38',w,c=>{c.moveTo(a,b);c.bezierCurveTo(a+d,200,a-d,420,a+d*1.4,700)});line(c,'rgba(150,105,120,.25)',w*.22,c=>{c.moveTo(a-w*.2,b);c.bezierCurveTo(a+d-w*.2,200,a-d-w*.2,420,a+d*1.4,690)})}
 return s};let DB;
function nestStraw(c,front){const r=rng(front?8:6),n=front?420:260;const y0=front?1580:1500;for(let i=0;i<n;i++){const u=r(),x=lerp(60,1020,u),dp=Math.sin(u*Math.PI),y=y0+(front?dp*70-70:-dp*30-50)+(front?i/n:r())*(front?190:130),a=(u-.5)*1.5+(r()-.5)*1.3,l=70+r()*110;line(c,['#c98f4e','#e3b264','#a86c3f','#f0cd85','#8c5a3c'][i%5],7+r()*5,c=>{c.moveTo(x-Math.cos(a)*l/2,y-Math.sin(a)*l/2);c.quadraticCurveTo(x,y+12,x+Math.cos(a)*l/2,y+Math.sin(a)*l/2)})}
 if(front)for(let i=0;i<14;i++){const x=90+r()*900,y=1620+r()*90,a=(r()-.5)*1.6;c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(-44,0);c.quadraticCurveTo(0,-30,44,0);c.quadraticCurveTo(0,30,-44,0);c.fillStyle=['#b4573f','#d07a45','#8f4a4a'][i%3];c.fill();line(c,'rgba(60,25,40,.4)',3,c=>{c.moveTo(-38,0);c.lineTo(40,0)});c.restore()}}
let NF,NB;
function nestling(c,o){const F=fur(.85,o.tint),t=o.t,k=o.curl||0,br=Math.sin(t*2+o.sd)*4,sh=(o.shiver||0)*Math.sin(t*55)*3,sd=o.side||0;c.save();c.translate(o.x+sh,o.y);c.scale(o.s,o.s);
 furFill(c,tube([[lerp(sd*105,150,k),lerp(-20,-8,k),lerp(62,56,k)],[lerp(sd*55,96,k),lerp(-46,-52,k)+br*.8,lerp(84,86,k)],[0,lerp(-50,-22,k),lerp(72,62,k)]]),F,-140,40);
 if(k<1){c.save();c.globalAlpha=1-k;for(const q of[-1,1]){const P=new Path2D;P.ellipse(q*24,-46+br*.5,17,22,q*.25,0,TAU);c.save();c.shadowColor=rgba(F.s,.8);c.shadowBlur=9;c.shadowOffsetY=3;c.fillStyle=F.b;c.fill(P);c.restore()}c.restore()}
 c.save();c.translate(lerp(0,-34,k),lerp(-128,-52,k)+br);c.rotate((o.tilt||0));ell(c,0,42,58,20,rgba(F.s,.45*(1-k*.5)));headF(c,F,{...o,warm:.85});c.restore();
 if(k>.02){c.save();c.globalAlpha=ss(0,.5,k);const e=lerp(150,-118,ss(.2,1,k));tail(c,[[188,4,34],[lerp(188,e,.3),36,36],[lerp(188,e,.68),42+br*.5,31],[e,20+br*.5,13]],F,0,80);c.restore()}
 c.restore()}
function den(c,t){DB=DB||denBG();c.drawImage(DB,-200,-200);if(!NF){NF=mk(W,H);nestStraw(NF.getContext('2d'),1);NB=mk(W,H);nestStraw(NB.getContext('2d'),0)}
 glow(c,540,1330,760,G2,.5+.03*wob(t));ell(c,540,1560,500,150,'#4a2a35');c.drawImage(NB,0,0)}
function drapeTail(c,t,F,a,b,y){tail(c,[[a,y-10,30],[lerp(a,b,.35),y+22,34],[lerp(a,b,.7),y+18+wob(t*.6)*3,28],[b,y-6+wob(t*.6)*5,12]],F,y-40,y+60)}
function denFront(c,t){c.drawImage(NF,0,0);glow(c,540,1440,620,G1,.22);motes(c,t,540,1650,430,700,16,.35,3)}
const S=[
['title',4.6,null,(c,t,d)=>{zoom(c,t,d,1,1.07);forest(c,t,0,{nx:300,moon:[850,270]});ground(c);sparkle(c,0,1280,1850,t);
 cluster(c,t,i=>({glow:i==1?.55*ss(1.2,2.8,t)*(1-ss(3.4,4.5,t)):0,open:0}),[{x:250,y:1420,s:.62,seed:1,lean:-.3},{x:420,y:1470,s:.9,seed:2,lean:.1,col:'#7d72b5'},{x:830,y:1450,s:.72,seed:4,lean:.3}]);
 snow(c,t,1)}],
['tidur',6,'Di sebuah hutan bersalju, jamur-jamur sedang tidur di bawah topi putih kecil mereka.',(c,t,d)=>{zoom(c,t,d,1,1.13,540,1300);forest(c,t,300,{nx:900});ground(c,300);sparkle(c,0,1280,1850,t);cluster(c,t,i=>({mound:.4,smile:.3}));
 [[545,1010],[860,1230]].forEach(([x,y],k)=>{for(let i=0;i<3;i++){const u=((t+k*1.1)*.32+i/3)%1;c.save();c.globalAlpha=Math.sin(u*Math.PI)*.8;c.font=`700 ${30+u*30}px Averia`;c.fillStyle='#e6ecff';c.fillText('z',x+120+u*50+Math.sin(u*7)*12,y+60-u*150);c.restore()}});snow(c,t+9,1)}],
['cari',6,'Di antara kepingan salju, seekor cerpelai kecil sedang mencari sarangnya.',(c,t,d)=>{const cam=t*105;forest(c,t,cam+900,{nx:200,moon:[250,600]});const g=ground(c,cam+900);sparkle(c,cam,1300,1850,t);
 for(let i=0;i<18;i++){const x=440-((cam)%46)-i*46+(i%2)*6;if(x<-50)break;const y=1520+(i%2)*16;ell(c,x,y,13,6.5,`rgba(72,88,160,${.55*(1-i/11)})`)}
 side(c,{x:560+Math.sin(t*.8)*25,y:1520,s:1.28,t,walk:1,phase:t*1.15,head:Math.sin(t*1.5)*.2+.06,up:.35+.35*Math.sin(t*1.1),sad:1,eye:t%2.7>2.58?.05:1});
 c.save();c.translate(-cam*1.7,0);trunk(c,1500,190,'#0d1439','#8493d0',3);c.restore();snow(c,t+20,1,-70)}],
['jejak',4.8,'Salju sudah menghapus jejak kakinya.',(c,t,d)=>{zoom(c,t,d,1.06,1,540,1300);forest(c,t,1500,{noNear:1,dy:-160,moon:[790,560]});hill(c,0,1020,14,.004,2,'#aebcec','#5564ab',SN[2]);sparkle(c,0,1080,1850,t);
 for(let i=44;i>=0;i--){const z=1.02*Math.pow(1.062,i),[x,y,s]=pz(z),dd=i%2?1:-1,a=1-ss(0,1.3,t*1.25-(44-i)*.075+.1);if(a<=0)continue;const X=x+dd*30*s-150*s,Y=y;ell(c,X,Y,24*s,13*s,`rgba(66,80,155,${.75*a})`);ell(c,X,Y+7*s,22*s,8*s,`rgba(225,232,255,${.6*a})`);for(const q of[-14,0,14])ell(c,X+q*s,Y-17*s,6*s,5*s,`rgba(66,80,155,${.7*a})`)}
 side(c,{x:700,y:1690,s:1.1,dir:-1,t,sad:1,head:-.12+.08*Math.sin(t*1.3),up:.5,eye:t%2.4>2.28?.05:1,shiver:.3});snow(c,t+31,1,-60)}],
['dingin',6.6,'*Kaki-kaki kecilnya kedinginan dan ia tidak tahu bagaimana cara pulang.*',(c,t,d)=>{zoom(c,t,d,1,1.16,540,1330);forest(c,t,1900,{nx:1300,moon:[210,640]});ground(c,500,1220);cluster(c,t,i=>({mound:.5}),[{x:175,y:1395,s:.55,seed:1,lean:-.3},{x:935,y:1400,s:.62,seed:3,lean:.3,col:'#7d72b5'},{x:830,y:1360,s:.4,seed:5}]);
 sit(c,{x:540,y:1660,s:1.75,t,shiver:1,step:1,rub:1,sad:1,smile:-1,blush:.8,eye:t%2.9>2.75?.05:1,look:[Math.sin(t*.9)*.9,.2],tilt:Math.sin(t*.7)*.04,tear:t>2.6?(t-2.6)*.55:null,cry:ss(3.6,4.4,t)*(.6+.4*Math.sin(t*7))});
 for(let i=0;i<2;i++){const u=((t*.55)+i*.5)%1;glow(c,540+40+u*90,1290-u*60,40+u*70,'#dfe7ff',.4*Math.sin(u*Math.PI),.8,'source-over')}snow(c,t+44,1,-60)}],
['bangun',4.8,'Tangisannya membangunkan jamur-jamur itu.',(c,t,d)=>{zoom(c,t,d,1.13,1.2,540,1300);forest(c,t,300,{nx:900});ground(c,300);
 cluster(c,t,i=>{const a=[1.5,1.9,.7,2.5,2.2][i],o=ss(a,a+.5,t);return{open:o*((t+i*.7)%2.6>2.5&&t>a+1?.05:1),shake:ss(a-.4,a,t)*(1-ss(a+.2,a+.8,t)),oh:o*(1-ss(a+1.2,a+1.9,t)),look:ss(a+.4,a+1.1,t)*.95,lookY:-.2,snow:1-.25*o,mound:.4}});
 CL.forEach((m,i)=>{const a=[1.5,1.9,.7,2.5,2.2][i],r=rng(i+50);for(let k=0;k<10;k++){const u=t-a-r()*.3,x=m.x+(r()-.5)*260*m.s,q=r();if(u>0&&u<1.1)ell(c,x+(q-.5)*60*u,m.y-240*m.s+420*u*u,5+q*7,5+q*7,`rgba(240,245,255,${1-u/1.1})`)}});snow(c,t+9,1)}],
['bersinar',5.6,'Terharu, mereka pun mulai bersinar *pelan-pelan*.',(c,t,d)=>{zoom(c,t,d,1,1.08,540,1350);forest(c,t,300,{nx:900});ground(c,300);
 const a=[1.9,2.5,.7,1.5,3],G=a.map((q,i)=>ss(q,q+2.2,t)*(.93+.07*Math.sin(t*2+i))),tot=G.reduce((x,y)=>x+y)/5;const LL=CL.slice(0,4).map((m,i)=>({...m,x:m.x-[70,60,90,60][i]}));glow(c,470,1480,900,'#ffcf8a',.5*tot,.3,'source-over');
 cluster(c,t,i=>({glow:G[i],open:(t+i*.6)%3>2.88?.05:1,look:.95,lookY:-.35,smile:ss(1,3,t),snow:.75-.1*G[i],mound:.4}),LL);
 side(c,{x:850,y:1690,s:.92,dir:-1,t,sad:t<2.6,shiver:.8*(1-.5*tot),up:lerp(.2,1,ss(1,2.4,t)),lookY:-.6,warm:tot*.85,eye:1,tear:t<1.8?t*.55:null});motes(c,t,470,1500,430,700,22,.7*tot);snow(c,t+60,.8)}],
['jalan',7,'Satu demi satu, mereka menyalakan cahayanya, melukis *jalan setapak bercahaya*.',(c,t,d)=>{zoom(c,t,d,1.0,1.1,560,1080);forest(c,t,1500,{noNear:1,dy:-160,moon:[230,600]});hill(c,0,1020,14,.004,2,'#a4b3e6','#4a59a2',SN[2]);
 const den=ss(litAt(13),litAt(13)+.8,t),[dx,dy,ds]=pz(7.4);denTree(c,dx,dy-6,.34,den,t);
 const P=new Path2D,Lf=[],Rt=[];for(let i=0;i<=60;i++){const z=.62*Math.pow(11.6,i/60),[x,y,s]=pz(z);Lf.push([x-135*s,y]);Rt.unshift([x+135*s,y])}[...Lf,...Rt].forEach(([x,y],i)=>i?P.lineTo(x,y):P.moveTo(x,y));P.closePath();c.fillStyle='rgba(214,224,255,.38)';c.fill(P);
 const g=i=>ss(litAt(i),litAt(i)+.7,t);c.save();c.clip(P);PM.forEach(m=>glow(c,m.x-(m.i%2?1:-1)*300*m.s,m.y,640*m.s,'#ffcf78',g(m.i)*.95,.6,'source-over'));c.restore();
 [...PM].reverse().forEach(m=>{const k={...m,t,glow:g(m.i),open:1,look:m.i%2?-.8:.8,smile:1,snow:.6,mound:.3,gr:'#8d9cd8'};shroomLight(c,k);shroom(c,k);const f=t-litAt(m.i);if(f>0&&f<.9)glow(c,m.x,m.y-150*m.s,(180+500*f)*m.s,'#fff0c0',.7*(1-f/.9))});
 const w=ss(1,4,t)*.7;sit(c,{x:775,y:1800,s:1.0,t,back:1,warm:w,tilt:Math.sin(t*.9)*.08,shiver:.4*(1-w)});motes(c,t,540,1750,420,800,20,.6*ss(1,5,t),12);snow(c,t+70,.7)}],
['pulang',8.4,'Dan begitulah, dari satu cahaya kecil ke cahaya kecil berikutnya, si cerpelai *sampai di rumah*.',(c,t,d)=>{const X=t=>{const T=5.4,v=620;return t<T-1.6?v*t:v*(T-1.6)+v*1.6*(1-Math.pow(1-clamp((t-T+1.6)/1.6),2))*.5*1.0},x=X(t),end=X(9),cam=x-ss(4,5.6,t)*0;
 const DX=end+760;const run=1-ss(4.3,5.2,t),camx=x+lerp(0,170,ss(3.6,5.6,t));forest(c,t,camx,{nx:500,moon:[820,640]});ground(c,camx);glow(c,540,1520,900,'#ffd693',.55,.3,'source-over');
 const enter=clamp((t-6.6)/1.8),near=DX-camx;
 if(near<1500)denTree(c,near,1500,1.35,1,t,c=>{const F=fur(.9,.35),F2=fur(.9,.12),p=ss(5.5,6.2,t)*(1-enter*.0);for(const[f,x,dl,y]of[[F,-52,0,-28],[F2,54,.25,-14]]){c.save();c.translate(x,y+150*(1-ss(5.4+dl,6+dl,t))+260*ss(0,.3,enter)+Math.sin(t*7+x)*3);c.scale(.62,.62);furFill(c,tube([[0,40,60],[0,130,70]]),f,-20,150);headF(c,f,{eye:1,smile:1,warm:1,look:[-.9,0],blush:.8});c.restore()}});
 const M=[];for(let i=0;i<14;i++){const wx=120+i*300,sx=wx-camx+100;if(sx>-300&&sx<W+300&&wx<DX-330)M.push({x:sx,y:1455+(i%3)*10,s:.62+.14*((i*5)%3)/2,seed:i,lean:(i%2?.3:-.3),w:.9+.1*(i%3),col:'#93689f',t,glow:ss(1000,650,sx+i%2)*.0+.95,open:1,smile:1,look:clamp((400-sx)/300,-1,1),snow:.6,mound:.3})}
 M.forEach(m=>shroomLight(c,m));M.forEach(m=>shroom(c,m));
 const s0=x-camx+430,sx=lerp(s0,near+480,enter*enter*(1.6-.6*enter)),py=1590-ss(0,.35,enter)*62;if(enter<1){c.save();if(enter>0){c.beginPath();c.rect(-500,0,near+146+500,H);c.clip()}side(c,{x:sx,y:py,s:lerp(1.1,.88,ss(0,.4,enter)),t,run,walk:enter>0?ss(0,.1,enter):0,phase:run>0.02?t*2.1:t*2.1,warm:.85,eye:t%2.7>2.58?.05:1,up:lerp(0,.55,ss(5.2,5.8,t))*(1-ss(0,.3,enter)),lookY:-.1});c.restore()}
 for(let i=0;i<9;i++){const u=(t*2.1+i/9)%1;if(run>.3)ell(c,sx-150-u*170,py-6-Math.sin(u*Math.PI)*(24+i*5),7*(1-u)+2,7*(1-u)+2,`rgba(255,244,222,${.8*(1-u)*run})`)}
 motes(c,t,540,1650,540,700,18,.55,14);snow(c,t+80,.7,-60)}],
['tempat',5.2,'Saudara-saudaranya membuatkan tempat kecil untuknya.',(c,t,d)=>{zoom(c,t,d,1,1.06,540,1400);den(c,t);const m=ss(.9,2.2,t),j=ss(2.1,3.4,t),wig=Math.sin(t*9)*5*m*(1-m)*4;
 nestling(c,{x:lerp(290,205,m)+wig,y:1500,s:1.25,t,sd:1,side:-1,tint:.35,eye:t%2.5>2.4?.05:1,smile:1,look:[.9,j<.5?-.5:0],blush:.6,tilt:-.06*m});
 nestling(c,{x:lerp(760,880,m)-wig,y:1500,s:1.3,t,sd:2,side:1,tint:.12,eye:(t+1)%2.8>2.68?.05:1,smile:1,look:[-.9,j<.5?-.5:0],blush:.6,tilt:.06*m});
 const back={x:lerp(530,690,m),y:1400,s:1.02,t,sd:3,side:.6,tint:.55,eye:(t+2)%3>2.9?.05:1,smile:1,look:[-.6,.1],blush:.6};nestling(c,back);
 if(j>0){const hop=Math.sin(j*Math.PI)*90;nestling(c,{x:lerp(330,530,j),y:lerp(1330,1530,j)-hop+Math.sin(ss(3.4,3.9,t)*Math.PI)*14,s:lerp(.8,1.12,j),t,sd:4,eye:t%2.3>2.2?.05:1,smile:.8,shiver:.55,look:[Math.sin(t*2)*.7,0],blush:.7})}
 // redraw front siblings over the newcomer edges
 denFront(c,t)}],
['meringkuk',5.2,'Ia meringkuk di antara mereka, *hangat dan tenang*.',(c,t,d)=>{zoom(c,t,d,1.06,1.2,540,1430);den(c,t);const m=ss(.3,2.2,t);
 nestling(c,{x:lerp(690,650,m),y:1400,s:1.02,t,sd:3,side:.6,tint:.55,eye:1-ss(2.2,3,t),smile:1,look:[-.6,.3],blush:.6,tilt:-.1*m});
 nestling(c,{x:lerp(205,262,m),y:1500,s:1.25,t,sd:1,side:-1,tint:.35,eye:1-ss(2.6,3.4,t),smile:1,look:[.9,.3],blush:.7,tilt:.16*m});
 nestling(c,{x:lerp(880,840,m),y:1500,s:1.3,t,sd:2,side:1,tint:.12,eye:1-ss(3,3.8,t),smile:1,look:[-.9,.3],blush:.7,tilt:-.16*m});
 nestling(c,{x:lerp(530,520,m),y:lerp(1530,1490,m),s:lerp(1.12,1.2,m),curl:m,t,sd:4,eye:t%2.3>2.15?.05:1,smile:.9,shiver:.4*(1-m*.6),look:[Math.sin(t*1.2)*.5,.1],blush:.8,tilt:-.08*m});
 denFront(c,t)}],
['tidurnyenyak',5.4,'Ia memejamkan mata dan berhenti menggigil.',(c,t,d)=>{zoom(c,t,d,1.5,1.68,540,1500,0,-80);den(c,t);const e=lerp(1,0,ss(.9,2.5,t));
 nestling(c,{x:650,y:1400,s:1.02,t,sd:3,side:.6,tint:.55,eye:0,smile:1,blush:.6,tilt:-.1});
 nestling(c,{x:262,y:1500,s:1.25,t,sd:1,side:-1,tint:.35,eye:0,smile:1,blush:.7,tilt:.16});nestling(c,{x:840,y:1500,s:1.3,t,sd:2,side:1,tint:.12,eye:0,smile:1,blush:.7,tilt:-.16});
 nestling(c,{x:520,y:1490,s:1.2,curl:1,t,sd:4,eye:e,smile:1,shiver:.5*(1-ss(.8,2.8,t)),blush:.9,tilt:-.08-.05*ss(1.5,3.5,t)});denFront(c,t)}],
['mimpi',13,'Jamur-jamur itu, senang melihatnya selamat, menyelimuti diri dengan salju dan *kembali bermimpi*.',(c,t,d)=>{const up=ss(8,11.5,t);c.translate(0,up*330);zoom(c,t,8,1.1,1,540,1300);c.save();c.translate(0,-up*200);sky(c,t,[800,600]);c.restore();c.save();forestNoSky(c,300);c.restore();ground(c,300);sparkle(c,300,1280,1850,t);
 const cl=ss(2.6,6.2,t);cluster(c,t,i=>{const a=3.6+[.8,1.1,1.6,.2,.5][i];return{glow:lerp(1,.0,ss(a-.6,a+2.4,t))*(.95+.05*Math.sin(t*2+i)),open:1-ss(a,a+1.1,t),smile:1,look:.8*(1-ss(3,4.5,t)),lookY:.2,snow:lerp(.65,1.18,cl),mound:lerp(.3,1.25,cl)}},CL.map((m,i)=>i==1?{...m,x:730,s:.8}:m));
 motes(c,t,470,1500,430,700,18,.6*(1-ss(4,7,t)));snow(c,t+9,1,15)}],
];
function forestNoSky(c,cam){lay(c,L.far,200+cam*.12);glow(c,540,1200,900,'#7f92d8',.35,.35);lay(c,L.mid,700+cam*.28);lay(c,L.near,900+cam*.5)}

const vig=(()=>{const s=mk(W,H),c=s.getContext('2d'),g=c.createRadialGradient(540,1050,600,540,1000,1250);g.addColorStop(0,'rgba(8,8,40,0)');g.addColorStop(1,'rgba(8,8,40,.55)');c.fillStyle=g;c.fillRect(0,0,W,H);return s})();
for(const s of S)SC[s[0]]=(c,t,d)=>{c.beginPath();c.rect(0,0,W,H);c.clip();s[3](c,t,d);c.drawImage(vig,0,0)}}
