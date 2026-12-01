const pages=[['./index.html','Home','/'],['./about.html','About','/about'],['./services.html','Services','/services'],['./faqs.html','FAQs','/faqs'],['./contact.html','Contact','/contact']];
const cur='/'+(location.pathname.split('/').filter(Boolean).pop()||'').replace(/\.html$/,'').replace(/^index$/,'');
const logo=(c='')=>`<a class="brand ${c}" href="./index.html"><img src="images/logo.webp" width="292" height="160" alt="Interlock Garden"></a>`;
const ic={
pin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
tel:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
mail:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="M22 6l-10 7L2 6"/></svg>',
fb:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
ig:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg>',
wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>'};
const mnAr='<svg class="mn-ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
document.getElementById('hdr').innerHTML=`<div class="top"><div class="wrap"><span class="tl"><span class="ti">${ic.pin}Riyadh, Saudi Arabia</span><span class="ti">${ic.clock}Sat–Thu, 8am–6pm<b class="st" id="st"><i></i><span></span></b></span></span><span class="tr"><a href="tel:+923276404915">${ic.tel}+92 3276404915</a><a href="mailto:info@interlockgarden.com">${ic.mail}info@interlockgarden.com</a><span class="soc"><a href="#" aria-label="Facebook">${ic.fb}</a><a href="#" aria-label="Instagram">${ic.ig}</a><a href="https://wa.me/923276404915" target="_blank" rel="noopener" aria-label="WhatsApp">${ic.wa}</a></span></span></div></div>
<header id="hd"><div class="wrap">${logo()}
<nav id="nv" aria-label="Main menu"><span class="pill" id="pill"></span><div class="mn-hd"><a class="mn-lg" href="./index.html" aria-label="Interlock Garden home"><img src="images/logo.webp" width="292" height="160" alt="Interlock Garden"></a><button type="button" class="mn-x" id="mnx" aria-label="Close menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><p class="mn-lb">Menu</p>${pages.map((p,i)=>`<a href="${p[0]}" style="--i:${i}" class="${cur==p[2]?'on':''}"${cur==p[2]?' aria-current="page"':''}><span class="mn-n">0${i+1}</span><span class="mn-t">${p[1]}</span>${mnAr}</a>`).join('')}<div class="mn-ct"><p class="mn-lb">Get in touch</p><a class="mn-call" href="tel:+923276404915"><span class="mn-ci">${ic.tel}</span><div><small>Call us now</small><b>+92 3276404915</b></div></a><div class="mn-two"><a class="mn-wa" href="https://wa.me/923276404915" target="_blank" rel="noopener">${ic.wa}WhatsApp</a><a class="mn-em" href="mailto:info@interlockgarden.com">${ic.mail}Email</a></div><a class="btn mn-q" href="./contact.html">Get a Free Quote${mnAr}</a></div><div class="mn-ft"><span>${ic.clock}Sat–Thu, 8am–6pm</span><span>${ic.pin}Riyadh, Saudi Arabia</span></div></nav><div class="scrim" id="scrim"></div>
<div class="hr"><a class="call" style="--i:5" href="tel:+923276404915"><span>${ic.tel}</span><div><small>Call us now</small><b>+92 3276404915</b></div></a><a class="btn" style="--i:6" href="./contact.html">Free Quote</a><button class="burger" id="bg" aria-label="Open menu" aria-expanded="false" aria-controls="nv"><i></i><i></i><i></i></button></div>
<div class="lay" aria-hidden="true"><i id="prog"></i></div></div></header>
<a class="fab fab-call" href="tel:+923276404915" aria-label="Call us"><svg viewBox="0 0 24 24" aria-hidden="true">${ic.tel.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")}</svg></a><a class="fab fab-wa" href="https://wa.me/923276404915" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true">${ic.wa.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")}</svg></a>`;
document.getElementById('ftr').innerHTML=`<footer class="ft" aria-label="Site footer"><div class="ft-w">
<div class="ft-g">
<div class="ft-c">${logo('wb')}<p class="ft-ab">Interlock paving, garden design, patio building and tile repair for homes in Riyadh and across Saudi Arabia.</p>
<ul class="ft-pt"><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.5l-6 3.4 1.3-6.7-5-4.7 6.8-.8z"/></svg>10+ Years of Field Experience</li><li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>Saudi Arabia Coverage</li></ul></div>
<div class="ft-c"><h3 class="ft-h">Company</h3><ul class="ft-l">${pages.map(p=>`<li><a href="${p[0]}">${p[1]}</a></li>`).join('')}<li><a href="./index.html#projects">Projects</a></li><li><a href="./index.html#reviews">Reviews</a></li></ul></div>
<div class="ft-c"><h3 class="ft-h">Services</h3><ul class="ft-l"><li><a href="./services.html#driveway">Driveway Construction</a></li><li><a href="./services.html#garden">Garden Design</a></li><li><a href="./services.html#patio">Patio Building</a></li><li><a href="./services.html#tile-repair">Tile Repair</a></li></ul></div>
<div class="ft-c"><h3 class="ft-h">Get in touch</h3><address class="ft-ad"><p>${ic.pin}<span>Riyadh, Saudi Arabia</span></p><p>${ic.tel}<a href="tel:+923276404915">+92 3276404915</a></p><p>${ic.mail}<a href="mailto:info@interlockgarden.com">info@interlockgarden.com</a></p><p>${ic.clock}<span>Sat&ndash;Thu, 8am&ndash;6pm</span></p></address></div>
</div>
<div class="ft-bt"><p>&copy; ${new Date().getFullYear()} Interlock Garden. All rights reserved.</p></div></div>
<button type="button" class="ft-up" id="ftup" aria-label="Back to top"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button></footer>`;

/* header behaviour */
const hd=document.getElementById('hd'),prog=document.getElementById('prog'),nv=document.getElementById('nv'),bg=document.getElementById('bg'),pill=document.getElementById('pill');
const onScroll=()=>{const m=document.body.scrollHeight-innerHeight;hd.classList.toggle('sm',scrollY>60);prog.style.width=(m>0?Math.min(100,scrollY/m*100):0)+'%'};
addEventListener('scroll',onScroll,{passive:true});onScroll();
// sliding highlight behind the nav links (desktop)
const links=[...nv.querySelectorAll(':scope > a')],act=links.find(a=>a.classList.contains('on'));
const slide=a=>{if(!a){pill.style.opacity=0;return}pill.style.opacity=1;pill.style.width=a.offsetWidth+'px';pill.style.transform='translateX('+a.offsetLeft+'px)'};
slide(act);requestAnimationFrame(()=>requestAnimationFrame(()=>pill.classList.add('rd')));
if(document.fonts)document.fonts.ready.then(()=>slide(act));
links.forEach(a=>{a.addEventListener('mouseenter',()=>slide(a));a.addEventListener('focus',()=>slide(a))});
nv.addEventListener('mouseleave',()=>slide(act));nv.addEventListener('focusout',()=>slide(act));
addEventListener('resize',()=>{slide(act);if(innerWidth>860)setMenu(false)});
// mobile menu (slide-in drawer)
const mnx=document.getElementById('mnx'),scrim=document.getElementById('scrim');
function setMenu(o){const was=nv.classList.contains('open');if(o===was)return;
 nv.classList.toggle('open',o);bg.classList.toggle('x',o);document.documentElement.classList.toggle('mn-lock',o);
 bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');
 if(o)mnx.focus({preventScroll:true});else bg.focus({preventScroll:true})}
bg.addEventListener('click',()=>setMenu(!nv.classList.contains('open')));
mnx.addEventListener('click',()=>setMenu(false));
scrim.addEventListener('click',()=>setMenu(false));
nv.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{if(!nv.classList.contains('open'))return;
 if(e.key==='Escape'){setMenu(false);return}
 if(e.key==='Tab'){const f=[...nv.querySelectorAll('a[href],button')].filter(x=>x.getClientRects().length);if(!f.length)return;
  const first=f[0],last=f[f.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
// swipe right to close
let tx=0,ty=0,dx=0,drag=false;
nv.addEventListener('touchstart',e=>{if(!nv.classList.contains('open'))return;tx=e.touches[0].clientX;ty=e.touches[0].clientY;dx=0;drag=true},{passive:true});
nv.addEventListener('touchmove',e=>{if(!drag)return;const x=e.touches[0].clientX-tx,y=e.touches[0].clientY-ty;
 if(Math.abs(y)>Math.abs(x)&&dx===0)return;dx=Math.max(0,x);if(dx>6){nv.style.transition='none';nv.style.transform='translateX('+dx+'px)'}},{passive:true});
nv.addEventListener('touchend',()=>{if(!drag)return;drag=false;const d=dx;dx=0;nv.style.transition='';nv.style.transform='';if(d>90)setMenu(false)});
// "Open now" badge, Saudi Arabia time (Sat–Thu 8am–6pm)
(()=>{const el=document.getElementById('st');if(!el)return;try{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Riyadh',weekday:'short',hour:'numeric',hour12:false}).formatToParts(new Date()).map(x=>[x.type,x.value]));const h=+p.hour%24,o=p.weekday!=='Fri'&&h>=8&&h<18;el.className='st '+(o?'o':'c');el.lastChild.textContent=o?'Open now':'Closed now'}catch(e){}})();


const f=document.getElementById('cf');
if(f)f.addEventListener('submit',e=>{e.preventDefault();f.reset();document.getElementById('ok').style.display='block'});
const r=document.getElementById('rng');
if(r)r.addEventListener('input',()=>r.parentNode.style.setProperty('--p',r.value+'%'));

const abs=document.getElementById('about');
if(abs){const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const count=()=>{if(reduce)return;abs.querySelectorAll('[data-n]').forEach(el=>{const n=+el.dataset.n,t0=performance.now()+700,d=1700;const tick=t=>{const k=Math.min(1,Math.max(0,(t-t0)/d)),e=1-Math.pow(1-k,3);el.textContent=Math.round(n*e)+'+';if(k<1)requestAnimationFrame(tick)};el.textContent='0+';requestAnimationFrame(tick)})};
const go=()=>{abs.classList.remove('pre');count()};
if('IntersectionObserver' in window){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.2}).observe(abs)}else go();
const v=document.getElementById('abv');
if(v&&!reduce&&matchMedia('(pointer:fine)').matches){let raf;v.addEventListener('mousemove',e=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const r=v.getBoundingClientRect();v.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*2);v.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*2)})});v.addEventListener('mouseleave',()=>{v.style.setProperty('--mx',0);v.style.setProperty('--my',0)})}}

/* Our Services: expanding panels, autoplay with progress bar, keyboard nav */
(()=>{const sv=document.getElementById('services'),row=document.getElementById('svr');if(!sv||!row)return;
const ps=[...row.querySelectorAll('.sv-p')],reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let user=false;
const open=p=>{ps.forEach(x=>{const on=x===p;x.classList.toggle('on',on);x.querySelector('.sv-hd').setAttribute('aria-expanded',on)})};
const stop=()=>{user=true;sv.classList.add('u')};
const next=()=>{if(user||document.hidden)return;const i=ps.findIndex(x=>x.classList.contains('on'));open(ps[(i+1)%ps.length])};
ps.forEach((p,i)=>{const hd=p.querySelector('.sv-hd');
 hd.addEventListener('click',()=>{stop();open(p)});
 hd.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!k)return;e.preventDefault();stop();const n=ps[(i+k+ps.length)%ps.length];open(n);n.querySelector('.sv-hd').focus()});
 p.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover) and (min-width:901px)').matches){stop();open(p)}});
 p.addEventListener('mousemove',e=>{const r=p.getBoundingClientRect();p.style.setProperty('--px',(e.clientX-r.left)+'px');p.style.setProperty('--py',(e.clientY-r.top)+'px')});
 p.addEventListener('focusin',()=>{if(!p.classList.contains('on')){stop();open(p)}});
});
// the progress bar's end triggers the next panel
row.addEventListener('animationend',e=>{if(e.target.matches('.sv-bar i')&&!reduce)next()});
const go=()=>sv.classList.remove('pre');
if('IntersectionObserver' in window){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.2}).observe(sv)}else go();
})();

/* Why Choose Us: stage reveal, counters, 3D tilt, cursor glow, particles */
(()=>{const s=document.getElementById('why-us');if(!s)return;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
// cursor glow + 3D tilt on the stat cards
s.querySelectorAll('.wc-c,.wc-f').forEach(t=>{
 t.addEventListener('mousemove',e=>{const r=t.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;t.style.setProperty('--px',x+'px');t.style.setProperty('--py',y+'px');
  if(fine&&!reduce&&t.classList.contains('wc-c')){t.style.setProperty('--ry',((x/r.width-.5)*10).toFixed(2)+'deg');t.style.setProperty('--rx',((.5-y/r.height)*10).toFixed(2)+'deg')}});
 t.addEventListener('mouseleave',()=>{t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')})});
// image frame parallax
const fr=document.getElementById('wcf');
if(fr&&fine&&!reduce){fr.addEventListener('mousemove',e=>{const r=fr.getBoundingClientRect();fr.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*2);fr.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*2)});
 fr.addEventListener('mouseleave',()=>{fr.style.setProperty('--mx',0);fr.style.setProperty('--my',0)})}
// counters
const count=()=>{if(reduce)return;s.querySelectorAll('[data-n]').forEach(el=>{const n=+el.dataset.n,d=+(el.dataset.d||0),suf=el.dataset.s!==undefined?el.dataset.s:'+',t0=performance.now()+700,dur=2000;
 const tick=t=>{const k=Math.min(1,Math.max(0,(t-t0)/dur)),e=1-Math.pow(1-k,3);el.textContent=(n*e).toFixed(d)+suf;if(k<1)requestAnimationFrame(tick)};el.textContent=(0).toFixed(d)+suf;requestAnimationFrame(tick)})};
// gold dust particles
const cv=document.getElementById('wcv');let run=false;
if(cv&&!reduce){const c=cv.getContext('2d');let W,H,P=[];const dpr=Math.min(2,devicePixelRatio||1);
 const size=()=>{W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0);const n=Math.round(Math.min(60,W/24));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.2+.6,v:Math.random()*.35+.12,p:Math.random()*6.3,l:Math.random()<.25}))};
 const draw=()=>{if(!run)return;c.clearRect(0,0,W,H);for(const q of P){q.y-=q.v;q.p+=.02;q.x+=Math.sin(q.p)*.25;if(q.y<-6){q.y=H+6;q.x=Math.random()*W}
  const a=.35+.45*Math.sin(q.p*1.6);c.beginPath();c.arc(q.x,q.y,q.r,0,6.283);c.fillStyle=(q.l?'rgba(143,193,58,':'rgba(243,220,146,')+Math.max(.1,a)+')';c.shadowColor=q.l?'#8fc13a':'#f3dc92';c.shadowBlur=10;c.fill()}requestAnimationFrame(draw)};
 size();addEventListener('resize',size);
 new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!run){run=true;draw()}else if(!v)run=false}).observe(cv)}
const go=()=>{s.classList.remove('pre');count()};
if('IntersectionObserver' in window){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.12}).observe(s)}else go();
})();

/* Our Recent Projects: filter, lightbox, reveal, counters */
(()=>{const s=document.getElementById('projects');if(!s)return;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const g=document.getElementById('pjg'),cards=[...g.querySelectorAll('.pj-c')],tabs=document.getElementById('pjt'),btns=[...tabs.querySelectorAll('button')],pill=document.getElementById('pjp'),cnt=document.getElementById('pjn');
const slide=b=>{pill.style.width=b.offsetWidth+'px';pill.style.height=b.offsetHeight+'px';pill.style.transform='translate('+b.offsetLeft+'px,'+b.offsetTop+'px)'};
const cur=()=>tabs.querySelector('.on');
slide(cur());if(document.fonts)document.fonts.ready.then(()=>slide(cur()));addEventListener('resize',()=>slide(cur()));
const names={all:'projects',driveway:'driveway projects',garden:'garden projects',patio:'patio projects',tile:'tile repair projects'};
const filter=f=>{btns.forEach(b=>{const on=b.dataset.f===f;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);if(on)slide(b)});
 const show=cards.filter(c=>f==='all'||c.dataset.cat===f);
 cards.forEach(c=>c.classList.add('out'));
 setTimeout(()=>{g.classList.toggle('flt',f!=='all');cards.forEach(c=>{const v=show.includes(c);c.hidden=!v;c.style.setProperty('--i',show.indexOf(c));requestAnimationFrame(()=>c.classList.remove('out'))});
  cnt.textContent='Showing '+show.length+' '+(show.length===1?names[f].replace(/s$/,''):names[f])},reduce?0:320)};
btns.forEach(b=>b.addEventListener('click',()=>filter(b.dataset.f)));
// lightbox
const d=document.getElementById('pjd'),$=id=>document.getElementById(id);let idx=0;
const vis=()=>cards.filter(c=>!c.hidden);
const fill=c=>{const im=c.querySelector('img'),l=vis(),n=l.indexOf(c)+1;
 $('pjdi').src=im.src;$('pjdi').alt=im.alt;$('pjdi').style.objectPosition=im.style.objectPosition||'center';
 $('pjd-t').textContent=c.querySelector('h3').textContent;$('pjds').textContent=c.dataset.svc;$('pjdd').textContent=c.dataset.desc;
 $('pjl').textContent=c.dataset.loc;$('pja').textContent=c.dataset.area;$('pjt2').textContent=c.dataset.dur;$('pjm').textContent=c.dataset.mat;
 $('pjk').href=c.dataset.link;$('pjk').textContent='About '+c.dataset.svc.toLowerCase();$('pjdc').textContent=n+' / '+l.length;
 const z=+getComputedStyle(c).getPropertyValue('--z')||1;$('pjdi').style.transform='scale('+(z>1?z:1)+')'};
const open=c=>{idx=vis().indexOf(c);fill(c);if(!d.open){d.showModal();document.body.classList.add('pj-lk')}};
const step=k=>{const l=vis();idx=(idx+k+l.length)%l.length;fill(l[idx])};
cards.forEach(c=>{c.addEventListener('click',()=>open(c))});
$('pjx').addEventListener('click',()=>d.close());
$('pjpv').addEventListener('click',()=>step(-1));$('pjnx').addEventListener('click',()=>step(1));
d.addEventListener('click',e=>{if(e.target===d)d.close()});
d.addEventListener('close',()=>document.body.classList.remove('pj-lk'));
d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
// counters + reveal
const count=()=>{if(reduce)return;s.querySelectorAll('[data-n]').forEach(el=>{const n=+el.dataset.n,dd=+(el.dataset.d||0),suf=el.dataset.s||'',t0=performance.now()+500,dur=1800;
 const tick=t=>{const k=Math.min(1,Math.max(0,(t-t0)/dur)),e=1-Math.pow(1-k,3);el.textContent=(n*e).toFixed(dd)+suf;if(k<1)requestAnimationFrame(tick)};el.textContent=(0).toFixed(dd)+suf;requestAnimationFrame(tick)})};
const go=()=>{s.classList.remove('pre');count();setTimeout(()=>slide(cur()),50)};
if('IntersectionObserver' in window){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.1}).observe(s)}else go();
})();

/* Our Work Process: scroll-drawn timeline, step reveal, card glow/tilt */
(()=>{const s=document.getElementById('process');if(!s)return;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const tl=document.getElementById('pwt'),lis=[...s.querySelectorAll('.pw-li')];
s.querySelectorAll('.pw-cd').forEach(t=>{t.addEventListener('mousemove',e=>{const r=t.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;t.style.setProperty('--px',x+'px');t.style.setProperty('--py',y+'px');
 if(fine&&!reduce){t.style.setProperty('--ry',((x/r.width-.5)*6).toFixed(2)+'deg');t.style.setProperty('--rx',((.5-y/r.height)*6).toFixed(2)+'deg')}});
 t.addEventListener('mouseleave',()=>{t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')})});
// reveal each step as it scrolls in
if('IntersectionObserver' in window&&!reduce){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2,rootMargin:'0px 0px -8% 0px'});lis.forEach(l=>io.observe(l))}else lis.forEach(l=>l.classList.add('in'));
// the gold line fills as you scroll; steps light up when it reaches them
let tick=false;
const upd=()=>{tick=false;const r=tl.getBoundingClientRect(),mark=innerHeight*.55,top=36,h=r.height-72;
 const p=reduce?1:Math.max(0,Math.min(1,(mark-r.top-top)/h));tl.style.setProperty('--p',p.toFixed(4));
 lis.forEach(l=>{const n=l.querySelector('.pw-nd').getBoundingClientRect();l.classList.toggle('on',reduce||n.top+n.height/2<=mark)})};
const req=()=>{if(!tick){tick=true;requestAnimationFrame(upd)}};
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);upd();
const go=()=>s.classList.remove('pre');
if('IntersectionObserver' in window){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.05}).observe(s)}else go();
})();

/* Customer Reviews: reveal, rating gauge, spotlight slider, marquee, tilt and glow */
(()=>{const s=document.getElementById('reviews');if(!s)return;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,hasIO='IntersectionObserver' in window;
s.classList.add('cr-js');if(hasIO)s.classList.add('pre');
// cursor glow + 3D tilt
s.querySelectorAll('.cr-sc,.cr-sl,.cr-mc').forEach(t=>{const k=t.classList.contains('cr-sc')?5:t.classList.contains('cr-sl')?2.5:0;
 t.addEventListener('mousemove',e=>{const r=t.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;t.style.setProperty('--px',x+'px');t.style.setProperty('--py',y+'px');
  if(k&&fine&&!reduce){t.style.setProperty('--ry',((x/r.width-.5)*k).toFixed(2)+'deg');t.style.setProperty('--rx',((.5-y/r.height)*k).toFixed(2)+'deg')}});
 t.addEventListener('mouseleave',()=>{t.style.setProperty('--rx','0deg');t.style.setProperty('--ry','0deg')})});
// spotlight slider
const sl=document.getElementById('crs'),sls=sl.querySelector('.cr-sls'),slides=[...sl.querySelectorAll('.cr-s')],dots=[...document.querySelectorAll('#crd button')],cn=document.querySelector('#crn b');
let i=0;sls.setAttribute('aria-live','off');sl.classList.add('ps');
const flags={h:0,f:0,v:0},sync=()=>sl.classList.toggle('ps',!!(flags.h||flags.f||!flags.v));
const live=()=>sls.setAttribute('aria-live','polite');
const show=(n,d)=>{n=(n+slides.length)%slides.length;if(n===i)return;d=d||(n>i?1:-1);const a=slides[i],b=slides[n];
 if(!reduce){b.style.transition='none';b.style.setProperty('--sx',(40*d)+'px');void b.offsetWidth;b.style.transition='';a.style.setProperty('--sx',(-40*d)+'px')}
 a.classList.remove('on');b.classList.add('on');
 dots[i].classList.remove('on');dots[i].removeAttribute('aria-current');dots[n].classList.add('on');dots[n].setAttribute('aria-current','true');
 cn.textContent=String(n+1).padStart(2,'0');i=n};
dots.forEach((b,k)=>b.addEventListener('click',()=>{live();show(k)}));
document.getElementById('crp').addEventListener('click',()=>{live();show(i-1,-1)});
document.getElementById('crx').addEventListener('click',()=>{live();show(i+1,1)});
document.getElementById('crd').addEventListener('animationend',e=>{if(e.animationName==='crprog')show(i+1,1)});
sl.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){live();show(i+1,1)}else if(e.key==='ArrowLeft'){live();show(i-1,-1)}});
sl.addEventListener('mouseenter',()=>{flags.h=1;sync()});sl.addEventListener('mouseleave',()=>{flags.h=0;sync()});
sl.addEventListener('focusin',()=>{flags.f=1;sync()});sl.addEventListener('focusout',()=>{flags.f=0;sync()});
// swipe
let sx=null;
sls.addEventListener('pointerdown',e=>{sx=e.clientX;flags.h=1;sync()});
sls.addEventListener('pointerup',e=>{if(sx!==null){const dx=e.clientX-sx;if(Math.abs(dx)>50){live();show(i+(dx<0?1:-1),dx<0?1:-1)}}sx=null;if(e.pointerType!=='mouse'){flags.h=0;sync()}});
sls.addEventListener('pointercancel',()=>{sx=null;flags.h=0;sync()});
// marquee: clone each set so the loop never shows a gap
const mq=document.getElementById('crm'),rows=[...mq.querySelectorAll('.cr-row')];
const build=()=>{rows.forEach((row,k)=>{const trk=row.querySelector('.cr-trk'),g=trk.querySelector('.cr-grp');trk.querySelectorAll('.cr-grp[data-c]').forEach(x=>x.remove());
 const gw=g.offsetWidth;if(!gw)return;const n=Math.ceil(innerWidth/gw);
 for(let j=0;j<n;j++){const c=g.cloneNode(true);c.dataset.c='1';c.setAttribute('aria-hidden','true');trk.appendChild(c)}
 row.style.setProperty('--gw',gw+'px');row.style.setProperty('--t',(gw/(k?34:42)).toFixed(1)+'s')})};
build();let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(build,200)});
if(!reduce)s.classList.add('cr-on');
// counters
const count=()=>{if(reduce)return;s.querySelectorAll('[data-n]').forEach(el=>{const n=+el.dataset.n,d=+(el.dataset.d||0),suf=el.dataset.s!==undefined?el.dataset.s:'+',t0=performance.now()+600,dur=2000;
 const tick=t=>{const k=Math.min(1,Math.max(0,(t-t0)/dur)),e=1-Math.pow(1-k,3);el.textContent=(n*e).toFixed(d)+suf;if(k<1)requestAnimationFrame(tick)};el.textContent=(0).toFixed(d)+suf;requestAnimationFrame(tick)})};
// reveal + pause things that are off screen
const go=()=>{s.classList.remove('pre');count()};
if(hasIO){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.1}).observe(s);
 new IntersectionObserver(e=>{flags.v=e[0].isIntersecting?1:0;sync()},{threshold:.35}).observe(sl);
 new IntersectionObserver(e=>mq.classList.toggle('off',!e[0].isIntersecting)).observe(mq)}else{go();flags.v=1;sync()}
})();

/* ===== Get a Free Quote (qt) ===== */
(()=>{const s=document.getElementById('free-quote');if(!s)return;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const $=id=>document.getElementById(id),f=$('qtf'),card=$('qtc'),steps=[...f.querySelectorAll('.qt-sc')],stLi=[...$('qtst').children],bar=$('qtbar'),nx=$('qtnx'),bk=$('qtbk'),er=$('qter'),sm=$('qtsm'),ok=$('qtok'),ac=$('qtac'),fn=$('qtfn');
let cur=0,mx=-999,my=-999;
/* background: floating fireflies that react to the cursor */
const cv=$('qtcv'),cx=cv.getContext('2d');let W=0,H=0,dpr=1,run=false,raf=0,t0=0;
const size=()=>{dpr=Math.min(2,devicePixelRatio||1);W=s.offsetWidth;H=s.offsetHeight;P=[];cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)};
let P=[];const mk=()=>{P=Array.from({length:innerWidth<700?28:62},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.2+.6,s:Math.random()*.35+.12,ph:Math.random()*6.28,sw:Math.random()*30+10,g:Math.random()<.35,vx:0,vy:0}))};
const draw=t=>{cx.clearRect(0,0,W,H);if(!P.length)mk();
 P.forEach(p=>{p.y-=p.s;const bx=p.x+Math.sin(t/1700+p.ph)*p.sw;if(p.y<-10){p.y=H+10;p.x=Math.random()*W}
  const dx=bx+p.vx-mx,dy=p.y+p.vy-my,d=Math.hypot(dx,dy);if(d<140){const f=(140-d)/140;p.vx+=dx/d*f*2.2;p.vy+=dy/d*f*2.2}p.vx*=.93;p.vy*=.93;
  const X=bx+p.vx,Y=p.y+p.vy,tw=.5+.5*Math.sin(t/500+p.ph*3),col=p.g?'243,220,146':'176,226,92';
  const gr=cx.createRadialGradient(X,Y,0,X,Y,p.r*7);gr.addColorStop(0,`rgba(${col},${.55*tw+.15})`);gr.addColorStop(1,`rgba(${col},0)`);
  cx.fillStyle=gr;cx.beginPath();cx.arc(X,Y,p.r*7,0,6.283);cx.fill();cx.fillStyle=`rgba(255,250,220,${.7*tw+.25})`;cx.beginPath();cx.arc(X,Y,p.r*.8,0,6.283);cx.fill()})};
const loop=t=>{if(!run)return;draw(t);raf=requestAnimationFrame(loop)};
size();draw(0);addEventListener('resize',()=>{size();draw(performance.now())});
if(!reduce&&'IntersectionObserver' in window)new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!run){run=true;raf=requestAnimationFrame(loop)}else if(!v){run=false;cancelAnimationFrame(raf)}}).observe(s);
const gl=s.querySelector('.qt-glow');
if(fine&&!reduce)s.addEventListener('pointermove',e=>{const r=s.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;gl.style.setProperty('--gx',(mx-320)+'px');gl.style.setProperty('--gy',(my-320)+'px')});
s.addEventListener('pointerleave',()=>{mx=my=-999});
/* 3D tilt on the card */
if(fine&&!reduce){card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(1200px) rotateY(${x*5}deg) rotateX(${-y*5}deg)`});card.addEventListener('pointerleave',()=>card.style.transform='')}
/* reveal */
const go=()=>s.classList.remove('pre');
if('IntersectionObserver' in window)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.15}).observe(s);else go();
/* wizard */
const lbl=['Continue','Continue','Get my free quote'];
const show=(n,back)=>{cur=n;steps.forEach((el,i)=>{el.classList.toggle('on',i===n);el.classList.toggle('bk',!!back)});
 stLi.forEach((li,i)=>{li.classList.toggle('on',i===n);li.classList.toggle('dn',i<n)});bar.style.width=((n+1)/3*100)+'%';
 nx.querySelector('span').textContent=lbl[n];bk.hidden=n===0;er.textContent='';if(n===2)summary()};
const val=n=>{if(n===0&&!f.service.value){er.textContent='';steps[0].querySelector('.qt-tl').animate([{transform:'translateX(0)'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(0)'}],{duration:350});
  er.textContent='Please choose a service to continue.';steps[0].appendChild(er);return false}
 if(n===2){let good=true;const nm=$('qtn'),ph=$('qtp2');
  const chk=(i,c)=>{i.parentNode.classList.toggle('bad',!c);i.parentNode.classList.toggle('ok',c);if(!c)good=false};
  chk(nm,nm.value.trim().length>1);chk(ph,/^[+()\d\s-]{7,18}$/.test(ph.value.trim())&&ph.value.replace(/\D/g,'').length>=7);
  if(!good){steps[2].appendChild(er);er.textContent='Please enter your name and a valid phone number.';return false}}
 er.textContent='';return true};
const summary=()=>{sm.innerHTML='';[f.service.value,f.size.value,f.when.value].forEach((t,i)=>{if(!t)return;const e=document.createElement('span');e.textContent=t;e.style.animationDelay=i*90+'ms';sm.appendChild(e)})};
f.addEventListener('submit',e=>{e.preventDefault();if(!val(cur))return;if(cur<2){show(cur+1);return}finish()});
bk.addEventListener('click',()=>show(Math.max(0,cur-1),true));
f.querySelectorAll('.qt-t input').forEach(i=>i.addEventListener('change',()=>{er.textContent='';if(cur===0)setTimeout(()=>{if(cur===0)show(1)},380)}));
['qtn','qtp2','qta'].forEach(id=>{const i=$(id);i.addEventListener('input',()=>{i.parentNode.classList.remove('bad');i.parentNode.classList.toggle('ok',i.value.trim().length>(id==='qtp2'?6:1))})});
/* magnetic button */
if(fine&&!reduce){nx.addEventListener('pointermove',e=>{const r=nx.getBoundingClientRect();nx.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.06}px,${(e.clientY-r.top-r.height/2)*.18}px)`});nx.addEventListener('pointerleave',()=>nx.style.transform='')}
/* submit + success */
const finish=()=>{nx.classList.add('ld');const d=Object.fromEntries(new FormData(f));
 setTimeout(()=>{nx.classList.remove('ld');$('qtnm').textContent=d.name.trim().split(' ')[0];
  const msg=`Hello Interlock Garden, I would like a free quote.%0AService: ${d.service}%0ASize: ${d.size}%0AStart: ${d.when}%0AName: ${d.name}%0APhone: ${d.phone}${d.area?'%0AArea: '+d.area:''}`;
  $('qtwa').href='https://wa.me/923276404915?text='+msg.replace(/ /g,'%20');
  steps.forEach(x=>x.classList.remove('on'));ac.hidden=true;fn.hidden=true;$('qtst').parentNode.hidden=true;ok.hidden=false;
  if(!reduce)confetti();ok.scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'})},900)};
$('qtrs').addEventListener('click',()=>{f.reset();f.querySelectorAll('.qt-f').forEach(x=>x.classList.remove('ok','bad'));ok.hidden=true;ac.hidden=false;fn.hidden=false;$('qtst').parentNode.hidden=false;show(0)});
const confetti=()=>{const c=$('qtcf'),x=c.getContext('2d'),d=Math.min(2,devicePixelRatio||1);c.width=c.offsetWidth*d;c.height=c.offsetHeight*d;x.scale(d,d);
 const w=c.offsetWidth,cols=['#8fc13a','#d4a73c','#f6e3a0','#ffffff','#c8e68c'];
 const p=Array.from({length:90},()=>({x:w/2,y:150,vx:(Math.random()-.5)*11,vy:-Math.random()*11-3,r:Math.random()*5+3,c:cols[Math.random()*5|0],a:Math.random()*6,va:(Math.random()-.5)*.4,l:1}));
 const tick=()=>{x.clearRect(0,0,w,c.offsetHeight);let alive=0;p.forEach(q=>{q.vy+=.28;q.x+=q.vx;q.y+=q.vy;q.vx*=.99;q.a+=q.va;q.l-=.009;if(q.l<=0)return;alive++;x.save();x.globalAlpha=Math.max(0,q.l);x.translate(q.x,q.y);x.rotate(q.a);x.fillStyle=q.c;x.fillRect(-q.r,-q.r/2,q.r*2,q.r);x.restore()});if(alive)requestAnimationFrame(tick);else x.clearRect(0,0,w,c.offsetHeight)};tick()};
show(0);
})();

/* ===== FAQ (fq) ===== */
(()=>{const s=document.getElementById('faq');if(!s)return;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const $=id=>document.getElementById(id),items=[...s.querySelectorAll('.fq-i')],inp=$('fqs'),clr=$('fqc'),cnt=$('fqn'),none=$('fqno'),allb=$('fqa'),cats=[...s.querySelectorAll('.fq-cat')];
let cat='all',q='';
const set=(it,open)=>{it.classList.toggle('on',open);const b=it.querySelector('.fq-q'),a=it.querySelector('.fq-a');b.setAttribute('aria-expanded',open);if(open)a.removeAttribute('inert');else a.setAttribute('inert','')};
const vis=()=>items.filter(i=>!i.hidden);
const sync=()=>{const v=vis(),open=v.length&&v.every(i=>i.classList.contains('on'));allb.setAttribute('aria-pressed',open);allb.firstChild.textContent=open?'Collapse all':'Expand all'};
items.forEach(it=>it.querySelector('.fq-q').addEventListener('click',()=>{set(it,!it.classList.contains('on'));sync();const id=it.id;if(it.classList.contains('on')&&history.replaceState)history.replaceState(null,'','#'+id)}));
allb.addEventListener('click',()=>{const v=vis(),open=!v.every(i=>i.classList.contains('on'));v.forEach(i=>set(i,open));sync()});
/* keyboard: arrows move between questions */
s.addEventListener('keydown',e=>{const b=e.target.closest&&e.target.closest('.fq-q');if(!b)return;const bs=vis().map(i=>i.querySelector('.fq-q')),k=bs.indexOf(b);
 if(e.key==='ArrowDown'){e.preventDefault();bs[(k+1)%bs.length].focus()}else if(e.key==='ArrowUp'){e.preventDefault();bs[(k-1+bs.length)%bs.length].focus()}else if(e.key==='Home'){e.preventDefault();bs[0].focus()}else if(e.key==='End'){e.preventDefault();bs[bs.length-1].focus()}});
/* filter + search */
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const apply=()=>{const words=q.toLowerCase().split(/\s+/).filter(Boolean);let n=0;
 items.forEach(it=>{const tx=it.querySelector('.fq-t'),raw=tx.dataset.t,hay=(raw+' '+it.querySelector('.fq-a').textContent).toLowerCase();
  const ok=(cat==='all'||it.dataset.c===cat)&&words.every(w=>hay.includes(w));
  if(ok){n++;it.style.setProperty('--k',n-1);if(it.hidden){it.hidden=false;it.style.animation='none';void it.offsetWidth;it.style.animation=''}}else{it.hidden=true}
  let h=esc(raw);if(words.length)words.forEach(w=>{h=h.replace(new RegExp('('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![^<]*>)','gi'),'<mark>$1</mark>')});tx.innerHTML=h});
 cnt.textContent='Showing '+n+' of '+items.length+' questions';none.hidden=n>0;sync()};
cats.forEach(b=>b.addEventListener('click',()=>{cat=b.dataset.f;cats.forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});apply()}));
inp.addEventListener('input',()=>{q=inp.value.trim();clr.hidden=!inp.value;apply()});
clr.addEventListener('click',()=>{inp.value='';q='';clr.hidden=true;apply();inp.focus()});
addEventListener('keydown',e=>{if(e.key==='/'&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)&&!e.ctrlKey&&!e.metaKey){e.preventDefault();inp.focus();inp.select()}});
/* deep links: #faq-xxx opens that question */
const fromHash=(scroll)=>{const h=decodeURIComponent(location.hash.slice(1));const it=items.find(i=>i.id===h);if(!it)return false;
 if(it.hidden){cat='all';q='';inp.value='';clr.hidden=true;cats.forEach(x=>{const on=x.dataset.f==='all';x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});apply()}
 set(it,true);sync();if(scroll)setTimeout(()=>it.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'}),150);return true};
addEventListener('hashchange',()=>fromHash(true));
/* parallax watermark */
if(fine&&!reduce)s.addEventListener('pointermove',e=>{const r=s.getBoundingClientRect();s.style.setProperty('--px',((e.clientX-r.left)/r.width-.5).toFixed(3));s.style.setProperty('--py',((e.clientY-r.top)/r.height-.5).toFixed(3))});
/* reveal; open the first answer once visible */
const hashed=fromHash(false);
const go=()=>{s.classList.remove('pre');if(hashed)setTimeout(()=>fromHash(true),400);else setTimeout(()=>{if(!items.some(i=>i.classList.contains('on'))){set(items[0],true);sync()}},reduce?0:900)};
if('IntersectionObserver' in window)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.12}).observe(s);else go();
sync();
})();

/* ===== Footer: back-to-top ===== */
(()=>{const up=document.getElementById('ftup');if(!up)return;const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sc=()=>up.classList.toggle('show',scrollY>500);addEventListener('scroll',sc,{passive:true});sc();
up.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}))})();

/* ===== About page: Who We Are reveal ===== */
(()=>{const s=document.querySelector('.wwa');if(!s||!('IntersectionObserver' in window))return;
s.classList.add('pre');
const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){s.classList.remove('pre');io.disconnect()}},{threshold:.15});io.observe(s)})();

/* ===== About page: Our Mission & Vision ===== */
(()=>{const s=document.querySelector('.mv');if(!s)return;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nums=[...s.querySelectorAll('.mv-nums b')];
const count=()=>nums.forEach(b=>{const n=+b.dataset.n,suf=b.dataset.s||'';if(reduce){b.textContent=n+suf;return}const t0=performance.now(),d=1800;const tick=t=>{const p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,3);b.textContent=Math.round(n*e)+suf;if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)});
const go=()=>{s.classList.remove('pre');count()};
if('IntersectionObserver' in window){s.classList.add('pre');nums.forEach(b=>b.textContent='0'+(b.dataset.s||''));
const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){go();io.disconnect()}},{threshold:.15});io.observe(s)}
if(reduce)return;
if(matchMedia('(hover:hover)').matches){s.querySelectorAll('.mv-c').forEach(c=>{
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
c.style.setProperty('--mx',(x*100).toFixed(1)+'%');c.style.setProperty('--my',(y*100).toFixed(1)+'%');
c.style.setProperty('--rx',((.5-y)*7).toFixed(2)+'deg');c.style.setProperty('--ry',((x-.5)*9).toFixed(2)+'deg')});
c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})})}
let busy=false;const upd=()=>{busy=false;const r=s.getBoundingClientRect(),p=(r.top+r.height/2-innerHeight/2)/innerHeight;s.style.setProperty('--py',(p*-70).toFixed(1)+'px')};
addEventListener('scroll',()=>{if(!busy){busy=true;requestAnimationFrame(upd)}},{passive:true});upd();
})();

/* ===== About page: Why Choose Us explorer ===== */
(()=>{const s=document.querySelector('.wy');if(!s)return;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const tabs=[...s.querySelectorAll('.wy-tb')],pans=[...s.querySelectorAll('.wy-pn')],main=s.querySelector('.wy-main');
let idx=0;
const sel=(i,user)=>{idx=i;tabs.forEach((t,k)=>{const on=k===i;t.classList.toggle('on',on);t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1});
pans.forEach((p,k)=>p.classList.toggle('on',k===i));
if(user)s.classList.remove('play');
const t=tabs[i],l=t.parentElement;if(l.scrollWidth>l.clientWidth)l.scrollTo({left:t.offsetLeft-12,behavior:'smooth'})};
tabs.forEach((t,i)=>{t.addEventListener('click',()=>sel(i,true));
t.addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!k)return;e.preventDefault();const n=(i+k+tabs.length)%tabs.length;sel(n,true);tabs[n].focus()})});
tabs.forEach((t,i)=>t.querySelector('.wy-pg').addEventListener('animationend',()=>{if(s.classList.contains('play'))sel((i+1)%tabs.length,false)}));
const hold=on=>s.classList.toggle('pause',on);
main.addEventListener('pointerenter',()=>hold(true));main.addEventListener('pointerleave',()=>hold(false));
main.addEventListener('focusin',()=>hold(true));main.addEventListener('focusout',()=>hold(false));
const go=()=>{s.classList.remove('pre');if(!reduce)s.classList.add('play')};
if('IntersectionObserver' in window){s.classList.add('pre');let shown=false;
new IntersectionObserver(e=>{const v=e.some(x=>x.isIntersecting);if(v&&!shown){shown=true;go()}if(shown&&!reduce){s.classList.toggle('pause',!v||main.matches(':hover'))}},{threshold:.2}).observe(main)}
else go();
})();

/* Why Choose Us: lower blocks reveal when they are scrolled into view */
(()=>{if(!('IntersectionObserver' in window))return;
document.querySelectorAll('.wy-vs,.wy-cta').forEach(el=>{el.classList.add('pre2');
const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){el.classList.remove('pre2');io.disconnect()}},{threshold:.2});io.observe(el)})})();

/* Service Areas + Our Services (about page): reveal on scroll */
document.querySelectorAll('.sa.pre,.os.pre,.wp.pre,.ct.pre').forEach(s=>{const go=()=>s.classList.remove('pre');
if('IntersectionObserver' in window){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.12}).observe(s)}else go()});

/* CTA: gentle parallax on the background photo */
(()=>{const s=document.querySelector('.ct');if(!s||matchMedia('(prefers-reduced-motion:reduce)').matches)return;let t=false;
const u=()=>{t=false;const r=s.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;s.style.setProperty('--py',((r.top+r.height/2-innerHeight/2)*-.08).toFixed(1)+'px')};
addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(u)}},{passive:true});u()})();

/* wavy top edge on the footer (home page, after the FAQ) */
(()=>{const f=document.querySelector('footer.ft'),prev=document.getElementById('faq')||document.getElementById('contact-faq')||document.getElementById('our-location')||document.getElementById('why-contact')||document.getElementById('contact-form')||document.getElementById('work-process')||document.getElementById('faqs-page');if(!f||!prev)return;const fill=document.getElementById('faqs-page')?'#fbf7ee':document.getElementById('contact-faq')?'#f6f0e2':document.getElementById('faq')?'#fbf7ee':document.getElementById('our-location')?'#f7f9f5':document.getElementById('why-contact')||document.getElementById('work-process')?'#eef1ec':'#fffdf6';
f.insertAdjacentHTML('afterbegin','<svg class="wvt" viewBox="0 0 1440 96" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0,0H1440V44C1200,100 960,100 720,50C480,0 240,0 0,56Z" fill="'+fill+'"/><path d="M0,56C240,0 480,0 720,50C960,100 1200,100 1440,44" fill="none" stroke="#d4a73c" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>');
f.style.paddingTop='110px'})();

/* Contact Information: reveal, live open/closed status, counters, copy buttons, card spotlight + tilt */
(()=>{const s=document.querySelector('.ci');if(!s)return;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const status=()=>{let d,h,m;try{const p=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Riyadh',weekday:'long',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date()).reduce((a,x)=>(a[x.type]=x.value,a),{});d=p.weekday;h=+p.hour%24;m=+p.minute}catch(e){const n=new Date(Date.now()+(new Date().getTimezoneOffset()+240)*6e4);d=days[n.getDay()];h=n.getHours();m=n.getMinutes()}
 s.querySelectorAll('.ci-hr li').forEach(li=>li.classList.toggle('today',li.dataset.day===d));
 const t=h*60+m,open=d!=='Friday'&&t>=480&&t<1080,el=document.getElementById('ci-st'),tx=document.getElementById('ci-stt');
 el.dataset.s=open?'open':'closed';
 if(open){const l=1080-t;tx.textContent='Open now \u00b7 closes at 6:00 pm'+(l<=90?' ('+l+' min left)':'')}
 else tx.textContent=d==='Thursday'&&t>=1080||d==='Friday'?'Closed \u00b7 opens Saturday 8:00 am':'Closed \u00b7 opens at 8:00 am'};
status();setInterval(status,6e4);
const count=()=>s.querySelectorAll('.ci-kp b[data-n]').forEach(b=>{const n=+b.dataset.n,sf=b.dataset.s||'',pf=b.dataset.p||'';if(reduce||!n){b.textContent=pf+n+sf;return}const t0=performance.now(),D=1400;const f=t=>{const k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);b.textContent=pf+Math.round(n*e)+sf;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)});
const go=()=>{s.classList.remove('pre');count()};
if('IntersectionObserver' in window){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.12}).observe(s)}else go();
s.querySelectorAll('.ci-cp').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.copy,lab=b.firstChild,done=()=>{b.classList.add('ok');lab.textContent='Copied \u2713';setTimeout(()=>{b.classList.remove('ok');lab.textContent='Copy'},1800)};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).then(done,done);else{const t=document.createElement('textarea');t.value=v;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(e){}t.remove();done()}}));
s.querySelectorAll('.ci-c').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--px',x+'px');c.style.setProperty('--py',y+'px');if(fine&&!reduce){c.style.setProperty('--ry',((x/r.width-.5)*7).toFixed(2)+'deg');c.style.setProperty('--rx',((.5-y/r.height)*7).toFixed(2)+'deg')}});
 c.addEventListener('mouseleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
})();
/* wavy top edge on the contact form section */
(()=>{const f=document.getElementById('contact-form');if(!f)return;f.insertAdjacentHTML('afterbegin','<svg class="wvt" viewBox="0 0 1440 96" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0,0H1440V44C1200,100 960,100 720,50C480,0 240,0 0,56Z" fill="#fbfaf0"/><path d="M0,56C240,0 480,0 720,50C960,100 1200,100 1440,44" fill="none" stroke="#d4a73c" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>')})();

/* Contact Form: reveal, floating labels, live validation, counter, submit */
(()=>{const s=document.querySelector('.cfm');if(!s)return;
const go=()=>s.classList.remove('pre');
if('IntersectionObserver' in window){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.08}).observe(s)}else go();
const f=document.getElementById('cfm'),gl=document.getElementById('cfm-gl'),ok=document.getElementById('cfm-ok'),sb=f.querySelector('.cfm-sb'),ct=document.getElementById('cfm-ct');
const rules={name:v=>v.trim().length<2?'Please enter your full name.':'',
email:v=>!v.trim()?'Please enter your email address.':!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())?'Please enter a valid email, like name@example.com.':'',
phone:v=>{const d=v.replace(/\D/g,'');return !v.trim()?'Please enter your phone number.':(!/^\+?[0-9\s\-()]+$/.test(v.trim())||d.length<7||d.length>15)?'Please enter a valid phone number.':''},
service:v=>!v?'Please select a service.':'',
message:v=>v.trim().length<10?'Please tell us a little about your project (at least 10 characters).':''};
const box=n=>f.querySelector('[data-f="'+n+'"]'),fld=n=>f.elements[n];
const check=(n,show)=>{const m=rules[n](fld(n).value),b=box(n),e=document.getElementById('cfm-'+n+'-er');
 if(show||b.classList.contains('bad')){b.classList.toggle('bad',!!m);b.classList.toggle('ok',!m);e.textContent=m;fld(n).setAttribute('aria-invalid',!!m);if(m)fld(n).setAttribute('aria-describedby','cfm-'+n+'-er');else fld(n).removeAttribute('aria-describedby')}
 return !m};
Object.keys(rules).forEach(n=>{const el=fld(n);el.addEventListener('blur',()=>{if(el.value||box(n).classList.contains('bad'))check(n,true)});el.addEventListener('input',()=>check(n,false));el.addEventListener('change',()=>check(n,true))});
fld('message').addEventListener('input',e=>{const l=e.target.value.length;ct.textContent=l+' / 600'});
const reset=()=>{f.reset();f.querySelectorAll('.cfm-f').forEach(b=>b.classList.remove('ok','bad'));f.querySelectorAll('.cfm-er').forEach(e=>e.textContent='');ct.textContent='0 / 600';gl.hidden=true};
const done=(h,p)=>{sb.classList.remove('ld');document.getElementById('cfm-oh').textContent=h;document.getElementById('cfm-op').textContent=p;ok.hidden=false;ok.focus();reset()};
f.addEventListener('submit',e=>{e.preventDefault();gl.hidden=true;
 if(f.elements.website.value)return;
 let first=null;Object.keys(rules).forEach(n=>{if(!check(n,true)&&!first)first=fld(n)});
 if(first){first.focus();return}
 const d={name:fld('name').value.trim(),email:fld('email').value.trim(),phone:fld('phone').value.trim(),service:fld('service').value,message:fld('message').value.trim()};
 const ep=f.dataset.endpoint;sb.classList.add('ld');
 if(ep){fetch(ep,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)}).then(r=>{if(!r.ok)throw 0;done('Thank you, '+d.name.split(' ')[0]+'!','We received your request and will contact you within 24 hours, Saturday to Thursday.')}).catch(()=>{sb.classList.remove('ld');gl.textContent='Sorry, we could not send your request. Please try again or call us.';gl.hidden=false})}
 else{const body='Name: '+d.name+'\nEmail: '+d.email+'\nPhone: '+d.phone+'\nService: '+d.service+'\n\n'+d.message;
  setTimeout(()=>{location.href='mailto:info@interlockgarden.com?subject='+encodeURIComponent('Quote request: '+d.service)+'&body='+encodeURIComponent(body);done('Almost done, '+d.name.split(' ')[0]+'!','Your email app has opened with your request ready. Press send to deliver it, or call us and we will help right away.')},700)}});
document.getElementById('cfm-rs').addEventListener('click',()=>{ok.hidden=true;fld('name').focus()});
})();

/* Why Contact Us: reveal, card spotlight + tilt */
(()=>{const s=document.querySelector('.wh');if(!s)return;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const go=()=>s.classList.remove('pre');
if('IntersectionObserver' in window){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.1}).observe(s)}else go();
s.querySelectorAll('.wh-c').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--px',x+'px');c.style.setProperty('--py',y+'px');if(fine&&!reduce){c.style.setProperty('--ry',((x/r.width-.5)*5).toFixed(2)+'deg');c.style.setProperty('--rx',((.5-y/r.height)*5).toFixed(2)+'deg')}});
 c.addEventListener('mouseleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
})();

/* Our Location: reveal, map type + area switching, live status */
(()=>{const s=document.querySelector('.lc');if(!s)return;
const go=()=>s.classList.remove('pre');
if('IntersectionObserver' in window){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.1}).observe(s)}else go();
const map=document.getElementById('lc-map'),fr=document.getElementById('lc-if'),ad=document.getElementById('lc-ad'),dir=document.getElementById('lc-dir'),op=document.getElementById('lc-open');
let q='Riyadh, Saudi Arabia',z=11,t='m';
fr.addEventListener('load',()=>map.classList.add('ld'));setTimeout(()=>map.classList.add('ld'),6000);
const upd=()=>{const e=encodeURIComponent(q);map.classList.remove('ld');fr.src='https://www.google.com/maps?q='+e+'&z='+z+'&t='+t+'&output=embed';fr.title='Interlock Garden service area map, '+q;ad.textContent=q.replace(', Saudi Arabia','').replace(', Riyadh','')+(q.includes('Mouj')?', Riyadh':'')+', Saudi Arabia';dir.href='https://www.google.com/maps/dir/?api=1&destination='+e;op.href='https://www.google.com/maps/search/?api=1&query='+e;setTimeout(()=>map.classList.add('ld'),6000)};
s.querySelectorAll('.lc-ch').forEach(b=>b.addEventListener('click',()=>{s.querySelectorAll('.lc-ch').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});q=b.dataset.q;z=+b.dataset.z;upd()}));
s.querySelectorAll('.lc-tg button').forEach(b=>b.addEventListener('click',()=>{s.querySelectorAll('.lc-tg button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});t=b.dataset.t;upd()}));
const status=()=>{let d,h,m;try{const p=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Riyadh',weekday:'long',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date()).reduce((a,x)=>(a[x.type]=x.value,a),{});d=p.weekday;h=+p.hour%24;m=+p.minute}catch(e){const n=new Date(Date.now()+(new Date().getTimezoneOffset()+240)*6e4);d=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][n.getDay()];h=n.getHours();m=n.getMinutes()}
 const tt=h*60+m,open=d!=='Friday'&&tt>=480&&tt<1080,el=document.getElementById('lc-st'),tx=document.getElementById('lc-stt');el.dataset.s=open?'open':'closed';
 tx.textContent=open?'Open now \u00b7 closes at 6:00 pm':(d==='Thursday'&&tt>=1080||d==='Friday'?'Closed \u00b7 opens Saturday 8:00 am':'Closed \u00b7 opens at 8:00 am')};
status();setInterval(status,6e4);
})();

/* Contact FAQ: reveal, accordion, topic filter, search, expand all */
(()=>{const s=document.getElementById('contact-faq');if(!s)return;
const go=()=>s.classList.remove('pre');
if('IntersectionObserver' in window){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.08}).observe(s)}else go();
const its=[...s.querySelectorAll('.qa-it')],tbs=[...s.querySelectorAll('.qa-tb')],inp=document.getElementById('qa-s'),cn=document.getElementById('qa-cn'),no=document.getElementById('qa-no'),ex=document.getElementById('qa-ex');
let f='all',q='';
const set=(it,on)=>{it.classList.toggle('on',on);it.querySelector('.qa-q').setAttribute('aria-expanded',on)};
const vis=()=>its.filter(i=>!i.hidden);
const sync=()=>{const v=vis(),all=v.length&&v.every(i=>i.classList.contains('on'));ex.textContent=all?'Collapse all':'Expand all';ex.setAttribute('aria-pressed',all)};
its.forEach(it=>it.querySelector('.qa-q').addEventListener('click',()=>{set(it,!it.classList.contains('on'));sync()}));
const apply=()=>{let n=0;its.forEach(it=>{const t=it.textContent.toLowerCase(),show=(f==='all'||it.dataset.c===f)&&(!q||t.includes(q));it.hidden=!show;if(show)n++});
 cn.textContent=n+(n===1?' question':' questions');no.hidden=n>0;ex.hidden=!n;sync()};
tbs.forEach(b=>b.addEventListener('click',()=>{f=b.dataset.f;tbs.forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});apply()}));
inp.addEventListener('input',()=>{q=inp.value.trim().toLowerCase();apply()});
ex.addEventListener('click',()=>{const v=vis(),all=v.every(i=>i.classList.contains('on'));v.forEach(i=>set(i,!all));sync()});
s.addEventListener('keydown',e=>{const b=e.target.closest&&e.target.closest('.qa-q');if(!b)return;const bs=vis().map(i=>i.querySelector('.qa-q')),k=bs.indexOf(b);
 if(e.key==='ArrowDown'){e.preventDefault();bs[(k+1)%bs.length].focus()}else if(e.key==='ArrowUp'){e.preventDefault();bs[(k-1+bs.length)%bs.length].focus()}else if(e.key==='Home'){e.preventDefault();bs[0].focus()}else if(e.key==='End'){e.preventDefault();bs[bs.length-1].focus()}});
sync();
})();

/* Services Introduction: reveal on scroll */
(()=>{const s=document.querySelector('.si');if(!s)return;const go=()=>s.classList.remove('pre');
if(!('IntersectionObserver' in window)){go();return}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.12}).observe(s)})();

/* Our Main Services: framed showcase, tabs + autoplay */
(()=>{const s=document.querySelector('.ms');if(!s)return;
const its=[...s.querySelectorAll('.ms-it')],imgs=[...s.querySelectorAll('.ms-in img')],cn=s.querySelector('.ms-cn'),cb=s.querySelector('.ms-cb');let cur=0;
const set=i=>{cur=i;its.forEach((it,k)=>{const on=k===i;it.classList.toggle('on',on);it.querySelector('.ms-h').setAttribute('aria-expanded',on?'true':'false');imgs[k].classList.toggle('on',on);imgs[k].setAttribute('aria-hidden',on?'false':'true')});cn.textContent=its[i].dataset.t;cb.textContent=its[i].dataset.n};
its.forEach((it,i)=>{const b=it.querySelector('.ms-h');
b.addEventListener('click',()=>{s.classList.add('stop');set(i)});
b.addEventListener('keydown',e=>{let n=null;if(e.key==='ArrowDown'||e.key==='ArrowRight')n=(i+1)%its.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')n=(i-1+its.length)%its.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=its.length-1;
if(n===null)return;e.preventDefault();s.classList.add('stop');its[n].querySelector('.ms-h').focus();set(n)})});
s.querySelectorAll('.ms-pg').forEach(p=>p.addEventListener('animationend',()=>{if(!s.classList.contains('stop'))set((cur+1)%its.length)}));
const go=()=>s.classList.remove('pre');
if(!('IntersectionObserver' in window)){go();return}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.1}).observe(s)})();

/* Why Choose Our Services: reveal, count-up, card spotlight */
(()=>{const s=document.querySelector('.wz');if(!s)return;
const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
s.querySelectorAll('.wz-c').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));
const count=()=>{s.querySelectorAll('.wz-num').forEach(n=>{const to=+n.dataset.to,sf=n.dataset.sfx||'';if(red){n.textContent=to+sf;return}const t0=performance.now(),d=1600;const f=t=>{const p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,3);n.textContent=Math.round(to*e)+sf;if(p<1)requestAnimationFrame(f)};n.textContent='0'+sf;requestAnimationFrame(f)})};
const go=()=>{s.classList.remove('pre');count()};
if(!('IntersectionObserver' in window)){go();return}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.1}).observe(s)})();

/* Our Work Process: scroll-linked timeline, progress ring */
(()=>{const s=document.querySelector('.wk');if(!s)return;
const tl=s.querySelector('.wk-tl'),st=[...s.querySelectorAll('.wk-s')],rg=s.querySelector('.wk-rg'),rn=s.querySelector('.wk-rn'),nw=s.querySelector('.wk-now');
const C=2*Math.PI*62;rg.style.strokeDasharray=C;rg.style.strokeDashoffset=C*(1-1/st.length);
let tk=false,cur=-1;
const upd=()=>{tk=false;const vh=innerHeight,line=vh*.55,r=tl.getBoundingClientRect();let a=0;
st.forEach((x,i)=>{const b=x.getBoundingClientRect();if(b.top<vh*.92)x.classList.add('in');if(b.top+45<line)a=i});
tl.style.setProperty('--h',Math.max(0,Math.min(line-r.top-40,r.height-80))+'px');
if(a!==cur){cur=a;st.forEach((x,i)=>{x.classList.toggle('on',i===a);x.classList.toggle('dn',i<a)});rn.textContent='0'+(a+1);nw.textContent=st[a].dataset.t;rg.style.strokeDashoffset=C*(1-(a+1)/st.length)}};
const q=()=>{if(!tk){tk=true;requestAnimationFrame(upd)}};
s.classList.add('js');addEventListener('scroll',q,{passive:true});addEventListener('resize',q);upd();
const go=()=>s.classList.remove('pre');
if(!('IntersectionObserver' in window)){go();return}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.05}).observe(s)})();

/* ===== FAQs page: reveal, counters, accordion, search, schema ===== */
(()=>{const m=document.getElementById('faqs-page');if(!m)return;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const items=[...m.querySelectorAll('.fx-i')],secs=[...m.querySelectorAll('.fx')];
const set=(it,o)=>{it.classList.toggle('on',o);it.querySelector('.fx-q').setAttribute('aria-expanded',o);const a=it.querySelector('.fx-a');if(o)a.removeAttribute('inert');else a.setAttribute('inert','')};
items.forEach(it=>it.querySelector('.fx-q').addEventListener('click',()=>{const o=!it.classList.contains('on');set(it,o);if(o&&history.replaceState)history.replaceState(null,'','#'+it.id)}));
m.querySelectorAll('.fx-list').forEach(l=>l.querySelectorAll('.fx-i').forEach((x,i)=>x.style.setProperty('--d',i*90)));
const cnt=el=>{const to=+el.dataset.to,t0=performance.now(),d=reduce?1:1400,f=t=>{const p=Math.min((t-t0)/d,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const hashed=items.some(i=>i.id===decodeURIComponent(location.hash.slice(1)));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');t.querySelectorAll('[data-to]').forEach(cnt);io.unobserve(t)}),{threshold:.12});
const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const f=e.target.querySelector('.fx-i');if(f&&!hashed&&!inp.value)setTimeout(()=>set(f,true),reduce?0:700);so.unobserve(e.target)}),{threshold:.3});
const all=[...m.querySelectorAll('.rv-x')];
if('IntersectionObserver' in window){all.forEach(x=>io.observe(x));secs.forEach(s=>so.observe(s))}else{all.forEach(x=>x.classList.add('in'));m.querySelectorAll('[data-to]').forEach(cnt)}
/* search */
const inp=document.getElementById('fxs'),clr=document.getElementById('fxc'),st=document.getElementById('fxn'),no=document.getElementById('fxno');
const apply=()=>{const w=inp.value.trim().toLowerCase().split(/\s+/).filter(Boolean),hit=[];
 items.forEach(it=>{const ok=w.every(x=>it.textContent.toLowerCase().includes(x));it.hidden=!ok;if(ok)hit.push(it)});
 if(w.length)hit.forEach(it=>set(it,hit.length<=4));
 secs.forEach(s=>s.hidden=!s.querySelector('.fx-i:not([hidden])'));
 clr.hidden=!inp.value;no.hidden=hit.length>0;
 st.textContent=w.length?'Showing '+hit.length+' of '+items.length+' questions':items.length+' questions across 4 topics';sync()};
inp.addEventListener('input',apply);
const eb=document.getElementById('fxe'),vis=()=>items.filter(i=>!i.hidden),sync=()=>{const o=vis().length>0&&vis().every(i=>i.classList.contains('on'));eb.setAttribute('aria-pressed',o);eb.textContent=o?'Collapse all':'Expand all'};
eb.addEventListener('click',()=>{const o=!vis().every(i=>i.classList.contains('on'));vis().forEach(i=>set(i,o));sync()});
items.forEach(i=>i.querySelector('.fx-q').addEventListener('click',sync));
clr.addEventListener('click',()=>{inp.value='';apply();inp.focus()});
/* deep link */
if(hashed){const it=document.getElementById(decodeURIComponent(location.hash.slice(1)));set(it,true);setTimeout(()=>it.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'}),400)}
/* FAQ schema for search engines */
const sc=document.createElement('script');sc.type='application/ld+json';
sc.textContent=JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:items.map(it=>({'@type':'Question',name:it.querySelector('.fx-t').textContent,acceptedAnswer:{'@type':'Answer',text:it.querySelector('.fx-ai p').textContent}}))});
document.head.appendChild(sc);
})();

/* ===== Home hero: premium quote form ===== */
(()=>{const f=document.getElementById('hqf');if(!f)return;
const $=id=>document.getElementById(id),n=$('hqn'),p=$('hqp'),ok=$('hqok');
const wrap=i=>i.parentNode,err=(i,m,e)=>{const w=wrap(i);w.classList.toggle('bad',!!m);w.classList.toggle('ok',!m&&i.value.trim()!=='');$(e).textContent=m;i.setAttribute('aria-invalid',!!m)};
const vn=()=>{const v=n.value.trim();return v.length<2?'Please enter your name':''};
const vp=()=>{const d=p.value.replace(/[\s()+-]/g,'');return /^\d{7,15}$/.test(d)?'':'Enter a valid phone number'};
n.addEventListener('blur',()=>err(n,vn(),'hqne'));p.addEventListener('blur',()=>err(p,vp(),'hqpe'));
n.addEventListener('input',()=>{if(wrap(n).classList.contains('bad'))err(n,vn(),'hqne')});p.addEventListener('input',()=>{if(wrap(p).classList.contains('bad'))err(p,vp(),'hqpe')});
f.querySelectorAll('input[name=service]').forEach(r=>r.addEventListener('change',()=>$('hqse').textContent=''));
f.addEventListener('submit',e=>{e.preventDefault();const a=vn(),b=vp(),s=f.querySelector('input[name=service]:checked');
 err(n,a,'hqne');err(p,b,'hqpe');$('hqse').textContent=s?'':'Please choose a service';
 if(a||b||!s){(a?n:b?p:f.querySelector('.hq-ch input')).focus();return}
 const nm=n.value.trim().split(/\s+/)[0];$('hqnm').textContent=nm;
 $('hqmsg').textContent='We received your '+s.value.toLowerCase()+' request and will call you within 24 hours to arrange your free site visit.';
 $('hqwa').href='https://wa.me/923276404915?text='+encodeURIComponent('Hello Interlock Garden, I am '+n.value.trim()+'. I would like a free quote for '+s.value+'. My number: '+p.value.trim());
 ok.hidden=false;$('hqre').focus({preventScroll:true})});
$('hqre').addEventListener('click',()=>{f.reset();f.querySelectorAll('.hq-f').forEach(x=>x.classList.remove('ok','bad'));ok.hidden=true;n.focus({preventScroll:true})});
})();

/* performance: pause CSS animations of sections that are off-screen (saves CPU and battery on phones) */
(()=>{if(!('IntersectionObserver'in window))return;
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('pz',!e.isIntersecting)),{rootMargin:'250px 0px'});
document.querySelectorAll('section,.hx,footer.ft').forEach(el=>io.observe(el))})();
