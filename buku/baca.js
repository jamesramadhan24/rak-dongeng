// mode baca: tiap adegan cerita jadi satu halaman buku, gambarnya dilukis langsung dari mesin animasi videonya
(()=>{'use strict';const NO=noBuku; // dibungkus supaya namanya tidak bentrok dengan nama di berkas cerita
const $=i=>document.getElementById(i),tenang=matchMedia('(prefers-reduced-motion:reduce)').matches,lebar=()=>matchMedia('(min-aspect-ratio:1/1)').matches;
const el=(t,k,...a)=>{const e=document.createElement(t);if(k)e.className=k;e.append(...a);return e};
const simpan=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
// daftar buku situs, untuk nama, rak, dan saran buku berikutnya
const RAKKU=typeof CERITA=='undefined'?[]:(NO>200?ISLAMI:CERITA).filter(b=>b[3]),SITUS=NO>200?'../#islami':'../#anak';
if(typeof SC=='undefined'||!window.T)location.replace('../');
else{
const SS=T.S,N=SS.length-1,AKHIR=N+1,FX=.6; // halaman 0 sampul, 1..N adegan, AKHIR tamat
if(NO>200)document.documentElement.classList.add('islami');document.title=T.nama+' · Rak Dongeng';
$('baca').hidden=false;$('nama').textContent=T.nama;$('pulang').href=SITUS;
// kembali ke rak di posisi semula kalau datang dari sana
$('pulang').onclick=e=>{if(document.referrer.startsWith(location.origin)&&!document.referrer.includes('/buku/')&&history.length>1){e.preventDefault();history.back()}};
{let b=[];try{b=JSON.parse(simpan('baru')||'[]')}catch{}simpan('baru',JSON.stringify([NO,...b.filter(n=>n!=NO)].slice(0,12)))}
const P=$('panggung');let hal=0,sibuk=false;

// ---- lukisan adegan ----
// tiap kanvas mengingat adegan dan bagian gambar yang dipakai; hanya kanvas aktif yang bergerak
const adegan=h=>h>N?N:h;
function kanvas(h,y0=0,tinggi=1920){const c=el('canvas');c.h=h;c.y0=y0;c.t=tinggi;c.u0=null;return c}
function ukur(c){const r=c.getBoundingClientRect(),w=c.clientWidth||r.width,h=c.clientHeight||r.height;if(!w||!h)return;const k=Math.min(2,devicePixelRatio||1),W=Math.min(900,Math.round(w*k));c.width=W;c.height=Math.round(W*h/w)}
function lukis(c,u){if(!c.lebar){ukur(c);c.lebar=c.width}if(!c.width)return;const s=SS[adegan(c.h)],x=c.getContext('2d'),k=Math.max(c.width/1080,c.height/1920),dx=(c.width-1080*k)/2,sisa=c.height-1920*k,f=c.y0;
 x.setTransform(k,0,0,k,dx,sisa*f);x.dasar=x.getTransform();x.save();try{SC[s.id](x,u,s.d+FX,s.L)}catch(e){if(!c.rusak)console.warn('Gambar',s.id,e.message);c.rusak=true}finally{x.restore()}}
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
function bacakan(ya){bunyi=ya;jagaLayar(ya);if(ya&&A.error)A.load();$('suara').setAttribute('aria-pressed',ya);$('suara').lastElementChild.textContent=ya?'Berhenti':'Bacakan';if(!ya){A.pause();terang(null);mulai=performance.now()-ayun(Math.max(0,A.currentTime-(SS[hal]?.st||0)),SS[adegan(hal)].d)*1000;return}
 if(hal>N)pindah(0);if(hal==0)pindah(1);loncat(hal||1)}
function loncat(h){if(!bunyi||h>N)return;const s=SS[h],ke=s.st+.25;tujuan=ke;A.defaultPlaybackRate=A.playbackRate=laju();const mainkan=()=>{A.currentTime=ke;tujuan=null};if(A.readyState>0)mainkan();else A.onloadedmetadata=mainkan;A.play().catch(()=>{bacakan(false);if(A.error)gagalSuara()})}
const gagalSuara=()=>{$('suara').lastElementChild.textContent='Suara gagal, coba lagi'};
A.onerror=()=>{if(bunyi)bacakan(false);gagalSuara()};
// layar HP jangan mati sendiri selama dibacakan
let nyala=null;const jagaLayar=async ya=>{try{if(ya&&!nyala){nyala=await navigator.wakeLock?.request('screen');nyala?.addEventListener('release',()=>nyala=null);if(!bunyi)nyala?.release()}else if(!ya)await nyala?.release()}catch{nyala=null}};document.addEventListener('visibilitychange',()=>{if(!document.hidden&&bunyi)jagaLayar(true)});
A.onended=()=>{if(bunyi){bacakan(false);pindah(AKHIR)}};
function terang(d,i,j){for(const e of document.querySelectorAll('.kini'))e.classList.remove('kini');if(d){const p=d.querySelector(`p[data-i="${i}"]`);if(!p)return;const S=p.querySelectorAll('span:not(.huruf)');S[Math.min(j,S.length-1)]?.classList.add('kini')}}
let akhirTerang='';
function ikutiSuara(){if(tujuan!==null||sibuk)return;const t=A.currentTime;let h=hal||1;const s=SS[h];
 if(t>=s.st+s.d-.12){if(h<N){geser(h+1,true)}else{A.pause();bacakan(false);pindah(AKHIR)}return}
 const u=t-s.st,i=s.L.findLastIndex(l=>u>=l.t-.05);let k='';if(i>=0&&u<s.L[i].t+s.L[i].d+.1){const l=s.L[i],w=l.x.replace(/\*/g,'').split(' '),n=w.reduce((a,x)=>a+x.length+2,0);let q=(u-l.t)/l.d*n,j=0;while(j<w.length-1&&q>w[j].length+2)q-=w[j++].length+2;k=h+'/'+i+'/'+j}
 if(k!=akhirTerang){akhirTerang=k;if(!k)terang(null);else{const[a,b,c]=k.split('/');terang([...document.querySelectorAll('.teks')].find(d=>d.h==h&&!d.closest('.pergi')),b,+c)}}}
$('suara').onclick=()=>bacakan(!bunyi);

// ---- alat bersama ----
const UK=[1,1.18,.88];let uk=+simpan('hurufBaca')||0;const pasangHuruf=()=>document.documentElement.style.setProperty('--uk',UK[uk%3]);pasangHuruf();$('besar').onclick=()=>{uk=(uk+1)%3;simpan('hurufBaca',uk);pasangHuruf();dispatchEvent(new Event('gambar'))};
$('jejak').append(...Array.from({length:AKHIR},()=>el('i')));
function tandai(){[...$('jejak').children].forEach((e,i)=>e.classList.toggle('lewat',i<hal));$('mundur').disabled=!hal;$('maju').disabled=hal==AKHIR}
const tbl=(t,f,k='kaca')=>{const b=el(typeof f=='string'?'a':'button','pil '+k);b.textContent=t;if(typeof f=='string')b.href=f;else b.onclick=e=>{e.stopPropagation();f()};return b};
const tombolSampul=()=>el('div','tombol',tbl('Baca sendiri',()=>geser(1),'utama'),tbl('Bacakan untukku',()=>bacakan(true)));
const isi=(t,x)=>{const e=el(t);e.textContent=x;return e};
// buku berikutnya dari rak yang sama
const lain=(()=>{const i=RAKKU.findIndex(b=>b[0]==NO);if(i<0)return null;const r=RAKKU.filter(b=>b[5]==RAKKU[i][5]);return r[(r.findIndex(b=>b[0]==NO)+1)%r.length]})();
const lanjut=lain&&lain[0]!=NO&&(()=>{const a=el('a','pil utama lanjut'),i=new Image(56,56);i.src=NO>200?`../islami/${lain[2]}.svg`:`../logo/${lain[2]}.webp`;i.alt='';const t=el('span');t.append(isi('small','Buku berikutnya'),isi('b',lain[1]));a.append(i,t);a.href='?no='+lain[0];a.onclick=e=>{e.preventDefault();location.replace(a.href)};return a})();
const tonton=()=>{const a=tbl('Tonton videonya','../#cerita-'+NO);a.onclick=e=>{e.preventDefault();location.replace(a.href)};return a};
const tombolTamat=()=>el('div','tombol',...(lanjut?[lanjut]:[]),tbl('Baca lagi',()=>geser(0)),tonton());
const penulis=()=>isi('p',T.penulis),sumber=()=>{const p=el('p'),a=el('a');a.href=T.url;a.target='_blank';a.rel='noopener';a.textContent='Cerita aslinya di '+T.sumber;p.append(a);return p};
let pindah=()=>{},geser=()=>{};

// ---- halaman ----
{
 const layar=h=>{const l=el('section','layar'),kb=el('div','kabut'),k0=kanvas(h,1),c=kanvas(h,0);kb.append(k0);l.append(kb,el('div','lukis',c));l.c=c;l.k0=k0;
  const k=el('div','kartu');if(h==0){k.classList.add('tengah');k.append(isi('h2',T.nama),penulis(),tombolSampul())}else if(h==AKHIR){k.classList.add('tengah');k.append(isi('h2','Tamat'),penulis(),sumber(),tombolTamat())}else k.append(teks(h));l.append(k);l.k=k;return l};
 let L0;const kabur=l=>{l.k0.width=54;l.k0.height=96;l.k0.lebar=54;diam(l.k0);/* gambar dinaikkan supaya tokohnya tidak tertutup papan teks */const g=l.querySelector('.lukis');/* teks panjang di layar kecil: hurufnya dikecilkan sedikit supaya gambarnya tetap terlihat */for(const m of[1,.92,.84,.78]){l.k.style.setProperty('--muat',m);if(lebar()||l.k.offsetTop>P.clientHeight*.44)break}if(!lebar())g.style.top=Math.min(0,l.k.offsetTop+34-g.offsetHeight)+'px'};
 function susun(){L0=layar(hal);P.replaceChildren(L0);kabur(L0);nyalakan(L0.c);tandai()}
 let B=null;
 function siapkan(arah){const ke=hal+arah;if(ke<0||ke>AKHIR)return null;const l=layar(ke);P.append(l);kabur(l);lukis(l.c,.4);L0.classList.add('pergi');const b={arah,ke,baru:l};taruh(b,0);return b}
 function taruh(b,p){b.p=p;const w=P.clientWidth*b.arah;b.baru.style.transform=`translateX(${w*(1-p)}px)`;b.baru.c.style.transform=`translateX(${-w*.45*(1-p)}px)`;L0.style.transform=`translateX(${-w*.35*p}px)`;L0.style.filter=`brightness(${1-.45*p})`;b.baru.k.style.opacity=Math.max(0,p*2-1)}
 function selesai(b,jadi){B=null;sibuk=false;if(jadi){L0.remove();L0=b.baru;hal=b.ke;L0.style.cssText=L0.c.style.cssText='';L0.k.style.opacity='';nyalakan(L0.c);tandai();if(!b.halus)loncat(hal)}else{b.baru.remove();L0.classList.remove('pergi');L0.style.cssText=''}}
 function jalan(b,ke,lama){sibuk=true;const p0=b.p,t0=performance.now();(function f(n){const u=Math.min(1,(n-t0)/lama),e=1-(1-u)**3;taruh(b,p0+(ke-p0)*e);if(u<1)requestAnimationFrame(f);else selesai(b,ke==1)})(t0)}
 geser=(h,halus)=>{if(sibuk||B||h==hal)return;if(Math.abs(h-hal)>1||tenang){hal=h;susun();if(!halus)loncat(h);return}B=siapkan(h-hal);if(!B)return;B.halus=halus;jalan(B,1,520)};pindah=h=>{if(h!=hal){B=null;sibuk=false;hal=h;susun()}};
 let x0=null,y0;P.onpointerdown=e=>{if(sibuk||e.target.closest('button,a'))return;x0=e.clientX;y0=e.clientY};
 addEventListener('pointermove',e=>{if(x0===null||sibuk)return;const dx=e.clientX-x0;if(!B){if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(e.clientY-y0))return;B=siapkan(dx<0?1:-1);if(!B){x0=null;return}}taruh(B,Math.max(0,Math.min(1,-dx*B.arah/P.clientWidth)))});
 const lepas=e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(B&&!sibuk)return jalan(B,B.p>.18?1:0,300);if(e.type=='pointerup'&&Math.abs(dx)<8){const q=e.clientX/innerWidth;if(q>.6)geser(Math.min(AKHIR,hal+1));else if(q<.3)geser(Math.max(0,hal-1))}};addEventListener('pointerup',lepas);addEventListener('pointercancel',lepas);
 addEventListener('gambar',()=>{if(!B&&L0)kabur(L0)}); // buku bergambar jadi: gambar baru selesai diambil
 let ju;addEventListener('resize',()=>{clearTimeout(ju);ju=setTimeout(()=>{if(!B)susun()},150)});susun()}

$('maju').onclick=()=>geser(Math.min(AKHIR,hal+1));$('mundur').onclick=()=>geser(Math.max(0,hal-1));
addEventListener('keydown',e=>{if(e.key=='ArrowRight'||e.key=='PageDown'){e.preventDefault();geser(Math.min(AKHIR,hal+1))}else if(e.key=='ArrowLeft'||e.key=='PageUp'){e.preventDefault();geser(Math.max(0,hal-1))}else if(e.key=='Escape')$('pulang').click()});
document.fonts?.load('700 20px Averia');requestAnimationFrame(putaran)}
})();
