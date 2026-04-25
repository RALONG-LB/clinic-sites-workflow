// LOADER
window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('gone'),1400));
// loaderFallback
setTimeout(()=>{const l=document.getElementById('loader');if(l)l.classList.add('gone');},3500);

// SCROLL
window.addEventListener('scroll',()=>{
  const p=(window.scrollY/(document.body.scrollHeight-window.innerHeight))*100;
  document.getElementById('spb').style.width=p+'%';
  document.getElementById('hdr').classList.toggle('sc',window.scrollY>50);
  document.getElementById('ftp').classList.toggle('vis',window.scrollY>400);
});

// MOBILE MENU
function updateMenuState(isOpen){
  const h=document.getElementById('hbg'),m=document.getElementById('mm'),o=document.getElementById('movl');
  if(h){
    h.classList.toggle('op',isOpen);
    h.setAttribute('aria-expanded',String(isOpen));
    h.setAttribute('aria-label',lang==='ar'?(isOpen?'\u0625\u063a\u0644\u0627\u0642 \u0627\u0644\u0642\u0627\u0626\u0645\u0629':'\u0641\u062a\u062d \u0627\u0644\u0642\u0627\u0626\u0645\u0629'):(isOpen?'Fermer le menu':'Ouvrir le menu'));
  }
  if(m){
    m.classList.toggle('op',isOpen);
    m.setAttribute('aria-hidden',String(!isOpen));
  }
  if(o)o.classList.toggle('op',isOpen);
  document.body.style.overflow=isOpen?'hidden':'';
}
function tM(){const m=document.getElementById('mm');updateMenuState(!(m&&m.classList.contains('op')));}
function cM(){updateMenuState(false);}
document.getElementById('movl').addEventListener('click',cM);
document.addEventListener('keydown',e=>{if(e.key==='Escape')cM();});

// LANG TOGGLE
function getStoredLang(){
  try{
    return localStorage.getItem('hc_lang')==='ar'?'ar':'fr';
  }catch(e){
    return 'fr';
  }
}

function setStoredLang(value){
  try{
    localStorage.setItem('hc_lang',value);
  }catch(e){}
}

let lang=getStoredLang();
const frEls=()=>document.querySelectorAll('.fr-t');
const arEls=()=>document.querySelectorAll('.ar-t');
function langDisplay(el){
  return ['SPAN','A','STRONG','EM','B','I','SMALL','LABEL'].includes(el.tagName)?'inline':'block';
}
function applyLang(options={}){
  const {preserveMenuState=true}=options;
  const btnHtml=lang==='fr'
    ? '<svg class="icon icon-sm" aria-hidden="true"><use href="#i-globe"/></svg> &#1593;&#1585;&#1576;&#1610;'
    : '<svg class="icon icon-sm" aria-hidden="true"><use href="#i-globe"/></svg> Francais';
  ['lbtn','mlbtn'].forEach(id=>{
    const btn=document.getElementById(id);
    if(btn)btn.innerHTML=btnHtml;
  });
  document.documentElement.lang=lang==='ar'?'ar':'fr';
  document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  frEls().forEach(e=>e.style.display=lang==='fr'?langDisplay(e):'none');
  arEls().forEach(e=>e.style.display=lang==='ar'?langDisplay(e):'none');
  const prevBtn=document.querySelector('.sc .sb:first-child');
  const nextBtn=document.querySelector('.sc .sb:last-child');
  if(prevBtn)prevBtn.setAttribute('aria-label',lang==='ar'?'\u0627\u0644\u0622\u0631\u0627\u0621 \u0627\u0644\u0633\u0627\u0628\u0642\u0629':'Avis precedents');
  if(nextBtn)nextBtn.setAttribute('aria-label',lang==='ar'?'\u0627\u0644\u0622\u0631\u0627\u0621 \u0627\u0644\u062a\u0627\u0644\u064a\u0629':'Avis suivants');
  document.querySelectorAll('.dot').forEach((d,i)=>d.setAttribute('aria-label',(lang==='ar'?'\u0639\u0631\u0636 \u0627\u0644\u0631\u0623\u064a ':'Voir l avis ')+(i+1)));
  setStoredLang(lang);
  const menu=document.getElementById('mm');
  const menuOpen=preserveMenuState&&!!(menu&&menu.classList.contains('op'));
  updateMenuState(menuOpen);
  if(document.getElementById('cstat'))uClock();
  syncOpenFaqHeights();
}
function tL(){
  const menu=document.getElementById('mm');
  const mobileMenuOpen=window.matchMedia('(max-width: 768px)').matches&&!!(menu&&menu.classList.contains('op'));
  if(mobileMenuOpen)updateMenuState(false);
  lang=lang==='fr'?'ar':'fr';
  applyLang({preserveMenuState:!mobileMenuOpen});
}
applyLang();
updateMenuState(false);

// REVEAL
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('vis');}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>ro.observe(el));

// COUNTER
const co=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const el=e.target,t=parseInt(el.dataset.t);let c=0;
  const s=Math.max(1,Math.floor(t/30));
  const i=setInterval(()=>{c=Math.min(c+s,t);el.textContent=c;if(c>=t)clearInterval(i);},40);
  co.unobserve(el);
}),{threshold:.5});
document.querySelectorAll('.num[data-t]').forEach(el=>co.observe(el));

// SLIDER
let si=0;
const cards=document.querySelectorAll('.tc');
const dotsEl=document.getElementById('sd');
let pv=1;
let tot=0;
let autoTimer=null;
let autoPaused=false;
let autoPauseTimeout=null;
let inView=true;

const calcPv=()=>window.innerWidth>1100?3:window.innerWidth>600?2:1;

function buildDots(){
  if(!dotsEl) return;
  dotsEl.innerHTML='';
  tot=Math.max(1,Math.ceil(cards.length/pv));
  for(let i=0;i<tot;i++){
    const d=document.createElement('button');
    d.type='button';
    d.className='dot'+(i===0?' on':'');
    d.setAttribute('aria-label',(lang==='ar'?'\u0639\u0631\u0636 \u0627\u0644\u0631\u0623\u064a ':'Voir l avis ')+(i+1));
    d.setAttribute('aria-current',i===0?'true':'false');
    d.onclick=()=>gs(i);
    dotsEl.appendChild(d);
  }
}

function uSl(){
  const sl=document.getElementById('tsl');
  const gap=sl?parseFloat(getComputedStyle(sl).gap||getComputedStyle(sl).columnGap||'0'):0;
  const w=cards[0]?cards[0].getBoundingClientRect().width:0;
  if(sl) sl.style.transform=`translateX(-${si*(w+gap)*pv}px)`;
  document.querySelectorAll('.dot').forEach((d,i)=>{d.classList.toggle('on',i===si);d.setAttribute('aria-current',i===si?'true':'false');});
}

function bumpAuto(){
  autoPaused=true;
  if(autoPauseTimeout)clearTimeout(autoPauseTimeout);
  autoPauseTimeout=setTimeout(()=>{autoPaused=false;},8000);
}

function sl(d,manual){
  if(manual!==false) bumpAuto();
  si=Math.max(0,Math.min(si+d,tot-1));
  uSl();
}
function gs(i,manual){
  if(manual!==false) bumpAuto();
  si=Math.max(0,Math.min(i,tot-1));
  uSl();
}

function updateSlider(){
  const newPv=calcPv();
  if(newPv!==pv){
    pv=newPv;
    buildDots();
  }
  si=Math.min(si,tot-1);
  uSl();
}

function startAuto(){
  stopAuto();
  autoTimer=setInterval(()=>{
    if(autoPaused||!inView) return;
    sl(si<tot-1?1:-(tot-1),false);
  },9000);
}
function stopAuto(){if(autoTimer){clearInterval(autoTimer);autoTimer=null;}}

updateSlider();
startAuto();

const tsWrap=document.querySelector('.ts-wrap');
if(tsWrap){
  tsWrap.addEventListener('mouseenter',()=>{autoPaused=true;});
  tsWrap.addEventListener('mouseleave',()=>{autoPaused=false;});
  tsWrap.addEventListener('touchstart',()=>{bumpAuto();},{passive:true});
}
const tsSection=document.getElementById('testimonials');
if(tsSection&&'IntersectionObserver'in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{inView=e.isIntersecting;}),{threshold:.2});
  io.observe(tsSection);
}

// FAQ
function syncOpenFaqHeights(){
  document.querySelectorAll('.fi.op .fa').forEach(panel=>{panel.style.maxHeight=panel.scrollHeight+'px';});
}
function tFaq(btn){
  const it=btn.closest('.fi'),panel=it?it.querySelector('.fa'):null,op=it&&it.classList.contains('op');
  document.querySelectorAll('.fi').forEach(i=>{
    i.classList.remove('op');
    const trigger=i.querySelector('.fq');
    const body=i.querySelector('.fa');
    if(trigger)trigger.setAttribute('aria-expanded','false');
    if(body){
      body.setAttribute('aria-hidden','true');
      body.style.maxHeight='0px';
    }
  });
  if(!op&&it&&panel){
    it.classList.add('op');
    btn.setAttribute('aria-expanded','true');
    panel.setAttribute('aria-hidden','false');
    panel.style.maxHeight=panel.scrollHeight+'px';
  }
}

// CLOCK
function uClock(){
  const n=new Date(),h=String(n.getHours()).padStart(2,'0'),m=String(n.getMinutes()).padStart(2,'0');
  document.getElementById('ch').textContent=h;
  document.getElementById('cm').textContent=m;
  const hr=n.getHours(),op=hr>=8;
  const el=document.getElementById('cstat');
  const openText=lang==='ar'?'\u0627\u0644\u0639\u064a\u0627\u062f\u0629 \u0645\u0641\u062a\u0648\u062d\u0629 \u0627\u0644\u0622\u0646':'Clinique ouverte maintenant';
  const closedText=lang==='ar'?'\u0627\u0644\u0639\u064a\u0627\u062f\u0629 \u0645\u063a\u0644\u0642\u0629':'Clinique fermee';
  if(el){el.innerHTML=op?`<span class="stat-dot stat-open"></span> ${openText}`:`<span class="stat-dot stat-closed"></span> ${closedText}`;el.style.color=op?'var(--teal)':'#ff8a80';}
}
uClock();setInterval(uClock,1000);

window.addEventListener('resize',()=>{
  updateSlider();
  syncOpenFaqHeights();
  if(window.innerWidth>768)cM();
});

// FORM
const EMAILJS_PUBLIC_KEY='WsOmRZqmjvKdKjvGF';
const EMAILJS_SERVICE_ID='service_reservation';
const EMAILJS_TEMPLATE_ID='template_aevjymq';
const CLINIC_EMAIL='laraba.borhan@gmail.com';
const RECAPTCHA_SITE_KEY='';
const MIN_FORM_FILL_MS=3500;

try{emailjs.init({publicKey:EMAILJS_PUBLIC_KEY});}catch(e){}

function setFormStatus(message,isError){
  const stat=document.getElementById('fstat');
  if(!stat)return;
  stat.textContent=message||'';
  stat.style.display=message?'block':'none';
  stat.style.color=isError?'#c62828':'var(--teal-dp)';
}

function markInvalid(el,isInvalid){
  if(el)el.classList.toggle('inv',!!isInvalid);
}

function initFormSecurity(){
  const startField=document.getElementById('fform-start');
  if(startField&&!startField.value)startField.value=String(Date.now());

  const recaptchaWrap=document.getElementById('recaptcha-wrap');
  const recaptchaBox=document.getElementById('recaptcha-box');
  const recaptchaNote=document.getElementById('recaptcha-note');

  if(RECAPTCHA_SITE_KEY&&recaptchaWrap&&recaptchaBox){
    recaptchaWrap.style.display='flex';
    recaptchaNote.style.display='block';
    recaptchaBox.setAttribute('data-sitekey',RECAPTCHA_SITE_KEY);
    if(window.grecaptcha&&typeof window.grecaptcha.render==='function'&&!recaptchaBox.dataset.rendered){
      try{
        window.grecaptcha.render(recaptchaBox,{sitekey:RECAPTCHA_SITE_KEY});
        recaptchaBox.dataset.rendered='true';
      }catch(e){}
    }
  }
}

function isValidPhone(value){
  return /^(\+?\d[\d\s]{7,18}\d)$/.test(value.trim());
}

function validateAppointmentForm(){
  const prenom=document.getElementById('fp');
  const nom=document.getElementById('fn');
  const tel=document.getElementById('ft');
  const svc=document.getElementById('fsv');
  const date=document.getElementById('fd');
  const msg=document.getElementById('fm');
  const trap=document.getElementById('fwebsite');
  const startedAt=Number(document.getElementById('fform-start').value||0);

  [prenom,nom,tel,svc,date,msg].forEach(el=>markInvalid(el,false));
  const namePattern=/^[\p{L}' -]{2,40}$/u;

  if(trap&&trap.value.trim())return{ok:false,message:'Envoi bloque.',spam:true};
  if(startedAt&&Date.now()-startedAt<MIN_FORM_FILL_MS)return{ok:false,message:'Veuillez prendre quelques secondes pour remplir le formulaire avant l envoi.',spam:true};

  if(!prenom.value.trim()||!namePattern.test(prenom.value.trim())){
    markInvalid(prenom,true);
    return{ok:false,message:'Veuillez saisir un prenom valide.'};
  }

  if(nom.value.trim()&&!namePattern.test(nom.value.trim())){
    markInvalid(nom,true);
    return{ok:false,message:'Veuillez saisir un nom valide.'};
  }

  if(!isValidPhone(tel.value)){
    markInvalid(tel,true);
    return{ok:false,message:'Veuillez saisir un numero de telephone valide.'};
  }

  if(!svc.value){
    markInvalid(svc,true);
    return{ok:false,message:'Veuillez choisir un service.'};
  }

  if(date.value){
    const selectedDate=new Date(date.value+'T00:00:00');
    const today=new Date();
    today.setHours(0,0,0,0);
    if(selectedDate<today){
      markInvalid(date,true);
      return{ok:false,message:'Veuillez choisir une date valide.'};
    }
  }

  if(msg.value.trim()&&msg.value.trim().length<6){
    markInvalid(msg,true);
    return{ok:false,message:'Votre message est trop court.'};
  }

  if(RECAPTCHA_SITE_KEY){
    const token=window.grecaptcha&&typeof window.grecaptcha.getResponse==='function'?window.grecaptcha.getResponse():'';
    if(!token)return{ok:false,message:'Veuillez valider le reCAPTCHA avant l envoi.'};
  }

  return{ok:true};
}

function subForm(){
  const prenom=document.getElementById('fp').value.trim();
  const nom=document.getElementById('fn').value.trim();
  const tel=document.getElementById('ft').value.trim();
  const svc=document.getElementById('fsv').value;
  const date=document.getElementById('fd').value;
  const heure=document.getElementById('fh').value;
  const msg=document.getElementById('fm').value.trim();
  const dob=(document.getElementById('fdob')&&document.getElementById('fdob').value)||'';
  const sex=(document.getElementById('fsex')&&document.getElementById('fsex').value)||'';

  const validation=validateAppointmentForm();
  if(!validation.ok){
    setFormStatus(validation.message||'Veuillez verifier le formulaire.',true);
    return;
  }

  setFormStatus('',false);

  const dateStr=date?new Date(date+'T00:00:00').toLocaleDateString('fr-DZ',{day:'2-digit',month:'2-digit',year:'numeric'}):'Non specifie';
  const dobStr=dob?new Date(dob+'T00:00:00').toLocaleDateString('fr-DZ',{day:'2-digit',month:'2-digit',year:'numeric'}):'';
  const now=new Date().toLocaleString('fr-DZ');

  const csvEscape=v=>v.includes(';')||v.includes('"')||v.includes('\n')?'"'+v.replace(/"/g,'""')+'"':v;
  const csvLine=
    csvEscape(nom)+';'+
    csvEscape(prenom)+';'+
    csvEscape(tel)+';'+
    csvEscape(dobStr)+';'+
    csvEscape(sex)+';'+
    csvEscape(svc||'Non specifie')+';'+
    csvEscape(dateStr)+';'+
    csvEscape(heure)+';'+
    csvEscape(msg);

  const csvHeader='Nom;Prenom;Telephone;Date_Naissance;Sexe;Motif;Date_RDV;Heure_RDV;Notes';
  const emailHtml=`
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/>
<style>
  body{font-family:Arial,sans-serif;background:#0a1320;margin:0;padding:20px 12px;color:#e8f3f6}
  .shell{width:100%;margin:0 auto;text-align:center}
  .wrap{width:50%;min-width:700px;max-width:920px;margin:0 auto;background:#101d2b;border-radius:18px;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,.45);border:1px solid rgba(115,214,222,.2);text-align:left}
  .hdr{background:linear-gradient(135deg,#00bac6 0%,#008891 55%,#0d2d45 100%);padding:24px 30px;color:#fff}
  .hdr h1{margin:0;font-size:2rem;letter-spacing:-.5px;line-height:1.08}
  .hdr p{margin:10px 0 0;opacity:.9;font-size:1rem;line-height:1.6}
  .body{padding:24px 30px;background:#101d2b}
  .badge{display:inline-block;background:rgba(0,186,198,.14);color:#9ff6ff;border:1px solid rgba(115,214,222,.35);border-radius:999px;padding:5px 12px;font-size:.8rem;font-weight:700;text-transform:uppercase;letter-spacing:.9px;margin-bottom:18px}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:18px}
  .field{background:#142536;border-radius:11px;padding:14px 14px;border:1px solid rgba(115,214,222,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.03)}
  .field label{display:block;font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.7px;color:#7bb9c2;margin-bottom:7px}
  .field span{font-size:1.04rem;font-weight:600;color:#f4fbfd;line-height:1.45}
  .msg-box{background:#2a2418;border:1px solid rgba(255,210,120,.32);border-radius:11px;padding:14px 14px;margin-bottom:18px}
  .msg-box label{display:block;font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.7px;color:#ffd479;margin-bottom:7px}
  .msg-box p{margin:0;font-size:.97rem;color:#fff0d5;line-height:1.65}
  .divider{border:none;border-top:1px solid rgba(115,214,222,.14);margin:20px 0}
  .import-section{background:#091521;border-radius:12px;padding:16px 16px;border:1px solid rgba(115,214,222,.16)}
  .import-section h3{color:#7ef2fb;margin:0 0 8px;font-size:1.08rem}
  .import-section p{color:rgba(232,243,246,.72);font-size:.88rem;line-height:1.7;margin:0 0 14px}
  .csv-box{background:#0d2233;border-radius:8px;padding:11px 12px;font-family:Consolas,Monaco,monospace;font-size:.82rem;color:#c8f7fb;word-break:break-word;line-height:1.7;border:1px solid rgba(0,186,198,.25)}
  .footer{background:#0b1825;padding:13px 30px;text-align:center;font-size:.82rem;color:#8db5bf;border-top:1px solid rgba(115,214,222,.12)}
  @media(max-width:700px){body{padding:10px 6px}.wrap{width:100%;min-width:0;border-radius:14px}.hdr,.body,.footer{padding:18px 14px}.hdr h1{font-size:1.6rem}.grid{grid-template-columns:1fr;gap:10px}}
</style>
</head>
<body>
<div class="shell">
<div class="wrap">
  <div class="hdr">
    <h1>&#128197; Nouvelle Demande de Rendez-vous</h1>
    <p>Health Clinic &mdash; &#1593;&#1610;&#1575;&#1583;&#1577; &#1575;&#1604;&#1589;&#1581;&#1577; &middot; Re&ccedil;u le ${now}</p>
  </div>
  <div class="body">
    <span class="badge">&#9679; En attente de confirmation</span>
    <div class="grid">
      <div class="field"><label>Pr&eacute;nom</label><span>${prenom}</span></div>
      <div class="field"><label>Nom</label><span>${nom||'&mdash;'}</span></div>
      <div class="field"><label>&#128222; T&eacute;l&eacute;phone</label><span>${tel}</span></div>
      <div class="field"><label>&#9898; Sexe</label><span>${sex||'&mdash;'}</span></div>
      <div class="field"><label>&#127874; Date de naissance</label><span>${dobStr||'&mdash;'}</span></div>
      <div class="field"><label>&#129658; Service souhait&eacute;</label><span>${svc||'Non sp&eacute;cifi&eacute;'}</span></div>
      <div class="field"><label>&#128197; Date pr&eacute;f&eacute;r&eacute;e</label><span>${dateStr}</span></div>
      <div class="field"><label>&#128336; Cr&eacute;neau</label><span>${heure}</span></div>
    </div>
    ${msg?`<div class="msg-box"><label>&#128172; Message du patient</label><p>${msg.replace(/</g,'&lt;').replace(/>/g,'&gt;')}</p></div>`:''}
    <hr class="divider"/>
    <div class="import-section">
      <h3>&#128190; Import Easy Clinic &mdash; Copier / Coller</h3>
      <p>Copiez la ligne ci-dessous et collez-la dans Easy Clinic :<br/><strong style="color:#fff">Fichier &rarr; Importer patients &rarr; Coller CSV</strong><br/><span style="color:rgba(255,255,255,.5);font-size:.78rem">Colonnes : Nom ; Prenom ; Telephone ; Date_Naissance ; Sexe ; Motif ; Date_RDV ; Heure_RDV ; Notes</span></p>
      <div class="csv-box">${csvLine.replace(/</g,'&lt;').replace(/>/g,'&gt;')}</div>
      <div style="margin-top:8px;padding:8px 12px;background:rgba(255,255,255,.07);border-radius:6px;font-family:monospace;font-size:.72rem;color:rgba(255,255,255,.4)">&#9432; En-t&ecirc;te: ${csvHeader}</div>
    </div>
  </div>
  <div class="footer">Health Clinic &mdash; Dr. Siari Ramzi &middot; Hay Ben Mouamer, Mila &middot; 0795 99 94 42</div>
</div>
</div>
</body>
</html>`;

  const btn=document.querySelector('#afrm .fsub');
  if(btn){btn.disabled=true;btn.textContent='Envoi en cours...';}

  emailjs.send(EMAILJS_SERVICE_ID,EMAILJS_TEMPLATE_ID,{
    to_email:CLINIC_EMAIL,
    reply_to:tel,
    subject:`[RDV] ${prenom} ${nom} - ${svc||'Consultation'} - ${dateStr}`,
    patient_name:`${prenom} ${nom}`.trim(),
    patient_tel:tel,
    service:svc||'Non specifie',
    date_rdv:dateStr,
    heure_rdv:heure,
    email_html:emailHtml,
    csv_line:csvLine,
    csv_header:csvHeader,
    message:msg||'(aucun message)'
  }).then(()=>{
    document.getElementById('stel').textContent=tel;
    const s2=document.getElementById('stel2');if(s2)s2.textContent=tel;
    document.querySelectorAll('#afrm .fg,#afrm .form-title,#afrm .fr,#afrm .fsub,#afrm .re-wrap,#afrm .re-note,#afrm #fstat').forEach(el=>el.style.display='none');
    document.getElementById('fsuc').style.display='block';
  }).catch(err=>{
    console.error('EmailJS error:',err);
    setFormStatus("L'envoi a echoue. Verifiez EmailJS ou le reCAPTCHA puis reessayez.",true);
    if(RECAPTCHA_SITE_KEY&&window.grecaptcha&&typeof window.grecaptcha.reset==='function')window.grecaptcha.reset();
    if(btn){btn.disabled=false;btn.textContent='Envoyer la demande';}
  });
}

window.addEventListener('load',initFormSecurity);

// COOKIE
function dCk(){
  document.getElementById('ck').classList.add('gone');
  try{
    localStorage.setItem('hc_ck','1');
  }catch(e){}
}
try{
  if(localStorage.getItem('hc_ck'))document.getElementById('ck').classList.add('gone');
}catch(e){}
