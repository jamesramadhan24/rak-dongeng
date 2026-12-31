// mode baca: tiap adegan cerita jadi satu halaman buku, gambarnya dilukis langsung dari mesin animasi videonya
{
const $=i=>document.getElementById(i),tenang=matchMedia('(prefers-reduced-motion:reduce)').matches,lebar=()=>matchMedia('(min-aspect-ratio:1/1)').matches;
const el=(t,k,...a)=>{const e=document.createElement(t);if(k)e.className=k;e.append(...a);return e};
const simpan=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
const BUKU=[[40,'Kancil dan Siput','../logo/siput.webp'],[201,'Seekor Anjing yang Kehausan','../islami/anjing.svg']];
const NAMA=[['Buku kertas','Halaman kertas yang dibalik seperti buku sungguhan. Geser dengan jari, halamannya ikut terangkat.'],['Layar penuh','Gambarnya memenuhi layar, teksnya di papan kaca. Geser untuk pindah adegan.'],['Komik','Panel dan balon kata, dibaca dengan menggulir ke bawah.']];
if(!GAYA){$('pilih').hidden=false;const no=NO||40;
 $('buku2').append(...BUKU.map(([n,j,g])=>{const a=el('a','kaca'),i=new Image(58,58);i.src=g;i.alt='';a.href='?no='+n;if(n==no)a.setAttribute('aria-current','true');a.onclick=e=>{e.preventDefault();location.replace('?no='+n)};a.append(i,j);return a}));
 $('gaya3').append(...NAMA.map(([j,k],i)=>{const a=el('a','kaca'),g=new Image(390,844),d=el('div');g.src=`contoh/${i+1}-${no}.webp`;g.alt='';a.href=`?no=${no}&gaya=${i+1}`;const h=el('h2');h.textContent=`${i+1}. ${j}`;const p=el('p');p.textContent=k;const b=el('span','pil utama');b.textContent='Coba gaya '+(i+1);d.append(h,p,b);a.append(g,d);return a}))}
else if(typeof SC=='undefined'||!window.T)location.replace('./');
else{
const SS=T.S,N=SS.length-1,AKHIR=N+1,FX=.6; // halaman 0 sampul, 1..N adegan, AKHIR tamat
document.documentElement.classList.add('g'+GAYA);if(NO>200)document.documentElement.classList.add('islami');document.title=T.nama+' · Rak Dongeng';
$('baca').hidden=false;$('nama').textContent=T.nama;$('pulang').href='?no='+NO;
const P=$('panggung');let hal=0,sibuk=false;

// ---- lukisan adegan ----
// tiap kanvas mengingat adegan dan bagian gambar yang dipakai; hanya kanvas aktif yang bergerak
const adegan=h=>h>N?N:h;
function kanvas(h,y0=0,tinggi=1920){const c=el('canvas');c.h=h;c.y0=y0;c.t=tinggi;c.u0=null;return c}
function ukur(c){const r=c.getBoundingClientRect(),w=c.clientWidth||r.width,h=c.clientHeight||r.height;if(!w||!h)return;const k=Math.min(2,devicePixelRatio||1),W=Math.min(900,Math.round(w*k));c.width=W;c.height=Math.round(W*h/w)}
function lukis(c,u){if(!c.lebar){ukur(c);c.lebar=c.width}if(!c.width)return;const s=SS[adegan(c.h)],x=c.getContext('2d'),k=Math.max(c.width/1080,c.height/1920),dx=(c.width-1080*k)/2,sisa=c.height-1920*k,f=c.y0;
 x.setTransform(k,0,0,k,dx,sisa*f);x.save();try{SC[s.id](x,u,s.d+FX,s.L)}catch(e){if(!c.rusak)console.warn('Gambar',s.id,e.message);c.rusak=true}finally{x.restore()}}
// setelah adegan selesai diputar, bagian akhirnya diayun maju mundur supaya gambar tetap hidup
const ayun=(t,d)=>{const b=d*.62,r=d-b-.05;if(t<d-.05)return t;const q=(t-b)%(2*r);return b+(q<r?q:2*r-q)};
let aktif=[],mulai=0,biaya=0,jeda=0,akhirLukis=0;
function nyalakan(...c){aktif=c;mulai=performance.now()}
function putaran(now){requestAnimationFrame(putaran);if(bunyi)ikutiSuara();if(document.hidden||!aktif.length||now-akhirLukis<jeda)return;akhirLukis=now;
 for(const c of aktif){const s=SS[adegan(c.h)],t=bunyi&&c.h==hal&&hal<=N?Math.max(0,A.currentTime-s.st):(now-mulai)/1000+.35;const a=performance.now();lukis(c,Math.min(ayun(t,s.d),s.d));biaya=biaya*.9+(performance.now()-a)*.1}
 jeda=biaya>45?160:biaya>22?80:biaya>11?45:28;if(tenang||biaya>110)aktif=[]}
const diam=c=>lukis(c,SS[adegan(c.h)].d*.55);

// ---- teks ----
function kata(x,huruf){let em=false,q=false;const p=el('p');x.split(' ').forEach((w,i)=>{const s=el('span');let bersih='';for(const ch of w){if(ch=='*'){em=!em;if(em)s.dataset.e=1;continue}if(ch=='"'){q=!q;s.dataset.q=1;bersih+=q?'“':'”';continue}bersih+=ch}
  if(em||s.dataset.e||/\*/.test(w))s.classList.add('e');if(q||s.dataset.q)s.classList.add('q');
  if(huruf&&!i&&/^[A-Z]/.test(bersih)){const b=el('span','huruf');b.textContent=bersih[0];s.append(bersih.slice(1));p.append(b,s)}else{s.textContent=bersih;p.append(i?' ':'',s)}});return p}
function teks(h){const d=el('div','teks');d.h=h;SS[h].L.forEach((l,i)=>{const p=kata(l.x,h==1&&!i);p.dataset.i=i;d.append(p)});return d}

// ---- suara: memakai suara dari video cerita yang sama ----
const A=new Audio;A.preload='none';A.src=`../video/${NO}.mp4`;A.preservesPitch=true;let bunyi=false,tujuan=null;
const laju=()=>{const l=+simpan('laju');return[.5,.75,1,1.25].includes(l)?l:.75};
function bacakan(ya){bunyi=ya;$('suara').setAttribute('aria-pressed',ya);$('suara').lastElementChild.textContent=ya?'Berhenti':'Bacakan';if(!ya){A.pause();terang(null);mulai=performance.now()-ayun(Math.max(0,A.currentTime-(SS[hal]?.st||0)),SS[adegan(hal)].d)*1000;return}
 if(hal>N)pindah(0);if(hal==0&&GAYA!=3)pindah(1);loncat(hal||1)}
function loncat(h){if(!bunyi||h>N)return;const s=SS[h],ke=s.st+.25;tujuan=ke;A.defaultPlaybackRate=A.playbackRate=laju();const mainkan=()=>{A.currentTime=ke;tujuan=null};if(A.readyState>0)mainkan();else A.onloadedmetadata=mainkan;A.play().catch(()=>bacakan(false))}
A.onerror=()=>{if(bunyi){bacakan(false);$('suara').lastElementChild.textContent='Suara gagal'}};
A.onended=()=>{if(bunyi){bacakan(false);if(GAYA!=3)pindah(AKHIR)}};
function terang(d,i,j){for(const e of document.querySelectorAll('.kini'))e.classList.remove('kini');if(d){const p=d.querySelector(`p[data-i="${i}"]`);if(!p)return;const S=p.querySelectorAll('span:not(.huruf)');S[Math.min(j,S.length-1)]?.classList.add('kini')}}
let akhirTerang='';
function ikutiSuara(){if(tujuan!==null||sibuk)return;const t=A.currentTime;let h=hal||1;const s=SS[h];
 if(t>=s.st+s.d-.12){if(h<N){geser(h+1,true)}else{A.pause();bacakan(false);if(GAYA!=3)pindah(AKHIR)}return}
 const u=t-s.st,i=s.L.findLastIndex(l=>u>=l.t-.05);let k='';if(i>=0&&u<s.L[i].t+s.L[i].d+.1){const l=s.L[i],w=l.x.replace(/\*/g,'').split(' '),n=w.reduce((a,x)=>a+x.length+2,0);let q=(u-l.t)/l.d*n,j=0;while(j<w.length-1&&q>w[j].length+2)q-=w[j++].length+2;k=h+'/'+i+'/'+j}
 if(k!=akhirTerang){akhirTerang=k;if(!k)terang(null);else{const[a,b,c]=k.split('/');terang([...document.querySelectorAll('.teks')].find(d=>d.h==h&&!d.closest('.pergi')),b,+c)}}}
$('suara').onclick=()=>bacakan(!bunyi);

// ---- alat bersama ----
const UK=[1,1.18,.88];let uk=+simpan('hurufBaca')||0;const pasangHuruf=()=>document.documentElement.style.setProperty('--uk',UK[uk%3]);pasangHuruf();$('besar').onclick=()=>{uk=(uk+1)%3;simpan('hurufBaca',uk);pasangHuruf()};
$('jejak').append(...Array.from({length:AKHIR},()=>el('i')));
function tandai(){[...$('jejak').children].forEach((e,i)=>e.classList.toggle('lewat',i<hal));$('mundur').disabled=!hal;$('maju').disabled=hal==AKHIR}
const tbl=(t,f,k='kaca')=>{const b=el(typeof f=='string'?'a':'button','pil '+k);b.textContent=t;if(typeof f=='string')b.href=f;else b.onclick=e=>{e.stopPropagation();f()};return b};
const tombolSampul=()=>el('div','tombol',tbl('Baca sendiri',()=>geser(1),'utama'),tbl('Bacakan untukku',()=>bacakan(true)));
const tombolTamat=()=>el('div','tombol',tbl('Baca lagi',()=>geser(0),'utama'),tbl('Coba gaya lain','?no='+NO));
const isi=(t,x)=>{const e=el(t);e.textContent=x;return e};
const penulis=()=>isi('p',T.penulis),sumber=()=>{const p=el('p'),a=el('a');a.href=T.url;a.target='_blank';a.rel='noopener';a.textContent='Cerita aslinya di '+T.sumber;p.append(a);return p};
let pindah=()=>{},geser=()=>{};

if(GAYA==1){
 // satu lembar punya dua muka; di layar lebar muka belakangnya memuat gambar halaman berikutnya
 const bingkai=(h,y)=>{const c=kanvas(h,y);return[el('div','bingkai',c),c]};
 const sampul=()=>{const[b,c]=bingkai(0,.9),m=el('div','muka sampul',isi('h2',T.nama),b,penulis(),tombolSampul());m.c=c;return m};
 const tamat=()=>{const[b,c]=bingkai(AKHIR,.9),m=el('div','muka tamat',b,isi('h2','Tamat'),penulis(),sumber(),tombolTamat());m.c=c;return m};
 const nomor=h=>{const n=el('div','nomor');n.textContent=h;return n};
 const gambar=h=>{const c=kanvas(h,.93),g=el('div','gambar',c);return[g,c]};
 const muka=h=>{if(h==0)return sampul();if(h==AKHIR)return tamat();const m=el('div','muka');if(lebar()){m.append(el('div','isi',teks(h)),nomor(h));return m}const[g,c]=gambar(h);m.append(g,el('div','isi',teks(h)),nomor(h));m.c=c;return m};
 // sisi kiri pada layar lebar
 const kiri=h=>{const m=el('div','muka penuh');if(h>0&&h<AKHIR){const[g,c]=gambar(h);m.append(g);m.c=c}else if(h==AKHIR){m.append(el('div','isi'));}return m};
 const lembar=(h,blk)=>{const l=el('div','lembar'),d=muka(h),b=blk!=null&&lebar()&&blk>0?kiri(blk):el('div','muka');b.classList.add('balik');const s=el('div','bayang');d.append(s);l.append(d,b);l.d=d;l.b=b;l.s=s;return l};
 let L0,K0;
 const tumpuk=el('div');tumpuk.id='tumpuk';
 function susun(){const l=lembar(hal);const isian=[tumpuk];if(lebar()){if(hal>0){K0=el('div','kiri',kiri(hal));isian.push(K0)}P.classList.toggle('tutup',hal==0)}P.replaceChildren(...isian,l);L0=l;rapikan();siap();tandai()}
 function rapikan(){tumpuk.style.left=lebar()&&hal==0?'50%':''}
 const kanvasKini=()=>lebar()&&hal>0&&hal<=N?K0?.firstChild.c:L0.d.c;
 function siap(){const c=kanvasKini();if(c)nyalakan(c)}
 let B=null; // balikan yang sedang berlangsung: {arah,ke,atas,bawah,p}
 function siapkan(arah){const ke=hal+arah;if(ke<0||ke>AKHIR)return null;const w=lebar();const b={arah,ke,p:0};
  if(arah>0){b.bawah=lembar(ke);b.atas=lembar(hal,ke);L0.replaceWith(b.bawah,b.atas);if(L0.d.c&&b.atas.d.c){b.atas.d.c.replaceWith(L0.d.c);b.atas.d.c=L0.d.c}
   if(!b.bawah.d.c){}else diam(b.bawah.d.c);if(w&&b.atas.b.c)diam(b.atas.b.c);if(hal)tumpuk.style.left=''}
  else{b.bawah=lembar(hal);b.atas=lembar(ke,hal);L0.replaceWith(b.bawah,b.atas);if(L0.d.c&&b.bawah.d.c){b.bawah.d.c.replaceWith(L0.d.c);b.bawah.d.c=L0.d.c}
   if(b.atas.d.c)diam(b.atas.d.c);if(w){if(b.atas.b.c)diam(b.atas.b.c);if(K0&&ke>=0){const k=el('div','kiri',kiri(ke));if(ke==0)k.style.visibility='hidden';K0.before(k);if(k.firstChild.c)diam(k.firstChild.c);K0.remove();K0=k}}}
  b.atas.classList.add(arah>0?'pergi':'datang');b.bawah.classList.add(arah>0?'x':'pergi');taruh(b,0);return b}
 function taruh(b,p){b.p=p;const s=b.arah>0?p:1-p;b.atas.style.transform=`rotateY(${-180*s}deg)`;b.atas.style.zIndex=3;b.atas.s.style.opacity=Math.min(1,s*1.6);b.bawah.s.style.opacity=Math.max(0,.55*(1-s*1.3));}
 function selesai(b,jadi){B=null;sibuk=false;if(jadi)hal=b.ke;susun();if(jadi&&!b.halus)loncat(hal)}
 function jalan(b,ke,lama){sibuk=true;const p0=b.p,t0=performance.now();(function f(n){const u=Math.min(1,(n-t0)/lama),e=u<.5?2*u*u:1-(2-2*u)**2/2;taruh(b,p0+(ke-p0)*e);if(u<1)requestAnimationFrame(f);else selesai(b,ke==1)})(t0)}
 geser=(h,halus)=>{if(sibuk||B||h==hal)return;if(Math.abs(h-hal)>1||tenang){hal=h;susun();if(!halus)loncat(h);return}const b=siapkan(h-hal);if(!b)return;b.halus=halus;B=b;jalan(b,1,halus?620:720)};
 pindah=h=>{if(h!=hal){B=null;sibuk=false;hal=h;susun()}};
 let x0=null,y0,pakai=false;
 P.onpointerdown=e=>{if(sibuk||e.target.closest('button,a'))return;x0=e.clientX;y0=e.clientY;pakai=false};
 addEventListener('pointermove',e=>{if(x0===null||sibuk)return;const dx=e.clientX-x0;if(!B){if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(e.clientY-y0))return;B=siapkan(dx<0?1:-1);if(!B){x0=null;return}pakai=true}const p=Math.max(0,Math.min(.98,-dx*B.arah/(P.clientWidth*(lebar()?.9:1.05))));taruh(B,p)});
 const lepas=e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(B&&!sibuk)return jalan(B,B.p>.18?1:0,360);if(!pakai&&e.type=='pointerup'&&Math.abs(dx)<8){const r=P.getBoundingClientRect(),q=(e.clientX-r.left)/r.width;if(q>.6)geser(Math.min(AKHIR,hal+1));else if(q<.3)geser(Math.max(0,hal-1))}};addEventListener('pointerup',lepas);addEventListener('pointercancel',lepas);
 let lw=lebar(),ju;addEventListener('resize',()=>{clearTimeout(ju);ju=setTimeout(()=>{if(!B)susun()},150)});susun()}

if(GAYA==2){
 const layar=h=>{const l=el('section','layar'),kb=el('div','kabut'),k0=kanvas(h,1),c=kanvas(h,0);kb.append(k0);l.append(kb,el('div','lukis',c));l.c=c;l.k0=k0;
  const k=el('div','kartu');if(h==0){k.classList.add('tengah');k.append(isi('h2',T.nama),penulis(),tombolSampul())}else if(h==AKHIR){k.classList.add('tengah');k.append(isi('h2','Tamat'),penulis(),sumber(),tombolTamat())}else k.append(teks(h));l.append(k);l.k=k;return l};
 let L0;const kabur=l=>{l.k0.width=54;l.k0.height=96;l.k0.lebar=54;diam(l.k0);/* gambar dinaikkan supaya tokohnya tidak tertutup papan teks */const g=l.querySelector('.lukis');if(!lebar())g.style.top=Math.min(0,l.k.offsetTop+34-g.offsetHeight)+'px'};
 function susun(){L0=layar(hal);P.replaceChildren(L0);kabur(L0);nyalakan(L0.c);tandai()}
 let B=null;
 function siapkan(arah){const ke=hal+arah;if(ke<0||ke>AKHIR)return null;const l=layar(ke);P.append(l);kabur(l);lukis(l.c,.4);L0.classList.add('pergi');const b={arah,ke,baru:l};taruh(b,0);return b}
 function taruh(b,p){b.p=p;const w=P.clientWidth*b.arah;b.baru.style.transform=`translateX(${w*(1-p)}px)`;b.baru.c.style.transform=`translateX(${-w*.45*(1-p)}px)`;L0.style.transform=`translateX(${-w*.35*p}px)`;L0.style.filter=`brightness(${1-.45*p})`;b.baru.k.style.opacity=Math.max(0,p*2-1)}
 function selesai(b,jadi){B=null;sibuk=false;if(jadi){L0.remove();L0=b.baru;hal=b.ke;for(const e of[L0,L0.c,L0.k])e.style.cssText='';nyalakan(L0.c);tandai();if(!b.halus)loncat(hal)}else{b.baru.remove();L0.classList.remove('pergi');L0.style.cssText=''}}
 function jalan(b,ke,lama){sibuk=true;const p0=b.p,t0=performance.now();(function f(n){const u=Math.min(1,(n-t0)/lama),e=1-(1-u)**3;taruh(b,p0+(ke-p0)*e);if(u<1)requestAnimationFrame(f);else selesai(b,ke==1)})(t0)}
 geser=(h,halus)=>{if(sibuk||B||h==hal)return;if(Math.abs(h-hal)>1||tenang){hal=h;susun();if(!halus)loncat(h);return}B=siapkan(h-hal);if(!B)return;B.halus=halus;jalan(B,1,520)};pindah=h=>{if(h!=hal){B=null;sibuk=false;hal=h;susun()}};
 let x0=null,y0;P.onpointerdown=e=>{if(sibuk||e.target.closest('button,a'))return;x0=e.clientX;y0=e.clientY};
 addEventListener('pointermove',e=>{if(x0===null||sibuk)return;const dx=e.clientX-x0;if(!B){if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(e.clientY-y0))return;B=siapkan(dx<0?1:-1);if(!B){x0=null;return}}taruh(B,Math.max(0,Math.min(1,-dx*B.arah/P.clientWidth)))});
 const lepas=e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(B&&!sibuk)return jalan(B,B.p>.18?1:0,300);if(e.type=='pointerup'&&Math.abs(dx)<8){const q=e.clientX/innerWidth;if(q>.6)geser(Math.min(AKHIR,hal+1));else if(q<.3)geser(Math.max(0,hal-1))}};addEventListener('pointerup',lepas);addEventListener('pointercancel',lepas);
 let ju;addEventListener('resize',()=>{clearTimeout(ju);ju=setTimeout(()=>{if(!B)susun()},150)});susun()}

if(GAYA==3){
 const G=el('div');G.id='gulung';const lk=(h,y=.93)=>{const c=kanvas(h,y),d=el('div','lukis',c);return[d,c]},K=[];
 const pecah=l=>{const R=[];let i=0;for(const b of l.x.split(/("[^"]*")/)){const v=b.trim();if(v&&!/^[.,!?]+$/.test(v))R.push([v[0]=='"',v])}return R};
 {const[d,c]=lk(0);const a=el('article','panel judul',d,isi('h2',T.nama),penulis(),el('div','tombol',tbl('Baca ke bawah',()=>ke(1),'utama'),tbl('Bacakan untukku',()=>bacakan(true))));a.h=0;a.c=c;K.push(a)}
 let sisi=0;
 for(let h=1;h<=N;h++){const[d,c]=lk(h),a=el('article','panel');a.h=h;a.c=c;const bag=[];SS[h].L.forEach((l,i)=>pecah(l).forEach(([q,v],j)=>bag.push([q,v,i])));let atas=null,bawah=[];
  bag.forEach(([q,v,i],n)=>{const p=kata(q?v.slice(1,-1):v);p.dataset.i=i;const t=el('div','teks',p);t.h=h;if(!n&&!q){atas=el('div','narasi',t)}else if(q)bawah.push(el('div','balon'+(sisi++%2?' kanan':''),t));else bawah.push(el('div','narasi bawah',t))});
  if(atas)a.append(atas);a.append(d,...bawah);K.push(a)}
 {const a=el('article','panel judul',isi('h2','Tamat'),penulis(),sumber(),el('div','tombol',tbl('Baca lagi',()=>ke(0),'utama'),tbl('Coba gaya lain','?no='+NO)));a.h=AKHIR;K.push(a)}
 G.append(...K);P.append(G);const ke=h=>K[h].scrollIntoView({behavior:tenang?'auto':'smooth',block:h?'center':'start'});
 // terang() mencari kata lewat data-i; satu kalimat bisa terbagi ke beberapa balon, jadi dicari berurutan
 terang=(d,i,j)=>{for(const e of document.querySelectorAll('.kini'))e.classList.remove('kini');if(d===null)return;const S=[...K[hal].querySelectorAll(`p[data-i="${i}"] span`)];S[Math.min(j,S.length-1)]?.classList.add('kini')};
 const io=new IntersectionObserver(E=>{for(const e of E){const a=e.target;a.tampak=e.intersectionRatio;if(a.c&&e.isIntersecting&&!a.sudah){a.sudah=true;diam(a.c)}}if(!bunyi){const m=K.reduce((x,y)=>(y.tampak||0)>(x.tampak||0)+.05?y:x);if(m.h!=hal||!aktif.length){hal=m.h;if(m.c)nyalakan(m.c);tandai()}}},{root:P,threshold:[0,.2,.4,.6,.8,1]});K.forEach(a=>io.observe(a));
 geser=(h)=>{hal=h;ke(h);if(K[h].c)nyalakan(K[h].c);tandai()};pindah=geser;const asli=bacakan;$('suara').onclick=()=>{asli(!bunyi);if(bunyi){if(!hal||hal>N)hal=1;geser(hal);loncat(hal)}};
 K[0].querySelector('.kaca').onclick=()=>$('suara').click();tandai()}

$('maju').onclick=()=>geser(Math.min(AKHIR,hal+1));$('mundur').onclick=()=>geser(Math.max(0,hal-1));
addEventListener('keydown',e=>{if(e.key=='ArrowRight'||e.key=='PageDown'){e.preventDefault();geser(Math.min(AKHIR,hal+1))}else if(e.key=='ArrowLeft'||e.key=='PageUp'){e.preventDefault();geser(Math.max(0,hal-1))}else if(e.key=='Escape')location.href=$('pulang').href});
document.fonts?.load('700 20px Averia');requestAnimationFrame(putaran)}
}
