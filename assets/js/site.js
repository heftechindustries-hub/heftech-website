(function(){
const NS='http://www.w3.org/2000/svg';
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};

/* ---------- Hero: animated PEB frame drawing ---------- */
(function(){
  const svg=$('#frameSvg'); if(!svg)return; const N=7, dx=46, dy=-26;
  const base={l:[70,470],r:[360,470],el:[70,270],er:[360,270],rg:[215,205]};
  const P=(p,k)=>[p[0]+k*dx,p[1]+k*dy];
  const path=(pts)=>'M'+pts.map(p=>p.join(' ')).join(' L');
  const draws=[];
  // floor grid
  const g0=el('g',{stroke:'rgba(207,219,230,.12)','stroke-width':1},svg);
  for(let k=0;k<N;k++){const a=P(base.l,k),b=P(base.r,k);draws.push(el('path',{d:path([a,b])},g0))}
  draws.push(el('path',{d:path([base.l,P(base.l,N-1)])},g0));
  draws.push(el('path',{d:path([base.r,P(base.r,N-1)])},g0));
  // frames back to front
  for(let k=N-1;k>=0;k--){
    const front=k===0;
    const g=el('g',{stroke:front?'#f4b813':`rgba(207,219,230,${.22+.5*(1-k/N)})`,'stroke-width':front?3:1.4,fill:'none','stroke-linejoin':'round'},svg);
    const L=P(base.l,k),R=P(base.r,k),EL=P(base.el,k),ER=P(base.er,k),RG=P(base.rg,k);
    // tapered columns (outer + inner flange)
    draws.push(el('path',{d:path([L,EL,RG,ER,R])},g));
    const i1=[L[0]+8,L[1]],i2=[EL[0]+16,EL[1]+18],i3=[RG[0],RG[1]+14],i4=[ER[0]-16,ER[1]+18],i5=[R[0]-8,R[1]];
    draws.push(el('path',{d:path([i1,i2,i3,i4,i5]),'stroke-width':front?1.6:.8,opacity:.8},g));
    if(front){ // web stiffeners
      for(let t=1;t<6;t++){const f=t/6;
        const a=[EL[0]+(RG[0]-EL[0])*f,EL[1]+(RG[1]-EL[1])*f],b=[i2[0]+(i3[0]-i2[0])*f,i2[1]+(i3[1]-i2[1])*f];
        draws.push(el('path',{d:path([a,b]),'stroke-width':1,opacity:.6},g));
        const c=[RG[0]+(ER[0]-RG[0])*f,RG[1]+(ER[1]-RG[1])*f],d=[i3[0]+(i4[0]-i3[0])*f,i3[1]+(i4[1]-i3[1])*f];
        draws.push(el('path',{d:path([c,d]),'stroke-width':1,opacity:.6},g));
      }
    }
  }
  // purlins & girts
  const gp=el('g',{stroke:'rgba(244,184,19,.45)','stroke-width':1.2},svg);
  const along=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
  for(const f of [0,.25,.5,.75,1]){
    const s1=along(base.el,base.rg,f),s2=along(base.er,base.rg,f);
    draws.push(el('path',{d:path([s1,P(s1,N-1)])},gp));
    if(f<1)draws.push(el('path',{d:path([s2,P(s2,N-1)])},gp));
  }
  for(const f of [.33,.66]){const s=along(base.r,base.er,f);draws.push(el('path',{d:path([s,P(s,N-1)]),stroke:'rgba(207,219,230,.25)'},gp))}
  // dimension line
  const gd=el('g',{stroke:'rgba(207,219,230,.5)','stroke-width':1,'stroke-dasharray':'4 4'},svg);
  draws.push(el('path',{d:'M70 505 H360'},gd));
  el('path',{d:'M70 495v20M360 495v20',stroke:'rgba(207,219,230,.5)'},svg);
  const t=el('text',{x:215,y:528,fill:'#f4b813','font-family':'JetBrains Mono','font-size':12,'text-anchor':'middle','letter-spacing':'2'},svg);t.textContent='CLEAR SPAN · NO INTERNAL COLUMNS';
  el('path',{d:'M40 470 V270',stroke:'rgba(207,219,230,.5)','stroke-dasharray':'4 4'},svg);
  const t2=el('text',{x:30,y:370,fill:'rgba(207,219,230,.6)','font-family':'JetBrains Mono','font-size':11,'text-anchor':'middle',transform:'rotate(-90 30 370)'},svg);t2.textContent='EAVE HT';
  // animate
  draws.forEach((p,i)=>{const len=Math.ceil(p.getTotalLength()+2);p.style.setProperty('--len',len);p.classList.add('draw');p.style.animationDelay=(reduce?0:(.2+i*.035))+'s'});
  // parallax
  if(!reduce){const art=$('#frameArt');addEventListener('mousemove',e=>{const x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);art.style.transform=`translate(${x*-14}px,${y*-10}px)`},{passive:true})}
})();

/* ---------- Projects ---------- */
const pg=$('#pgrid');
if(pg)$('#filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#filters button').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;
  $$('.proj').forEach(p=>{const show=f==='all'||p.dataset.c===f||p.dataset.c==='all';p.classList.toggle('hide',!show);p.classList.toggle('feat',show&&f==='all'&&p===pg.firstElementChild)})});

/* ---------- Estimator ---------- */
if($('#q')){
const types=['Factory / Industrial Shed','Warehouse / Godown','Cold Storage / Food Plant','Commercial / Showroom','Structural Fabrication','Roofing & Cladding'];
$('#types').innerHTML=types.map((t,i)=>`<input type="radio" name="qt" id="t${i}" value="${t}"${i?'':' checked'}><label for="t${i}">${t.replace('&','&amp;')}</label>`).join('');
const L=$('#L'),W=$('#W'),H=$('#H'),plan=$('#plan');
let shown=20000;
function fmtIN(n){return Math.round(n).toLocaleString('en-IN')}
function upd(){
  [L,W,H].forEach(r=>r.style.setProperty('--v',((r.value-r.min)/(r.max-r.min)*100)+'%'));
  $('#Lo').innerHTML=L.value+'<small>ft</small>';$('#Wo').innerHTML=W.value+'<small>ft</small>';$('#Ho').innerHTML=H.value+'<small>ft</small>';
  const area=L.value*W.value;
  $('#areaSub').textContent=`≈ ${fmtIN(area*0.092903)} m² · ${L.value} × ${W.value} ft · ${H.value} ft eave`;
  const from=shown,t0=performance.now();
  (function tick(t){const k=Math.min(1,(t-t0)/400);shown=from+(area-from)*(1-Math.pow(1-k,3));$('#areaVal').textContent=fmtIN(shown);if(k<1)requestAnimationFrame(tick)})(t0);
  // plan drawing
  const maxW=380,maxH=130,s=Math.min(maxW/1000,maxH/400)*1.0;
  const sc=Math.min(maxW/L.value,maxH/W.value,s*2.6);
  const w=L.value*sc,h=W.value*sc,x=(400-w)/2,y=(150-h)/2;
  const bays=Math.max(2,Math.round(L.value/25));
  let g=`<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="#f4b813" stroke-width="2" fill="rgba(244,184,19,.06)" rx="2"/>`;
  for(let i=1;i<bays;i++){const xx=x+w*i/bays;g+=`<path d="M${xx} ${y}V${y+h}" stroke="rgba(207,219,230,.18)"/>`}
  g+=`<path d="M${x} ${y+h/2}H${x+w}" stroke="rgba(244,184,19,.5)" stroke-dasharray="3 4"/>`;
  if($('#mezz').checked)g+=`<rect x="${x+4}" y="${y+4}" width="${Math.min(w*.3,w-8)}" height="${h-8}" fill="rgba(207,219,230,.12)" stroke="rgba(207,219,230,.4)"/>`;
  if($('#crane').checked)g+=`<path d="M${x} ${y+6}H${x+w}M${x} ${y+h-6}H${x+w}" stroke="#fff" stroke-width="1.5" opacity=".6"/>`;
  plan.innerHTML=g;
}
[L,W,H,$('#mezz'),$('#crane')].forEach(r=>r.addEventListener('input',upd));upd();
$('#q').addEventListener('submit',ev=>{ev.preventDefault();
  const qn=$('#qn'),qp=$('#qp');
  if(!qn.value.trim()||!qp.value.trim()){$('#qerr').textContent='Please add your name and phone number so we can reach you.';(qn.value.trim()?qp:qn).focus();return}
  $('#qerr').textContent='';
  const type=document.querySelector('input[name=qt]:checked').value;
  const extras=[$('#crane').checked&&'EOT crane',$('#mezz').checked&&'Mezzanine',$('#erect').checked?'Erection included':'Supply only'].filter(Boolean).join(', ');
  const t=`Enquiry from website\nName: ${qn.value}\nPhone: ${qp.value}\nType: ${type}\nSize: ${L.value} x ${W.value} ft (≈ ${fmtIN(L.value*W.value)} sq ft), eave ${H.value} ft\nOptions: ${extras}\nLocation: ${$('#qs').value}`;
  track('whatsapp_estimator');
  if(w3fKey()&&!document.querySelector('#f input[name=botcheck]').checked){const fd=new FormData();fd.set('access_key',w3fKey());fd.set('subject','Estimator enquiry (sent to WhatsApp): '+qn.value.trim());fd.set('from_name','heftechindustries.com');fd.set('message',t);
    try{fetch(W3F,{method:'POST',body:fd,headers:{Accept:'application/json'},keepalive:true})}catch(e){}}
  location.href='https://wa.me/919730749731?text='+encodeURIComponent(t);
});
}
/* ---------- Enquiry form (Web3Forms) ---------- */
const W3F='https://api.web3forms.com/submit';
const w3fKey=()=>{const k=document.querySelector('#f input[name=access_key]');return k&&!/^YOUR_/.test(k.value)?k.value:''};
const track=(m)=>{window.gtag&&gtag('event','generate_lead',{method:m})};
const f=$('#f');
if(f)f.addEventListener('submit',async ev=>{ev.preventDefault();
  const n=$('#n'),p=$('#p'),e=$('#e'),m=$('#m'),st=$('#fstatus'),btn=f.querySelector('button[type=submit]');
  st.className='fstatus';
  if(!n.value.trim()){st.textContent='Please add your name.';n.focus();return}
  if(p.value.replace(/\D/g,'').length<10){st.textContent='Please add a valid phone number so we can call you back.';p.focus();return}
  if(!w3fKey()){ // not configured yet: fall back to email app
    location.href='mailto:sales@heftechindustries.com?subject='+encodeURIComponent('Website enquiry from '+n.value)+'&body='+encodeURIComponent('Name: '+n.value+'\nPhone: '+p.value+'\nEmail: '+e.value+'\n\n'+m.value);return}
  const label=btn.innerHTML;btn.disabled=true;btn.textContent='Sending…';st.textContent='';
  try{
    const fd=new FormData(f);fd.set('subject','Website enquiry: '+n.value.trim());fd.set('page',location.href);
    const r=await fetch(W3F,{method:'POST',body:fd,headers:{Accept:'application/json'}});
    const d=await r.json().catch(()=>({}));
    if(!r.ok||!d.success)throw new Error(d.message||'Request failed');
    track('contact_form');
    f.innerHTML='<h3>Thank you!</h3><p>We have received your enquiry and will call you back shortly. For anything urgent, call <a href="tel:+919730749731" style="font-weight:600;color:var(--navy)">+91 97307 49731</a>.</p>';
    f.classList.add('sent');
  }catch(err){
    st.className='fstatus err';
    st.innerHTML='Sorry, your enquiry could not be sent. Please <a href="tel:+919730749731">call +91 97307 49731</a> or <a href="https://wa.me/919730749731" target="_blank" rel="noopener">message us on WhatsApp</a>.';
    btn.disabled=false;btn.innerHTML=label;
  }
});

/* ---------- Reveal, counters, meter ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
$$('.rv').forEach(x=>io.observe(x));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const end=+e.target.dataset.count,t0=performance.now(),D=reduce?1:1600;
  (function tick(t){const k=Math.min(1,(t-t0)/D);e.target.textContent=Math.round(end*(1-Math.pow(1-k,4)));if(k<1)requestAnimationFrame(tick)})(t0)}),{threshold:.5});
$$('[data-count]').forEach(x=>cio.observe(x));
const mio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$$('#meter i').forEach(i=>i.style.width=i.dataset.w+'%');mio.disconnect()}}),{threshold:.4});
if($('#meter'))mio.observe($('#meter'));

/* ---------- Card spotlight ---------- */
$$('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));

/* ---------- Scroll: nav, progress, process rail, active link ---------- */
const nav=$('#nav'),prog=$('#prog'),steps=$('#steps'),rail=$('#rail'),stepEls=$$('.step');
const links=$$('.nav nav a.l'),secs=links.map(a=>{const h=a.getAttribute('href');return h.startsWith('#')?$(h):null});
function onScroll(){
  const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  nav.classList.toggle('scrolled',y>20);prog.style.width=(y/h*100)+'%';
  if(steps){const r=steps.getBoundingClientRect();const p=Math.max(0,Math.min(1,(innerHeight*.75-r.top)/(r.height+innerHeight*.2)));
  rail.style.setProperty('--p',p);stepEls.forEach((s,i)=>s.classList.toggle('on',p>=(i/(stepEls.length-1))*.92));}
  let cur=-1;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=i});links.forEach((a,i)=>a.classList.toggle('on',i===cur));
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ---------- Mobile menu ---------- */
const bur=$('#burger');
bur.addEventListener('click',()=>{const o=document.body.classList.toggle('menu-open');bur.setAttribute('aria-expanded',o)});
$$('#mmenu a').forEach(a=>a.addEventListener('click',()=>{document.body.classList.remove('menu-open');bur.setAttribute('aria-expanded',false)}));
})();
