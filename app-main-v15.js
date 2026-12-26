
/* ===== script-02 ===== */


(function(){
  var admin=function(){return document.body&&document.body.classList.contains('adm')};
  function mk(){
    if(document.getElementById('wm'))return;
    var a=document.createElement('div');a.id='wm';document.body.appendChild(a);
    var b=document.createElement('div');b.id='blk';document.body.appendChild(b);
    var c=document.createElement('div');c.id='prot-alert';c.innerHTML='<b>ALERT:</b> Content is protected !!';document.body.appendChild(c);
  }
  var t;
  function warn(){
    mk();var c=document.getElementById('prot-alert');c.style.display='block';
    document.body.classList.add('wmx');clearTimeout(t);
    t=setTimeout(function(){c.style.display='none';document.body.classList.remove('wmx')},1800);
  }
  function hide(){mk();document.body.classList.add('hid')}
  function show(){document.body.classList.remove('hid')}
  function okTarget(e){var n=e.target&&e.target.tagName;return n==='INPUT'||n==='TEXTAREA'}
  document.addEventListener('contextmenu',function(e){var n=e.target&&e.target.tagName;if(n==='IMG'||n==='CANVAS'||n==='VIDEO'||n==='PICTURE'||n==='svg'){e.preventDefault();warn()}},true); /* right-click is blocked only on photos; text stays copyable */
  ['dragstart'].forEach(function(ev){
    document.addEventListener(ev,function(e){if(okTarget(e)||admin())return;e.preventDefault();if(ev!=='selectstart')warn()},true)});
  document.addEventListener('keydown',function(e){
    var k=(e.key||'').toLowerCase(),ctrl=e.ctrlKey||e.metaKey;
    var bad=e.keyCode===123||k==='f12'||k==='printscreen'||
      (ctrl&&e.shiftKey&&['i','j','c','k','s'].indexOf(k)>-1)||
      (ctrl&&['u','s','p'].indexOf(k)>-1&&!okTarget(e));
    if(bad){
      e.preventDefault();e.stopPropagation();warn();
      if(k==='printscreen'){hide();try{navigator.clipboard.writeText('Protected')}catch(x){};setTimeout(show,1500)}
      return false}
  },true);
  document.addEventListener('keyup',function(e){if((e.key||'')==='PrintScreen'){hide();try{navigator.clipboard.writeText('Protected')}catch(x){};setTimeout(show,1500)}},true);
  /* screenshot / screen-record / app-switch: black screen while page is not in focus */
  document.addEventListener('visibilitychange',function(){document.hidden?hide():show()});
  window.addEventListener('pagehide',hide);
  window.addEventListener('pageshow',show);
  /* simple devtools-open detector (desktop) */
  var touch=function(){return (navigator.maxTouchPoints||0)>0||('ontouchstart' in window)||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent||'')};
  setInterval(function(){
    if(admin()||touch()){show();return}
    var w=window.outerWidth-window.innerWidth>200,h=window.outerHeight-window.innerHeight>200;
    if(w||h)hide();else if(!document.hidden)show();
  },1000);
  if(document.readyState!=='loading')mk();else document.addEventListener('DOMContentLoaded',mk);
})();


;

/* ===== script-03 ===== */


var IMG={banner:'images/img-f5d9b827f0.webp',bk:'images/img-7678173160.png',ng:'images/img-c24ec5c18d.png',su:'images/img-34b99ac995.png',club:'images/img-c87dd82c47.jpg',dept:'images/img-c28b7b1105.jpg'};
/* ======== 1) EDIT ONLY THIS BLOCK ======== */
var CFG = {
  SUPABASE_URL: 'https://abqrrdxnufuyahpbbrkf.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFicXJyZHhudWZ1eWFocGJicmtmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU0NTE1ODcsImV4cCI6MjExMTAyNzU4N30.BIws6ocppfYFlcpuwJ4o7iDJi1IzbIaUfSMAkzXu0bE',
  CLUB_NAME: 'Sonargaon University Civil Engineering Club',
  SHORT: 'SUCEC',
  BRAND: 'SU Civil Engineering Club',   // name shown in header and footer
  HERO_IMG: '',            // <- MANUAL: link of the big photo on the home page (https://...)
  FEE: 200,                // membership fee (taka)
  PAY: {bKash:'01603883700', Nagad:'01518788318'},   // payment numbers shown in the pay popup
  TRX_LEN: 10,             // TrxID must be exactly this many letters/numbers
  CHANGE_FEE: 20,          // fee (taka) to request an ID change
  EXEC_PASSWORD_FEE: 20,   // executive member password change fee (admin Portal Settings theke OFF kora jay)
  PAY_METHODS: ['bKash','Nagad'],
  /* PORTAL SWITCHES (XML control). Put a key inside [ ] to force it OFF for everyone, e.g. PORTAL_OFF: ['teacher_finance','student_events'].
     Keys: portal_student portal_teacher student_notices student_attendance student_tasks student_events student_resources teacher_finance teacher_tasks teacher_attendance teacher_notices teacher_events
     (Admin Panel -> Portal Settings has the same switches. A feature is ON only if the admin switch is ON and it is NOT listed here.) */
  PORTAL_OFF: [],
  /* GOOGLE SHEET FINANCE BACKUP. Paste the Apps Script Web App link (ends with /exec) between the quotes.
     FIN_STORE: 'supabase' = save in Supabase AND copy every entry to the Sheet.  'sheet' = use ONLY the Google Sheet (when Supabase storage is full). */
  ROLE_ALIAS: false,   // true = student / teacher / admin can use the SAME email but each gets its OWN password (see notes)
  SHEET_URL: 'https://script.google.com/macros/s/AKfycbxKd1CL4mfat5FfgRzzcbbbIkoqtd7mAAuHedvpd8uG0uxOvjQIdf9fX1-gVt3vu7vs/exec',
  EVENT_URL: 'https://script.google.com/macros/s/AKfycbz1BfFjp3EC6-OSEyb8W-t9xAU5o8rnvEcfx49q_MpKNuiWM11xbEFEXGM1T8oabFP-/exec',
  DONATE_URL: 'https://script.google.com/macros/s/AKfycbwBnGwE-nEqC1wPNRTN_dZ3dw-7wCwpIbnbKkh7AFCFAoiWU6eXU7ntT2Bq47VU-E4XYw/exec',   // MANUAL: sucec-donation-v3.gs deploy kore /exec link ekhane boshao (khali thakleo Donate page number/instruction dekhabe)
  ACCT_URL: 'https://script.google.com/macros/s/AKfycbwdY6eb4WfiFWPhhFUiZdPDXpHArizDiVjXBUEP-KIShZI7YV0TvHO3JvrmKMv6_LPw/exec',
  /* WHY-DO-YOU-WANT-TO-JOIN ANSWERS go ONLY to a Google Sheet (never shown on the site, never saved in Supabase).
     Deploy sucec-join-sheet.gs as a Web app (Anyone) and paste its /exec link here. If this is empty, the answers are saved in Admin > Messages instead (the form still works). */
  JOIN_URL: 'https://script.google.com/macros/s/AKfycbztHSLOkVhJOpzFDeMIAf8OH90o5_p26iQYa22DwaXb7hyF6DvvsItzA3tqNYgwVMnhOQ/exec',

  /* ---- WHERE THE SITE READS EVENTS / NOTICES / RULE BOOKS FROM ---- */
  BLOG_URL: 'https://sucecofficial.blogspot.com',              // keep EMPTY while the site runs on Blogger. If you move the site to GitHub, put your Blogger address here: 'https://yourblog.blogspot.com'
  CONTENT_URL: '',           // /exec link of sucec-content-archive.gs (the Drive copy). Used if Blogger is not reachable, and for Google Docs you drop into Drive
  /* ---- PREMIUM (OFF until you switch it on) ---- */
  PREMIUM_ENABLED: false,    // true = premium files and the "My Plan" page appear
  PREMIUM_PRICE: '500 tk / year',
  PREMIUM_NOTE: 'Pay by bKash or Nagad and send the TrxID to the admin. Premium starts after the admin checks it.',
  /* PHOTO RULES. PHOTO_MAX_MB = hard limit, nobody can upload a bigger photo (change the number any time).
     When Supabase photo storage is full, photos are saved in Google Drive instead. Put one /exec link per Gmail account
     (deploy sucec-photo-drive.gs in each account). They are tried in order: when one Drive is full the next is used.
     PHOTO_DRIVE_FIRST: true = use Google Drive first and Supabase only as backup. */
  PHOTO_MAX_MB: 3,
  PHOTO_DRIVE_URLS: [],
  PHOTO_DRIVE_FIRST: false,
  PORTAL_DOMAIN: 'login.sucec.club',
  FIN_STORE: 'supabase',
  DESIGNATIONS: ['General Members','General Member','Executive Members','Executive Member','Senior Executive Members','Senior Executive Member','Volunteers Coordinator','Student and Social Welfare Secretary','Food Management Secretary','Sports Secretary','Office Work Secretary','Planning and Development Secretary','Women\'s Affairs Secretary','Media and Publication Secretary','Cultural Secretary','Human Resources Secretary','Finance Secretary','Treasurer','Organizing Secretary','Head Organizer','Head of IT Department','Joint Secretary','General Secretary','Vice President','Vice President (Cultural, Food & Sports)','Vice President (Alumni & Industry Relations)','Vice President (Competition & Seminar)','Vice President (Career Development)','Vice President (Academic Affairs and Higher Studies)','Vice President (Event Management)','Vice President (Media, IT & Publication)','Vice President (Finance & Sponsorship Management)','Vice President (Research & Innovation)','Vice President (Human Resources)','Vice President (Planning & Development)','Vice President (Administration)','President','Mentor','Co-Advisor','Advisor','Chief Advisor','Lecturer','Assistant Professor','Associate Professor','Professor','Faculty Advisor','Dean & Head'],
  SESSION: '2026', VALID_THRU: 'DEC 2026',
  HERO_EVENT_TEXT: '',     // <- MANUAL: text in the LATEST EVENT box, e.g. 'Sat, 20 Dec 2026'. Leave empty = automatic from latest event
  WEBSITE: '',
  UNIVERSITY: 'Sonargaon University',
  LOGO_URL: '',            // <- MANUAL LOGO: paste your logo image link (https://...) between the quotes
  FACEBOOK: 'https://www.facebook.com/profile.php?id=61596531117950', LINKEDIN: 'https://www.linkedin.com/in/sonargaon-university-civil-club-17b539451/', INSTAGRAM: '', YOUTUBE: '',
  EMAIL: 'sucecofficial@gmail.com', PHONE: '01567900330', ADDRESS: 'Sonargaon University, Dhaka, Bangladesh',
  MAP_EMBED: '',           // Google Maps "Embed a map" src link (optional)
  TRANSLATOR_SHEET_CSV_URL: '', // optional: published Google Sheet CSV link (english,bangla,context). Background sync only; embedded dictionary works instantly without it.
  AI_SHEET_URL: 'https://script.google.com/macros/s/AKfycbxpl-X-_2Rb8axF6jYaXMfx8Ych7yjJWGgo3thZ2YQHNwrcQ7UTaY_5v6DloMx6QV_W/exec', // MANUAL: sucec-ai-translator-sheet.gs deploy kore Web app URL ta ekhane bosao. Khali thakleo AI widget + Bangla embedded answer/dictionary diye cholbe.
  EMERGENCY: [['Club president','01833534117'],['General secretary','01849760495'],['Faculty advisor','01567900330'],['Organizer secretary','01952855195']]   // <- MANUAL: put phone numbers, e.g. ['Club president','+8801XXXXXXXXX']. Empty = hidden
};
/* ========================================= */
CFG.SUPABASE_URL = String(CFG.SUPABASE_URL||'').trim().replace(/\/(rest|storage|auth)\/v1.*$/,'').replace(/\/+$/,'');
CFG.SUPABASE_ANON_KEY = String(CFG.SUPABASE_ANON_KEY||'').trim();
var LIBS={};
function lib(u){return LIBS[u]||(LIBS[u]=new Promise(function(ok,no){var e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=no;document.head.appendChild(e)}))}
function QRC(el,o){lib('https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js').then(function(){if(el)new QRCode(el,o)})}
function H2C(el,o){return lib('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js').then(function(){return window.html2canvas(el,o)})}
if(CFG.SUPABASE_URL.indexOf('http')===0){var pc=document.createElement('link');pc.rel='preconnect';pc.href=CFG.SUPABASE_URL;pc.crossOrigin='';document.head.appendChild(pc)}
CFG.SUPABASE_URL = String(CFG.SUPABASE_URL || '').replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');
var sb=null;var __blogCache={};
/* fix9 speed: public-data cache (stale-while-revalidate). Only public rows are cached;
   private keys are stripped before writing, login/member data is never cached. */
var __pubMem={};
function pubStrip(k,v){return /^(phone|email|student_id|blood_group|pay_|trx_id|user_id|login_id|password)/.test(k)?undefined:v}
function pubCacheGet(k){try{var x=JSON.parse(localStorage.getItem('sucec_pub_'+k)||'null');return (x&&x.d!==undefined&&x.t)?x:null}catch(e){return null}}
function pubCacheSet(k,d){try{localStorage.setItem('sucec_pub_'+k,JSON.stringify({t:Date.now(),d:d},pubStrip))}catch(e){}}
function pubSWR(k,ttl,fetcher,apply){
  var c=__pubMem[k]||pubCacheGet(k),applied=false;
  if(c){__pubMem[k]=c;try{apply(c.d);applied=true}catch(e){}}
  if(c&&Date.now()-c.t<ttl)return Promise.resolve(c.d);
  return Promise.resolve().then(fetcher).then(function(d){
    if(d==null)return c?c.d:null;
    var old=c?JSON.stringify(c.d,pubStrip):null,now=JSON.stringify(d,pubStrip);
    __pubMem[k]={t:Date.now(),d:d};pubCacheSet(k,d);
    if(!applied||now!==old){try{apply(d)}catch(e){}}
    return d;
  }).catch(function(){return c?c.d:null});
}
function pubFetch(k,ttl,fetcher){
  var c=__pubMem[k]||pubCacheGet(k);
  if(c&&Date.now()-c.t<ttl)return Promise.resolve(c.d);
  var fresh=Promise.resolve().then(fetcher).then(function(d){if(d!=null){__pubMem[k]={t:Date.now(),d:d};pubCacheSet(k,d)}return d}).catch(function(){return c?c.d:null});
  return c?Promise.resolve(c.d):fresh;
}
/* fix10 preview: hide/private member. Hidden = public Committee/Faculty/Home/Profile e dekhabe na, details delete hobe na. */
function isHiddenMember(m){return !!(m&&m.is_hidden===true)}
function visibleMembers(rows){return (rows||[]).filter(function(m){return !isHiddenMember(m)}).map(function(m){var k=String(m.full_name||'').trim().toLowerCase();var ph={"angila tabassum": "fac-angila-clear.jpg", "mohammad ashikur rahman": "fac-ashikur-clear.jpg", "dipte khan": "fac-dipte-clear.jpg", "hemlita mondal": "fac-hemlita-clear.jpg", "lamia tasnim imam": "fac-lamia-clear.jpg", "mobashira hossain sharna": "fac-mobashira-clear.jpg", "rafi bin shahadat": "fac-rafi-clear.jpg", "mollah siyam siraj": "fac-siyam-clear.jpg", "tamanna haque himi": "fac-tamanna-clear.jpg", "dewan tanvir ahammed": "fac-tanvir-clear.jpg", "zeba fariha": "fac-zeba-clear.jpg"};if(ph[k])m=Object.assign({},m,{photo_url:ph[k]});if(k==='rafi bin shahadat')m=Object.assign({},m,{position:'Lecturer & Coordinator'});return m})}
function clearPubMemberCache(){__pubMem={};try{Object.keys(localStorage).forEach(function(k){if(k.indexOf('sucec_pub_')===0)localStorage.removeItem(k)})}catch(e){}}
function mkSb(){try{if(CFG.SUPABASE_URL.indexOf('http')===0&&typeof supabase!=='undefined'&&supabase.createClient){sb=supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY);return true}}catch(e){sb=null}return false}
if(!mkSb()){(function retrySb(n){if(n>5)return;var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.0/dist/umd/supabase.js';s.onload=function(){if(mkSb()&&typeof route==='function'){try{route()}catch(e){}}else retrySb(n+1)};s.onerror=function(){setTimeout(function(){retrySb(n+1)},1500)};document.head.appendChild(s)})(0)}
var $ = function(s){return document.querySelector(s)};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function safeUrl(u){u=String(u||'').trim();return /^(https?:\/\/|data:image\/(png|jpe?g|webp|gif);base64,|\/?images\/[\w.\/-]+$)/i.test(u)&&u.indexOf('..')<0?esc(u):''}
function fmt(d){return d?new Date(d).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):''}
function fmtD(d){return d?new Date(d).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'}):''}
function fmtDT(d){if(!d)return '';var x=new Date(d);return fmtD(d)+', '+x.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}
function BL(){var e=document.getElementById('bl-brand');return {t:(e&&e.getAttribute('data-title'))||'',l:(e&&e.getAttribute('data-logo'))||''}}
function BRANDNAME(){return BL().t||CFG.BRAND}
function LOGO(){var u=BL().l||S.logo_url||CFG.LOGO_URL||'';return safeUrl(u)?u:IMG.club}
function HI(){return S.hero_img||CFG['HERO_IMG']}
function HEV(){return S.hero_event_text||CFG.HERO_EVENT_TEXT}
function applyBrand(){var l=$('#logo'),u=LOGO();if(u&&l){l.src=u;l.style.display='block'}$('#brandname').textContent=BRANDNAME()}
/* premium line icons (replace emojis) */
var ICO={
wallet:'<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><circle cx="16.5" cy="14.5" r="1.2"/>',
house:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/>',
pin:'<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
edit:'<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/>',
logout:'<path d="M9 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M16 8l4 4-4 4M20 12H9"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
ruler:'<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
hardhat:'<path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><path d="M14 6a6 6 0 0 1 6 6v3"/>',
building:'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
clipboard:'<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
check:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
calendar:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
tag:'<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
linkedin:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
instagram:'<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
youtube:'<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>'
};
function I(n,z,c){z=z||18;return '<svg class="i" xmlns="http://www.w3.org/2000/svg" width="'+z+'" height="'+z+'" viewBox="0 0 24 24" fill="none" stroke="'+(c||'currentColor')+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(ICO[n]||'')+'</svg>'}
var GLY={target:'◎',eye:'◉',landmark:'▦',wrench:'◈',hardhat:'⬢',trophy:'⬣',mic:'◇',heart:'♥',briefcase:'◆',monitor:'▦',flask:'⬢',ruler:'◇',book:'▦',presentation:'◈',cap:'◎',clipboard:'▦',wallet:'◆',shield:'⬣',users:'◉',building:'▦',calendar:'▦',news:'▦',image:'◈',video:'▶',play:'▶',lock:'◆',award:'⬣',help:'?',globe:'◎',mail:'✉',phone:'☎',pin:'◎',link:'◈',facebook:'f',linkedin:'in',youtube:'▶',instagram:'◎',whatsapp:'☎'};
function G(n){return '<span class="o-gly" aria-hidden="true">'+(GLY[n]||'◈')+'</span>'}
/* news = normal Blogger posts, read from the blog feed */
function loadNewsBlogger(el,n){if(!el)return;fetch(feedBase()+'/feeds/posts/default?alt=json&max-results='+n).then(function(r){return r.json()}).then(function(j){var a=((j.feed&&j.feed.entry)||[]).filter(function(e){return !(e.category||[]).some(function(c){return c.term&&['committee','notice','about','activity','facility','event'].indexOf(c.term.toLowerCase())>-1})});el.innerHTML=a.length?a.map(function(e){var c=(e.content&&e.content.$t)||(e.summary&&e.summary.$t)||'',m=/<img[^>]+src=["']([^"']+)["']/i.exec(c),img=e.media$thumbnail?e.media$thumbnail.url.replace(/\/s72-c\//,'/s640/'):(m?m[1]:''),lk=(e.link||[]).filter(function(l){return l.rel==='alternate'})[0];return '<div class="card">'+(img?'<img loading="lazy" decoding="async" class="ph" style="aspect-ratio:16/9" src="'+safeUrl(img)+'">':'<div class="o-ic" style="margin:16px 16px 0">'+G('news')+'</div>')+'<div class="b"><span class="tag">'+G('news')+' NEWS</span><h3>'+esc(e.title.$t)+'</h3><div class="muted">'+fmt(e.published.$t)+'</div><p class="muted">'+esc(c.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,110))+'</p>'+(lk?'<a class="btn sm" href="'+safeUrl(lk.href)+'">Read more</a>':'')+'</div></div>'}).join(''):(hideEmpty(el),'<p class="muted">No news yet.</p>')}).catch(function(){el.innerHTML='';hideEmpty(el)})}

/* GitHub version: News Option A (Admin Panel > News, Supabase club_news) first;
   if none / table not set up yet, fall back to the Blogger feed (Option B). */
function loadNews(el,n){
  if(!el)return;
  if(!sb){loadNewsBlogger(el,n);return}
  pubSWR('news'+n,300000,function(){
    return sb.from('club_news').select('*').eq('is_published',true).order('created_at',{ascending:false}).limit(n).then(function(r){
      var a=(r&&!r.error&&r.data)||[];if(!a.length)throw new Error('empty');return a});
  },function(a){
    if(!el||!document.body.contains(el))return;
    el.innerHTML=a.map(function(x,xi){
      return '<div class="card'+(xi===0?' news-feature':'')+'">'+(x.image_url?'<img loading="lazy" decoding="async" class="ph" style="aspect-ratio:16/9" src="'+safeUrl(x.image_url)+'">':'<div class="o-ic" style="margin:16px 16px 0">'+G('news')+'</div>')
      +'<div class="b"><span class="tag">'+G('news')+' NEWS</span><h3>'+esc(x.title)+'</h3><div class="muted">'+fmt(x.created_at)+'</div><p class="muted">'+esc(String(x.body||'').slice(0,220))+'</p>'
      +(x.link_url?'<a class="btn sm" href="'+safeUrl(x.link_url)+'" target="_blank" rel="noopener">Read more</a>':'')+'</div></div>';
    }).join('');
  }).then(function(a){if(!a||!a.length)loadNewsBlogger(el,n)});
}
function hideEmpty(el){var s=el.closest&&el.closest('section');if(s&&s.id==='s-news')s.style.display='none'}
function logoImg(){return LOGO()?'<img loading="lazy" decoding="async" src="'+safeUrl(LOGO())+'" crossorigin="anonymous" alt="logo"/>':'<div style="width:48px;height:48px;background:#fff;border-radius:10px"></div>'}
var S = {}, SESSION = null;

function init(){
  applyBrand();addPageMenu();$('#burger').innerHTML=I('menu',26);(function(){var br=$('header.top .brand'),n=0,t=0;if(!br)return;br.addEventListener('click',function(e){var now=Date.now();if(now-t>2500)n=0;t=now;n++;if(n>=5){n=0;e.preventDefault();openModal(signinHtml())}})})();
  var hd=$('header.top');window.addEventListener('scroll',function(){hd.classList.toggle('scrolled',window.scrollY>30)});
  var soc=[['Facebook',CFG.FACEBOOK],['LinkedIn',CFG.LINKEDIN],['Instagram',CFG.INSTAGRAM],['YouTube',CFG.YOUTUBE]].filter(function(x){return x[1]}).map(function(x){return '<a href="'+safeUrl(x[1])+'" target="_blank" rel="noopener">'+x[0]+'</a>'}).join(' &middot; ');
  var ic=[['globe',CFG.WEBSITE||'/'],['mail',CFG.EMAIL?'mailto:'+CFG.EMAIL:''],['facebook',CFG.FACEBOOK],['linkedin',CFG.LINKEDIN],['instagram',CFG.INSTAGRAM],['youtube',CFG.YOUTUBE]].filter(function(x){return x[1]}).map(function(x){return '<a aria-label="'+x[0]+'" href="'+esc(x[1])+'" target="_blank" rel="noopener">'+I(x[0],18)+'</a>'}).join('');
  $('#foot').innerHTML='<div><img loading="lazy" decoding="async" src="'+IMG.dept+'" alt="Department of Civil Engineering" style="height:52px;width:52px;border-radius:50%;background:#fff;object-fit:cover;margin-bottom:10px"><b>'+esc(BRANDNAME())+'</b><div>Department of Civil Engineering &middot; '+esc(CFG.UNIVERSITY)+'</div><div>'+esc(CFG.ADDRESS)+'</div>'+(CFG.EMAIL?'<div>'+esc(CFG.EMAIL)+'</div>':'')+'</div><div><h4>Quick Links</h4><a href="/#home">Home</a><a href="/#card">Member ID Card</a><a href="/#verify">Public Verification</a><a href="/#home/facilities">Facilities</a><a href="/#home/strategy">Our Strategy</a><a href="/#donate">Donate</a><a href="/#admin">Admin Portal</a></div><div><h4>Connect</h4><div class="ic">'+ic+'</div><small>&#169; '+new Date().getFullYear()+' '+esc(CFG.CLUB_NAME)+'. All rights reserved.</small></div>';
  if(!$('#app')) return;
  window.addEventListener('hashchange',route);
  try{var cs=JSON.parse(localStorage.getItem('sucec_settings')||'{}');Object.keys(cs).forEach(function(k){S[k]=cs[k]})}catch(e){}
  route();
  if(sb&&Date.now()-(+localStorage.getItem('sucec_settings_t')||0)>300000){ sb.from('site_settings').select('*').then(function(r){var before=JSON.stringify(S);(r.data||[]).forEach(function(x){S[x.key]=x.value});try{localStorage.setItem('sucec_settings',JSON.stringify(S));localStorage.setItem('sucec_settings_t',String(Date.now()))}catch(e){}if(JSON.stringify(S)!==before)route()}).catch(function(){}); sb.auth.getSession().then(function(r){SESSION=r.data.session}).catch(function(){}); }
}

var BPG=null;
function slugify(t){return String(t).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
function cleanHtml(h){return String(h||'').replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<iframe(?![^>]*(youtube\.com|youtube-nocookie\.com|google\.com\/maps))[\s\S]*?<\/iframe>/gi,'').replace(/<(form|object|embed|base|meta|link)[\s\S]*?>/gi,'').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi,'').replace(/\s(href|src|action)\s*=\s*("|')\s*(javascript:|data:text\/html|vbscript:)[\s\S]*?\2/gi,'')}
function loadPages(cb){
  if(BPG)return cb(BPG);
  fetch('/feeds/pages/default?alt=json&max-results=40').then(function(r){return r.json()}).then(function(j){
    BPG=((j.feed&&j.feed.entry)||[]).map(function(e){return {t:e.title.$t,c:(e.content&&e.content.$t)||'',s:slugify(e.title.$t)}});cb(BPG)}).catch(function(){BPG=[];cb(BPG)});
}
var SKIP_PG=['about','contact','privacy-policy'];
function addPageMenu(){
  loadPages(function(P){var m=$('#menu'),ad=m.querySelector('.adminbtn');
    P.filter(function(x){return SKIP_PG.indexOf(x.s)<0&&!m.querySelector('a[data-pg="'+x.s+'"]')}).forEach(function(x){
      var a=document.createElement('a');a.href='/#p/'+x.s;a.textContent=x.t;a.setAttribute('data-pg',x.s);m.insertBefore(a,ad)})})}
function pPage(slug){
  setApp('<section class="sec"><div class="wrap"><div class="pgc" id="pgc">Loading...</div></div></section>');
  loadPages(function(P){var x=P.filter(function(y){return y.s===slug})[0];
    $('#pgc').innerHTML=x?'<h2 class="t">'+esc(x.t)+'</h2>'+cleanHtml(x.c):'<div class="msg bad">Page not found.</div>'})}
function route(){try{routeInner()}catch(e){if(window.console)console.error(e);try{var a=document.getElementById('app');if(a)a.innerHTML='<div class="wrap" style="padding:60px 18px;text-align:center"><h2>SUCEC</h2><p>Something went wrong loading this page.</p><button class="btn" onclick="location.reload()">Reload</button></div>'}catch(x){}}window.__sucecBooted=true}
function routeInner(){closeModal();
  var h=(location.hash||'#home').slice(1).split('/'), p=h[0]||'home', arg=decodeURIComponent(h[1]||'');
  document.querySelectorAll('#menu a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='/#'+(p==='home'&&arg?p+'/'+arg:p))});
  $('#menu').classList.remove('open'); document.body.classList.toggle('adm',['admin','member','student','teacher'].indexOf(p)>-1); /* v27: sob portal ei home bar hide, rail ar upore uthbe na */
  var pages={home:pHome,about:pAbout,events:pEvents,participated:pParticipatedEvents,committee:pCommittee,faculty:pFaculty,profile:pMemberProfile,ambassadors:pAmbassadors,members:pMembers,card:pCard,verify:pCard,join:pJoin,donate:pDonate,contact:pContact,admin:pAdmin,p:pPage,event:pEventPage,notice:pNoticeDetail,rules:pRules,student:function(){pPortal('student')},teacher:function(){pPortal('teacher')},member:function(){pPortal('member')}};
  document.body.classList.toggle('hero-page',p==='home'||!pages[p]);document.body.classList.toggle('banner-page',['committee','faculty','profile'].indexOf(p)>-1); applyBrand(); (pages[p]||pHome)(arg); window.scrollTo(0,0); if(p==='home'&&arg)setTimeout(function(){homeScroll(arg)},40);
  ensureThemeToggle();setTimeout(fitNav,0);setTimeout(fitNav,350);
}
function setApp(html){$('#app').innerHTML=html;if(window.__sucecReveal)requestAnimationFrame(window.__sucecReveal)}
function noDb(){return !sb?'<div class="msg bad">Connection problem. Please check your internet connection and reload the page.</div>':''}

var BRIDGE="<div class=\"o-hbg\"><svg viewBox=\"0 0 1000 420\" preserveAspectRatio=\"xMaxYMax slice\" aria-hidden=\"true\">\n<defs>\n<linearGradient id=\"ob-sk2\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#241A6E\" stop-opacity=\"0\" /><stop offset=\".5\" stop-color=\"#3A2A9C\" stop-opacity=\".4\" /><stop offset=\".82\" stop-color=\"#B3379F\" stop-opacity=\".75\" /><stop offset=\"1\" stop-color=\"#F6A8CB\" stop-opacity=\".9\" /></linearGradient>\n<radialGradient id=\"ob-sun\" cx=\"760\" cy=\"318\" r=\"260\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#FFD6EC\" stop-opacity=\".85\" /><stop offset=\".4\" stop-color=\"#F08AC4\" stop-opacity=\".35\" /><stop offset=\"1\" stop-color=\"#B3379F\" stop-opacity=\"0\" /></radialGradient>\n<linearGradient id=\"ob-rv\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#6A3C9E\" stop-opacity=\".9\" /><stop offset=\".4\" stop-color=\"#241A6E\" /><stop offset=\"1\" stop-color=\"#05030F\" /></linearGradient>\n<pattern id=\"ob-tr\" x=\"0\" y=\"216\" width=\"40\" height=\"46\" patternUnits=\"userSpaceOnUse\"><path d=\"M0 0L20 46L40 0M0 0V46\" fill=\"none\" stroke=\"#0b0724\" stroke-width=\"2.4\" /></pattern>\n<filter id=\"ob-gl\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\"><feGaussianBlur stdDeviation=\"2.2\" /></filter>\n<filter id=\"ob-bl\"><feGaussianBlur stdDeviation=\"1.6\" /></filter>\n<clipPath id=\"ob-rc\"><rect y=\"318\" width=\"1000\" height=\"102\" /></clipPath>\n<g id=\"ob-br\"><rect x=\"0\" y=\"214\" width=\"1000\" height=\"4\" fill=\"#0b0724\" /><rect x=\"0\" y=\"216\" width=\"1000\" height=\"46\" fill=\"url(#ob-tr)\" /><rect x=\"0\" y=\"260\" width=\"1000\" height=\"4\" fill=\"#0b0724\" /><rect x=\"0\" y=\"264\" width=\"1000\" height=\"5\" fill=\"#0b0724\" /><g fill=\"#0b0724\"><path d=\"M48 266H72L67 332H53Z\" /><rect x=\"44\" y=\"263\" width=\"32\" height=\"5\" /><path d=\"M218 266H242L237 332H223Z\" /><rect x=\"214\" y=\"263\" width=\"32\" height=\"5\" /><path d=\"M388 266H412L407 332H393Z\" /><rect x=\"384\" y=\"263\" width=\"32\" height=\"5\" /><path d=\"M558 266H582L577 332H563Z\" /><rect x=\"554\" y=\"263\" width=\"32\" height=\"5\" /><path d=\"M728 266H752L747 332H733Z\" /><rect x=\"724\" y=\"263\" width=\"32\" height=\"5\" /><path d=\"M898 266H922L917 332H903Z\" /><rect x=\"894\" y=\"263\" width=\"32\" height=\"5\" /></g></g>\n<g id=\"ob-vh\" /><linearGradient id=\"ob-hb\"><stop offset=\"0\" stop-color=\"#fff3d0\" stop-opacity=\".5\" /><stop offset=\"1\" stop-color=\"#fff3d0\" stop-opacity=\"0\" /></linearGradient><linearGradient id=\"ob-bg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#150e4e\" /><stop offset=\"1\" stop-color=\"#43309a\" /></linearGradient><pattern id=\"ob-wn2\" width=\"7\" height=\"9\" patternUnits=\"userSpaceOnUse\"><rect x=\"2\" y=\"2.5\" width=\"2.6\" height=\"3.6\" fill=\"#ffd9a0\" /></pattern><g id=\"ob-car\"><path d=\"M0 -2.2V-3.6Q1 -4 3 -4.1L6 -4.3L8 -6.6Q9 -7.2 10.5 -7.2H14.5Q16 -7.2 16.8 -6.1L18.2 -4.2L19.6 -3.8Q20.2 -3.4 20.2 -2.6V-1.6H0Z\" fill=\"currentColor\" /><path d=\"M8.6 -4.5L9.8 -6.4H13V-4.5ZM13.8 -4.5V-6.4H15.6L16.9 -4.5Z\" fill=\"#9b82c9\" opacity=\".7\" /><path d=\"M0.5 -3.7Q10 -4.2 19.6 -3.7\" stroke=\"#fff\" stroke-opacity=\".22\" stroke-width=\".4\" fill=\"none\" /><circle cx=\"4.6\" cy=\"-1.9\" r=\"1.9\" fill=\"#05030F\" /><circle cx=\"4.6\" cy=\"-1.9\" r=\"0.76\" fill=\"#5a5496\" /><circle cx=\"15.8\" cy=\"-1.9\" r=\"1.9\" fill=\"#05030F\" /><circle cx=\"15.8\" cy=\"-1.9\" r=\"0.76\" fill=\"#5a5496\" /><path d=\"M20 -3.2L46 -5.2V0Z\" fill=\"url(#ob-hb)\" /><circle cx=\"19.7\" cy=\"-3.2\" r=\"1.1\" fill=\"#fff3d0\" /><circle cx=\"0.6\" cy=\"-3.2\" r=\".95\" fill=\"#ff3b4d\" /></g><g id=\"ob-bus\"><path d=\"M0 -2V-11.3Q0 -12.4 1.2 -12.4H43Q45 -12.4 46 -9.6V-2Z\" fill=\"currentColor\" /><g fill=\"#9b82c9\" opacity=\".7\"><rect x=\"3\" y=\"-10.6\" width=\"6\" height=\"4\" /><rect x=\"10\" y=\"-10.6\" width=\"6\" height=\"4\" /><rect x=\"17\" y=\"-10.6\" width=\"6\" height=\"4\" /><rect x=\"24\" y=\"-10.6\" width=\"6\" height=\"4\" /><rect x=\"31\" y=\"-10.6\" width=\"6\" height=\"4\" /><rect x=\"38\" y=\"-10.6\" width=\"6\" height=\"4\" /></g><rect x=\"0\" y=\"-5.2\" width=\"46\" height=\".6\" fill=\"#fff\" opacity=\".25\" /><circle cx=\"9\" cy=\"-2.4\" r=\"2.4\" fill=\"#05030F\" /><circle cx=\"9\" cy=\"-2.4\" r=\"0.96\" fill=\"#5a5496\" /><circle cx=\"36\" cy=\"-2.4\" r=\"2.4\" fill=\"#05030F\" /><circle cx=\"36\" cy=\"-2.4\" r=\"0.96\" fill=\"#5a5496\" /><path d=\"M46 -4L76 -6.5V0Z\" fill=\"url(#ob-hb)\" /><circle cx=\"45.5\" cy=\"-4\" r=\"1.1\" fill=\"#fff3d0\" /><circle cx=\"0.6\" cy=\"-4\" r=\".95\" fill=\"#ff3b4d\" /></g><g id=\"ob-trk\"><rect x=\"0\" y=\"-12.4\" width=\"24\" height=\"10.2\" fill=\"#3b3578\" /><rect x=\"0\" y=\"-12.4\" width=\"24\" height=\".8\" fill=\"#fff\" opacity=\".2\" /><path d=\"M25 -2.2V-9.4L29 -11.6H34.4Q36 -11.6 36 -10V-2.2Z\" fill=\"currentColor\" /><path d=\"M29.4 -9.2L31 -10.8H34V-9.2Z\" fill=\"#9b82c9\" opacity=\".7\" /><circle cx=\"5\" cy=\"-2.1\" r=\"2.1\" fill=\"#05030F\" /><circle cx=\"5\" cy=\"-2.1\" r=\"0.8400000000000001\" fill=\"#5a5496\" /><circle cx=\"10.5\" cy=\"-2.1\" r=\"2.1\" fill=\"#05030F\" /><circle cx=\"10.5\" cy=\"-2.1\" r=\"0.8400000000000001\" fill=\"#5a5496\" /><circle cx=\"30.5\" cy=\"-2.1\" r=\"2.1\" fill=\"#05030F\" /><circle cx=\"30.5\" cy=\"-2.1\" r=\"0.8400000000000001\" fill=\"#5a5496\" /><path d=\"M36 -3.2L62 -5.2V0Z\" fill=\"url(#ob-hb)\" /><circle cx=\"35.7\" cy=\"-3.2\" r=\"1.1\" fill=\"#fff3d0\" /><circle cx=\"0.6\" cy=\"-3.2\" r=\".95\" fill=\"#ff3b4d\" /></g><g id=\"ob-cy\"><rect x=\"0\" y=\"253\" width=\"28\" height=\"67\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"31\" y=\"251\" width=\"30\" height=\"69\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"64\" y=\"282\" width=\"19\" height=\"38\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"67\" y=\"274\" width=\"11\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"83\" y=\"260\" width=\"26\" height=\"60\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"110\" y=\"255\" width=\"14\" height=\"65\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"112\" y=\"247\" width=\"8\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"125\" y=\"239\" width=\"14\" height=\"81\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M132.0 239V225\" stroke=\"#33268f\" stroke-width=\"1\" opacity=\".55\" /><rect x=\"140\" y=\"274\" width=\"30\" height=\"46\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M155.0 274V260\" stroke=\"#33268f\" stroke-width=\"1\" opacity=\".55\" /><rect x=\"170\" y=\"247\" width=\"28\" height=\"73\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"198\" y=\"268\" width=\"22\" height=\"52\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"220\" y=\"252\" width=\"16\" height=\"68\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M228.0 252V238\" stroke=\"#33268f\" stroke-width=\"1\" opacity=\".55\" /><rect x=\"238\" y=\"284\" width=\"26\" height=\"36\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"264\" y=\"275\" width=\"20\" height=\"45\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"268\" y=\"267\" width=\"12\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"287\" y=\"262\" width=\"26\" height=\"58\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"315\" y=\"283\" width=\"24\" height=\"37\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"319\" y=\"275\" width=\"14\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"342\" y=\"280\" width=\"17\" height=\"40\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"345\" y=\"272\" width=\"10\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"359\" y=\"257\" width=\"28\" height=\"63\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"390\" y=\"276\" width=\"30\" height=\"44\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"423\" y=\"281\" width=\"26\" height=\"39\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"449\" y=\"251\" width=\"22\" height=\"69\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"472\" y=\"263\" width=\"19\" height=\"57\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"491\" y=\"279\" width=\"15\" height=\"41\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M491 279L506 270L506 279Z\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"508\" y=\"264\" width=\"23\" height=\"56\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"512\" y=\"256\" width=\"13\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"532\" y=\"250\" width=\"14\" height=\"70\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"547\" y=\"258\" width=\"32\" height=\"62\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"553\" y=\"250\" width=\"19\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"582\" y=\"248\" width=\"19\" height=\"72\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"602\" y=\"278\" width=\"20\" height=\"42\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"623\" y=\"258\" width=\"26\" height=\"62\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M636.0 258V244\" stroke=\"#33268f\" stroke-width=\"1\" opacity=\".55\" /><rect x=\"649\" y=\"286\" width=\"17\" height=\"34\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M649 286L666 277L666 286Z\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"669\" y=\"262\" width=\"22\" height=\"58\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"693\" y=\"277\" width=\"30\" height=\"43\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"724\" y=\"258\" width=\"21\" height=\"62\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"745\" y=\"275\" width=\"22\" height=\"45\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"749\" y=\"267\" width=\"13\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"767\" y=\"271\" width=\"16\" height=\"49\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"770\" y=\"263\" width=\"9\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"783\" y=\"270\" width=\"19\" height=\"50\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"803\" y=\"265\" width=\"16\" height=\"55\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M811.0 265V251\" stroke=\"#33268f\" stroke-width=\"1\" opacity=\".55\" /><rect x=\"821\" y=\"251\" width=\"30\" height=\"69\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"851\" y=\"266\" width=\"29\" height=\"54\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"880\" y=\"258\" width=\"16\" height=\"62\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M880 258L896 249L896 258Z\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"897\" y=\"284\" width=\"16\" height=\"36\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M897 284L913 275L913 284Z\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"913\" y=\"238\" width=\"18\" height=\"82\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M913 238L931 229L931 238Z\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"931\" y=\"284\" width=\"29\" height=\"36\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M945.5 284V270\" stroke=\"#33268f\" stroke-width=\"1\" opacity=\".55\" /><rect x=\"960\" y=\"213\" width=\"29\" height=\"107\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"992\" y=\"288\" width=\"32\" height=\"32\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"998\" y=\"280\" width=\"19\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"6\" y=\"220\" width=\"22\" height=\"100\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M6 220L28 211L28 220Z\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"31\" y=\"214\" width=\"28\" height=\"106\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"36\" y=\"206\" width=\"16\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"59\" y=\"262\" width=\"23\" height=\"58\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"63\" y=\"254\" width=\"13\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"82\" y=\"211\" width=\"29\" height=\"109\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"87\" y=\"203\" width=\"17\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"113\" y=\"248\" width=\"18\" height=\"72\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"133\" y=\"210\" width=\"28\" height=\"110\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M133 210L161 201L161 210Z\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"163\" y=\"218\" width=\"20\" height=\"102\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"184\" y=\"224\" width=\"20\" height=\"96\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"205\" y=\"256\" width=\"18\" height=\"64\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"223\" y=\"238\" width=\"16\" height=\"82\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"226\" y=\"230\" width=\"9\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"242\" y=\"246\" width=\"22\" height=\"74\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M242 246L264 237L264 246Z\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"267\" y=\"216\" width=\"24\" height=\"104\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"293\" y=\"238\" width=\"15\" height=\"82\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M293 238L308 229L308 238Z\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"308\" y=\"222\" width=\"18\" height=\"98\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"311\" y=\"214\" width=\"10\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"328\" y=\"255\" width=\"21\" height=\"65\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"349\" y=\"260\" width=\"28\" height=\"60\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"379\" y=\"248\" width=\"16\" height=\"72\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M387.0 248V234\" stroke=\"url(#ob-bg)\" stroke-width=\"1\" opacity=\"1\" /><rect x=\"396\" y=\"213\" width=\"14\" height=\"107\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"398\" y=\"205\" width=\"8\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"411\" y=\"229\" width=\"22\" height=\"91\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"434\" y=\"202\" width=\"26\" height=\"118\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"463\" y=\"216\" width=\"18\" height=\"104\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"481\" y=\"209\" width=\"26\" height=\"111\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"510\" y=\"205\" width=\"24\" height=\"115\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"534\" y=\"242\" width=\"20\" height=\"78\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"556\" y=\"232\" width=\"31\" height=\"88\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"587\" y=\"144\" width=\"25\" height=\"176\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M599.5 144V130\" stroke=\"url(#ob-bg)\" stroke-width=\"1\" opacity=\"1\" /><rect x=\"615\" y=\"211\" width=\"22\" height=\"109\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"619\" y=\"203\" width=\"13\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"637\" y=\"269\" width=\"27\" height=\"51\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M637 269L664 260L664 269Z\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"665\" y=\"254\" width=\"29\" height=\"66\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"697\" y=\"262\" width=\"29\" height=\"58\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M711.5 262V248\" stroke=\"url(#ob-bg)\" stroke-width=\"1\" opacity=\"1\" /><rect x=\"728\" y=\"252\" width=\"31\" height=\"68\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"761\" y=\"225\" width=\"23\" height=\"95\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"785\" y=\"255\" width=\"23\" height=\"65\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"811\" y=\"221\" width=\"20\" height=\"99\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"834\" y=\"268\" width=\"14\" height=\"52\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M841.0 268V254\" stroke=\"url(#ob-bg)\" stroke-width=\"1\" opacity=\"1\" /><rect x=\"848\" y=\"262\" width=\"29\" height=\"58\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"853\" y=\"254\" width=\"17\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"880\" y=\"222\" width=\"27\" height=\"98\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M893.5 222V208\" stroke=\"url(#ob-bg)\" stroke-width=\"1\" opacity=\"1\" /><rect x=\"908\" y=\"218\" width=\"24\" height=\"102\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"935\" y=\"182\" width=\"30\" height=\"138\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M950.0 182V168\" stroke=\"url(#ob-bg)\" stroke-width=\"1\" opacity=\"1\" /><rect x=\"965\" y=\"257\" width=\"22\" height=\"63\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"987\" y=\"254\" width=\"20\" height=\"66\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"470\" y=\"113\" width=\"22\" height=\"207\" fill=\"url(#ob-bg)\" /><rect x=\"473\" y=\"103\" width=\"16\" height=\"11\" fill=\"url(#ob-bg)\" /><path d=\"M481 103V79\" stroke=\"#1a1356\" stroke-width=\"1.4\" /><circle class=\"o-bk\" cx=\"481\" cy=\"79\" r=\"1.8\" fill=\"#ff3b4d\" /><rect x=\"470\" y=\"113\" width=\"22\" height=\"205\" fill=\"url(#ob-wn2)\" opacity=\".5\" /><rect x=\"622\" y=\"128\" width=\"20\" height=\"192\" fill=\"url(#ob-bg)\" /><rect x=\"625\" y=\"118\" width=\"14\" height=\"11\" fill=\"url(#ob-bg)\" /><path d=\"M632 118V94\" stroke=\"#1a1356\" stroke-width=\"1.4\" /><circle class=\"o-bk\" cx=\"632\" cy=\"94\" r=\"1.8\" fill=\"#ff3b4d\" /><rect x=\"622\" y=\"128\" width=\"20\" height=\"190\" fill=\"url(#ob-wn2)\" opacity=\".5\" /><rect x=\"820\" y=\"103\" width=\"24\" height=\"217\" fill=\"url(#ob-bg)\" /><rect x=\"823\" y=\"93\" width=\"18\" height=\"11\" fill=\"url(#ob-bg)\" /><path d=\"M832 93V69\" stroke=\"#1a1356\" stroke-width=\"1.4\" /><circle class=\"o-bk\" cx=\"832\" cy=\"69\" r=\"1.8\" fill=\"#ff3b4d\" /><rect x=\"820\" y=\"103\" width=\"24\" height=\"215\" fill=\"url(#ob-wn2)\" opacity=\".5\" /><rect x=\"930\" y=\"143\" width=\"20\" height=\"177\" fill=\"url(#ob-bg)\" /><rect x=\"933\" y=\"133\" width=\"14\" height=\"11\" fill=\"url(#ob-bg)\" /><path d=\"M940 133V109\" stroke=\"#1a1356\" stroke-width=\"1.4\" /><circle class=\"o-bk\" cx=\"940\" cy=\"109\" r=\"1.8\" fill=\"#ff3b4d\" /><rect x=\"930\" y=\"143\" width=\"20\" height=\"175\" fill=\"url(#ob-wn2)\" opacity=\".5\" /><g stroke=\"#1a1356\" fill=\"none\" stroke-width=\"1.3\"><path d=\"M560 318V153 M567 318V153\" /><path d=\"M560 153L567 165\" /><path d=\"M567 165L560 177\" /><path d=\"M560 177L567 189\" /><path d=\"M567 189L560 201\" /><path d=\"M560 201L567 213\" /><path d=\"M567 213L560 225\" /><path d=\"M560 225L567 237\" /><path d=\"M567 237L560 249\" /><path d=\"M560 249L567 261\" /><path d=\"M567 261L560 273\" /><path d=\"M560 273L567 285\" /><path d=\"M567 285L560 297\" /><path d=\"M560 297L567 309\" /><path d=\"M567 309L560 321\" /><path d=\"M530 153H615 M563 137L530 153M563 137L615 153\" /><path d=\"M608 153V179\" /></g><rect x=\"570\" y=\"228\" width=\"5\" height=\"90\" fill=\"#1a1356\" /><g stroke=\"#1a1356\" stroke-width=\"1.3\" fill=\"none\"><path d=\"M906 260L897 318M906 260L915 318M899 278H913 M898 292H914 M892 270H920 M892 270L897 278\" /></g><g stroke=\"#1a1356\" stroke-width=\"1.3\" fill=\"none\"><path d=\"M976 260L967 318M976 260L985 318M969 278H983 M968 292H984 M962 270H990 M962 270L967 278\" /></g><path d=\"M906 270Q940 280 976 270\" stroke=\"#1a1356\" fill=\"none\" stroke-width=\".8\" /></g></defs>\n<rect width=\"1000\" height=\"318\" fill=\"url(#ob-sk2)\" /><rect width=\"1000\" height=\"318\" fill=\"url(#ob-sun)\" /><circle cx=\"120\" cy=\"40\" r=\"0.9\" fill=\"#fff\" opacity=\".5\" /><circle cx=\"310\" cy=\"90\" r=\"0.7\" fill=\"#fff\" opacity=\".5\" /><circle cx=\"470\" cy=\"30\" r=\"1.0\" fill=\"#fff\" opacity=\".5\" /><circle cx=\"620\" cy=\"70\" r=\"0.8\" fill=\"#fff\" opacity=\".5\" /><circle cx=\"850\" cy=\"38\" r=\"0.9\" fill=\"#fff\" opacity=\".5\" /><circle cx=\"930\" cy=\"110\" r=\"0.7\" fill=\"#fff\" opacity=\".5\" /><circle cx=\"700\" cy=\"22\" r=\"0.8\" fill=\"#fff\" opacity=\".5\" />\n<path d=\"M0 318V308Q80 299 160 309T330 308T520 311T700 306T900 309T1000 305V318Z\" fill=\"#1a1356\" opacity=\".85\" />\n<use href=\"#ob-cy\" /><rect y=\"304\" width=\"1000\" height=\"16\" fill=\"#F6A8CB\" opacity=\".18\" filter=\"url(#ob-bl)\" />\n<rect y=\"318\" width=\"1000\" height=\"102\" fill=\"url(#ob-rv)\" /><ellipse cx=\"760\" cy=\"332\" rx=\"110\" ry=\"1.6\" fill=\"#ffd0ea\" opacity=\".3\" /><ellipse cx=\"730\" cy=\"346\" rx=\"70\" ry=\"1.6\" fill=\"#ffd0ea\" opacity=\".3\" /><ellipse cx=\"800\" cy=\"360\" rx=\"50\" ry=\"1.6\" fill=\"#ffd0ea\" opacity=\".3\" /><ellipse cx=\"750\" cy=\"376\" rx=\"36\" ry=\"1.6\" fill=\"#ffd0ea\" opacity=\".3\" /><ellipse cx=\"780\" cy=\"395\" rx=\"24\" ry=\"1.6\" fill=\"#ffd0ea\" opacity=\".3\" />\n<g clip-path=\"url(#ob-rc)\"><use href=\"#ob-cy\" transform=\"translate(0,636) scale(1,-1)\" opacity=\".2\" filter=\"url(#ob-bl)\" /><use href=\"#ob-br\" transform=\"translate(0,636) scale(1,-1)\" opacity=\".28\" filter=\"url(#ob-bl)\" /></g>\n<use href=\"#ob-br\" />\n<g fill=\"#ffe2b0\" filter=\"url(#ob-gl)\"><circle cx=\"8\" cy=\"258\" r=\"1.4\" /><circle cx=\"30\" cy=\"258\" r=\"1.4\" /><circle cx=\"52\" cy=\"258\" r=\"1.4\" /><circle cx=\"74\" cy=\"258\" r=\"1.4\" /><circle cx=\"96\" cy=\"258\" r=\"1.4\" /><circle cx=\"118\" cy=\"258\" r=\"1.4\" /><circle cx=\"140\" cy=\"258\" r=\"1.4\" /><circle cx=\"162\" cy=\"258\" r=\"1.4\" /><circle cx=\"184\" cy=\"258\" r=\"1.4\" /><circle cx=\"206\" cy=\"258\" r=\"1.4\" /><circle cx=\"228\" cy=\"258\" r=\"1.4\" /><circle cx=\"250\" cy=\"258\" r=\"1.4\" /><circle cx=\"272\" cy=\"258\" r=\"1.4\" /><circle cx=\"294\" cy=\"258\" r=\"1.4\" /><circle cx=\"316\" cy=\"258\" r=\"1.4\" /><circle cx=\"338\" cy=\"258\" r=\"1.4\" /><circle cx=\"360\" cy=\"258\" r=\"1.4\" /><circle cx=\"382\" cy=\"258\" r=\"1.4\" /><circle cx=\"404\" cy=\"258\" r=\"1.4\" /><circle cx=\"426\" cy=\"258\" r=\"1.4\" /><circle cx=\"448\" cy=\"258\" r=\"1.4\" /><circle cx=\"470\" cy=\"258\" r=\"1.4\" /><circle cx=\"492\" cy=\"258\" r=\"1.4\" /><circle cx=\"514\" cy=\"258\" r=\"1.4\" /><circle cx=\"536\" cy=\"258\" r=\"1.4\" /><circle cx=\"558\" cy=\"258\" r=\"1.4\" /><circle cx=\"580\" cy=\"258\" r=\"1.4\" /><circle cx=\"602\" cy=\"258\" r=\"1.4\" /><circle cx=\"624\" cy=\"258\" r=\"1.4\" /><circle cx=\"646\" cy=\"258\" r=\"1.4\" /><circle cx=\"668\" cy=\"258\" r=\"1.4\" /><circle cx=\"690\" cy=\"258\" r=\"1.4\" /><circle cx=\"712\" cy=\"258\" r=\"1.4\" /><circle cx=\"734\" cy=\"258\" r=\"1.4\" /><circle cx=\"756\" cy=\"258\" r=\"1.4\" /><circle cx=\"778\" cy=\"258\" r=\"1.4\" /><circle cx=\"800\" cy=\"258\" r=\"1.4\" /><circle cx=\"822\" cy=\"258\" r=\"1.4\" /><circle cx=\"844\" cy=\"258\" r=\"1.4\" /><circle cx=\"866\" cy=\"258\" r=\"1.4\" /><circle cx=\"888\" cy=\"258\" r=\"1.4\" /><circle cx=\"910\" cy=\"258\" r=\"1.4\" /><circle cx=\"932\" cy=\"258\" r=\"1.4\" /><circle cx=\"954\" cy=\"258\" r=\"1.4\" /><circle cx=\"976\" cy=\"258\" r=\"1.4\" /><circle cx=\"998\" cy=\"258\" r=\"1.4\" /></g><g fill=\"#ffe9c4\"><circle cx=\"8\" cy=\"258\" r=\"1.4\" /><circle cx=\"30\" cy=\"258\" r=\"1.4\" /><circle cx=\"52\" cy=\"258\" r=\"1.4\" /><circle cx=\"74\" cy=\"258\" r=\"1.4\" /><circle cx=\"96\" cy=\"258\" r=\"1.4\" /><circle cx=\"118\" cy=\"258\" r=\"1.4\" /><circle cx=\"140\" cy=\"258\" r=\"1.4\" /><circle cx=\"162\" cy=\"258\" r=\"1.4\" /><circle cx=\"184\" cy=\"258\" r=\"1.4\" /><circle cx=\"206\" cy=\"258\" r=\"1.4\" /><circle cx=\"228\" cy=\"258\" r=\"1.4\" /><circle cx=\"250\" cy=\"258\" r=\"1.4\" /><circle cx=\"272\" cy=\"258\" r=\"1.4\" /><circle cx=\"294\" cy=\"258\" r=\"1.4\" /><circle cx=\"316\" cy=\"258\" r=\"1.4\" /><circle cx=\"338\" cy=\"258\" r=\"1.4\" /><circle cx=\"360\" cy=\"258\" r=\"1.4\" /><circle cx=\"382\" cy=\"258\" r=\"1.4\" /><circle cx=\"404\" cy=\"258\" r=\"1.4\" /><circle cx=\"426\" cy=\"258\" r=\"1.4\" /><circle cx=\"448\" cy=\"258\" r=\"1.4\" /><circle cx=\"470\" cy=\"258\" r=\"1.4\" /><circle cx=\"492\" cy=\"258\" r=\"1.4\" /><circle cx=\"514\" cy=\"258\" r=\"1.4\" /><circle cx=\"536\" cy=\"258\" r=\"1.4\" /><circle cx=\"558\" cy=\"258\" r=\"1.4\" /><circle cx=\"580\" cy=\"258\" r=\"1.4\" /><circle cx=\"602\" cy=\"258\" r=\"1.4\" /><circle cx=\"624\" cy=\"258\" r=\"1.4\" /><circle cx=\"646\" cy=\"258\" r=\"1.4\" /><circle cx=\"668\" cy=\"258\" r=\"1.4\" /><circle cx=\"690\" cy=\"258\" r=\"1.4\" /><circle cx=\"712\" cy=\"258\" r=\"1.4\" /><circle cx=\"734\" cy=\"258\" r=\"1.4\" /><circle cx=\"756\" cy=\"258\" r=\"1.4\" /><circle cx=\"778\" cy=\"258\" r=\"1.4\" /><circle cx=\"800\" cy=\"258\" r=\"1.4\" /><circle cx=\"822\" cy=\"258\" r=\"1.4\" /><circle cx=\"844\" cy=\"258\" r=\"1.4\" /><circle cx=\"866\" cy=\"258\" r=\"1.4\" /><circle cx=\"888\" cy=\"258\" r=\"1.4\" /><circle cx=\"910\" cy=\"258\" r=\"1.4\" /><circle cx=\"932\" cy=\"258\" r=\"1.4\" /><circle cx=\"954\" cy=\"258\" r=\"1.4\" /><circle cx=\"976\" cy=\"258\" r=\"1.4\" /><circle cx=\"998\" cy=\"258\" r=\"1.4\" /></g>\n<g class=\"o-veh\"><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-0s\"><g transform=\"translate(-80,264)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/><image href=\"veh-6c99342d.webp\" x=\"0\" y=\"-7.7\" width=\"22\" height=\"7.7\"/></g></g><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-4s\"><g transform=\"translate(-80,264)\"><path d=\"M42.9 -3.4L69.4 -5.8V0Z\" fill=\"url(#ob-hb)\"/><image href=\"veh-0b80514b.webp\" x=\"0\" y=\"-15\" width=\"43.4\" height=\"15.5\"/></g></g><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-26s\"><g transform=\"translate(-80,264)\"><path d=\"M44.67 -3.4L71.17 -5.8V0Z\" fill=\"url(#ob-hb)\"/><image href=\"veh-fc226f25.webp\" x=\"0\" y=\"-13.5\" width=\"45.17\" height=\"14\"/></g></g><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-8s\"><g transform=\"translate(-80,264)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/><g transform=\"translate(22,0) scale(-1,1)\"><image href=\"veh-06be847f.webp\" x=\"0\" y=\"-7.37\" width=\"22\" height=\"7.37\"/></g></g></g><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-11s\"><g transform=\"translate(-80,264)\"><path d=\"M35.1 -3.4L61.6 -5.8V0Z\" fill=\"url(#ob-hb)\"/><image href=\"veh-yell01.webp\" x=\"0\" y=\"-14.28\" width=\"35.6\" height=\"14.28\"/></g></g><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-16s\"><g transform=\"translate(-80,264)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/><g transform=\"translate(22,0) scale(-1,1)\"><image href=\"veh-f67fd4c4.webp\" x=\"0\" y=\"-7.37\" width=\"22\" height=\"7.37\"/></g></g></g><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-18.5s\"><g transform=\"translate(-80,264)\"><path d=\"M35.1 -3.4L61.6 -5.8V0Z\" fill=\"url(#ob-hb)\"/><image href=\"veh-yash01.webp\" x=\"0\" y=\"-14.29\" width=\"35.6\" height=\"14.29\"/></g></g><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-21s\"><g transform=\"translate(-80,264)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/><image href=\"veh-6c99342d.webp\" x=\"0\" y=\"-7.7\" width=\"22\" height=\"7.7\"/></g></g><g class=\"o-ml\" style=\"animation-duration:26s;animation-delay:-2s\"><g transform=\"translate(1080,267)\"><g transform=\"scale(-1,1)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/></g><g transform=\"translate(-22,0)\"><image href=\"veh-06be847f.webp\" x=\"0\" y=\"-7.37\" width=\"22\" height=\"7.37\"/></g></g></g><g class=\"o-ml\" style=\"animation-duration:26s;animation-delay:-6s\"><g transform=\"translate(1080,267)\"><g transform=\"scale(-1,1)\"><path d=\"M35.63 -3.4L62.13 -5.8V0Z\" fill=\"url(#ob-hb)\"/></g><g transform=\"scale(-1,1)\"><image href=\"veh-a01b04c0.webp\" x=\"0\" y=\"-14\" width=\"36.13\" height=\"14.5\"/></g></g></g><g class=\"o-ml\" style=\"animation-duration:26s;animation-delay:-10s\"><g transform=\"translate(1080,267)\"><g transform=\"scale(-1,1)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/></g><g transform=\"translate(-22,0)\"><image href=\"veh-f67fd4c4.webp\" x=\"0\" y=\"-7.37\" width=\"22\" height=\"7.37\"/></g></g></g><g class=\"o-ml\" style=\"animation-duration:26s;animation-delay:-14s\"><g transform=\"translate(1080,267)\"><g transform=\"scale(-1,1)\"><path d=\"M45.35 -3.4L71.85 -5.8V0Z\" fill=\"url(#ob-hb)\"/></g><g transform=\"translate(-45.85,0)\"><image href=\"veh-5f7c7915.webp\" x=\"0\" y=\"-15.13\" width=\"45.85\" height=\"15.63\"/></g></g></g><g class=\"o-ml\" style=\"animation-duration:26s;animation-delay:-16.6s\"><g transform=\"translate(1080,267)\"><g transform=\"scale(-1,1)\"><path d=\"M46.7 -3.4L73.2 -5.8V0Z\" fill=\"url(#ob-hb)\"/></g><g transform=\"translate(-47.2,0)\"><image href=\"veh-3f77171a.webp\" x=\"0\" y=\"-19.5\" width=\"47.2\" height=\"20\"/></g></g></g><g class=\"o-ml\" style=\"animation-duration:26s;animation-delay:-19s\"><g transform=\"translate(1080,267)\"><g transform=\"scale(-1,1)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/></g><g transform=\"scale(-1,1)\"><image href=\"veh-6c99342d.webp\" x=\"0\" y=\"-7.7\" width=\"22\" height=\"7.7\"/></g></g></g><g class=\"o-ml\" style=\"animation-duration:26s;animation-delay:-23s\"><g transform=\"translate(1080,267)\"><g transform=\"scale(-1,1)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/></g><g transform=\"translate(-22,0)\"><image href=\"veh-06be847f.webp\" x=\"0\" y=\"-7.37\" width=\"22\" height=\"7.37\"/></g></g></g></g>\n</svg><span class=\"o-cap\">Padma Multipurpose Bridge · 6.15 km</span></div>";

/* ---------- HOME (orca dark design + live Supabase data) ---------- */
ICO.target='<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>';
ICO.eye='<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>';
ICO.landmark='<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>';
ICO.wrench='<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>';
ICO.trophy='<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>';
ICO.mic='<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>';
ICO.heart='<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>';
ICO.briefcase='<rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>';
ICO.monitor='<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>';
ICO.flask='<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>';
ICO.book='<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>';
ICO.presentation='<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>';
ICO.cap='<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>';
ICO.arrow='<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>';
ICO.image='<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>';
ICO.help='<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>';
ICO.lock='<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>';
ICO.news='<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0V9"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/>';
ICO.compass='<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>';
ICO.link2='<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>';
ICO.play='<polygon points="6 3 20 12 6 21 6 3"/>';
ICO.video='<path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/>';
ICO.award='<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>';
ICO.pin='<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>';
ICO.phone='<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>';
var HOMEARG='',HOMET=0;
function homeScroll(a){var el=document.getElementById('s-'+a);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}
function oCard(ic,t,p){return '<div class="o-c"><div class="o-ic">'+G(ic)+'</div><h3>'+t+'</h3><p>'+p+'</p></div>'}
function oSec(id,alt,eyebrow,t,sub,inner){var ic={about:'landmark',activities:'wrench',events:'calendar',news:'news',team:'users',gallery:'image',facilities:'building',strategy:'target'}[id];return '<section'+(alt?' class="o-alt"':'')+' id="s-'+id+'"><div class="o-w"><div class="o-head">'+(ic?'<span class="o-hic">'+G(ic)+'</span>':'')+'<div class="o-head-txt">'+(eyebrow?'<div class="o-eyebrow">'+eyebrow+'</div>':'')+'<h2>'+t+'</h2><p class="o-sub">'+sub+'</p></div></div>'+inner+'</div></section>'}
function oEvents0(a){
  if(!a.length)return '<p class="o-sub">No events published yet. Check back soon.</p>';
  var now=Date.now();
  return '<div class="o-g2">'+a.map(function(e){
    var d=e.event_date?new Date(e.event_date):null,up=d&&evState(e).k!=="ended";
    return '<div class="o-c o-ev"><div class="o-dt">'+(d?'<b>'+('0'+d.getDate()).slice(-2)+'</b><span>'+d.toLocaleDateString('en-GB',{month:'short'})+'</span>':'<b>TBA</b><span>&nbsp;</span>')+'</div><div><span class="o-bd '+(up?'o-up':'o-pro')+'">'+(up?(evState(e).k==="live"?"Live now":"Upcoming"):"Past")+'</span> <span class="o-bd o-free">'+esc(e.category||'Event')+'</span><h3 style="margin:0 0 4px">'+esc(e.title)+'</h3>'
      +'<p>'+esc((e.description||'').slice(0,120))+'</p><p style="font-size:13px;margin-top:6px">'+(d?fmtDT(e.event_date):'')+(e.venue?' &bull; '+'<span style="color:#c2189e">◎</span>'+' '+esc(e.venue):'')+'</p>'
      +evTimer(e)+evRegBtn(e,"o-btn","display:inline-block;margin-top:10px;padding:7px 14px;font-size:12px")+'</div></div>'}).join('')+'</div>';
}
function oGallery(a){
  if(!a.length)return '<p class="o-sub">No photos yet. Event photos will appear here.</p>';
  return '<div class="o-gal">'+a.map(function(g){return '<div><img loading="lazy" alt="'+esc(g.caption||'Club photo')+'" src="'+safeUrl(g.image_url)+'">'+(g.caption?'<span>'+G('image')+' '+esc(g.caption)+'</span>':'')+'</div>'}).join('')+'</div>';
}
function oTeam(a){
  return '<div class="o-g o-team">'+a.map(function(m){
    var ini=String(m.full_name||'?').trim().split(/\s+/).slice(0,2).map(function(w){return w.charAt(0).toUpperCase()}).join('');
    var ph=m.photo_url&&safeUrl(m.photo_url);
    return '<div class="o-c"><div class="o-pp'+(m._blog?' pst':'')+'">'+(ph?'<img loading="lazy" alt="'+esc(m.full_name)+'" src="'+ph+'">':esc(ini))+'</div><h3><a href="#profile/'+encodeURIComponent(m.member_code||m.full_name)+'" onclick="location.hash=this.getAttribute(\'href\');route();return false" style="color:inherit;text-decoration:none">'+esc(m.full_name)+'</a></h3>'+(m.position?'<p class="o-pos"><span>'+esc(m.position)+'</span></p>':'')+(m.batch?'<p class="o-batch">Batch '+esc(m.batch)+'</p>':'')
      +'<div class="o-tl2">'+(m.facebook_url?'<a data-soc="facebook" data-n="'+esc(m.full_name)+'" target="_blank" rel="noopener" href="'+safeUrl(m.facebook_url)+'">'+FBI+'</a>':'')+(m.linkedin_url?'<a data-soc="linkedin" data-n="'+esc(m.full_name)+'" target="_blank" rel="noopener" href="'+safeUrl(m.linkedin_url)+'">'+LII+'</a>':'')+''+'</div></div>'}).join('')+'</div>';
}
function homeFeaturedCommittee(rows,allRows){
  rows=rows||[];allRows=allRows||[];
  function parts(m){return String((m&&m.position)||(m&&m.designation)||'').toLowerCase().split(/\s*[,&\/]\s*/).map(function(p){return p.trim()})}
  function has(m,fn){return parts(m).some(fn)}
  var dean=rows.filter(function(m){return /dean/.test(String((m.position||'')+' '+(m.designation||'')).toLowerCase())})[0]||null;
  if(!dean){var d=deanInfo();dean=allRows.filter(function(m){return /dean/.test(String((m.position||'')+' '+(m.designation||'')).toLowerCase())})[0]||allRows.filter(function(m){return String(m.full_name||'').trim().toLowerCase()===d.name.trim().toLowerCase()})[0]||{full_name:d.name,position:'Dean & Head',photo_url:d.photo_url,member_code:d.name};
    if(dean&&!/dean/i.test(String(dean.position||'')))dean=Object.assign({},dean,{position:'Dean & Head'});}
  var pres=rows.filter(function(m){return has(m,function(p){return p==='president'})})[0]||null;
  var vp=sortCommittee(rows.filter(function(m){return has(m,function(p){return p.indexOf('vice president')===0})}))[0]||null;
  var os=rows.filter(function(m){return has(m,function(p){return p==='organizing secretary'})})[0]||null;
  var seen={},out=[];
  [dean,pres,vp,os].forEach(function(m){if(!m||!m.full_name)return;var k=String(m.member_code||m.full_name).toLowerCase();if(seen[k])return;seen[k]=1;out.push(m)});
  return out;
}
function pHome0(arg){
  HOMEARG=arg||'';HOMET=Date.now();
  var uni=esc(CFG.UNIVERSITY||''),fee=CFG.FEE||200;
  var emg=(CFG.EMERGENCY||[]).filter(function(x){return x[1]}).map(function(x){return '<b>'+esc(x[0])+':</b> '+esc(x[1])}).concat(['<b>National emergency:</b> 999']).join('<br>');
  var socials=[['Facebook',CFG.FACEBOOK,'facebook'],['LinkedIn',CFG.LINKEDIN,'linkedin'],['Instagram',CFG.INSTAGRAM,'instagram'],['YouTube',CFG.YOUTUBE,'youtube']].filter(function(x){return x[1]}).map(function(x){return '<a href="'+safeUrl(x[1])+'" target="_blank" rel="noopener"><span>'+G(x[2])+x[0]+'</span><span>'+'<span class="o-gly" style="color:#e754c8">→</span>'+'</span></a>'}).join('');
  var contactLinks=(CFG.EMAIL?'<a href="mailto:'+esc(CFG.EMAIL)+'"><span>'+G('mail')+esc(CFG.EMAIL)+'</span><span>'+'<span class="o-gly" style="color:#e754c8">→</span>'+'</span></a>':'')
    +(CFG.PHONE?'<a href="tel:'+esc(CFG.PHONE)+'"><span>'+G('phone')+esc(CFG.PHONE)+'</span><span>'+'<span class="o-gly" style="color:#e754c8">→</span>'+'</span></a>':'')
    +'<a href="#contact"><span>'+G('mail')+'Send us a message</span><span>'+'<span class="o-gly" style="color:#e754c8">→</span>'+'</span></a>';
  var adv=(S.advisor_message&&S.advisor_message.indexOf('Write the advisor')<0)?'<div class="o-c o-adv"><h3>Message from the Faculty Advisor</h3><p>'+esc(S.advisor_message)+'</p><p style="margin-top:10px"><b><a href="#profile/'+encodeURIComponent(S.advisor_name||'')+'" style="color:inherit;text-decoration:none">'+esc(S.advisor_name||'')+'</a></b><br>'+esc(S.advisor_title||'')+'</p></div>':'';
  var h='<div class="oh">'
  +'<section class="o-hero" id="s-home">'+BRIDGE+'<div class="o-w"><div class="o-hg"><div class="o-hl">'
  +'<div class="o-lg"><img loading="lazy" decoding="async" class="o-hl-logo" style="width:130px;height:130px" onerror="this.onerror=null;this.src=IMG.club" src="'+safeUrl(LOGO())+'" alt="'+esc(CFG.SHORT)+' club logo"><img loading="lazy" decoding="async" class="o-pill" src="'+IMG.su+'" alt="'+uni+'"></div>'
  +'<span class="o-tag">EST. '+esc(S.founded_year||'2026')+' // '+uni.toUpperCase()+'</span>'
  +'<h1>'+esc(CFG.SHORT)+'<br><span style="font-size:.48em;font-weight:500;color:var(--mu);line-height:1.3;display:block;margin-top:6px">'+esc(CFG.CLUB_NAME)+'</span></h1>'
  +'<p>'+esc(S.hero_text||'SUCEC is the official student club of the Department of Civil Engineering. Build ideas, shape the future, and grow with fellow engineers.')+'</p>'
  +'<div class="o-row"><a class="o-btn" href="#join">Join the club &amp; get ID</a><a class="o-btn o-o" href="#events">See upcoming events</a></div>'
  +'<div class="o-chip">LATEST EVENT <b id="hn">'+esc(HEV()||'TBA')+'</b></div>'
  +'</div></div><div class="o-stats" id="st"></div></div></section>'
  +'<div id="tk"></div>'
  +'<section id="s-stats"><div class="o-w"><div class="o-head o-head-noic"><div class="o-head-txt"><div class="o-eyebrow">The club in numbers</div><h2>Built by students, growing every semester</h2><p class="o-sub">A quick look at the strength of the club, from live club records.</p></div></div><div class="o-pstats" id="pst"><p class="o-sub">Loading...</p></div></div></section>'
  +oSec('about',1,'About the club','Who we are and what we stand for','Our mission, vision and story.','<div class="o-g">'
    +oCard('target','Our mission',esc(S.mission||'Bring civil engineering students together through hands-on learning, industry exposure, and community projects.'))
    +oCard('eye','Our vision',esc(S.vision||'To be the most active student engineering community in the university, producing skilled and responsible engineers.'))
    +oCard('landmark','Our story',esc(S.about_text||'Founded by students of the Civil Engineering Department, with support from faculty advisors.'))+'</div>')
  +oSec('activities',0,'What we do','Learn, build, compete','Regular activities for every member, from workshops to industry visits.','<div class="o-g">'
    +oCard('wrench','Workshops','AutoCAD, Revit, STAAD Pro, and site-planning sessions led by seniors and experts.')
    +oCard('hardhat','Site visits','Visits to construction sites, bridges, and labs to see engineering in the real world.')
    +oCard('trophy','Competitions','Bridge-building, model-making, and quiz contests with prizes.')
    +oCard('mic','Seminars','Talks from industry professionals and alumni about careers and research.')
    +oCard('heart','Community service','Safety awareness and volunteer projects that give back to society.')
    +oCard('briefcase','Career support','CV reviews, internship tips, and networking with companies.')+'</div>')
  +oSec('events',1,'Upcoming events','Next on the calendar','Our latest programs. Join in.','<div id="evcount"></div><div id="evposter"></div><div id="ev"><p class="o-sub">Loading...</p></div><p class="o-more"><a class="o-btn o-o" href="#events">All events &amp; news</a> <a class="o-btn o-o" href="#participated">View all participated events</a></p>')
  +oSec('news',0,'Latest news','Updates and stories','News and stories from the club.','<div class="grid" id="nw"></div><p class="o-more"><a class="o-btn o-o" href="#participated">View all participated events</a></p>')
  +'<section id="s-achievements"><div class="o-w"><div class="o-head"><span class="o-hic">'+G('trophy')+'</span><div class="o-head-txt"><div class="o-eyebrow">Achievements</div><h2>Recent achievements</h2><p class="o-sub">Highlights from our members.</p></div></div><div class="grid" id="achhl"><p class="o-sub">Loading...</p></div></div></section>'
  +'<section class="o-alt" id="s-courses"><div class="o-w"><div class="o-hd"><div class="o-head"><span class="o-hic">'+G('video')+'</span><div class="o-head-txt"><div class="o-eyebrow">Free courses</div><h2>Learn at your own pace</h2><p class="o-sub" id="crsub">Free video courses and learning resources.</p></div></div><div id="crsbtn"></div></div><div id="crtabs"></div><div class="o-g" id="cg"><p class="o-sub">Loading...</p></div></div></section>'
  +oSec('team',0,'Committee','Meet the team','The people running the club.','<div id="cm"><p class="o-sub">Loading...</p></div><p class="o-more"><a class="o-btn o-o" href="#committee">View full committee</a></p>'+adv)
  +oSec('gallery',1,'Gallery','Moments from our events','Photos from workshops, visits and competitions.','<div id="gl">'+oGallery([])+'</div>')
  +oSec('facilities',0,'Facilities','What members can use','Labs, equipment and spaces open to members.','<div class="o-g">'
    +oCard('monitor','Computer lab','AutoCAD, Revit, and STAAD Pro on shared machines for practice sessions.')
    +oCard('flask','Materials and concrete lab','Access to testing demos for cement, aggregate, and concrete strength.')
    +oCard('ruler','Surveying equipment','Total station, level, and theodolite for field practice days.')
    +oCard('book','Resource corner','Books, codes (BNBC), past questions, and project reports for members.')
    +oCard('presentation','Meeting and seminar room','Space for club meetings, presentations, and guest talks.')
    +oCard('cap','Online learning portal','Free and members-only courses, notes, and recordings.')+'</div>')
  +oSec('strategy',1,'Our strategy','Learn, build, connect, serve','The plan to grow the club, phase by phase.','<div class="o-g2" style="margin-bottom:26px">'
    +'<div class="o-c"><div class="o-ic">'+G('book')+'</div><h3>Learn</h3><p>Workshops, free courses, and mentoring from seniors and alumni.</p></div><div class="o-c"><div class="o-ic">'+G('hardhat')+'</div><h3>Build</h3><p>Model-making, competitions, and real student projects.</p></div>'
    +'<div class="o-c"><div class="o-ic">'+G('users')+'</div><h3>Connect</h3><p>Industry visits, seminars, internships, and alumni networking.</p></div><div class="o-c"><div class="o-ic">'+G('heart')+'</div><h3>Serve</h3><p>Safety awareness and community engineering volunteer work.</p></div></div>'
    +'<div class="o-phases"><div class="o-phase o-now"><b class="o-pk">P1</b><div><h3>Nov 2026 &ndash; Jan 2027</h3><p>Launch the club, form the committee, recruit first 100 members, open social pages.</p></div><span class="o-pbd">NOW</span></div>'
    +'<div class="o-phase"><b class="o-pk">P2</b><div><h3>Feb &ndash; Jun 2027</h3><p>Run monthly workshops, start free courses, add member login for premium courses.</p></div><span class="o-pbd">NEXT</span></div>'
    +'<div class="o-phase"><b class="o-pk">P3</b><div><h3>Jul &ndash; Dec 2027</h3><p>Industry partnerships, internship pipeline, first inter-university competition.</p></div><span class="o-pbd">SOON</span></div>'
    +'<div class="o-phase"><b class="o-pk">P4</b><div><h3>2028 onward</h3><p>Alumni network, annual conference, research and sustainability projects.</p></div><span class="o-pbd">LATER</span></div></div>')
  +'<section id="s-join"><div class="o-w"><div class="o-head"><span class="o-hic">'+G('users')+'</span><div class="o-head-txt"><div class="o-eyebrow">Membership</div><h2>Become a member</h2><p class="o-sub">Apply online, and your digital ID card goes live after the admin verifies you.</p></div></div>'
    +'<div class="o-c"><div class="o-ic">'+G('award')+'</div><b>Member benefits</b><p style="margin-top:8px">&bull; Free access to premium courses<br>&bull; Priority entry to workshops and visits<br>&bull; Certificates and networking<br>&bull; Voting rights in club elections<br>&bull; Official digital ID with QR verification</p></div></div></section>'
  +'<section class="o-alt" id="s-how-to-join"><div class="o-w"><div class="o-head"><span class="o-hic">'+G('clipboard')+'</span><div class="o-head-txt"><div class="o-eyebrow">How to join</div><h2>How to join</h2><p class="o-sub">Three simple steps. Full payment details are shown inside the join form.</p></div></div><div class="o-g">'
    +oCard('clipboard','Fill the form','Enter your name, student ID and department on the join page.')
    +oCard('wallet','Pay the membership fee','Send the fee by '+esc((CFG.PAY_METHODS||[]).join(' / '))+' and submit your TrxID in the form.')
    +oCard('shield','Get your ID card','After approval, your digital member ID card and portal login go live.')
    +'</div></div></section>'
  +'<section id="s-join-cta"><div class="o-w"><div class="o-cta"><div class="o-eyebrow">Join SUCEC</div><h2>Build ideas. Shape the future.</h2><p>Workshops, competitions and industry exposure \u2014 all in one club. Become a member today.</p><a class="o-btn" href="#join">Join the club &amp; get ID</a></div></div></section>'
  +'<section class="o-alt" id="s-faq"><div class="o-w"><div class="o-head"><span class="o-hic">'+G('help')+'</span><div class="o-head-txt"><div class="o-eyebrow">Questions</div><h2>Frequently asked questions</h2><p class="o-sub">Quick answers for new members.</p></div></div><div class="o-faq">'
    +'<details><summary><span class="o-hic">'+G('help')+'</span>Who can become a member?</summary><p>Any student of the Civil Engineering Department of Sonargaon University can apply.</p></details>'
    +'<details><summary><span class="o-hic">'+G('help')+'</span>How do I join SUCEC?</summary><p>Fill in the join form, pay the membership fee, and submit your TrxID. Your ID goes live after admin approval.</p></details>'
    +'<details><summary><span class="o-hic">'+G('help')+'</span>How much is the membership fee?</summary><p>The membership fee is '+esc(fee)+' taka, paid once by '+esc((CFG.PAY_METHODS||[]).join(' / '))+' Send Money. The exact number and steps are shown inside the join form.</p></details>'
    +'<details><summary><span class="o-hic">'+G('help')+'</span>When do I get my ID card?</summary><p>After your payment is verified and the admin approves you, your digital ID card is available from the member portal.</p></details>'
    +'<details><summary><span class="o-hic">'+G('help')+'</span>What do members get?</summary><p>Premium courses, priority entry to workshops and site visits, certificates, networking, voting rights, and an official digital ID.</p></details>'
    +'<details><summary><span class="o-hic">'+G('help')+'</span>Can I join events without being a member?</summary><p>Many events are open to all students. Member-only events and premium courses need an approved member ID.</p></details>'
    +'<details><summary><span class="o-hic">'+G('help')+'</span>How do I contact the club?</summary><p>Use the contact links below, or ask the AI Assistant with the round button at the bottom corner.</p></details>'
    +'</div><button type="button" class="o-ask" onclick="var b=document.getElementById(\'sucec-ai-btn\');if(b)b.click()"><span class="o-ask-ic"><svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg></span><span class="o-ask-tx">Still have a question? Ask the AI Assistant</span><span class="o-ask-ar">&#8599;</span></button></div></section>'
  +'<section id="s-contact"><div class="o-w"><div class="o-head"><span class="o-hic">'+I('link2',20,'#fff')+'</span><div class="o-head-txt"><div class="o-eyebrow">Contact</div><h2>Contact and links</h2><p class="o-sub">Find us online.</p></div></div><div class="o-contact-grid"><div class="o-contact-left"><div><h3><span class="o-hic">'+G('globe')+'</span>Follow us</h3><div class="o-lnk">'+socials+'</div></div>'
    +'<div><h3><span class="o-hic">'+G('mail')+'</span>Contact</h3><div class="o-lnk">'+contactLinks+'</div><p class="o-sub" style="margin-top:18px">'+'<span style="color:#c2189e">◎</span>'+' '+esc(CFG.ADDRESS||'')+'</p></div></div>'
    +'<div class="o-sos"><h3>Emergency contacts</h3><p>'+emg+'</p><p style="margin-top:10px;font-size:13px">Use these numbers during events and site visits.</p></div></div></div></section>'
  +'</div>';
  setApp(h);
  loadCourses();
  loadNews($('#nw'),3);loadAchHighlight();
  var dash=function(t,v,ic){return '<div class="o-st"><b>'+esc(v)+'</b><span>'+t+'</span></div>'};
  if(!sb&&!pubCacheGet('home')){$('#st').innerHTML=noDb();return}
  pubSWR('home',300000,function(){if(!sb)throw new Error('offline');return Promise.all([
    sb.from('notices').select('*').eq('is_published',true).order('is_pinned',{ascending:false}).order('sort_order',{ascending:true}).order('created_at',{ascending:false}).limit(8),
    sb.from('events').select('*').eq('is_published',true).order('sort_order').order('event_date',{ascending:false}).limit(12),
    getCommittee(),
    sb.from('public_members').select('id',{count:'exact',head:true}),
    sb.from('events').select('id',{count:'exact',head:true}).eq('is_published',true),
    sb.from('gallery').select('*').order('sort_order').order('created_at',{ascending:false}).limit(8),
    sb.from('public_members').select('*').order('position_rank').order('full_name'),
    Promise.resolve(sb.from('site_theme').select('*').eq('key','page_banners')).catch(function(){return {data:[]}}),
    Promise.resolve(sb.from('campus_ambassadors').select('id',{count:'exact',head:true}).eq('is_published',true)).catch(function(){return {count:null}}),
    Promise.resolve(sb.from('courses').select('id',{count:'exact',head:true}).eq('is_published',true)).catch(function(){return {count:null}}),
    Promise.resolve(sb.from('events').select('category').eq('is_published',true).limit(1000)).catch(function(){return {data:null}})
  ]).then(function(r){return r.map(function(x){return {data:(x&&x.data)||null,count:(x&&x.count!=null)?x.count:null}})})},function(r){
    var n=r[0].data||[];
    homeTicker(n,r[1].data||[]);if(0)$('#tk').innerHTML='<div class="ticker"><div class="wrap">'+I('megaphone',16)+' &nbsp;'+n.map(function(x){return esc(x.title)}).join(' &nbsp;|&nbsp; ')+'</div></div>';
    if(!$('#st'))return;
    $('#st').innerHTML=dash('Active members',r[3].count||0)+dash('Events &amp; workshops',r[4].count||0)+dash('Site visits',S.site_visits||'0')+dash('Established',S.founded_year||'2026');
    var ws=(r[10]&&r[10].data)?r[10].data.filter(function(e){return /workshop|seminar/i.test(e.category||'')}).length:null;
    var pst=[[r[3].count,'Members'],[ws,'Workshops &amp; seminars'],[r[4].count,'Events organised'],[r[8]&&r[8].count,'Campus ambassadors'],[r[9]&&r[9].count,'Courses']].filter(function(x){return x[0]!=null}).slice(0,4);
    var pe=$('#pst');if(pe)pe.innerHTML=pst.length?pst.map(function(x){return '<div class="o-pstat"><b>'+esc(x[0])+'</b><span>'+x[1]+'</span></div>'}).join(''):'<p class="o-sub">Club numbers will appear here soon.</p>';
    var all=r[1].data||[],now=Date.now()-864e5,up=all.filter(function(e){return e.event_date&&new Date(e.event_date).getTime()>=now}).sort(function(a,b){return new Date(a.event_date)-new Date(b.event_date)}),
        past=all.filter(function(e){return !(e.event_date&&new Date(e.event_date).getTime()>=now)});
    homeCountdown(up[0]||past[0]||null);renderEventPoster((typeof BEV!=="undefined"?BEV:[]).concat(up,past));$('#ev').innerHTML=oEvents(up.concat(past).slice(0,4));
    if(all[0]&&!HEV())$('#hn').textContent=fmtD(up[0]?up[0].event_date:all[0].event_date);
    try{var pb=(r[7]&&r[7].data&&r[7].data[0])?JSON.parse(r[7].data[0].value):null;if(pb&&!PAGE_BANNERS_LOADED){PAGE_BANNERS=pb;PAGE_BANNERS_LOADED=true}}catch(e){}
    var feat=homeSelectedMembers(visibleMembers(r[2].data||[]),visibleMembers((r[6]&&r[6].data)||[]));
    $('#cm').innerHTML=feat.length?oTeam(feat):'<p class="o-sub">The committee will be announced soon.</p>';
    if((r[5].data||[]).length)$('#gl').innerHTML=oGallery(r[5].data);
    if(HOMEARG&&Date.now()-HOMET<2500)homeScroll(HOMEARG);
  });
}
function renderEventPoster(list){
  var box=$('#evposter');if(!box)return;
  var items=(list||[]).filter(function(e){return e.cover_url}).slice(0,6);
  if(window.__evPosterTimer){clearInterval(window.__evPosterTimer);window.__evPosterTimer=null}
  if(!items.length){box.innerHTML='';return}
  box.innerHTML='<div class="ev-poster"><div class="ev-poster-track">'+items.map(function(e){
    var href=evDetailHref(e),c=evCfg(e),open=evRegOpen(e),reg='';
    if(open&&c)reg='<a class="ev-poster-reg" href="'+href+'/register">Register now!</a>';
    else if(open&&e.registration_url)reg='<a class="ev-poster-reg" target="_blank" rel="noopener" href="'+safeUrl(e.registration_url)+'">Register now!</a>';
    else reg='<a class="ev-poster-reg" href="'+href+'">View details</a>';
    return '<div class="ev-poster-slide"><img loading="lazy" decoding="async" src="'+safeUrl(e.cover_url)+'" alt=""><div class="ev-poster-info"><h3><a href="'+href+'">'+esc(e.title)+'</a></h3><div class="ev-poster-meta">'+esc(fmtDT(e.event_date))+(e.venue?' &bull; '+esc(e.venue):'')+'</div>'+reg+'</div></div>';
  }).join('')+'</div>'+(items.length>1?'<button type="button" class="ev-poster-arrow ev-poster-prev" aria-label="Previous event">&#8249;</button><button type="button" class="ev-poster-arrow ev-poster-next" aria-label="Next event">&#8250;</button><div class="ev-poster-dots"></div>':'')+'</div>';
  if(items.length<2)return;
  var wrap=box.querySelector('.ev-poster'),track=box.querySelector('.ev-poster-track'),dots=box.querySelector('.ev-poster-dots'),idx=0;
  function go(n){idx=(n+items.length)%items.length;track.style.transform='translateX('+(-idx*100)+'%)';dots.innerHTML=items.map(function(_,i){return '<button type="button" data-i="'+i+'" class="'+(i===idx?'on':'')+'" aria-label="Go to event '+(i+1)+'"></button>'}).join('')}
  wrap.querySelector('.ev-poster-prev').onclick=function(){go(idx-1)};
  wrap.querySelector('.ev-poster-next').onclick=function(){go(idx+1)};
  dots.onclick=function(e){var b=e.target.closest('button[data-i]');if(b)go(Number(b.getAttribute('data-i')))};
  function auto(){if(window.__evPosterTimer)clearInterval(window.__evPosterTimer);window.__evPosterTimer=setInterval(function(){if(!document.body.contains(wrap)){clearInterval(window.__evPosterTimer);window.__evPosterTimer=null;return}go(idx+1)},4500)}
  wrap.onmouseenter=function(){if(window.__evPosterTimer)clearInterval(window.__evPosterTimer)};
  wrap.onmouseleave=auto;go(0);auto();
}
function evDetailHref(e){return '/#event/'+esc(evKey(e))}
function evCards0(a){return a.length?a.map(function(e){var href=evDetailHref(e);return '<div class="card">'+(e.cover_url?'<a href="'+href+'"><img loading="lazy" decoding="async" class="ph" style="aspect-ratio:16/9" src="'+safeUrl(e.cover_url)+'" alt=""></a>':'')+'<div class="b"><span class="tag">'+esc(e.category||'Event')+'</span><h3><a href="'+href+'" style="color:inherit;text-decoration:none">'+esc(e.title)+'</a></h3><div class="muted">'+fmtDT(e.event_date)+(e.venue?' &bull; '+esc(e.venue):'')+'</div><p class="muted">'+esc((e.description||'').slice(0,110))+'</p>'+evTimer(e)+evRegBtn(e,"btn sm","")+' <a class="btn sm lt" href="'+href+'">View more</a></div></div>'}).join(''):'<p class="muted">Nothing here yet.</p>'}
function mCards(a){return a.length?a.map(function(m){return '<div class="card">'+(m.photo_url?'<img loading="lazy" decoding="async" class="ph" src="'+safeUrl(m.photo_url)+'">':'<div class="ph"></div>')+'<div class="b"><h3>'+'<a href="#profile/'+encodeURIComponent(m.member_code||m.full_name)+'" onclick="location.hash=this.getAttribute(\'href\');route();return false">'+esc(m.full_name)+'</a>'+'</h3><span class="tag">'+esc(m.position)+'</span><div class="muted">'+esc(m.department)+(m.batch?' &bull; Batch '+esc(m.batch):'')+'</div><div class="soc" style="margin-top:8px">'+(m.facebook_url?'<a target="_blank" rel="noopener" href="'+safeUrl(m.facebook_url)+'">'+FBI+'</a>':'')+(m.linkedin_url?'<a target="_blank" rel="noopener" href="'+safeUrl(m.linkedin_url)+'">'+LII+'</a>':'')+'<a href="#card/'+esc(m.member_code)+'">ID Card</a></div></div></div>'}).join(''):'<p class="muted">No members yet.</p>'}

/* ---------- OTHER PAGES ---------- */
function pAbout(){loadPages(function(P){var x=P.filter(function(y){return y.s==='about'})[0];if(x){setApp('<section class="sec"><div class="wrap"><div class="pgc"><h2 class="t">'+esc(x.t)+'</h2>'+cleanHtml(x.c)+'</div></div></section>')}else pAboutDef()})}
function pAboutDef(){setApp('<section class="sec"><div class="wrap"><h2 class="t">About '+esc(CFG.SHORT)+'</h2><p>'+esc(S.about_text||'')+'</p><h3>Mission &amp; Vision</h3><p>'+esc(S.mission||'')+'</p><div class="card"><div class="b"><h3>Faculty Advisor</h3><b><a href="#profile/'+encodeURIComponent(S.advisor_name||'')+'" style="color:inherit;text-decoration:none">'+esc(S.advisor_name||'')+'</a></b><div class="muted">'+esc(S.advisor_title||'')+'</div><p>'+esc(S.advisor_message||'')+'</p></div></div></div></section>')}
function pEvents(){setApp('<section class="sec"><div class="wrap"><h2 class="t" style="text-align:center">Highlighted events</h2>'+noDb()+'<div class="grid" id="ev"></div><h2 class="t" style="margin-top:44px">News</h2><div class="grid" id="nw"></div></div></section>');loadNews($('#nw'),12);if(sb)pubSWR('events_page',300000,function(){return sb.from('events').select('*').eq('is_published',true).order('sort_order').order('event_date',{ascending:false}).then(function(r){return r.error?null:(r.data||[])})},function(rows){if($('#ev'))$('#ev').innerHTML=evCards(rows||[])})}
function getCommittee(){return pubFetch('committee',300000,function(){return sb.rpc('committee_list').then(function(x){if(!x.error&&Array.isArray(x.data))return {data:x.data};return sb.from('public_members').select('*').lt('position_rank',100).order('position_rank').then(function(r){return {data:r.data||[]}})}).catch(function(){return null})}).then(function(d){d=d||{data:[]};d.data=visibleMembers(d.data);return d})}
var COMMITTEE_ORDER=['Chief Advisor','Advisor','Co-Advisor','Mentor','President','Vice President (Administration)','Vice President (Planning & Development)','Vice President (Human Resources)','Vice President (Research & Innovation)','Vice President (Finance & Sponsorship Management)','Vice President (Media, IT & Publication)','Vice President (Event Management)','Vice President (Academic Affairs and Higher Studies)','Vice President (Career Development)','Vice President (Competition & Seminar)','Vice President (Alumni & Industry Relations)','Vice President (Cultural, Food & Sports)','Vice President','General Secretary','Joint Secretary','Head of IT Department','Head Organizer','Organizing Secretary','Treasurer','Finance Secretary','Human Resources Secretary','Cultural Secretary','Media and Publication Secretary','Women\'s Affairs Secretary','Planning and Development Secretary','Office Work Secretary','Sports Secretary','Food Management Secretary','Student and Social Welfare Secretary','Volunteers Coordinator','Senior Executive Member','Senior Executive Members','Executive Member','Executive Members','General Member','General Members'];
function committeeRank(m){var t=String((m&&m.position)||(m&&m.designation)||'').toLowerCase();
 if(/chief advisor/.test(t))return 0;if(/co-?advisor/.test(t))return 2;if(/\badvisor\b/.test(t))return 1;if(/\bmentor\b/.test(t))return 3;
 if(/vice president/.test(t)){var vp=['administration','planning','human resources','research','finance','media','event management','academic','career','competition','alumni','cultural'];for(var i=0;i<vp.length;i++)if(t.indexOf(vp[i])>-1)return 5+i;return 17}
 if(/\bpresident\b/.test(t))return 4;
 var rules=[['general secretary',18],['joint secretary',19],['joint general secretary',19],['head of it',20],['head organizer',21],['organizing secretary',22],['treasurer',23],['finance secretary',24],['human resources secretary',25],['cultural secretary',26],['media and publication secretary',27],["women's affairs secretary",28],['planning and development secretary',29],['office work secretary',30],['sports secretary',31],['food management secretary',32],['student and social welfare secretary',33],['volunteers coordinator',34],['senior executive',35],['executive member',36],['general member',37]];
 for(var j=0;j<rules.length;j++)if(t.indexOf(rules[j][0])>-1)return rules[j][1];
 return Number(m&&m.position_rank)||999}
function facultyRank(m){var t=String((m&&m.position)||(m&&m.designation)||'').toLowerCase();if(/dean/.test(t))return 0;if(/professor/.test(t)&&!/assistant|associate|adjunct/.test(t))return 1;if(/associate professor/.test(t))return 2;if(/assistant professor/.test(t))return 3;if(/adjunct/.test(t))return 4;if(/lecturer/.test(t))return 5;return 9}
function sortCommittee(a){return (a||[]).slice().sort(function(x,y){return committeeRank(x)-committeeRank(y)||facultyRank(x)-facultyRank(y)||(Number(x.position_rank)||999)-(Number(y.position_rank)||999)||String(x.full_name||'').localeCompare(String(y.full_name||''))})}
function cCards(a,kind){a=applyManualOrder(sortCommittee(a),kind||'committee');return a.length?a.map(function(m){return '<div class="card">'+(m.photo_url?'<img class="ph" loading="lazy" '+(m._blog?'style="aspect-ratio:auto;height:auto;object-fit:contain" ':'')+'src="'+safeUrl(m.photo_url)+'">':'<div class="ph"></div>')+'<div class="b"><h3>'+'<a href="#profile/'+encodeURIComponent(m.member_code||m.full_name)+'" onclick="location.hash=this.getAttribute(\'href\');route();return false">'+esc(m.full_name)+'</a>'+'</h3><span class="tag">'+esc(m.position)+'</span><div class="muted">'+(m.batch?'Batch '+esc(m.batch):'')+(m.committee_year?' &bull; '+esc(m.committee_year):'')+'</div>'+(m.bio?'<p class="muted" style="margin:8px 0 0;line-height:1.5">'+esc(m.bio)+'</p>':'')+'<div class="soc" style="margin-top:8px">'+(m.facebook_url?'<a target="_blank" rel="noopener" href="'+safeUrl(m.facebook_url)+'">'+FBI+'</a>':'')+(m.linkedin_url?'<a target="_blank" rel="noopener" href="'+safeUrl(m.linkedin_url)+'">'+LII+'</a>':'')+''+'</div></div></div>'}).join(''):'<p class="muted">The committee will be announced soon.</p>'}
var PAGE_BANNERS={},PAGE_BANNERS_LOADED=false;
function bannerCfg(kind){var v=PAGE_BANNERS[kind];if(typeof v==='string')v={url:v};v=v||{};function n(x,d,a,b){x=Number(x);return isNaN(x)?d:Math.max(a,Math.min(b,x))}return {url:v.url||'',video_url:v.video_url||'',x:n(v.x,50,0,100),y:n(v.y,68,0,100),zoom:n(v.zoom,100,100,220)}}
function bannerSrc(kind){return safeUrl(bannerCfg(kind).url||IMG.banner||'')}
function bannerStyle(kind){var c=bannerCfg(kind);return 'object-position:'+c.x+'% '+c.y+'%;transform:scale('+(c.zoom/100)+');transform-origin:'+c.x+'% '+c.y+'%'}
function applyBannerImg(im){var kind=im.getAttribute('data-banner');im.src=bannerSrc(kind);im.style.cssText=bannerStyle(kind)}
function pageBanner(kind,label,title,crumb){var c=bannerCfg(kind),media=c.video_url?'<video data-banner="'+kind+'" src="'+safeUrl(c.video_url)+'" poster="'+bannerSrc(kind)+'" style="'+bannerStyle(kind)+'" autoplay muted loop playsinline></video>':'<img loading="lazy" decoding="async" data-banner="'+kind+'" src="'+bannerSrc(kind)+'" style="'+bannerStyle(kind)+'" alt="">';return '<section class="page-banner">'+media+'<div class="page-banner-in"><div class="page-banner-label">'+esc(label)+'</div><h1>'+esc(title)+'</h1></div><div class="page-banner-crumb">'+crumb+'</div></section>'}
function loadPageBanners(){if(PAGE_BANNERS_LOADED||!sb)return;PAGE_BANNERS_LOADED=true;Promise.resolve(sb.from('site_theme').select('*').eq('key','page_banners')).then(function(r){try{if(r.data&&r.data[0])PAGE_BANNERS=JSON.parse(r.data[0].value)||{}}catch(e){}document.querySelectorAll('[data-banner]').forEach(applyBannerImg)}).catch(function(){})}
function storagePathFromUrl(u){var m=/\/storage\/v1\/object\/public\/member-photos\/(.+)$/.exec(String(u||''));return m?decodeURIComponent(m[1].split('?')[0]):''}
function removeStoredMedia(u){var p=storagePathFromUrl(u);return p?sb.storage.from('member-photos').remove([p]):Promise.resolve({})}
function savePageBanners(next){return sb.from('site_theme').upsert({key:'page_banners',value:JSON.stringify(next),updated_at:new Date().toISOString()}).then(function(x){if(x.error)throw x.error;PAGE_BANNERS=next;PAGE_BANNERS_LOADED=true})}
function deleteBannerMedia(kind,type){
  var c=bannerCfg(kind),u=type==='video'?c.video_url:c.url;
  if(!u){alert('There is no uploaded '+(type==='video'?'video':'photo')+' to delete.');return}
  if(!confirm('Delete the '+kind+' banner '+(type==='video'?'video':'photo')+'?'))return;
  removeStoredMedia(u).then(function(){if(type==='video')c.video_url='';else c.url='';var next=Object.assign({},PAGE_BANNERS);next[kind]=c;return savePageBanners(next)}).then(function(){alert('Deleted.');admRender()}).catch(function(e){alert((e&&e.message)||e)});
}
function deleteDeanPhoto(){
  var d=deanInfo();if(!d.photo_url){alert('There is no Dean photo to delete.');return}
  if(!confirm('Delete the Dean & Head photo?'))return;
  removeStoredMedia(d.photo_url).then(function(){var next=Object.assign({},PAGE_BANNERS);next.dean={name:d.name,title:d.title,photo_url:''};return savePageBanners(next)}).then(function(){alert('Deleted.');admRender()}).catch(function(e){alert((e&&e.message)||e)});
}
function profileBannerKind(m){var t=String(((m&&m.position)||'')+' '+((m&&m.designation)||'')+' '+((m&&m.member_type)||'')).toLowerCase();if(m&&S.advisor_name&&String(m.full_name||'').trim().toLowerCase()===String(S.advisor_name).trim().toLowerCase())return 'faculty';return /faculty|teacher|lecturer|professor|advisor/.test(t)?'faculty':'committee'}
function deanInfo(){var d=PAGE_BANNERS.dean||{};return {name:d.name||'Brig. Gen. (Retd) Prof. Habibur Rahman Kamal, ndc, psc, PhD',title:d.title||'Head of Department (HOD)',photo_url:d.photo_url||''}}
function pFaculty(){
  setApp(pageBanner('faculty','Faculty','Faculty Members','<a href="#home">Home</a> &rsaquo; <b>Faculty</b>')+'<section class="sec"><div class="wrap"><div id="dean"></div><div class="faculty-head"><small>OUR TEACHERS</small><h2>Faculty Members</h2><i></i></div><div class="grid" id="fac"><p class="muted">Loading...</p></div></div></section>');
  loadPageBanners();
  var deanMember=null;
  function drawDean(){var d=deanInfo(),el=$('#dean');if(!el)return;var nm=(deanMember&&deanMember.full_name)||d.name,ph=(deanMember&&deanMember.photo_url)||d.photo_url,pf=(deanMember&&deanMember.member_code)||nm;el.innerHTML='<div class="dean-card"><div class="dean-photo">'+(ph?'<img loading="lazy" decoding="async" src="'+safeUrl(ph)+'" alt="">':'<div style="height:220px;display:flex;align-items:center;justify-content:center;font-size:54px;font-weight:700;color:#6b439e">'+esc(nm.split(/\s+/).slice(0,2).map(function(x){return x.charAt(0)}).join(''))+'</div>')+'</div><div><div class="dean-label">Dean &amp; Head</div><h2><a href="#profile/'+encodeURIComponent(pf)+'">'+esc(nm)+'</a></h2><p class="muted" style="font-size:18px">'+esc(d.title)+'</p><a class="btn sm" href="#profile/'+encodeURIComponent(pf)+'">View Profile &rarr;</a></div></div>'}
  drawDean();setTimeout(drawDean,900);
  if(!sb)return;
  sb.from('public_members').select('*').order('position_rank').order('full_name').then(function(r){
    var d=deanInfo(),rows=visibleMembers(r.data||[]);
    deanMember=rows.filter(function(m){return /dean/.test(String((m.position||'')+' '+(m.designation||'')).toLowerCase())})[0]||rows.filter(function(m){return String(m.full_name||'').trim().toLowerCase()===d.name.trim().toLowerCase()})[0]||null;
    drawDean();
    var all=rows.filter(function(m){var t=String((m.member_type||'')+' '+(m.position||'')+' '+(m.designation||'')).toLowerCase();return /teacher|faculty|lecturer|professor|advisor|dean/.test(t)&&(!deanMember||m.member_code!==deanMember.member_code)});
    if($('#fac'))$('#fac').innerHTML=all.length?cCards(all,'faculty'):'<p class="muted">Faculty members will appear here once added from the Admin Panel with member type Teacher / Faculty.</p>';
  });
}
function pCommittee(){setApp(pageBanner('committee','Committee','Committee','<a href="#home">Home</a> &rsaquo; <b>Committee</b>')+'<section class="sec"><div class="wrap">'+noDb()+'<div class="grid" id="cm"><p class="muted">Loading...</p></div></div></section>');loadPageBanners();getCommittee().then(function(r){if($('#cm'))$('#cm').innerHTML=cCards(r.data||[])})}

function profAcc(title,body){return true?'<div class="prof-acc"><button type="button" onclick="var p=this.parentNode,o=p.classList.contains(\'open\');document.querySelectorAll(\'.prof-acc.open\').forEach(function(x){x.classList.remove(\'open\')});if(!o)p.classList.add(\'open\')"><span>'+esc(title)+'</span><span>+</span></button><div class="prof-body">'+(body||'<span class="muted" style="font-style:italic">Information will be updated soon.</span>')+'</div></div>':''}
function profSections(){return profAcc('Personal Information','')+profAcc('Achievements','')+profAcc('Academic Qualification','')+profAcc('Training Experience','')+profAcc('Areas of Interest','')+profAcc('Publication','')+profAcc('Research','')+profAcc('Award & Scholarship','')+profAcc('Membership','')+profAcc('Club Roles & Experience','')}
function pMemberProfile(code){
  var bk=(S.advisor_name&&String(code||'').trim().toLowerCase()===String(S.advisor_name).trim().toLowerCase())?'faculty':'committee';
  setApp(pageBanner(bk,bk==='faculty'?'Faculty':'Committee',code||'Profile','<a href="#home">Home</a> &rsaquo; <a href="#committee">Committee</a> &rsaquo; <b>'+esc(code||'Profile')+'</b>')+'<section class="sec"><div class="wrap" id="pf"><div class="prof-head"><div><h2 class="t" style="margin:0">'+esc(code||'Profile')+'</h2><p class="muted">Loading profile...</p></div></div>'+profSections()+'</div></section>');loadPageBanners();
  if(!sb||!code){$('#pf').innerHTML='<p class="muted">Profile not found.</p>';return}
  Promise.all([
    sb.from('public_members').select('*').eq('member_code',code).maybeSingle(),
    sb.from('member_achievements').select('*').eq('member_code',code).eq('is_published',true).order('sort_order').order('achieved_on',{ascending:false}),
    sb.from('member_profiles').select('*').eq('member_code',code).maybeSingle()
  ]).then(function(rs){
    var m=rs[0].data; if(m&&isHiddenMember(m))m=null; if(!m){sb.from('public_members').select('*').ilike('full_name',code).maybeSingle().then(function(r2){if(r2.data){location.hash='#profile/'+encodeURIComponent(r2.data.member_code)}else{$('#pf').innerHTML='<div class="prof-head"><div><h2 class="t" style="margin:0">'+esc(code)+'</h2></div></div>'+profAcc('Personal Information','')+profAcc('Achievements','')+profAcc('Academic Qualification','')+profAcc('Training Experience','')+profAcc('Areas of Interest','')+profAcc('Publication','')+profAcc('Research','')+profAcc('Award & Scholarship','')+profAcc('Membership','')+profAcc('Club Roles & Experience','')}});return}
    var ach=(rs[1].error?[]:(rs[1].data||[])), pr=(rs[2].error?null:rs[2].data)||{};
    var achHtml=ach.length?ach.map(function(a){return '<p style="margin:0 0 12px"><b>'+esc(a.title)+'</b>'+(a.category?' <span class="tag">'+esc(a.category)+'</span>':'')+'<br><span class="muted">'+esc([a.organization,a.achieved_on?fmt(a.achieved_on):''].filter(Boolean).join(' - '))+'</span>'+(a.description?'<br>'+esc(a.description):'')+(a.proof_url?'<br><a target="_blank" rel="noopener" href="'+safeUrl(a.proof_url)+'">View certificate / proof</a>':'')+'</p>'}).join(''):'';
    var isFac=/teacher|faculty|lecturer|professor|dean/i.test([m.member_type,m.position,m.designation,pr.designation].filter(Boolean).join(' '));
    var isDean=/habibur rahman kamal/i.test(m.full_name||'');
    var facDesig=pr.designation||pr.headline||(isDean?'Dean, Faculty of Science & Engineering and Head, Department of Civil Engineering':m.position);
    var facName=pr.faculty_name||(isDean?'Faculty of Science and Engineering':'');
    var facJoin=pr.joining_date||(isDean?'2023-03-01':'');
    var personalRows=isFac?[['Name',m.full_name],['Designation',facDesig],['Faculty',facName],['Joining Date',facJoin],['Department',m.department],['Member ID',m.member_code]]
      :[['Position',m.position],['Batch',m.batch],['Department',m.department],['Semester',m.semester],['Committee session',m.committee_year],['Member ID',m.member_code]];
    var personal=personalRows.filter(function(x){return x[1]}).map(function(x){return '<div class="prof-row"><b>'+x[0]+'</b><span>'+esc(x[1])+'</span></div>'}).join('');
    var kind=profileBannerKind(m),bimg=document.querySelector('.page-banner>[data-banner]'),blab=document.querySelector('.page-banner-label'),btit=document.querySelector('.page-banner h1'),bcr=document.querySelector('.page-banner-crumb b');
    if(bimg){bimg.setAttribute('data-banner',kind);applyBannerImg(bimg)}if(blab)blab.textContent=kind==='faculty'?'Faculty':'Committee';if(btit)btit.textContent=m.full_name||code;if(bcr)bcr.textContent=m.full_name||code;
    function facAcc(t,b){return profAcc(t,b).replace('class="prof-acc"','class="prof-acc fac-acc"')}
    var headHtml,sectionsHtml;
    if(isFac){
      headHtml='<div class="prof-head fac-head">'
        +(m.photo_url?'<img loading="lazy" decoding="async" src="'+safeUrl(m.photo_url)+'" alt="">':'')
        +'<div><p class="fac-eyebrow">'+esc(m.position||'Faculty')+'</p><h2 class="t" style="margin:0">'+esc(m.full_name)+'</h2>'
        +(facDesig&&facDesig!==m.position?'<p class="fac-desig">'+esc(facDesig)+'</p>':'')
        +(m.department?'<p class="fac-dept">Department of '+esc(m.department)+'</p>':'')
        +(m.bio?'<p style="max-width:640px;line-height:1.6">'+esc(m.bio)+'</p>':'')
        +'<div class="soc">'+(m.facebook_url?'<a target="_blank" rel="noopener" href="'+safeUrl(m.facebook_url)+'">'+FBI+'</a>':'')+(m.linkedin_url?'<a target="_blank" rel="noopener" href="'+safeUrl(m.linkedin_url)+'">'+LII+'</a>':'')+'</div></div>'
        +((pr.office_address||pr.office_email)?'<div class="fac-contact">'+(pr.office_address?'<small>Address</small><span>'+esc(pr.office_address)+'</span>':'')+(pr.office_email?'<small>Email</small><span>'+esc(pr.office_email)+'</span>':'')+'</div>':'')
        +'</div>';
      sectionsHtml=facAcc('Personal Information',personal)
        +facAcc('Academic Qualification',esc(pr.academic||''))
        +facAcc('Training Experience',esc(pr.training||''))
        +facAcc('Teaching Area',esc(pr.teaching_area||pr.expertise||''))
        +facAcc('Publication',esc(pr.publication||''))
        +facAcc('Research',esc(pr.research||''))
        +facAcc('Award & Scholarship',esc(pr.awards||''))
        +facAcc('Membership',esc(pr.memberships||''))
        +facAcc('Previous Employment',esc(pr.previous_employment||pr.experience||''));
    }else{
      headHtml='<div class="prof-head">'
        +(m.photo_url?'<img loading="lazy" decoding="async" src="'+safeUrl(m.photo_url)+'" alt="">':'')
        +'<div><h2 class="t" style="margin:0">'+esc(m.full_name)+'</h2><p><span class="tag">'+esc(m.position||'Member')+'</span></p>'
        +(pr.headline?'<p class="muted">'+esc(pr.headline)+'</p>':'')+(m.bio?'<p style="max-width:640px;line-height:1.6">'+esc(m.bio)+'</p>':'')
        +'<div class="soc">'+(m.facebook_url?'<a target="_blank" rel="noopener" href="'+safeUrl(m.facebook_url)+'">'+FBI+'</a>':'')+(m.linkedin_url?'<a target="_blank" rel="noopener" href="'+safeUrl(m.linkedin_url)+'">'+LII+'</a>':'')+'</div></div></div>';
      sectionsHtml=profAcc('Personal Information',personal)
        +profAcc('Achievements',achHtml)
        +profAcc('Academic Qualification',esc(pr.academic||''))
        +profAcc('Training Experience',esc(pr.training||''))
        +profAcc('Areas of Interest',esc(pr.expertise||''))
        +profAcc('Publication',esc(pr.publication||''))
        +profAcc('Research',esc(pr.research||''))
        +profAcc('Award & Scholarship',esc(pr.awards||''))
        +profAcc('Membership',esc(pr.memberships||''))
        +profAcc('Club Roles & Experience',esc(pr.experience||''));
    }
    $('#pf').innerHTML=headHtml+sectionsHtml;
  });
}
function pAmbassadors(){
  setApp('<section class="sec"><div class="wrap amb-wrap"><h2 class="t" id="amb-title">Campus Ambassadors</h2><p class="sub">Students representing '+esc(CFG.SHORT)+' in other institutes.</p><select id="amb-s" style="padding:10px;border:1px solid #cdd5e4;border-radius:8px;margin-bottom:18px"><option value="">All sessions</option></select><div id="amb"><p class="muted">Loading...</p></div></div></section>');
  if(!sb){$('#amb').innerHTML='<p class="muted">No campus ambassador announced yet.</p>';return}
  pubFetch('ambassadors',600000,function(){return sb.from('campus_ambassadors').select('*').eq('is_published',true).order('sort_order').order('full_name').then(function(r){return r.error?null:(r.data||[])})}).then(function(rows){
    var all=rows||[], sel=$('#amb-s');if(!sel)return;
    var sessions=[]; all.forEach(function(a){if(a.session&&sessions.indexOf(a.session)<0)sessions.push(a.session)});
    sel.innerHTML='<option value="">All sessions</option>'+sessions.map(function(x){return '<option>'+esc(x)+'</option>'}).join('');
    function draw(){var v=sel.value,list=all.filter(function(a){return !v||a.session===v});
      if($('#amb-title'))$('#amb-title').textContent=v||'Campus Ambassadors';
      if(window.__ambTimer){clearInterval(window.__ambTimer);window.__ambTimer=null}
      if(!list.length){$('#amb').innerHTML='<p class="muted">No campus ambassador announced yet.</p>';return}
      $('#amb').innerHTML='<div class="amb-carousel"><button type="button" class="amb-arrow amb-prev" aria-label="Previous">&#8249;</button><div class="amb-view"><div class="amb-track">'+list.map(function(a){return '<div class="amb-slide">'+(a.photo_url?'<img loading="lazy" src="'+safeUrl(a.photo_url)+'" alt="">':'<div style="aspect-ratio:4/5"></div>')+'<div class="amb-info"><h3>'+esc(a.full_name)+'</h3><div class="amb-role">Campus Ambassador</div><div class="amb-inst">'+esc(a.institute||'')+(a.ref_code?'<br>Ref. Code: '+esc(a.ref_code):'')+'</div>'+(a.facebook_url?'<div class="soc"><a target="_blank" rel="noopener" href="'+safeUrl(a.facebook_url)+'">'+FBI+'</a></div>':'')+'</div></div>'}).join('')+'</div></div><button type="button" class="amb-arrow amb-next" aria-label="Next">&#8250;</button><div class="amb-dots"></div></div>';
      var box=$('#amb .amb-carousel'),track=$('#amb .amb-track'),dots=$('#amb .amb-dots'),idx=0;
      function per(){return window.innerWidth<=560?1:window.innerWidth<=900?2:4}
      function max(){return Math.max(0,list.length-per())}
      function go(n){idx=n>max()?0:n<0?max():n;var card=track.children[0],w=card?card.getBoundingClientRect().width+18:0;track.style.transform='translateX('+(-idx*w)+'px)';dots.innerHTML=Array.from({length:max()+1},function(_,i){return '<button type="button" data-i="'+i+'" class="'+(i===idx?'on':'')+'" aria-label="Go to slide '+(i+1)+'"></button>'}).join('')}
      box.querySelector('.amb-prev').onclick=function(){go(idx-1)};
      box.querySelector('.amb-next').onclick=function(){go(idx+1)};
      dots.onclick=function(e){var b=e.target.closest('button[data-i]');if(b)go(Number(b.getAttribute('data-i')))};
      function auto(){if(window.__ambTimer)clearInterval(window.__ambTimer);window.__ambTimer=setInterval(function(){if(!document.body.contains(box)){clearInterval(window.__ambTimer);window.__ambTimer=null;return}go(idx+1)},3500)}
      box.onmouseenter=function(){if(window.__ambTimer)clearInterval(window.__ambTimer)};
      box.onmouseleave=auto; go(0); auto();
    }
    sel.onchange=draw; draw();
  });
}
function pMembers0(){setApp('<section class="sec"><div class="wrap"><h2 class="t">Verified Members</h2><p class="sub">Click "ID Card" to view the official digital ID.</p>'+noDb()+'<input id="q" placeholder="Search by name or batch..." style="width:100%;max-width:360px;padding:10px;border:1px solid #cdd5e4;border-radius:8px;margin-bottom:18px"><div class="grid" id="ml"></div></div></section>');
  if(!sb)return;sb.from('public_members').select('*').order('position_rank').order('full_name').then(function(r){var all=visibleMembers(r.data||[]);all.forEach(function(m){m._q=(m.full_name+' '+(m.batch||'')+' '+(m.member_code||'')+' '+(m.position||'')).toLowerCase()});$('#ml').innerHTML=mCards(all);var qt=null;$('#q').oninput=function(){var v=this.value.toLowerCase().trim();clearTimeout(qt);qt=setTimeout(function(){if($('#ml'))$('#ml').innerHTML=mCards(v?all.filter(function(m){return m._q.indexOf(v)>-1}):all)},120)}})}

/* ---------- ID CARD + VERIFY ---------- */
function cardHtml(m,pv){
  var ph=m._photo?esc(m._photo):(m.photo_url?safeUrl(m.photo_url):''),role=String((pv?m.designation:(m.position||m.designation))||'').replace(/\s*,\s*/g,', '),
  fac=/teacher|faculty|lecturer|professor|dean/.test(String((m.member_type||'')+' '+role).toLowerCase()),
  tl=fac?[['Department',m.department||'Civil Engineering'],['Institution',CFG.UNIVERSITY||'Sonargaon University'],['Member ID',m.member_code||'SUCEC-'+String(CFG.SESSION||'').slice(-2)+'-XXXX'],['Card type',/dean/.test(role.toLowerCase())?'Dean & Head':'Faculty Member']]:pv?[['Student ID',m.student_id||'-'],['Batch',m.batch||'-'],['Semester',m.semester||'-'],['Blood group',m.blood_group||'-'],['Valid thru',CFG.VALID_THRU||'']]:[['Batch',m.batch||'-']].concat(m.semester?[['Semester',m.semester]]:[]).concat([['Valid thru',CFG.VALID_THRU||'']]).concat(m.department?[['Department',m.department]]:[]).concat(m.verified_at?[['Verified on',fmt(m.verified_at)]]:[]),
  cn=cIc(m.linkedin_url,LII)+cIc(m.facebook_url,FBI);
  return '<div class="ic2" id="'+(pv?'pvc':'idc')+'" data-mc="'+esc(m.member_code||'')+'" data-sid="'+esc(m.student_id||'')+'" data-role="'+esc(role)+'"'+cardPosStyle(role,m)+'><div class="h"><div class="lg">'+(LOGO()?'<img loading="lazy" decoding="async" src="'+safeUrl(LOGO())+'" crossorigin="anonymous" alt="">':'SU')+'</div><div><small>'+esc((CFG.UNIVERSITY||'').toUpperCase())+'</small><b>'+esc(BRANDNAME())+'</b></div><div class="bdg">'+(pv?'<span class="pvt">PREVIEW</span>':I('check',20,'#f0b6e6'))+'</div></div>'
  +(ph?'<img loading="lazy" decoding="async" class="pic" crossorigin="anonymous" src="'+ph+'">':'<div class="pic"></div>')
  +'<div class="nm" style="font-size:'+fitNm(m.full_name)+'px">'+esc(m.full_name)+'</div><span class="ps" style="font-size:'+fitPs(role)+'px">'+esc(role)+'</span><div class="cd">'+esc(m.member_code||'SUCEC-'+String(CFG.SESSION||'').slice(-2)+'-XXXX')+'</div>'
  +'<div class="tl">'+tl.map(function(t){return '<div><small>'+t[0]+'</small><b'+(t[0]==='Institution'?' class="inst"':'')+'>'+esc(t[1])+'</b></div>'}).join('')+'</div>'
  +'<div class="ft"><div><small>CONNECT</small><div class="cn">'+(cn||'<span>'+I('globe',13,'#fff')+'</span>')+'</div></div><div style="text-align:right"><small>SCAN TO VERIFY</small><div class="qr" id="qr" style="margin:6px 0 0 auto"></div></div></div></div>';
}
function showCard(d){
  $('#cw').innerHTML='<div class="msg ok" style="max-width:340px;margin:0 auto 14px">'+I('check',16,'#0d6b3a')+' Verified member of '+esc(CFG.SHORT)+'</div><div class="idwrap">'+cardHtml(d)+'</div><p style="text-align:center"><button class="btn" id="dl">'+I('download',14)+' Download PNG</button> <button class="btn lt" onclick="window.print()">'+I('printer',14)+' Print ID Card</button></p>';
  QRC($('#qr'),{text:location.origin+'/#verify/'+d.member_code,width:54,height:54});
  $('#dl').onclick=function(){H2C($('#idc'),{useCORS:true,scale:3,backgroundColor:null}).then(function(c){var a=document.createElement('a');a.download=d.member_code+'.png';a.href=c.toDataURL('image/png');a.click()})};
}
function pCard0(code){
  if(!code){
    setApp('<section class="sec"><div class="wrap"><h2 class="t">Get your Member ID Card</h2><p class="sub">Enter your Student ID and the phone number the club has for you.</p>'+noDb()+'<form class="f" id="vf"><label>Student ID</label><input id="vs" required><label>Phone number</label><input id="vp" type="tel" required><button class="btn" style="margin-top:12px">Show my ID card</button><div id="vm"></div></form><div id="cw" style="margin-top:22px"></div></div></section>');
    $('#vf').onsubmit=function(e){e.preventDefault();if(!sb)return;var m=$('#vm');m.innerHTML='<div class="msg">Checking...</div>';
      sb.rpc('member_card',{p_student:$('#vs').value.trim(),p_phone:$('#vp').value.trim()}).then(function(r){
        if(r.error||!r.data){m.innerHTML='<div class="msg bad"><b>Not found.</b> Student ID or phone does not match an approved member. Contact the club if you are a member.</div>';return}
        m.innerHTML='';semThen(r.data,$('#vs').value.trim(),$('#vp').value.trim(),function(d){showCard(d);$('#cw').scrollIntoView({behavior:'smooth'})})})};
    return}
  setApp('<section class="sec"><div class="wrap" id="cw">Checking...</div></section>');if(!sb){$('#cw').innerHTML=noDb();return}
  sb.from('public_members').select('*').eq('member_code',code).maybeSingle().then(function(r){
    if(!r.data){$('#cw').innerHTML='<div class="msg bad"><b>Not verified.</b> No approved member found with ID '+esc(code)+'.</div>';return}
    showCard(r.data)});
}

/* ---------- shared: popup, social popup, payment popup, courses, member login ---------- */
ICO.chev='<path d="m9 18 6-6-6-6"/>';
ICO.copy='<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>';
ICO.play='<polygon points="6 3 20 12 6 21 6 3"/>';
ICO.x='<path d="M18 6 6 18"/><path d="m6 6 12 12"/>';
var SOCN={facebook:'Facebook',linkedin:'LinkedIn',instagram:'Instagram',youtube:'YouTube'};
function openModal(html,wide){closeModal();var h=document.createElement('div');h.className='modal';h.id='gm';h.onclick=function(e){if(e.target===h)closeModal()};h.innerHTML='<div class="mbox" style="max-width:'+(wide?'780':'460')+'px">'+html+'</div>';document.body.appendChild(h);return h}
function closeModal(){var m=document.getElementById('gm');if(m)m.remove()}
function msgModal(t,msg,ok){openModal('<h3 style="margin:0 0 8px">'+esc(t)+'</h3><div class="msg '+(ok?'ok':'bad')+'" style="margin:0 0 14px">'+msg+'</div><button class="btn" type="button" onclick="closeModal()">OK</button>')}
function soc(k,u,n){u=safeUrl(u);return u?'<a data-soc="'+k+'" data-n="'+esc(n||'')+'" href="'+u+'" title="'+(SOCN[k]||k)+'">'+I(k,14,'#fff')+'</a>':''}
function socPopup(k,u,n){u=safeUrl(u);if(!u)return;
  openModal('<div style="text-align:center"><div style="width:56px;height:56px;border-radius:14px;background:#241A6E;display:grid;place-items:center;margin:0 auto 12px">'+I(k,26,'#fff')+'</div><h3 style="margin:0 0 4px">'+(SOCN[k]||k)+' profile</h3><p class="muted" style="margin:0 0 6px">'+esc(n||'')+'</p><p style="font-size:12px;word-break:break-all;color:#6a6790;margin:0 0 16px">'+u+'</p><a class="btn" target="_blank" rel="noopener" href="'+u+'" onclick="setTimeout(closeModal,250)">Open '+(SOCN[k]||k)+'</a> <button class="btn lt" type="button" onclick="closeModal()">Cancel</button></div>')}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-soc]');if(a){e.preventDefault();socPopup(a.getAttribute('data-soc'),a.getAttribute('href'),a.getAttribute('data-n'))}});

function errTxt(t){t=String(t||'Error');
  return /ALREADY_GENERATED/.test(t)?'You already generated an ID with these details. To change something, request a change (20 tk) or ask the admin for permission.'
   :/INVALID_TRX/.test(t)?'Transaction ID must be exactly '+(CFG.TRX_LEN||10)+' letters/numbers.'
   :/PAYMENT_REQUIRED/.test(t)?'Please choose a payment method and add your TrxID.'
   :/NOT_FOUND/.test(t)?'No member found with this Student ID and phone.'
   :/REQUEST_PENDING/.test(t)?'You already have a change request waiting for the admin.'
   :/TRX_USED|trx/i.test(t)?'This Transaction ID is already used.'
   :/email/i.test(t)?'This email is already used.':/phone/i.test(t)?'This phone number is already used.':t}

function copyText(t,btn){var ok=function(){btn.innerHTML=I('check',14)+' Copied';setTimeout(function(){btn.innerHTML=I('copy',14)+' Copy'},1800)};
  var fb=function(){var x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();try{document.execCommand('copy')}catch(e){}x.remove();ok()};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb()}

function payPopup(method,amount,cb,cur){
  var logo=method==='Nagad'?IMG.ng:IMG.bk,num=(CFG.PAY||{})[method]||'',L=CFG.TRX_LEN||10;cur=cur||{};
  openModal('<div style="display:flex;align-items:center;gap:12px;margin-bottom:8px"><img loading="lazy" decoding="async" src="'+logo+'" alt="'+method+'" style="height:40px;width:auto"><h3 style="margin:0;flex:1">Pay with '+method+'</h3><button type="button" class="btn lt sm" onclick="closeModal()" aria-label="Close">'+I('x',14)+'</button></div>'
   +'<div class="paynote">Send <b>'+amount+' tk</b> via '+method+' &quot;Send Money&quot; to the number below, then enter your '+L+'-character Transaction ID (TrxID).</div>'
   +'<div class="paynum"><div><small>'+method+' number (Personal)</small><b>'+esc(num)+'</b></div><button type="button" class="btn lt sm" id="pcopy">'+I('copy',14)+' Copy</button></div>'
   +'<form class="f" id="payf" autocomplete="off"><label>Your '+method+' number (the one you sent from)</label><input name="num" type="tel" required placeholder="01XXXXXXXXX" pattern="[0-9+ ]{10,15}" title="Enter the number you paid from" value="'+esc(cur.number||'')+'">'
   +'<label>Transaction ID (TrxID), exactly '+L+' characters</label><input name="trx" required maxlength="'+L+'" minlength="'+L+'" pattern="[A-Za-z0-9]{'+L+'}" title="Exactly '+L+' letters/numbers" placeholder="e.g. 9K38DA82PX" style="text-transform:uppercase;letter-spacing:1px;font-family:monospace" value="'+esc(cur.trx||'')+'">'
   +'<div class="muted" id="pcnt" style="margin-top:4px;font-size:12px">'+(cur.trx||'').length+' / '+L+'</div><div id="pmsg"></div><button class="btn" style="width:100%;justify-content:center;margin-top:12px">Confirm payment details</button></form>');
  $('#pcopy').onclick=function(){copyText(num,this)};
  var ti=document.querySelector('#payf input[name=trx]');
  ti.oninput=function(){this.value=this.value.replace(/[^A-Za-z0-9]/g,'').toUpperCase().slice(0,L);$('#pcnt').textContent=this.value.length+' / '+L};
  $('#payf').onsubmit=function(e){e.preventDefault();var f=e.target,t=f.trx.value.trim().toUpperCase();
    if(t.length!==L){$('#pmsg').innerHTML='<div class="msg bad">TrxID must be exactly '+L+' letters/numbers.</div>';return}
    closeModal();cb({method:method,number:f.num.value.trim(),trx:t})}
}
function payBind(f){
  var list=$('#pmlist'),sum=$('#pmsum'),cur=null,fee=CFG.FEE||200;
  function set(p){cur=p;show()}
  function show(){list.querySelectorAll('.pmrow').forEach(function(b){b.classList.toggle('on',!!cur&&b.getAttribute('data-m')===cur.method)});
    sum.innerHTML=cur?'<div class="msg ok" style="display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap"><span>'+I('check',16,'#0d6b3a')+' <b>'+cur.method+'</b> payment added &bull; TrxID <b>'+esc(cur.trx)+'</b></span><a href="#" id="pchg">Change</a></div>':'';
    f.pay_method.value=cur?cur.method:'';f.pay_number.value=cur?cur.number:'';f.trx_id.value=cur?cur.trx:'';
    var c=$('#pchg');if(c)c.onclick=function(e){e.preventDefault();payPopup(cur.method,fee,set,cur)}}
  list.querySelectorAll('.pmrow').forEach(function(b){b.onclick=function(){var m=b.getAttribute('data-m');payPopup(m,fee,set,cur&&cur.method===m?cur:null)}});
  f.addEventListener('reset',function(){cur=null;setTimeout(show,0)})
}

/* 20 tk change request */
function changeReqPopup(){
  var fee=CFG.CHANGE_FEE||20;
  openModal('<h3 style="margin:0 0 4px">Request a change ('+fee+' tk)</h3><p class="muted" style="margin:0 0 4px">An ID can be generated only once. To change something, pay '+fee+' tk. After the admin approves, you can submit the form once more.</p>'
   +'<form class="f" id="crf"><label>Student ID</label><input name="s" required><label>Phone (the one you joined with)</label><input name="p" type="tel" required><label>What do you want to change?</label><textarea name="n" rows="3" required></textarea>'
   +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">'+(CFG.PAY_METHODS||[]).map(function(m){return '<button class="btn" data-m="'+m+'">Pay '+fee+' tk with '+m+'</button>'}).join('')+'<button class="btn lt" type="button" onclick="closeModal()">Cancel</button></div></form>');
  $('#crf').onsubmit=function(e){e.preventDefault();var f=e.target,m=e.submitter&&e.submitter.getAttribute('data-m')||(CFG.PAY_METHODS||['bKash'])[0],d={student_id:f.s.value.trim(),phone:f.p.value.trim(),note:f.n.value.trim()};
    payPopup(m,fee,function(p){
      sb.rpc('request_change',{p:{student_id:d.student_id,phone:d.phone,note:d.note,pay_method:p.method,pay_number:p.number,trx_id:p.trx}}).then(function(r){
        if(r.error)msgModal('Could not send',esc(errTxt(r.error.message)),false);
        else msgModal('Request sent','Your change request and payment details were sent to the admin. After approval, open the Join page and submit the form again.',true)})})}
}

/* ---------- courses (YouTube overview popup, members-only) ---------- */
ICO.play2='<polygon points="6 3 20 12 6 21 6 3"/>';
function ytId(u){var m=String(u||'').match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/);return m?m[1]:''}
var CRS=[],MEM=null;
var MEM_CRED=null;
try{localStorage.removeItem('sucec_m')}catch(e){}
function memGet(){return MEM_CRED}
function memSet(v){MEM_CRED=v||null}
function memLogout(){memSet(null);loadCourses()}
function memLogin(){
  openModal('<h3 style="margin:0 0 4px">Member login</h3><p class="muted" style="margin:0 0 4px">For approved club members and teachers. Use your Member ID and the phone number you joined with.</p><form class="f" id="mlf"><label>Member ID</label><input name="c" required placeholder="SUCEC-26-0001" style="text-transform:uppercase"><label>Phone number</label><input name="p" type="tel" required placeholder="01XXXXXXXXX"><div id="mlm"></div><button class="btn" style="margin-top:12px">Log in</button> <button class="btn lt" type="button" onclick="closeModal()">Cancel</button></form>');
  $('#mlf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),c=d.get('c').toString().trim().toUpperCase(),p=d.get('p').toString().trim();$('#mlm').innerHTML='<div class="msg">Checking...</div>';
    sb.rpc('member_login',{p_code:c,p_phone:p}).then(function(r){if(r.error||!r.data||!r.data.length){$('#mlm').innerHTML='<div class="msg bad">Member ID or phone is not correct, or your ID is not approved yet.</div>';return}memSet({c:c,p:p});closeModal();loadCourses()})}
}
function crsCard(c,i){
  if(c.locked)return '<div class="o-c o-crs o-lock" data-t="pro"><div class="o-ic">'+G('lock')+'</div><span class="o-bd o-pro">Members only</span><h3>'+esc(c.title)+'</h3><p>'+esc((c.description||'').slice(0,140))+'</p><div class="o-crsb"><button type="button" class="o-btn" onclick="memLogin()">Log in to access</button></div></div>';
  var id=ytId(c.video_url),mem=c.visibility==='members',lk=safeUrl(c.link_url);
  return '<div class="o-c o-crs" data-t="'+(mem?'pro':'free')+'">'
   +(id?'<div class="o-th" onclick="crsOpen('+i+')"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg"><div class="o-play"><span>'+I('play',22,'#fff')+'</span></div></div>':'<div class="o-ic">'+G('play')+'</div>')
   +'<span class="o-bd '+(mem?'o-pro':'o-free')+'">'+I(mem?'lock':'play',12,'currentColor')+' '+(mem?'Members only':'Free')+'</span>'+(c.category?' <span class="o-bd o-cat">'+esc(c.category)+'</span>':'')
   +'<h3>'+esc(c.title)+'</h3><p>'+esc((c.description||'').slice(0,140))+'</p>'
   +'<div class="o-crsb"><button type="button" class="o-btn" onclick="crsOpen('+i+')">'+(id?'Watch overview':'Details')+'</button>'+(lk?'<a class="o-btn o-o" target="_blank" rel="noopener" href="'+lk+'">'+esc(c.link_label||'Open course')+'</a>':'')+'</div></div>'}
function crsOpen(i){var c=CRS[i];if(!c)return;var id=ytId(c.video_url),lk=safeUrl(c.link_url);
  openModal((id?'<div class="vidbox"><iframe src="https://www.youtube-nocookie.com/embed/'+id+'?rel=0&autoplay=1" title="'+esc(c.title)+'" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>':'')
   +'<h3 style="margin:14px 0 6px">'+esc(c.title)+'</h3><p style="white-space:pre-line;color:#33305c;margin:0">'+esc(c.description||'')+'</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">'+(lk?'<a class="btn" target="_blank" rel="noopener" href="'+lk+'">'+esc(c.link_label||'Open course')+'</a>':'')+'<button class="btn lt" type="button" onclick="closeModal()">Close</button></div>',true)}
function renderCourses(){
  var box=$('#cg');if(!box)return;
  $('#crsbtn').innerHTML=MEM?'<span class="o-who">'+I('user',16,'#F0B8E7')+' '+esc(MEM.n)+'</span><button type="button" class="o-btn o-o" onclick="memLogout()">Logout</button>':'<button type="button" class="o-btn o-o" onclick="memLogin()">Member login</button>';
  $('#crsub').textContent='Free for everyone. Premium courses are free for club members.';
  $('#crtabs').innerHTML='<div class="o-tabs" id="tabs"><button type="button" class="o-on" data-f="all">All</button><button type="button" data-f="free">Free</button><button type="button" data-f="pro">Members only</button></div>';
  box.innerHTML=CRS.length?CRS.map(crsCard).join(''):'<p class="o-sub">No courses yet. Check back soon.</p>';
  document.querySelectorAll('#tabs button').forEach(function(b){b.onclick=function(){document.querySelectorAll('#tabs button').forEach(function(x){x.classList.remove('o-on')});b.classList.add('o-on');var f=b.getAttribute('data-f');document.querySelectorAll('#cg .o-c').forEach(function(c){c.style.display=(f==='all'||c.getAttribute('data-t')===f)?'':'none'})}})
}
function loadCourses(){
  var box=$('#cg');if(!box)return;
  if(!sb){box.innerHTML='<p class="o-sub">Connect Supabase to show courses.</p>';return}
  var s=memGet();
  /* fix9: public courses + locked list cached; member login/courses never cached */
  var who=s?Promise.resolve(sb.rpc('member_login',{p_code:s.c,p_phone:s.p})).catch(function(){return {data:null,error:1}}):Promise.resolve({data:null});
  var mine=null;
  pubSWR('courses',600000,function(){
    return Promise.all([
      sb.from('courses').select('*').eq('is_published',true).eq('visibility','public').order('sort_order').order('created_at'),
      Promise.resolve(sb.rpc('public_member_course_list')).catch(function(){return {data:null,error:1}})
    ]).then(function(r){return {pub:r[0].data||[],lock:r[1]&&r[1].data,lockErr:!!(r[1]&&r[1].error)}});
  },function(d){
    who.then(function(wr){
      if(!$('#cg'))return;
      var m=(wr.data&&wr.data[0])||null;MEM=m?{n:m.full_name,t:m.member_type}:null;
      if(s&&!m&&!wr.error)memSet(null);
      var done=function(x){CRS=(d.pub||[]).concat(x||[]);renderCourses()};
      if(!MEM){var L=d.lock;if(typeof L==='string'){try{L=JSON.parse(L)}catch(e){L=null}}
        var lk=(d.lockErr||!Array.isArray(L))?[{locked:1,title:'Members-only courses',description:'Premium courses are free for club members. Log in with your Member ID to see them.'}]:L.map(function(x){return Object.assign({},x,{locked:1})});
        return done(lk)}
      if(!mine)mine=Promise.resolve(sb.rpc('member_courses',{p_code:s.c,p_phone:s.p})).catch(function(){return {data:null}});
      mine.then(function(x){done(x.data)})
    });
  });
}

/* ---------- JOIN ---------- */
ICO.upload='<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>';
ICO.download='<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>';
ICO.shield='<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>';
ICO.printer='<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>';
/* ===== PHOTO TOOLKIT =====
   Limit: CFG.PHOTO_MAX_MB (nobody can upload more; change the number any time). Quality is never reduced on purpose.
   Photos go to Supabase first; if that fails (storage full) they go to Google Drive (CFG.PHOTO_DRIVE_URLS, one link per Gmail account, tried in order). */
function PMAX(){return Math.round((Number(CFG.PHOTO_MAX_MB)||3)*1048576)}
function PMAXT(){return (Number(CFG.PHOTO_MAX_MB)||3)+'MB'}
function toB64(f){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(String(r.result).split(',')[1]||'')};r.onerror=function(){rej(new Error('Could not read the photo.'))};r.readAsDataURL(f)})}
function driveUrls(){return (CFG.PHOTO_DRIVE_URLS||[]).filter(function(u){return /^https:\/\/script\.google\.com\//.test(String(u||''))})}
function driveCall(url,body){return fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)}).then(function(r){return r.json()})}
function drivePut(file){var U=driveUrls();if(!U.length)return Promise.reject(new Error('No Google Drive storage is set up.'));
  return toB64(file).then(function(b){var i=0,last='All photo storage is full.';
    function nx(){if(i>=U.length)return Promise.reject(new Error(last));var u=U[i++];
      return driveCall(u,{action:'photo',mime:file.type||'image/jpeg',data:b}).then(function(x){if(x&&x.ok&&x.url)return x.url;last=(x&&x.error&&x.error!=='FULL')?x.error:'All photo storage is full.';return nx()},function(){return nx()})}
    return nx()})}
function putPhoto(file,folder){
  var ext=file.type==='image/png'?'png':file.type==='image/webp'?'webp':'jpg';
  function sbUp(){var path=folder+'/'+crypto.randomUUID()+'.'+ext;return sb.storage.from('member-photos').upload(path,file,{contentType:file.type||'image/jpeg'}).then(function(u){if(u.error)throw u.error;return sb.storage.from('member-photos').getPublicUrl(path).data.publicUrl})}
  if(CFG.PHOTO_DRIVE_FIRST&&driveUrls().length)return drivePut(file).catch(sbUp);
  return sbUp().catch(function(e){if(!driveUrls().length)throw e;return drivePut(file).catch(function(d){throw new Error('Photo storage is full ('+((e&&e.message)||e)+'; '+((d&&d.message)||d)+')')})})}
function putMedia(file,folder){
  var ext=(file.name.split('.').pop()||'mp4').toLowerCase().replace(/[^a-z0-9]/g,'')||'mp4';
  var path=folder+'/'+crypto.randomUUID()+'.'+ext;
  return sb.storage.from('member-photos').upload(path,file,{contentType:file.type||'video/mp4'}).then(function(u){if(u.error)throw u.error;return sb.storage.from('member-photos').getPublicUrl(path).data.publicUrl});
}
function photoBlob(url){return fetch(url).then(function(r){if(!r.ok)throw 0;return r.blob()}).catch(function(){
  var m=/googleusercontent\.com\/d\/([\w-]+)/.exec(String(url)),U=driveUrls(),i=0;
  if(!m||!U.length)throw new Error('Cannot open this photo for adjusting. Upload it again from Position > New photo.');
  function nx(){if(i>=U.length)return Promise.reject(new Error('Cannot open this photo for adjusting.'));
    return driveCall(U[i++],{action:'get',id:m[1]}).then(function(x){if(x&&x.ok){var bin=atob(x.data),a=new Uint8Array(bin.length);for(var k=0;k<bin.length;k++)a[k]=bin.charCodeAt(k);return new Blob([a],{type:x.mime||'image/jpeg'})}return nx()},function(){return nx()})}
  return nx()})}
/* Drag-to-fit window. Resolves: null = cancelled, File = photo to use (fitted crop or the untouched original). */
function framePhoto(src,o){o=o||{};return new Promise(function(res,rej){
  var url=URL.createObjectURL(src),im=new Image();
  im.onerror=function(){URL.revokeObjectURL(url);rej(new Error('Could not read this photo. Please use a JPG or PNG.'))};
  im.onload=function(){
    var iw=im.naturalWidth,ih=im.naturalHeight,FS=Math.round(Math.min(300,Math.max(220,window.innerWidth-90))),s0=Math.max(FS/iw,FS/ih),z=1,x=(FS-iw*s0)/2,y=(FS-ih*s0)/2,pts={},pd=0;
    var h=document.createElement('div');h.className='modal';h.style.zIndex=300;
    h.innerHTML='<div class="mbox" style="max-width:380px;text-align:center"><h3 style="margin:0 0 4px">'+esc(o.title||'Fit your photo')+'</h3><p class="muted" style="margin:0 0 10px">Drag the photo to move it. Use the slider or pinch to zoom.</p>'
     +'<div id="fpf" style="width:'+FS+'px;height:'+FS+'px;margin:0 auto;overflow:hidden;position:relative;border-radius:16px;border:3px solid #B3379F;background:#000;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none"><img loading="lazy" decoding="async" id="fpi" alt="" draggable="false" style="position:absolute;left:0;top:0;max-width:none;width:'+iw+'px;height:'+ih+'px;transform-origin:0 0;pointer-events:none"></div>'
     +'<input id="fpz" type="range" min="1" max="4" step="0.01" value="1" style="width:'+FS+'px;margin:12px 0 4px">'
     +'<div id="fpm" class="muted" style="min-height:18px"></div>'
     +'<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:6px"><button type="button" class="btn" id="fpok">Save fitted photo</button>'+(o.noOrig?'':'<button type="button" class="btn lt" id="fpor">Use original</button>')+'<button type="button" class="btn lt" id="fpx">Cancel</button></div></div>';
    document.body.appendChild(h);
    var fr=h.querySelector('#fpf'),img=h.querySelector('#fpi'),zr=h.querySelector('#fpz'),fm=h.querySelector('#fpm');
    img.src=url;
    function done(v,err){URL.revokeObjectURL(url);h.remove();if(err)rej(err);else res(v)}
    function draw(){var s=s0*z;x=Math.min(0,Math.max(FS-iw*s,x));y=Math.min(0,Math.max(FS-ih*s,y));img.style.transform='translate('+x+'px,'+y+'px) scale('+s+')'}
    function setZ(nz,cx,cy){nz=Math.min(4,Math.max(1,nz));var r=nz/z;x=cx-(cx-x)*r;y=cy-(cy-y)*r;z=nz;zr.value=nz;draw()}
    function dist(){var k=Object.keys(pts);if(k.length<2)return 0;return Math.hypot(pts[k[0]].x-pts[k[1]].x,pts[k[0]].y-pts[k[1]].y)}
    fr.onpointerdown=function(e){try{fr.setPointerCapture(e.pointerId)}catch(_){}pts[e.pointerId]={x:e.clientX,y:e.clientY};pd=dist();fr.style.cursor='grabbing'};
    fr.onpointermove=function(e){var p=pts[e.pointerId];if(!p)return;
      if(Object.keys(pts).length>=2){pts[e.pointerId]={x:e.clientX,y:e.clientY};var d2=dist();if(pd&&d2){var r=fr.getBoundingClientRect(),k=Object.keys(pts);setZ(z*d2/pd,(pts[k[0]].x+pts[k[1]].x)/2-r.left,(pts[k[0]].y+pts[k[1]].y)/2-r.top)}pd=d2;return}
      x+=e.clientX-p.x;y+=e.clientY-p.y;pts[e.pointerId]={x:e.clientX,y:e.clientY};draw()};
    fr.onpointerup=fr.onpointercancel=function(e){delete pts[e.pointerId];pd=dist();fr.style.cursor='grab'};
    fr.onwheel=function(e){e.preventDefault();var r=fr.getBoundingClientRect();setZ(z*(e.deltaY<0?1.08:1/1.08),e.clientX-r.left,e.clientY-r.top)};
    zr.oninput=function(){setZ(parseFloat(zr.value),FS/2,FS/2)};
    h.querySelector('#fpx').onclick=function(){done(null)};
    var orb=h.querySelector('#fpor');if(orb)orb.onclick=function(){done(src instanceof File?src:new File([src],'photo.jpg',{type:src.type||'image/jpeg'}))};
    h.querySelector('#fpok').onclick=function(){
      var s=s0*z,sx=Math.max(0,-x/s),sy=Math.max(0,-y/s),sw=Math.min(FS/s,iw-sx),sh=Math.min(FS/s,ih-sy),out=Math.max(1,Math.round(Math.min(sw,2000))),c=document.createElement('canvas');
      c.width=out;c.height=out;var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,out,out);g.drawImage(im,sx,sy,sw,sh,0,0,out,out);
      var q=.95,max=PMAX();
      (function enc(){c.toBlob(function(b){
        if(!b)return done(null,new Error('Could not process this photo.'));
        if(b.size>max&&q>.6){q-=.05;return enc()}
        if(b.size>max){fm.innerHTML='<span style="color:#c0264b">Fitted photo is over '+PMAXT()+'. Zoom in a little more.</span>';return}
        done(new File([b],'photo.jpg',{type:'image/jpeg'}))},'image/jpeg',q)})()};
    draw()};
  im.src=url})}
/* admin: re-fit an existing member photo */
function fitPhoto(i){var m=ADM[i];if(!m||!m.photo_url){alert('This member has no photo.');return}
  photoBlob(m.photo_url).then(function(b){return framePhoto(b,{title:'Fit photo: '+(m.full_name||''),noOrig:true})}).then(function(r){if(!r)return;
    return putPhoto(r,'admin').then(function(u){return sb.from('members').update({photo_url:u}).eq('id',m.id).then(function(x){if(x.error)throw x.error;adminView()})})}).catch(function(er){alert((er&&er.message)||er)})}
/* admin: replace an existing executive/faculty/member photo in the same record */
function changePhoto(i){var m=ADM[i];if(!m)return;
  var inp=document.createElement('input');inp.type='file';inp.accept='image/png,image/jpeg,image/webp';inp.style.display='none';document.body.appendChild(inp);
  inp.onchange=function(){var fl=inp.files&&inp.files[0];inp.remove();if(!fl)return;
    if(!/^image\//.test(fl.type||'')){alert('Please choose an image (JPG, PNG or WebP).');return}
    if(fl.size>PMAX()){alert('Photo is over '+PMAXT()+'.');return}
    framePhoto(fl,{title:'Change photo: '+(m.full_name||''),noOrig:true}).then(function(r){if(!r)return;
      return putPhoto(r,'admin').then(function(u){return sb.from('members').update({photo_url:u}).eq('id',m.id).then(function(x){if(x.error)throw x.error;adminView();alert('Photo changed for '+(m.full_name||'this member')+'.')})})
    }).catch(function(er){alert((er&&er.message)||er)})};
  inp.click()}
function joinOn(){return !!CFG.JOIN_URL&&String(CFG.JOIN_URL).indexOf('http')===0}
function joinSend(meta){if(!joinOn())return joinFallback(meta);return fetch(CFG.JOIN_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'join',data:meta})}).then(function(r){return r.json()}).then(function(x){return !!(x&&x.ok)}).catch(function(){return false})}
var PH='',PHF=null;
function donateRefCode(){var c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',r='';for(var i=0;i<6;i++)r+=c.charAt(Math.floor(Math.random()*c.length));return 'SUCEC-D'+r}
function pDonate(){
  var ref=donateRefCode(),methods=(CFG.PAY_METHODS&&CFG.PAY_METHODS.length?CFG.PAY_METHODS:['bKash','Nagad']);
  var payRows=methods.map(function(m){var num=(CFG.PAY&&CFG.PAY[m])||'';return '<div class="fl full"><label>'+esc(m)+' number (Send Money)</label><div style="display:flex;gap:8px;align-items:center"><input readonly value="'+esc(num)+'" style="flex:1;font-weight:700;letter-spacing:1px"><button type="button" class="btn sm dn-copy" data-num="'+esc(num)+'">Copy</button></div></div>'}).join('');
  setApp('<style>.dn-wrap h2.t,.dn-wrap h3,.dn-wrap .btn,.dn-wrap .dn-amt,.dn-wrap .dn-sum b,.dn-wrap .dn-ref{font-family:Poppins,\'IBM Plex Sans\',sans-serif}.dn-sum{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}.dn-sum>div{flex:1;min-width:140px;border:1px solid #dde3f0;border-radius:14px;padding:14px;text-align:center}.dn-sum b{display:block;font-size:24px}.dn-tbl{width:100%;border-collapse:collapse;font-size:14px}.dn-tbl th,.dn-tbl td{padding:9px 8px;border-bottom:1px solid #e4e8f2;text-align:left}</style><section class="sec"><div class="wrap dn-wrap" style="max-width:760px">'
  +'<span class="tag">SUPPORT THE CLUB</span><h2 class="t" style="font-size:clamp(26px,4vw,36px);margin-top:12px">Support SUCEC</h2>'
  +'<p class="sub">Your donation helps the Sonargaon University Civil Engineering Club run workshops, seminars, competitions, equipment and student activities. Every contribution, large or small, helps the club grow. Thank you for standing with us.</p>'
  +'<form class="f" id="dnf"><div class="f2g">'
  +'<div class="fl full"><label>Donation amount (Tk) *</label><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">'+[100,200,500,1000].map(function(a){return '<button type="button" class="btn sm dn-amt" data-a="'+a+'">'+a+' Tk</button>'}).join('')+'</div><input name="amount" type="number" min="10" step="1" placeholder="Or enter a custom amount" required></div>'
  +'<div class="fl"><label>Your name *</label><input name="name" placeholder="Your full name" required></div>'
  +'<div class="fl"><label>Phone / email (optional)</label><input name="contact" placeholder="01XXXXXXXXX or email"></div>'
  +'<div class="fl full"><label>Payment method *</label><select name="method" required>'+methods.map(function(m){return '<option>'+esc(m)+'</option>'}).join('')+'</select></div>'
  +payRows
  +'<div class="fl full"><div class="msg" style="margin:0"><b>Send Money only</b> — not Cash Out, not Merchant Payment. In the bKash/Nagad <b>Reference</b> field, write this code exactly: <b style="letter-spacing:1px">'+ref+'</b> <button type="button" class="btn sm dn-copy" data-num="'+ref+'">Copy</button></div></div>'
  +'<div class="fl"><label>Reference code *</label><input name="reference" value="'+ref+'" required></div>'
  +'<div class="fl"><label>Your bKash/Nagad sender number *</label><input name="sender" type="tel" placeholder="01XXXXXXXXX" maxlength="11" required></div>'
  +'<div class="fl full"><label>TrxID *</label><input name="trxid" placeholder="Transaction ID from the confirmation SMS" required></div>'
  +'<div class="fl full"><label style="display:flex;gap:8px;align-items:center;font-weight:600"><input name="showname" type="checkbox" style="width:auto"> Show my name publicly in the donor list</label><p class="muted" style="margin:4px 0 0">Unchecked = you will appear as Anonymous. Only verified (Paid) donations are ever listed.</p></div>'
  +'<div class="fl full"><label>Message (optional)</label><textarea name="message" rows="3" placeholder="Anything you would like to say to the club"></textarea></div>'
  +'</div><div id="dnm" style="margin-top:14px"></div>'
  +'<button class="btn" type="submit" style="margin-top:14px">Submit donation</button>'
  +'<p class="muted" style="margin-top:10px">After you submit, your donation stays <b>pending verification</b>. The club will match the amount, sender number, TrxID and reference code against the actual bKash/Nagad record before confirming it.</p>'
  +'</form>'
  +'<div style="margin-top:34px"><span class="tag">TRANSPARENCY</span><h3 style="font-size:24px;margin:12px 0 4px">Where your donation goes</h3>'
  +'<p class="sub">Donations support workshops, events, equipment and student activities. Only donations verified as <b>Paid</b> appear below — pending, fake or cancelled submissions are never shown.</p>'
  +'<div class="dn-sum"><div><b id="dn-rec">—</b><span class="muted">Received</span></div><div><b id="dn-spent">—</b><span class="muted">Spent</span></div><div><b id="dn-bal">—</b><span class="muted">Balance</span></div></div>'
  +'<div id="dn-list"><p class="muted">Loading verified donations...</p></div>'
  +'<div id="dn-exp" style="margin-top:16px"></div></div>'
  +'</div></section>');
  var form=$('#dnf'),msg=$('#dnm');
  form.querySelectorAll('.dn-amt').forEach(function(b){b.onclick=function(){form.amount.value=b.getAttribute('data-a')}});
  form.querySelectorAll('.dn-copy').forEach(function(b){b.onclick=function(){var t=b.getAttribute('data-num');if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t);b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1500)}});
  form.onsubmit=function(e){e.preventDefault();
    var amount=parseInt(form.amount.value,10),name=form.name.value.trim(),method=form.method.value;
    var sender=form.sender.value.replace(/[\s-]/g,''),trx=form.trxid.value.replace(/\s+/g,'').toUpperCase(),reference=form.reference.value.trim().toUpperCase();
    var rules={bKash:[10,10],Nagad:[8,10]},R=rules[method]||[8,10];
    function bad(t){msg.innerHTML='<div class="msg bad">'+esc(t)+'</div>'}
    if(!name)return bad('Please write your name.');
    if(!amount||amount<10)return bad('Please enter a donation amount of at least 10 Tk.');
    if(!/^01[3-9][0-9]{8}$/.test(sender))return bad('Please enter your own 11-digit bKash/Nagad sender number correctly.');
    if(reference!==ref)return bad('The reference code does not match. Please use the code shown above, exactly as written in the Reference field when you sent the money.');
    if(!/^[A-Z0-9]+$/.test(trx)||trx.length<R[0]||trx.length>R[1])return bad(method+' TrxID must be '+(R[0]===R[1]?R[0]:R[0]+'-'+R[1])+' letters/numbers. Please check the confirmation SMS and try again.');
    var payload={action:'donation',name:name,contact:form.contact.value.trim(),amount:amount,method:method,sender:sender,trxid:trx,reference:reference,message:form.message.value.trim(),showName:!!(form.showname&&form.showname.checked)};
    if(!CFG.DONATE_URL||String(CFG.DONATE_URL).indexOf('http')!==0){msg.innerHTML='<div class="msg">Thank you, '+esc(name)+'. Online submission is not connected yet, so please keep your TrxID ('+esc(trx)+') and reference code ('+esc(reference)+') safe and share them with the club admin. Your donation will be confirmed after verification.</div>';return}
    var btn=form.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='Submitting...';
    fetch(CFG.DONATE_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)})
    .then(function(r){return r.json()}).then(function(j){
      btn.disabled=false;btn.textContent='Submit donation';
      if(j&&j.ok){form.reset();msg.innerHTML='<div class="msg">Thank you, '+esc(name)+'! Your donation of '+amount+' Tk has been received and is <b>pending verification</b>. It will be confirmed once the amount, sender number, TrxID and reference code match our '+esc(method)+' record.</div>'}
      else bad((j&&j.error)||'Could not submit. Please check your details and try again.');
    }).catch(function(){btn.disabled=false;btn.textContent='Submit donation';bad('Network problem. Please try again, or keep your TrxID and reference code and contact the club admin.')});
  };
  (function(){var box=$('#dn-list'),exp=$('#dn-exp');function empty(){box.innerHTML='<p class="muted">No verified donations yet.</p>'}
  if(!CFG.DONATE_URL||String(CFG.DONATE_URL).indexOf('http')!==0){empty();return}
  fetch(CFG.DONATE_URL+(CFG.DONATE_URL.indexOf('?')<0?'?':'&')+'action=list&t='+Date.now())
  .then(function(r){return r.json()}).then(function(j){
    if(!j||!j.ok){empty();return}
    var t=j.totals||{};$('#dn-rec').textContent=(t.received||0)+' Tk';$('#dn-spent').textContent=(t.spent||0)+' Tk';$('#dn-bal').textContent=(t.balance||0)+' Tk';
    var d=j.donations||[];
    if(!d.length)empty();else box.innerHTML='<table class="dn-tbl"><tr><th>Date</th><th>Donor</th><th>Amount</th></tr>'+d.map(function(x){return '<tr><td>'+esc(x.date)+'</td><td>'+esc(x.name||'Anonymous')+'</td><td><b>'+esc(x.amount)+' Tk</b></td></tr>'}).join('')+'</table>';
    var ex=j.expenses||[];
    if(ex.length)exp.innerHTML='<h3 style="font-size:18px;margin:0 0 6px">Monthly expense summary</h3>'+ex.map(function(x){return '<p class="muted" style="margin:2px 0">'+esc(x.month)+' — '+esc(x.category)+': <b>'+esc(x.amount)+' Tk</b></p>'}).join('');
  }).catch(empty);})();
}

/* v149: Admin > Donations (verify / fake / cancel / delete + expenses).
   Admin key is asked once per browser session and kept only in
   sessionStorage — never hardcoded in the theme. Server checks it
   against the ADMIN_KEY Script Property in sucec-donation-v3.gs. */
var DON_DATA=null;
function donKey(){try{return sessionStorage.getItem('sucec_don_key')||''}catch(e){return ''}}
function donSetKey(k){try{if(k)sessionStorage.setItem('sucec_don_key',k);else sessionStorage.removeItem('sucec_don_key')}catch(e){}}
function donCall(op,extra){
  var payload={action:'admin',op:op,key:donKey()};
  if(extra)for(var k in extra)payload[k]=extra[k];
  return fetch(CFG.DONATE_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)})
    .then(function(r){return r.json()});
}
function donAdm(b){
  if(!CFG.DONATE_URL||String(CFG.DONATE_URL).indexOf('http')!==0){
    b.innerHTML='<div class="adm-card" style="padding:18px"><h3>Donations setup baki ache</h3>'
      +'<p class="muted">Age <b>sucec-donation-v3.gs</b> Google Sheet e deploy kore /exec URL ta theme CFG.DONATE_URL e boshao, ar Script Properties e <b>ADMIN_KEY</b> (nije banano strong key), TG_BOT_TOKEN, TG_CHAT_ID dao. Tarpor ekhane donation verify / fake / cancel / delete ar expense add kora jabe.</p></div>';
    return;
  }
  if(!donKey()){
    b.innerHTML='<div class="adm-card" style="padding:18px;max-width:520px"><h3>Donation admin key</h3>'
      +'<p class="muted">Donation list dekhte admin key dao. Key ta sudhu ei browser session e thakbe, theme e save hobe na.</p>'
      +'<form class="f" id="don-key-f"><div class="fl full"><label>Admin key</label><input type="password" name="k" required autocomplete="off" placeholder="ADMIN_KEY"></div>'
      +'<div id="don-key-m" style="margin:10px 0"></div><button class="btn" type="submit">Unlock donations</button></form></div>';
    $('#don-key-f').onsubmit=function(e){e.preventDefault();var k=e.target.k.value.trim();if(!k)return;donSetKey(k);donLoad(b)};
    return;
  }
  donLoad(b);
}
function donLoad(b){
  b.innerHTML='<div class="adm-card" style="padding:18px"><p class="muted">Donation list load hocche...</p></div>';
  donCall('listAll').then(function(j){
    if(!j||!j.ok){
      var err=(j&&j.error)||'Donation server theke list ana jayni.';
      if(/key/i.test(err))donSetKey('');
      b.innerHTML='<div class="adm-card" style="padding:18px"><div class="msg bad">'+esc(err)+'</div>'
        +'<button class="btn sm" id="don-retry" style="margin-top:12px">Try again</button></div>';
      $('#don-retry').onclick=function(){donAdm(b)};
      return;
    }
    DON_DATA=j;donRender(b);
  }).catch(function(){
    b.innerHTML='<div class="adm-card" style="padding:18px"><div class="msg bad">Network problem. Donation server e connect kora jayni.</div>'
      +'<button class="btn sm" id="don-retry" style="margin-top:12px">Try again</button></div>';
    $('#don-retry').onclick=function(){donLoad(b)};
  });
}
function donRender(b){
  var j=DON_DATA||{},t=j.totals||{},dons=j.donations||[],exps=j.expenses||[];
  var st=[['Received (Paid)',(t.received||0)+' Tk','dk'],['Spent',(t.spent||0)+' Tk',''],['Balance',(t.balance||0)+' Tk','dk'],['Waiting verification',(j.verifyCount||0)+' ta','']]
    .map(function(x){return '<div class="stat '+x[2]+'"><div><small>'+x[0]+'</small><b style="font-size:26px">'+esc(x[1])+'</b></div><i>'+I('wallet',20)+'</i></div>'}).join('');
  var rows=dons.length?dons.map(function(d,i){
    var btns=['Paid','Verify','Fake','Cancelled'].map(function(s){
      return '<button class="btn sm'+(d.status===s?'':' lt')+'" data-don-st="'+s+'" data-i="'+i+'"'+(d.status===s?' disabled':'')+'>'+s+'</button>';
    }).join(' ')+' <button class="btn sm lt" data-don-del="'+i+'">Delete</button>';
    return '<tr><td>'+esc(d.date)+'</td><td><b>'+esc(d.name)+'</b>'+(d.contact?'<br><span class="muted">'+esc(d.contact)+'</span>':'')
      +(d.message?'<br><span class="muted">'+esc(d.message)+'</span>':'')+'</td><td><b>'+esc(d.amount)+' Tk</b></td><td>'+esc(d.method)
      +'</td><td>'+esc(d.sender)+'</td><td>'+esc(d.trxid)+'</td><td>'+esc(d.reference)+'</td><td><span class="tag">'+esc(d.status)
      +'</span></td><td style="white-space:nowrap">'+btns+'</td></tr>';
  }).join(''):'<tr><td colspan="9"><p class="muted" style="padding:8px">Ekhono kono donation aseni.</p></td></tr>';
  var erows=exps.length?exps.map(function(x,i){
    return '<tr><td>'+esc(x.date)+'</td><td><b>'+esc(x.category)+'</b></td><td>'+esc(x.amount)+' Tk</td><td>'+esc(x.note||'')
      +'</td><td><button class="btn sm lt" data-exp-del="'+i+'">Delete</button></td></tr>';
  }).join(''):'<tr><td colspan="5"><p class="muted" style="padding:8px">Ekhono kono expense add hoyni.</p></td></tr>';
  b.innerHTML='<div class="stats">'+st+'</div>'
    +'<div class="adm-card" style="padding:16px;margin-top:14px"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">'
    +'<h3 style="margin:0">All donations</h3><span><button class="btn sm" id="don-refresh">Refresh</button> '
    +'<button class="btn sm lt" id="don-lock">Lock</button></span></div>'
    +'<p class="muted">Telegram / bKash-Nagad history te amount + sender number + TrxID + reference miliye <b>Paid</b> koro. Na mille <b>Fake</b> / <b>Cancelled</b>. '
    +'Public transparency te sudhu Paid dekhabe. Vul kore Paid kore felle abar Verify/Fake/Cancelled kore dao ba Delete kore dao — public list theke sore jabe.</p>'
    +'<div id="don-m"></div><div style="overflow-x:auto"><table class="t"><tr><th>Date</th><th>Donor</th><th>Amount</th><th>Method</th><th>Sender</th><th>TrxID</th><th>Reference</th><th>Status</th><th>Action</th></tr>'
    +rows+'</table></div></div>'
    +'<div class="adm-card" style="padding:16px;margin-top:14px"><h3 style="margin-top:0">Add expense (khoroch)</h3>'
    +'<form class="f" id="don-exp-f"><div class="f2g">'
    +'<div class="fl"><label>Date</label><input type="date" name="date" required></div>'
    +'<div class="fl"><label>Category</label><input name="category" placeholder="Workshop / Event / Equipment" required></div>'
    +'<div class="fl"><label>Amount (Tk)</label><input type="number" name="amount" min="1" required></div>'
    +'<div class="fl"><label>Note (optional)</label><input name="note" placeholder="Kiser khoroch"></div>'
    +'</div><button class="btn" type="submit" style="margin-top:10px">Add expense</button></form>'
    +'<div style="overflow-x:auto;margin-top:14px"><table class="t"><tr><th>Date</th><th>Category</th><th>Amount</th><th>Note</th><th></th></tr>'
    +erows+'</table></div></div>';
  function msg(html){var m=$('#don-m');if(m)m.innerHTML=html}
  function act(op,extra,okText){
    msg('<div class="msg">Saving...</div>');
    donCall(op,extra).then(function(r){
      if(r&&r.ok){donLoad(b)}
      else msg('<div class="msg bad">'+esc((r&&r.error)||'Could not save. Please try again.')+'</div>');
    }).catch(function(){msg('<div class="msg bad">Network problem. Please try again.</div>')});
  }
  $('#don-refresh').onclick=function(){donLoad(b)};
  $('#don-lock').onclick=function(){donSetKey('');DON_DATA=null;donAdm(b)};
  b.querySelectorAll('[data-don-st]').forEach(function(el){el.onclick=function(){
    var d=dons[Number(this.getAttribute('data-i'))],s=this.getAttribute('data-don-st');
    act('setStatus',{trxid:d.trxid,reference:d.reference,status:s});
  }});
  b.querySelectorAll('[data-don-del]').forEach(function(el){el.onclick=function(){
    var d=dons[Number(this.getAttribute('data-don-del'))];
    if(!confirm('Ei donation ta permanently delete korbe?\n'+d.name+' — '+d.amount+' Tk — TrxID '+d.trxid))return;
    act('deleteDonation',{trxid:d.trxid,reference:d.reference});
  }});
  b.querySelectorAll('[data-exp-del]').forEach(function(el){el.onclick=function(){
    var x=exps[Number(this.getAttribute('data-exp-del'))];
    if(!confirm('Ei expense ta delete korbe?\n'+x.category+' — '+x.amount+' Tk'))return;
    act('deleteExpense',{id:x.id,date:x.date,category:x.category,amount:x.amount,note:x.note||''});
  }});
  $('#don-exp-f').onsubmit=function(e){e.preventDefault();var f=e.target;
    act('addExpense',{date:f.date.value,category:f.category.value.trim(),amount:parseInt(f.amount.value,10),note:f.note.value.trim()});
  };
}

function pJoin(){
  var fee=CFG.FEE||200,num=S.pay_number||CFG.PAY_NUMBER||'(ask admin)';PH='';
  var fld=function(l,n,o){o=o||{};return '<div class="fl'+(o.full?' full':'')+'"><label>'+l+' *</label>'+(o.sel?'<select name="'+n+'" required><option value="">Select</option>'+o.sel.map(function(x){return '<option>'+esc(x)+'</option>'}).join('')+'</select>':'<input name="'+n+'" type="'+(o.t||'text')+'"'+(o.ph?' placeholder="'+o.ph+'"':'')+(o.pat?' pattern="'+o.pat+'" title="'+(o.ti||'Invalid format')+'"':'')+' required>')+'</div>'};
  setApp('<section class="sec"><div class="wrap">'
  +'<div class="jhead"><div><span class="tag">MEMBER CREDENTIALS</span><h2 class="t" style="font-size:clamp(26px,4vw,36px);margin-top:12px">Join the Club &amp; Generate Your ID</h2><p class="sub" style="max-width:560px;margin:0">Fill in every detail, pay the membership fee and submit. Your ID card goes live after the admin verifies your payment.</p></div><div class="jstat"><div><small>VERIFIED MEMBERS</small><b id="jc">0</b></div><div><small>SESSION</small><b>'+esc(CFG.SESSION||new Date().getFullYear())+'</b></div></div></div>'+noDb()
  +'<div class="jgrid"><form class="f f2" id="jf"><div style="display:flex;justify-content:space-between;align-items:center"><div><span class="tag">CREDENTIAL REGISTRATION</span><h3 style="font-size:22px;margin-top:8px">Member Information</h3></div><span style="color:var(--violet)">'+I('user',26)+'</span></div><div class="f2g">'
  +fld('Full name','full_name',{ph:'Your full name'})+fld('Student ID','student_id',{ph:'e.g. CE2101042'})
  +fld('Batch','batch',{ph:'e.g. 22nd'})+fld('Designation','designation',{sel:CFG.DESIGNATIONS})
  +fld('Semester','semester',{ph:'e.g. 7th'})+fld('Blood group','blood_group',{sel:['A+','A-','B+','B-','AB+','AB-','O+','O-']})
  +fld('Phone number','phone',{t:'tel',ph:'01XXXXXXXXX',pat:'[0-9+ ]{10,15}',ti:'Enter a valid phone number'})+fld('Email','email',{t:'email',ph:'name@gmail.com'})
  +fld('Facebook profile link','facebook_url',{t:'url',ph:'https://facebook.com/...',pat:'https?://([a-z]+\\.)?facebook\\.com/.+',ti:'Paste your full Facebook profile link'})
  +fld('LinkedIn profile link','linkedin_url',{t:'url',ph:'https://linkedin.com/in/...',pat:'https?://([a-z]+\\.)?linkedin\\.com/.+',ti:'Paste your full LinkedIn profile link'})
  +fld('Member type','member_type',{sel:['New member','Old member','Teacher / Faculty'],full:true})
  +'<div class="fl full"><label>Why do you want to join? *</label><textarea name="why_join" rows="4" required minlength="15" maxlength="600" placeholder="Tell us in a few lines why you want to join SUCEC."></textarea></div>'
  +'<div class="fl full"><label>Member portrait photo *</label><label class="drop" id="dz" for="phf">'+I('upload',26)+'<div style="margin-top:6px"><b id="dzt">Click to upload or drag &amp; drop</b></div><div class="muted">Max '+PMAXT()+'. After you choose it, drag the photo to fit your face in the frame.</div><input type="file" id="phf" name="photo" accept="image/*" required></label></div>'
  +'<div class="fl full"><label>Membership fee: <b>'+fee+' tk</b> &mdash; choose how you paid *</label><div class="pm" id="pmlist">'+(CFG.PAY_METHODS||[]).map(function(m){return '<button type="button" class="pmrow" data-m="'+m+'"><img loading="lazy" decoding="async" src="'+(m==='Nagad'?IMG.ng:IMG.bk)+'" alt="'+m+'"><span><b>'+m+'</b><small>Send Money &bull; tap to pay '+fee+' tk</small></span>'+I('chev',18)+'</button>'}).join('')+'</div><div id="pmsum"></div><input type="hidden" name="pay_method"><input type="hidden" name="pay_number"><input type="hidden" name="trx_id"></div>'
  +'<div class="fl full"><label class="chk"><input type="checkbox" required> I have paid '+fee+' tk and all information is correct. I understand I can generate an ID only once; any change needs admin permission.</label></div>'
  +'</div><button class="btn" style="margin-top:18px;width:100%;justify-content:center;padding:14px">'+I('shield',16)+' Submit &amp; Generate ID</button><div id="jm"></div></form>'
  +'<aside class="pvbox"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><small class="muted" style="font-family:monospace">LIVE DIGITAL PREVIEW</small><span class="tag">340 x 540 PX</span></div><div class="idwrap" id="pv"></div>'
  +'<form class="f" id="sf" style="margin-top:20px;padding:16px"><h3 style="font-size:15px;margin:0 0 4px">Check my application</h3><p class="muted" style="margin:0 0 8px">Already applied? Enter your Student ID and phone.</p><input name="s" placeholder="Student ID" required><input name="p" placeholder="Phone" required style="margin-top:8px"><button class="btn sm" style="margin-top:10px">Check status</button><div id="sm"></div></form></aside></div></div></section>');
  var f=$('#jf'),btn=f.querySelector('button.btn'),tm=0;payBind(f);
  function upd(){var d=new FormData(f),o={};['full_name','student_id','batch','semester','blood_group','designation','facebook_url','linkedin_url'].forEach(function(k){o[k]=(d.get(k)||'').toString().trim()});o.full_name=o.full_name||'Your Name';o.designation=o.designation||'Designation';o._photo=PH;$('#pv').innerHTML=cardHtml(o,true);QRC($('#qr'),{text:location.origin+'/#verify',width:54,height:54})}
  f.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(upd,120)});upd();
  $('#phf').onchange=function(){var inp=this,fl=inp.files[0];if(!fl)return;PHF=null;
    if(!/^image\//.test(fl.type||'')){inp.value='';$('#jm').innerHTML='<div class="msg bad">Please choose an image (JPG or PNG).</div>';return}
    if(fl.size>PMAX()){inp.value='';PH='';upd();$('#jm').innerHTML='<div class="msg bad">Photo is over '+PMAXT()+'. Please choose a smaller photo.</div>';return}
    $('#jm').innerHTML='';
    framePhoto(fl).then(function(r){if(!r){inp.value='';PH='';upd();return}PHF=r;$('#dzt').textContent=fl.name+' ('+Math.round(r.size/1024)+' KB)';var rd=new FileReader();rd.onload=function(){PH=rd.result;upd()};rd.readAsDataURL(r)}).catch(function(er){inp.value='';PH='';PHF=null;upd();$('#jm').innerHTML='<div class="msg bad">'+esc((er&&er.message)||er)+'</div>'})};
  var dz=$('#dz');dz.ondragover=function(e){e.preventDefault();dz.classList.add('ov')};dz.ondragleave=function(){dz.classList.remove('ov')};dz.ondrop=function(e){e.preventDefault();dz.classList.remove('ov');if(e.dataTransfer.files.length){$('#phf').files=e.dataTransfer.files;$('#phf').dispatchEvent(new Event('change'))}};
  if(sb)sb.from('public_members').select('id',{count:'exact',head:true}).then(function(r){$('#jc').textContent=r.count||0});
  f.onsubmit=function(e){e.preventDefault();if(!sb)return;var d=new FormData(f),file=d.get('photo'),m=$('#jm');if(!d.get('trx_id')&&!confirm('You have not added payment details. Continue only if the admin already allowed you to update your ID.'))return;
   file=PHF;if(!file){m.innerHTML='<div class="msg bad">Your photo is still being prepared. Please wait a second and press Submit again.</div>';return}
   var why=(d.get('why_join')||'').toString().trim();
   if(why.length<15){m.innerHTML='<div class="msg bad">Please tell us why you want to join (at least 15 characters).</div>';return}
   var meta={student_id:(d.get('student_id')||'').toString().trim(),full_name:(d.get('full_name')||'').toString().trim(),phone:(d.get('phone')||'').toString().trim(),email:(d.get('email')||'').toString().trim(),batch:(d.get('batch')||'').toString().trim(),semester:(d.get('semester')||'').toString().trim(),member_type:(d.get('member_type')||'').toString().trim(),why_join:why,photo_url:''};
   m.innerHTML='<div class="msg">Submitting...</div>';btn.disabled=true;var path='pending/'+crypto.randomUUID()+'.'+(file.name.split('.').pop()||'jpg').toLowerCase();
   putPhoto(file,'pending').then(function(purl){meta.photo_url=purl;
    var row={};['full_name','student_id','batch','semester','blood_group','phone','email','facebook_url','linkedin_url','designation','member_type','pay_method','pay_number','trx_id'].forEach(function(k){row[k]=(d.get(k)||'').toString().trim()||null});
    row.photo_url=purl;row.pay_amount=fee;
    return sb.rpc('submit_member',{p:row})}).then(function(r){if(r.error)throw r.error;f.reset();PH='';PHF=null;$('#dzt').textContent='Click to upload or drag & drop';upd();
    var okm='<div class="msg ok"><b>Application sent!</b> The admin will verify your payment and approve your ID. Check your status anytime with Student ID + phone. You cannot submit again unless the admin gives permission.</div>';m.innerHTML=okm;
    return joinSend(meta).then(function(ok){if(ok)return;m.innerHTML=okm+'<div class="msg bad">Your application is saved, but your answer to "Why do you want to join?" could not be recorded. <button type="button" class="btn sm" id="jre">Send again</button></div>';
     $('#jre').onclick=function(){this.disabled=true;joinSend(meta).then(function(ok2){m.innerHTML=okm+(ok2?'':'<div class="msg bad">Still could not record it. Please message the club.</div>')})}})})
   .catch(function(err){var t=(err&&err.message)||'Error';m.innerHTML='<div class="msg bad">'+esc(errTxt(t))+'</div>'+(/ALREADY_GENERATED/.test(t)?'<button type="button" class="btn sm" onclick="changeReqPopup()">Request a change ('+(CFG.CHANGE_FEE||20)+' tk)</button>':'')})
   .then(function(){btn.disabled=false})};
  $('#sf').onsubmit=function(e){e.preventDefault();if(!sb)return;var d=new FormData(e.target),o=$('#sm');o.innerHTML='<div class="msg">Checking...</div>';
   sb.rpc('application_status',{p_student:d.get('s').toString().trim(),p_phone:d.get('p').toString().trim()}).then(function(r){if(r.error||!r.data||!r.data.length){o.innerHTML='<div class="msg bad">No application found for these details.</div>';return}var x=r.data[0];o.innerHTML='<div class="msg ok">Application: <b>'+esc(x.status)+'</b> &bull; Payment: <b>'+esc(x.pay_status||'-')+'</b>'+(x.member_code?'<br>Your ID: <a href="#card/'+esc(x.member_code)+'"><b>'+esc(x.member_code)+'</b></a>':'')+'</div>'})};
}

/* ---------- CONTACT ---------- */
function pContact(){
  setApp('<section class="sec"><div class="wrap two"><div><h2 class="t">Contact</h2><p>'+esc(CFG.ADDRESS)+'<br>'+esc(CFG.EMAIL)+' '+esc(CFG.PHONE)+'</p>'+(CFG.MAP_EMBED?'<iframe src="'+safeUrl(CFG.MAP_EMBED)+'" style="border:0;width:100%;height:260px;border-radius:12px" loading="lazy"></iframe>':'')+'<div id="locs"></div></div><form class="f" id="cf"><label>Name *</label><input name="name" required><label>Email</label><input name="email" type="email"><label>Subject</label><input name="subject"><label>Message *</label><textarea name="message" rows="4" required></textarea><button class="btn" style="margin-top:12px">Send</button><div id="cm2"></div></form></div></section>');
  if(sb)sb.from('locations').select('*').eq('is_published',true).order('sort_order').then(function(r){
    var L=r.data||[];if(!L.length)return;
    $('#locs').innerHTML='<h3 style="margin:22px 0 10px">Our Campus Locations</h3>'+L.map(function(x){
      var q=encodeURIComponent(x.map_query||x.address||x.name);
      var dir=x.map_url?safeUrl(x.map_url):('https://www.google.com/maps/search/?api=1&query='+q);
      return '<div style="margin-bottom:18px"><b>'+esc(x.name)+'</b><div style="opacity:.8;margin:2px 0 8px">'+esc(x.address||'')+'</div>'
       +'<iframe src="https://www.google.com/maps?q='+q+'&output=embed" style="border:0;width:100%;height:240px;border-radius:12px" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>'
       +'<a href="'+dir+'" target="_blank" rel="noopener" style="display:inline-block;margin-top:6px;font-weight:600">Get directions &rarr;</a></div>'}).join('')});
  $('#cf').onsubmit=function(e){e.preventDefault();if(!sb)return;var d=Object.fromEntries(new FormData(e.target));sb.from('contact_messages').insert(d).then(function(r){$('#cm2').innerHTML=r.error?'<div class="msg bad">'+esc(/TOO_MANY/.test(r.error.message)?'Too many messages, try again in a minute.':'Could not send. Please try again.')+'</div>':'<div class="msg ok">Message sent.</div>';if(!r.error)e.target.reset()})}
}

/* ---------- ADMIN ---------- */
function pAdmin(){
  if(!sb){setApp('<div class="adm-login"><div class="f">'+noDb()+'</div></div>');return}
  sb.auth.getSession().then(function(r){SESSION=r.data.session;if(!SESSION){loginView();return}
   sb.from('admins').select('user_id').eq('user_id',SESSION.user.id).maybeSingle().then(function(a){if(!a.data){adminElse();return}adminView()})})
}
function loginView(){
  setApp('<div class="adm-login"><form class="f" id="lf"><h2 class="t">Administration Portal</h2><p class="muted">For Super Admin and Executive Committee officers. Use your own email and password.</p><label>Email / Login ID</label><input name="e" required autocomplete="username" autocapitalize="none" spellcheck="false"><label>Password</label><input name="p" type="password" required><button class="btn" style="margin-top:12px">Login</button> <a class="btn sm alt" style="color:#241A6E;border-color:#cdd5e4" href="/#home">Back to site</a><div id="lm"></div><p style="margin:10px 0 0"><a href="#" onclick="pwForgot(\'admin\');return false">Forgot password?</a></p></form></div>');
  $('#lf').onsubmit=function(ev){ev.preventDefault();var f=ev.target;$('#lm').innerHTML='<div class="msg">Checking...</div>';FRESH_LOGIN=true;idLogin('admin',f.e.value,f.p.value).then(function(r){if(r.error){FRESH_LOGIN=false;$('#lm').innerHTML='<div class="msg bad">'+esc(r.error.message)+'</div>'}else route()})}
}
var ADM=[],EVS=[],NTS=[],TAB='dash',AQ='',PWREQ=[];
var MSGS=[],LOCS=[];
var NAVG=[['MAIN MENU',[['dash','Dashboard','house']]],['MEMBERS',[['pending','ID Requests','clipboard'],['members','Member Directory','users'],['new','Add Member / Publish','plus'],['committee','Committee','building'],['order','Display Order','users']]],['CLUB',[['events','Events','calendar'],['notices','Notices','megaphone'],['news','News','news'],['courses','Courses','book'],['gallery','Gallery','globe'],['ach','Achievements','trophy'],['locations','Locations','pin']]],['FINANCE',[['fin','Finance & Accounts','wallet'],['don','Donations','wallet']]],['PORTALS',[['att','Attendance','check'],['tsk','Member Tasks','clipboard'],['pnt','Portal Notices','megaphone'],['pst','Portal Settings','edit']]],['INBOX',[['messages','Messages','mail'],['changes','Change Requests','edit'],['pwreq','Password Requests','key']]],['MEMBER ACCESS',[['roles','Roles & Permissions','users'],['t_meet','Meetings','calendar'],['t_mdocs','Internal Documents','book'],['t_cert','Certificates','check'],['t_inbox','Reports & Feedback','mic']]],['SITE',[['site','Home Page Cards','globe'],['plog','Student / Teacher Logins','key'],['pw','Change Password','key'],['_site','Public Site','globe'],['_out','Logout','logout']]]];
var TTL={roles:'Roles & Permissions (who can do what)',t_meet:'Meetings',t_mdocs:'Internal documents',t_cert:'Issue certificates',t_inbox:'Reports and feedback from members',site:'Home page cards (About / What we do / Facilities / Strategy)',plog:'Student / Teacher shared logins',pw:'Change Password',att:'Attendance (admin can mark anyone)',tsk:'Tasks / Who does what',pnt:'Portal Notices (student notice box)',pst:'Portal Settings (ON / OFF switches)',fin:'Finance & Accounts',don:'Donations (verify / transparency)',dash:'Club Dashboard',pending:'Pending Member ID Requests',members:'Member Directory',new:'Add Member / Publish',committee:'Session-wise Committee',order:'Display order (Home / Committee / Faculty)',events:'Events',notices:'Notices',news:'News (Admin Panel)',courses:'Courses',gallery:'Gallery photos',ach:'Achievements & Ambassadors',locations:'Campus Locations',messages:'Messages from Contact Form',changes:'ID Change Requests',pwreq:'Executive Password Requests (20 tk)'};
function admOpen(o){var r=document.getElementById('adm-root');if(!r)return;r.classList.toggle('open',o);document.getElementById('adm-tg').innerHTML=o?I('x',24):I('menu',26)}
document.addEventListener('keydown',function(e){if(e.key==='Escape')admOpen(false)});
var ADM_READY=false,LEDG=[],FINF='all';
function admShell(){
   setApp('<div class="adm-shell" id="adm-root"><div class="adm-bd" id="adm-bd"></div><aside class="adm-side" aria-label="Club panel menu"><div class="adm-ph"><div class="adm-brand">'+(LOGO()?'<img loading="lazy" decoding="async" src="'+safeUrl(LOGO())+'" alt="">':'')+'<span>'+esc(CFG.SHORT)+' Panel</span></div><button type="button" class="adm-tg" id="adm-tg" aria-label="Open menu">'+I('menu',26)+'</button></div><nav id="adm-nav"></nav><div class="adm-foot"><div class="adm-lang notranslate" translate="no" role="group" aria-label="Language"><span>LANGUAGE</span><span class="adm-lang-btns"><button type="button" data-lang="en">EN</button><button type="button" data-lang="bn">বাংলা</button></span></div>'+esc(CFG.UNIVERSITY||'')+'<br>'+esc(CFG.CLUB_NAME)+'</div></aside><div class="adm-main"><div class="adm-top"><span>'+esc(CFG.CLUB_NAME.toUpperCase())+'</span><div class="adm-top-search"><label class="adm-sr">'+I('search',18)+'<input id="adm-ms" type="search" placeholder="Search members, events, notices..." aria-label="Search panel" autocomplete="off"><button type="button" id="adm-msc" class="panel-search-clear" aria-label="Clear search" hidden>'+I('x',16)+'</button></label><div id="adm-sres" class="panel-search-results" role="listbox" aria-label="Search results" hidden></div></div><span class="adm-theme-slot"></span><span>'+esc(SESSION.user.email)+' <button class="btn sm lt" onclick="switchAccount(\'admin\')">Switch account</button></span></div><div class="adm-pad"><span class="tag" style="background:#f6dff2;color:#8a1f78">CLUB PANEL</span><h1 id="adm-h"></h1><div class="adm-bar" id="adm-bar" style="display:none"><input id="aq" placeholder="Search by name, student ID, phone or member code..." style="flex:1;min-width:220px;padding:10px;border:1px solid #dde3f0;border-radius:8px"><button class="btn lt" id="aexp">Export CSV</button><button class="btn" id="aadd">+ Add Member</button></div><div id="adm-body"></div></div></div></div>');
   $('#adm-tg').onclick=function(){admOpen(!$('#adm-root').classList.contains('open'))};
   $('#adm-bd').onclick=function(){admOpen(false)};
   bindPanelSearch('admin');placePanelThemeToggle();
   $('#adm-nav').onclick=function(e){var a=e.target.closest('a[data-t]');if(!a)return;var t=a.getAttribute('data-t');
     if(t==='_out'){sb.auth.signOut().then(route);return}
     if(t==='_site'){location.href='/#home';return}
     TAB=t;admRender();admOpen(false);window.scrollTo(0,0)};
   $('#aq').value=AQ;$('#aq').oninput=function(){AQ=this.value.toLowerCase();admRender()};
   $('#aexp').onclick=exportCSV;$('#aadd').onclick=function(){TAB='new';admRender()};
}
function adminView(){
  if(!document.getElementById('adm-root')){ADM_READY=false;admShell();admRender()}
  Promise.all([sb.from('members').select('*').order('created_at',{ascending:false}),sb.from('events').select('*').order('sort_order').order('event_date',{ascending:false}).limit(100),sb.from('notices').select('*').order('sort_order',{ascending:true}).order('created_at',{ascending:false}).limit(100),sb.from('courses').select('*').order('sort_order').order('created_at',{ascending:false}).limit(100),sb.from('change_requests').select('*, members(full_name,student_id,phone)').order('created_at',{ascending:false}).limit(200),sb.from('contact_messages').select('*').order('created_at',{ascending:false}).limit(200),sb.from('locations').select('*').order('sort_order'),sb.from('ledger').select('*').order('entry_date',{ascending:false}).limit(1000),Promise.resolve(sb.rpc('admin_password_change_requests')).catch(function(){return {data:[]}})]).then(function(r){
   ADM=r[0].data||[];EVS=r[1].data||[];NTS=r[2].data||[];CRSA=r[3].data||[];CHG=r[4].data||[];MSGS=r[5].data||[];LOCS=r[6].data||[];LEDG=r[7].data||[];LEDG_ERR=!!r[7].error;PWREQ=(r[8]&&r[8].data)||[];
   if(sheetOnly()){LEDG_ERR=false;shCall('list').then(function(x){LEDG=(x&&x.ok)?x.rows:[];SH_ERR=(x&&x.ok)?'':((x&&x.error)||'Google Sheet not reachable');ADM_READY=true;if(document.getElementById('adm-root'))admRender()}).catch(function(e){SH_ERR=String(e);ADM_READY=true;if(document.getElementById('adm-root'))admRender()});return}
   ADM_READY=true;if(document.getElementById('adm-root'))admRender();
  });
}
var LEDG_ERR=false;
function admTab(t){TAB=t;admRender()}
function admCounts(){
  var f=function(a,fn){return a.filter(fn).length};
  return {pending:f(ADM,function(m){return m.status==='pending'}),approved:f(ADM,function(m){return m.status==='approved'}),
   up:f(EVS,function(e){return e.event_date&&new Date(e.event_date)>=new Date()}),nt:f(NTS,function(n){return n.is_published}),
   un:f(MSGS,function(m){return !m.is_read}),pc:f(CHG,function(c){return c.status==='pending'}),
   fee:ADM.filter(function(m){return m.pay_status==='verified'}).reduce(function(a,m){return a+(Number(m.pay_amount)||0)},0),
   unpaid:f(ADM,function(m){return m.status==='pending'&&m.pay_status!=='verified'})};
}
function admRender(){
  var c=admCounts(),cnt={pending:c.pending,members:ADM.length,events:EVS.length,notices:NTS.length,courses:CRSA.length,messages:c.un,changes:c.pc,pwreq:PWREQ.filter(function(x){return x.status==='pending'}).length,locations:LOCS.length};
  $('#adm-nav').innerHTML=NAVG.map(function(g){return '<div class="adm-lbl">'+g[0]+'</div>'+g[1].map(function(x){return '<a data-t="'+x[0]+'" title="'+x[1]+'" class="'+(TAB===x[0]?'on':'')+'">'+I(x[2],20)+'<span>'+x[1]+'</span>'+(cnt[x[0]]?'<i class="adm-n">'+cnt[x[0]]+'</i>':'')+'</a>'}).join('')}).join('');
  $('#adm-h').textContent=TTL[TAB]||'';
  var memTab=['pending','members','committee'].indexOf(TAB)>-1;$('#adm-bar').style.display=memTab?'flex':'none';
  var b=$('#adm-body');if(!ADM_READY){b.innerHTML='<div class="adm-skel"><i></i><i></i><i></i></div>';return}
  var f=function(a){return a.filter(function(m){return (m.full_name+' '+m.student_id+' '+(m.member_code||'')+' '+(m.phone||'')+' '+(m.email||'')+' '+(m.trx_id||'')).toLowerCase().indexOf(AQ)>-1})};
  if(TAB==='don')donAdm(b);
  else if(TAB==='fin')finPanel(b);
  else if(TAB==='roles')rolesAdm(b);
  else if(TAB.indexOf('t_')===0)MPV[TAB.slice(2)](b);
  else if(TAB==='site')siteAdm(b);
  else if(TAB==='plog')plogAdm(b);
  else if(TAB==='dty')dutyManage(b);
  else if(TAB==='sub')subAdm(b);else if(TAB==='cardc')cardColorAdm(b);else if(TAB==='cnt')contentAdm(b);else if(TAB==='exp')exportAdm(b);
  else if(TAB==='pw')pwChangeView(b,'Admin');
  else if(TAB==='att')attPanel(b);
  else if(TAB==='tsk')tskPanel(b);
  else if(TAB==='pnt')pntPanel(b);
  else if(TAB==='pst')pstPanel(b);
  else if(TAB==='dash')admDash(b,c);
  else if(TAB==='pending')b.innerHTML=mTable(f(ADM.filter(function(m){return m.status==='pending'})),true);
  else if(TAB==='members')b.innerHTML=mTable(f(ADM),true);
  else if(TAB==='committee')b.innerHTML=mTable(f(ADM.filter(function(m){return m.status==='approved'})),false);
   else if(TAB==='order')orderAdm(b);
  else if(TAB==='events')eventAdm(b);
  else if(TAB==='notices')noticeAdm(b);
  else if(TAB==='news')newsAdm(b);
  else if(TAB==='courses')b.innerHTML=cTable();
  else if(TAB==='gallery')galleryAdm(b);
  else if(TAB==='ach')achAdm(b);
  else if(TAB==='changes')b.innerHTML=chTable();
  else if(TAB==='pwreq')pwReqAdm(b);
  else if(TAB==='messages')b.innerHTML=msgTable();
  else if(TAB==='locations')locPanel(b);
  else admNew(b);
}

function admDashVisual(c){
  var items=[['Pending ID',c.pending],['Approved',c.approved],['Messages',c.un],['Events',c.up],['Notices',c.nt]];
  var max=1;items.forEach(function(x){max=Math.max(max,x[1])});
  var bars=items.map(function(x){return '<div class="fin-month"><div class="fin-pair"><div class="fin-bar inc" title="'+x[0]+': '+x[1]+'" style="height:'+Math.max(3,Math.round(x[1]/max*150))+'px"></div></div><span>'+x[0]+'</span></div>'}).join('');
  var total=Math.max(1,c.approved+c.pending),pct=Math.round(c.approved/total*100);
  var att=[['Pending ID requests',c.pending],['Payment not verified',c.unpaid],['Unread messages',c.un],['ID change requests',c.pc]].sort(function(a,b){return b[1]-a[1]});
  var amax=Math.max(1,att[0][1]);
  var ranks=att.map(function(x,i){return '<div class="fin-rank-row"><em>'+(i+1)+'</em><div><b>'+x[0]+'</b><div class="fin-rank-track"><i style="width:'+Math.round(x[1]/amax*100)+'%"></i></div></div><b>'+x[1]+'</b></div>'}).join('');
  return '<div class="fin-dash">'
   +'<div class="fin-card"><h3>Club overview</h3><p>Current dashboard items</p><div class="fin-bars">'+bars+'</div></div>'
   +'<div class="fin-card"><h3>Member status</h3><p>Approved and pending requests</p><div class="fin-donut" style="background:conic-gradient(#14b8a6 0 '+pct+'%,#b3379f '+pct+'% 100%)"><div><b>'+pct+'%</b><span>Approved</span></div></div><div class="fin-legend" style="justify-content:center"><span>Approved '+c.approved+'</span><span>Pending '+c.pending+'</span></div></div>'
   +'<div class="fin-card"><h3>Needs attention</h3><p>Ranking by waiting items</p><div class="fin-rank">'+ranks+'</div><h3 style="margin-top:18px">Fees collected</h3><p style="font-size:24px;font-weight:700;opacity:1">'+tk(c.fee)+'</p></div>'
   +'</div>';
}
function admDash(b,c){
  var st=[['Pending ID requests',c.pending,'clipboard',''],['Approved members',c.approved,'check','dk'],['Unread messages',c.un,'mail',''],['Fees collected (tk)',c.fee,'check',''],['Upcoming events',c.up,'calendar',''],['Active notices',c.nt,'megaphone','']].map(function(x){return '<div class="stat '+x[3]+'"><div><small>'+x[0]+'</small><b>'+x[1]+'</b></div><i>'+I(x[2],20)+'</i></div>'}).join('');
  var todo=[[c.pending,'member ID request(s) waiting for approval','pending'],[c.unpaid,'pending request(s) with payment NOT verified','pending'],[c.un,'unread contact message(s)','messages'],[c.pc,'ID change request(s) waiting','changes']].filter(function(x){return x[0]>0}).map(function(x){return '<div class="adm-todo"><b>'+x[0]+'</b> '+x[1]+' <button class="btn sm" data-go="'+x[2]+'">Open</button></div>'}).join('')||'<p class="muted">All clear. Nothing waiting.</p>';
  var rm=ADM.slice(0,5).map(function(m){return '<div class="adm-todo"><b>'+esc(m.full_name)+'</b> <span class="tag">'+esc(m.status)+'</span> <span class="muted">'+fmt(m.created_at)+'</span></div>'}).join('')||'<p class="muted">No members yet.</p>';
  var rg=MSGS.slice(0,5).map(function(m){return '<div class="adm-todo"><b>'+esc(m.name)+'</b> <span class="muted">'+esc((m.subject||m.message||'').slice(0,50))+'</span></div>'}).join('')||'<p class="muted">No messages yet.</p>';
  var qa=[['new','+ Add member'],['events','Publish event'],['notices','Post notice'],['committee','Set committee'],['locations','Edit locations']].map(function(x){return '<button class="btn sm lt" data-go="'+x[0]+'">'+x[1]+'</button>'}).join(' ');
  b.innerHTML='<div class="stats">'+st+'</div>'+admDashVisual(c)+'<div class="two"><div class="adm-card" style="padding:16px"><h3>To do</h3>'+todo+'<h3 style="margin-top:18px">Quick actions</h3>'+qa+'</div><div class="adm-card" style="padding:16px"><h3>Latest members</h3>'+rm+'<h3 style="margin-top:18px">Latest messages</h3>'+rg+'</div></div>';
  b.querySelectorAll('[data-go]').forEach(function(el){el.onclick=function(){TAB=this.getAttribute('data-go');admRender();window.scrollTo(0,0)}});
}

function tk(n){return '\u09f3'+(Math.round(Number(n)||0)).toLocaleString('en-US')}
function sumBy(a,fn){return a.reduce(function(t,x){return t+(Number(fn(x))||0)},0)}
function finCalc(){
  var ver=ADM.filter(function(m){return m.pay_status==='verified'}),
      unv=ADM.filter(function(m){return m.pay_status!=='verified'&&Number(m.pay_amount)>0&&m.status!=='rejected'}),
      chOk=CHG.filter(function(c){return c.status==='approved'}),chPe=CHG.filter(function(c){return c.status==='pending'}),
      oi=LEDG.filter(function(x){return x.kind==='income'}),ex=LEDG.filter(function(x){return x.kind==='expense'});
  var o={fees:sumBy(ver,function(m){return m.pay_amount}),feesN:ver.filter(function(m){return Number(m.pay_amount)>0}).length,
    pend:sumBy(unv,function(m){return m.pay_amount}),pendN:unv.length,chg:sumBy(chOk,function(c){return c.pay_amount}),chgN:chOk.length,
    chgP:sumBy(chPe,function(c){return c.pay_amount}),oi:sumBy(oi,function(x){return x.amount}),ex:sumBy(ex,function(x){return x.amount})};
  o.income=o.fees+o.chg+o.oi;o.bal=o.income-o.ex;
  o.bk=sumBy(ver.filter(function(m){return /bkash/i.test(m.pay_method||'')}),function(m){return m.pay_amount});
  o.ng=sumBy(ver.filter(function(m){return /nagad/i.test(m.pay_method||'')}),function(m){return m.pay_amount});
  return o;
}
function dlCSV(name,head,rows){var q=function(v){return '"'+String(v==null?'':v).replace(/"/g,'""')+'"'};var t=[head.map(q).join(',')].concat(rows.map(function(r){return r.map(q).join(',')})).join('\n');var a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+t],{type:'text/csv'}));a.download=name;a.click()}

function finDashboard(o,months){
  var keys=Object.keys(months).filter(function(k){return /^\d{4}-\d{2}$/.test(k)}).sort().slice(-6);
  var max=1;keys.forEach(function(k){max=Math.max(max,months[k].i,months[k].e)});
  var bars=keys.length?keys.map(function(k){var m=months[k],d=new Date(k+'-02T00:00:00');
    return '<div class="fin-month"><div class="fin-pair"><div class="fin-bar inc" title="Income '+tk(m.i)+'" style="height:'+Math.max(3,Math.round(m.i/max*150))+'px"></div><div class="fin-bar exp" title="Expense '+tk(m.e)+'" style="height:'+Math.max(3,Math.round(m.e/max*150))+'px"></div></div><span>'+d.toLocaleDateString('en-GB',{month:'short'})+' '+k.slice(2,4)+'</span></div>'}).join(''):'<p>No monthly data yet.</p>';
  var total=Math.max(1,o.income+o.ex),incPct=Math.round(o.income/total*100);
  var rank=keys.slice().sort(function(a,b){return months[b].i-months[a].i}).slice(0,5);
  var rankMax=rank.length?Math.max(1,months[rank[0]].i):1;
  var ranks=rank.length?rank.map(function(k,i){var d=new Date(k+'-02T00:00:00');
    return '<div class="fin-rank-row"><em>'+(i+1)+'</em><div><b>'+d.toLocaleDateString('en-GB',{month:'long',year:'numeric'})+'</b><div class="fin-rank-track"><i style="width:'+Math.round(months[k].i/rankMax*100)+'%"></i></div></div><b>'+tk(months[k].i)+'</b></div>'}).join(''):'<p>No ranking yet.</p>';
  var cats={};LEDG.filter(function(x){return x.kind==='expense'}).forEach(function(x){var c=x.category||'Other';cats[c]=(cats[c]||0)+(Number(x.amount)||0)});
  var catKeys=Object.keys(cats).sort(function(a,b){return cats[b]-cats[a]}).slice(0,4);
  var catMax=catKeys.length?Math.max(1,cats[catKeys[0]]):1;
  var catRank=catKeys.length?catKeys.map(function(c,i){return '<div class="fin-rank-row"><em>'+(i+1)+'</em><div><b>'+esc(c)+'</b><div class="fin-rank-track"><i style="width:'+Math.round(cats[c]/catMax*100)+'%"></i></div></div><b>'+tk(cats[c])+'</b></div>'}).join(''):'<p>No expense category yet.</p>';
  return '<div class="fin-dash">'
   +'<div class="fin-card"><h3>Monthly income &amp; expense</h3><p>Last 6 months with account activity</p><div class="fin-bars">'+bars+'</div><div class="fin-legend"><span><i style="background:#14b8a6"></i>Income</span><span><i style="background:#b3379f"></i>Expense</span></div></div>'
   +'<div class="fin-card"><h3>Income vs expense</h3><p>Overall account position</p><div class="fin-donut" style="background:conic-gradient(#14b8a6 0 '+incPct+'%,#b3379f '+incPct+'% 100%)"><div><b>'+incPct+'%</b><span>Income share</span></div></div><div class="fin-legend" style="justify-content:center"><span>Income '+tk(o.income)+'</span><span>Expense '+tk(o.ex)+'</span></div></div>'
   +'<div class="fin-card"><h3>Top income months</h3><p>Ranking by collected amount</p><div class="fin-rank">'+ranks+'</div><h3 style="margin-top:18px">Top expense categories</h3><div class="fin-rank">'+catRank+'</div></div>'
   +'</div>';
}
function finPanel(b){
  var o=finCalc(),F=admFld;
  var st=[['Total collected',tk(o.income),'dk'],['Member fees (verified)',tk(o.fees)+' \u00b7 '+o.feesN+' paid',''],['Waiting verification',tk(o.pend)+' \u00b7 '+o.pendN,''],['Total spent (khoroch)',tk(o.ex),''],['Balance in hand',tk(o.bal),'dk'],['Other income + change fees',tk(o.oi+o.chg),'']].map(function(x){return '<div class="stat '+x[2]+'"><div><small>'+x[0]+'</small><b style="font-size:26px">'+x[1]+'</b></div><i>'+I('wallet',20)+'</i></div>'}).join('');
  var months={};
  function mo(k){return months[k]||(months[k]={i:0,e:0})}
  ADM.filter(function(m){return m.pay_status==='verified'&&Number(m.pay_amount)>0}).forEach(function(m){mo(String(m.created_at).slice(0,7)).i+=Number(m.pay_amount)});
  CHG.filter(function(c){return c.status==='approved'}).forEach(function(c){mo(String(c.created_at).slice(0,7)).i+=Number(c.pay_amount)});
  LEDG.forEach(function(x){var k=String(x.entry_date).slice(0,7);if(x.kind==='income')mo(k).i+=Number(x.amount);else mo(k).e+=Number(x.amount)});
  var mk=Object.keys(months).sort().reverse();
  var mt=mk.length?'<table class="t"><tr><th>Month</th><th>Income</th><th>Expense</th><th>Net</th></tr>'+mk.map(function(k){var m=months[k];return '<tr><td><b>'+k+'</b></td><td>'+tk(m.i)+'</td><td>'+tk(m.e)+'</td><td><b style="color:'+(m.i-m.e<0?'#b3261e':'#0d6b3a')+'">'+tk(m.i-m.e)+'</b></td></tr>'}).join('')+'</table>':'<p class="muted" style="padding:14px">No data yet.</p>';
  var lt=LEDG.length?'<table class="t"><tr><th>Date</th><th>Type</th><th>Where / why</th><th>Category</th><th>Amount</th><th>Note</th><th></th></tr>'+LEDG.map(function(x){return '<tr><td>'+fmt(x.entry_date)+'</td><td><span class="tag">'+(x.kind==='income'?'Income':'Expense')+'</span></td><td><b>'+esc(x.title)+'</b></td><td>'+esc(x.category||'')+'</td><td><b style="color:'+(x.kind==='income'?'#0d6b3a':'#b3261e')+'">'+(x.kind==='income'?'+':'-')+tk(x.amount)+'</b></td><td style="white-space:normal;min-width:160px">'+esc(x.note||'')+'</td><td><button class="btn sm bad" data-id="'+x.id+'" onclick="delRow(\'ledger\',this.dataset.id)">Delete</button></td></tr>'}).join('')+'</table>':'<p class="muted" style="padding:14px">No expense/income entries yet. Add the first one above.</p>';
  var pr=ADM.map(function(m,ix){return [m,ix]}).filter(function(x){var m=x[0];if(!(Number(m.pay_amount)>0))return false;return FINF==='all'||(FINF==='ok'?m.pay_status==='verified':m.pay_status!=='verified')});
  var pt='<table class="t"><tr><th>Date</th><th>Member</th><th>Student ID</th><th>Method</th><th>Number</th><th>TrxID</th><th>Amount</th><th>Status</th><th>Action</th></tr>'+(pr.map(function(x){var m=x[0],ix=x[1];return '<tr><td>'+fmt(m.created_at)+'</td><td><b>'+esc(m.full_name)+'</b></td><td>'+esc(m.student_id)+'</td><td>'+esc(m.pay_method||'')+'</td><td>'+esc(m.pay_number||'')+'</td><td>'+esc(m.trx_id||'')+'</td><td><b>'+tk(m.pay_amount)+'</b></td><td><span class="tag">'+(m.pay_status==='verified'?'verified':'not verified')+'</span></td><td>'+(m.pay_status==='verified'?'<button class="btn sm lt" onclick="setPay('+ix+',\'submitted\')"title="Only if this was marked verified by mistake">Undo verify</button>':'<button class="btn sm" onclick="setPay('+ix+',\'verified\')">Mark verified</button>')+'</td></tr>'}).join('')||'<tr><td colspan="9" class="muted">No payments.</td></tr>')+'</table>';
  b.innerHTML='<div class="stats">'+st+'</div>'+finDashboard(o,months)
   +shBanner()
   +(LEDG_ERR?'<div class="msg bad" style="margin-bottom:14px">Expense table is missing. Run <b>supabase-v2.sql</b> in Supabase SQL Editor once.</div>':'')
   +'<div class="two"><form class="f" id="lgf"><span class="tag">ADD ENTRY</span><h3 style="font-size:20px;margin:8px 0 2px">Expense / extra income</h3><p class="muted" style="margin:0">Member fees come in automatically. Add only spending or other income here.</p>'
   +F('Type','kind','Expense',{sel:['Expense','Income']})+F('Where / why (e.g. Banner printing for workshop) *','title','',{req:1})+F('Category','category','Event',{sel:['Event','Printing','Food & snacks','Transport','Equipment','Prize / gift','Sponsorship','Other']})+F('Amount (tk) *','amount','',{t:'number',req:1})+F('Date','entry_date',new Date().toISOString().slice(0,10),{t:'date'})+F('Note (optional)','note','')
   +'<button class="btn sm" style="margin-top:12px">Save entry</button><div id="lgm"></div></form>'
   +'<div class="adm-card" style="padding:16px"><h3>Collected by method</h3><div class="adm-todo">bKash <b style="float:right">'+tk(o.bk)+'</b></div><div class="adm-todo">Nagad <b style="float:right">'+tk(o.ng)+'</b></div><div class="adm-todo">ID change fees <b style="float:right">'+tk(o.chg)+'</b> <span class="muted">('+o.chgN+')</span></div><div class="adm-todo">Other income <b style="float:right">'+tk(o.oi)+'</b></div><div class="adm-todo">Total spent <b style="float:right">'+tk(o.ex)+'</b></div><div class="adm-todo"><b>Balance</b> <b style="float:right;color:'+(o.bal<0?'#b3261e':'#0d6b3a')+'">'+tk(o.bal)+'</b></div><p style="margin-top:14px"><button class="btn sm lt" id="lgx">Export accounts CSV</button></p></div></div>'
   +'<h3 style="margin:24px 0 8px">Month-wise summary</h3><div class="adm-card tw">'+mt+'</div>'
   +'<h3 style="margin:24px 0 8px">Expense &amp; extra income list</h3><div class="adm-card tw">'+lt+'</div>'
   +'<h3 style="margin:24px 0 8px">Member payments <select id="fpf" style="margin-left:10px;padding:6px;border-radius:8px;border:1px solid #dde3f0"><option value="all">All</option><option value="ok">Verified</option><option value="no">Not verified</option></select></h3><div class="adm-card tw">'+pt+'</div>';
  $('#fpf').value=FINF;$('#fpf').onchange=function(){FINF=this.value;admRender()};
  $('#lgf').onsubmit=function(e){e.preventDefault();var d=Object.fromEntries(new FormData(e.target));var row={kind:d.kind==='Income'?'income':'expense',title:d.title.trim(),category:d.category,amount:parseFloat(d.amount),entry_date:d.entry_date||new Date().toISOString().slice(0,10),note:d.note||null};
    if(!(row.amount>=0)){$('#lgm').innerHTML='<div class="msg bad">Enter a valid amount.</div>';return}
    ledAdd(row,function(err){if(err){$('#lgm').innerHTML='<div class="msg bad">'+esc(err)+'</div>';return}adminView()})};
  $('#lgx').onclick=function(){var rows=LEDG.map(function(x){return [x.entry_date,x.kind,x.title,x.category,x.amount,x.note]}).concat(ADM.filter(function(m){return m.pay_status==='verified'&&Number(m.pay_amount)>0}).map(function(m){return [String(m.created_at).slice(0,10),'income','Member fee: '+m.full_name+' ('+m.student_id+')',m.pay_method,m.pay_amount,m.trx_id]}));dlCSV('sucec-accounts.csv',['date','type','title','category','amount','note/trx'],rows)};
}

/* ================= ADMIN: portal tools ================= */
var PKEYS=[['portal_student','Student panel login'],['portal_teacher','Teacher panel login'],['student_notices','Student: notice box'],['student_attendance','Student: see attendance (view only)'],['student_tasks','Student: my tasks'],['student_events','Student: events'],['student_resources','Student: resources / courses'],['teacher_finance','Teacher: see income &amp; expense'],['teacher_tasks','Teacher: committee positions &amp; tasks'],['teacher_attendance','Teacher: attendance report'],['teacher_notices','Teacher: post notices'],['teacher_events','Teacher: events'],['exec_password_pay','Executive password change: 20 tk payment required (OFF = free)']];
var SKEL='<div class="adm-skel"><i></i><i></i></div>';
var ATT_SEL=null,ATT_Q='';
function attPanel(b){
  b.innerHTML=SKEL;
  sb.from('attendance_sessions').select('*').order('session_date',{ascending:false}).order('created_at',{ascending:false}).limit(60).then(function(r){
    if(r.error){b.innerHTML='<div class="msg bad">'+esc(r.error.message)+' - run supabase-portal.sql once.</div>';return}
    var S=r.data||[];if(!S.some(function(x){return x.id===ATT_SEL}))ATT_SEL=S[0]?S[0].id:null;
    var cur=S.filter(function(x){return x.id===ATT_SEL})[0];
    var chips=S.length?'<div class="adm-card tw"><table class="t"><tr><th>Date</th><th>Session</th><th>Status</th><th>Action</th></tr>'+S.map(function(x){return '<tr'+(x.id===ATT_SEL?' style="background:#f6f1ff"':'')+'><td>'+fmt(x.session_date)+'</td><td><b>'+esc(x.title)+'</b></td><td><span class="tag">'+(x.is_open?'Open for students':'Closed')+'</span></td><td style="white-space:nowrap"><button class="btn sm" data-id="'+x.id+'" onclick="ATT_SEL=this.dataset.id;admRender()">Mark</button> <button class="btn sm lt" data-id="'+x.id+'" data-o="'+(x.is_open?1:0)+'" onclick="attOpen(this.dataset.id,this.dataset.o!==\'1\')">'+(x.is_open?'Close':'Open')+'</button> <button class="btn sm bad" data-id="'+x.id+'" data-t="'+esc(x.title)+'" data-d="'+esc(x.session_date)+'" onclick="attDeleteSession(this.dataset.id,this.dataset.t,this.dataset.d)">Delete session</button></td></tr>'}).join('')+'</table></div>':'<p class="muted">No attendance session yet. Create one on the left.</p>';
    b.innerHTML='<div class="two"><form class="f" id="asf"><span class="tag">NEW SESSION</span><h3 style="font-size:20px;margin:8px 0 2px">Class / meeting</h3><p class="muted" style="margin:0">Only teachers and the admin mark attendance. Students can only see their own status. Mark anyone below.</p>'+admFld('Title *','title','',{req:1})+admFld('Date','session_date',new Date().toISOString().slice(0,10),{t:'date'})+'<button class="btn sm" style="margin-top:12px">Create session</button><div id="asm"></div></form>'+chips+'</div><div id="attm"></div>';
    $('#asf').onsubmit=function(e){e.preventDefault();var d=Object.fromEntries(new FormData(e.target));sb.from('attendance_sessions').insert({title:d.title.trim(),session_date:d.session_date,created_by:'admin'}).select().then(function(x){if(x.error){$('#asm').innerHTML='<div class="msg bad">'+esc(x.error.message)+'</div>';return}ATT_SEL=x.data&&x.data[0]?x.data[0].id:null;admRender()})};
    if(cur)attMark(cur);
  });
}
function attOpen(id,o){sb.from('attendance_sessions').update({is_open:o}).eq('id',id).then(function(r){if(r.error)alert(r.error.message);admRender()})}
function attLang(en,bn){try{return localStorage.getItem('sucec_lang')==='bn'?bn:en}catch(e){return en}}
function attDeleteSession(id,title,date){if(!confirm(attLang('Delete attendance session "'+title+'" ('+date+') permanently? All attendance entries in this session will also be deleted. This cannot be undone.','উপস্থিতির সেশন "'+title+'" ('+date+') স্থায়ীভাবে মুছে ফেলবেন? এই সেশনের সব উপস্থিতির এন্ট্রিও মুছে যাবে। এটি আর ফেরানো যাবে না।')))return;sb.from('attendance').delete().eq('session_id',id).then(function(r){if(r.error){alert(r.error.message);return}sb.from('attendance_sessions').delete().eq('id',id).then(function(x){if(x.error){alert(x.error.message);return}if(ATT_SEL===id)ATT_SEL=null;admRender()})})}
function attClearSession(id){if(!confirm(attLang('Delete ALL attendance entries in this session? The session will stay, only present/absent/leave marks will be removed.','এই সেশনের সব উপস্থিতির এন্ট্রি মুছে ফেলবেন? সেশন থাকবে, শুধু উপস্থিত/অনুপস্থিত/ছুটির চিহ্ন সরানো হবে।')))return;sb.from('attendance').delete().eq('session_id',id).then(function(r){if(r.error)alert(r.error.message);admRender()})}
function attDeleteEntry(sessionId,memberId,name){if(!confirm(attLang('Delete attendance entry for '+name+' in this session?','এই সেশনে '+name+'-এর উপস্থিতির এন্ট্রি মুছে ফেলবেন?')))return;sb.from('attendance').delete().eq('session_id',sessionId).eq('member_id',memberId).then(function(r){if(r.error)alert(r.error.message);admRender()})}
function attMark(cur){
  sb.from('attendance').select('*').eq('session_id',cur.id).then(function(r){
    var A={};(r.data||[]).forEach(function(a){A[a.member_id]=a});
    var all=ADM.filter(function(m){return m.status==='approved'});
    var cnt={present:0,absent:0,leave:0};all.forEach(function(m){var a=A[m.id];if(a)cnt[a.status]++});
    var f=all.filter(function(m){return (m.full_name+' '+m.student_id).toLowerCase().indexOf(ATT_Q)>-1});
    $('#attm').innerHTML='<h3 style="margin:22px 0 8px">'+esc(cur.title)+' &mdash; '+fmt(cur.session_date)+'</h3><p><span class="tag">Present '+cnt.present+'</span> <span class="tag">Absent '+cnt.absent+'</span> <span class="tag">Leave '+cnt.leave+'</span> <span class="tag">Not marked '+(all.length-cnt.present-cnt.absent-cnt.leave)+'</span> <input id="atq" placeholder="Search name / ID" value="'+esc(ATT_Q)+'" style="padding:8px;border:1px solid #dde3f0;border-radius:8px;margin-left:8px"> <button class="btn sm" id="atall">Mark all Present</button> <button class="btn sm lt" data-id="'+cur.id+'" onclick="attClearSession(this.dataset.id)">Clear all entries</button> <button class="btn sm bad" data-id="'+cur.id+'" data-t="'+esc(cur.title)+'" data-d="'+esc(cur.session_date)+'" onclick="attDeleteSession(this.dataset.id,this.dataset.t,this.dataset.d)">Delete session</button></p><div class="adm-card tw"><table class="t"><tr><th>Name</th><th>Student ID</th><th>Type</th><th>Status</th><th>By</th><th>Action</th></tr>'+f.map(function(m){var a=A[m.id];return '<tr><td><b>'+esc(m.full_name)+'</b></td><td>'+esc(m.student_id)+'</td><td>'+esc(m.member_type||'')+'</td><td><select data-m="'+m.id+'" class="atsel"><option value="">-</option>'+['present','absent','leave'].map(function(v){return '<option value="'+v+'"'+(a&&a.status===v?' selected':'')+'>'+v+'</option>'}).join('')+'</select></td><td class="muted">'+(a?esc(a.marked_by):'')+'</td><td>'+(a?'<button class="btn sm bad" data-m="'+m.id+'" data-n="'+esc(m.full_name)+'" onclick="attDeleteEntry(\''+cur.id+'\',this.dataset.m,this.dataset.n)">Delete entry</button>':'<span class="muted">-</span>')+'</td></tr>'}).join('')+'</table></div>';
    $('#atq').oninput=function(){ATT_Q=this.value.toLowerCase();attMark(cur);setTimeout(function(){var q=$('#atq');if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}},0)};
    $('#attm').querySelectorAll('.atsel').forEach(function(sel){sel.onchange=function(){var mid=this.dataset.m,v=this.value;
      var done=function(x){if(x&&x.error)alert(x.error.message);attMark(cur)};
      if(!v)sb.from('attendance').delete().eq('session_id',cur.id).eq('member_id',mid).then(done);
      else sb.from('attendance').upsert({session_id:cur.id,member_id:mid,status:v,marked_by:'admin'},{onConflict:'session_id,member_id'}).then(done)}});
    $('#atall').onclick=function(){if(!confirm('Mark all approved members Present?'))return;sb.from('attendance').upsert(all.map(function(m){return {session_id:cur.id,member_id:m.id,status:'present',marked_by:'admin'}}),{onConflict:'session_id,member_id'}).then(function(x){if(x.error)alert(x.error.message);attMark(cur)})};
  });
}
function tskPanel(b){
  b.innerHTML=SKEL;
  sb.from('member_tasks').select('*').order('created_at',{ascending:false}).limit(300).then(function(r){
    if(r.error){b.innerHTML='<div class="msg bad">'+esc(r.error.message)+' - run supabase-portal.sql once.</div>';return}
    var T=r.data||[],ap=ADM.filter(function(m){return m.status==='approved'}),by={};ap.forEach(function(m){by[m.id]=m});
    var opts=ap.map(function(m){return '<option value="'+m.id+'">'+esc(m.full_name)+' - '+esc(m.position&&m.position!=='General Member'?m.position:(m.designation||'Member'))+'</option>'}).join('');
    b.innerHTML='<div class="two"><form class="f" id="tkf"><span class="tag">ASSIGN WORK</span><h3 style="font-size:20px;margin:8px 0 2px">Who does what</h3><p class="muted" style="margin:0">Teachers see this in their panel; the member sees it in My Tasks.</p><div class="fl"><label>Member *</label><select name="member_id" required>'+opts+'</select></div>'+admFld('Work / task *','title','',{req:1})+admFld('Details','detail','',{ta:1,full:1})+admFld('Deadline','due_date','',{t:'date'})+'<button class="btn sm" style="margin-top:12px">Assign</button><div id="tkm"></div></form><div class="adm-card tw">'+(T.length?'<table class="t"><tr><th>Member</th><th>Work</th><th>Deadline</th><th>Status</th><th></th></tr>'+T.map(function(t){var m=by[t.member_id];return '<tr><td><b>'+esc(m?m.full_name:'?')+'</b><br><span class="muted">'+esc(m?(m.position||m.designation||''):'')+'</span></td><td style="white-space:normal;min-width:180px"><b>'+esc(t.title)+'</b><br>'+esc(t.detail||'')+'</td><td>'+(t.due_date?fmt(t.due_date):'-')+'</td><td><select data-id="'+t.id+'" class="tsel">'+['todo','doing','done'].map(function(v){return '<option'+(t.status===v?' selected':'')+'>'+v+'</option>'}).join('')+'</select></td><td><button class="btn sm bad" data-id="'+t.id+'" onclick="delRow(\'member_tasks\',this.dataset.id)">Delete</button></td></tr>'}).join('')+'</table>':'<p class="muted" style="padding:14px">No tasks yet.</p>')+'</div></div>';
    $('#tkf').onsubmit=function(e){e.preventDefault();var d=Object.fromEntries(new FormData(e.target));sb.from('member_tasks').insert({member_id:d.member_id,title:d.title.trim(),detail:d.detail||null,due_date:d.due_date||null}).then(function(x){if(x.error){$('#tkm').innerHTML='<div class="msg bad">'+esc(x.error.message)+'</div>';return}admRender()})};
    b.querySelectorAll('.tsel').forEach(function(el){el.onchange=function(){sb.from('member_tasks').update({status:this.value}).eq('id',this.dataset.id).then(function(x){if(x.error)alert(x.error.message)})}});
  });
}
function pntPanel(b){
  b.innerHTML=SKEL;
  sb.from('portal_notices').select('*').order('created_at',{ascending:false}).limit(100).then(function(r){
    if(r.error){b.innerHTML='<div class="msg bad">'+esc(r.error.message)+' - run supabase-portal.sql once.</div>';return}
    var N=r.data||[];
    b.innerHTML='<div class="two"><form class="f" id="pnf"><span class="tag">POST NOTICE</span><h3 style="font-size:20px;margin:8px 0 2px">Student notice box</h3>'+admFld('Title *','title','',{req:1})+admFld('Message','body','',{ta:1,full:1})+admFld('Show to','audience','students',{sel:['students','teachers','members','executives','all','public']})+'<button class="btn sm" style="margin-top:12px">Post</button><div id="pnm"></div></form><div class="adm-card tw">'+(N.length?'<table class="t"><tr><th>Date</th><th>Notice</th><th>For</th><th>By</th><th>Action</th></tr>'+N.map(function(n){return '<tr><td>'+fmt(n.created_at)+'</td><td style="white-space:normal;min-width:200px"><b>'+esc(n.title)+'</b><br>'+esc(n.body||'')+'</td><td><span class="tag">'+esc(n.audience)+'</span></td><td>'+esc(n.author||'')+'</td><td style="white-space:nowrap"><button class="btn sm lt" data-id="'+n.id+'" data-v="'+(n.is_active?1:0)+'" onclick="pntTog(this.dataset.id,this.dataset.v!==\'1\')">'+(n.is_active?'Hide':'Show')+'</button> <button class="btn sm bad" data-id="'+n.id+'" onclick="delRow(\'portal_notices\',this.dataset.id)">Delete</button></td></tr>'}).join('')+'</table>':'<p class="muted" style="padding:14px">No notices yet.</p>')+'</div></div>';
    $('#pnf').onsubmit=function(e){e.preventDefault();var d=Object.fromEntries(new FormData(e.target));sb.from('portal_notices').insert({title:d.title.trim(),body:d.body||null,audience:d.audience,author:'Admin'}).then(function(x){if(x.error){$('#pnm').innerHTML='<div class="msg bad">'+esc(x.error.message)+'</div>';return}admRender()})};
  });
}
function pntTog(id,v){sb.from('portal_notices').update({is_active:v}).eq('id',id).then(function(r){if(r.error)alert(r.error.message);admRender()})}
function pstPanel(b){
  b.innerHTML=SKEL;
  sb.from('portal_settings').select('*').then(function(r){
    if(r.error){b.innerHTML='<div class="msg bad">'+esc(r.error.message)+' - run supabase-portal.sql once.</div>';return}
    var V={};(r.data||[]).forEach(function(x){V[x.key]=x.value});var X=CFG.PORTAL_OFF||[];
    b.innerHTML='<div class="adm-card" style="padding:16px;max-width:720px"><p class="muted" style="margin-top:0">Switch a feature ON or OFF for everyone. A feature that is listed in <b>PORTAL_OFF</b> inside the theme (Edit HTML) stays OFF even if you switch it ON here.</p>'+PKEYS.map(function(k){var forced=X.indexOf(k[0])>-1,on=V[k[0]]!==false;return '<label class="adm-todo" style="display:flex;align-items:center;gap:12px;cursor:pointer"><input type="checkbox" data-k="'+k[0]+'" '+(on&&!forced?'checked':'')+(forced?' disabled':'')+' style="width:20px;height:20px"><span style="flex:1">'+k[1]+(forced?' <span class="tag">OFF by theme</span>':'')+'</span></label>'}).join('')+'<div id="psm"></div></div>';
    b.querySelectorAll('input[data-k]').forEach(function(el){el.onchange=function(){var k=this.dataset.k,v=this.checked;sb.from('portal_settings').upsert({key:k,value:v}).then(function(x){$('#psm').innerHTML=x.error?'<div class="msg bad">'+esc(x.error.message)+'</div>':'<div class="msg ok">Saved</div>'})}});
  });
}

/* ================= STUDENT / TEACHER PANELS ================= */
var PME=null,PROLE='',PTAB='home',PATT=null;
var PNAV={
 student:[['home','Home','house'],['attendance','Attendance','check','student_attendance'],['tasks','My Tasks','clipboard','student_tasks'],['res','Resources','book','student_resources'],['certlink','Certificates','check'],['_card','My ID Card','user'],['events','Events','calendar','student_events'],['notices','Notice Box','megaphone','student_notices'],['_site','Public Site','globe'],['_out','Logout','logout']],
 teacher:[['home','Overview','house'],['fin','Income & Expense','wallet','teacher_finance'],['team','Committee & Tasks','users','teacher_tasks'],['attendance','Attendance Report','check','teacher_attendance'],['events','Events','calendar','teacher_events'],['notices','Notices','megaphone','teacher_notices'],['_site','Public Site','globe'],['_out','Logout','logout']]};
var PTTL={home:'Home',notices:'Notices',attendance:'Attendance',tasks:'My Tasks',events:'Events',res:'Resources',certlink:'Certificates',fin:'Income & Expense',team:'Committee & Tasks'};
function fOn(k){if(!k)return true;if((CFG.PORTAL_OFF||[]).indexOf(k)>-1)return false;return !(PME&&PME.settings&&PME.settings[k]===false)}
function perr(e){var m=(e&&e.message)||String(e||'');var T={REG_CLOSED:'Registration for this event is closed.',NOT_FOUND:'Student/Teacher ID or phone does not match an approved member.',ALREADY_CLAIMED:'This member already has a login. Use that email, or ask the admin.',FEATURE_OFF:'This feature is switched off by the admin.',PORTAL_OFF:'This panel is switched off by the admin.',LOCKED:'The admin already marked this. Ask the admin to change it.',SESSION_CLOSED:'This attendance session is closed.',NOT_LINKED:'This login is not set up as a Student/Teacher login. Ask the admin.',WRONG_ROLE:'This account cannot use this panel.',NOT_ALLOWED:'Students cannot mark attendance. Your teacher or the admin does it.',BAD_INPUT:'Please check what you typed.'};for(var k in T)if(m.indexOf(k)>-1)return T[k];return m}
function pLoginBox(inner){setApp('<div class="adm-login"><div class="f">'+inner+'</div></div>')}
function pPortal(role){
  PROLE=role;if(!sb){pLoginBox(noDb());return}
  pLoginBox('<p>Loading...</p>');
  sb.auth.getSession().then(function(r){SESSION=r.data.session;if(!SESSION){portalLogin(role);return}
    sb.rpc('portal_me').then(function(x){PME=x.data;
      if(x.error||!PME){ /* admin or unlinked account in a member/student/teacher portal */
        sb.from('admins').select('user_id').eq('user_id',SESSION.user.id).maybeSingle().then(function(a){
          if(a.data){if(FRESH_LOGIN){FRESH_LOGIN=false;location.hash='#admin'}else signOutLocal().then(function(){portalLogin(role)});return}
          if(role==='member'&&!FRESH_LOGIN){portalLink(role);return}
          if(FRESH_LOGIN){FRESH_LOGIN=false;pLoginBox('<div class="msg bad">This login is not set up for this portal. Ask the admin to check this account.</div><button class="btn sm" onclick="signOutLocal().then(route)">Logout</button>')}
          else signOutLocal().then(function(){portalLogin(role)})});return}
      if(PME.role!==role){
        if(FRESH_LOGIN){FRESH_LOGIN=false;location.hash='#'+PME.role;return} /* jar ID/password, tar portal */
        signOutLocal().then(function(){portalLogin(role)});return} /* purono session: auto logout */
      FRESH_LOGIN=false;
      if(!fOn('portal_'+role)){pLoginBox('<div class="msg bad">This panel is switched off by the admin for now.</div><a class="btn sm" href="/#home">Back to site</a>');return}
      PTAB='home';PATT=null;portalShell();portalRender()})})
}
function portalLogin(role){
  var R=({teacher:'Teacher',member:'Member'})[role]||'Student';
  setApp('<div class="adm-login"><form class="f" id="plf"><h2 class="t">'+R+' Panel</h2><p class="muted">'+(role==='teacher'?'For club teachers / faculty.':'For approved club members.')+(role==='member'?' Use your OWN email and password.':' Use the shared login the club gave you.')+'</p><label>Email</label><input name="e" type="email" required autocomplete="username"><label>Password</label><input name="p" type="password" required autocomplete="current-password"><button class="btn" style="margin-top:12px">Login</button> <a class="btn sm alt" style="color:#241A6E;border-color:#cdd5e4" href="/#home">Back to site</a><div id="plm"></div>'+(role==='member'?'<p class="muted" style="margin-top:14px">First time? <a href="#" onclick="portalRegister(\'member\');return false">Create your login</a> (Student ID + phone) &bull; <a href="#" onclick="pwForgot(\'member\');return false">Forgot password?</a></p>':'')+'</form></div>');
  $('#plf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target);$('#plm').innerHTML='<div class="msg">Checking...</div>';
    roleLogin(role,d.get('e').trim(),d.get('p')).then(function(x){if(x.error){$('#plm').innerHTML='<div class="msg bad">'+esc(x.error.message)+'</div>';return}pPortal(role)})};
}
function portalRegister(role){
  var R=({teacher:'Teacher',member:'Member'})[role]||'Student';
  setApp('<div class="adm-login"><form class="f" id="prf"><h2 class="t">Create '+R+' login</h2><p class="muted">Use the same '+(role==='teacher'?'Teacher':'Student')+' ID and phone number you gave the club.</p><label>'+R+' ID</label><input name="s" required><label>Phone</label><input name="ph" type="tel" required><label>Your email</label><input name="e" type="email" required autocomplete="username"><label>New password (min 6)</label><input name="p" type="password" minlength="6" required autocomplete="new-password"><button class="btn" style="margin-top:12px">Create login</button> <a class="btn sm alt" style="color:#241A6E;border-color:#cdd5e4" href="#" id="pback">Back</a><div id="prm"></div></form></div>');
  $('#pback').onclick=function(e){e.preventDefault();portalLogin(role)};
  $('#prf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),m=$('#prm');m.innerHTML='<div class="msg">Creating...</div>';
    sb.auth.signUp({email:roleEmail(role,d.get('e').trim()),password:d.get('p')}).then(function(x){
      if(x.error){m.innerHTML='<div class="msg bad">'+esc(x.error.message)+'</div>';return}
      if(!x.data.session){m.innerHTML='<div class="msg ok">Check your email and confirm it, then login here.</div>';return}
      sb.rpc('claim_member',{p_student:d.get('s').trim(),p_phone:d.get('ph').trim()}).then(function(c){if(c.error){m.innerHTML='<div class="msg bad">'+esc(perr(c.error))+'</div>';return}pPortal(role)})})};
}
function portalLink(role){
  pLoginBox('<h2 class="t">Link your membership</h2><p class="muted">You are logged in. Enter your '+(role==='teacher'?'Teacher':'Student')+' ID and phone to connect this login to your approved membership.</p><form id="plk"><label>'+(role==='teacher'?'Teacher':'Student')+' ID</label><input name="s" required><label>Phone</label><input name="ph" type="tel" required><button class="btn" style="margin-top:12px">Link</button> <button type="button" class="btn sm lt" onclick="sb.auth.signOut().then(route)">Logout</button><div id="plkm"></div></form>');
  $('#plk').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target);sb.rpc('claim_member',{p_student:d.get('s').trim(),p_phone:d.get('ph').trim()}).then(function(c){if(c.error){$('#plkm').innerHTML='<div class="msg bad">'+esc(perr(c.error))+'</div>';return}pPortal(role)})};
}
function portalShell(){
  setApp('<div class="adm-shell" id="adm-root"><div class="adm-bd" id="adm-bd"></div><aside class="adm-side"><div class="adm-ph"><div class="adm-brand">'+(LOGO()?'<img loading="lazy" decoding="async" src="'+safeUrl(LOGO())+'" alt="">':'')+'<span>'+({teacher:'Teacher',member:'Member'}[PROLE]||'Student')+' Panel</span></div><button type="button" class="adm-tg" id="adm-tg" aria-label="Menu">'+I('menu',26)+'</button></div><nav id="adm-nav"></nav><div class="adm-foot"><div class="adm-lang notranslate" translate="no" role="group" aria-label="Language"><span>LANGUAGE</span><span class="adm-lang-btns"><button type="button" data-lang="en">EN</button><button type="button" data-lang="bn">বাংলা</button></span></div>'+esc(PME.full_name)+'<br>'+esc(PME.student_id||'')+'</div></aside><div class="adm-main"><div class="adm-top"><span>'+esc(CFG.CLUB_NAME.toUpperCase())+'</span><div class="adm-top-search"><label class="adm-sr">'+I('search',18)+'<input id="adm-ms" type="search" placeholder="Search notices, events, sections..." aria-label="Search panel" autocomplete="off"><button type="button" id="adm-msc" class="panel-search-clear" aria-label="Clear search" hidden>'+I('x',16)+'</button></label><div id="adm-sres" class="panel-search-results" role="listbox" aria-label="Search results" hidden></div></div><span class="adm-theme-slot"></span><span>'+esc(PME.full_name)+' <button class="btn sm lt" onclick="switchAccount(PROLE)">Switch account</button></span></div><div class="adm-pad"><span class="tag" style="background:#f6dff2;color:#8a1f78">'+(PROLE==='teacher'?'TEACHER':'STUDENT')+' PANEL</span><h1 id="adm-h"></h1><div id="adm-body"></div></div></div></div>');
  $('#adm-tg').onclick=function(){admOpen(!$('#adm-root').classList.contains('open'))};
  $('#adm-bd').onclick=function(){admOpen(false)};
  bindPanelSearch('portal');placePanelThemeToggle();
  $('#adm-nav').onclick=function(e){var a=e.target.closest('a[data-t]');if(!a)return;var t=a.getAttribute('data-t');
    if(t==='_out'){sb.auth.signOut().then(route);return}
    if(t==='_site'){location.href='/#home';return}
    if(t==='_card'){location.href='/#card';return}
    PTAB=t;portalRender();admOpen(false);window.scrollTo(0,0)};
}
function portalRender(){
  if(PROLE==='member'){mpRender();return}
  var items=PNAV[PROLE].filter(function(x){return fOn(x[3])});
  if(!items.some(function(x){return x[0]===PTAB}))PTAB='home';
  $('#adm-nav').innerHTML='<div class="adm-lbl">'+dashName()+'</div>'+items.map(function(x){return '<a data-t="'+x[0]+'" title="'+x[1]+'" class="'+(PTAB===x[0]?'on':'')+'">'+I(x[2],20)+'<span>'+x[1]+'</span></a>'}).join('');
  $('#adm-h').textContent=PTTL[PTAB]||'';
  var b=$('#adm-body');b.innerHTML=SKEL;
  ({home:pvHome,notices:pvNotices,attendance:pvAttendance,tasks:pvTasks,events:pvEvents,res:pvRes,certlink:pvCertLink,fin:pvFin,bills:pvBills,txn:pvTxn,duties:pvDuties,team:pvTeam,pw:function(x){pwChangeView(x,PROLE==='teacher'?'Teacher':'Student')}})[PTAB](b);
}
function pErrBox(b,e){b.innerHTML='<div class="msg bad">'+esc(perr(e))+'</div>'}
function pProfile(){return '<div class="adm-card" style="padding:16px;display:flex;gap:16px;align-items:center;margin-bottom:16px">'+(PME.photo_url?'<img loading="lazy" decoding="async" src="'+safeUrl(PME.photo_url)+'" style="width:72px;height:72px;border-radius:16px;object-fit:cover">':'')+'<div><h2 style="margin:0">Welcome, '+esc(PME.full_name)+'</h2><div class="muted">'+esc(PME.position||PME.member_type||'')+(PME.batch?' &bull; Batch '+esc(PME.batch):'')+' &bull; '+esc(PME.member_code||'')+'</div></div></div>'}
function noticeBox(L,canDel){return L.length?L.map(function(n){return '<div class="adm-todo" style="padding:12px 0"><b>'+esc(n.title)+'</b> <span class="muted">'+fmt(n.created_at)+(n.author?' &bull; '+esc(n.author):'')+'</span><div style="margin-top:4px;line-height:1.5">'+esc(n.body||'')+'</div>'+(canDel&&n.mine?'<button class="btn sm bad" data-id="'+n.id+'" onclick="pDelNotice(this.dataset.id)">Delete</button>':'')+'</div>'}).join(''):'<p class="muted">No notice right now.</p>'}
function attList(S,canMark){return S.length?'<div class="adm-card tw"><table class="t"><tr><th>Date</th><th>Session</th><th>My status</th>'+(canMark?'<th>Give attendance</th>':'')+'</tr>'+S.map(function(x){return '<tr><td>'+fmt(x.date)+'</td><td><b>'+esc(x.title)+'</b></td><td><span class="tag">'+esc(x.my_status||'not given')+(x.locked?' (marked by teacher/admin)':'')+'</span></td>'+(canMark?'<td>'+(x.is_open&&!x.locked?['present','absent','leave'].map(function(v){return '<button class="btn sm'+(x.my_status===v?'':' lt')+'" data-s="'+x.id+'" data-v="'+v+'" onclick="pMark(this)">'+v+'</button>'}).join(' '):'<span class="muted">'+(x.is_open?'':'closed')+'</span>')+'</td>':'')+'</tr>'}).join('')+'</table></div>':'<p class="muted">No attendance session yet.</p>'}
function pMark(el){sb.rpc('mark_attendance',{p_session:el.dataset.s,p_status:el.dataset.v}).then(function(r){if(r.error)alert(perr(r.error));portalRender()})}
function pDelNotice(id){if(!confirm('Delete this notice?'))return;sb.rpc('teacher_delete_notice',{p_id:id}).then(function(r){if(r.error)alert(perr(r.error));portalRender()})}
function finCards(d){return '<div class="stats">'+[['Total collected',d.income,'dk'],['Member fees',d.fees,''],['Total spent',d.expense,''],['Balance',d.balance,'dk']].map(function(x){return '<div class="stat '+x[2]+'"><div><small>'+x[0]+'</small><b style="font-size:26px">'+tk(x[1])+'</b></div><i>'+I('wallet',20)+'</i></div>'}).join('')+'</div>'}
function pvCertLink(b){
  /* Shared Student Portal: NO certificate data here (same ID/password for everyone). */
  b.innerHTML='<div class="adm-card" style="padding:20px;max-width:720px"><h3 style="margin-top:0">'+I('check',18)+' Certificates</h3>'
  +'<p>Certificates are <b>not shown in this shared Student Portal</b>, because everyone uses the same Student ID and password here — your certificate must stay private.</p>'
  +'<p>Go to the <b>Member Portal</b> and login with your <b>own Student ID + your own password</b>. First time? Activate your account there with your Student ID + phone number, then open <b>Certificates</b>.</p>'
  +'<p class="muted">Going there will log out this shared login first.</p>'
  +'<a class="btn" href="/#member">Go to Member Portal</a></div>';
}
function pvHome(b){
  var h=pProfile(),L=[];
  if(PROLE==='student'){
    b.innerHTML=h+'<div class="adm-card" style="padding:16px;margin-bottom:16px"><h3 style="margin-top:0">'+I('check',18)+' Certificates</h3><p class="muted" style="margin:0">Certificates are not in this shared Student Portal. Login to the <b>Member Portal</b> with your own Student ID + own password (first time: activate with Student ID + phone) to see and download only your own certificates.</p><p style="margin:10px 0 0"><a class="btn sm" href="/#member">Go to Member Portal</a></p></div><div class="two"><div class="adm-card" style="padding:16px"><h3 style="margin-top:0">'+I('megaphone',18)+' Notice Box</h3><div id="h1">'+(fOn('student_notices')?'Loading...':'<p class="muted">Off.</p>')+'</div></div><div class="adm-card" style="padding:16px"><h3 style="margin-top:0">'+I('check',18)+' Attendance</h3><div id="h2">'+(fOn('student_attendance')?'Loading...':'<p class="muted">Off.</p>')+'</div></div></div>';
    if(fOn('student_notices'))pNot().then(function(r){if($('#h1'))$('#h1').innerHTML=r.error?esc(perr(r.error)):noticeBox((r.data||[]).slice(0,3))});
    if(fOn('student_attendance'))sb.rpc('open_sessions').then(function(r){if($('#h2'))$('#h2').innerHTML=r.error?esc(perr(r.error)):attList((r.data||[]).slice(0,4),false)});
  }else{
    b.innerHTML=h+'<div id="h1">'+(fOn('teacher_finance')?'Loading...':'')+'</div><div class="two"><div class="adm-card" style="padding:16px"><h3 style="margin-top:0">'+I('megaphone',18)+' Latest notices</h3><div id="h2">'+(fOn('teacher_notices')?'Loading...':'<p class="muted">Off.</p>')+'</div></div></div>';
    if(fOn('teacher_finance'))pFin().then(function(r){if($('#h1'))$('#h1').innerHTML=r.error?'':finCards(r.data)});
    if(fOn('teacher_notices'))pNot().then(function(r){if($('#h2'))$('#h2').innerHTML=r.error?esc(perr(r.error)):noticeBox((r.data||[]).slice(0,3))});
  }
}
function pvNotices(b){
  pNot().then(function(r){if(r.error){pErrBox(b,r.error);return}
    var L=r.data||[];
    if(PROLE==='student'){b.innerHTML='<div class="adm-card" style="padding:16px;max-width:820px">'+noticeBox(L)+'</div>';return}
    b.innerHTML='<div class="two"><form class="f" id="tnf"><span class="tag">POST NOTICE</span><h3 style="font-size:20px;margin:8px 0 2px">Post a notice (public = also on website home)</h3>'+admFld('Title *','title','',{req:1})+admFld('Message','body','',{ta:1,full:1})+admFld('Show to','audience','students',{sel:['students','teachers','members','executives','all','public']})+'<button class="btn sm" style="margin-top:12px">Post notice</button><div id="tnm"></div></form><div class="adm-card" style="padding:16px">'+noticeBox(L,true)+'</div></div>';
    $('#tnf').onsubmit=function(e){e.preventDefault();var d=Object.fromEntries(new FormData(e.target));sb.rpc('teacher_post_notice',{p_title:d.title,p_body:d.body||'',p_audience:d.audience}).then(function(x){if(x.error){$('#tnm').innerHTML='<div class="msg bad">'+esc(perr(x.error))+'</div>';return}portalRender()})};
  });
}
function pvAttendance(b){
  if(PROLE==='student'){
    b.innerHTML='<form class="f" id="alf" style="max-width:460px"><span class="tag">MY ATTENDANCE</span><p class="muted" style="margin:6px 0 0">Type your Student ID and the phone number the club has for you. Only your teacher or the admin can mark attendance.</p><label>Student ID</label><input name="s" required><label>Phone</label><input name="ph" type="tel" required><button class="btn sm" style="margin-top:12px">Show my attendance</button></form><div id="alr" style="margin-top:16px"></div>';
    $('#alf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target);sb.rpc('attendance_lookup',{p_student:d.get('s').trim(),p_phone:d.get('ph').trim()}).then(function(r){if(r.error){$('#alr').innerHTML='<div class="msg bad">'+esc(perr(r.error))+'</div>';return}var x=r.data;$('#alr').innerHTML='<h3 style="margin:0 0 8px">'+esc(x.name)+'</h3><div class="adm-card tw"><table class="t"><tr><th>Date</th><th>Session</th><th>Status</th></tr>'+((x.rows||[]).map(function(y){return '<tr><td>'+fmt(y.date)+'</td><td><b>'+esc(y.title)+'</b></td><td><span class="tag">'+esc(y.status||'not marked')+'</span></td></tr>'}).join('')||'<tr><td colspan="3" class="muted">No session yet.</td></tr>')+'</table></div>'})};
    return}

  sb.rpc('attendance_report',{p_session:PATT}).then(function(r){if(r.error){pErrBox(b,r.error);return}
    var d=r.data,S=d.sessions||[];
    b.innerHTML='<div class="adm-card tw">'+(S.length?'<table class="t"><tr><th>Date</th><th>Session</th><th>Present</th><th>Absent</th><th>Leave</th><th></th></tr>'+S.map(function(x){return '<tr'+(x.id===PATT?' style="background:#f6f1ff"':'')+'><td>'+fmt(x.date)+'</td><td><b>'+esc(x.title)+'</b> '+(x.is_open?'<span class="tag">open</span>':'')+'</td><td>'+x.present+'</td><td>'+x.absent+'</td><td>'+x.leave+'</td><td><button class="btn sm lt" data-id="'+x.id+'" onclick="PATT=this.dataset.id;portalRender()">View names</button></td></tr>'}).join('')+'</table>':'<p class="muted" style="padding:14px">No attendance session yet.</p>')+'</div>'+(PATT?'<h3 style="margin:20px 0 8px">Student-wise</h3><div class="adm-card tw"><table class="t"><tr><th>Name</th><th>Student ID</th><th>Batch</th><th>Status</th></tr>'+(d.rows||[]).map(function(x){return '<tr><td><b>'+esc(x.full_name)+'</b></td><td>'+esc(x.student_id)+'</td><td>'+esc(x.batch||'')+'</td><td><span class="tag">'+esc(x.status||'not given')+'</span></td></tr>'}).join('')+'</table></div>':'')})
}
function pvTasks(b){
  sb.rpc('my_tasks').then(function(r){if(r.error){pErrBox(b,r.error);return}var T=r.data||[];
    b.innerHTML=T.length?'<div class="adm-card tw"><table class="t"><tr><th>Work</th><th>Deadline</th><th>Status</th></tr>'+T.map(function(t){return '<tr><td style="white-space:normal;min-width:200px"><b>'+esc(t.title)+'</b><br>'+esc(t.detail||'')+'</td><td>'+(t.due?fmt(t.due):'-')+'</td><td><select data-id="'+t.id+'" class="mts">'+['todo','doing','done'].map(function(v){return '<option'+(t.status===v?' selected':'')+'>'+v+'</option>'}).join('')+'</select></td></tr>'}).join('')+'</table></div>':'<p class="muted">No work assigned to you yet.</p>';
    b.querySelectorAll('.mts').forEach(function(el){el.onchange=function(){sb.rpc('set_my_task',{p_id:this.dataset.id,p_status:this.value}).then(function(x){if(x.error)alert(perr(x.error))})}})});
}
function pvTeam(b){
  sb.rpc('portal_team').then(function(r){if(r.error){pErrBox(b,r.error);return}var L=r.data||[];
    b.innerHTML=L.length?'<div class="grid">'+L.map(function(m){return '<div class="card">'+(m.photo_url?'<img class="ph" loading="lazy" '+(m._blog?'style="aspect-ratio:auto;height:auto;object-fit:contain" ':'')+'src="'+safeUrl(m.photo_url)+'">':'<div class="ph"></div>')+'<div class="b"><h3>'+esc(m.full_name)+'</h3><span class="tag">'+esc(m.position||'')+'</span>'+(m.tasks&&m.tasks.length?m.tasks.map(function(t){return '<div class="adm-todo"><b>'+esc(t.title)+'</b> <span class="tag">'+esc(t.status)+'</span>'+(t.due?' <span class="muted">'+fmt(t.due)+'</span>':'')+'<div class="muted">'+esc(t.detail||'')+'</div></div>'}).join(''):'<p class="muted">No task assigned yet.</p>')+'</div></div>'}).join('')+'</div>':'<p class="muted">No committee data yet.</p>'});
}
function pvFin(b){
  pFin().then(function(r){if(r.error){pErrBox(b,r.error);return}var d=r.data;
    b.innerHTML=finCards(d)+'<div class="two"><div class="adm-card" style="padding:16px"><h3 style="margin-top:0">Where the money came from</h3><div class="adm-todo">Member fees ('+d.fees_n+' paid) <b style="float:right">'+tk(d.fees)+'</b></div><div class="adm-todo">&nbsp;&nbsp;via bKash <b style="float:right">'+tk(d.bkash)+'</b></div><div class="adm-todo">&nbsp;&nbsp;via Nagad <b style="float:right">'+tk(d.nagad)+'</b></div><div class="adm-todo">ID change fees <b style="float:right">'+tk(d.change_fees)+'</b></div><div class="adm-todo">Other income <b style="float:right">'+tk(d.other_income)+'</b></div><div class="adm-todo">Total spent <b style="float:right">'+tk(d.expense)+'</b></div></div></div><h3 style="margin:22px 0 8px">Income &amp; expense list</h3><div class="adm-card tw">'+((d.ledger||[]).length?'<table class="t"><tr><th>Date</th><th>Type</th><th>Where / why</th><th>Category</th><th>Amount</th></tr>'+d.ledger.map(function(x){return '<tr><td>'+fmt(x.date)+'</td><td><span class="tag">'+(x.kind==='income'?'Income':'Expense')+'</span></td><td style="white-space:normal;min-width:180px"><b>'+esc(x.title)+'</b>'+(x.note?'<br><span class="muted">'+esc(x.note)+'</span>':'')+'</td><td>'+esc(x.category||'')+'</td><td><b style="color:'+(x.kind==='income'?'#0d6b3a':'#b3261e')+'">'+(x.kind==='income'?'+':'-')+tk(x.amount)+'</b></td></tr>'}).join('')+'</table>':'<p class="muted" style="padding:14px">No entries yet.</p>')+'</div>'});
}
function pvEvents(b){
  sb.from('events').select('*').eq('is_published',true).order('sort_order').order('event_date',{ascending:false}).limit(40).then(function(r){b.innerHTML=oEvents(r.data||[])});
}
function pvRes(b){
  sb.rpc('portal_courses').then(function(r){if(r.error){pErrBox(b,r.error);return}var L=r.data||[];
    b.innerHTML=L.length?'<div class="grid">'+L.map(function(c){return '<div class="card"><div class="b"><h3>'+esc(c.title)+'</h3><span class="tag">'+esc(c.category||'Course')+'</span><p class="muted">'+esc(c.description||'')+'</p>'+(c.video_url?'<a class="btn sm" target="_blank" rel="noopener" href="'+safeUrl(c.video_url)+'">Watch</a> ':'')+(c.link_url?'<a class="btn sm lt" target="_blank" rel="noopener" href="'+safeUrl(c.link_url)+'">'+esc(c.link_label||'Open')+'</a>':'')+'</div></div>'}).join('')+'</div>':'<p class="muted">No resources yet.</p>'});
}
function msgRead(id){sb.from('contact_messages').update({is_read:true}).eq('id',id).then(function(r){if(r.error)alert(r.error.message);adminView()})}
function msgTable(){
  if(!MSGS.length)return '<div class="adm-card"><p class="muted" style="padding:14px">No messages yet. (If the contact form works but this stays empty, run supabase-admin.sql.)</p></div>';
  return '<div class="adm-card tw"><table class="t"><tr><th>Date</th><th>From</th><th>Subject / Message</th><th>Action</th></tr>'+MSGS.map(function(m){return '<tr><td>'+fmt(m.created_at)+'</td><td><b>'+esc(m.name)+'</b><br><span class="muted">'+esc(m.email||'-')+'</span></td><td style="white-space:normal;min-width:240px"><b>'+esc(m.subject||'')+'</b><br>'+esc(m.message)+'</td><td style="white-space:nowrap">'+(m.is_read?'<span class="tag">read</span> ':'<button class="btn sm" data-id="'+m.id+'" onclick="msgRead(this.dataset.id)">Mark read</button> ')+(m.email?'<a class="btn sm lt" href="mailto:'+esc(m.email)+'?subject='+encodeURIComponent('Re: '+(m.subject||'SUCEC'))+'">Reply</a> ':'')+'<button class="btn sm bad" data-id="'+m.id+'" onclick="delRow(\'contact_messages\',this.dataset.id)">Delete</button></td></tr>'}).join('')+'</table></div>';
}
function locPanel(b){
  var F=admFld;
  b.innerHTML='<div class="two"><form class="f" id="lcf"><span class="tag">ADD LOCATION</span><h3 style="font-size:20px;margin:8px 0 2px">Campus / building</h3><p class="muted" style="margin:0">Shows on the Contact page with a Google Map.</p>'
   +F('Name *','name','',{req:1})+F('Address','address','')+F('Google Maps search text (e.g. Sonargaon University Green Road Dhaka)','map_query','')+F('Exact Google Maps link (optional, for Directions)','map_url','',{t:'url'})+F('Order (small first)','sort_order','100',{t:'number'})
   +'<button class="btn sm" style="margin-top:12px">Add location</button><div id="lcm"></div></form>'
   +'<div class="adm-card tw">'+(LOCS.length?'<table class="t" data-sort="locations"><tr><th>Name</th><th>Address</th><th>Status</th><th>Action</th></tr>'+LOCS.map(function(x){return '<tr data-id="'+x.id+'"><td><b>'+esc(x.name)+'</b></td><td class="muted">'+esc(x.address||'')+'</td><td><span class="tag">'+(x.is_published?'Published':'Hidden')+'</span></td><td style="white-space:nowrap"><button class="btn sm" data-id="'+x.id+'" data-v="'+(x.is_published?1:0)+'" onclick="togglePub(\'locations\',this.dataset.id,this.dataset.v===\'1\')">'+(x.is_published?'Hide':'Show')+'</button> <button class="btn sm bad" data-id="'+x.id+'" onclick="delRow(\'locations\',this.dataset.id)">Delete</button></td></tr>'}).join('')+'</table>':'<p class="muted" style="padding:14px">No locations yet.</p>')+'</div></div>';
  $('#lcf').onsubmit=function(e){e.preventDefault();var d=Object.fromEntries(new FormData(e.target));d.sort_order=parseInt(d.sort_order,10)||100;['address','map_query','map_url'].forEach(function(k){if(!d[k])d[k]=null});
    sb.from('locations').insert(d).then(function(r){if(r.error){$('#lcm').innerHTML='<div class="msg bad">'+esc(r.error.message)+'</div>';return}adminView()})};
}
/* ---------- admin: add member (live ID card), courses, change requests ---------- */
var CRSA=[],CHG=[],CEDIT=null,APH='',APHF=null;
function admFld(l,n,v,o){o=o||{};return '<div class="fl'+(o.full?' full':'')+'"><label>'+l+'</label>'+(o.sel?'<select name="'+n+'">'+o.sel.map(function(x){return '<option'+(x===v?' selected':'')+'>'+esc(x)+'</option>'}).join('')+'</select>':(o.ta?'<textarea name="'+n+'" rows="3">'+esc(v||'')+'</textarea>':'<input name="'+n+'" type="'+(o.t||'text')+'" value="'+esc(v==null?'':v)+'"'+(o.ph?' placeholder="'+o.ph+'"':'')+(o.req?' required':'')+'>'))+'</div>'}
function admNew(b){
  var C=CEDIT||{},F=admFld;
  b.innerHTML=
   '<div class="adm-card" style="padding:18px;margin-bottom:22px"><div class="jgrid"><form class="f f2" id="amf"><span class="tag">ADD MEMBER</span><h3 style="font-size:20px;margin:8px 0 2px">Add member &amp; generate ID card</h3><p class="muted" style="margin:0">The member is approved at once and gets a Member ID. Photo up to 3MB. The card on the right updates live.</p><div class="f2g">'
   +F('Full name *','full_name','',{req:1})+F('Student ID *','student_id','',{req:1})
   +F('Batch','batch','')+F('Semester','semester','')
   +F('Blood group','blood_group','',{sel:['','A+','A-','B+','B-','AB+','AB-','O+','O-']})+F('Phone * (member uses it to get the card)','phone','',{t:'tel',req:1})
   +F('Email','email','',{t:'email'})+'<div class="fl"><label>Position(s) - pick one or more</label>'+chipsHtml('position','General Member')+'</div>'
   +F('Facebook profile link','facebook_url','',{t:'url',ph:'https://facebook.com/...'})+F('LinkedIn profile link','linkedin_url','',{t:'url',ph:'https://linkedin.com/in/...'})
   +F('Department','department','Civil Engineering')+F('Member type','member_type','New member',{sel:['New member','Old member','Teacher / Faculty']})+F('Rank (1 = President ... 100 = General)','position_rank','100',{t:'number'})
   +'<div class="fl full"><label>Photo * (PNG/JPG, max 3MB)</label><input type="file" id="aph" accept="image/*" required></div></div>'
   +'<button class="btn" style="margin-top:14px">Add member &amp; generate ID</button><div id="amm"></div></form><aside class="pvbox"><div class="idwrap" id="pv"></div></aside></div></div>'
   +'<div class="two"><form class="f" id="crf2"><span class="tag">'+(C.id?'EDIT COURSE':'ADD COURSE')+'</span><h3 style="font-size:20px;margin:8px 0 2px">'+(C.id?'Edit course':'Add course')+'</h3>'
   +F('Title *','title',C.title,{req:1})+F('Short description','description',C.description,{ta:1})+F('Category (e.g. AutoCAD)','category',C.category||'Course')
   +F('Who can see it','visibility',C.visibility==='members'?'Club members only':'Everyone (public)',{sel:['Everyone (public)','Club members only']})
   +F('YouTube video link (plays in the overview popup)','video_url',C.video_url,{t:'url',ph:'https://www.youtube.com/watch?v=...'})
   +F('App / premium subscription link (optional)','link_url',C.link_url,{t:'url',ph:'https://...'})+F('Button text for that link','link_label',C.link_label||'Open course')
   +F('Order (small number shows first)','sort_order',C.sort_order==null?100:C.sort_order,{t:'number'})
   +'<button class="btn sm" style="margin-top:12px">'+(C.id?'Save changes':'Publish course')+'</button>'+(C.id?' <button type="button" class="btn sm lt" onclick="CEDIT=null;admRender()">Cancel</button>':'')+'<div id="crm2"></div></form>'
   +'<div><form class="f" id="nf"><h3>Add notice</h3><label>Title</label><input name="title" required><label>Details</label><textarea name="body"></textarea><label>Link URL (optional, headline click korle new tab e khulbe)</label><input name="link_url" type="url" placeholder="https://..."><label>Image / photo URL (optional)</label><input name="image_url" type="url" placeholder="https://..."><label>Send to</label><select name="aud"><option value="all"'+ntfSelected('all')+'>Everyone</option><option value="committee"'+ntfSelected('committee')+'>Executive committee only</option></select><div class="ntf"><label><input type="checkbox" name="c_web"'+ntfChk('web')+'> Show on the website</label><label><input type="checkbox" name="c_tg"'+ntfChk('telegram')+'> Telegram</label><label><input type="checkbox" name="c_em"'+ntfChk('email')+'> Email</label><label><input type="checkbox" name="c_cl"'+ntfChk('classroom')+'> Google Classroom (committee only)</label></div><p class="muted" style="margin:6px 0 0;font-size:13px">Tick only what you want this time. After publishing you also get a WhatsApp share button.</p><button class="btn sm" style="margin-top:12px">Publish</button></form><form class="f" id="ef" style="margin-top:22px"><h3>Add event</h3><label>Title</label><input name="title" required><label>Category</label><input name="category" value="Workshop"><label>Date</label><input name="event_date" type="datetime-local"><label>Ends at (optional)</label><input name="end_date" type="datetime-local"><label>Registration deadline (optional)</label><input name="reg_deadline" type="datetime-local"><label>Venue</label><input name="venue"><label>Event poster / cover image URL</label><input name="cover_url"><label>Registration link</label><input name="registration_url"><h3 style="margin:18px 0 2px">Registration criteria</h3><p class="muted" style="margin:0">Registration form chaile ON rakho. Fee/team/promo Google Sheet thekeo control hobe (Promo tab).</p><label><input type="checkbox" name="reg_enabled" checked> Registration form ON</label><label>Registration type</label><select name="reg_type"><option value="both">Solo or Team (participant choice)</option><option value="team">Team only</option><option value="individual">Solo only</option></select><label>Team min members</label><input name="team_min" type="number" min="1" max="5" value="1"><label>Team max members</label><input name="team_max" type="number" min="1" max="5" value="3"><label>Registration fee (Tk)</label><input name="reg_fee" type="number" min="0" value="0"><label>Fee mode</label><select name="fee_mode"><option value="team">Per team</option><option value="member">Per member</option></select><label>Seat limit (team/participant, blank = unlimited)</label><input name="seats" type="number" min="0"><label>Prize pool (e.g. 50,000 BDT)</label><input name="prize"><label>Contact information</label><input name="contact" placeholder="017XXXXXXXX, 016XXXXXXXX"><label>Rule Book URL (PDF/Drive link)</label><input name="rule_book_url" type="url" placeholder="https://..."><label>Report Template URL (Drive/Doc link)</label><input name="report_template_url" type="url" placeholder="https://..."><label>Facebook Event Page URL (optional)</label><input name="fb_event_url" type="url" placeholder="https://www.facebook.com/events/..."><label>Institute restriction</label><select name="institute_mode"><option value="any">Any institute</option><option value="list">Only listed institutes</option></select><label>Allowed institutes (comma diye, list mode hole)</label><input name="institute_list" placeholder="DUET, BUBT, IUBAT, DIU, Sonargaon University"><label><input type="checkbox" name="reg_id_photo" checked> Student ID photo upload</label><label><input type="checkbox" name="reg_tshirt" checked> T-shirt size</label><label><input type="checkbox" name="reg_referral" checked> Referral code field</label><label><input type="checkbox" name="reg_promo" checked> Promo / coupon code field</label><label>Description</label><textarea name="description"></textarea><button class="btn sm">Publish</button></form></div></div>';
  var amf=$('#amf'),tm=0;
  function facMode(){var d=new FormData(amf),fac=/teacher|faculty/.test(String(d.get('member_type')||'').toLowerCase())||/lecturer|professor|faculty advisor|dean/.test(String(d.get('position')||'').toLowerCase());['student_id','batch','semester','blood_group'].forEach(function(k){var el=amf.querySelector('[name="'+k+'"]');if(el){el.required=false;el.closest('.fl').style.display=fac?'none':''}});var ph=amf.querySelector('[name="phone"]');if(ph)ph.required=!fac;return fac}
  function upd(){facMode();var d=new FormData(amf),o={};['full_name','student_id','batch','semester','blood_group','position','facebook_url','linkedin_url','member_type','department'].forEach(function(k){o[k]=(d.get(k)||'').toString().trim()});o.full_name=o.full_name||'Member Name';o.designation=o.position||'Designation';o._photo=APH;$('#pv').innerHTML=cardHtml(o,true);QRC($('#qr'),{text:location.origin+'/#verify',width:54,height:54})}
  amf.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(upd,120)});upd();
  $('#aph').onchange=function(){var inp=this,fl=inp.files[0];if(!fl)return;APHF=null;
    if(!/^image\//.test(fl.type||'')){inp.value='';$('#amm').innerHTML='<div class="msg bad">Please choose an image (JPG or PNG).</div>';return}
    if(fl.size>PMAX()){inp.value='';APH='';upd();$('#amm').innerHTML='<div class="msg bad">Photo is over '+PMAXT()+'.</div>';return}
    $('#amm').innerHTML='';
    framePhoto(fl).then(function(r){if(!r){inp.value='';APH='';upd();return}APHF=r;var rd=new FileReader();rd.onload=function(){APH=rd.result;upd()};rd.readAsDataURL(r)}).catch(function(er){inp.value='';APH='';APHF=null;upd();$('#amm').innerHTML='<div class="msg bad">'+esc((er&&er.message)||er)+'</div>'})};
  amf.onsubmit=function(e){e.preventDefault();var d=new FormData(amf),file=$('#aph').files[0],m=$('#amm'),btn=amf.querySelector('button.btn');
    if(!file){m.innerHTML='<div class="msg bad">Please choose a photo.</div>';return}
    file=APHF;if(!file){m.innerHTML='<div class="msg bad">Photo is still being prepared. Try again in a second.</div>';return}
    btn.disabled=true;m.innerHTML='<div class="msg">Saving...</div>';
    var path='admin/'+crypto.randomUUID()+'.'+(file.name.split('.').pop()||'jpg').toLowerCase();
    putPhoto(file,'admin').then(function(purl){
      var row={};['full_name','student_id','batch','semester','blood_group','phone','email','facebook_url','linkedin_url','member_type','position','department'].forEach(function(k){row[k]=(d.get(k)||'').toString().trim()||null});
      if(/teacher|faculty/.test(String(row.member_type||'').toLowerCase())||/lecturer|professor|faculty advisor|dean/.test(String(row.position||'').toLowerCase())){row.student_id=null;row.batch=null;row.semester=null;row.blood_group=null;row.member_type='Teacher / Faculty'}row.designation=row.position;row.position=row.position||'General Member';row.position_rank=parseInt(d.get('position_rank'),10)||100;
      row.photo_url=purl;row.status='approved';row.pay_status='verified';row.pay_method='Admin added';row.pay_amount=0;
      return sb.from('members').insert(row).select('member_code').single()})
    .then(function(r){if(r.error)throw r.error;m.innerHTML='<div class="msg ok">Member added. ID: <a href="#card/'+esc(r.data.member_code)+'"><b>'+esc(r.data.member_code)+'</b></a></div>';setTimeout(function(){TAB='members';adminView()},1500)})
    .catch(function(err){m.innerHTML='<div class="msg bad">'+esc(errTxt(err&&err.message))+'</div>';btn.disabled=false})};
  $('#crf2').onsubmit=function(e){e.preventDefault();var d=Object.fromEntries(new FormData(e.target)),o=$('#crm2');
    d.visibility=/members/i.test(d.visibility)?'members':'public';d.sort_order=parseInt(d.sort_order,10)||100;
    ['description','category','video_url','link_url','link_label'].forEach(function(k){if(!d[k])d[k]=null});
    if(d.video_url&&!ytId(d.video_url)){o.innerHTML='<div class="msg bad">That does not look like a YouTube link.</div>';return}
    var q=C.id?sb.from('courses').update(d).eq('id',C.id):sb.from('courses').insert(d);
    q.then(function(r){if(r.error){o.innerHTML='<div class="msg bad">'+esc(r.error.message)+'</div>';return}CEDIT=null;TAB='courses';adminView()})};
  if(NEDIT&&$('#nf')){fillForm($('#nf'),NEDIT,[]);$('#nf').querySelector('h3').textContent='Edit notice';$('#nf').querySelector('button').textContent='Save changes'}
  $('#nf').onsubmit=ntfSubmit;
  $('#ef').onsubmit=function(e){e.preventDefault();submitEventForm(e.target,null,function(){TAB='events';adminView()})};
}
function cTable(){
  var add='<p style="margin:0 0 12px"><button class="btn sm" onclick="CEDIT=null;TAB=\'new\';admRender()">+ Add course</button> <span class="muted">Course form ta Add Member / Publish page e khulbe.</span></p>';
  if(!CRSA.length)return add+'<div class="adm-card"><p class="muted" style="padding:14px">No courses yet.</p></div>';
  return add+'<div class="adm-card tw"><table class="t" data-sort="courses"><tr><th>Title</th><th>Who sees</th><th>Video</th><th>Link</th><th>Status</th><th>Action</th></tr>'+CRSA.map(function(c){return '<tr data-id="'+c.id+'"><td><b>'+esc(c.title)+'</b><br><span class="muted">'+esc(c.category||'')+'</span></td><td><span class="tag">'+(c.visibility==='members'?'Members only':'Public')+'</span></td><td>'+(c.video_url?'Yes':'-')+'</td><td>'+(c.link_url?'Yes':'-')+'</td><td><span class="tag">'+(c.is_published?'Published':'Hidden')+'</span></td><td style="white-space:nowrap"><button class="btn sm" onclick="editCourse(\''+c.id+'\')">Edit</button> <button class="btn sm" onclick="togglePub(\'courses\',\''+c.id+'\','+(c.is_published?'true':'false')+')">'+(c.is_published?'Hide':'Show')+'</button> <button class="btn sm bad" onclick="delRow(\'courses\',\''+c.id+'\')">Delete</button></td></tr>'}).join('')+'</table></div>'}

/* ===== v36: friendly setup errors + event form validation ===== */
function setupErrText(e){
  var m=(e&&e.message)||String(e||'');
  if(/schema cache|does not exist|Could not find the .* (column|table|function)|relation .* does not exist|function .* does not exist/i.test(m))
    return 'Database setup is incomplete. Run supabase-master-setup-v1.sql once in Supabase > SQL Editor, then try again.';
  return m;
}
function validWebUrl(v,allowHash){
  v=String(v||'').trim();if(!v)return true;
  if(allowHash&&/^#[A-Za-z0-9_\/-]+$/.test(v))return true;
  try{var u=new URL(v);return u.protocol==='https:'||u.protocol==='http:'}catch(x){return false}
}
function eventFormData(form){
  var d=Object.fromEntries(new FormData(form));
  Object.keys(d).forEach(function(k){d[k]=String(d[k]||'').trim()||null});
  if(!d.title)return {error:'Event er title dao.'};
  if(!validWebUrl(d.cover_url))return {error:'Event poster / cover image URL thik na. https:// diye full link dao, ba khali rakho.'};
  if(!validWebUrl(d.registration_url,true))return {error:'Registration link thik na. https:// diye full link dao, ba khali rakho.'};
  var start=d.event_date?new Date(d.event_date):null,
      end=d.end_date?new Date(d.end_date):null,
      deadline=d.reg_deadline?new Date(d.reg_deadline):null;
  if((start&&isNaN(start))||(end&&isNaN(end))||(deadline&&isNaN(deadline)))return {error:'Date/time thik moto dao.'};
  if((end||deadline)&&!start)return {error:'Ends at / Registration deadline dile age event er Date dao.'};
  if(start&&end&&end<start)return {error:'Ends at event start er age hote parbe na.'};
  if(deadline&&end&&deadline>end)return {error:'Registration deadline event end er pore hote parbe na.'};
  ['reg_enabled','reg_id_photo','reg_tshirt','reg_referral','reg_promo'].forEach(function(k){d[k]=!!d[k]});
  d.reg_type=['both','individual'].indexOf(d.reg_type)>-1?d.reg_type:'team';
  d.team_max=Math.min(5,Math.max(1,parseInt(d.team_max,10)||1));
  d.team_min=Math.min(d.team_max,Math.max(1,parseInt(d.team_min,10)||1));
  if(d.reg_type==='individual'){d.team_min=1;d.team_max=1}
  d.reg_fee=Math.max(0,Number(d.reg_fee)||0);
  d.fee_mode=d.fee_mode==='member'?'member':'team';
  d.seats=d.seats?Math.max(0,parseInt(d.seats,10)||0):null;
  d.institute_mode=d.institute_mode==='list'?'list':'any';
  if(!validWebUrl(d.rule_book_url))return {error:'Rule Book URL thik na. https:// diye full link dao, ba khali rakho.'};
  if(!validWebUrl(d.report_template_url))return {error:'Report Template URL thik na. https:// diye full link dao, ba khali rakho.'};
  if(!validWebUrl(d.fb_event_url))return {error:'Facebook Event Page URL thik na. https:// diye full link dao, ba khali rakho.'};
  if(!d.fb_event_url)delete d.fb_event_url;
  d.event_date=start?start.toISOString():null;
  if(end)d.end_date=end.toISOString();else delete d.end_date;
  if(deadline)d.reg_deadline=deadline.toISOString();else delete d.reg_deadline;
  return {data:d};
}
function submitEventForm(form,msg,onOk){
  var parsed=eventFormData(form);
  if(parsed.error){if(msg)msg.innerHTML='<div class="msg bad">'+esc(parsed.error)+'</div>';else alert(parsed.error);return}
  var btn=form.querySelector('button');if(btn)btn.disabled=true;
  if(msg)msg.innerHTML='<div class="msg">Publishing...</div>';
  if(EEDIT){parsed.data.end_date=parsed.data.end_date||null;parsed.data.reg_deadline=parsed.data.reg_deadline||null}
  (EEDIT?Promise.resolve(sb.from('events').update(parsed.data).eq('id',EEDIT.id)):evInsert(parsed.data)).then(function(r){
    if(btn)btn.disabled=false;
    if(r.error){var t=setupErrText(r.error);if(msg)msg.innerHTML='<div class="msg bad">'+esc(t)+'</div>';else alert(t);return}evSyncSheet(parsed.data);
    if(r.dropped&&r.dropped.length){
      var warn='Event publish hoyeche. Kintu database e '+r.dropped.join(', ')+' column nai bole oi criteria/date save hoy nai. Supabase SQL Editor e supabase-master-setup-v1.sql ekbar run koro.';
      if(msg){msg.innerHTML='<div class="msg ok">'+esc(warn)+'</div>';form.reset();return}
      alert(warn);
    }
    EEDIT=null;if(onOk)onOk();
  }).catch(function(err){
    if(btn)btn.disabled=false;var t=setupErrText(err);
    if(msg)msg.innerHTML='<div class="msg bad">'+esc(t)+'</div>';else alert(t);
  });
}

function achAdm(b){
  var mem=ADM.filter(function(m){return m.status==='approved'&&m.member_code});
  var opts=mem.map(function(m){return '<option value="'+esc(m.member_code)+'">'+esc(m.full_name)+' ('+esc(m.member_code)+')</option>'}).join('');
  Promise.all([
    sb.from('member_achievements').select('*').order('created_at',{ascending:false}).limit(200),
    sb.from('campus_ambassadors').select('*').order('sort_order').order('full_name').limit(200)
  ]).then(function(rs){
    if(rs[0].error||rs[1].error){b.innerHTML='<div class="msg bad">Run supabase-achievements-ambassadors-v1.sql once in the Supabase SQL Editor, then refresh this page.</div>';return}
    var A=rs[0].data||[], C=rs[1].data||[];
    b.innerHTML='<div class="two">'
    +'<form class="f" id="achf"><span class="tag">ACHIEVEMENT</span><h3 style="font-size:20px;margin:8px 0 2px">Add member achievement</h3>'
    +'<label>Member</label><select name="member_code" required>'+opts+'</select>'
    +'<label>Category (list theke nao ba manually likho)</label><input name="category" list="ach-cats" maxlength="80" placeholder="e.g. Truss Trekker"><datalist id="ach-cats"><option value="Competition"><option value="Project Showcase"><option value="Truss Trekker"><option value="Mix Master"><option value="Quake Quest"><option value="Flexure Fury"><option value="Drafting Derby"><option value="Structural Sudoku"><option value="Mechanics Heroes"><option value="Thriller Buzzer"><option value="Poster Imposter"><option value="Hydro Harmony"><option value="Award & Scholarship"><option value="Training"><option value="Research"><option value="Publication"><option value="Leadership"><option value="Other"></datalist>'
    +'<label>Title *</label><input name="title" required maxlength="160" placeholder="e.g. Champion, Bridge Design Competition">'
    +'<label>Organization / event</label><input name="organization" maxlength="160">'
    +'<label>Date</label><input name="achieved_on" type="date">'
    +'<label>Description</label><textarea name="description" rows="3"></textarea>'
    +'<label>Certificate / proof link</label><input name="proof_url" type="url" placeholder="https://...">'
    +'<button class="btn sm" style="margin-top:12px">Add achievement</button><div id="achm"></div></form>'
    +'<form class="f" id="ambf"><span class="tag">CAMPUS AMBASSADOR</span><h3 style="font-size:20px;margin:8px 0 2px">Add campus ambassador</h3>'
    +'<label>Full name *</label><input name="full_name" required maxlength="120">'
    +'<label>Institute *</label><input name="institute" required maxlength="160">'
    +'<label>Session</label><input name="session" maxlength="60" placeholder="e.g. 2026">'
    +'<label>Ref. code</label><input name="ref_code" maxlength="30" placeholder="e.g. CA-01">'
    +'<label>Photo / poster URL</label><input name="photo_url" type="url" placeholder="https://...">'
    +'<label>Facebook link</label><input name="facebook_url" type="url" placeholder="https://...">'
    +'<button class="btn sm" style="margin-top:12px">Add ambassador</button><div id="ambm"></div></form></div>'
    +'<form class="f" id="prf" style="margin-top:18px;max-width:none"><span class="tag">MEMBER PROFILE</span><h3 style="font-size:20px;margin:8px 0 2px">Full profile sections</h3><p class="muted" style="margin:0">Member select kore section gula likhe save koro. Khali section profile page e dekhabe na. Ek line e ekta kore item likhle bhalo dekhabe.</p>'
    +'<label>Member</label><select name="member_code" id="pr-member" required>'+opts+'</select>'
    +'<label>Headline</label><input name="headline" maxlength="160">'
    +'<label>Designation (faculty profile)</label><input name="designation" maxlength="220" placeholder="e.g. Dean, Faculty of Science &amp; Engineering and Head, Department of Civil Engineering">'
    +'<label>Faculty (faculty profile)</label><input name="faculty_name" maxlength="160" placeholder="e.g. Faculty of Science and Engineering">'
    +'<label>Joining Date (faculty profile)</label><input name="joining_date" type="date">'
    +'<label>Office Address (faculty profile)</label><textarea name="office_address" rows="2"></textarea>'
    +'<label>Office Email (faculty profile)</label><input name="office_email" type="email" maxlength="160">'
    +'<label>Teaching Area (faculty profile)</label><textarea name="teaching_area" rows="2"></textarea>'
    +'<label>Previous Employment (faculty profile)</label><textarea name="previous_employment" rows="2"></textarea>'
    +'<label>Academic Qualification</label><textarea name="academic" rows="2"></textarea>'
    +'<label>Training Experience</label><textarea name="training" rows="2"></textarea>'
    +'<label>Areas of Interest</label><textarea name="expertise" rows="2"></textarea>'
    +'<label>Publication</label><textarea name="publication" rows="2"></textarea>'
    +'<label>Research</label><textarea name="research" rows="2"></textarea>'
    +'<label>Award & Scholarship</label><textarea name="awards" rows="2"></textarea>'
    +'<label>Membership</label><textarea name="memberships" rows="2"></textarea>'
    +'<label>Club Roles & Experience</label><textarea name="experience" rows="2"></textarea>'
    +'<button class="btn sm" style="margin-top:12px">Save profile</button><div id="prm"></div></form>'
    +'<div class="adm-card" style="padding:16px;margin-top:18px"><h3 style="margin-top:0">Achievements ('+A.length+')</h3>'
    +(A.length?'<table class="t">'+A.map(function(a,i){return '<tr><td><b>'+esc(a.title)+'</b><div class="muted">'+esc(a.member_code)+' - '+esc(a.category||'')+'</div></td><td style="white-space:nowrap"><button class="btn sm ach-edit" data-i="'+i+'">Edit</button> <button class="btn sm bad" onclick="delRow(\'member_achievements\',\''+a.id+'\')">Delete</button></td></tr>'}).join('')+'</table>':'<p class="muted">No achievement yet.</p>')
    +'<h3>Campus Ambassadors ('+C.length+')</h3>'
    +(C.length?'<table class="t">'+C.map(function(a,i){return '<tr><td><b>'+esc(a.full_name)+'</b><div class="muted">'+esc(a.institute||'')+' - '+esc(a.session||'')+' - '+esc(a.ref_code||'')+'</div></td><td style="white-space:nowrap"><button class="btn sm amb-edit" data-i="'+i+'">Edit</button> <button class="btn sm bad" onclick="delRow(\'campus_ambassadors\',\''+a.id+'\')">Delete</button></td></tr>'}).join('')+'</table>':'<p class="muted">No ambassador yet.</p>')
    +'</div>';
    var editAchId=null,editAmbId=null;
    function post(form,table,msg,getId){
      form.onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),o={};
        d.forEach(function(v,k){o[k]=String(v).trim()||null});
        msg.innerHTML='<div class="msg">Saving...</div>';
        var id=getId&&getId();
        (id?sb.from(table).update(o).eq('id',id):sb.from(table).insert(o)).then(function(x){if(x.error)throw x.error;admRender()})
        .catch(function(err){msg.innerHTML='<div class="msg bad">'+esc((err&&err.message)||err)+'</div>'})};
    }
    post($('#achf'),'member_achievements',$('#achm'),function(){return editAchId});
    post($('#ambf'),'campus_ambassadors',$('#ambm'),function(){return editAmbId});
    function fillEdit(form,row,fields){fields.forEach(function(k){if(form.elements[k])form.elements[k].value=row[k]||''});
      var btn=form.querySelector('button.btn'); if(btn)btn.textContent='Save changes';
      form.scrollIntoView({behavior:'smooth',block:'start'});}
    b.querySelectorAll('.ach-edit').forEach(function(btn){btn.onclick=function(){var a=A[+btn.getAttribute('data-i')];editAchId=a.id;
      fillEdit($('#achf'),a,['member_code','category','title','organization','achieved_on','description','proof_url']);}});
    b.querySelectorAll('.amb-edit').forEach(function(btn){btn.onclick=function(){var a=C[+btn.getAttribute('data-i')];editAmbId=a.id;
      fillEdit($('#ambf'),a,['full_name','institute','session','ref_code','photo_url','facebook_url']);}});
    var prm=$('#pr-member');
    function loadProf(){sb.from('member_profiles').select('*').eq('member_code',prm.value).maybeSingle().then(function(r){
      var p=r.data||{},f=$('#prf');
      ['headline','designation','faculty_name','joining_date','office_address','office_email','teaching_area','previous_employment','academic','training','expertise','publication','research','awards','memberships','experience'].forEach(function(k){f.elements[k].value=p[k]||''});
    })}
    prm.onchange=loadProf; if(prm.value)loadProf();
    $('#prf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),o={updated_at:new Date().toISOString()};
      d.forEach(function(v,k){o[k]=String(v).trim()||null});
      $('#prm').innerHTML='<div class="msg">Saving...</div>';
      sb.from('member_profiles').upsert(o,{onConflict:'member_code'}).then(function(x){
        if(x.error&&/designation|faculty_name|joining_date|office_|teaching_area|previous_employment|column|schema/i.test(x.error.message||'')){
          var o2={};Object.keys(o).forEach(function(k){if(['designation','faculty_name','joining_date','office_address','office_email','teaching_area','previous_employment'].indexOf(k)<0)o2[k]=o[k]});
          return sb.from('member_profiles').upsert(o2,{onConflict:'member_code'}).then(function(y){if(y.error)throw y.error;$('#prm').innerHTML='<div class="msg bad">Profile saved, kintu faculty details save hoy nai. supabase-faculty-profile-v1.sql ekbar run kore abar Save koro.</div>'});
        }
        if(x.error)throw x.error;$('#prm').innerHTML='<div class="msg ok">Profile saved.</div>'})
      .catch(function(err){$('#prm').innerHTML='<div class="msg bad">'+esc((err&&err.message)||err)+'</div>'})};
  });
}
function galleryAdm(b){
  Promise.all([sb.from('gallery').select('*').order('sort_order').order('created_at',{ascending:false}).limit(100),Promise.resolve(sb.from('site_theme').select('*').eq('key','page_banners')).catch(function(){return {data:[]}})]).then(function(rs){var r=rs[0];try{if(rs[1].data&&rs[1].data[0]){PAGE_BANNERS=JSON.parse(rs[1].data[0].value)||{};PAGE_BANNERS_LOADED=true}}catch(e){}
    if(r.error){b.innerHTML='<div class="msg bad">'+esc(setupErrText(r.error))+'</div>';return}
    var L=r.data||[];
    var bc=bannerCfg('committee'),bf=bannerCfg('faculty');
    function bnFields(kind,label,c){return '<div class="bn-fit"><h4 style="margin:12px 0 0">'+label+'</h4><div class="bn-preview" id="bn-'+kind+'-box" title="Drag to adjust up, down, left and right"><img loading="lazy" decoding="async" id="bn-'+kind+'-prev" src="'+bannerSrc(kind)+'" style="'+bannerStyle(kind)+'" alt=""><video id="bn-'+kind+'-vprev" src="'+safeUrl(c.video_url||'')+'" style="'+bannerStyle(kind)+(c.video_url?'':';display:none')+'" autoplay muted loop playsinline></video></div><p class="muted" style="margin:4px 0">Drag the preview photo/video to adjust it up, down, left and right.</p><label>'+label+' photo file (JPG/PNG, max '+PMAXT()+')</label><input type="file" id="bn'+kind[0]+'file" accept="image/*"><label>...or '+label+' image URL</label><input name="'+kind+'_url" type="url" placeholder="https://..." value="'+esc(c.url||'')+'"><button type="button" class="btn sm bad" style="margin-top:8px" onclick="deleteBannerMedia(\''+kind+'\',\'photo\')">Delete '+label+' photo</button><label>'+label+' video file (MP4/WebM, max 10MB)</label><input type="file" id="bn'+kind[0]+'vfile" accept="video/mp4,video/webm,video/quicktime"><label>...or '+label+' video URL</label><input name="'+kind+'_video_url" type="url" placeholder="https://...mp4" value="'+esc(c.video_url||'')+'"><button type="button" class="btn sm bad" style="margin-top:8px" onclick="deleteBannerMedia(\''+kind+'\',\'video\')">Delete '+label+' video</button><label>Left / Right <span id="bn-'+kind+'-xv">'+c.x+'%</span></label><input type="range" name="'+kind+'_x" min="0" max="100" value="'+c.x+'"><label>Up / Down <span id="bn-'+kind+'-yv">'+c.y+'%</span></label><input type="range" name="'+kind+'_y" min="0" max="100" value="'+c.y+'"><label>Zoom <span id="bn-'+kind+'-zv">'+c.zoom+'%</span></label><input type="range" name="'+kind+'_zoom" min="100" max="220" value="'+c.zoom+'"></div>'}
    b.innerHTML='<form class="f" id="bnf" style="margin-bottom:16px"><span class="tag">PAGE BANNERS</span><h3 style="font-size:20px;margin:8px 0 2px">Committee / Faculty big photo</h3><p class="muted" style="margin:0">Drag the preview photo/video or use the Left/Right, Up/Down and Zoom sliders, then Save. Committee and Faculty are fitted separately.</p><div class="two">'+bnFields('committee','Committee',bc)+bnFields('faculty','Faculty',bf)+'</div><h4 style="margin:18px 0 0">Faculty Dean &amp; Head</h4><label>Name</label><input name="dean_name" value="'+esc(deanInfo().name)+'"><label>Title</label><input name="dean_title" value="'+esc(deanInfo().title)+'"><label>Photo file (JPG/PNG, max '+PMAXT()+')</label><input type="file" id="bndeanfile" accept="image/*"><label>...or photo URL</label><input name="dean_photo_url" type="url" placeholder="https://..." value="'+esc(deanInfo().photo_url||'')+'"><button type="button" class="btn sm bad" style="margin-top:8px" onclick="deleteDeanPhoto()">Delete Dean photo</button><br><button class="btn sm" style="margin-top:12px">Save banner photos</button><div id="bnm"></div></form><div class="two"><form class="f" id="glf"><span class="tag">GALLERY</span><h3 style="font-size:20px;margin:8px 0 2px">Add gallery photo</h3><p class="muted" style="margin:0">Photo upload koro ba image link dao. Home page Gallery te latest 8 ta photo dekhabe.</p>'
      +'<label>Caption (e.g. Workshop, Site visit)</label><input name="caption" maxlength="80">'
      +'<label>Photo file (JPG/PNG, max '+PMAXT()+')</label><input type="file" id="glfile" accept="image/*">'
      +'<label>...or image URL</label><input name="image_url" type="url" placeholder="https://...">'
      +'<button class="btn sm" style="margin-top:12px">Add photo</button><div id="glm"></div></form>'
      +'<div class="adm-card" style="padding:16px"><h3 style="margin-top:0">Gallery photos ('+L.length+')</h3>'
      +(L.length?'<table class="t" data-sort="gallery">'+L.map(function(g){return '<tr data-id="'+g.id+'"><td><img loading="lazy" decoding="async" src="'+safeUrl(g.image_url)+'" alt="" style="width:64px;height:64px;object-fit:cover;border-radius:10px"></td><td><b>'+esc(g.caption||'Club photo')+'</b><div class="muted">'+fmt(g.created_at)+'</div></td><td><button class="btn sm bad" data-id="'+esc(g.id)+'" onclick="delRow(\'gallery\',this.dataset.id)">Delete</button></td></tr>'}).join('')+'</table>':'<p class="muted">No photo yet.</p>')
      +'</div></div>';
    ['committee','faculty'].forEach(function(kind){
      var form=$('#bnf'),img=$('#bn-'+kind+'-prev'),vid=$('#bn-'+kind+'-vprev'),file=$('#bn'+kind[0]+'file'),vfile=$('#bn'+kind[0]+'vfile'),box=$('#bn-'+kind+'-box');
      function preview(){var d=new FormData(form),x=d.get(kind+'_x'),y=d.get(kind+'_y'),z=d.get(kind+'_zoom');
        $('#bn-'+kind+'-xv').textContent=x+'%';$('#bn-'+kind+'-yv').textContent=y+'%';$('#bn-'+kind+'-zv').textContent=z+'%';
        [img,vid].forEach(function(el){el.style.objectPosition=x+'% '+y+'%';el.style.transform='scale('+(Number(z)/100)+')';el.style.transformOrigin=x+'% '+y+'%'});}
      form.querySelectorAll('input[name^="'+kind+'_"]').forEach(function(el){el.oninput=function(){if(el.name===kind+'_url'&&safeUrl(el.value)){img.src=safeUrl(el.value);vid.style.display='none'}if(el.name===kind+'_video_url'&&safeUrl(el.value)){vid.src=safeUrl(el.value);vid.style.display='block'}preview()}});
      file.onchange=function(){if(file.files[0]){img.src=URL.createObjectURL(file.files[0]);vid.style.display='none'}preview()};
      vfile.onchange=function(){if(vfile.files[0]){vid.src=URL.createObjectURL(vfile.files[0]);vid.style.display='block'}preview()};
      box.onpointerdown=function(e){e.preventDefault();box.setPointerCapture(e.pointerId);var sx=e.clientX,sy=e.clientY,d=new FormData(form),x0=Number(d.get(kind+'_x')),y0=Number(d.get(kind+'_y')),r=box.getBoundingClientRect();
        box.onpointermove=function(ev){var x=Math.max(0,Math.min(100,Math.round(x0-(ev.clientX-sx)/r.width*100))),y=Math.max(0,Math.min(100,Math.round(y0-(ev.clientY-sy)/r.height*100)));form.elements[kind+'_x'].value=x;form.elements[kind+'_y'].value=y;preview()};
        box.onpointerup=box.onpointercancel=function(){box.onpointermove=null};};
      preview();
    });
    $('#bnf').onsubmit=function(e){
      e.preventDefault();var d=new FormData(e.target),m=$('#bnm'),cf=$('#bncfile').files[0],ff=$('#bnffile').files[0],cu=(d.get('committee_url')||'').toString().trim(),fu=(d.get('faculty_url')||'').toString().trim();
      var cvf=$('#bncvfile').files[0],fvf=$('#bnfvfile').files[0],df=$('#bndeanfile').files[0],cvu=(d.get('committee_video_url')||'').toString().trim(),fvu=(d.get('faculty_video_url')||'').toString().trim(),du=(d.get('dean_photo_url')||'').toString().trim();
      var bad=[cf,ff,df].filter(function(f){return f&&(!/^image\//.test(f.type||'')||f.size>PMAX())})[0];
      if(bad){m.innerHTML='<div class="msg bad">JPG/PNG photo dao, max '+PMAXT()+'.</div>';return}
      var badv=[cvf,fvf].filter(function(f){return f&&(!/^video\//.test(f.type||'')||f.size>10*1024*1024)})[0];
      if(badv){m.innerHTML='<div class="msg bad">MP4/WebM video dao, max 10MB.</div>';return}
      if([cu,fu,cvu,fvu,du].some(function(u){return u&&!safeUrl(u)})){m.innerHTML='<div class="msg bad">Photo/video URL https:// diye shuru hote hobe.</div>';return}
      m.innerHTML='<div class="msg">Saving...</div>';
      Promise.all([cf?putPhoto(cf,'banners'):Promise.resolve(cu),ff?putPhoto(ff,'banners'):Promise.resolve(fu),cvf?putMedia(cvf,'banners'):Promise.resolve(cvu),fvf?putMedia(fvf,'banners'):Promise.resolve(fvu),df?putPhoto(df,'faculty'):Promise.resolve(du)]).then(function(u){
        var next={
          committee:{url:u[0]||'',video_url:u[2]||'',x:Number(d.get('committee_x')),y:Number(d.get('committee_y')),zoom:Number(d.get('committee_zoom'))},
          faculty:{url:u[1]||'',video_url:u[3]||'',x:Number(d.get('faculty_x')),y:Number(d.get('faculty_y')),zoom:Number(d.get('faculty_zoom'))},
          dean:{name:(d.get('dean_name')||'').toString().trim(),title:(d.get('dean_title')||'').toString().trim(),photo_url:u[4]||''}
        };
        return sb.from('site_theme').upsert({key:'page_banners',value:JSON.stringify(next),updated_at:new Date().toISOString()}).then(function(x){if(x.error)throw x.error;PAGE_BANNERS=next;PAGE_BANNERS_LOADED=true;m.innerHTML='<div class="msg ok">Saved. Banner photo fit update hoyeche.</div>'});
      }).catch(function(err){var em=(err&&err.message)||String(err);if(/mime type.*not supported/i.test(em))em='Video upload support on korte Supabase SQL Editor e supabase-banner-video-v1.sql file ta ekbar run koro, tarpor abar Save koro.';m.innerHTML='<div class="msg bad">'+esc(em)+'</div>'});
    };
    $('#glf').onsubmit=function(e){
      e.preventDefault();var d=new FormData(e.target),m=$('#glm'),file=$('#glfile').files[0],url=(d.get('image_url')||'').toString().trim();
      if(!file&&!url){m.innerHTML='<div class="msg bad">Photo file ba image URL dao.</div>';return}
      if(file&&!/^image\//.test(file.type||'')){m.innerHTML='<div class="msg bad">JPG/PNG photo dao.</div>';return}
      if(file&&file.size>PMAX()){m.innerHTML='<div class="msg bad">Photo '+PMAXT()+' er besi boro.</div>';return}
      if(url&&!safeUrl(url)){m.innerHTML='<div class="msg bad">Image URL ta https:// diye shuru hote hobe.</div>';return}
      m.innerHTML='<div class="msg">Saving...</div>';
      var go=file?putPhoto(file,'gallery'):Promise.resolve(url);
      go.then(function(u){return sb.from('gallery').insert({image_url:u,caption:(d.get('caption')||'').toString().trim()||null})})
        .then(function(x){if(x.error)throw x.error;admRender()})
        .catch(function(err){m.innerHTML='<div class="msg bad">'+esc((err&&err.message)||err)+'</div>'});
    };
  });
}
function editCourse(id){CEDIT=CRSA.filter(function(c){return c.id===id})[0]||null;TAB='new';admRender()}
function delRow(tb,id){if(!confirm('Delete this permanently?'))return;if(tb==='ledger'){ledDel(id);return}sb.from(tb).delete().eq('id',id).then(function(r){if(r.error)alert(r.error.message);adminView()})}
function chTable(){
  if(!CHG.length)return '<div class="adm-card"><p class="muted" style="padding:14px">No change requests yet.</p></div>';
  return '<div class="adm-card tw"><table class="t"><tr><th>Member</th><th>Wants to change</th><th>Payment</th><th>Date</th><th>Status</th><th>Action</th></tr>'+CHG.map(function(c){var m=c.members||{};return '<tr><td><b>'+esc(m.full_name||'-')+'</b><br><span class="muted">'+esc(m.student_id||'')+' &bull; '+esc(m.phone||'')+'</span></td><td>'+esc(c.note||'')+'</td><td>'+esc(c.pay_method||'')+' '+esc(c.pay_number||'')+'<br><span class="muted">TrxID '+esc(c.trx_id||'')+' &bull; '+esc(c.pay_amount)+' tk</span></td><td>'+fmt(c.created_at)+'</td><td><span class="tag">'+esc(c.status)+'</span></td><td style="white-space:nowrap">'+(c.status==='pending'?'<button class="btn sm ok" onclick="chSet(\''+c.id+'\',\'approved\')">Approve</button> <button class="btn sm bad" onclick="chSet(\''+c.id+'\',\'rejected\')">Reject</button>':'')+'</td></tr>'}).join('')+'</table></div>'}
function chSet(id,s){var c=CHG.filter(function(x){return x.id===id})[0];if(!c)return;if(s==='approved'&&!confirm('Approve? This member can then submit the Join form one more time to change details.'))return;
  sb.from('change_requests').update({status:s}).eq('id',id).then(function(r){if(r.error){alert(r.error.message);return}
    if(s!=='approved')return;return sb.from('members').update({regen_allowed:true}).eq('id',c.member_id).then(function(x){if(x.error)alert(x.error.message)})}).then(function(){adminView()})}

function pwReqAdm(b){
  b.innerHTML='<p class="muted">Loading password requests...</p>';
  sb.rpc('admin_password_change_requests').then(function(r){
    if(r.error){b.innerHTML='<div class="msg bad">'+esc(setupErrText(r.error))+'</div>';return}
    PWREQ=r.data||[];
    var rows=PWREQ.map(function(x){
      return '<tr><td><b>'+esc(x.full_name||'-')+'</b><div class="muted">'+esc(x.position||'')+' &bull; '+esc(x.student_id||'')+' &bull; '+esc(x.member_code||'')+'</div></td>'
        +'<td>'+esc(x.pay_method||'')+' '+esc(x.pay_number||'')+'<br><span class="muted">TrxID '+esc(x.trx_id||'')+' &bull; '+esc(x.amount)+' tk</span></td>'
        +'<td>'+fmt(x.created_at)+'</td><td><span class="tag">'+esc(x.status)+'</span></td>'
        +'<td style="white-space:nowrap">'+(x.status==='pending'
          ?'<button class="btn sm ok" data-id="'+esc(x.id)+'" onclick="pwReqSet(this.dataset.id,true)">Check payment and Approve</button> <button class="btn sm bad" data-id="'+esc(x.id)+'" onclick="pwReqSet(this.dataset.id,false)">Reject</button>'
          :'')+'</td></tr>';
    }).join('');
    b.innerHTML='<div class="adm-card" style="padding:16px;margin-bottom:16px"><h3 style="margin-top:0">Executive password change payment</h3><p class="muted" style="margin:0">Payment check kore Approve korle executive member ekbar nijer password change korte parbe. Pay option OFF korte chaile <b>Portal Settings</b> theke "Executive password change: 20 tk payment required" switch OFF koro; tokhon free te password change hobe.</p></div>'
      +(PWREQ.length?'<div class="adm-card tw"><table class="t"><tr><th>Executive member</th><th>Payment</th><th>Date</th><th>Status</th><th>Action</th></tr>'+rows+'</table></div>'
        :'<div class="adm-card"><p class="muted" style="padding:14px">No password change request yet.</p></div>');
  });
}
function pwReqSet(id,approve){
  if(!confirm(approve?'Payment check korecho? Approve korle se ekbar password change korte parbe.':'Ei request reject korba?'))return;
  sb.rpc('admin_review_password_change',{p_id:id,p_approve:approve}).then(function(r){
    if(r.error){alert(setupErrText(r.error));return}
    adminView();
  });
}
function mTable(rows,act){
  if(!rows.length)return '<div class="adm-card"><p class="muted" style="padding:14px">Nothing here yet.</p></div>';
  return '<div class="adm-card tw"><table class="t"><tr><th>Photo</th><th>Name</th><th>Student ID</th><th>Batch</th><th>Type</th><th>Payment</th><th>Designation</th><th>Code</th><th>Applied</th><th>Status</th><th>Action</th></tr>'+rows.map(function(m){var i=ADM.indexOf(m),pay=m.pay_status==='verified';
   return '<tr><td>'+(m.photo_url?'<img loading="lazy" decoding="async" src="'+safeUrl(m.photo_url)+'" style="width:40px;height:40px;border-radius:8px;object-fit:cover">':'')+'</td><td><b>'+esc(m.full_name)+'</b><br><span class="muted">'+esc(m.phone||'')+'</span></td><td>'+esc(m.student_id)+'</td><td><span class="tag">'+esc(m.batch||'-')+'</span></td><td>'+esc(m.member_type||'-')+'</td><td>'+esc(m.pay_method||'-')+' <span class="muted">'+esc(m.trx_id||'')+'</span><br><span class="tag" style="'+(pay?'background:#dcf5e6;color:#0d6b3a':'background:#fde3e8;color:#9b1c33')+'">'+esc(m.pay_status||'unpaid')+'</span></td><td>'+esc(m.position||'')+(m.designation?'<br><span class="muted">asked: '+esc(m.designation)+'</span>':'')+'</td><td><b>'+esc(m.member_code||'-')+'</b></td><td>'+fmt(m.created_at)+'</td><td><span class="tag">'+esc(m.status)+'</span>'+(m.is_hidden?' <span class="tag" style="background:#fde3e8;color:#9b1c33">Hidden</span>':'')+'</td><td style="white-space:nowrap"><button class="btn sm" onclick="viewM('+i+')">View</button> '+(act?(pay?'':'<button class="btn sm ok" onclick="setPay('+i+',\'verified\')">Paid</button> ')+'<button class="btn sm ok" onclick="setSt('+i+',\'approved\')">Approve</button> <button class="btn sm bad" onclick="setSt('+i+',\'rejected\')">Reject</button> ':'')+'<button class="btn sm" onclick="toggleHidden('+i+')">'+(m.is_hidden?'Show':'Hide')+'</button> <button class="btn sm" onclick="setPos('+i+')">Position</button> <button class="btn sm" onclick="changePhoto('+i+')">Change photo</button> <button class="btn sm" onclick="fitPhoto('+i+')">Fit photo</button></td></tr>'}).join('')+'</table></div>';
}
function viewM(i){var m=ADM[i],L=function(u){u=safeUrl(u);return u?'<a target="_blank" rel="noopener" href="'+u+'">'+u+'</a>':'-'},
 R=[['Full name',esc(m.full_name)],['Student ID',esc(m.student_id)],['Batch',esc(m.batch||'-')],['Semester',esc(m.semester||'-')],['Blood group',esc(m.blood_group||'-')],['Phone',esc(m.phone||'-')],['Email',esc(m.email||'-')],['Facebook',L(m.facebook_url)],['LinkedIn',L(m.linkedin_url)],['Member type',esc(m.member_type||'-')],['Requested designation',esc(m.designation||'-')],['Position (admin)',esc(m.position||'-')],['Member code',esc(m.member_code||'-')],['Amount',esc((m.pay_amount||'-')+' tk')],['Pay method',esc(m.pay_method||'-')],['Sender number',esc(m.pay_number||'-')],['Transaction ID',esc(m.trx_id||'-')],['Payment status',esc(m.pay_status||'-')],['Status',esc(m.status)],['Applied on',esc(fmtDT(m.created_at))],['Can generate again',m.regen_allowed?'Yes (one time)':'No']],
 h=document.createElement('div');h.className='modal';h.onclick=function(e){if(e.target===h)h.remove()};
 h.innerHTML='<div class="mbox"><div style="display:flex;gap:14px;align-items:center">'+(m.photo_url?'<img loading="lazy" decoding="async" src="'+safeUrl(m.photo_url)+'" style="width:72px;height:72px;border-radius:14px;object-fit:cover">':'')+'<div><h3 style="margin:0">'+esc(m.full_name)+'</h3><span class="tag">'+esc(m.status)+'</span></div></div><dl>'+R.map(function(x){return '<dt>'+x[0]+'</dt><dd>'+x[1]+'</dd>'}).join('')+'</dl><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm ok" onclick="setPay('+i+',\'verified\');this.closest(\'.modal\').remove()">Payment verified</button><button class="btn sm ok" onclick="setSt('+i+',\'approved\');this.closest(\'.modal\').remove()">Approve</button><button class="btn sm bad" onclick="setSt('+i+',\'rejected\');this.closest(\'.modal\').remove()">Reject</button><button class="btn sm" onclick="allowRegen('+i+');this.closest(\'.modal\').remove()">Allow generate again</button><button class="btn sm" onclick="this.closest(\'.modal\').remove();editM('+i+')">Edit all details</button><button class="btn sm lt" onclick="this.closest(\'.modal\').remove()">Close</button></div></div>';
 document.body.appendChild(h)}
function toggleHidden(i){var m=ADM[i];if(!m)return;var next=!m.is_hidden;if(!confirm(next?('Hide '+m.full_name+' from public Committee/Faculty page? Details will not be deleted; use Show later to publish again.'):('Show '+m.full_name+' on public Committee/Faculty page again?')))return;sb.from('members').update({is_hidden:next}).eq('id',m.id).then(function(r){if(r.error){alert(r.error.message+' - age supabase-member-hide-v1.sql Supabase SQL Editor e ekbar run koro.');return}m.is_hidden=next;clearPubMemberCache();adminView();alert(next?m.full_name+' hidden. Public page e ar dekhabe na.':m.full_name+' published. Public page e abar dekhabe.')})}
function setPay(i,v){sb.from('members').update({pay_status:v}).eq('id',ADM[i].id).then(function(r){if(r.error)alert(r.error.message);adminView()})}
function allowRegen(i){if(!confirm('Allow '+ADM[i].full_name+' to submit / generate a new ID one more time?'))return;sb.from('members').update({regen_allowed:true}).eq('id',ADM[i].id).then(function(r){if(r.error)alert(r.error.message);adminView()})}
function exportCSV(){var cols=['full_name','student_id','batch','semester','blood_group','phone','email','facebook_url','linkedin_url','designation','member_type','position','member_code','pay_method','pay_number','trx_id','pay_amount','pay_status','status','created_at'],q=function(v){return '"'+String(v==null?'':v).replace(/"/g,'""')+'"'},csv=[cols.join(',')].concat(ADM.map(function(m){return cols.map(function(c){return q(m[c])}).join(',')})).join('\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download='sucec-members.csv';a.click()}
var EEDIT=null,NEDIT=null;
function editRow(tb,id){var rows=tb==='events'?EVS:NTS,x=rows.filter(function(r){return String(r.id)===String(id)})[0];if(!x)return;if(tb==='events'){EEDIT=x;TAB='events'}else{NEDIT=x;TAB='notices'}admRender();window.scrollTo(0,0)}
function fillForm(f,x,dates){Object.keys(x).forEach(function(k){var el=f.elements[k];if(!el)return;if(el.type==='checkbox')el.checked=x[k]!==false;else if(dates&&dates.indexOf(k)>-1&&x[k]){var d=new Date(x[k]),p2=function(n){return ('0'+n).slice(-2)};el.value=d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())+'T'+p2(d.getHours())+':'+p2(d.getMinutes())}else el.value=x[k]==null?'':x[k]})}
function eventAdm(b){
  b.innerHTML='<form class="f" id="ef" style="max-width:720px;margin-bottom:22px"><span class="tag">ADD EVENT</span><h3 style="font-size:20px;margin:8px 0 2px">Add event</h3><p class="muted" style="margin:0">Publish korlei website er Events section e show korbe.</p><label>Title *</label><input name="title" required><label>Category</label><input name="category" value="Workshop"><label>Date</label><input name="event_date" type="datetime-local"><label>Ends at (optional)</label><input name="end_date" type="datetime-local"><label>Registration deadline (optional)</label><input name="reg_deadline" type="datetime-local"><label>Venue</label><input name="venue"><label>Event poster / cover image URL</label><input name="cover_url"><label>Registration link</label><input name="registration_url"><h3 style="margin:18px 0 2px">Registration criteria</h3><p class="muted" style="margin:0">Registration form chaile ON rakho. Fee/team/promo Google Sheet thekeo control hobe (Promo tab).</p><label><input type="checkbox" name="reg_enabled" checked> Registration form ON</label><label>Registration type</label><select name="reg_type"><option value="both">Solo or Team (participant choice)</option><option value="team">Team only</option><option value="individual">Solo only</option></select><label>Team min members</label><input name="team_min" type="number" min="1" max="5" value="1"><label>Team max members</label><input name="team_max" type="number" min="1" max="5" value="3"><label>Registration fee (Tk)</label><input name="reg_fee" type="number" min="0" value="0"><label>Fee mode</label><select name="fee_mode"><option value="team">Per team</option><option value="member">Per member</option></select><label>Seat limit (team/participant, blank = unlimited)</label><input name="seats" type="number" min="0"><label>Prize pool (e.g. 50,000 BDT)</label><input name="prize"><label>Contact information</label><input name="contact" placeholder="017XXXXXXXX, 016XXXXXXXX"><label>Rule Book URL (PDF/Drive link)</label><input name="rule_book_url" type="url" placeholder="https://..."><label>Report Template URL (Drive/Doc link)</label><input name="report_template_url" type="url" placeholder="https://..."><label>Facebook Event Page URL (optional)</label><input name="fb_event_url" type="url" placeholder="https://www.facebook.com/events/..."><label>Institute restriction</label><select name="institute_mode"><option value="any">Any institute</option><option value="list">Only listed institutes</option></select><label>Allowed institutes (comma diye, list mode hole)</label><input name="institute_list" placeholder="DUET, BUBT, IUBAT, DIU, Sonargaon University"><label><input type="checkbox" name="reg_id_photo" checked> Student ID photo upload</label><label><input type="checkbox" name="reg_tshirt" checked> T-shirt size</label><label><input type="checkbox" name="reg_referral" checked> Referral code field</label><label><input type="checkbox" name="reg_promo" checked> Promo / coupon code field</label><label>Description</label><textarea name="description"></textarea><button class="btn sm" style="margin-top:12px">Publish event</button><div id="efm"></div></form>'+lTable(EVS,'events');
  if(EEDIT){fillForm($('#ef'),EEDIT,['event_date','end_date','reg_deadline']);$('#ef').querySelector('h3').textContent='Edit event';$('#ef').querySelector('button').textContent='Save changes'}
  $('#ef').onsubmit=function(e){e.preventDefault();submitEventForm(e.target,$('#efm'),function(){TAB='events';adminView()})};
}

/* GitHub version: Admin Panel News (Option A). Needs supabase-club-news-v1.sql run once. */
var NWEDIT=null;
function newsAdm(b){
  b.innerHTML='<form class="f" id="nwf" style="max-width:720px;margin-bottom:22px"><span class="tag">ADD NEWS</span><h3 style="font-size:20px;margin:8px 0 2px">Add news</h3><p class="muted" style="margin:0">Publish korlei website er Latest news section e dekhabe.</p><label>Title *</label><input name="title" required><label>Details</label><textarea name="body"></textarea><label>Image / photo URL (optional)</label><input name="image_url" type="url" placeholder="https://..."><label>Link URL (optional)</label><input name="link_url" type="url" placeholder="https://..."><button class="btn sm" style="margin-top:12px">Publish news</button><div id="nwm"></div></form><div id="nwl"><p class="muted">Loading...</p></div>';
  if(NWEDIT&&$('#nwf')){fillForm($('#nwf'),NWEDIT,[]);$('#nwf').querySelector('h3').textContent='Edit news';$('#nwf').querySelector('button').textContent='Save changes'}
  $('#nwf').onsubmit=function(e){
    e.preventDefault();var f=e.target,d={title:f.title.value.trim(),body:f.body.value.trim(),image_url:f.image_url.value.trim()||null,link_url:f.link_url.value.trim()||null};
    var q=NWEDIT?sb.from('club_news').update(d).eq('id',NWEDIT.id):sb.from('club_news').insert(d);
    q.then(function(r){
      if(r.error){$('#nwm').innerHTML='<div class="msg bad">'+esc(r.error.message)+' — check that supabase-club-news-v1.sql has been run.</div>';return}
      NWEDIT=null;newsAdm(b);
    });
  };
  sb.from('club_news').select('*').order('created_at',{ascending:false}).limit(100).then(function(r){
    var el=$('#nwl');if(!el)return;
    if(r.error){el.innerHTML='<div class="msg bad">'+esc(r.error.message)+' — age supabase-club-news-v1.sql Supabase SQL Editor e ekbar run koro.</div>';return}
    var rows=r.data||[];
    el.innerHTML=rows.length?'<div class="adm-card tw"><table class="t"><tr><th>Title</th><th>Date</th><th>Status</th><th>Action</th></tr>'+rows.map(function(x){
      return '<tr><td><b>'+esc(x.title)+'</b></td><td class="muted">'+fmt(x.created_at)+'</td><td><span class="tag">'+(x.is_published?'Published':'Hidden')+'</span></td><td style="white-space:nowrap"><button class="btn sm" onclick="nwToggle(\''+x.id+'\','+(x.is_published?'true':'false')+')">'+(x.is_published?'Hide':'Show')+'</button> <button class="btn sm" onclick="nwEdit(\''+x.id+'\')">Edit</button> <button class="btn sm bad" onclick="nwDel(\''+x.id+'\')">Delete</button></td></tr>';
    }).join('')+'</table></div>':'<div class="adm-card"><p class="muted" style="padding:14px">No news yet. Uporer form theke add koro.</p></div>';
    window.__nwRows=rows;
  });
}
function nwToggle(id,v){sb.from('club_news').update({is_published:!v}).eq('id',id).then(function(r){if(r.error)alert(r.error.message);newsAdm($('#adm-body'))})}
function nwEdit(id){NWEDIT=(window.__nwRows||[]).filter(function(x){return String(x.id)===String(id)})[0]||null;newsAdm($('#adm-body'));window.scrollTo(0,0)}
function nwDel(id){if(!confirm('Delete this news permanently?'))return;sb.from('club_news').delete().eq('id',id).then(function(r){if(r.error)alert(r.error.message);newsAdm($('#adm-body'))})}
function noticeAdm(b){
  b.innerHTML='<form class="f" id="nf" style="max-width:720px;margin-bottom:22px"><span class="tag">ADD NOTICE</span><h3 style="font-size:20px;margin:8px 0 2px">Add notice</h3><p class="muted" style="margin:0">Website e dekhate "Show on the website" tick rakho.</p><label>Title *</label><input name="title" required><label>Details</label><textarea name="body"></textarea><label>Link URL (optional, headline click korle new tab e khulbe)</label><input name="link_url" type="url" placeholder="https://..."><label>Image / photo URL (optional)</label><input name="image_url" type="url" placeholder="https://..."><label>Send to</label><select name="aud"><option value="all"'+ntfSelected('all')+'>Everyone</option><option value="committee"'+ntfSelected('committee')+'>Executive committee only</option></select><div class="ntf"><label><input type="checkbox" name="c_web"'+ntfChk('web')+'> Show on the website</label><label><input type="checkbox" name="c_tg"'+ntfChk('telegram')+'> Telegram</label><label><input type="checkbox" name="c_em"'+ntfChk('email')+'> Email</label><label><input type="checkbox" name="c_cl"'+ntfChk('classroom')+'> Google Classroom (committee only)</label></div><button class="btn sm" style="margin-top:12px">Publish notice</button></form>'+lTable(NTS,'notices');
  if(NEDIT&&$('#nf')){fillForm($('#nf'),NEDIT,[]);$('#nf').querySelector('h3').textContent='Edit notice';$('#nf').querySelector('button').textContent='Save changes'}
  $('#nf').onsubmit=ntfSubmit;
}
function lTable(rows,tb){
  if(!rows.length)return '<div class="adm-card"><p class="muted" style="padding:14px">Nothing here yet. Uporer form theke add koro.</p></div>';
  return '<div class="adm-card tw"><table class="t" data-sort="'+tb+'"><tr><th>Title</th><th>Info</th><th>Status</th><th>Action</th></tr>'+rows.map(function(x){return '<tr data-id="'+x.id+'"><td><b>'+esc(x.title)+'</b></td><td class="muted">'+(tb==='events'?esc(x.category||'')+' &bull; '+fmtDT(x.event_date):fmt(x.created_at))+'</td><td><span class="tag">'+(x.is_published?'Published':'Hidden')+'</span></td><td><button class="btn sm" onclick="togglePub(\''+tb+'\',\''+x.id+'\','+(x.is_published?'true':'false')+')">'+(x.is_published?'Hide':'Show')+'</button>'+(tb==='events'?' <button class="btn sm" onclick="setDate(\''+x.id+'\')">Date</button>':'')+' <button class="btn sm" onclick="editRow(\''+tb+'\',\''+x.id+'\')">Edit</button> <button class="btn sm bad" onclick="delRow(\''+tb+'\',\''+x.id+'\')">Delete</button></td></tr>'}).join('')+'</table></div>';
}
function togglePub(tb,id,v){sb.from(tb).update({is_published:!v}).eq('id',id).then(function(r){if(r.error)alert(r.error.message);adminView()})}

function setDate(id){var v=prompt('New date & time (YYYY-MM-DD HH:MM, 24-hour). Example: 2026-12-20 15:30','');if(!v)return;var d=new Date(v.replace(' ','T'));if(isNaN(d)){alert('Wrong format. Use YYYY-MM-DD HH:MM');return}sb.from('events').update({event_date:d.toISOString()}).eq('id',id).then(function(r){if(r.error)alert(r.error.message);adminView()})}
function desRank(d){var L=CFG.DESIGNATIONS||[],best=100;String(d||'').split(/\s*[,&\/]\s*|\s+and\s+/i).forEach(function(p){var ix=L.indexOf(p.trim());if(ix>0)best=Math.min(best,L.length-ix)});return best}
function setSt(i,s){var m=ADM[i];if(s==='approved'&&m.pay_status!=='verified'&&!confirm('Payment is NOT marked verified yet. Approve anyway?'))return;var u={status:s};
  if(s==='approved'){var rk=desRank(m.designation);if(rk<100&&(!m.position_rank||m.position_rank>=100)){u.position=m.designation;u.position_rank=rk}}
  sb.from('members').update(u).eq('id',m.id).then(function(r){if(r.error)alert(r.error.message);adminView()})}
function setPos(i){var m=ADM[i],F=admFld,EPH=null;
  openModal('<form class="f" id="pf"><h3 style="margin:0 0 4px">Committee profile</h3><p class="muted" style="margin:0 0 6px">'+esc(m.full_name)+' &bull; '+esc(m.student_id)+'</p>'
   +'<label>Position(s) - pick one or more</label>'+chipsHtml('position',m.position||m.designation||'')
   +'<label>Order on page (1 = first ... 100 = not on committee)</label><input name="position_rank" type="number" value="'+(m.position_rank||100)+'">'
   +'<label>Committee session (e.g. 2026-27)</label><input name="committee_year" value="'+esc(m.committee_year||'')+'">'
   +'<label>Short bio / message (shown on committee page)</label><textarea name="bio" rows="3" maxlength="300">'+esc(m.bio||'')+'</textarea>'
   +'<label>Facebook link</label><input name="facebook_url" type="url" value="'+esc(m.facebook_url||'')+'">'
   +'<label>LinkedIn link</label><input name="linkedin_url" type="url" value="'+esc(m.linkedin_url||'')+'">'
   +'<label>New photo (optional, max '+PMAXT()+'; then drag to fit)</label><input name="photo" type="file" accept="image/png,image/jpeg,image/webp">'
   +'<label style="display:flex;gap:8px;align-items:center;margin-top:10px"><input type="checkbox" name="show" '+(m.show_in_committee===false?'':'checked')+' style="width:auto"> Show on public committee page</label>'
   +'<button class="btn" style="margin-top:12px">Save profile</button> <button type="button" class="btn lt" onclick="closeModal()">Cancel</button><div id="pfm"></div></form>');
  var pin=$('#pf').querySelector('input[name=photo]');pin.onchange=function(){var fl=pin.files[0];EPH=null;if(!fl)return;
    if(!/^image\//.test(fl.type||'')){pin.value='';$('#pfm').innerHTML='<div class="msg bad">Please choose an image (JPG or PNG).</div>';return}
    if(fl.size>PMAX()){pin.value='';$('#pfm').innerHTML='<div class="msg bad">Photo is over '+PMAXT()+'.</div>';return}
    $('#pfm').innerHTML='';framePhoto(fl).then(function(r){if(!r){pin.value='';return}EPH=r}).catch(function(er){pin.value='';$('#pfm').innerHTML='<div class="msg bad">'+esc((er&&er.message)||er)+'</div>'})};
  $('#pf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),file=d.get('photo'),msg=$('#pfm');
    var u={position:(d.get('position')||'').trim()||'General Member',position_rank:parseInt(d.get('position_rank'),10)||100,committee_year:(d.get('committee_year')||'').trim()||null,bio:(d.get('bio')||'').trim()||null,facebook_url:(d.get('facebook_url')||'').trim()||null,linkedin_url:(d.get('linkedin_url')||'').trim()||null,show_in_committee:!!d.get('show')};
    var go=function(){sb.from('members').update(u).eq('id',m.id).then(function(r){if(r.error){msg.innerHTML='<div class="msg bad">'+esc(r.error.message)+' (run supabase-v2.sql once)</div>';return}closeModal();adminView()})};
    msg.innerHTML='<div class="msg">Saving...</div>';
    if(EPH){putPhoto(EPH,'admin').then(function(url){u.photo_url=url;go()}).catch(function(er){msg.innerHTML='<div class="msg bad">'+esc((er&&er.message)||er)+'</div>'})}
    else go()}}

/* ================= v3 additions: passwords, teacher marks attendance, Google Sheet finance ================= */
ICO.key='<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>';
PNAV.student=PNAV.student.filter(function(x){return x[0]!=='tasks'}).map(function(x){return x[0]==='_card'?['_card','ID Card','user']:x});
PNAV.teacher.splice(PNAV.teacher.length-2,0,['_card','ID Card','user']);
PTTL.pw='Change Password';

/* same email, separate password per panel: student -> name+student@mail, teacher -> name+teacher@mail (same inbox) */
function roleEmail(role,e){if(!CFG.ROLE_ALIAS||role==='admin'||!e||e.indexOf('@')<1)return e;var p=e.split('@'),l=p[0];if(l.indexOf('+')>-1)return e;return l+'+'+role+'@'+p.slice(1).join('@')}
function roleLogin(role,e,pw){return signOutLocal().then(function(){return sb.auth.signInWithPassword({email:roleEmail(role,e),password:pw})}).then(function(x){if(x.error&&roleEmail(role,e)!==e)return sb.auth.signInWithPassword({email:e,password:pw});return x})}
function pwChangeView(b,who){
  b.innerHTML='<form class="f" id="pwf" style="max-width:460px"><span class="tag">SECURITY</span><h3 style="font-size:20px;margin:8px 0 2px">Change my password</h3><p class="muted" style="margin:0">This password belongs only to your '+esc(who)+' login. Other panels have their own separate passwords.</p><label>New password (min 8)</label><input name="p1" type="password" minlength="8" required autocomplete="new-password"><label>Repeat new password</label><input name="p2" type="password" minlength="8" required autocomplete="new-password"><button class="btn sm" style="margin-top:12px">Save password</button><div id="pwm"></div></form>';
  $('#pwf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),m=$('#pwm');
    if(d.get('p1')!==d.get('p2')){m.innerHTML='<div class="msg bad">The two passwords are not the same.</div>';return}
    sb.auth.updateUser({password:d.get('p1')}).then(function(r){m.innerHTML=r.error?'<div class="msg bad">'+esc(r.error.message)+'</div>':'<div class="msg ok">Password changed.</div>';if(!r.error)e.target.reset()})};
}
function pwForgot(role){
  var em=prompt('Type the email of your '+role+' login. A reset link will be sent.');if(!em)return;
  var em0=em.trim();if(role!=='admin')sb.auth.resetPasswordForEmail(roleEmail(role,em0),{redirectTo:location.origin+'/'});sb.auth.resetPasswordForEmail(em0,{redirectTo:location.origin+'/'}).then(function(r){alert(r.error?r.error.message:'If this email has a login, a reset link was sent. Open the link on this device.')});
}
if(sb){sb.auth.onAuthStateChange(function(ev){if(ev==='PASSWORD_RECOVERY'){setTimeout(function(){
  Promise.resolve(sb.rpc('my_password_change_state')).catch(function(){return {error:{message:'state unavailable'}}}).then(function(st){
    var d=st&&st.data,req=d&&d.request;
    if(d&&d.is_executive&&d.pay_required&&!(req&&req.status==='approved')){
      openModal('<h3 style="margin:0 0 8px">Password change payment lagbe</h3><p class="muted">Executive member der password change korte 20 tk pay kore admin approval nite hobe. Login kore My Profile &gt; Change my password theke payment request pathao.</p><button class="btn sm" id="rpclose">Bujhlam</button>');
      $('#rpclose').onclick=function(){closeModal();sb.auth.signOut().then(function(){location.hash='#member';route()})};
      return;
    }
    openModal('<h3 style="margin:0 0 8px">Set a new password</h3><form id="rpf"><label>New password (min 10, letters and numbers)</label><input name="p" type="password" minlength="10" required autocomplete="new-password"><button class="btn sm" style="margin-top:12px">Save</button><div id="rpm"></div></form>');
    $('#rpf').onsubmit=function(e){e.preventDefault();var p=new FormData(e.target).get('p');
      if(typeof strongPw==='function'&&!strongPw(p)){$('#rpm').innerHTML='<div class="msg bad">Use at least 10 characters with letters and numbers.</div>';return}
      sb.auth.updateUser({password:p}).then(function(r){
        if(r.error){$('#rpm').innerHTML='<div class="msg bad">'+esc(r.error.message)+'</div>';return}
        var done=function(){closeModal();alert('Password changed. Please login.');sb.auth.signOut().then(function(){location.hash='#home';route()})};
        if(req&&req.status==='approved')sb.rpc('consume_exec_password_change').then(done,done);
        else done();
      })};
  });
},300)}})}

/* attendance: students only SEE; teacher / admin mark */
function pvAttendance(b){
  if(PROLE==='student'){
    b.innerHTML='<form class="f" id="alf" style="max-width:460px"><span class="tag">MY ATTENDANCE</span><p class="muted" style="margin:6px 0 0">Type your Student ID and the phone number the club has for you. Only your teacher or the admin can mark attendance.</p><label>Student ID</label><input name="s" required><label>Phone</label><input name="ph" type="tel" required><button class="btn sm" style="margin-top:12px">Show my attendance</button></form><div id="alr" style="margin-top:16px"></div>';
    $('#alf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target);sb.rpc('attendance_lookup',{p_student:d.get('s').trim(),p_phone:d.get('ph').trim()}).then(function(r){if(r.error){$('#alr').innerHTML='<div class="msg bad">'+esc(perr(r.error))+'</div>';return}var x=r.data;$('#alr').innerHTML='<h3 style="margin:0 0 8px">'+esc(x.name)+'</h3><div class="adm-card tw"><table class="t"><tr><th>Date</th><th>Session</th><th>Status</th></tr>'+((x.rows||[]).map(function(y){return '<tr><td>'+fmt(y.date)+'</td><td><b>'+esc(y.title)+'</b></td><td><span class="tag">'+esc(y.status||'not marked')+'</span></td></tr>'}).join('')||'<tr><td colspan="3" class="muted">No session yet.</td></tr>')+'</table></div>'})};
    return}
  sb.rpc('attendance_report',{p_session:PATT}).then(function(r){if(r.error){pErrBox(b,r.error);return}
    var d=r.data,S=d.sessions||[];
    b.innerHTML='<div class="adm-card tw">'+(S.length?'<table class="t"><tr><th>Date</th><th>Session</th><th>Present</th><th>Absent</th><th>Leave</th><th></th></tr>'+S.map(function(x){return '<tr'+(x.id===PATT?' style="background:#f6f1ff"':'')+'><td>'+fmt(x.date)+'</td><td><b>'+esc(x.title)+'</b> '+(x.is_open?'<span class="tag">open</span>':'')+'</td><td>'+x.present+'</td><td>'+x.absent+'</td><td>'+x.leave+'</td><td><button class="btn sm lt" data-id="'+x.id+'" onclick="PATT=this.dataset.id;portalRender()">Mark / view names</button></td></tr>'}).join('')+'</table>':'<p class="muted" style="padding:14px">No attendance session yet. The admin creates sessions.</p>')+'</div>'
    +(PATT?'<h3 style="margin:20px 0 8px">Student-wise (you can mark)</h3><div class="adm-card tw"><table class="t"><tr><th>Name</th><th>Student ID</th><th>Batch</th><th>Status</th><th>Mark</th></tr>'+(d.rows||[]).map(function(x){return '<tr><td><b>'+esc(x.full_name)+'</b></td><td>'+esc(x.student_id)+'</td><td>'+esc(x.batch||'')+'</td><td><span class="tag">'+esc(x.status||'not given')+'</span></td><td>'+['present','absent','leave'].map(function(v){return '<button class="btn sm'+(x.status===v?'':' lt')+'" data-m="'+x.member_id+'" data-v="'+v+'" onclick="tMark(this)">'+v+'</button>'}).join(' ')+'</td></tr>'}).join('')+'</table></div>':'')})
}
function tMark(el){sb.rpc('teacher_mark_student',{p_session:PATT,p_member:el.dataset.m,p_status:el.dataset.v}).then(function(r){if(r.error)alert(perr(r.error));portalRender()})}

/* finance: Google Sheet storage / backup (Apps Script web app, checked with the Supabase login) */
var SH_ERR='';
function sheetOn(){return !!(CFG.SHEET_URL&&String(CFG.SHEET_URL).indexOf('http')===0)}
function sheetOnly(){return sheetOn()&&CFG.FIN_STORE==='sheet'}
function shCall(action,data){
  return sb.auth.getSession().then(function(s){var t=(s.data&&s.data.session)?s.data.session.access_token:'';
    return fetch(CFG.SHEET_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:action,token:t,data:data||{}})}).then(function(r){return r.json()})})}
function ledAdd(row,cb){
  if(sheetOnly()){shCall('add',row).then(function(x){cb(x&&x.ok?'':((x&&x.error)||'Sheet error'))}).catch(function(e){cb(String(e))});return}
  sb.from('ledger').insert(row).select().then(function(r){if(r.error){cb(r.error.message);return}
    if(sheetOn()&&r.data&&r.data[0]){shCall('add',Object.assign({},row,{id:r.data[0].id})).catch(function(){})}
    cb('')})}
function ledDel(id){
  var after=function(){adminView()};
  if(sheetOnly()){shCall('delete',{id:id}).then(after).catch(after);return}
  if(sheetOn())shCall('delete',{id:id}).catch(function(){});
  sb.from('ledger').delete().eq('id',id).then(function(r){if(r.error)alert(r.error.message);after()})}
function shSync(){
  var pay=ADM.filter(function(m){return m.pay_status==='verified'&&Number(m.pay_amount)>0}).map(function(m){return {date:String(m.created_at).slice(0,10),name:m.full_name,student_id:m.student_id,method:m.pay_method||'',amount:Number(m.pay_amount),status:'verified',kind:'fee',trx_id:m.trx_id||''}})
   .concat(CHG.filter(function(c){return c.status==='approved'}).map(function(c){return {date:String(c.created_at).slice(0,10),name:(c.members&&c.members.full_name)||'',student_id:(c.members&&c.members.student_id)||'',method:c.pay_method||'',amount:Number(c.pay_amount)||0,status:'verified',kind:'change',trx_id:c.trx_id||''}}));
  var led=sheetOnly()?null:LEDG.map(function(x){return {id:x.id,entry_date:String(x.entry_date).slice(0,10),kind:x.kind,title:x.title,category:x.category||'',amount:Number(x.amount),note:x.note||''}});
  shCall('sync',{ledger:led,payments:pay}).then(function(x){alert(x&&x.ok?'Backup done. Ledger rows: '+x.ledger+', payment rows: '+x.payments:((x&&x.error)||'Backup failed'))}).catch(function(e){alert('Backup failed: '+e)})}
function shBanner(){
  if(!sheetOn())return '<div class="msg" style="margin-bottom:14px">Google Sheet backup is OFF. Paste your Apps Script link in <b>SHEET_URL</b> (theme XML) to keep every entry in a Google Sheet too.</div>';
  return '<div class="msg ok" style="margin-bottom:14px">Storage: <b>'+(sheetOnly()?'Google Sheet only':'Supabase + Google Sheet backup')+'</b>'+(SH_ERR?' &bull; <span style="color:#b3261e">'+esc(SH_ERR)+'</span>':'')+' <button type="button" class="btn sm lt" style="margin-left:10px" onclick="shSync()">Backup everything to Sheet now</button></div>'}
function pFin(){
  if(!sheetOnly())return sb.rpc('portal_finance');
  return shCall('teacher_summary').then(function(x){return x&&x.ok?{data:x.data}:{error:{message:(x&&x.error)||'Google Sheet not reachable'}}}).catch(function(e){return {error:{message:String(e)}}})}

/* ===== v4: shared panel logins, merged notices, ID card gate, poster icons ===== */
function strip_(h){return String(h||'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim()}
function blogNotices(){return blogJson('notice',20).then(function(j){return ((j.feed&&j.feed.entry)||[]).map(function(e){var lk=(e.link||[]).filter(function(l){return l.rel==='alternate'})[0];return {id:'b'+e.id.$t,title:e.title.$t,body:strip_((e.content&&e.content.$t)||'').slice(0,600),author:'Blog post',created_at:e.published.$t,mine:false,link_url:lk?lk.href:'',image_url:e.media$thumbnail?e.media$thumbnail.url.replace(/\/s72-c\//,'/s640/'):''}})}).catch(function(){return []})}
function allNotices(){return Promise.all([sb.rpc('portal_notices_list'),blogNotices()]).then(function(r){if(r[0].error)throw r[0].error;return (r[0].data||[]).concat(r[1]).sort(function(a,b){return new Date(b.created_at)-new Date(a.created_at)})})}
function pNot(){return allNotices().then(function(L){return {data:L}}).catch(function(e){return {error:e}})}
function themeChoice(saved,systemDark){return (saved==='dark'||saved==='light')?saved:(systemDark?'dark':'light')}
function applyTheme(mode,save){
  var next=mode==='dark'?'dark':'light';
  document.documentElement.dataset.theme=next;
  if(save){try{localStorage.setItem('sucec-theme',next)}catch(e){}}
  var b=document.getElementById('theme-toggle');
  if(b){b.setAttribute('aria-pressed',next==='dark'?'true':'false');b.setAttribute('aria-label',next==='dark'?'Switch to day mode':'Switch to night mode');b.title=next==='dark'?'Day mode':'Night mode';b.innerHTML=themeIcon(next);}
  return next;
}
function toggleTheme(){return applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',true)}
function placePanelThemeToggle(){ensureThemeToggle();var slot=document.querySelector('.adm-theme-slot'),b=document.getElementById('theme-toggle');if(slot&&b)slot.appendChild(b)} function ensureThemeToggle(){
  if(document.getElementById('theme-toggle')){applyTheme(document.documentElement.dataset.theme||'light',false);return}
  var b=document.createElement('button');b.type='button';b.id='theme-toggle';b.className='theme-toggle';b.onclick=toggleTheme;document.body.appendChild(b);
  var saved=null;try{saved=localStorage.getItem('sucec-theme')}catch(e){}
  applyTheme(themeChoice(saved,window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches),false);
}

function themeIcon(mode){
  return mode==='dark'
    ? '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z"/></svg>';
}
/* ===== v40: working panel search (admin + member/student/teacher) ===== */
var PANEL_SEARCH_RESULTS=[],PANEL_SEARCH_ACTIVE=0,PANEL_SEARCH_TIMER=null;
var PORTAL_SEARCH_CACHE={notices:null,events:null,courses:null,loading:false};
function panelSearchNorm(v){return String(v==null?'':v).toLowerCase().replace(/\s+/g,' ').trim()}
function panelSearchScore(item,q){
  q=panelSearchNorm(q);if(!q)return -1;
  var title=panelSearchNorm(item.title),hay=panelSearchNorm((item.title||'')+' '+(item.sub||'')+' '+(item.keywords||''));
  var words=q.split(' '),score=0;
  for(var i=0;i<words.length;i++){if(hay.indexOf(words[i])<0)return -1;score+=title.indexOf(words[i])===0?30:(title.indexOf(words[i])>-1?18:6)}
  if(title===q)score+=60;else if(title.indexOf(q)===0)score+=35;else if(title.indexOf(q)>-1)score+=20;
  return score;
}
function panelSearchFilter(items,q,limit){
  return (items||[]).map(function(x){return {item:x,score:panelSearchScore(x,q)}})
    .filter(function(x){return x.score>=0})
    .sort(function(a,b){return b.score-a.score||String(a.item.title).localeCompare(String(b.item.title))})
    .slice(0,limit||12).map(function(x){return x.item});
}
function adminSearchItems(){
  var items=[];
  NAVG.forEach(function(g){g[1].forEach(function(x){if(x[0]==='_out')return;
    items.push({kind:'Section',title:x[1],sub:g[0].toLowerCase(),keywords:(TTL[x[0]]||'')+' '+x[0],tab:x[0],needle:x[1]});});});
  (ADM||[]).forEach(function(m){items.push({kind:'Member',title:m.full_name||'Member',
    sub:[m.student_id,m.position||m.member_type,m.status].filter(Boolean).join(' - '),
    keywords:[m.student_id,m.member_code,m.position,m.member_type,m.phone,m.email,m.batch,m.status].join(' '),
    tab:m.status==='pending'?'pending':'members',query:String(m.student_id||m.member_code||m.full_name||'').toLowerCase(),needle:m.full_name});});
  (EVS||[]).forEach(function(e){items.push({kind:'Event',title:e.title||'Event',
    sub:[e.category,e.venue,e.event_date?fmtDT(e.event_date):''].filter(Boolean).join(' - '),
    keywords:[e.category,e.venue,e.description].join(' '),tab:'events',needle:e.title});});
  (NTS||[]).forEach(function(n){items.push({kind:'Notice',title:n.title||'Notice',
    sub:[n.audience,n.created_at?fmt(n.created_at):''].filter(Boolean).join(' - '),
    keywords:[n.body,n.audience].join(' '),tab:'notices',needle:n.title});});
  (CRSA||[]).forEach(function(c){items.push({kind:'Course',title:c.title||'Course',
    sub:c.category||'',keywords:[c.category,c.description].join(' '),tab:'courses',needle:c.title});});
  return items;
}
function portalNavItems(){
  if(PROLE==='member'){var P=(PME&&PME.perms)||[];
    return MP_NAV.filter(function(x){return !x[3]||P.indexOf(x[3])>-1}).concat([['_site','Public Site','globe']]);}
  return (PNAV[PROLE]||[]).filter(function(x){return fOn(x[3])});
}
function portalSearchItems(){
  var items=portalNavItems().filter(function(x){return x[0]!=='_out'}).map(function(x){
    return {kind:'Section',title:x[1],sub:'Panel section',keywords:x[0],tab:x[0],needle:x[1]};});
  (PORTAL_SEARCH_CACHE.notices||[]).forEach(function(n){items.push({kind:'Notice',title:n.title||'Notice',
    sub:n.created_at?fmt(n.created_at):'',keywords:n.body||'',tab:'notices',needle:n.title});});
  (PORTAL_SEARCH_CACHE.events||[]).forEach(function(e){items.push({kind:'Event',title:e.title||'Event',
    sub:[e.category,e.venue,e.event_date?fmtDT(e.event_date):''].filter(Boolean).join(' - '),
    keywords:[e.category,e.venue,e.description].join(' '),tab:'events',needle:e.title});});
  (PORTAL_SEARCH_CACHE.courses||[]).forEach(function(c){items.push({kind:'Resource',title:c.title||'Resource',
    sub:c.category||'',keywords:[c.category,c.description].join(' '),tab:'res',needle:c.title});});
  return items;
}
function loadPortalSearchData(done){
  if(PORTAL_SEARCH_CACHE.loading)return;
  var tabs={};portalNavItems().forEach(function(x){tabs[x[0]]=1});
  var jobs=[];
  function job(key,tab,fn){if(!tabs[tab]||PORTAL_SEARCH_CACHE[key]!==null)return;
    jobs.push(Promise.resolve().then(fn).then(function(r){PORTAL_SEARCH_CACHE[key]=(r&&r.data)||[]})
      .catch(function(){PORTAL_SEARCH_CACHE[key]=[]}));}
  job('notices','notices',function(){return pNot()});
  job('events','events',function(){return PROLE==='member'?sb.rpc('me_events')
    :sb.from('events').select('*').eq('is_published',true).order('sort_order').order('event_date',{ascending:false}).limit(40)});
  job('courses','res',function(){return sb.rpc('portal_courses')});
  if(!jobs.length)return;
  PORTAL_SEARCH_CACHE.loading=true;
  Promise.all(jobs).then(function(){PORTAL_SEARCH_CACHE.loading=false;if(done)done()});
}
function highlightPanelText(needle){
  needle=panelSearchNorm(needle);if(!needle)return false;
  var body=document.getElementById('adm-body');if(!body)return false;
  var els=Array.prototype.slice.call(body.querySelectorAll('tr,.card,.adm-card,.adm-todo,h3,b,td'));
  var hits=els.filter(function(el){return panelSearchNorm(el.textContent).indexOf(needle)>-1})
    .sort(function(a,b){return a.textContent.length-b.textContent.length});
  if(!hits.length)return false;
  var el=hits[0];el.classList.add('panel-search-hit');
  el.scrollIntoView({behavior:'smooth',block:'center'});
  setTimeout(function(){el.classList.remove('panel-search-hit')},2600);
  return true;
}
function bindPanelSearch(mode){
  var input=document.getElementById('adm-ms'),box=document.getElementById('adm-sres'),clear=document.getElementById('adm-msc');
  if(!input||!box)return;
  function close(){box.hidden=true;box.innerHTML='';PANEL_SEARCH_RESULTS=[];PANEL_SEARCH_ACTIVE=0}
  function clearAll(){input.value='';if(clear)clear.hidden=true;close();input.focus()}
  function render(){
    var q=input.value.trim();
    if(clear)clear.hidden=!q;
    if(!q){close();return}
    if(mode==='portal')loadPortalSearchData(render);
    var items=mode==='admin'?adminSearchItems():portalSearchItems();
    PANEL_SEARCH_RESULTS=panelSearchFilter(items,q,12);
    PANEL_SEARCH_ACTIVE=0;
    var loading=(mode==='admin'&&!ADM_READY)||PORTAL_SEARCH_CACHE.loading;
    box.innerHTML=PANEL_SEARCH_RESULTS.length?PANEL_SEARCH_RESULTS.map(function(x,i){
      return '<button type="button" role="option" class="panel-search-item'+(i===0?' active':'')+'" data-i="'+i+'">'
        +'<span class="panel-search-kind">'+esc(x.kind)+'</span><b>'+esc(x.title)+'</b>'
        +(x.sub?'<small>'+esc(x.sub)+'</small>':'')+'</button>';}).join('')
      :'<div class="panel-search-empty">'+(loading?'Searching...':'No results for "'+esc(q)+'".')+'</div>';
    box.hidden=false;
    box.querySelectorAll('.panel-search-item').forEach(function(el){
      el.onclick=function(){openPanelSearchResult(mode,PANEL_SEARCH_RESULTS[Number(el.getAttribute('data-i'))],input,close)};});
  }
  input.oninput=function(){clearTimeout(PANEL_SEARCH_TIMER);PANEL_SEARCH_TIMER=setTimeout(render,120)};
  input.onfocus=function(){if(input.value.trim())render()};
  input.onkeydown=function(e){
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();clearAll();return}
    if(e.key==='Enter'){e.preventDefault();if(PANEL_SEARCH_RESULTS.length)
      openPanelSearchResult(mode,PANEL_SEARCH_RESULTS[PANEL_SEARCH_ACTIVE]||PANEL_SEARCH_RESULTS[0],input,close);return}
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!PANEL_SEARCH_RESULTS.length)return;
      PANEL_SEARCH_ACTIVE=(PANEL_SEARCH_ACTIVE+(e.key==='ArrowDown'?1:-1)+PANEL_SEARCH_RESULTS.length)%PANEL_SEARCH_RESULTS.length;
      box.querySelectorAll('.panel-search-item').forEach(function(el,i){el.classList.toggle('active',i===PANEL_SEARCH_ACTIVE)});}
  };
  if(clear)clear.onclick=function(e){e.preventDefault();clearAll()};
}
function openPanelSearchResult(mode,item,input,close){
  if(!item)return;
  if(close)close();
  if(input)input.value='';
  var clear=document.getElementById('adm-msc');if(clear)clear.hidden=true;
  if(item.tab==='_site'){location.href='/#home';return}
  if(item.tab==='_card'){location.href='/#card';return}
  if(mode==='admin'){
    TAB=item.tab;
    if(item.query){AQ=item.query;var aq=document.getElementById('aq');if(aq)aq.value=item.query}
    admRender();
  }else{
    PTAB=item.tab;portalRender();
  }
  admOpen(false);window.scrollTo(0,0);
  if(item.kind!=='Section'){
    setTimeout(function(){highlightPanelText(item.needle)},350);
    setTimeout(function(){highlightPanelText(item.needle)},1000);
  }
}
function safeHttpUrl(u){u=String(u||'').trim();return /^https?:\/\/[^\s"'<>]+$/i.test(u)?esc(u):''}
function tickerDestination(kind,x){
  if(!x)return '/#home';
  if(kind==='notice'){
    var link=safeHttpUrl(x.link_url||x.url||'');
    if(link)return link;
    return x.id&&String(x.id).indexOf('b')!==0?'/#notice/'+encodeURIComponent(x.id):'/#home';
  }
  if(kind==='deadline'){
    return safeHttpUrl(x.registration_url||'')||('/#event/'+encodeURIComponent(evKey(x)));
  }
  return '/#event/'+encodeURIComponent(evKey(x));
}
function tickerItems(notices,portal,blog,events){
  var items=[],seen={};
  function add(title,href){
    title=String(title||'').trim();href=String(href||'').trim();
    if(!title||!href)return;
    var k=title.toLowerCase()+'|'+href;if(seen[k])return;seen[k]=1;items.push({title:title,href:href});
  }
  (notices||[]).forEach(function(x){add(x.title,tickerDestination('notice',x))});
  (portal||[]).forEach(function(x){add(x.title,tickerDestination('notice',x))});
  (blog||[]).forEach(function(x){add(x.title,safeHttpUrl(x.link_url||'')||'/#home')});
  var now=Date.now(),ev=(events||[]).filter(function(e){return e&&e.title&&e.is_published!==false}).slice().sort(function(a,b){return new Date(a.event_date||0)-new Date(b.event_date||0)});
  ev.forEach(function(e){
    var start=e.event_date?new Date(e.event_date).getTime():0;
    if(start&&start<now-7*864e5)return;
    add(e.title,tickerDestination('event',e));
    var dl=e.reg_deadline?new Date(e.reg_deadline):null;
    if(dl&&!isNaN(dl)&&dl.getTime()>=now-864e5)add('Registration closes '+fmtDT(e.reg_deadline)+' — '+e.title,tickerDestination('deadline',e));
  });
  return items.slice(0,12);
}
function renderTicker(items){
  var host=$('#tk');if(!host)return;
  if(!items.length){host.innerHTML='';return}
  var one='<div class="notice-ticker-set">'+items.map(function(x){return '<a href="'+esc(x.href)+'" target="_blank" rel="noopener">'+esc(x.title)+'</a>'}).join('')+'</div>';
  var duration=Math.max(24,items.length*7);
  host.innerHTML='<div class="notice-ticker" aria-label="Latest notices"><div class="notice-ticker-label">Notices</div><div class="notice-ticker-viewport"><div class="notice-ticker-track" style="--ticker-duration:'+duration+'s">'+one+one+'</div></div></div>';
}
function homeTicker(n,events){
  Promise.all([sb?pubFetch('ticker',300000,function(){return Promise.resolve(sb.rpc('public_portal_notices')).then(function(x){return x.data||[]}).catch(function(){return null})}).then(function(d){return d||[]}):[],blogNotices()]).then(function(r){
    renderTicker(tickerItems(n||[],r[0],r[1],events||[]));
  }).catch(function(){renderTicker(tickerItems(n||[],[],[],events||[]))});
}
function pNoticeDetail(id){
  setApp('<section class="sec"><div class="wrap"><p class="muted">Loading notice...</p></div></section>');
  if(!sb||!id){setApp('<section class="sec"><div class="wrap"><div class="detail-card"><div class="detail-body"><h1>Notice not found</h1><p class="muted">This notice may have been removed.</p><a class="btn" href="/#home">Back to home</a></div></div></div></section>');return}
  sb.from('notices').select('*').eq('id',id).eq('is_published',true).maybeSingle().then(function(r){
    if((location.hash||'').indexOf('#notice/')!==0)return;
    var x=r.data;
    if(r.error||!x){setApp('<section class="sec"><div class="wrap"><div class="detail-card"><div class="detail-body"><h1>Notice not found</h1><p class="muted">This notice may have been removed.</p><a class="btn" href="/#home">Back to home</a></div></div></div></section>');return}
    var img=safeUrl(x.image_url||''),link=safeHttpUrl(x.link_url||'');
    setApp('<section class="sec"><div class="wrap"><p><a href="/#home">Back to home</a></p><article class="detail-card">'+(img?'<img loading="lazy" decoding="async" src="'+img+'" alt="">':'')+'<div class="detail-body"><h1>'+esc(x.title)+'</h1><div class="detail-meta">'+esc(fmt(x.created_at))+'</div>'+(x.body?'<div class="detail-text">'+esc(x.body)+'</div>':'')+(link?'<p style="margin-top:22px"><a class="btn" href="'+link+'" target="_blank" rel="noopener">Open link</a></p>':'')+'</div></article></div></section>');
  }).catch(function(){setApp('<section class="sec"><div class="wrap"><div class="detail-card"><div class="detail-body"><h1>Notice not found</h1><p class="muted">This notice may have been removed.</p><a class="btn" href="/#home">Back to home</a></div></div></div></section>')});
}
function pProfile(){return '<div class="adm-card" style="padding:16px;margin-bottom:16px"><h2 style="margin:0">Welcome to the '+(PROLE==='teacher'?'Teacher':'Student')+' Panel</h2><div class="muted">Notices, events and tools for SUCEC '+(PROLE==='teacher'?'teachers':'students')+'.</div></div>'}
function pvHome(b){
  var h=pProfile();
  if(PROLE==='student'){
    b.innerHTML=h+'<div class="adm-card" style="padding:16px"><h3 style="margin-top:0">'+I('megaphone',18)+' Notice Box</h3><div id="h1">'+(fOn('student_notices')?'Loading...':'<p class="muted">Off.</p>')+'</div></div>';
    if(fOn('student_notices'))pNot().then(function(r){if($('#h1'))$('#h1').innerHTML=r.error?esc(perr(r.error)):noticeBox((r.data||[]).slice(0,4))});
  }else{
    b.innerHTML=h+'<div id="h1">'+(fOn('teacher_finance')?'Loading...':'')+'</div><div class="adm-card" style="padding:16px"><h3 style="margin-top:0">'+I('megaphone',18)+' Latest notices</h3><div id="h2">'+(fOn('teacher_notices')?'Loading...':'<p class="muted">Off.</p>')+'</div></div>';
    if(fOn('teacher_finance'))pFin().then(function(r){if($('#h1'))$('#h1').innerHTML=r.error?'':finCards(r.data)});
    if(fOn('teacher_notices'))pNot().then(function(r){if($('#h2'))$('#h2').innerHTML=r.error?esc(perr(r.error)):noticeBox((r.data||[]).slice(0,4))});
  }
}
/* ID cards are not public: only a logged-in Student / Teacher / Admin can open them */
function needPortal(msg){setApp('<div class="adm-login"><div class="f"><h2 class="t">Members only</h2><p class="muted">'+esc(msg||'Please login first to check a Member ID.')+'</p><a class="btn" href="/#member">Member login</a> <a class="btn" href="/#student">Student login</a> <a class="btn" href="/#teacher">Teacher login</a> <a class="btn" href="/#admin">Admin login</a><p style="margin-top:14px"><a href="/#home">Back to site</a></p></div></div>')}
/* v32: Member ID check/verify login chara khulbe na. Sudhu browser e purono session thaklei hobe na:
   Supabase server diye user verify kore, tarpor linked member/student/teacher ba admin account holei card page khule. */
function gate(run){
  var at=location.hash;
  function still(){return location.hash===at}
  needPortal('Checking login...');
  if(!sb){needPortal();return}
  sb.auth.getUser().then(function(u){
    if(!still())return;
    if(u.error||!u.data||!u.data.user){SESSION=null;needPortal();return}
    SESSION={user:u.data.user};
    return Promise.all([
      Promise.resolve(sb.rpc('portal_me')).catch(function(){return {data:null}}),
      Promise.resolve(sb.from('admins').select('user_id').eq('user_id',u.data.user.id).maybeSingle()).catch(function(){return {data:null}})
    ]).then(function(r){
      if(!still())return;
      if((r[0]&&r[0].data)||(r[1]&&r[1].data)){PME=(r[0]&&r[0].data)||PME;run()}
      else needPortal('This account is not linked as an approved member, student, teacher or admin. Please login and try again.');
    });
  }).catch(function(){if(still()){SESSION=null;needPortal()}});
}
function pCard(code){gate(function(){pCard0(code)})}
function pMembers(){gate(pMembers0)}
/* Blogger poster posts: official Facebook / LinkedIn logos bottom-left; links come from the "Facebook:" and "LinkedIn:" lines */
function postIcons(){
  document.querySelectorAll('.post-body').forEach(function(pb){
    if(pb.getAttribute('data-ic'))return;pb.setAttribute('data-ic','1');
    var t=pb.innerHTML.replace(/<a [^>]*href=["']([^"']+)["'][^>]*>[\s\S]*?<\/a>/gi,' $1 ').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&');
    var f=/facebook\s*[:\uff1a]\s*(https?:\/\/\S+)/i.exec(t),l=/linkedin\s*[:\uff1a]\s*(https?:\/\/\S+)/i.exec(t);
    if(!f&&!l)return;
    Array.prototype.slice.call(pb.childNodes).forEach(function(n){var s=(n.textContent||'').trim();if(/^(facebook|linkedin)\s*[:\uff1a]/i.test(s)){if(n.nodeType===1)n.style.display='none';else n.textContent=''}});
    var d=document.createElement('div');d.className='soc';d.style.marginTop='14px';
    d.innerHTML=(f?'<a target="_blank" rel="noopener" href="'+safeUrl(f[1])+'" aria-label="Facebook">'+FBI+'</a>':'')+(l?'<a target="_blank" rel="noopener" href="'+safeUrl(l[1])+'" aria-label="LinkedIn">'+LII+'</a>':'');
    pb.parentNode.insertBefore(d,pb.nextSibling)})}
try{postIcons()}catch(x){}

/* ===== v5: chip picker for positions, admin edit-all, ID card fit ===== */
function chipsHtml(name,val){
  var id='ch'+Math.random().toString(36).slice(2,8),L=(CFG.DESIGNATIONS||[]);
  return '<div class="chips"><input type="hidden" name="'+name+'" value="'+esc(val||'')+'"><div class="chl"></div><select class="chs"><option value="">+ Add a position...</option>'+L.map(function(o){return '<option>'+esc(o)+'</option>'}).join('')+'<option value="__other">Other (type my own)...</option></select></div>'}
function chipsInit(root){
  (root||document).querySelectorAll('.chips').forEach(function(w){
    if(w._i)return;w._i=1;
    var h=w.querySelector('input[type=hidden]'),l=w.querySelector('.chl'),s=w.querySelector('.chs');
    function get(){return h.value?h.value.split(/\s*,\s*/).filter(Boolean):[]}
    function draw(){l.innerHTML=get().map(function(x,k){return '<span class="chp">'+esc(x)+'<button type="button" data-k="'+k+'" aria-label="Remove">&times;</button></span>'}).join('')}
    function set(a){h.value=a.join(', ');draw();h.dispatchEvent(new Event('input',{bubbles:true}))}
    l.onclick=function(e){var k=e.target.getAttribute&&e.target.getAttribute('data-k');if(k==null)return;var a=get();a.splice(+k,1);set(a)};
    s.onchange=function(){var v=s.value;s.value='';if(v==='__other')v=prompt('Type the position name')||'';v=v.trim();if(!v)return;var a=get();if(a.indexOf(v)>-1)return;if(a.length===1&&a[0]==='General Member')a=[];a.push(v);set(a)};
    draw()})}
try{new MutationObserver(function(){chipsInit(document)}).observe(document.body,{childList:true,subtree:true});chipsInit(document)}catch(x){}
function fitPs(r){var n=Math.max(1,String(r).length),fs=Math.floor(((284/n)-.6)/.6*10)/10;return Math.max(7,Math.min(11,fs))}
function fitNm(s){var n=Math.max(1,String(s).length),fs=Math.floor(316/(n*.62)*10)/10;return Math.max(14,Math.min(22,fs))}
function cIc(u,ic){u=safeUrl(u);return u?'<a href="'+u+'" target="_blank" rel="noopener"><span>'+ic+'</span></a>':''}
function semThen(d,s,p,cb){if(d.semester!=null||!sb){cb(d);return}Promise.resolve(sb.rpc('member_semester',{p_student:s,p_phone:p})).then(function(x){if(x&&!x.error&&x.data)d.semester=x.data;cb(d)}).catch(function(){cb(d)})}
/* admin: edit ANY detail of a member (semester, batch, phone, positions, payment, status ...) */
function editM(i){
  var m=ADM[i],F=admFld,
  uniq=function(a){return a.filter(function(x,k){return x&&a.indexOf(x)===k})},
  h=document.createElement('div');h.className='modal';h.onclick=function(e){if(e.target===h)h.remove()};
  h.innerHTML='<div class="mbox" style="max-width:720px"><form class="f f2" id="emf" style="box:none"><span class="tag">EDIT MEMBER</span><h3 style="font-size:20px;margin:8px 0 2px">'+esc(m.full_name)+'</h3><div class="f2g">'
   +F('Full name *','full_name',m.full_name,{req:1})+F('Student ID *','student_id',m.student_id,{req:1})
   +F('Batch','batch',m.batch)+F('Semester','semester',m.semester)
   +F('Blood group','blood_group',m.blood_group||'',{sel:uniq([m.blood_group||'','','A+','A-','B+','B-','AB+','AB-','O+','O-'])})+F('Phone','phone',m.phone,{t:'tel'})
   +F('Email','email',m.email,{t:'email'})+F('Department','department',m.department)
   +F('Facebook link','facebook_url',m.facebook_url,{t:'url'})+F('LinkedIn link','linkedin_url',m.linkedin_url,{t:'url'})
   +F('Member type','member_type',m.member_type)+F('Rank (1 = President ... 100 = General)','position_rank',m.position_rank==null?100:m.position_rank,{t:'number'})
   +'<div class="fl full"><label>Position(s) - pick one or more</label>'+chipsHtml('position',m.position||m.designation||'')+'</div>'
   +F('Requested designation (from form)','designation',m.designation)+F('Member code','member_code',m.member_code)
   +F('Photo link','photo_url',m.photo_url,{t:'url',full:1})
   +F('Status','status',m.status,{sel:uniq([m.status,'pending','approved','rejected'])})+F('Payment status','pay_status',m.pay_status||'',{sel:uniq([m.pay_status||'','pending','verified','rejected'])})
   +F('Amount (tk)','pay_amount',m.pay_amount,{t:'number'})+F('Pay method','pay_method',m.pay_method)
   +F('Sender number','pay_number',m.pay_number)+F('Transaction ID','trx_id',m.trx_id)
   +'</div><button class="btn" style="margin-top:14px">Save changes</button> <button type="button" class="btn lt" onclick="this.closest(\'.modal\').remove()">Cancel</button> <button type="button" class="btn sm bad" onclick="unlinkM(\''+m.id+'\')">Unlink his login</button><div id="emm"></div></form></div>';
  document.body.appendChild(h);chipsInit(h);
  if(/teacher|faculty|lecturer|professor|dean/.test(String((m.member_type||'')+' '+(m.position||m.designation||'')).toLowerCase())){['student_id','batch','semester','blood_group'].forEach(function(k){var el=h.querySelector('[name="'+k+'"]');if(el){el.required=false;el.closest('.fl').style.display='none'}})}
  h.querySelector('#emf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),row={};
    ['full_name','student_id','batch','semester','blood_group','phone','email','department','facebook_url','linkedin_url','member_type','position','designation','member_code','photo_url','status','pay_status','pay_method','pay_number','trx_id'].forEach(function(k){var v=(d.get(k)||'').toString().trim();row[k]=v||null});
    row.full_name=row.full_name||m.full_name;row.student_id=row.student_id||m.student_id;
    row.position_rank=parseInt(d.get('position_rank'),10)||100;var pa=parseFloat(d.get('pay_amount'));row.pay_amount=isNaN(pa)?null:pa;
    sb.from('members').update(row).eq('id',m.id).then(function(r){if(r.error){$('#emm').innerHTML='<div class="msg bad">'+esc(r.error.message)+'</div>';return}h.remove();adminView()})};
}

/* ===== v6: Home cards from Blogger posts / admin, Blogger events, nav auto-fit, admin portal logins ===== */
var BEV=[];
function bpParse(e,keys){
  var h=(e.content&&e.content.$t)||'',im=/<img[^>]+src=["']([^"']+)["']/i.exec(h);
  var tx=h.replace(/<a [^>]*href=["']([^"']+)["'][^>]*>[\s\S]*?<\/a>/gi,' $1 ').replace(/<\/(p|div|li|h\d)>|<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&');
  var K={},rest=[],re=new RegExp('^('+keys+')\\s*[:\\uff1a]\\s*(.+)$','i');
  tx.split('\n').forEach(function(l){l=l.replace(/\s+/g,' ').trim();if(!l)return;var m=re.exec(l);if(m)K[m[1].toLowerCase()]=m[2].trim();else rest.push(l)});
  return {K:K,rest:rest.join(' '),lines:rest,img:im?im[1].replace(/\/s\d+(-c)?\//,'/s600/'):''}}
function blogFeed(label){return blogJson(label,40).then(function(j){return (j.feed&&j.feed.entry)||[]}).catch(function(){return []})}
function blogCards(label){return blogFeed(label).then(function(a){return a.map(function(e){var p=bpParse(e,'icon|order');return {icon:(p.K.icon||'').toLowerCase(),title:e.title.$t,body:p.rest,sort_order:parseInt(p.K.order,10)||500,img:p.img}})})}
function siteCardHtml(c){var ic=ICO[c.icon]?c.icon:'target';return '<div class="o-c">'+(c.img?'<img loading="lazy" decoding="async" src="'+safeUrl(c.img)+'" alt="" style="width:100%;border-radius:12px;margin-bottom:12px;display:block">':'<div class="o-ic">'+G(ic)+'</div>')+'<h3>'+esc(c.title)+'</h3><p>'+esc(c.body)+'</p></div>'}
function homeBlogCards(){
  [['about','about','s-about'],['activity','activities','s-activities'],['facility','facilities','s-facilities'],['strategy','strategy','s-strategy']].forEach(function(x){
    Promise.all([sb?Promise.resolve(sb.from('site_cards').select('*').eq('section',x[1]).eq('is_published',true)).then(function(r){return r.data||[]}).catch(function(){return []}):[],blogCards(x[0])]).then(function(r){
      var all=r[0].concat(r[1]).sort(function(a,b){return (a.sort_order||500)-(b.sort_order||500)});
      var g=document.querySelector('#'+x[2]+' .o-g, #'+x[2]+' .o-g2');if(!all.length||!g)return;g.innerHTML=all.map(siteCardHtml).join('')})})}
function pHome(){pHome0.apply(this,arguments);setTimeout(homeBlogCards,0)}
function evCards(a){return evCards0((BEV||[]).concat(a||[]))}
function oEvents(a){return oEvents0((BEV||[]).concat(a||[]))}
var BEVP=blogFeed('event').then(function(a){
  BEV=a.map(function(e){var p=bpParse(e,'date|venue|link|category|end|deadline|id|prize|contact|resources'),d=p.K.date?new Date(p.K.date.replace(' ','T')):null;if(!d||isNaN(d))d=new Date(e.published.$t);
    return {id:'b'+e.id.$t,title:e.title.$t,category:p.K.category||'Event',event_date:d.toISOString(),venue:p.K.venue||'',cover_url:p.img,description:p.rest,registration_url:(/https?:\/\/\S+/.exec(p.K.link||'')||[''])[0],end_date:evBd(p.K.end),key:p.K.id||"",prize:p.K.prize||"",contact:p.K.contact||"",resources:p.K.resources||"",lines:p.lines,reg_deadline:evBd(p.K.deadline),is_published:true}});
  if(BEV.length){var h=(location.hash||'#home').replace('#','').split('/')[0]||'home';if(h==='home'||h==='events')route()}});

/* ===== v9: sign-in chooser, officer redirect, event timers ===== */
function signinHtml(){
  var R=[["member","users","Member Portal","Member Login","sg-g","General Members and Executive Members."],
         ["student","user","Student Portal","Student Login","sg-a","Verified Sonargaon University students."],
         ["teacher","building","Teachers Portal","Faculty Login","sg-b","Faculty Advisor and other teachers."],
         ["admin","shield","Administration Portal","Authorized Login","sg-p","Super Admin and Executive Committee officers."]];
  return '<h3 class="sg-t">Sign in</h3><p class="muted sg-s">Choose your portal. After login, the system opens the dashboard that matches your position.</p><div class="sg-l">'
   +R.map(function(r){return '<a class="sg-r" href="/#'+r[0]+'" onclick="closeModal()"><span class="sg-i">'+I(r[1],22)+'</span><span class="sg-x"><b>'+r[2]+'</b><em class="'+r[4]+'">'+r[3]+'</em><small>'+r[5]+'</small></span></a>'}).join("")
   +'</div><a class="sg-j" href="/#join" onclick="closeModal()">Join SUCEC</a><p class="muted sg-f">New here? Join first, then create your own login in the Member Portal.</p>';
}
function adminElse(){
  if(!FRESH_LOGIN){signOutLocal().then(function(){loginView()});return} /* onno portal theke ashle auto logout */
  FRESH_LOGIN=false;
  setApp('<div class="adm-login"><div class="f"><p>Checking your access...</p></div></div>');
  sb.rpc("portal_me").then(function(x){var m=x.data;
    if(m&&m.role){location.hash="#"+m.role;return} /* jar ID/password deya hoyeche, tar portal khulbe */
    setApp('<div class="adm-login"><div class="f"><div class="msg bad">This account has no Administration access. Ask the Super Admin to set your position.</div><button class="btn sm" onclick="signOutLocal().then(route)">Logout</button> <a class="btn sm" href="/#home">Back to site</a></div></div>')})
}
var MP_DASH=[["president","President Dashboard"],["vice president","Vice President Dashboard"],["general secretary","General Secretary Dashboard"],["joint general secretary","Joint Secretary Dashboard"],["organizing secretary","Organizing Dashboard"],["publication secretary","Publication Dashboard"],["treasurer","Finance Dashboard"],["head of it department","IT Dashboard"],["head of it","IT Dashboard"],["faculty advisor","Advisor Dashboard"],["executive member","Executive Dashboard"],["general member","Member Dashboard"]];
function dashName(){var pos=String((PME&&PME.position)||"").toLowerCase().split(/\s*[,&\/]\s*/).map(function(x){return x.trim()});
  for(var i=0;i<MP_DASH.length;i++){if(pos.indexOf(MP_DASH[i][0])>-1)return MP_DASH[i][1]}return "MENU"}

/* event timers: registration deadline, start, end. One 1-second ticker updates every timer on the page. */
var EVR={};
function evIso(v){return v?new Date(v).toISOString():null}
function evBd(x){if(!x)return null;var d=new Date(String(x).replace(" ","T"));return isNaN(d)?null:d.toISOString()}
function evT(v){if(!v)return null;var t=new Date(v).getTime();return isNaN(t)?null:t}
function evState(e,now){
  now=now||Date.now();
  var s=evT(e.event_date),en=evT(e.end_date),dl=evT(evDl(e));
  if(s===null)return {k:"tba"};
  if(en===null||en<s)en=s+108e5;
  if(now>=en)return {k:"ended",s:s,en:en,dl:dl};
  if(now>=s)return {k:"live",s:s,en:en,dl:dl};
  if(dl!==null&&dl>now&&dl<s)return {k:"reg",s:s,en:en,dl:dl};
  if(dl!==null&&dl<=now)return {k:"closed",s:s,en:en,dl:dl};
  return {k:"soon",s:s,en:en,dl:dl};
}
function evRegOpen(e){var st=evState(e),dl=evT(evDl(e)),c=evCfg(e);if(c&&(c.open===false||(c.seats>0&&c.seats_left<=0)))return false;return st.k!=="ended"&&st.k!=="closed"&&!(dl!==null&&dl<=Date.now())}
function evNums(rem){var p=function(n){return ("0"+n).slice(-2)};
  return [p(Math.floor(rem/864e5)),p(Math.floor(rem%864e5/36e5)),p(Math.floor(rem%36e5/6e4)),p(Math.floor(rem%6e4/1e3))]}
function evSub(k,rem){if(k!=="reg"&&k!=="soon")return "";if(rem<36e5)return "Last hour";if(rem<864e5)return k==="reg"?"Closing soon":"Starting soon";return ""}
function evRegBtn(e,cls,sty){
  var key=String(e.id||e.title||""),c=evCfg(e),ext=e.registration_url,k=esc(evKey(e));EVR[key]=e;
  var det='<a class="'+cls+' ev9-d" style="'+sty+'" href="/#event/'+k+'">Details</a>';
  if(!c&&!ext)return det;
  if(!evRegOpen(e))return '<span class="'+cls+' evdis" style="'+sty+'">Registration closed</span> '+det;
  if(c)return '<a class="'+cls+'" style="'+sty+'" data-evreg="'+esc(key)+'" href="/#event/'+k+'/register">Register</a> '+det;
  return '<a class="'+cls+'" style="'+sty+'" data-evreg="'+esc(key)+'" target="_blank" rel="noopener" href="'+safeUrl(ext)+'">Register</a> '+det;
}
function evTimer(e){
  var st=evState(e),key=String(e.id||e.title||"");EVR[key]=e;
  if(st.k==="tba")return "";
  if(st.k==="ended")return '<div class="evt done">This event has ended.</div>';
  var lbl,t,w;
  if(st.k==="live"){lbl='<span class="dot"></span>Live now'+(e.end_date?" &middot; ends in":"");t=st.en;w=Math.max(st.en-st.s,6e4)}
  else if(st.k==="reg"){lbl="Registration closes in";t=st.dl;w=6048e5}
  else if(st.k==="closed"){lbl="Registration closed &middot; starts in";t=st.s;w=6048e5}
  else{lbl="Event starts in";t=st.s;w=6048e5}
  var rem=Math.max(0,t-Date.now()),n=evNums(rem),hot=(st.k==="reg"||st.k==="soon")&&rem<864e5;
  var grid=(st.k==="live"&&!e.end_date)?"":'<div class="evt-g">'+[["Days",0],["Hours",1],["Minutes",2],["Seconds",3]].map(function(u){return '<div class="evt-c"><b data-u="'+u[1]+'">'+n[u[1]]+'</b><i>'+u[0]+'</i></div>'}).join("")+'</div><div class="evt-bar"><span style="width:'+Math.max(0,Math.min(100,rem/w*100))+'%"></span></div>';
  var meta='<div class="evt-m">Starts '+fmtDT(st.s)+(e.end_date?" &middot; Ends "+fmtDT(st.en):"")+(st.dl?"<br>Registration deadline "+fmtDT(st.dl):"")+"</div>";
  return '<div class="evt'+(hot?" hot":"")+'" role="timer" data-k="'+st.k+'" data-t="'+t+'" data-w="'+w+'" data-id="'+esc(key)+'"><div class="evt-h"><span>'+lbl+'</span><span class="evt-s">'+evSub(st.k,rem)+'</span></div>'+grid+meta+"</div>";
}
function evSync(){document.querySelectorAll("[data-evreg]").forEach(function(b){var e=EVR[b.dataset.evreg];if(!e||evRegOpen(e))return;b.classList.add("evdis");b.removeAttribute("href");if(b.tagName==="A")b.textContent="Registration closed"})}
function evTick(){
  var now=Date.now(),els=document.querySelectorAll(".evt[data-t]");
  for(var i=0;i<els.length;i++){var el=els[i],rem=+el.dataset.t-now,k=el.dataset.k;
    if(rem<=0){var e=EVR[el.dataset.id];if(e){var h=document.createElement("div");h.innerHTML=evTimer(e);el.replaceWith(h.firstChild||"")}else el.remove();evSync();continue}
    var u=el.querySelectorAll("[data-u]");
    if(u.length){var n=evNums(rem);for(var q=0;q<4;q++)u[q].textContent=n[q];
      var bar=el.querySelector(".evt-bar span");if(bar)bar.style.width=Math.max(0,Math.min(100,rem/(+el.dataset.w)*100))+"%"}
    el.classList.toggle("hot",(k==="reg"||k==="soon")&&rem<864e5);
    var sb2=el.querySelector(".evt-s");if(sb2)sb2.textContent=evSub(k,rem);
  }
}
if(!window.__evi)window.__evi=setInterval(evTick,1000);
/* ===== v5: event details page + registration form (Google Sheet + Telegram backend) ===== */
var EVCFG={},EVINST=[],EVP=null;
var EV_INST0=["Dhaka University of Engineering & Technology (DUET)","Bangladesh University of Business & Technology (BUBT)","International University of Business Agriculture & Technology (IUBAT)","Daffodil International University (DIU)","Sonargaon University (SU)","Bangladesh University of Engineering & Technology (BUET)","Military Institute of Science & Technology (MIST)","United International University (UIU)","North South University (NSU)","BRAC University"];
function evSlug(t){return String(t||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}
function evKey(e){return evSlug(e.key||e.title)}
function evCfg(e){
  var sheet=EVCFG[evKey(e)]||null,base=null;
  if(e&&e.reg_enabled===false)return null;
  if(e&&!(e.registration_url&&e.reg_enabled!==true&&!e.reg_type&&!sheet)){
    var mx=e.reg_type==='individual'?1:Math.min(5,Math.max(1,Number(e.team_max)||3));
    base={id:evKey(e),title:e.title,open:true,reg_type:e.reg_type||'team',fee:Math.max(0,Number(e.reg_fee)||0),fee_mode:e.fee_mode==='member'?'member':'team',
      team_min:Math.min(mx,Math.max(1,Number(e.team_min)||1)),team_max:mx,reg_deadline:e.reg_deadline||'',seats:Math.max(0,Number(e.seats)||0),seats_left:0,
      tshirt:e.reg_tshirt!==false,id_photo:e.reg_id_photo!==false,referral:e.reg_referral!==false,promo:e.reg_promo!==false,
      institute_mode:e.institute_mode||'any',institute_list:e.institute_list||'',pay_info:'',note:'',source:'admin'};
  }
  if(sheet&&base&&(e.reg_enabled===true||e.reg_type))return Object.assign({},sheet,base,{seats_left:sheet.seats_left,pay_info:sheet.pay_info||'',note:sheet.note||''});
  if(sheet){var m=Object.assign({},base||{},sheet);['id_photo','referral','promo','institute_mode','institute_list'].forEach(function(k){if(base&&base[k]!==undefined)m[k]=base[k]});if(base&&!sheet.reg_type)m.reg_type=base.reg_type;return m}
  return base;
}
function evDl(e){var c=evCfg(e);return (c&&c.reg_deadline)||e.reg_deadline}
function evMoney(n){return (Number(n)||0).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})+" Tk"}
function evDirect(u){var m=/drive\.google\.com\/file\/d\/([\w-]+)/.exec(u)||(/drive\.google\.com/.test(u)&&/[?&]id=([\w-]+)/.exec(u));return m?"https://drive.google.com/uc?export=download&id="+m[1]:u}
function evRes(e){return String(e.resources||"").split(";").map(function(x){var p=x.split("|");return {t:(p[0]||"").trim(),u:(p[1]||"").trim(),d:(p[2]||"").trim(),prem:/^prem/i.test((p[3]||"").trim())}}).filter(function(r){return r.t&&/^https?:\/\//i.test(r.u)&&(!r.prem||CFG.PREMIUM_ENABLED)})}
function evPost(o){return fetch(CFG.EVENT_URL,{method:"POST",body:JSON.stringify(o)}).then(function(r){return r.json()})}
function evSyncSheet(d){if(!CFG.EVENT_URL)return;try{evPost({action:'event_sync',slug:evKey({title:d.title}),title:d.title}).catch(function(){})}catch(e){}}
var EVCP=(function(){try{
  if(!CFG.EVENT_URL||String(CFG.EVENT_URL).indexOf("http")!==0)return Promise.resolve();
  return fetch(CFG.EVENT_URL).then(function(r){return r.json()}).then(function(j){
    if(j&&j.ok){EVCFG={};(j.events||[]).forEach(function(c){EVCFG[c.id]=c});EVINST=j.institutes||[]}
    var h=(location.hash||"#home").slice(1).split("/")[0]||"home";if(h==="home"||h==="events")route();
  }).catch(function(){});}catch(e){return Promise.resolve()}
})();
function evFind(key){
  var k=evSlug(key),hit=(BEV||[]).filter(function(e){return evKey(e)===k})[0];
  if(hit)return Promise.resolve(hit);
  if(!sb)return Promise.resolve(null);
  return Promise.resolve(sb.from("events").select("*").eq("is_published",true).limit(100)).then(function(r){
    return (r.data||[]).filter(function(e){return evKey(e)===k||String(e.id)===String(key)})[0]||null}).catch(function(){return null});
}
function pEventPage(key){
  var seg=(location.hash||"").slice(1).split("/"),mode=seg[2]==="register"?"register":"view";
  setApp('<section class="sec ev9"><div class="wrap"><p class="muted">Loading event...</p></div></section>');
  Promise.all([BEVP||Promise.resolve(),EVCP||Promise.resolve()]).then(function(){return evFind(key)}).then(function(e){
    if((location.hash||"").indexOf("#event/")!==0)return;
    if(!e){setApp('<section class="sec ev9"><div class="wrap"><div class="ev9-card" style="max-width:520px;margin:0 auto;text-align:center"><h2 class="ev9-h" style="font-size:26px">Event not found</h2><p class="muted">This event may have been removed.</p><a class="ev9-cta" href="/#events">See all events</a></div></div></section>');return}
    (mode==="register"?evRegPage:evViewPage)(e);window.scrollTo(0,0);
  });
}
function evChip(e){
  var st=evState(e),c=evCfg(e),dl=evT(evDl(e)),now=Date.now();
  if(st.k==="ended")return ["Event ended","c-closed"];
  if(st.k==="live")return ["Live now","c-live"];
  if(c&&c.seats>0&&c.seats_left<=0)return ["Sold out","c-closed"];
  if(!(c||e.registration_url))return ["Upcoming","c-soon"];
  if(!evRegOpen(e))return ["Registration closed","c-closed"];
  if(dl&&dl-now<864e5)return ["Closing soon","c-hot"];
  return ["Registration open","c-open"];
}
function evStat(ic,label,val){return '<div class="ev9-card ev9-stat"><span class="ev9-ic">'+I(ic,24)+'</span><div><div class="muted">'+label+'</div><div class="ev9-v">'+val+'</div></div></div>'}
function evRowH(ic,label,val){return '<div class="ev9-row"><span class="ev9-ri">'+I(ic,20)+'</span><div><b>'+label+'</b><span class="ev9-pill">'+val+'</span></div></div>'}
function evViewPage(e){
  var c=evCfg(e),key=evKey(e),ch=evChip(e),open=evRegOpen(e),canReg=!!c&&open,ext=!c&&!!e.registration_url&&open,dl=evDl(e);
  var L=(e.lines&&e.lines.length)?e.lines:String(e.description||"").split(/\n+/).map(function(x){return x.trim()}).filter(Boolean);
  var lead=L[0]||"",about=L.slice(1),rs=evRes(e),team=c&&c.team_max>1;if(e.report_template_url)rs.unshift({t:"Report Template",u:e.report_template_url,d:"Download the report template",prem:false});if(e.rule_book_url)rs.unshift({t:"Rule Book",u:e.rule_book_url,d:"Complete event details and guidelines",prem:false});
  var href=canReg?"/#event/"+esc(key)+"/register":ext?safeUrl(e.registration_url):"";
  var cta=href?'<a class="ev9-cta" '+(ext?'target="_blank" rel="noopener" ':"")+'href="'+href+'">'+I("plus",22)+' Register now</a>':((c||e.registration_url)?'<span class="ev9-cta off">'+(ch[0]==="Sold out"?"Sold out":"Registration closed")+'</span>':"");
  var rows=[];
  if(e.event_date)rows.push(evRowH("calendar","Event date",esc(fmtDT(e.event_date))+(e.end_date?" to "+esc(fmtDT(e.end_date)):"")));
  if(e.venue)rows.push(evRowH("pin","Venue",esc(e.venue)));
  if(dl)rows.push(evRowH("clock","Registration deadline",esc(fmtDT(dl))));
  if(e.contact)rows.push(evRowH("phone","Contact information",esc(e.contact)));
  if(c)rows.push(evRowH("users","Registration type",c.reg_type==="both"?"Solo or Team ("+c.team_min+" to "+c.team_max+" members)":team?"Team only ("+c.team_min+" to "+c.team_max+" members)":"Solo only"));
  if(c&&c.seats>0)rows.push(evRowH("check","Seats left",Math.max(0,c.seats_left)+" of "+c.seats));
  var feeTxt=c?(c.fee>0?evMoney(c.fee)+(c.fee_mode==="member"?" per member":""):"Free"):"";
  var ban=e.cover_url?'<img loading="lazy" decoding="async" class="ev9-ban" alt="" src="'+safeUrl(String(e.cover_url).replace("/s600/","/s1600/"))+'">':"";
  var fb=e.fb_event_url||e.facebook_event_url||"";
  var stats=(e.prize?evStat("trophy","Prize Pool",esc(e.prize)):"")+(c?evStat("tag","Registration Fee",feeTxt):"");
  var h='<section class="sec ev9"><div class="wrap"><a class="ev9-back" href="/#events">Back to events</a><div class="ev9-g ev9-detail'+(ban?"":" ev9-noban")+'">'
   +(ban?'<div class="ev9-ban-w">'+ban+'</div>':"")
   +'<div class="ev9-head"><div class="ev9-top"><span class="ev9-chip '+ch[1]+'">'+(ch[1]==="c-open"?I("check",18):"")+esc(ch[0])+'</span>'+(e.event_date?'<span class="ev9-dt">'+I("calendar",18)+esc(fmtD(e.event_date))+'</span>':"")+'</div>'
   +'<h1 class="ev9-h">'+esc(e.title)+'</h1>'+(lead?'<p class="ev9-lead">'+esc(lead)+'</p>':"")
   +(about.length?about.map(function(x){return '<p class="ev9-desc">'+esc(x)+'</p>'}).join(""):"")
   +(stats?'<div class="ev9-stats">'+stats+'</div>':"")+cta+'</div>'
   +'<div class="ev9-timer">'+evTimer(e)+'</div>'
   +(rows.length?'<div class="ev9-box ev9-details"><div class="ev9-ch">'+I("calendar",20)+' EVENT DETAILS</div>'+rows.join("")+'</div>':"")
   +(rs.length?'<div class="ev9-box ev9-res"><div class="ev9-ch">'+I("download",20)+' RESOURCES &amp; DOWNLOADS</div>'+resHtml(rs)+'</div>':"")
   +(fb?'<div class="ev9-fb"><a target="_blank" rel="noopener" href="'+safeUrl(fb)+'"><span class="ev9-fb-ic">f</span> Facebook Event Page</a></div>':"")
   +'</div>'
   +(canReg?'<div class="ev9-bar"><div><small>Registration fee</small><b>'+feeTxt+'</b></div><a class="ev9-cta sm" href="'+href+'">Register now</a></div>':"")
   +'</div></section>';
  setApp(h);
}
function evMem(lead,c){
  var yrs=["1st Year","2nd Year","3rd Year","4th Year","Other"],ts=["S","M","L","XL","XXL"];
  function fld(l,f,req,ph,type,more){return '<label class="ev9-l">'+l+(req?' <i>*</i>':'')+'</label><input class="ev9-in" data-f="'+f+'" type="'+(type||"text")+'" maxlength="100"'+(req?' required':'')+' placeholder="'+ph+'"'+(more||"")+'>'}
  function sel(l,f,o,ph){return '<label class="ev9-l">'+l+' <i>*</i></label><select class="ev9-in" data-f="'+f+'" required><option value="">'+ph+'</option>'+o.map(function(x){return '<option>'+x+'</option>'}).join("")+'</select>'}
  return '<div class="ev9-m" data-m><div class="ev9-mh"><b class="ev9-mt"></b>'+(lead?'<span class="ev9-rq">Required</span>':'<button type="button" class="ev9-rm" data-rm>Remove</button>')+'</div>'
   +fld("Full name","name",1,"Enter full name")+fld("Student ID","student_id",1,"Enter student ID")+sel("Year","year",yrs,"Select year")+fld("Department","dept",1,"Enter department")
   +(c.tshirt!==false?sel("T-shirt size","tshirt",ts,"Select size"):"")
   +fld("Email address","email",lead,"Enter email address","email")+fld("WhatsApp number","phone",lead,"Enter 01XXXXXXXXX","tel",' inputmode="tel" pattern="(\\+?88)?01[3-9][0-9]{8}" title="Bangladesh mobile number, like 01712345678"')
   +(c.id_photo!==false?'<label class="ev9-l">Student ID photo</label><input class="ev9-in" data-f="photo" type="file" accept="image/*" onchange="var p=this.nextElementSibling;if(this.files[0]){p.src=URL.createObjectURL(this.files[0]);p.style.display=\'block\'}"><img loading="lazy" decoding="async" alt="" style="display:none;max-width:180px;border-radius:10px;margin-top:8px"><p class="ev9-hint">Upload a clear photo of your student ID card (max 2 MB).</p>':"")+'</div>';
}
function evPhoto(file){return new Promise(function(res,rej){
  if(!file)return res("");
  if(!/^image\//.test(file.type))return rej(new Error("The student ID photo must be an image (JPG or PNG)."));
  if(file.size>2097152)return rej(new Error("The student ID photo is bigger than 2 MB. Choose a smaller photo."));
  var fr=new FileReader();
  fr.onerror=function(){rej(new Error("Could not read the photo."))};
  fr.onload=function(){var im=new Image();
    im.onerror=function(){rej(new Error("Could not read the photo."))};
    im.onload=function(){var s=Math.min(1,1280/Math.max(im.width,im.height)),cv=document.createElement("canvas");cv.width=Math.round(im.width*s);cv.height=Math.round(im.height*s);cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);res(cv.toDataURL("image/jpeg",.8))};
    im.src=fr.result};
  fr.readAsDataURL(file)})}
function evRegPage(e){
  var c=evCfg(e),key=evKey(e),back="/#event/"+key;
  if(!c||!evRegOpen(e)){setApp('<section class="sec ev9"><div class="wrap"><div class="ev9-card" style="max-width:520px;margin:0 auto;text-align:center"><h2 class="ev9-h" style="font-size:26px">Registration is not open</h2><p class="muted">'+esc(e.title)+' is not taking registrations right now.</p><a class="ev9-cta" href="'+back+'">Back to event</a></div></div></section>');return}
  EVP=null;
  var team=c.team_max>1,maxM=c.team_max,minM=c.team_min,insts=(c.institute_mode==='list'&&c.institute_list)?String(c.institute_list).split(',').map(function(x){return x.trim()}).filter(Boolean):(EVINST.length?EVINST:EV_INST0),cid="c"+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
  var ban=e.cover_url?'<img loading="lazy" decoding="async" class="ev9-ban" alt="" src="'+safeUrl(String(e.cover_url).replace("/s600/","/s1600/"))+'">':"";
  var h='<section class="sec ev9"><div class="wrap" style="max-width:760px"><a class="ev9-back" href="'+back+'">Back to event details</a>'+ban
   +'<div class="ev9-card" style="margin-top:18px"><h2 class="ev9-reg">Event registration</h2><p class="muted" style="margin:0">Complete the form below to register for <b>'+esc(e.title)+'</b></p>'+evTimer(e)
   +(c.note?'<div class="ev9-note">'+esc(c.note)+'</div>':"")
   +'<div class="ev9-st"><button type="button" class="ev9-sc on" data-go="ev9s1"><span>'+I("users",24)+'</span>'+(team?"Team info":"Your info")+'</button><button type="button" class="ev9-sc" data-go="ev9s2"><span>'+I("user",24)+'</span>'+(team?"Team members":"Details")+'</button></div></div>'
   +'<form id="ev9f" autocomplete="on"><div class="ev9-sec" id="ev9s1"><div class="ev9-sh"><span>'+I("users",20)+(team?"TEAM INFORMATION":"REGISTRATION")+'</span></div><div class="ev9-sb">'
   +(c.reg_type==="both"?'<label class="ev9-l">Registration type <i>*</i></label><select class="ev9-in" id="ev9-mode"><option value="solo">Solo</option><option value="team">Team ('+minM+' to '+maxM+' members)</option></select>':"")+(team?'<div id="ev9-tn"><label class="ev9-l">Team name <i>*</i></label><input class="ev9-in" name="team" required maxlength="60" placeholder="Enter your team name"></div>':"")
   +'<label class="ev9-l">Institute/Organization <i>*</i></label><input class="ev9-in" name="institute" list="ev9-inst" required maxlength="100" placeholder="Search or select your institute" autocomplete="off"><datalist id="ev9-inst">'+insts.map(function(x){return '<option value="'+esc(x)+'">'}).join("")+'</datalist>'
   +(c.promo!==false?'<label class="ev9-l">Coupon code</label><div class="ev9-pr"><input class="ev9-in" id="ev9-pc" maxlength="30" placeholder="Enter coupon code" autocapitalize="characters" autocomplete="off"><button type="button" class="ev9-ap" id="ev9-ap">Apply</button></div><div id="ev9-pm" class="ev9-pm" role="status"></div>':"")
   +(c.referral!==false?'<label class="ev9-l">Referral code</label><input class="ev9-in" name="referral" maxlength="40" placeholder="Enter referral code (if any)">':"")
   +'<div class="ev9-fee" id="ev9-fee"></div>'
   +(c.fee>0?'<label class="ev9-l">Payment TrxID (optional)</label><input class="ev9-in" name="trx" maxlength="40" placeholder="bKash / Nagad TrxID, if you already paid">'+(c.pay_info?'<p class="ev9-hint">'+esc(c.pay_info)+'</p>':""):"")
   +'</div></div><div class="ev9-sec" id="ev9s2"><div class="ev9-sh"><span>'+I("users",20)+(team?"TEAM MEMBERS INFORMATION":"YOUR INFORMATION")+'</span>'+(maxM>1?'<button type="button" class="ev9-add" id="ev9-add">+ Add member</button>':"")+'</div><div class="ev9-sb"><div id="ev9-mem"></div>'
   +(team?'<div class="ev9-note"><b>Note:</b> A team needs at least '+minM+' member'+(minM>1?"s":"")+' (the Team Leader). You can add up to '+(maxM-1)+' more (maximum '+maxM+' in total).</div><div class="ev9-cnt" id="ev9-cnt"></div>':"")
   +'</div></div><input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0">'
   +'<div class="ev9-card" style="margin-top:18px"><button class="ev9-sub" id="ev9-sub">'+I("check",22)+(team?" Submit team registration":" Submit registration")+'</button><div id="ev9-msg" role="alert"></div><p class="muted" style="text-align:center;margin:12px 0 0;font-size:13px">By submitting this form, you agree to the event rules.</p></div></form></div></section>';
  setApp(h);
  var mem=document.getElementById("ev9-mem"),f=document.getElementById("ev9f"),msg=document.getElementById("ev9-msg");
  function blocks(){return [].slice.call(mem.querySelectorAll("[data-m]"))}
  function fee(){var n=blocks().length,base=c.fee*(c.fee_mode==="member"?n:1),d=EVP&&EVP.ok?EVP.discount:0,tot=Math.max(0,base-d);
    document.getElementById("ev9-fee").innerHTML='<div class="ev9-fh">Registration fee</div><div class="muted">Total amount to be paid</div>'+(d>0?'<div class="ev9-was">'+evMoney(base)+'</div>':"")+'<b>'+(tot>0?evMoney(tot):"Free")+'</b>'+(d>0?'<div class="ev9-ok2">Promo '+esc(EVP.code)+' saves you '+evMoney(d)+'</div>':"")}
  function refresh(){var bs=blocks(),n=bs.length;
    bs.forEach(function(b,i){b.querySelector(".ev9-mt").textContent=team?(i===0?"Team leader":"Member "+(i+1)):"Participant"});
    var el=document.getElementById("ev9-cnt");if(el)el.innerHTML='<span>Team members: <b>'+n+'</b>/'+maxM+'</span><span class="muted">'+(n<maxM?"You can add "+(maxM-n)+" more":"Team is full")+'</span>';
    var a=document.getElementById("ev9-add");if(a)a.disabled=n>=maxM;
    if(EVP)apply(true);else fee()}
  function addM(){var d=document.createElement("div");d.innerHTML=evMem(blocks().length===0,c);mem.appendChild(d.firstChild);refresh()}
  function apply(quiet){var pc=document.getElementById("ev9-pc");if(!pc){fee();return}var code=pc.value.trim(),pm=document.getElementById("ev9-pm");
    if(!code){EVP=null;pm.textContent="";fee();return}
    if(!quiet){pm.className="ev9-pm";pm.textContent="Checking..."}
    evPost({action:"promo",event_id:key,event_config:c,code:code,members:blocks().length}).then(function(r){
      if(r&&r.ok){EVP=r;pm.className="ev9-pm ok";pm.textContent="Promo "+r.code+" applied. You save "+evMoney(r.discount)}
      else{EVP=null;pm.className="ev9-pm bad";pm.textContent=(r&&r.error)||"Could not check the code."}
      fee()}).catch(function(){EVP=null;pm.className="ev9-pm bad";pm.textContent="Network problem. Try again.";fee()})}
  var both=c.reg_type==="both";function soloMode(){var m=document.getElementById("ev9-mode");return both&&(!m||m.value==="solo")}
  function setMode(){var solo=soloMode(),tn=document.getElementById("ev9-tn"),ab2=document.getElementById("ev9-add");if(tn){tn.style.display=solo?"none":"";tn.querySelector("input").required=!solo}if(ab2)ab2.style.display=solo?"none":"";while(blocks().length>(solo?1:minM))blocks()[blocks().length-1].remove();while(blocks().length<(solo?1:minM))addM();refresh()}
  for(var q=0;q<(both?1:minM);q++)addM();
  var modeSel=document.getElementById("ev9-mode");if(modeSel){modeSel.onchange=setMode;setMode()}
  var apb=document.getElementById("ev9-ap");if(apb)apb.onclick=function(){apply(false)};
  document.getElementById("ev9-pc").oninput=function(){if(EVP){EVP=null;document.getElementById("ev9-pm").textContent="";fee()}};
  var ab=document.getElementById("ev9-add");if(ab)ab.onclick=function(){if(blocks().length<maxM)addM()};
  mem.onclick=function(ev){var t=ev.target;if(t&&t.hasAttribute&&t.hasAttribute("data-rm")){var b=t.closest("[data-m]");if(b){b.remove();refresh()}}};
  [].forEach.call(document.querySelectorAll(".ev9-sc"),function(b){b.onclick=function(){document.getElementById(b.dataset.go).scrollIntoView({behavior:"smooth",block:"start"})}});
  if(window.IntersectionObserver){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){[].forEach.call(document.querySelectorAll(".ev9-sc"),function(b){b.classList.toggle("on",b.dataset.go===x.target.id)})}})},{rootMargin:"-30% 0px -60% 0px"});io.observe(document.getElementById("ev9s1"));io.observe(document.getElementById("ev9s2"))}
  function say(t,k){msg.className=k||"";msg.textContent=t}
  f.onsubmit=function(ev){
    ev.preventDefault();
    if(f.website.value)return;
    if(!f.reportValidity())return;
    var bs=blocks(),ms=bs.map(function(b){var g=function(n){var x=b.querySelector('[data-f="'+n+'"]');return x?String(x.value).trim():""};return {name:g("name"),student_id:g("student_id"),year:g("year"),dept:g("dept"),tshirt:g("tshirt"),email:g("email"),phone:g("phone")}});
    var seen={};for(var i=0;i<ms.length;i++){var k=ms[i].student_id.toLowerCase();if(seen[k]){say("Student ID "+ms[i].student_id+" is used twice in this team.","bad");return}seen[k]=1}
    if(ms.length<(soloMode()?1:minM)){say("Add at least "+minM+" members.","bad");return}
    var btn=document.getElementById("ev9-sub");btn.disabled=true;say("Submitting. Please wait...","");
    Promise.all(bs.map(function(b){var x=b.querySelector('[data-f="photo"]');return evPhoto(x&&x.files[0])})).then(function(ph){
      ms.forEach(function(m,i){m.photo=ph[i]});
      return evPost({action:"register",event_id:key,reg_mode:soloMode()?"solo":"team",team_name:(team&&!soloMode())?f.team.value.trim():"",institute:f.institute.value.trim(),referral:f.referral?f.referral.value.trim():"",promo:document.getElementById("ev9-pc")?document.getElementById("ev9-pc").value.trim():"",event_config:c,trx_id:f.trx?f.trx.value.trim():"",members:ms,client_id:cid,hp:""})
    }).then(function(r){
      if(r&&r.ok){evDone(e,c,r,team,ms[0],f.institute.value.trim())}
      else{say((r&&r.error)||"Could not submit. Please try again.","bad");btn.disabled=false}
    }).catch(function(er){say(er&&er.message&&!/JSON|fetch|network/i.test(er.message)?er.message:"Could not reach the server. Check your internet and try again.","bad");btn.disabled=false});
  };
}
function evDone(e,c,r,team,lead,inst){
  var kv=function(a,b){return '<div class="ev9-kv"><span class="muted">'+a+'</span><b>'+b+'</b></div>'};
  setApp('<section class="sec ev9"><div class="wrap"><div class="ev9-card ev9-okc"><div class="ev9-okic">'+I("check",40)+'</div><h2 class="ev9-h" style="font-size:28px">Registration received</h2><p class="muted" style="margin:0">Your registration ID</p><div class="ev9-id">'+esc(r.reg_id)+'</div>'
   +kv("Event",esc(e.title))+(team?kv("Team",esc(lead.name)+"'s team"):kv("Name",esc(lead.name)))+kv("Institute",esc(inst))+kv("Total to pay",r.total>0?evMoney(r.total):"Free")
   +(r.total>0&&r.pay_info?'<div class="ev9-pay"><b>How to pay</b><br>'+esc(r.pay_info)+'<br><span class="muted">Keep the TrxID and mention ID '+esc(r.reg_id)+'.</span></div>':"")
   +'<p class="muted">Take a screenshot of this page. Keep your registration ID safe.</p><a class="ev9-cta" href="/#event/'+esc(evKey(e))+'">Back to event</a></div></div></section>');
  window.scrollTo(0,0);
}
/* nav: if the menu does not fit in one line (any phone / small laptop) it turns into the burger menu by itself */
function fitNav(){document.body.classList.remove('navc')}/* v150: home bar options never move into hamburger; nav stays inline (scrolls sideways only if extremely tight) */
window.addEventListener('resize',fitNav);window.addEventListener('load',fitNav);setTimeout(fitNav,300);setTimeout(fitNav,1500);
/* admin: home page cards (About / What we do / Facilities) */
var SC=[],SCE=null,SCS={about:'About the club',activities:'What we do',facilities:'Facilities',strategy:'Our strategy'};
function siteAdm(b){
  sb.from('site_cards').select('*').order('section').order('sort_order').then(function(r){
    if(r.error){b.innerHTML='<div class="msg bad">'+esc(r.error.message)+' - run supabase-portal.sql once.</div>';return}
    SC=r.data||[];var C=SCE||{},F=admFld,IC=['target','eye','landmark','wrench','hardhat','trophy','mic','heart','briefcase','monitor','flask','ruler','book','presentation','cap','calendar','users','globe','megaphone','clipboard','wallet','check','user','house'];
    b.innerHTML='<div class="two"><form class="f" id="scf"><span class="tag">'+(C.id?'EDIT CARD':'ADD CARD')+'</span><h3 style="font-size:20px;margin:8px 0 2px">Home page cards</h3><p class="muted" style="margin:0">If a section has at least one card here , those cards replace the default ones of that section.</p>'
      +F('Section','section',SCS[C.section]||'About the club',{sel:['About the club','What we do','Facilities','Our strategy']})
      +F('Icon','icon',C.icon||'target',{sel:IC})+F('Title *','title',C.title,{req:1})+F('Text','body',C.body,{ta:1})+F('Order (small number first)','sort_order',C.sort_order==null?100:C.sort_order,{t:'number'})
      +'<button class="btn sm" style="margin-top:12px">'+(C.id?'Save changes':'Add card')+'</button>'+(C.id?' <button type="button" class="btn sm lt" onclick="SCE=null;admRender()">Cancel</button>':'')+'<div id="scm"></div></form>'
      +'<div class="adm-card tw"><table class="t" data-sort="site_cards"><tr><th>Section</th><th>Card</th><th></th></tr>'+(SC.map(function(c,i){return '<tr data-id="'+c.id+'"><td>'+esc(SCS[c.section]||c.section)+'</td><td><b>'+esc(c.title)+'</b><div class="muted">'+esc((c.body||'').slice(0,70))+'</div></td><td><button class="btn sm lt" onclick="SCE=SC['+i+'];admRender()">Edit</button> <button class="btn sm bad" onclick="scDel(\''+c.id+'\')">Delete</button></td></tr>'}).join('')||'<tr><td colspan="3" class="muted">No custom cards yet. The default cards are showing.</td></tr>')+'</table></div></div>';
    $('#scf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),sec='about';Object.keys(SCS).forEach(function(k){if(SCS[k]===d.get('section'))sec=k});
      var row={section:sec,icon:d.get('icon'),title:(d.get('title')||'').trim(),body:(d.get('body')||'').trim(),sort_order:parseInt(d.get('sort_order'),10)||100,is_published:true};
      var q=C.id?sb.from('site_cards').update(row).eq('id',C.id):sb.from('site_cards').insert(row);
      q.then(function(x){if(x.error){$('#scm').innerHTML='<div class="msg bad">'+esc(x.error.message)+'</div>';return}SCE=null;admRender()})}})}
function scDel(id){if(!confirm('Delete this card?'))return;sb.from('site_cards').delete().eq('id',id).then(function(){admRender()})}
/* admin: link the shared Student / Teacher login (no SQL needed) */
function plogAdm(b){
  Promise.resolve(sb.rpc('admin_portal_accounts')).then(function(r){
    var L=r.error?[]:(r.data||[]);
    b.innerHTML='<div class="two"><form class="f" id="plf"><span class="tag">SHARED LOGINS</span><h3 style="font-size:20px;margin:8px 0 2px">Student / Teacher login</h3><p class="muted" style="margin:0">1) Supabase &gt; Authentication &gt; Users &gt; Add user (tick Auto Confirm). 2) Type that same email here and choose the panel.</p>'
      +'<label>Login email</label><input name="email" type="email" required><label>Panel</label><select name="role"><option value="student">Student panel</option><option value="teacher">Teacher panel</option><option value="none">Remove (no panel)</option></select><button class="btn sm" style="margin-top:12px">Link</button><div id="plm2">'+(r.error?'<div class="msg bad">'+esc(r.error.message)+' - run supabase-portal.sql once.</div>':'')+'</div></form>'
      +'<div class="adm-card tw"><table class="t"><tr><th>Email</th><th>Panel</th></tr>'+(L.map(function(x){return '<tr><td>'+esc(x.email)+'</td><td><span class="tag">'+esc(x.role)+'</span></td></tr>'}).join('')||'<tr><td colspan="2" class="muted">No login linked yet.</td></tr>')+'</table></div></div>';
    $('#plf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target);sb.rpc('admin_set_portal_account',{p_email:d.get('email').trim(),p_role:d.get('role')}).then(function(x){if(x.error){$('#plm2').innerHTML='<div class="msg bad">'+esc(x.error.message==='NO_SUCH_USER'?'No Supabase user with this email. Add it in Authentication > Users first.':x.error.message)+'</div>';return}admRender()})}})}

/* ===== v8: MEMBER PANEL. Every member has his OWN login; what he can open depends on his position(s) ===== */
var PERM_LBL={'m.profile':'See and update my own profile','m.card':'See my Membership ID card','m.notices':'Member-only notices','m.events':'Register for events','m.history':'My participation and registration history','m.certs':'Download my certificates','m.resources':'Educational resources','m.feedback':'Send feedback and suggestions',
 'x.tasks':'Assigned tasks (see and update)','x.meetings':'Meeting schedule','x.reports':'Submit meeting / activity reports','x.docs':'Committee internal documents','x.participants':'Event participant list',
 'o.fin':'See income and expense','o.att':'Mark attendance','o.post':'Post notices','o.event':'Add events','o.team':'Committee and who does what','o.reports':'Read reports and feedback','o.meet':'Manage meeting schedule','o.docs':'Manage internal documents','o.cert':'Issue certificates'};
var PERM_GRP=[['General Member',['m.profile','m.card','m.notices','m.events','m.history','m.certs','m.resources','m.feedback']],['Executive',['x.tasks','x.meetings','x.reports','x.docs','x.participants']],['Officer / management',['o.fin','o.att','o.post','o.event','o.team','o.reports','o.meet','o.docs','o.cert']]];
var MP_NAV=[['home','Home','house',''],['profile','My Profile','user','m.profile'],['card','My ID Card','user','m.card'],['history','My History','clipboard','m.history'],['certs','Certificates','check','m.certs'],['res','Resources','book','m.resources'],['feedback','Feedback','mic','m.feedback'],
 ['tasks','My Tasks','clipboard','x.tasks'],['meetings','Meetings','calendar','x.meetings'],['reports','Submit Report','clipboard','x.reports'],['docs','Documents','book','x.docs'],['parts','Participants','users','x.participants'],
 ['fin','Income & Expense','wallet','o.fin'],['att','Attendance','check','o.att'],['post','Post Notice','megaphone','o.post'],['addev','Add Event','calendar','o.event'],['team','Committee & Tasks','users','o.team'],['inbox','Reports & Feedback','mic','o.reports'],['meet','Manage Meetings','calendar','o.meet'],['mdocs','Manage Documents','book','o.docs'],['cert','Issue Certificate','check','o.cert'],['events','Events','calendar','m.events'],['notices','Notices','megaphone','m.notices']];
function mpRender(){
  var P=PME.perms||[],items=MP_NAV.filter(function(x){return !x[3]||P.indexOf(x[3])>-1}).concat([['_site','Public Site','globe'],['_out','Logout','logout']]);
  if(!items.some(function(x){return x[0]===PTAB}))PTAB='home';
  $('#adm-nav').innerHTML='<div class="adm-lbl">'+dashName()+'</div>'+items.map(function(x){return '<a data-t="'+x[0]+'" title="'+x[1]+'" class="'+(PTAB===x[0]?'on':'')+'">'+I(x[2],20)+'<span>'+x[1]+'</span></a>'}).join('');
  $('#adm-h').textContent=(items.filter(function(x){return x[0]===PTAB})[0]||[])[1]||'';
  var b=$('#adm-body');b.innerHTML=SKEL;(MPV[PTAB]||function(){})(b)}
function mpMsg(id,x,ok){var m=$('#'+id);if(m)m.innerHTML=x?'<div class="msg bad">'+esc(perr(x))+'</div>':'<div class="msg ok">'+(ok||'Saved')+'</div>'}
function mpTable(h,rows,empty){return rows.length?'<div class="adm-card tw"><table class="t"><tr>'+h.map(function(x){return '<th>'+x+'</th>'}).join('')+'</tr>'+rows.join('')+'</table></div>':'<p class="muted">'+(empty||'Nothing yet.')+'</p>'}
function mpReg(el){sb.rpc('me_register_event',{p_event:el.dataset.id,p_on:el.dataset.on==='1'}).then(function(x){if(x.error)alert(perr(x.error));MPV.events($('#adm-body'))})}
var MPV={};
MPV.home=function(b){var P=PME.perms||[];
  b.innerHTML='<div class="adm-card" style="padding:16px;display:flex;gap:16px;align-items:center;margin-bottom:16px">'+(PME.photo_url?'<img loading="lazy" decoding="async" src="'+safeUrl(PME.photo_url)+'" style="width:72px;height:72px;border-radius:16px;object-fit:cover">':'')+'<div><h2 style="margin:0">Welcome, '+esc(PME.full_name)+'</h2><div class="muted">'+esc(PME.position||PME.member_type||'')+(PME.batch?' &bull; Batch '+esc(PME.batch):'')+' &bull; '+esc(PME.member_code||'')+'</div></div></div>'
   +'<div class="adm-card" style="padding:16px;margin-bottom:16px"><h3 style="margin-top:0">What you can do here</h3><div>'+P.map(function(k){return '<span class="tag" style="margin:0 6px 6px 0">'+esc(PERM_LBL[k]||k)+'</span>'}).join('')+'</div></div>'
   +'<div class="adm-card" style="padding:16px"><h3 style="margin-top:0">Latest notices</h3><div id="mh">Loading...</div></div>';
  if(P.indexOf('m.notices')>-1)pNot().then(function(r){$('#mh').innerHTML=r.error?esc(perr(r.error)):noticeBox((r.data||[]).slice(0,4))});else $('#mh').innerHTML='<p class="muted">-</p>'};
MPV.profile=function(b){sb.rpc('me_profile').then(function(r){if(r.error){pErrBox(b,r.error);return}var m=r.data,F=admFld;
  b.innerHTML='<div class="two"><form class="f f2" id="mpf"><span class="tag">MY PROFILE</span><h3 style="font-size:20px;margin:8px 0 2px">'+esc(m.full_name)+'</h3><p class="muted" style="margin:0">'+esc(m.student_id||'')+' &bull; Batch '+esc(m.batch||'-')+'. Name, ID, batch and position are changed by the admin only.</p><div class="f2g">'
   +F('Phone','phone',m.phone,{t:'tel'})+F('Email','email',m.email,{t:'email'})+F('Blood group','blood_group',m.blood_group||'',{sel:['','A+','A-','B+','B-','AB+','AB-','O+','O-']})
   +F('Facebook link','facebook_url',m.facebook_url,{t:'url',ph:'https://facebook.com/...'})+F('LinkedIn link','linkedin_url',m.linkedin_url,{t:'url',ph:'https://linkedin.com/in/...'})+'</div><button class="btn sm" style="margin-top:12px">Save</button><div id="mpm"></div></form><div id="mpw"></div></div>';
  pwChangeView($('#mpw'),'Member');
  $('#mpf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target);sb.rpc('me_update_profile',{p_phone:d.get('phone')||'',p_email:d.get('email')||'',p_fb:d.get('facebook_url')||'',p_li:d.get('linkedin_url')||'',p_blood:d.get('blood_group')||''}).then(function(x){mpMsg('mpm',x.error)})}})};
MPV.card=function(b){b.innerHTML='<div id="cw"></div>';sb.rpc('me_card').then(function(r){if(r.error){pErrBox(b,r.error);return}showCard(r.data)})};
MPV.notices=function(b){pNot().then(function(r){b.innerHTML=r.error?'<div class="msg bad">'+esc(perr(r.error))+'</div>':'<div class="adm-card" style="padding:16px;max-width:820px">'+noticeBox(r.data||[])+'</div>'})};
MPV.events=function(b){sb.rpc('me_events').then(function(r){if(r.error){pErrBox(b,r.error);return}var L=r.data||[];
  b.innerHTML=L.length?'<div class="grid">'+L.map(function(e){return '<div class="card">'+(e.cover_url?'<img loading="lazy" decoding="async" class="ph" style="aspect-ratio:16/9" src="'+safeUrl(e.cover_url)+'">':'')+'<div class="b"><span class="tag">'+esc(e.category||'Event')+'</span><h3>'+esc(e.title)+'</h3><div class="muted">'+fmtDT(e.event_date)+(e.venue?' &bull; '+esc(e.venue):'')+'</div><p class="muted">'+esc((e.description||'').slice(0,140))+'</p>'+evTimer(e)+'<button class="btn sm'+(e.registered?' lt':(evRegOpen(e)?'':' evdis'))+'"'+(e.registered?'':' data-evreg="'+esc(String(e.id))+'"')+' data-id="'+e.id+'" data-on="'+(e.registered?0:1)+'" onclick="mpReg(this)">'+(e.registered?'Cancel registration':(evRegOpen(e)?'Register me':'Registration closed'))+'</button>'+(e.registration_url?' <a class="btn sm lt" target="_blank" rel="noopener" href="'+safeUrl(e.registration_url)+'">Event link</a>':'')+'</div></div>'}).join('')+'</div>':'<p class="muted">No event yet.</p>'})};
MPV.history=function(b){sb.rpc('me_history').then(function(r){if(r.error){pErrBox(b,r.error);return}var d=r.data;
  b.innerHTML='<h3 style="margin:0 0 8px">My event registrations</h3>'+mpTable(['Event','Event date','Registered on'],(d.regs||[]).map(function(x){return '<tr><td><b>'+esc(x.title)+'</b></td><td>'+fmtDT(x.event_date)+'</td><td>'+fmt(x.registered_at)+'</td></tr>'}),'No registration yet.')
   +'<h3 style="margin:22px 0 8px">My attendance</h3>'+mpTable(['Date','Session','Status'],(d.att||[]).map(function(x){return '<tr><td>'+fmt(x.date)+'</td><td><b>'+esc(x.title)+'</b></td><td><span class="tag">'+esc(x.status)+'</span></td></tr>'}),'No attendance record yet.')})};
MPV.certs=function(b){sb.rpc('me_certs').then(function(r){if(r.error){pErrBox(b,r.error);return}
  b.innerHTML=mpTable(['Certificate','Issued','Download'],(r.data||[]).map(function(x){return '<tr><td><b>'+esc(x.title)+'</b></td><td>'+fmt(x.issued_at)+'</td><td>'+(x.url?'<a class="btn sm" target="_blank" rel="noopener" href="'+safeUrl(x.url)+'">Download</a>':'-')+'</td></tr>'}),'No certificate issued to you yet.')})};
MPV.res=function(b){pvRes(b)};
MPV.feedback=function(b){b.innerHTML='<form class="f" id="mff" style="max-width:560px"><span class="tag">FEEDBACK</span><h3 style="font-size:20px;margin:8px 0 2px">Feedback and suggestions</h3><p class="muted" style="margin:0">Your message goes to the club committee.</p><label>Message</label><textarea name="m" rows="5" required maxlength="1500"></textarea><button class="btn sm" style="margin-top:12px">Send</button><div id="mfm"></div></form>';
  $('#mff').onsubmit=function(e){e.preventDefault();sb.rpc('me_feedback',{p_msg:new FormData(e.target).get('m')}).then(function(x){mpMsg('mfm',x.error,'Sent. Thank you!');if(!x.error)e.target.reset()})}};
MPV.tasks=function(b){pvTasks(b)};
MPV.meetings=function(b){sb.rpc('meetings_list').then(function(r){if(r.error){pErrBox(b,r.error);return}
  b.innerHTML=mpTable(['Meeting','When','Place','Note'],(r.data||[]).map(function(x){return '<tr><td><b>'+esc(x.title)+'</b></td><td>'+(x.meet_at?fmtDT(x.meet_at):'-')+'</td><td>'+esc(x.place||'-')+'</td><td style="white-space:normal">'+esc(x.note||'')+'</td></tr>'}),'No meeting scheduled.')})};
MPV.reports=function(b){b.innerHTML='<form class="f" id="mrf" style="max-width:640px"><span class="tag">REPORT</span><h3 style="font-size:20px;margin:8px 0 2px">Submit a report</h3><label>Type</label><select name="k"><option value="meeting">Meeting report</option><option value="activity">Activity report</option></select><label>Title *</label><input name="t" required maxlength="150"><label>Details</label><textarea name="b" rows="7" maxlength="5000"></textarea><button class="btn sm" style="margin-top:12px">Submit</button><div id="mrm"></div></form>';
  $('#mrf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target);sb.rpc('report_submit',{p_kind:d.get('k'),p_title:d.get('t'),p_body:d.get('b')||''}).then(function(x){mpMsg('mrm',x.error,'Report submitted.');if(!x.error)e.target.reset()})}};
MPV.docs=function(b){sb.rpc('docs_list').then(function(r){if(r.error){pErrBox(b,r.error);return}
  b.innerHTML=mpTable(['Document','Note','Open'],(r.data||[]).map(function(x){return '<tr><td><b>'+esc(x.title)+'</b></td><td style="white-space:normal">'+esc(x.note||'')+'</td><td><a class="btn sm" target="_blank" rel="noopener" href="'+safeUrl(x.url)+'">Open</a></td></tr>'}),'No document yet.')})};
MPV.parts=function(b){sb.rpc('me_events').then(function(r){if(r.error){pErrBox(b,r.error);return}var L=r.data||[];
  b.innerHTML='<div class="adm-card" style="padding:16px;max-width:720px"><label>Choose an event</label><select id="pse"><option value="">-</option>'+L.map(function(e){return '<option value="'+e.id+'">'+esc(e.title)+'</option>'}).join('')+'</select><div id="psl" style="margin-top:14px"></div></div>';
  $('#pse').onchange=function(){var v=this.value;if(!v){$('#psl').innerHTML='';return}sb.rpc('event_participants',{p_event:v}).then(function(x){$('#psl').innerHTML=x.error?'<div class="msg bad">'+esc(perr(x.error))+'</div>':mpTable(['Name','Student ID','Batch','Registered'],(x.data||[]).map(function(p){return '<tr><td><b>'+esc(p.full_name)+'</b></td><td>'+esc(p.student_id||'')+'</td><td>'+esc(p.batch||'')+'</td><td>'+fmt(p.registered_at)+'</td></tr>'}),'Nobody registered yet.')})}})};
MPV.fin=function(b){pvFin(b)};MPV.att=function(b){pvAttendance(b)};MPV.post=function(b){pvNotices(b)};MPV.team=function(b){pvTeam(b)};
MPV.addev=function(b){var F=admFld;b.innerHTML='<form class="f f2" id="aef" style="max-width:720px"><span class="tag">EVENT</span><h3 style="font-size:20px;margin:8px 0 2px">Add an event (shows on the website)</h3><div class="f2g">'+F('Title *','title','',{req:1})+F('Category','category','Workshop')+F('Date and time','event_date','',{t:'datetime-local'})+F('Event ends (optional)','end_date','',{t:'datetime-local'})+F('Registration deadline (optional)','reg_deadline','',{t:'datetime-local'})+F('Venue','venue','')+F('Cover image link','cover_url','',{t:'url'})+F('Registration link','registration_url','',{t:'url'})+'<div class="fl full"><label>Description</label><textarea name="description" rows="4"></textarea></div></div><button class="btn sm" style="margin-top:12px">Publish event</button><div id="aem"></div></form>';
  $('#aef').onsubmit=function(e){e.preventDefault();var parsed=eventFormData(e.target);if(parsed.error){mpMsg('aem',{message:parsed.error});return}var d=parsed.data;sb.rpc('officer_add_event',{p_title:d.title,p_category:d.category||'',p_date:d.event_date,p_venue:d.venue||'',p_cover:d.cover_url||'',p_reg:d.registration_url||'',p_desc:d.description||'',p_end:d.end_date||null,p_deadline:d.reg_deadline||null}).then(function(x){mpMsg('aem',x.error?{message:setupErrText(x.error)}:null,'Event published.');if(!x.error)e.target.reset()})}};
MPV.inbox=function(b){sb.rpc('reports_inbox').then(function(r){if(r.error){pErrBox(b,r.error);return}var d=r.data;
  b.innerHTML='<h3 style="margin:0 0 8px">Reports</h3>'+mpTable(['Type','Title','From','Date'],(d.reports||[]).map(function(x){return '<tr><td><span class="tag">'+esc(x.kind)+'</span></td><td style="white-space:normal;min-width:220px"><b>'+esc(x.title)+'</b><br>'+esc(x.body||'')+'</td><td>'+esc(x.by||'-')+'<div class="muted">'+esc(x.position||'')+'</div></td><td>'+fmt(x.at)+'</td></tr>'}),'No report yet.')
   +'<h3 style="margin:22px 0 8px">Feedback</h3>'+mpTable(['Message','From','Date'],(d.feedback||[]).map(function(x){return '<tr><td style="white-space:normal;min-width:240px">'+esc(x.message)+'</td><td>'+esc(x.by||'-')+'</td><td>'+fmt(x.at)+'</td></tr>'}),'No feedback yet.')})};
MPV.meet=function(b){var F=admFld;sb.rpc('meetings_list').then(function(r){if(r.error){pErrBox(b,r.error);return}var L=r.data||[];
  b.innerHTML='<div class="two"><form class="f" id="mmf"><span class="tag">MEETING</span><h3 style="font-size:20px;margin:8px 0 2px">Add a meeting</h3>'+F('Title *','title','',{req:1})+F('Date and time','meet_at','',{t:'datetime-local'})+F('Place','place','')+F('Note','note','',{ta:1})+'<button class="btn sm" style="margin-top:12px">Add</button><div id="mmm"></div></form>'
   +'<div>'+mpTable(['Meeting','When',''],L.map(function(x){return '<tr><td><b>'+esc(x.title)+'</b><div class="muted">'+esc(x.place||'')+'</div></td><td>'+(x.meet_at?fmtDT(x.meet_at):'-')+'</td><td><button class="btn sm bad" data-id="'+x.id+'" onclick="mpDel(\'meeting_delete\',this)">Delete</button></td></tr>'}),'No meeting yet.')+'</div></div>';
  $('#mmf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target);sb.rpc('meeting_add',{p_title:d.get('title'),p_at:d.get('meet_at')?new Date(d.get('meet_at')).toISOString():null,p_place:d.get('place')||'',p_note:d.get('note')||''}).then(function(x){if(x.error){mpMsg('mmm',x.error);return}MPV.meet(b)})}})};
MPV.mdocs=function(b){var F=admFld;sb.rpc('docs_list').then(function(r){if(r.error){pErrBox(b,r.error);return}var L=r.data||[];
  b.innerHTML='<div class="two"><form class="f" id="mdf"><span class="tag">DOCUMENT</span><h3 style="font-size:20px;margin:8px 0 2px">Add an internal document</h3><p class="muted" style="margin:0">Keep the file on Google Drive / Docs and paste its link. It uses no website storage.</p>'+F('Title *','title','',{req:1})+F('Link (https://...) *','url','',{t:'url',req:1})+F('Note','note','',{ta:1})+'<button class="btn sm" style="margin-top:12px">Add</button><div id="mdm"></div></form>'
   +'<div>'+mpTable(['Document',''],L.map(function(x){return '<tr><td><b>'+esc(x.title)+'</b><div class="muted">'+esc(x.note||'')+'</div></td><td><a class="btn sm lt" target="_blank" rel="noopener" href="'+safeUrl(x.url)+'">Open</a> <button class="btn sm bad" data-id="'+x.id+'" onclick="mpDel(\'doc_delete\',this)">Delete</button></td></tr>'}),'No document yet.')+'</div></div>';
  $('#mdf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target);sb.rpc('doc_add',{p_title:d.get('title'),p_url:d.get('url'),p_note:d.get('note')||''}).then(function(x){if(x.error){mpMsg('mdm',x.error);return}MPV.mdocs(b)})}})};
MPV.cert=function(b){sb.rpc('cert_members').then(function(r){if(r.error){pErrBox(b,r.error);return}var L=r.data||[];
  b.innerHTML='<form class="f" id="mcf" style="max-width:560px"><span class="tag">CERTIFICATE</span><h3 style="font-size:20px;margin:8px 0 2px">Issue a certificate</h3><p class="muted" style="margin:0">Keep the certificate file on Google Drive and paste its link. The member downloads it from his panel.</p><label>Member</label><select name="m" required><option value="">-</option>'+L.map(function(m){return '<option value="'+m.id+'">'+esc(m.name)+' ('+esc(m.student_id||'')+')</option>'}).join('')+'</select><label>Certificate title *</label><input name="t" required><label>Link (https://...) *</label><input name="u" type="url" required><button class="btn sm" style="margin-top:12px">Issue</button><div id="mcm"></div></form>';
  $('#mcf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target);sb.rpc('cert_issue',{p_member:d.get('m'),p_title:d.get('t'),p_url:d.get('u')}).then(function(x){mpMsg('mcm',x.error,'Certificate issued.');if(!x.error)e.target.reset()})}})};
function mpDel(fn,el){if(!confirm('Delete?'))return;var a=fn==='meeting_delete'?{p_id:el.dataset.id}:{p_id:el.dataset.id};sb.rpc(fn,a).then(function(x){if(x.error)alert(perr(x.error));MPV[fn==='meeting_delete'?'meet':'mdocs']($('#adm-body'))})}
/* admin: who gets what */
function rolesAdm(b){sb.from('role_perms').select('*').order('role').then(function(r){
  if(r.error){b.innerHTML='<div class="msg bad">'+esc(r.error.message)+' - run supabase-portal.sql once.</div>';return}
  var R=r.data||[];
  b.innerHTML='<div class="adm-card" style="padding:16px;max-width:900px;margin-bottom:16px"><p class="muted" style="margin:0">Every member makes his <b>own login</b> from <a href="/#member" target="_blank">Member Panel</a> (Student ID + phone + his own email and password), so every person has a different password. His access comes from his position. <b>Two positions = both accesses together.</b> Tick / untick below, it saves at once.</p></div>'
   +R.map(function(x){return '<details class="adm-card" style="padding:14px 16px;margin-bottom:10px;max-width:900px"><summary style="cursor:pointer"><b>'+esc(x.role)+'</b> <span class="muted">('+x.perms.length+' permissions)</span></summary>'+PERM_GRP.map(function(g){return '<div style="margin-top:12px"><small class="muted">'+g[0]+'</small>'+g[1].map(function(k){return '<label style="display:flex;gap:10px;align-items:center;padding:5px 0;cursor:pointer"><input type="checkbox" data-r="'+esc(x.role)+'" data-k="'+k+'" '+(x.perms.indexOf(k)>-1?'checked':'')+' style="width:18px;height:18px"><span>'+esc(PERM_LBL[k])+'</span></label>'}).join('')+'</div>'}).join('')+'</details>'}).join('')
   +'<form class="f" id="rnf" style="max-width:420px"><label>Add a new role / position name</label><input name="role" required><button class="btn sm" style="margin-top:10px">Add role</button></form><div id="rpm"></div>';
  b.querySelectorAll('input[data-k]').forEach(function(el){el.onchange=function(){var role=this.dataset.r,row=R.filter(function(z){return z.role===role})[0],a=row.perms.slice(),k=this.dataset.k,i=a.indexOf(k);if(this.checked&&i<0)a.push(k);if(!this.checked&&i>-1)a.splice(i,1);row.perms=a;sb.from('role_perms').update({perms:a}).eq('role',role).then(function(x){$('#rpm').innerHTML=x.error?'<div class="msg bad">'+esc(x.error.message)+'</div>':'<div class="msg ok">Saved</div>'})}});
  $('#rnf').onsubmit=function(e){e.preventDefault();var nm=new FormData(e.target).get('role').trim();sb.from('role_perms').insert({role:nm,perms:PERM_GRP[0][1]}).then(function(x){if(x.error){$('#rpm').innerHTML='<div class="msg bad">'+esc(x.error.message)+'</div>';return}rolesAdm(b)})}})}
function unlinkM(id){if(!confirm('Remove this member\'s login link? He can create a new login again.'))return;sb.rpc('admin_unlink_member',{p_member:id}).then(function(x){alert(x.error?x.error.message:'Done');adminView()})}

/* ===== committee from Blogger posts (label: committee) ===== */
var FBI='<img loading="lazy" decoding="async" class="sic" alt="Facebook" src="images/img-d1bd434b82.png">',LII='<img loading="lazy" decoding="async" class="sic" alt="LinkedIn" src="images/img-f1ffec7944.png">';
function parseCom(e){
  var h=(e.content&&e.content.$t)||'',im=/<img[^>]+src=["']([^"']+)["']/i.exec(h);
  var tx=h.replace(/<a [^>]*href=["']([^"']+)["'][^>]*>[\s\S]*?<\/a>/gi,' $1 ').replace(/<\/(p|div|li|h\d)>|<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&');
  var K={},rest=[];
  tx.split('\n').forEach(function(l){l=l.replace(/\s+/g,' ').trim();if(!l)return;var m=/^(position|batch|session|order|facebook|linkedin|bio|id|photo|department)\s*[:\uff1a-]\s*(.+)$/i.exec(l);if(m)K[m[1].toLowerCase()]=m[2].trim();else rest.push(l)});
  var u=function(v){var m=/https?:\/\/\S+/.exec(v||'');return m?m[0]:''};
  var ph=u(K.photo)||(im?im[1]:'');if(ph)ph=ph.replace(/\/s\d+(-c)?\//,'/s600/');
  return {full_name:e.title.$t,position:K.position||'Member',batch:K.batch||'',committee_year:K.session||'',position_rank:parseInt(K.order,10)||50,
    bio:K.bio||rest.join(' ').slice(0,300),photo_url:ph,facebook_url:u(K.facebook),linkedin_url:u(K.linkedin),member_code:K.id||'',_blog:1}}
function blogCommittee(){return blogJson('committee',60).then(function(j){return ((j.feed&&j.feed.entry)||[]).map(parseCom)}).catch(function(){return []})}
function getCommittee(){
  var a=sb?Promise.resolve(sb.rpc('committee_list')).then(function(x){if(!x.error&&Array.isArray(x.data))return x.data;return Promise.resolve(sb.from('public_members').select('*').lt('position_rank',100).order('position_rank')).then(function(y){return y.data||[]})}).catch(function(){return []}):Promise.resolve([]);
  return Promise.all([a,blogCommittee()]).then(function(r){var seen={},out=[];r[1].concat(r[0]).forEach(function(m){var k=String(m.full_name||'').trim().toLowerCase();if(k&&seen[k])return;seen[k]=1;out.push(m)});out.sort(function(x,y){return (x.position_rank||100)-(y.position_rank||100)});return {data:out}})}

init();

/* ===== v7: ID + password logins, accounts manager, teacher Bills / Transactions / Duties, event duties, private certificates ===== */
/* v26 portal switch: ek portal e login thaka obosthay onno portal e gele ager account auto logout.
   Login form e jar ID/password deya hobe, sei account ei login hobe (FRESH_LOGIN). */
var FRESH_LOGIN=false;
function signOutLocal(){
  SESSION=null;PME=null;
  if(!sb)return Promise.resolve();
  return sb.auth.getSession().then(function(r){
    if(!r.data||!r.data.session)return null;
    return sb.auth.signOut({scope:'local'}).catch(function(){return null});
  }).then(function(){
    try{Object.keys(localStorage).forEach(function(k){if(/^sb-.*-auth-token/.test(k))localStorage.removeItem(k)})}catch(e){}
  }).catch(function(){});
}
function switchAccount(role){signOutLocal().then(function(){if(role==='admin')loginView();else portalLogin(role)})}
function loginEmail(id){var s=String(id||"").trim().toLowerCase().replace(/[^a-z0-9._-]+/g,"-").replace(/^-+|-+$/g,"");return s?s+"@"+(CFG.PORTAL_DOMAIN||"login.sucec.club"):""}
function idLogin(role,id,pw){
  id=String(id||"").trim();
  if(!id)return Promise.resolve({error:{message:"Type your login ID."}});
  if(id.indexOf("@")>0)return roleLogin(role,id,pw);
  var em=loginEmail(id);if(!em)return Promise.resolve({error:{message:"Type your login ID."}});
  return signOutLocal().then(function(){return sb.auth.signInWithPassword({email:em,password:pw})}).then(function(x){if(x.error&&!/rate|many/i.test(x.error.message||""))x.error={message:"Wrong login ID or password."};return x});
}
function acctOn(){return !!CFG.ACCT_URL&&String(CFG.ACCT_URL).indexOf("http")===0}
function acctRaw(action,data,token){return fetch(CFG.ACCT_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:action,token:token||"",data:data||{}})}).then(function(r){return r.json()})}
function acctPost(action,data){return sb.auth.getSession().then(function(s){return acctRaw(action,data,(s.data&&s.data.session)?s.data.session.access_token:"")})}
function strongPw(p){return typeof p==="string"&&p.length>=10&&/[A-Za-z]/.test(p)&&/\d/.test(p)}
function portalLogin(role){
  var R=({teacher:"Teachers",member:"Member"})[role]||"Student",hint={student:"Use the shared Student ID and password the club gave you.",teacher:"Use the Teacher ID and password the club gave you.",member:"Use your Student ID and your own password."}[role];
  setApp('<div class="adm-login"><form class="f" id="plf"><h2 class="t">'+R+' Portal</h2><p class="muted">'+hint+'</p><label>Login ID</label><input name="e" required autocomplete="username" autocapitalize="none" spellcheck="false"><label>Password</label><input name="p" type="password" required autocomplete="current-password"><button class="btn" style="margin-top:12px">Login</button> <a class="btn sm alt" style="color:#241A6E;border-color:#cdd5e4" href="/#home">Back to site</a><div id="plm"></div><p class="muted" style="margin-top:14px">'+(role==="member"?'First time? <a href="#" id="pact">Activate your account</a> (Student ID + phone). ':"")+'Forgot your password? Ask the admin to reset it.</p></form></div>');
  var a=$("#pact");if(a)a.onclick=function(e){e.preventDefault();portalActivate()};
  $("#plf").onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),m=$("#plm");m.innerHTML='<div class="msg">Checking...</div>';
    FRESH_LOGIN=true;idLogin(role,d.get("e"),d.get("p")).then(function(x){if(x.error){FRESH_LOGIN=false;m.innerHTML='<div class="msg bad">'+esc(x.error.message)+'</div>';return}pPortal(role)})};
}
function portalActivate(){
  setApp('<div class="adm-login"><form class="f" id="paf"><h2 class="t">Activate your account</h2><p class="muted">Use the ID and phone number you gave the club. Choose your OWN password. The admin never sees it.</p><label>Student / Teacher ID</label><input name="s" required autocomplete="username" autocapitalize="none"><label>Phone number</label><input name="ph" type="tel" required><label>New password (min 10, letters and numbers)</label><input name="p" type="password" minlength="10" required autocomplete="new-password"><label>Repeat password</label><input name="p2" type="password" minlength="10" required autocomplete="new-password"><button class="btn" style="margin-top:12px">Activate</button> <a class="btn sm alt" style="color:#241A6E;border-color:#cdd5e4" href="#" id="pab">Back</a><div id="pam"></div></form></div>');
  $("#pab").onclick=function(e){e.preventDefault();portalLogin("member")};
  $("#paf").onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),m=$("#pam"),pw=d.get("p");
    if(pw!==d.get("p2")){m.innerHTML='<div class="msg bad">The two passwords are not the same.</div>';return}
    if(!strongPw(pw)){m.innerHTML='<div class="msg bad">Use at least 10 characters with letters and numbers.</div>';return}
    if(!acctOn()){m.innerHTML='<div class="msg bad">Activation is not set up yet. Ask the admin.</div>';return}
    m.innerHTML='<div class="msg">Creating your login...</div>';
    acctRaw("activate",{student_id:d.get("s").trim(),phone:d.get("ph").trim(),password:pw}).then(function(x){
      if(!x||!x.ok){m.innerHTML='<div class="msg bad">'+esc((x&&x.error)||"Could not activate.")+'</div>';return}
      FRESH_LOGIN=true;idLogin("member",x.login_id,pw).then(function(l){if(l.error){FRESH_LOGIN=false;m.innerHTML='<div class="msg ok">Account ready. Please login.</div>';setTimeout(function(){portalLogin("member")},1200)}else pPortal("member")})
    }).catch(function(){m.innerHTML='<div class="msg bad">Could not reach the server. Try again.</div>'})};
}
function pwDirectForm(b,who,note,after){
  b.innerHTML='<form class="f" id="pwf" style="max-width:460px"><span class="tag">SECURITY</span><h3 style="font-size:20px;margin:8px 0 2px">Change my password</h3><p class="muted" style="margin:0">'+esc(note||('This password belongs only to your '+who+' login.'))+'</p><label>New password (min 10, letters and numbers)</label><input name="p1" type="password" minlength="10" required autocomplete="new-password"><label>Repeat new password</label><input name="p2" type="password" minlength="10" required autocomplete="new-password"><button class="btn sm" style="margin-top:12px">Save password</button><div id="pwm"></div></form>';
  $("#pwf").onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),m=$("#pwm");
    if(d.get("p1")!==d.get("p2")){m.innerHTML='<div class="msg bad">The two passwords are not the same.</div>';return}
    if(!strongPw(d.get("p1"))){m.innerHTML='<div class="msg bad">Use at least 10 characters with letters and numbers.</div>';return}
    m.innerHTML='<div class="msg">Saving...</div>';
    sb.auth.updateUser({password:d.get("p1")}).then(function(r){
      if(r.error){m.innerHTML='<div class="msg bad">'+esc(r.error.message)+'</div>';return}
      e.target.reset();
      if(after)after(m);
      else m.innerHTML='<div class="msg ok">Password changed.</div>';
    })};
}
function pwErrText(e){
  var m=(e&&e.message)||String(e||'');
  if(m.indexOf('ALREADY_PENDING')>-1)return 'Tomar ekta request already pending/approved ache.';
  if(m.indexOf('TRX_USED')>-1)return 'Ei TrxID agei use hoyeche. Notun payment er TrxID dao.';
  if(m.indexOf('PAY_OFF')>-1)return 'Pay option ekhon OFF ache. Page reload kore free te password change koro.';
  if(m.indexOf('BAD_TRX')>-1)return 'TrxID thik moto dao.';
  if(m.indexOf('BAD_NUMBER')>-1)return 'Payment number thik moto dao.';
  return m;
}
function pwChangeView(b,who){
  b.innerHTML='<div class="f" style="max-width:460px"><span class="tag">SECURITY</span><h3 style="font-size:20px;margin:8px 0 2px">Change my password</h3><p class="muted">Checking...</p></div>';
  sb.rpc('my_password_change_state').then(function(r){
    if(r.error){
      b.innerHTML='<div class="msg bad">'+esc(setupErrText(r.error))+'</div>';
      return;
    }
    var st=r.data||{},fee=Number(st.amount)||CFG.EXEC_PASSWORD_FEE||20,req=st.request||null;
    if(!st.is_executive||!st.pay_required){
      pwDirectForm(b,who,st.is_executive?'Pay option OFF ache, tai executive password change ekhon free.':'This password belongs only to your '+who+' login.');
      return;
    }
    if(req&&req.status==='pending'){
      b.innerHTML='<div class="f" style="max-width:460px"><span class="tag">SECURITY</span><h3 style="font-size:20px;margin:8px 0 2px">Password change request pending</h3><p class="muted" style="margin:0">Tumi '+fee+' tk payment details pathiyecho ('+esc(req.pay_method)+' &bull; TrxID '+esc(req.trx_id)+'). Admin payment check kore Approve korle ekhanei new password deyar form ashbe.</p><button type="button" class="btn sm" id="pwrefresh" style="margin-top:12px">Refresh status</button></div>';
      $('#pwrefresh').onclick=function(){pwChangeView(b,who)};
      return;
    }
    if(req&&req.status==='approved'){
      pwDirectForm(b,who,'Admin payment approve koreche. Ekhon ekbar new password set korte parba.',function(m){
        sb.rpc('consume_exec_password_change').then(function(x){
          m.innerHTML=x.error
            ?'<div class="msg bad">Password changed, kintu approval close hoy nai: '+esc(x.error.message)+'</div>'
            :'<div class="msg ok">Password changed. Approval use hoye geche.</div>';
        });
      });
      return;
    }
    b.innerHTML='<div class="f" style="max-width:460px"><span class="tag">SECURITY</span><h3 style="font-size:20px;margin:8px 0 2px">Change my password ('+fee+' tk)</h3>'
      +'<p class="muted" style="margin:0">Executive member der password change korte '+fee+' tk pay korte hobe. Payment details pathale admin check kore Approve korbe, tarpor ekhane new password set korte parba.</p>'
      +(req&&req.status==='rejected'?'<div class="msg bad" style="margin-top:10px">Ager request reject hoyeche. Thik payment diye abar request pathao.</div>':'')
      +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">'
      +(CFG.PAY_METHODS||['bKash','Nagad']).map(function(m){return '<button type="button" class="btn sm" data-pwm="'+esc(m)+'">Pay '+fee+' tk with '+esc(m)+'</button>'}).join('')
      +'</div><div id="pwm"></div></div>';
    b.querySelectorAll('[data-pwm]').forEach(function(btn){
      btn.onclick=function(){
        payPopup(btn.getAttribute('data-pwm'),fee,function(pay){
          var m=$('#pwm');m.innerHTML='<div class="msg">Request pathano hocche...</div>';
          sb.rpc('request_exec_password_change',{p_method:pay.method,p_number:pay.number,p_trx:pay.trx}).then(function(x){
            if(x.error){m.innerHTML='<div class="msg bad">'+esc(pwErrText(x.error))+'</div>';return}
            pwChangeView(b,who);
          });
        });
      };
    });
  });
}

/* nav additions (done at run time so nothing else has to change) */
(function(){
  function after(arr,id,item,ix){for(var i=0;i<arr.length;i++)if(arr[i][0]===id){arr.splice(i+1,0,item);return}arr.push(item)}
  if(typeof PNAV!=="undefined"&&PNAV.teacher){after(PNAV.teacher,"fin",["bills","Bills","wallet","teacher_finance"]);after(PNAV.teacher,"bills",["txn","Transactions","clipboard","teacher_finance"]);after(PNAV.teacher,"team",["duties","Event Duties","users","teacher_events"])}
  if(typeof PTTL!=="undefined"){PTTL.bills="Bills (all income and expense)";PTTL.txn="Transactions";PTTL.duties="Event Duties"}
  if(typeof MP_NAV!=="undefined"){after(MP_NAV,"fin",["txn","Transactions","clipboard","o.fin"]);after(MP_NAV,"tasks",["duties","Event Duties","users","x.tasks"]);after(MP_NAV,"team",["dutyadd","Assign Duties","users","o.team"])}
  if(typeof NAVG!=="undefined"){NAVG.forEach(function(g){if(g[0]==="PORTALS")g[1].push(["dty","Event Duties","users"]);g[1].forEach(function(it){if(it[0]==="plog")it[1]="Accounts & Passwords"})})}
  if(typeof TTL!=="undefined"){TTL.plog="Accounts & Passwords (logins, reset, disable)";TTL.dty="Event Duties (who does what at each event)"}
})();

/* teacher: bills + transactions */
function pTxn(){
  if(sheetOnly())return shCall("teacher_payments").then(function(x){return x&&x.ok?{data:x.data}:{error:{message:(x&&x.error)||"Google Sheet not reachable"}}}).catch(function(e){return {error:{message:String(e)}}});
  return sb.rpc("portal_transactions");
}
function pvBills(b){
  pFin().then(function(r){if(r.error){pErrBox(b,r.error);return}
    var L=(r.data&&r.data.ledger)||[];
    b.innerHTML='<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px"><select id="bl-k" style="min-height:42px"><option value="all">Income and expense</option><option value="income">Income only</option><option value="expense">Expense only</option></select><input id="bl-q" type="search" placeholder="Search bills..." style="flex:1;min-width:180px;min-height:42px"></div><div id="bl-s" class="muted" style="margin-bottom:10px"></div><div id="bl-t"></div>';
    function draw(){var k=$("#bl-k").value,q=$("#bl-q").value.toLowerCase(),inc=0,ex=0;
      var rows=L.filter(function(x){return (k==="all"||x.kind===k)&&(!q||(String(x.title||"")+" "+String(x.category||"")+" "+String(x.note||"")).toLowerCase().indexOf(q)>-1)});
      rows.forEach(function(x){if(x.kind==="income")inc+=Number(x.amount)||0;else ex+=Number(x.amount)||0});
      $("#bl-s").innerHTML=rows.length+" entries &bull; Income <b>"+tk(inc)+"</b> &bull; Expense <b>"+tk(ex)+"</b>";
      $("#bl-t").innerHTML=mpTable(["Date","Type","Where / why","Category","Amount","Note"],rows.map(function(x){return '<tr><td>'+fmt(x.date)+'</td><td><span class="tag">'+esc(x.kind)+'</span></td><td><b>'+esc(x.title)+'</b></td><td>'+esc(x.category||"")+'</td><td><b>'+tk(x.amount)+'</b></td><td class="muted">'+esc(x.note||"")+'</td></tr>'}),"No bill matches.")}
    $("#bl-k").onchange=draw;$("#bl-q").oninput=draw;draw()})}
function pvTxn(b){
  pTxn().then(function(r){if(r.error){pErrBox(b,r.error);return}
    var L=r.data||[],sts={};L.forEach(function(x){sts[x.status||"-"]=1});
    b.innerHTML='<p class="muted" style="margin:0 0 12px">Member payments. Names, phone numbers and full TrxIDs are hidden on purpose.</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px"><select id="tx-s" style="min-height:42px"><option value="">All status</option>'+Object.keys(sts).map(function(s){return '<option>'+esc(s)+'</option>'}).join("")+'</select><select id="tx-m" style="min-height:42px"><option value="">All methods</option><option>bkash</option><option>nagad</option></select></div><div id="tx-sum" class="muted" style="margin-bottom:10px"></div><div id="tx-t"></div>';
    function draw(){var s=$("#tx-s").value,m=$("#tx-m").value.toLowerCase(),tot=0;
      var rows=L.filter(function(x){return (!s||(x.status||"-")===s)&&(!m||String(x.method||"").toLowerCase().indexOf(m)>-1)});
      rows.forEach(function(x){tot+=Number(x.amount)||0});
      $("#tx-sum").innerHTML=rows.length+" payments &bull; Total <b>"+tk(tot)+"</b>";
      $("#tx-t").innerHTML=mpTable(["Date","Type","Method","Amount","Status","Ref"],rows.map(function(x){return '<tr><td>'+fmt(x.date)+'</td><td>'+esc(x.kind||"fee")+'</td><td>'+esc(x.method||"")+'</td><td><b>'+tk(x.amount)+'</b></td><td><span class="tag">'+esc(x.status||"-")+'</span></td><td class="muted">'+esc((x.ref||"")+(x.trx?" "+x.trx:""))+'</td></tr>'}),"No payment yet.")}
    $("#tx-s").onchange=draw;$("#tx-m").onchange=draw;draw()})}

/* event duties */
function drawDuties(L,manage){
  var G={};L.forEach(function(d){var k=d.event_title||d.event_key;(G[k]=G[k]||[]).push(d)});
  var h=Object.keys(G).map(function(k){return '<div class="adm-card tw" style="margin-bottom:16px"><div style="padding:12px 16px;font-weight:600;color:#241A6E">'+esc(k)+'</div><table class="t"><tr><th>Duty</th><th>Who</th><th>Due</th><th>Status</th>'+(manage?'<th></th>':'')+'</tr>'+G[k].map(function(d){
    var who=d.person?esc(d.person)+(d.position?' <span class="muted">('+esc(d.position)+')</span>':""):'<span class="tag">'+esc(d.position||"-")+'</span>';
    var st=(d.can_edit||d.mine)?'<select class="dty-st" data-id="'+d.id+'">'+["todo","doing","done"].map(function(s){return '<option'+(d.status===s?" selected":"")+'>'+s+'</option>'}).join("")+'</select>':'<span class="tag">'+esc(d.status)+'</span>';
    return '<tr'+(d.mine?' style="background:#faf6ff"':"")+'><td><b>'+esc(d.duty)+'</b>'+(d.detail?'<div class="muted">'+esc(d.detail)+'</div>':"")+'</td><td>'+who+'</td><td>'+(d.due_at?fmt(d.due_at):"-")+'</td><td>'+st+'</td>'+(manage?'<td><button class="btn sm bad" data-del="'+d.id+'">Delete</button></td>':"")+'</tr>'}).join("")+'</table></div>'}).join("");
  return h||'<p class="muted">No duty assigned yet.</p>';
}
function dutyBind(box,reload){
  box.onchange=function(e){var s=e.target.closest(".dty-st");if(!s)return;sb.rpc("duty_status",{p_id:s.dataset.id,p_status:s.value}).then(function(r){if(r.error)alert(perr(r.error));reload()})};
  box.onclick=function(e){var d=e.target.closest("[data-del]");if(!d)return;if(!confirm("Delete this duty?"))return;sb.rpc("duty_delete",{p_id:d.dataset.del}).then(function(r){if(r.error)alert(perr(r.error));reload()})};
}
function pvDuties(b){
  function load(){sb.rpc("duty_list").then(function(r){if(r.error){pErrBox(b,r.error);return}b.innerHTML='<p class="muted" style="margin:0 0 12px">Your own duties are highlighted. Change the status when you start or finish.</p><div id="dty-l">'+drawDuties(r.data||[],false)+'</div>';dutyBind(b,load)})}
  load();
}
function dutyManage(b){
  function load(){
    Promise.all([Promise.resolve(sb.rpc("duty_list")),Promise.resolve(sb.rpc("duty_people")),Promise.resolve(sb.from("events").select("title,id").order("event_date",{ascending:false}).limit(60))]).then(function(a){
      if(a[0].error){pErrBox(b,a[0].error);return}
      var L=a[0].data||[],P=a[1].data||[],E=a[2].data||[],map={},titles=[];
      (BEV||[]).forEach(function(e){map[e.title]=evKey(e);titles.push(e.title)});E.forEach(function(e){if(!map[e.title]){map[e.title]=evSlug(e.title);titles.push(e.title)}});
      b.innerHTML='<div class="two"><form class="f" id="dtf"><span class="tag">DUTY</span><h3 style="font-size:20px;margin:8px 0 2px">Assign a duty</h3><label>Event</label><input name="ev" list="dtev" required maxlength="120"><datalist id="dtev">'+titles.map(function(t){return '<option value="'+esc(t)+'">'}).join("")+'</datalist><label>Duty (what to do)</label><input name="duty" required maxlength="120"><label>Give to a person</label><select name="m"><option value="">- choose a person -</option>'+P.map(function(p){return '<option value="'+p.id+'">'+esc(p.name)+(p.position?" ("+esc(p.position)+")":"")+'</option>'}).join("")+'</select><label>...or to a position (everyone with it sees it)</label><input name="pos" maxlength="60" placeholder="e.g. Treasurer"><label>Details</label><input name="detail" maxlength="300"><label>Due</label><input name="due" type="datetime-local"><button class="btn sm" style="margin-top:12px">Add duty</button><div id="dtm"></div></form><div id="dty-l">'+drawDuties(L,true)+'</div></div>';
      $("#dtf").onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),t=d.get("ev").trim();
        sb.rpc("duty_add",{p_event_key:map[t]||evSlug(t),p_event_title:t,p_position:d.get("pos").trim()||null,p_member:d.get("m")||null,p_duty:d.get("duty").trim(),p_detail:d.get("detail").trim()||null,p_due:d.get("due")?new Date(d.get("due")).toISOString():null}).then(function(x){if(x.error){$("#dtm").innerHTML='<div class="msg bad">'+esc(perr(x.error))+'</div>';return}load()})};
      dutyBind($("#dty-l"),load);
    })}
  load();
}
function plogAdm(b){acctAdm(b)}
MPV.txn=pvTxn;MPV.duties=pvDuties;MPV.dutyadd=dutyManage;

/* private certificates: the PDF never leaves Drive except through the accounts script, which checks the file is YOURS */
function certDl(btn){
  var t=btn.textContent;btn.disabled=true;btn.textContent="Preparing...";
  acctPost("cert_get",{fid:btn.dataset.fid}).then(function(r){btn.disabled=false;btn.textContent=t;
    if(!r||!r.ok){alert((r&&r.error)||"Could not download.");return}
    var bin=atob(r.b64),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
    var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([u],{type:r.mime||"application/pdf"}));a.download=(r.name||btn.dataset.n||"certificate")+(/\.[a-z0-9]{2,4}$/i.test(r.name||"")?"":".pdf");
    document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)
  }).catch(function(){btn.disabled=false;btn.textContent=t;alert("Could not reach the server.")});
}
(function(){var old=MPV.certs;
  MPV.certs=function(b){
    if(!acctOn()){old(b);return}
    acctPost("certs").then(function(r){if(!r||!r.ok){b.innerHTML='<div class="msg bad">'+esc((r&&r.error)||"Could not load certificates.")+'</div>';return}
      b.innerHTML=mpTable(["Certificate","Issued","Download"],(r.certs||[]).map(function(x){return '<tr><td><b>'+esc(x.title)+'</b></td><td>'+fmt(x.issued_at)+'</td><td>'+(x.fid?'<button class="btn sm" data-fid="'+esc(x.fid)+'" data-n="'+esc(x.title)+'" onclick="certDl(this)">Download PDF</button>':(x.url?'<a class="btn sm" target="_blank" rel="noopener" href="'+safeUrl(x.url)+'">Open</a>':"-"))+'</td></tr>'}),"No certificate issued to you yet.")
    }).catch(function(){b.innerHTML='<div class="msg bad">Could not reach the server.</div>'})};
})();

/* admin: Accounts & Passwords */
function pwModal(title,login,pw){
  openModal('<h3 style="margin:0 0 8px">'+esc(title)+'</h3><p style="margin:0">Login ID: <b>'+esc(login)+'</b></p><p class="muted" style="margin:10px 0 0">Password (shown only now):</p><div class="pwbox" id="pwv">'+esc(pw)+'</div><button class="btn sm" id="pwc">Copy login + password</button> <button class="btn sm lt" onclick="closeModal()">Done</button><p class="muted" style="margin-top:10px">Send it privately, not in a public group. It cannot be shown again. If it is lost, press Reset.</p>');
  $("#pwc").onclick=function(){var t="Login ID: "+login+"\nPassword: "+pw;
    (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){$("#pwc").textContent="Copied"}).catch(function(){var r=document.createRange();r.selectNodeContents($("#pwv"));var s=getSelection();s.removeAllRanges();s.addRange(r);$("#pwc").textContent="Now press copy"})};
}
function acctAdm(b){
  if(!acctOn()){b.innerHTML='<div class="msg bad">ACCT_URL is empty in the theme. Deploy sucec-accounts.gs, then put its /exec link in ACCT_URL.</div>';return}
  Promise.all([Promise.resolve(sb.rpc("admin_accounts")),Promise.resolve(sb.from("members").select("id,full_name,student_id,position").eq("status","approved").is("user_id",null).order("full_name").limit(300))]).then(function(a){
    if(a[0].error){b.innerHTML='<div class="msg bad">'+esc(a[0].error.message)+' - run supabase-accounts-v2.sql once.</div>';return}
    var S=a[0].data.shared||[],M=a[0].data.members||[],W=a[1].data||[];
    var st=function(x){return x.banned?'<span class="tag" style="background:#ffe3e6;color:#b4232f">disabled</span>':'<span class="tag">active</span>'};
    var acts=function(x,lbl){return '<button class="btn sm lt" data-a="reset" data-u="'+x.user_id+'" data-l="'+esc(lbl)+'">Reset</button> <button class="btn sm lt" data-a="disable" data-u="'+x.user_id+'" data-l="'+esc(lbl)+'" data-off="'+(x.banned?0:1)+'">'+(x.banned?"Enable":"Disable")+'</button> <button class="btn sm bad" data-a="remove" data-u="'+x.user_id+'" data-l="'+esc(lbl)+'">Remove</button>'};
    var ld=function(x){return x.last_login?fmt(x.last_login):"never"};
    b.innerHTML='<div class="two"><form class="f" id="shf"><span class="tag">SHARED LOGIN</span><h3 style="font-size:20px;margin:8px 0 2px">New Student / Teacher login</h3><p class="muted" style="margin:0">The system makes a strong random password and shows it once.</p><label>Panel</label><select name="role"><option value="student">Student panel (all students)</option><option value="teacher">Teacher panel (all teachers)</option></select><label>Login ID</label><input name="id" required maxlength="40" placeholder="e.g. sucec-student" autocapitalize="none"><label>Label (only you see it)</label><input name="label" maxlength="60" placeholder="e.g. Students 2026"><button class="btn sm" style="margin-top:12px">Create login</button><div id="shm"></div></form>'
     +'<div><h3 style="margin:0 0 8px">Shared logins</h3>'+mpTable(["Login ID","Panel","Label","Last login","Status",""],S.map(function(x){return '<tr><td><b>'+esc(x.login_id)+'</b></td><td><span class="tag">'+esc(x.role)+'</span></td><td>'+esc(x.label||"")+'</td><td>'+ld(x)+'</td><td>'+st(x)+'</td><td style="white-space:nowrap">'+acts(x,x.login_id)+'</td></tr>'}),"No shared login yet.")+'</div></div>'
     +'<h3 style="margin:26px 0 8px">Member logins ('+M.length+')</h3><input id="mq" type="search" placeholder="Search name or ID..." style="min-height:42px;margin-bottom:10px;max-width:340px"><div id="mt">'+mpTable(["Name","Login ID","Position","Last login","Status",""],M.map(function(x){return '<tr data-s="'+esc((x.name+" "+x.student_id).toLowerCase())+'"><td><b>'+esc(x.name)+'</b></td><td>'+esc(x.student_id)+'</td><td>'+esc(x.position||"")+'</td><td>'+ld(x)+'</td><td>'+st(x)+'</td><td style="white-space:nowrap">'+acts(x,x.student_id)+'</td></tr>'}),"No member has a login yet.")+'</div>'
     +'<h3 style="margin:26px 0 4px">Waiting to activate ('+W.length+')</h3><p class="muted" style="margin:0 0 8px">They can activate themselves (Student ID + phone), or you can make the login and send the password privately.</p>'+mpTable(["Name","ID","Position",""],W.map(function(x){return '<tr><td><b>'+esc(x.full_name)+'</b></td><td>'+esc(x.student_id)+'</td><td>'+esc(x.position||"")+'</td><td><button class="btn sm" data-a="mlogin" data-m="'+x.id+'" data-l="'+esc(x.student_id)+'">Create login</button></td></tr>'}),"Everyone has a login.");
    $("#mq").oninput=function(){var q=this.value.toLowerCase();document.querySelectorAll("#mt tr[data-s]").forEach(function(r){r.style.display=r.dataset.s.indexOf(q)>-1?"":"none"})};
    $("#shf").onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),m=$("#shm");m.innerHTML='<div class="msg">Creating...</div>';
      acctPost("create_shared",{role:d.get("role"),login_id:d.get("id").trim(),label:d.get("label").trim()}).then(function(x){
        if(!x||!x.ok){m.innerHTML='<div class="msg bad">'+esc((x&&x.error)||"Failed")+'</div>';return}pwModal("Login created",x.login_id,x.password);acctAdm(b)}).catch(function(){m.innerHTML='<div class="msg bad">Could not reach the accounts script.</div>'})};
    b.onclick=function(ev){var t=ev.target.closest("[data-a]");if(!t)return;var act=t.dataset.a,lg=t.dataset.l||"";
      var go=function(name,data,after){t.disabled=true;acctPost(name,data).then(function(x){t.disabled=false;if(!x||!x.ok){alert((x&&x.error)||"Failed");return}if(after)after(x);acctAdm(b)}).catch(function(){t.disabled=false;alert("Could not reach the accounts script.")})};
      if(act==="reset"){if(!confirm("Make a NEW random password for "+lg+"? The old one stops working and they are logged out."))return;go("reset",{user_id:t.dataset.u},function(x){pwModal("New password",lg,x.password)})}
      else if(act==="disable"){var off=t.dataset.off==="1";if(!confirm((off?"Disable ":"Enable ")+lg+"?"))return;go("disable",{user_id:t.dataset.u,disabled:off})}
      else if(act==="remove"){if(!confirm("Remove the login of "+lg+"? They can activate again later."))return;go("remove",{user_id:t.dataset.u})}
      else if(act==="mlogin"){go("member_login",{member_id:t.dataset.m},function(x){pwModal("Login created",x.login_id,x.password)})}
    };
  });
}

/* ===== v8: committee photo from Blogger. The ID-card photo is never touched. ===== */
function parseCom(e){
  var h=(e.content&&e.content.$t)||'',im=/<img[^>]+src=["']([^"']+)["']/i.exec(h);
  var tx=h.replace(/<a [^>]*href=["']([^"']+)["'][^>]*>[\s\S]*?<\/a>/gi,' $1 ').replace(/<\/(p|div|li|h\d)>|<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&');
  var K={},rest=[];
  tx.split('\n').forEach(function(l){l=l.replace(/\s+/g,' ').trim();if(!l)return;var m=/^(position|batch|session|order|facebook|linkedin|bio|id|photo|department)\s*[:\uff1a-]\s*(.+)$/i.exec(l);if(m)K[m[1].toLowerCase()]=m[2].trim();else rest.push(l)});
  var u=function(v){var m=/https?:\/\/\S+/.exec(v||'');return m?m[0]:''};
  var ph=u(K.photo)||(im?im[1]:'');if(ph)ph=ph.replace(/\/s\d+(-c)?\//,'/s600/');
  return {full_name:e.title.$t,position:K.position||'Member',batch:K.batch||'',committee_year:K.session||'',position_rank:parseInt(K.order,10)||50,
    bio:K.bio||rest.join(' ').slice(0,300),photo_url:ph,facebook_url:u(K.facebook),linkedin_url:u(K.linkedin),member_code:K.id||'',_blog:1,_K:K}}
function cmName(x){return String(x||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}
function getCommittee(){
  var a=sb?Promise.resolve(sb.rpc("committee_list")).then(function(x){if(!x.error&&Array.isArray(x.data))return x.data;return Promise.resolve(sb.from("public_members").select("*").lt("position_rank",100).order("position_rank")).then(function(y){return y.data||[]})}).catch(function(){return []}):Promise.resolve([]);
  return Promise.all([a,blogCommittee()]).then(function(r){
    var db=visibleMembers(r[0]).map(function(m){return Object.assign({},m)}),byCode={},byName={},out=db.slice();
    db.forEach(function(m){if(m.member_code)byCode[String(m.member_code).trim().toLowerCase()]=m;byName[cmName(m.full_name)]=m});
    r[1].forEach(function(p){
      var K=p._K||{},m=(K.id&&byCode[String(K.id).trim().toLowerCase()])||byName[cmName(p.full_name)];
      if(!m){out.push(p);return}                                    // not in the database: show the Blogger post as it is
      if(p.photo_url){m.photo_url=p.photo_url;m._blog=1}            // committee photo comes from the post
      if(K.position)m.position=p.position;if(K.batch)m.batch=p.batch;if(K.session)m.committee_year=p.committee_year;
      if(K.order)m.position_rank=p.position_rank;if(K.bio)m.bio=p.bio;if(p.facebook_url)m.facebook_url=p.facebook_url;if(p.linkedin_url)m.linkedin_url=p.linkedin_url;
    });
    out=sortCommittee(out);
    return {data:out};
  });
}

/* ===== v9: re-fit the header menu when the screen changes ===== */
window.addEventListener('orientationchange',function(){setTimeout(fitNav,250)});
if(window.visualViewport)window.visualViewport.addEventListener('resize',function(){clearTimeout(window.__fv);window.__fv=setTimeout(fitNav,150)});

/* ===== v11: ID-card photo is cropped from the top so hair and forehead stay ===== */
(function(){
  function fix(img){
    if(img.__fx)return;img.__fx=1;
    var src=img.currentSrc||img.src;if(!src)return;
    var im=new Image();im.crossOrigin="anonymous";
    im.onload=function(){try{
      var w=im.naturalWidth,h=im.naturalHeight;if(!w||!h)return;
      var s=Math.min(w,h),sx=(w-s)/2,sy=(h-s)*0.05,c=document.createElement("canvas");
      c.width=c.height=Math.min(s,640);
      c.getContext("2d").drawImage(im,sx,sy,s,s,0,0,c.width,c.height);
      img.src=c.toDataURL("image/jpeg",.92);
    }catch(e){}};
    im.src=src;
  }
  function scan(r){if(r.querySelectorAll)[].forEach.call(r.querySelectorAll(".ic2 img.pic"),fix)}
  new MutationObserver(function(ms){ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1){if(n.matches&&n.matches(".ic2 img.pic"))fix(n);scan(n)}})})}).observe(document.documentElement,{childList:true,subtree:true});
  scan(document);
})();

/* ===== v12: drag / hold-and-move ordering, notice sending (Telegram, Email, Classroom, WhatsApp), payment undo ===== */
function setPay(i,v){
  var m=ADM[i];
  if(v!=='verified'&&!confirm('Undo the verification of '+m.full_name+' ('+tk(m.pay_amount)+')?\n\nUse this only if you marked it verified by mistake. The money will stop counting as income until you verify it again.'))return;
  sb.from('members').update({pay_status:v}).eq('id',m.id).then(function(r){if(r.error)alert(r.error.message);adminView()});
}
(function(){
  var S=null,armT=null,sx=0,sy=0,armRow=null;
  function rowOf(t){return t&&t.closest?t.closest('table[data-sort] tr[data-id]'):null}
  function init(t){
    if(t.__sx)return;t.__sx=1;
    var wrap=t.closest('.adm-card')||t.parentNode;
    if(wrap&&wrap.parentNode){var h=document.createElement('p');h.className='dg-hint';h.textContent='Change the order: hold a row for a moment (or drag the \u22EE\u22EE handle) and move it up or down. It saves by itself.';wrap.parentNode.insertBefore(h,wrap)}
    [].forEach.call(t.querySelectorAll('tr[data-id]'),function(tr){var c=tr.firstElementChild;if(c&&!c.querySelector('.dg'))c.insertAdjacentHTML('afterbegin','<span class="dg" title="Drag to change the order" aria-label="Drag to change the order">\u22EE\u22EE</span>')});
  }
  function scan(){[].forEach.call(document.querySelectorAll('table[data-sort]'),init)}
  new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan();
  function toast(t,bad){var d=document.createElement('div');d.className='dg-toast'+(bad?' bad':'');d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},1800)}
  function begin(tr){S={tr:tr,t:tr.closest('table')};tr.classList.add('dg-on');document.body.classList.add('dg-drag');if(navigator.vibrate)navigator.vibrate(12)}
  function move(y){
    if(!S)return;
    var r=S.t.getBoundingClientRect();S.tr.style.pointerEvents='none';
    var el=document.elementFromPoint(r.left+r.width/2,y),row=el&&el.closest?el.closest('tr[data-id]'):null;
    S.tr.style.pointerEvents='';
    if(row&&row!==S.tr&&row.parentNode===S.tr.parentNode){var b=row.getBoundingClientRect();row.parentNode.insertBefore(S.tr,y<b.top+b.height/2?row:row.nextSibling)}
    if(y<70)window.scrollBy(0,-14);else if(y>window.innerHeight-70)window.scrollBy(0,14);
  }
  function end(){
    if(!S)return;var s=S;S=null;s.tr.classList.remove('dg-on');document.body.classList.remove('dg-drag');
    var ids=[].map.call(s.t.querySelectorAll('tr[data-id]'),function(r){return r.dataset.id});
    sb.rpc('admin_reorder',{p_table:s.t.dataset.sort,p_ids:ids}).then(function(r){toast(r.error?(r.error.message.indexOf('admin_reorder')>-1?'Run supabase-order-v1.sql once':r.error.message):'Order saved',!!r.error)});
  }
  document.addEventListener('mousedown',function(e){var h=e.target.closest&&e.target.closest('.dg');if(h&&e.button===0){var tr=rowOf(h);if(tr){e.preventDefault();begin(tr)}}});
  document.addEventListener('mousemove',function(e){if(S)move(e.clientY)});
  document.addEventListener('mouseup',end);
  document.addEventListener('touchstart',function(e){
    var tr=rowOf(e.target);if(!tr)return;var t=e.touches[0];sx=t.clientX;sy=t.clientY;
    if(e.target.closest('.dg')){begin(tr);return}
    if(e.target.closest('button,a,input,select,textarea'))return;
    armRow=tr;armT=setTimeout(function(){armT=null;begin(armRow)},380);
  },{passive:true});
  document.addEventListener('touchmove',function(e){
    var t=e.touches[0];
    if(S){e.preventDefault();move(t.clientY);return}
    if(armT&&(Math.abs(t.clientX-sx)>9||Math.abs(t.clientY-sy)>9)){clearTimeout(armT);armT=null}
  },{passive:false});
  function tend(){clearTimeout(armT);armT=null;end()}
  document.addEventListener('touchend',tend);document.addEventListener('touchcancel',tend);
})();

/* notices: choose where a notice goes. Every box is switched on or off each time (and remembered for next time). */
function ntfChk(k){
  try{var s=JSON.parse(localStorage.getItem('ntf')||'{}');
    if(k==='web')return s.web===false?'':' checked';
    return s.ch&&s.ch[k]?' checked':'';
  }catch(e){return k==='web'?' checked':''}
}
function ntfSelected(a){try{return (JSON.parse(localStorage.getItem('ntf')||'{}').aud||'all')===a?' selected':''}catch(e){return ''}}
function ntfSubmit(e){
  e.preventDefault();
  var d=new FormData(e.target),title=String(d.get('title')||'').trim(),body=String(d.get('body')||'').trim(),linkUrl=String(d.get('link_url')||'').trim(),imageUrl=String(d.get('image_url')||'').trim();
  if(!validWebUrl(linkUrl)||!validWebUrl(imageUrl)){alert('Link/Image URL thik na. https:// diye full link dao, ba khali rakho.');return}
  if(!title){alert('Notice er title dao.');return}
  var ch={telegram:!!d.get('c_tg'),email:!!d.get('c_em'),classroom:!!d.get('c_cl')},aud=d.get('aud')||'all',web=!!d.get('c_web'),any=ch.telegram||ch.email||ch.classroom;
  try{localStorage.setItem('ntf',JSON.stringify({ch:ch,aud:aud,web:web}))}catch(x){}
  if(!web&&!any){alert('Choose at least one place: the website or one of the channels.');return}
  if(ch.classroom&&aud!=='committee'){alert('Google Classroom is only for committee notices. Set "Send to" = Executive committee.');return}
  if(any&&!acctOn()){alert('Sending needs ACCT_URL in the theme (the accounts script link).');return}
  var btn=e.target.querySelector('button');if(btn)btn.disabled=true;
  var ins=NEDIT?Promise.resolve(sb.from('notices').update({title:title,body:body,link_url:linkUrl||null,image_url:imageUrl||null,is_published:web}).eq('id',NEDIT.id)):web?ntfInsert(title,body,linkUrl,imageUrl):Promise.resolve({});
  ins.then(function(r){
    if(r&&r.error){alert(setupErrText(r.error));if(btn)btn.disabled=false;return}
    var go=any?acctPost('notify',{title:title,body:body,audience:aud,channels:ch}).catch(function(){return {ok:false,error:'Could not reach the accounts script.'}}):Promise.resolve(null);
    return go.then(function(x){
      var msg=web?(r&&r.drive?'The database refused it (storage full?), so the notice was saved in Drive and is live on the site. ':'Published on the website. '):'';
      if(r&&r.dropped&&r.dropped.length)msg+='Kintu link/photo save hoy nai ('+r.dropped.join(', ')+' column nai). Supabase e supabase-master-setup-v1.sql ekbar run koro.';
      if(x)msg+=x.ok?'Sent: '+['telegram','email','classroom'].filter(function(k){return ch[k]}).map(function(k){return k+' - '+x[k]}).join(', ')+'.':'Saved, but sending failed: '+x.error;
      NEDIT=null;ntfDone(title,body,msg);
    });
  });
}
function ntfDone(title,body,msg){
  var wa='https://wa.me/?text='+encodeURIComponent(title+(body?'\n\n'+body:'')+(CFG.WEBSITE?'\n\n'+CFG.WEBSITE:''));
  openModal('<h3 style="margin:0 0 8px">Done</h3><p>'+esc(msg)+'</p><p class="muted">WhatsApp cannot be sent automatically for free. Tap the button, choose your group, press send.</p><a class="btn sm" target="_blank" rel="noopener" href="'+wa+'">Share on WhatsApp</a> <button class="btn sm lt" onclick="closeModal();TAB=\'notices\';adminView()">Close</button>');
}

/* ===== v22: Join answers fallback + header menu fix ===== */
/* No JOIN_URL yet: the answer still reaches the admin (Admin > Messages) and is never shown on the site. */
function joinFallback(meta){
  var msg=meta.why_join+'\n\nStudent ID: '+meta.student_id+'\nPhone: '+meta.phone+'\nBatch: '+meta.batch+' | Semester: '+meta.semester+' | Type: '+meta.member_type;
  return Promise.resolve(sb.from('contact_messages').insert({name:meta.full_name||'Applicant',email:meta.email||null,subject:'Why join - '+meta.student_id,message:msg})).then(function(r){return !r.error}).catch(function(){return false});
}
/* the menu must never be measured while the header is hidden (admin panel) */
function fitNav(){
  var b=document.body,h=document.querySelector('header.top'),w=h&&h.querySelector('.wrap'),n=document.getElementById('menu');
  if(!w||!n)return;
  if(!h.offsetWidth||!w.clientWidth)return;
  b.classList.remove('navc');if(window.innerWidth<=1100)return;
  var br=w.querySelector('.brand'),need=(br?br.offsetWidth:0)+n.scrollWidth+24;
  if(need>w.clientWidth+1||w.scrollWidth>w.clientWidth+1)b.classList.add('navc');
}
window.addEventListener('pageshow',function(e){if(e.persisted)setTimeout(fitNav,0)});

/* ===== v23: content layer (Blogger + Drive), Rules page, Premium, ID-card colours ===== */
function feedBase(){return String(CFG.BLOG_URL||'').replace(/\/+$/,'')}
var DRV_SNAP={};
function driveSnap(label){
  if(!CFG.CONTENT_URL||String(CFG.CONTENT_URL).indexOf('http')!==0)return Promise.resolve(null);
  if(!DRV_SNAP[label])try{DRV_SNAP[label]=fetch(CFG.CONTENT_URL+(CFG.CONTENT_URL.indexOf('?')>-1?'&':'?')+'type='+label).then(function(r){return r.json()}).catch(function(){return null})}catch(e){DRV_SNAP[label]=Promise.resolve(null)}
  return DRV_SNAP[label];
}
/* same answer shape as the Blogger feed. Blogger first; Drive Docs are always added; if Blogger cannot be reached the Drive copy is used */
var __blogCache={};
function blogJson(label,max){__blogCache=__blogCache||{};var ck=label+'/'+(max||40);if(__blogCache[ck])return __blogCache[ck];
  var url=feedBase()+'/feeds/posts/default/-/'+label+'?alt=json&max-results='+(max||40);
  var ctl=(typeof AbortController!=='undefined')?new AbortController():null;var tm=ctl?setTimeout(function(){ctl.abort()},5000):null;
  var blog;try{blog=fetch(url,ctl?{signal:ctl.signal}:undefined)}catch(e){blog=Promise.resolve(null)};blog=blog.then(function(r){if(tm)clearTimeout(tm);if(!r.ok)throw new Error('feed');return r.json()}).catch(function(){if(tm)clearTimeout(tm);return null});
  var __bp=Promise.all([blog,driveSnap(label)]).then(function(a){
    var be=a[0]&&a[0].feed&&a[0].feed.entry?a[0].feed.entry:null,de=(a[1]&&a[1].feed&&a[1].feed.entry)||[];
    var list=be?be.concat(de.filter(function(e){return String(e.id.$t).indexOf('drive-')===0})):de;
    return {feed:{entry:list}};
  });
  __blogCache[ck]=__bp;return __bp;
}
function driveAdd(label,title,body){
  return sb.auth.getSession().then(function(s){
    var t=s.data&&s.data.session?s.data.session.access_token:'';
    return fetch(CFG.CONTENT_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'add',token:t,data:{label:label,title:title,body:body}})}).then(function(r){return r.json()}).then(function(j){DRV_SNAP={};return !!(j&&j.ok)});
  }).catch(function(){return false});
}
/* if the database refuses a new notice / event (storage full, paused), it is saved in Drive and still goes live */
function ntfInsert(title,body,linkUrl,imageUrl){
  var payload={title:title,body:body},dropped=[];
  if(linkUrl)payload.link_url=linkUrl;
  if(imageUrl)payload.image_url=imageUrl;
  function attempt(){
    return Promise.resolve(sb.from('notices').insert(payload)).then(function(r){
      if(!r.error)return {data:r.data,dropped:dropped};
      var m=/Could not find the '([^']+)' column|column (?:notices\.)?([a-z_]+) does not exist/i.exec(r.error.message||'');
      var col=m&&(m[1]||m[2]);
      if(col&&['link_url','image_url'].indexOf(col)>-1&&Object.prototype.hasOwnProperty.call(payload,col)){
        delete payload[col];dropped.push(col);return attempt();
      }
      return r;
    });
  }
  return attempt().then(function(r){
    if(!r.error||!CFG.CONTENT_URL)return r;
    return driveAdd('notice',title,body).then(function(ok){return ok?{drive:true,dropped:dropped}:r});
  });
}
function evInsert(d){
  var payload=Object.assign({},d),dropped=[];
  function attempt(){
    return Promise.resolve(sb.from('events').insert(payload)).then(function(r){
      if(!r.error)return {data:r.data,dropped:dropped};
      var m=/Could not find the '([^']+)' column|column (?:events\.)?([a-z_]+) does not exist/i.exec(r.error.message||'');
      var col=m&&(m[1]||m[2]);
      if(col&&['end_date','reg_deadline','cover_url','registration_url','category','venue','description','reg_enabled','reg_type','team_min','team_max','reg_fee','fee_mode','seats','prize','contact','rule_book_url','report_template_url','institute_mode','institute_list','reg_id_photo','reg_tshirt','reg_referral','reg_promo','fb_event_url'].indexOf(col)>-1&&Object.prototype.hasOwnProperty.call(payload,col)){
        delete payload[col];dropped.push(col);return attempt();
      }
      return r;
    });
  }
  return attempt().then(function(r){
    if(!r.error||!CFG.CONTENT_URL)return r;
    var lt=function(v){if(!v)return '';var x=new Date(v),p=function(n){return ('0'+n).slice(-2)};return x.getFullYear()+'-'+p(x.getMonth()+1)+'-'+p(x.getDate())+' '+p(x.getHours())+':'+p(x.getMinutes())};
    var L=['id: '+evSlug(d.title),'date: '+lt(d.event_date)].concat(d.end_date?['end: '+lt(d.end_date)]:[]).concat(d.reg_deadline?['deadline: '+lt(d.reg_deadline)]:[]).concat([d.venue?'venue: '+d.venue:'',d.category?'category: '+d.category:'',d.registration_url?'link: '+d.registration_url:'']).filter(Boolean);
    return driveAdd('event',d.title,L.join('\n')+'\n'+(d.description||'')).then(function(ok){return ok?{}:r});
  });
}

/* resources (rule books, forms). A 4th part "premium" makes the file private: only active Premium members (and admins) can download it. */
function saveB64(r,name){
  var bin=atob(r.b64),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([u],{type:r.mime||'application/pdf'}));
  a.download=(r.name||name||'file')+(/\.[a-z0-9]{2,4}$/i.test(r.name||'')?'':'.pdf');document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500);
}
function premDl(btn){
  var t=btn.textContent;
  sb.auth.getSession().then(function(s){
    if(!(s.data&&s.data.session)){alert('Please login with your member login first (Member Portal), then press Download again.');return}
    btn.disabled=true;btn.textContent='Preparing...';
    return acctPost('premium_get',{fid:btn.dataset.fid}).then(function(r){btn.disabled=false;btn.textContent=t;if(!r||!r.ok){alert((r&&r.error)||'Could not download.');return}saveB64(r,btn.dataset.n)});
  }).catch(function(){btn.disabled=false;btn.textContent=t;alert('Could not reach the server.')});
}
function resHtml(rs){
  return rs.map(function(r){
    var pdf=/rule|\.pdf/i.test(r.t+r.u),fid=((/\/d\/([\w-]{20,})/.exec(r.u)||/[?&]id=([\w-]{20,})/.exec(r.u)||[])[1])||'';
    var btn=r.prem?(fid?'<button class="ev9-dl" type="button" data-fid="'+esc(fid)+'" data-n="'+esc(r.t)+'" onclick="premDl(this)">'+I('download',16)+' Premium download</button>':'<span class="muted">This premium link is not valid</span>')
      :'<a class="ev9-dl" target="_blank" rel="noopener" href="'+safeUrl(evDirect(r.u))+'">'+I('download',16)+' '+(pdf?'Download PDF':'Download')+'</a>';
    return '<div class="ev9-file"><span class="ev9-ic">'+I(r.prem?'shield':'file',22)+'</span><div><b>'+esc(r.t)+(r.prem?' <span class="tag">PREMIUM</span>':'')+'</b>'+(r.d?'<small>'+esc(r.d)+'</small>':'')+btn+'</div></div>';
  }).join('');
}
function pRules(){
  setApp('<section class="sec ev9"><div class="wrap" style="max-width:860px"><a class="ev9-back" href="/#home">Back to home</a><h1 class="ev9-h">Rules &amp; documents</h1><div id="rl"><p class="muted">Loading...</p></div></div></section>');
  blogJson('rules',80).then(function(j){
    var L=(j.feed.entry||[]).map(function(e){var p=bpParse(e,'resources|order|id');return {t:e.title.$t,lines:p.lines,res:evRes({resources:p.K.resources||''}),o:parseInt(p.K.order,10)||500,d:e.published.$t}}).sort(function(a,b){return a.o-b.o||new Date(b.d)-new Date(a.d)});
    var box=$('#rl');if(!box)return;
    box.innerHTML=L.length?L.map(function(x){return '<div class="ev9-card" style="margin-bottom:16px"><h3 style="font-size:20px;letter-spacing:0;color:#241A6E;margin:0 0 8px">'+esc(x.t)+'</h3>'+x.lines.map(function(l){return '<p style="margin:0 0 8px">'+esc(l)+'</p>'}).join('')+(x.res.length?'<div style="margin-top:8px">'+resHtml(x.res)+'</div>':'')+'</div>'}).join(''):'<p class="muted">No rule book or document has been posted yet.</p>';
  });
}

/* Premium (stays OFF until PREMIUM_ENABLED is true in the theme) */
function addDays(base,n){var d=new Date(base);d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)}
function subAdm(b){
  Promise.resolve(sb.rpc('admin_subscriptions')).then(function(r){
    if(r.error){b.innerHTML='<div class="msg bad">'+esc(r.error.message)+' - run supabase-premium-v1.sql once.</div>';return}
    var L=r.data||[],today=new Date().toISOString().slice(0,10);
    b.innerHTML=(CFG.PREMIUM_ENABLED?'':'<div class="msg" style="margin-bottom:12px">Premium is switched OFF in the theme (PREMIUM_ENABLED: false). You can prepare subscribers now; nothing changes on the site until you switch it on.</div>')
     +'<div class="two"><form class="f" id="sbf"><span class="tag">PREMIUM</span><h3 style="font-size:20px;margin:8px 0 2px">Add or extend a subscriber</h3><label>Student ID</label><input name="sid" required maxlength="40"><label>Days to add</label><select name="days"><option value="30">30 days</option><option value="90">90 days</option><option value="180">180 days</option><option value="365" selected>1 year</option></select><label>Note (payment, TrxID)</label><input name="note" maxlength="120"><button class="btn sm" style="margin-top:12px">Save</button><div id="sbm"></div></form>'
     +'<div>'+mpTable(['Member','Student ID','Valid until','Status',''],L.map(function(x){return '<tr><td><b>'+esc(x.name)+'</b></td><td>'+esc(x.student_id)+'</td><td>'+fmt(x.valid_until)+'</td><td><span class="tag"'+(x.active?'':' style="background:#ffe3e6;color:#b4232f"')+'>'+(x.active?'active':'expired')+'</span></td><td style="white-space:nowrap"><button class="btn sm lt" data-a="x" data-m="'+x.member_id+'" data-u="'+x.valid_until+'" data-d="30">+30d</button> <button class="btn sm lt" data-a="x" data-m="'+x.member_id+'" data-u="'+x.valid_until+'" data-d="365">+1y</button> <button class="btn sm bad" data-a="rv" data-m="'+x.member_id+'">Revoke</button></td></tr>'}),'No subscriber yet.')+'</div></div>';
    $('#sbf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target),m=$('#sbm');
      Promise.resolve(sb.from('members').select('id,full_name,student_id').eq('student_id',String(d.get('sid')).trim()).limit(1)).then(function(q){
        var mem=q.data&&q.data[0];if(!mem){m.innerHTML='<div class="msg bad">No member with this Student ID.</div>';return}
        var cur=L.filter(function(x){return x.member_id===mem.id})[0],base=cur&&cur.valid_until>today?cur.valid_until:today;
        return sb.rpc('admin_set_subscription',{p_member:mem.id,p_plan:'premium',p_until:addDays(base,Number(d.get('days'))),p_note:String(d.get('note')||'')||null}).then(function(x){if(x.error){m.innerHTML='<div class="msg bad">'+esc(x.error.message)+'</div>';return}subAdm(b)})})};
    b.onclick=function(ev){var t=ev.target.closest('[data-a]');if(!t)return;
      if(t.dataset.a==='rv'){if(!confirm('Remove this subscription?'))return;sb.rpc('admin_set_subscription',{p_member:t.dataset.m,p_plan:null,p_until:null,p_note:null}).then(function(){subAdm(b)});return}
      var base=t.dataset.u>today?t.dataset.u:today;sb.rpc('admin_set_subscription',{p_member:t.dataset.m,p_plan:'premium',p_until:addDays(base,Number(t.dataset.d)),p_note:null}).then(function(){subAdm(b)});
    };
  });
}
MPV.plan=function(b){
  Promise.resolve(sb.rpc('me_subscription')).then(function(r){
    var s=r.data||{};
    b.innerHTML='<div class="ev9-card" style="max-width:560px"><span class="tag">MY PLAN</span><h3 style="font-size:22px;letter-spacing:0;color:#241A6E;margin:8px 0">'+(s.active?'Premium is active':'No active Premium plan')+'</h3>'+(s.active?'<p>Valid until <b>'+fmt(s.valid_until)+'</b>. You can download Premium files and rule books.</p>':'<p>Premium gives you the private rule books and files.</p><p><b>'+esc(CFG.PREMIUM_PRICE||'')+'</b></p><p class="muted">'+esc(CFG.PREMIUM_NOTE||'')+'</p>')+'</div>';
  });
};
if(CFG.PREMIUM_ENABLED&&typeof MP_NAV!=='undefined')MP_NAV.push(['plan','My Plan','shield','m.profile']);

/* v25/v28 ID card colours: General Member = the admin colour below (same for all).
   Executive/officer: admin can set EACH PERSON's colour manually in Admin > ID Card Colours
   (saved in site_theme key 'card_members', keyed by member_code). No manual colour = position colour. */
var CARD_MEMBER_COLOURS={};
function cardMemberKey(m){return String((m&&(m.member_code||m.student_id||m.id))||'').trim().toLowerCase()}
function cardManualVarsByKey(key){
  var c=(CARD_MEMBER_COLOURS||{})[String(key||'').trim().toLowerCase()];
  if(/^#[0-9a-f]{6}$/i.test(c||''))return cardBaseVars(c);
  if(typeof c==='string'&&c.indexOf('preset:')===0&&typeof CARD_PRESETS!=='undefined'){
    var name=c.slice(7),hit=CARD_PRESETS.filter(function(x){return x[0]===name})[0];
    if(hit)return cardVars(hit[1]);
  }
  return null;
}
function cardManualVars(m){return cardManualVarsByKey(cardMemberKey(m))}
function cardBaseVars(c){
  var r=hx(c)||[36,26,110],light=(r[0]*299+r[1]*587+r[2]*114)/1000>165;
  var b=mixc(c,'#000000',.38),d=mixc(c,'#000000',.68),acc=mixc(c,'#ffffff',.28);
  return {'--ic-a':c,'--ic-b':b,'--ic-c':d,'--ic-accent':acc,'--ic-tag':acc,
    '--ic-text':light?'#16123A':'#FFFFFF','--ic-sub':light?'#3A3560':'#E4E4F0','--ic-sub2':light?'#5A5480':'#C3C3D6',
    '--ic-glass':light?'#00000010':'#ffffff14','--ic-foot':d+'99','--ic-hsub':acc};
}
function cardVarsStyle(v){return ' style="'+Object.keys(v).map(function(k){return k+':'+v[k]}).join(';')+'"'}
function applyManualCardColours(){
  [].forEach.call(document.querySelectorAll('.ic2[data-role]'),function(el){
    var v=cardManualVarsByKey(el.dataset.mc||el.dataset.sid);
    if(!v)return;
    Object.keys(v).forEach(function(k){el.style.setProperty(k,v[k])});
  });
}
function cardPosStyle(role,m){
  var P={
    'president':['#2B2B2B','#171717','#0A0A0A','#D4AF37','#D4AF37'],
    'vice president':['#7B1E3A','#4A0F22','#1E0510','#FF5C7A','#FFB020'],
    'general secretary':['#0B6E4F','#064635','#021F18','#2ECC71','#F59E0B'],
    'joint general secretary':['#0F766E','#115E59','#042F2E','#2DD4BF','#F59E0B'],
    'organizing secretary':['#9A3412','#7C2D12','#431407','#FB923C','#FACC15'],
    'head organizer':['#3F6212','#365314','#1A2E05','#A3E635','#F59E0B'],
    'publication secretary':['#6D28D9','#4C1D95','#2E1065','#C084FC','#F472B6'],
    'treasurer':['#0B3C5D','#0A2540','#041322','#1CA7EC','#F59E0B'],
    'head of it department':['#155E75','#164E63','#082F3A','#22D3EE','#818CF8'],
    'executive member':['#241A6E','#110C3A','#05030F','#B3379F','#E03447'],
    'faculty advisor':['#0F3D3E','#0A2A2E','#04181B','#2DD4BF','#D4AF37'],
    'lecturer':['#0F3D3E','#0A2A2E','#04181B','#2DD4BF','#D4AF37'],
    'assistant professor':['#0F3D3E','#0A2A2E','#04181B','#2DD4BF','#D4AF37'],
    'associate professor':['#0F3D3E','#0A2A2E','#04181B','#2DD4BF','#D4AF37'],
    'professor':['#0F3D3E','#0A2A2E','#04181B','#2DD4BF','#D4AF37'],
    'dean & head':['#4A0E18','#2A060D','#120208','#D4AF37','#D4AF37']
  };
  var rl=String(role||'').toLowerCase(),parts=(rl.indexOf('dean')>-1?['dean & head']:rl.split(/[,/&]/)),i,k,c=null;
  for(i=0;i<parts.length;i++){
    k=parts[i].trim().replace(/\s+/g,' ');
    if(k==='organisation secretary'||k==='organization secretary'||k==='organizer secretary')k='organizing secretary';
    if(k==='head of it')k='head of it department';
    if(!k||k==='general member'||k==='designation')continue;
    c=P[k]||P['executive member'];break;
  }
  var manual=cardManualVars(m);if(manual)return cardVarsStyle(manual);
  if(!c)return '';
  return ' style="--ic-a:'+c[0]+';--ic-b:'+c[1]+';--ic-c:'+c[2]+';--ic-accent:'+c[3]+';--ic-tag:'+c[4]+';--ic-text:#FFFFFF;--ic-sub:#E4E4F0;--ic-sub2:#C3C3D6;--ic-glass:#ffffff14;--ic-foot:'+c[2]+'99;--ic-hsub:'+c[3]+'"';
}
/* ID card colours: variables with defaults; the admin picks a look and every card changes */
var CARD_DEF={a:'#241A6E',b:'#110C3A',c:'#05030F',accent:'#B3379F',tag:'#E03447',text:'#FFFFFF'};
var CARD_PRESETS=[['Royal (default)',CARD_DEF],['Ocean',{a:'#0B3C5D',b:'#0A2540',c:'#041322',accent:'#1CA7EC',tag:'#F59E0B',text:'#FFFFFF'}],['Emerald',{a:'#0B6E4F',b:'#064635',c:'#021F18',accent:'#2ECC71',tag:'#F59E0B',text:'#FFFFFF'}],['Crimson',{a:'#7B1E3A',b:'#4A0F22',c:'#1E0510',accent:'#FF5C7A',tag:'#FFB020',text:'#FFFFFF'}],['Organizing Orange',{a:'#9A3412',b:'#7C2D12',c:'#431407',accent:'#FB923C',tag:'#FACC15',text:'#FFFFFF',hsub:'#FB923C'}],['Gold and black',{a:'#2B2B2B',b:'#171717',c:'#0A0A0A',accent:'#D4AF37',tag:'#D4AF37',text:'#FFFFFF'}],['Light',{a:'#FFFFFF',b:'#F4F1FF',c:'#E7E1FF',accent:'#B3379F',tag:'#E03447',text:'#241A6E'}]];
function hx(c){var m=/^#?([0-9a-f]{6})$/i.exec(c||'');if(!m)return null;var n=parseInt(m[1],16);return [n>>16&255,n>>8&255,n&255]}
function mixc(a,b,t){var x=hx(a),y=hx(b);if(!x||!y)return a;return '#'+[0,1,2].map(function(i){return ('0'+Math.round(x[i]*(1-t)+y[i]*t).toString(16)).slice(-2)}).join('')}
function cardVars(o){
  o=Object.assign({},CARD_DEF,o||{});var r=hx(o.text)||[255,255,255],dark=(r[0]*299+r[1]*587+r[2]*114)/1000>140;
  return {'--ic-a':o.a,'--ic-b':o.b,'--ic-c':o.c,'--ic-accent':o.accent,'--ic-tag':o.tag,'--ic-text':o.text,'--ic-sub':mixc(o.text,o.b,.28),'--ic-sub2':mixc(o.text,o.b,.45),'--ic-glass':dark?'#ffffff12':'#00000010','--ic-foot':(dark?o.c:o.b)+'99','--ic-hsub':o.hsub||(dark?'#f0b6e6':o.accent)};
}
function applyCardTheme(o){var v=cardVars(o);Object.keys(v).forEach(function(k){document.documentElement.style.setProperty(k,v[k])})}
function resetCardTheme(){Object.keys(cardVars()).forEach(function(k){document.documentElement.style.removeProperty(k)})}
if(sb)Promise.resolve(sb.from('site_theme').select('*').eq('key','card')).then(function(r){try{if(r.data&&r.data[0])applyCardTheme(JSON.parse(r.data[0].value))}catch(e){}}).catch(function(){});
if(sb)Promise.resolve(sb.from('site_theme').select('*').eq('key','card_members')).then(function(r){try{if(r.data&&r.data[0]){CARD_MEMBER_COLOURS=JSON.parse(r.data[0].value||'{}')||{};applyManualCardColours()}}catch(e){}}).catch(function(){});
function cardColorAdm(b){
  var cur=Object.assign({},CARD_DEF),sample={full_name:'Rahim Uddin',designation:'General Member',student_id:'CE2101042',batch:'22nd',semester:'7th',blood_group:'O+',photo_url:''};
  var K=[['a','Top colour'],['b','Middle colour'],['c','Bottom colour'],['accent','Accent (lines, photo frame, position tag)'],['tag','Small label'],['text','Text']];
  function paint(){var w=$('#cp-prev');if(!w)return;var pc=w.querySelector('.ic2');if(pc&&pc.dataset.role!=='General Member')w.innerHTML=cardHtml(sample,true);var v=cardVars(cur);Object.keys(v).forEach(function(k){w.style.setProperty(k,v[k])});[].forEach.call(document.querySelectorAll('#cpf input[type=color]'),function(i){i.value=cur[i.dataset.k]||'#000000'})}
  function draw(){
    b.innerHTML='<div class="two"><form class="f" id="cpf"><span class="tag">ID CARD</span><h3 style="font-size:20px;margin:8px 0 2px">General Member card colours</h3><p class="muted" style="margin:0 0 8px">This colour is the same for every General Member. Executive members get their own colour below, set manually for each person. Press Save to update General Member ID cards.</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">'+CARD_PRESETS.map(function(p,i){return '<button type="button" class="btn sm lt" data-p="'+i+'">'+p[0]+'</button>'}).join('')+'</div>'+K.map(function(k){return '<label>'+k[1]+'</label><input type="color" data-k="'+k[0]+'" value="'+cur[k[0]]+'" style="min-height:44px;padding:2px;width:100%">'}).join('')+'<button type="button" class="btn sm" id="cp-save" style="margin-top:12px">Save for General Member cards</button> <button type="button" class="btn sm lt" id="cp-reset">Back to default</button><div id="cp-m"></div></form><div id="cp-prev" style="display:grid;place-items:start center">'+cardHtml(sample,true)+'</div></div><div class="f" id="cp-exec" style="margin-top:22px"><p class="muted">Loading executive members...</p></div>';
    paint();
    $('#cpf').oninput=function(e){var k=e.target.dataset&&e.target.dataset.k;if(k){cur[k]=e.target.value;paint()}};
    $('#cpf').onclick=function(e){var p=e.target.dataset&&e.target.dataset.p;if(p!==undefined&&p!==''){cur=Object.assign({},CARD_PRESETS[Number(p)][1]);paint()}};
    $('#cp-save').onclick=function(){var m=$('#cp-m');Promise.resolve(sb.from('site_theme').upsert({key:'card',value:JSON.stringify(cur),updated_at:new Date().toISOString()})).then(function(r){if(r.error){m.innerHTML='<div class="msg bad">'+esc(r.error.message)+' - run supabase-premium-v1.sql once.</div>';return}applyCardTheme(cur);m.innerHTML='<div class="msg ok">Saved. Every General Member ID card now uses these colours.</div>'})};
    $('#cp-reset').onclick=function(){var m=$('#cp-m');Promise.resolve(sb.from('site_theme').delete().eq('key','card')).then(function(){resetCardTheme();cur=Object.assign({},CARD_DEF);paint();m.innerHTML='<div class="msg ok">Back to the default colours.</div>'})};
    execList();
  }
  var manual=Object.assign({},CARD_MEMBER_COLOURS);
  function isExec(m){return String(m.position||m.designation||'').toLowerCase().split(/[,/&]/).some(function(x){x=x.trim();return x&&x!=='general member'&&x!=='designation'})}
  function execList(){
    var box=$('#cp-exec');if(!box)return;
    Promise.all([
      Promise.resolve(sb.from('members').select('id,full_name,student_id,member_code,position,designation,batch,status,member_type,department').eq('status','approved').order('full_name')),
      Promise.resolve(sb.from('site_theme').select('*').eq('key','card_members'))
    ]).then(function(r){
      try{if(r[1].data&&r[1].data[0])manual=JSON.parse(r[1].data[0].value)||{}}catch(e){}
      CARD_MEMBER_COLOURS=Object.assign({},manual);
      var all=(r[0].data||[]),showAll=false;
      var list=all.filter(isExec);
      list.sort(function(a,b){return String(a.position||a.designation).localeCompare(String(b.position||b.designation))||String(a.full_name).localeCompare(String(b.full_name))});
      if(r[0].error){box.innerHTML='<div class="msg bad">'+esc(r[0].error.message)+'</div>';return}
      box.innerHTML='<span class="tag">EXECUTIVE MEMBERS</span><h3 style="font-size:20px;margin:8px 0 2px">Manual colour for each person</h3>'
        +'<p class="muted" style="margin:0 0 10px">Prottek jon er jonno default preset colour (Royal, Ocean, Emerald, Crimson, Organizing Orange, Gold and black, Light) ba nijer custom colour pick koro, tarpor Save press koro. Manual colour na dile executive der position colour ar General Member der uporer shared colour cholbe.</p>'
        +'<label style="display:flex;gap:8px;align-items:center;margin:0 0 10px"><input type="checkbox" id="cp-all" style="width:auto;min-height:auto"> Show all members (General Member shoho)</label>'
        +'<input id="cp-q" type="search" placeholder="Search name or position..." style="min-height:42px;margin-bottom:10px;max-width:340px;width:100%">'
        +'<div id="cp-rows"></div>'
        +'<button type="button" class="btn sm" id="cp-exec-save" style="margin-top:12px">Save manual colours</button><div id="cp-exec-m"></div>';
      function statusOf(key){
        var v=manual[key];
        if(!v)return 'Default colour';
        return v.indexOf('preset:')===0?'Manual: '+v.slice(7):'Manual custom colour';
      }
      function preview(row,vars){
        var pv=$('#cp-prev');
        pv.innerHTML=cardHtml({full_name:row.dataset.name,designation:row.dataset.pos,student_id:row.dataset.sid,member_code:row.dataset.key,batch:'',semester:'',blood_group:'',photo_url:'',member_type:row.dataset.type||'',department:row.dataset.dept||''},true);
        if(!vars)return;
        var el=pv.querySelector('.ic2');
        Object.keys(vars).forEach(function(k){el.style.setProperty(k,vars[k])});
      }
      function rows(){
        var q=($('#cp-q').value||'').toLowerCase();
        var src=showAll?all:list;
        var show=src.filter(function(m){return !q||(m.full_name+' '+(m.position||m.designation||'')+' '+(m.member_code||'')).toLowerCase().indexOf(q)>-1});
        $('#cp-rows').innerHTML=show.length?show.map(function(m){
          var key=cardMemberKey(m),v=manual[key]||'',isPreset=v.indexOf('preset:')===0,isHex=/^#[0-9a-f]{6}$/i.test(v);
          var preset=CARD_PRESETS.filter(function(x){return 'preset:'+x[0]===v})[0];
          var sel='<select class="cp-sel" style="min-height:44px;max-width:190px"><option value=""'+(!v?' selected':'')+'>Default colour</option>'
            +CARD_PRESETS.map(function(x){return '<option value="preset:'+esc(x[0])+'"'+(v==='preset:'+x[0]?' selected':'')+'>'+esc(x[0])+'</option>'}).join('')
            +'<option value="custom"'+(isHex?' selected':'')+'>Custom colour</option></select>';
          return '<div class="cp-row" data-key="'+esc(key)+'" data-name="'+esc(m.full_name)+'" data-pos="'+esc(m.position||m.designation||'')+'" data-sid="'+esc(m.student_id||'')+'" data-type="'+esc(m.member_type||'')+'" data-dept="'+esc(m.department||'')+'" style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid #eee9fb;flex-wrap:wrap">'
            +'<div style="flex:1;min-width:200px"><b>'+esc(m.full_name)+'</b><div class="muted">'+esc(m.position||m.designation||'')+' &bull; '+esc(m.member_code||m.student_id||'')+'</div></div>'
            +'<span class="muted cp-st">'+esc(statusOf(key))+'</span>'+sel
            +'<input type="color" class="cp-col" value="'+(isHex?v:(preset?preset[1].a:'#241a6e'))+'" style="width:64px;min-height:44px;padding:2px">'
            +'<button type="button" class="btn sm lt cp-rst">Reset</button></div>';
        }).join(''):'<p class="muted">No member found.</p>';
      }
      rows();
      $('#cp-q').oninput=rows;
      box.oninput=function(e){
        if(!e.target.classList.contains('cp-col'))return;
        var row=e.target.closest('.cp-row'),key=row.dataset.key;
        manual[key]=e.target.value;
        row.querySelector('.cp-sel').value='custom';
        row.querySelector('.cp-st').textContent=statusOf(key)+' (not saved yet)';
        preview(row,cardBaseVars(e.target.value));
      };
      box.onchange=function(e){
        if(e.target.id==='cp-all'){showAll=e.target.checked;rows();return}
        if(!e.target.classList.contains('cp-sel'))return;
        var row=e.target.closest('.cp-row'),key=row.dataset.key,val=e.target.value;
        if(!val){delete manual[key];preview(row,null)}
        else if(val==='custom'){manual[key]=row.querySelector('.cp-col').value;preview(row,cardBaseVars(manual[key]))}
        else{
          manual[key]=val;
          var preset=CARD_PRESETS.filter(function(x){return 'preset:'+x[0]===val})[0];
          if(preset){row.querySelector('.cp-col').value=preset[1].a;preview(row,cardVars(preset[1]))}
        }
        row.querySelector('.cp-st').textContent=statusOf(key)+' (not saved yet)';
      };
      box.onclick=function(e){
        if(e.target.id==='cp-exec-save'){
          var m=$('#cp-exec-m');m.innerHTML='<div class="msg">Saving...</div>';
          Promise.resolve(sb.from('site_theme').upsert({key:'card_members',value:JSON.stringify(manual),updated_at:new Date().toISOString()})).then(function(x){
            if(x.error){m.innerHTML='<div class="msg bad">'+esc(x.error.message)+' - run supabase-premium-v1.sql once.</div>';return}
            CARD_MEMBER_COLOURS=Object.assign({},manual);
            m.innerHTML='<div class="msg ok">Saved. Jar jonno jeta set korecho, tar card e shei colour dekhabe.</div>';rows();
          });return;
        }
        if(!e.target.classList.contains('cp-rst'))return;
        var row=e.target.closest('.cp-row');delete manual[row.dataset.key];rows();
      };
    }).catch(function(){box.innerHTML='<div class="msg bad">Executive list load hoy nai. Page reload koro.</div>'});
  }
  Promise.resolve(sb.from('site_theme').select('*').eq('key','card')).then(function(r){try{if(r.data&&r.data[0])Object.assign(cur,JSON.parse(r.data[0].value))}catch(e){}draw()}).catch(function(){draw()});
}

/* admin: content and Drive backup */
function contentAdm(b){
  var on=!!CFG.CONTENT_URL&&String(CFG.CONTENT_URL).indexOf('http')===0;
  b.innerHTML='<div class="f adm-card" style="max-width:760px;padding:22px"><span class="tag">CONTENT</span><h3 style="font-size:20px;margin:8px 0 2px">Content control and Drive backup</h3><p class="muted" style="margin:0 0 10px">All website content is controlled from this Admin Panel: events, notices, news, committee, gallery and courses are added and edited here, and the data is stored in Supabase. Google Drive holds the backup copy and uploaded files.</p>'
   +'<p><b>Content control:</b> Admin Panel (this panel)<br><b>Main data:</b> Supabase<br><b>Drive backup:</b> '+(on?'connected':'not connected yet')+'<br><b>Premium:</b> '+(CFG.PREMIUM_ENABLED?'ON':'OFF')+'</p><div id="cn-s" class="muted"></div>'+(on?'<button class="btn sm" id="cn-go" style="margin-top:10px">Sync now</button>':'')+'<div id="cn-m"></div></div>';
  if(!on)return;
  fetch(CFG.CONTENT_URL+(CFG.CONTENT_URL.indexOf('?')>-1?'&':'?')+'type=status').then(function(r){return r.json()}).then(function(s){var el=$('#cn-s');if(el)el.innerHTML='Last sync: <b>'+(s.last_sync?fmt(s.last_sync):'never')+'</b>'+(s.report?'<br>'+s.report.map(esc).join('<br>'):'')}).catch(function(){});
  $('#cn-go').onclick=function(){var m=$('#cn-m'),t=this;t.disabled=true;m.innerHTML='<div class="msg">Syncing...</div>';
    sb.auth.getSession().then(function(s){return fetch(CFG.CONTENT_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'sync',token:s.data.session.access_token})})}).then(function(r){return r.json()}).then(function(j){t.disabled=false;DRV_SNAP={};m.innerHTML=j.ok?'<div class="msg ok">Done.</div>':'<div class="msg bad">'+esc(j.error||'Failed')+'</div>';if(j.ok)contentAdm(b)}).catch(function(){t.disabled=false;m.innerHTML='<div class="msg bad">Could not reach the Drive script.</div>'})};
}
(function(){
  if(typeof NAVG!=='undefined')NAVG.forEach(function(g){
    if(g[0]==='CLUB'){g[1].push(['cnt','Content & Drive Backup','book']);g[1].push(['cardc','ID Card Colours','edit'])}
    if(g[0]==='FINANCE')g[1].push(['sub','Premium Subscribers','shield']);
  });
  if(typeof TTL!=='undefined'){TTL.cnt='Content and Drive backup';TTL.cardc='ID card colours';TTL.sub='Premium subscribers'}
})();

/* ===== v24: export everything (so the site can move to any hosting) ===== */
var EXPORT_TABLES=['members','events','notices','courses','locations','gallery','site_settings','site_theme','site_cards','portal_settings','portal_notices','portal_accounts','role_perms','attendance_sessions','attendance','member_tasks','meetings','internal_docs','certificates','event_regs','event_duties','subscriptions','change_requests','password_change_requests','contact_messages','feedback','reports','admins'];
var EXP={};
function csvCell(v){if(v==null)return '';var s=typeof v==='object'?JSON.stringify(v):String(v);return /[",\n\r]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}
function toCsv(rows){
  if(!rows.length)return '';
  var cols=[];rows.forEach(function(r){Object.keys(r).forEach(function(k){if(cols.indexOf(k)<0)cols.push(k)})});
  return '\ufeff'+cols.join(',')+'\r\n'+rows.map(function(r){return cols.map(function(c){return csvCell(r[c])}).join(',')}).join('\r\n');
}
function dlText(name,text,mime){
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:mime||'text/plain'}));a.download=name;
  document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500);
}
function exportAdm(b){
  EXP={};
  b.innerHTML='<div class="f" style="max-width:820px"><span class="tag">EXPORT</span><h3 style="font-size:20px;margin:8px 0 2px">Take all your data with you</h3>'
   +'<p class="muted" style="margin:0 0 10px">Your data is yours. This page copies every table of the club database to your phone or computer, so you can move the website to any hosting (GitHub, Hostinger, your own server) whenever you want. Nothing is changed or deleted.</p>'
   +'<button class="btn sm" id="ex-go">Read all my data</button> <button class="btn sm lt" id="ex-all" disabled>Download everything (one JSON file)</button><div id="ex-t" style="margin-top:14px"></div>'
   +'<h3 style="font-size:17px;margin:22px 0 6px">The other places your data lives</h3>'
   +'<ul class="muted" style="margin:0;padding-left:20px;line-height:1.7"><li><b>Website content</b> (events, notices, news, committee): controlled from the Admin Panel, stored in Supabase; use the export below for a full copy.</li><li><b>Google Drive</b>: the folders <b>SUCEC Content</b>, member photos and certificates: right click &gt; Download.</li><li><b>Google Sheets</b> (registrations, finance, join answers): File &gt; Download &gt; CSV or Excel.</li><li><b>Photo and certificate files</b>: this export holds their links. The files themselves stay in Supabase Storage (bucket member-photos) or Drive.</li></ul></div>';
  $('#ex-go').onclick=function(){
    var go=this,out=$('#ex-t'),done=0,rows=[];go.disabled=true;
    var step=EXPORT_TABLES.reduce(function(p,t){
      return p.then(function(){
        out.innerHTML='<p class="muted">Reading '+esc(t)+' ... ('+done+'/'+EXPORT_TABLES.length+')</p>';
        return Promise.resolve(sb.from(t).select('*').limit(20000)).then(function(r){
          done++;
          if(r.error)rows.push('<tr><td>'+esc(t)+'</td><td class="muted">not available</td><td></td></tr>');
          else{EXP[t]=r.data||[];rows.push('<tr><td><b>'+esc(t)+'</b></td><td>'+EXP[t].length+' rows</td><td>'+(EXP[t].length?'<button class="btn sm lt" data-csv="'+esc(t)+'">CSV</button>':'')+'</td></tr>')}
        }).catch(function(){done++;rows.push('<tr><td>'+esc(t)+'</td><td class="muted">not available</td><td></td></tr>')});
      });
    },Promise.resolve());
    step.then(function(){
      out.innerHTML=mpTable(['Table','Content',''],rows,'Nothing found');
      go.disabled=false;go.textContent='Read again';
      var all=$('#ex-all');all.disabled=!Object.keys(EXP).length;
      all.onclick=function(){dlText('sucec-export-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify({exported_at:new Date().toISOString(),tables:EXP},null,1),'application/json')};
      out.onclick=function(e){var t=e.target.dataset&&e.target.dataset.csv;if(t)dlText('sucec-'+t+'-'+new Date().toISOString().slice(0,10)+'.csv',toCsv(EXP[t]),'text/csv')};
    });
  };
}
(function(){
  if(typeof NAVG!=='undefined')NAVG.forEach(function(g){if(g[0]==='SITE')g[1].push(['exp','Export / Move out','download'])});
  if(typeof TTL!=='undefined')TTL.exp='Export all data (move to any hosting)';
})();


;

/* ===== script-04 ===== */


/* v47: instant EN/Bangla + Sheet auto-store. Embedded dictionary = instant cache for every
   visitor (no waiting); optional Google Sheet CSV syncs in background.
   EN mode: observer OFF and exact restore. User-authored titles/bodies kept. */
(function(){
/* ===== v176 certificates: ID-tied private certs, admin free days + separate General/Executive rising fee tiers ===== */
(function(){
var st=document.createElement('style');st.textContent='html[data-theme="dark"] .adm-pad .tag{color:#fff!important}html:not([data-theme="dark"]) .adm-pad .tag{color:#000!important}.cert-card{border:1px solid rgba(231,84,200,.55)!important;box-shadow:0 0 22px rgba(91,46,229,.35);transition:.28s}.cert-card:hover{transform:translateY(-4px);border-color:#e754c8!important;box-shadow:0 14px 34px rgba(91,46,229,.35),0 0 28px rgba(231,84,200,.55)}.cert-card:active{transform:translateY(-1px)}.cert-ic{width:46px;height:46px;border-radius:13px;background:linear-gradient(135deg,#5b2ee5,#c2189e);display:inline-flex;align-items:center;justify-content:center;font-size:21px;color:#fff;box-shadow:0 8px 20px rgba(194,24,158,.45);vertical-align:middle;margin-right:10px}.cert-days{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:6px 0}.cert-days button{padding:10px;border-radius:11px;border:1px solid #8b7cf0;background:transparent;color:inherit;font-weight:700;cursor:pointer}.cert-days button.on{background:linear-gradient(135deg,#5b2ee5,#c2189e);color:#fff;border-color:#e754c8}.cert-tier{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0}.cert-tier input{width:90px}.cert-person{display:block;width:100%;text-align:left;color:inherit;border:1px solid rgba(139,124,240,.55);border-radius:13px;padding:12px 14px;margin:8px 0;background:transparent;cursor:pointer;font:inherit;transition:.28s}.cert-person:hover{transform:translateY(-2px);border-color:#e754c8}.cert-person.sel{border-color:#e754c8;box-shadow:0 0 22px rgba(231,84,200,.55)}.cert-tierbox{border:1px solid rgba(139,124,240,.5);border-radius:15px;padding:14px;margin:12px 0;transition:.28s}.cert-tierbox.applied{border-color:#e754c8;box-shadow:0 0 24px rgba(231,84,200,.5)}';document.head.appendChild(st);
function certLang(en,bn){try{return localStorage.getItem('sucec_lang')==='bn'?bn:en}catch(e){return en}}
function daysLeft(c){return Math.ceil((new Date(c.free_until)-Date.now())/864e5)}
function tierRows(tiers){return (tiers||[{days:30,fee:20},{days:90,fee:50},{days:null,fee:100}]).map(function(t){
 return '<div class="cert-tier"><span>For the first</span><input type="number" min="1" class="ct-days" value="'+(t.days==null?'':t.days)+'" placeholder="the rest"><span>days after the deadline, fee</span><input type="number" min="0" class="ct-fee" value="'+(t.fee==null?'':t.fee)+'"><span>tk</span><button type="button" class="btn sm bad ct-rm">Remove</button></div>'}).join('')}
function readTiers(box){var out=[];box.querySelectorAll('.cert-tier').forEach(function(r){var d=r.querySelector('.ct-days').value,f=r.querySelector('.ct-fee').value;if(f!==''&&Number(f)>=0)out.push({days:d===''?null:Number(d),fee:Number(f)})});return out}
function bindTiers(box){box.querySelectorAll('.ct-rm').forEach(function(b){b.onclick=function(){b.closest('.cert-tier').remove()}})}
/* Admin / officer: ID search + exact person, separate General/Executive fee sets */
MPV.cert=function(b){
 Promise.all([sb.rpc('cert_members'),sb.rpc('cert_admin_list')]).then(function(rs){
  if(rs[0].error||rs[1].error){b.innerHTML='<div class="msg bad">'+esc(setupErrText(rs[0].error||rs[1].error))+'<br>Please run supabase-certificates-v2.sql once first.</div>';return}
  var L=rs[0].data||[],A=rs[1].data||{certs:[],pays:[]};
  function typeTag(t){return t==='executive'?'<span class="tag">Executive fee</span>':'<span class="tag">General fee</span>'}
  b.innerHTML='<form class="f cert-card" id="cf2" style="max-width:760px;padding:20px;margin-bottom:16px"><h3 style="margin:0 0 4px"><span class="cert-ic">&#11014;</span>Upload certificate</h3>'
  +'<label>Certificate type</label><select id="cf-kind"><option value="personal">Personal — one person only (name written)</option><option value="open">Open for all — one file, no name, everyone can download</option></select><div id="cf-personal"><p class="muted">Search by Student ID or name and select the exact person. The certificate will be tied to that person’s member ID — nobody else will be able to see or download it.</p>'
  +'<label>1. Search by Student ID, name or member code</label><input id="cf-search" placeholder="Type a Student ID or name…"><div id="cf-people"></div>'
  +'<div id="cf-selected" class="msg">Select the exact person first.</div>'
  +'<label>Fee type</label><select id="cf-feetype"><option value="auto">Auto — by position (General / Executive)</option><option value="general">General Member fee</option><option value="executive">Executive fee</option></select>'
  +'</div><div id="cf-open-note" class="msg" style="display:none">Open certificate: upload one file with no name written on it. Every member will see the same file in My Certificates and can download it. General Members pay the General fee and Executives pay the Executive fee after the free time; payment unlocks it only for the person who paid.</div><label>2. Certificate title / event name *</label><input name="t" required>'
  +'<label>3. Certificate file (PDF / JPG / PNG, max 10MB) *</label><input name="file" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" required>'
  +'<label>Free download time — set manually by Admin</label><div class="cert-days"><button type="button" data-d="7">7 days</button><button type="button" data-d="15" class="on">15 days</button><button type="button" data-d="30">30 days</button><button type="button" data-d="custom">Custom</button></div>'
  +'<div id="cf-custom" style="display:none"><label>Custom free days</label><input name="custom" type="number" min="0" value="15"></div>'
  +'<label>4. Fee tiers after the free time — set both sets manually (later = higher fee)</label>'
  +'<div class="cert-tierbox" id="cf-box-general"><h4 style="margin:0">General Member fee <span class="muted" id="cf-tag-general"></span></h4><div id="cf-tiers-general">'+tierRows([{days:30,fee:20},{days:90,fee:50},{days:null,fee:100}])+'</div><button type="button" class="btn sm alt" data-addtier="general">+ Add tier</button></div>'
  +'<div class="cert-tierbox" id="cf-box-executive"><h4 style="margin:0">Executive fee <span class="muted" id="cf-tag-executive"></span></h4><div id="cf-tiers-executive">'+tierRows([{days:30,fee:10},{days:90,fee:30},{days:null,fee:60}])+'</div><button type="button" class="btn sm alt" data-addtier="executive">+ Add tier</button></div>'
  +'<p class="muted">Example amounts only — you can change them. Leave the days empty in the last tier and that fee applies from then on. Only the set for the selected person will apply; the other set stays saved.</p>'
  +'<button class="btn" style="margin-top:10px">Upload &amp; issue certificate</button><div id="cfm"></div></form>'
  +'<div class="adm-card cert-card" style="padding:16px;margin-bottom:16px"><h3 style="margin-top:0"><span class="cert-ic">&#128274;</span>Who can see whose certificate?</h3><p class="muted">The file stays private, and the record saves the selected person’s member ID. When a member logs in, the server sends only the certificates of their own member ID; another person’s certificate will not appear in the list, and a guessed download link will not open — before download, the server checks again whether the certificate is theirs, whether the free time is still running, or whether payment is approved.</p></div>'
  +'<div class="adm-card cert-card" style="padding:16px;margin-bottom:16px"><h3 style="margin-top:0"><span class="cert-ic">&#128179;</span>Certificate payment requests</h3>'
  +(A.pays.length?A.pays.map(function(p){return '<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;border-top:1px solid rgba(139,124,240,.35);padding:10px 0"><div><b>'+esc(p.name)+'</b> <span class="muted">'+esc(p.position||'')+' &bull; '+esc(p.student_id||'')+'</span><div class="muted">'+esc(p.title)+'<br>'+esc(p.method)+' &bull; Sender '+esc(p.sender_number)+' &bull; TrxID '+esc(p.trx_id)+' &bull; '+esc(p.amount)+' tk &bull; Reference: '+esc(p.reference)+'<br>'+fmt(p.created_at)+'</div></div><div><span class="tag">'+esc(p.status)+'</span>'+(p.status==='pending'?'<br><br><button class="btn sm ok" data-pay="'+p.id+'" data-ok="1">Check payment and Approve</button> <button class="btn sm bad" data-pay="'+p.id+'" data-ok="0">Reject</button>':'')+'</div></div>'}).join(''):'<p class="muted">No payment request yet.</p>')+'</div>'
  +'<div class="adm-card cert-card" style="padding:16px"><h3 style="margin-top:0">Issued certificates</h3>'
  +(A.certs.length?A.certs.map(function(c){var dl=daysLeft(c);return '<div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;border-top:1px solid rgba(139,124,240,.35);padding:10px 0"><div><b>'+esc(c.name)+'</b> <span class="muted">'+esc(c.student_id||'')+'</span> '+(c.is_open?'<span class="tag">Open for all</span>':typeTag(c.recipient_type))+'<div class="muted">'+esc(c.title)+' &bull; Issued '+fmt(c.issued_at)+' &bull; Free '+esc(c.free_days)+' days</div></div><span class="tag">'+(dl>0?'Free: '+dl+' days left':'Locked &bull; now '+esc(c.fee_now)+' tk')+'</span><button class="btn sm cert-del" data-id="'+esc(c.id)+'" data-path="'+esc(c.file_path||'')+'" data-name="'+esc(c.name)+'" data-title="'+esc(c.title)+'" style="background:#c0392b;color:#fff">Delete certificate</button></div>'}).join(''):'<p class="muted">No certificate issued yet.</p>')+'</div>';
  b.querySelectorAll('.cert-del').forEach(function(btn){btn.onclick=function(){var bn=localStorage.getItem('sucec_lang')==='bn';var msg=bn?('সার্টিফিকেট মুছে ফেলবেন?\n'+btn.dataset.name+' — '+btn.dataset.title+'\nফাইল, রেকর্ড ও পেমেন্টের তথ্য স্থায়ীভাবে মুছে যাবে।'):('Delete this certificate?\n'+btn.dataset.name+' — '+btn.dataset.title+'\nThe file, record and payment history will be permanently removed.');if(!confirm(msg))return;btn.disabled=true;var delRec=function(){sb.rpc('cert_delete',{p_id:btn.dataset.id}).then(function(r){if(r.error){btn.disabled=false;alert((bn?'মুছতে সমস্যা হয়েছে: ':'Could not delete: ')+(r.error.message||''));return}MPV.cert(b)})};if(btn.dataset.path){sb.storage.from('certificates').remove([btn.dataset.path]).then(function(r){if(r.error){btn.disabled=false;alert((bn?'ফাইল মুছতে সমস্যা হয়েছে: ':'Could not delete the file: ')+(r.error.message||''));return}delRec()})}else delRec()}});var freeDays=15,SEL=null;
  var boxes={general:b.querySelector('#cf-tiers-general'),executive:b.querySelector('#cf-tiers-executive')};
  bindTiers(boxes.general);bindTiers(boxes.executive);
  function appliedType(){var v=b.querySelector('#cf-feetype').value;return v==='auto'?(SEL?SEL.recipient_type:'general'):v}
  function applyType(){var t=appliedType();
   b.querySelector('#cf-selected').innerHTML=SEL?('<b>Selected:</b> '+esc(SEL.name)+'<br>Student ID: '+esc(SEL.student_id||'-')+' &bull; '+esc(SEL.position||'')+'<br>Certificate tied to this person only. Fee type: <b>'+(t==='executive'?'Executive':'General Member')+'</b>'):'Select the exact person first.';
   ['general','executive'].forEach(function(k){b.querySelector('#cf-box-'+k).classList.toggle('applied',k===t);b.querySelector('#cf-tag-'+k).textContent=k===t?'— this fee will apply':'— for the other type'});}
  function drawPeople(){var q=b.querySelector('#cf-search').value.trim().toLowerCase();
   var hits=L.filter(function(m){return !q||String(m.name||'').toLowerCase().indexOf(q)>-1||String(m.student_id||'').toLowerCase().indexOf(q)>-1||String(m.member_code||'').toLowerCase().indexOf(q)>-1}).slice(0,30);
   b.querySelector('#cf-people').innerHTML=hits.length?hits.map(function(m){return '<button type="button" class="cert-person'+(SEL&&SEL.id===m.id?' sel':'')+'" data-person="'+m.id+'"><b>'+esc(m.name)+'</b> '+typeTag(m.recipient_type)+'<br><span class="muted">Student ID: '+esc(m.student_id||'-')+(m.member_code?' &bull; '+esc(m.member_code):'')+' &bull; '+esc(m.position||'')+'</span></button>'}).join(''):'<p class="muted">No one was found with this ID or name. Please check whether the ID is correct.</p>';
   b.querySelectorAll('[data-person]').forEach(function(x){x.onclick=function(){SEL=L.filter(function(m){return m.id===x.dataset.person})[0];drawPeople();applyType()}});}
  drawPeople();applyType();
  b.querySelector('#cf-search').oninput=drawPeople;
  b.querySelector('#cf-kind').onchange=function(){var open=this.value==='open';b.querySelector('#cf-personal').style.display=open?'none':'';b.querySelector('#cf-open-note').style.display=open?'':'none';['general','executive'].forEach(function(k){b.querySelector('#cf-box-'+k).classList.toggle('applied',open||k===appliedType());b.querySelector('#cf-tag-'+k).textContent=open?'— applies to '+(k==='executive'?'Executives':'General Members'):(k===appliedType()?'— this fee will apply':'— for the other type')})};
  b.querySelector('#cf-feetype').onchange=applyType;
  b.querySelectorAll('.cert-days button').forEach(function(x){x.onclick=function(){b.querySelectorAll('.cert-days button').forEach(function(y){y.classList.remove('on')});x.classList.add('on');var cust=x.dataset.d==='custom';b.querySelector('#cf-custom').style.display=cust?'':'none';freeDays=cust?null:Number(x.dataset.d)}});
  b.querySelectorAll('[data-addtier]').forEach(function(x){x.onclick=function(){var box=boxes[x.dataset.addtier];box.insertAdjacentHTML('beforeend',tierRows([{days:null,fee:''}]));bindTiers(box)}});
  b.querySelectorAll('[data-pay]').forEach(function(x){x.onclick=function(){x.disabled=true;sb.rpc('cert_pay_set',{p_id:x.dataset.pay,p_approve:x.dataset.ok==='1'}).then(function(r){if(r.error){x.disabled=false;alert(perr(r.error));return}MPV.cert(b)})}});
  b.querySelector('#cf2').onsubmit=function(e){e.preventDefault();var f=e.target,d=new FormData(f),file=f.file.files[0],m=b.querySelector('#cfm');
   var fd=freeDays==null?Number(d.get('custom')):freeDays,tg=readTiers(boxes.general),te=readTiers(boxes.executive);
   var isOpen=b.querySelector('#cf-kind').value==='open';if(!isOpen&&!SEL){m.innerHTML='<div class="msg bad">Search by Student ID or name and select the exact person first.</div>';return}
   if(!file){m.innerHTML='<div class="msg bad">Please select the certificate file.</div>';return}
   if(file.size>10*1024*1024){m.innerHTML='<div class="msg bad">The file is larger than 10MB.</div>';return}
   if(!(fd>=0)||!tg.length||!te.length){m.innerHTML='<div class="msg bad">Please set the free days and at least one fee tier in both the General and Executive sets.</div>';return}
   m.innerHTML='<div class="msg">Uploading...</div>';
   var ext=(file.name.split('.').pop()||'pdf').toLowerCase(),path=(isOpen?'open':SEL.id)+'/'+crypto.randomUUID()+'.'+ext;
   sb.storage.from('certificates').upload(path,file,{contentType:file.type||'application/pdf'}).then(function(u){
    if(u.error)throw u.error;
    return isOpen?sb.rpc('cert_issue_open',{p_title:d.get('t'),p_file_path:path,p_file_name:file.name,p_free_days:fd,p_tiers_general:tg,p_tiers_executive:te}):sb.rpc('cert_issue_v3',{p_member:SEL.id,p_title:d.get('t'),p_file_path:path,p_file_name:file.name,p_free_days:fd,p_tiers_general:tg,p_tiers_executive:te,p_recipient_type:b.querySelector('#cf-feetype').value});
   }).then(function(r){if(r.error)throw r.error;m.innerHTML='<div class="msg ok">'+(isOpen?'Open certificate published. Every member will see the same file in My Certificates.':'Certificate issued to '+esc(SEL.name)+' ('+esc(SEL.student_id||'')+'). Only they will see it in My Certificates in their portal.')+'</div>';setTimeout(function(){MPV.cert(b)},1200)})
   .catch(function(err){m.innerHTML='<div class="msg bad">'+esc(setupErrText(err))+'</div>'})};
 });
};
/* Member Portal ONLY (individual login): own certificates. Shared Student Portal gets pvCertLink notice, no data. */
MPV.certs=function(b){
 sb.rpc('me_certs_v2').then(function(r){
  if(r.error){b.innerHTML='<div class="msg bad">'+esc(setupErrText(r.error))+'</div>';return}
  var L=r.data||[];
  if(!L.length){b.innerHTML='<p class="muted">No certificate issued to you yet.</p>';return}
  b.innerHTML='<h3 style="margin-top:0"><span class="cert-ic">&#127941;</span>My Certificates</h3><p class="muted">Your own certificates, plus open certificates that are the same for everyone. Another person’s personal certificate will not appear here.</p>'+L.map(function(c,i){
   var dl=daysLeft(c),state=c.allowed?(c.pay_status==='approved'?'Approved — download open':'Free: '+dl+' days left'):(c.pay_status==='pending'?'Payment pending — waiting for Admin approval':'Locked');
   var feeLine=c.allowed?'':('<div class="muted">Current fee <b>'+esc(c.fee)+' tk</b>'+(c.next_at&&c.next_fee!=null?'. Fee becomes <b>'+esc(c.next_fee)+' tk from '+fmt(c.next_at)+'</b> if not paid.':'')+'</div>');
   return '<div class="adm-card cert-card" style="padding:16px;margin-bottom:12px;display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap"><div><b>'+esc(c.title)+'</b> '+(c.is_open?'<span class="tag">Open for all</span> ':'')+'<span class="tag">'+(c.recipient_type==='executive'?'Executive fee':'General fee')+'</span><div class="muted">Issued '+fmt(c.issued_at)+' &bull; Free '+esc(c.free_days)+' days (until '+fmt(c.free_until)+')</div>'+feeLine+'</div>'
   +'<div><span class="tag">'+esc(state)+'</span><br><br>'+(c.allowed?'<button class="btn sm" data-dl="'+i+'">Download</button>':(c.pay_status==='pending'?'<button class="btn sm alt" disabled>Waiting for approval</button>':'<button class="btn sm" data-unlock="'+i+'">Pay '+esc(c.fee)+' tk &amp; unlock</button>'))+'</div></div>'}).join('');
  b.querySelectorAll('[data-dl]').forEach(function(x){x.onclick=function(){var c=L[Number(x.dataset.dl)];x.disabled=true;
   if(c.file_path){sb.storage.from('certificates').createSignedUrl(c.file_path,120,{download:c.file_name||c.title}).then(function(u){x.disabled=false;if(u.error||!u.data){alert(certLang('The download did not open. Please check the free time or payment approval.','ডাউনলোড খোলেনি। ফ্রি সময় বা পেমেন্ট অনুমোদন যাচাই করুন।'));return}window.open(u.data.signedUrl,'_blank')})}
   else if(c.legacy_url){x.disabled=false;window.open(c.legacy_url,'_blank')}
   else{x.disabled=false;alert(certLang('The file was not found. Please tell Admin.','ফাইল পাওয়া যায়নি। অ্যাডমিনকে জানান।'))}}});
  b.querySelectorAll('[data-unlock]').forEach(function(x){x.onclick=function(){var c=L[Number(x.dataset.unlock)];
   var nums=Object.keys(CFG.PAY||{}).map(function(k){return k+': '+CFG.PAY[k]}).join(' &bull; ');
   openModal('<h3 style="margin:0 0 8px">Unlock download — '+esc(c.fee)+' tk</h3>'
   +'<p>Send Money by bKash / Nagad: <b>'+nums+'</b></p><p>Reference / note must be written: <b id="cert-ref">certificate</b> <button type="button" class="btn sm alt" id="cert-copy">Copy</button> <span class="muted" id="cert-copied"></span></p>'
   +(c.next_at&&c.next_fee!=null?'<p class="muted">Fee becomes '+esc(c.next_fee)+' tk from '+fmt(c.next_at)+' if not paid.</p>':'')
   +'<form id="cpf"><label>Payment method</label><select name="method"><option>bKash</option><option>Nagad</option></select>'
   +'<label>Your sender number</label><input name="number" required placeholder="01XXXXXXXXX" maxlength="11">'
   +'<label>TrxID</label><input name="trx" required placeholder="Transaction ID">'
   +'<button class="btn" style="margin-top:12px">Submit payment</button> <button type="button" class="btn alt" onclick="closeModal()">Cancel</button><div id="cpm"></div></form>');
   document.getElementById('cert-copy').onclick=function(){var btn=this,msg=document.getElementById('cert-copied');
    function done(ok){btn.textContent=ok?'Copied':'Copy';msg.textContent=ok?certLang('Copied — now paste it in the bKash / Nagad reference.','কপি হয়েছে — এখন বিকাশ / নগদ রেফারেন্সে পেস্ট করুন।'):certLang('Copy did not work. Please type it yourself: certificate','কপি হয়নি। নিজে লিখুন: certificate');setTimeout(function(){btn.textContent='Copy';msg.textContent=''},2500)}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText('certificate').then(function(){done(true)}).catch(function(){done(false)})}
    else{var ta=document.createElement('textarea');ta.value='certificate';document.body.appendChild(ta);ta.select();try{done(document.execCommand('copy'))}catch(e){done(false)}ta.remove()}};
   document.getElementById('cpf').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target);
    sb.rpc('cert_pay_submit',{p_cert:c.id,p_method:d.get('method'),p_number:String(d.get('number')).trim(),p_trx:String(d.get('trx')).trim()}).then(function(rr){
     if(rr.error){document.getElementById('cpm').innerHTML='<div class="msg bad">'+esc(perr(rr.error))+'</div>';return}
     closeModal();MPV.certs(b);alert(certLang('Payment submitted. The download will open once Admin approves it.','পেমেন্ট জমা দেওয়া হয়েছে। অ্যাডমিন অনুমোদন করলেই ডাউনলোড খুলবে।'))})};
  }});
 });
};
})();

var DICT={"Home":"হোম","About":"সম্পর্কে","Activities":"কার্যক্রম","Events":"ইভেন্ট","Courses":"কোর্স","Committee":"কমিটি","Gallery":"গ্যালারি","Member ID":"মেম্বার আইডি","Join":"যোগ দিন","Contact":"যোগাযোগ","Donate":"ডোনেট করুন","Support SUCEC":"SUCEC-কে সহায়তা করুন","Donation amount (Tk)":"ডোনেশনের পরিমাণ (টাকা)","Your name":"আপনার নাম","Send Money only":"শুধু Send Money","Submit donation":"ডোনেশন জমা দিন","Reference code":"রেফারেন্স কোড","Copy":"কপি করুন","Copied":"কপি হয়েছে","Admin":"অ্যাডমিন","Menu":"মেনু","Loading...":"লোড হচ্ছে...","Checking...":"যাচাই হচ্ছে...","Join the club":"ক্লাবে যোগ দিন","Join the club & get ID":"ক্লাবে যোগ দিন ও আইডি নিন","See upcoming events":"আসন্ন ইভেন্ট দেখুন","LATEST EVENT":"সর্বশেষ ইভেন্ট","EST. 2026 // SONARGAON UNIVERSITY":"প্রতিষ্ঠা ২০২৬ // সোনারগাঁও বিশ্ববিদ্যালয়","Padma Multipurpose Bridge · 6.15 km":"পদ্মা বহুমুখী সেতু · ৬.১৫ কিমি","SUCEC is the official student club of the Department of Civil Engineering. Build ideas, shape the future, and grow with fellow engineers.":"SUCEC সিভিল ইঞ্জিনিয়ারিং বিভাগের অফিসিয়াল শিক্ষার্থী ক্লাব। ধারণা গড়ুন, ভবিষ্যৎ সাজান এবং সহপাঠী প্রকৌশলীদের সঙ্গে এগিয়ে যান।","About the club":"ক্লাব সম্পর্কে","Who we are and what we stand for.":"আমরা কারা এবং আমাদের লক্ষ্য কী।","What we do":"আমরা যা করি","Regular activities for every member.":"প্রতিটি সদস্যের জন্য নিয়মিত কার্যক্রম।","Events and plans":"ইভেন্ট ও পরিকল্পনা","Our latest programs. Join in.":"আমাদের সর্বশেষ আয়োজন। অংশ নিন।","All events & news":"সব ইভেন্ট ও খবর","Latest news":"সর্বশেষ খবর","Updates and stories from the club.":"ক্লাবের আপডেট ও গল্প।","Free video courses and learning resources.":"ফ্রি ভিডিও কোর্স ও শেখার উপকরণ।","The team running the club.":"ক্লাব পরিচালনাকারী দল।","Full committee":"পূর্ণ কমিটি","Verified members":"যাচাইকৃত সদস্য","Facilities":"সুবিধা","What members can use.":"সদস্যরা যা ব্যবহার করতে পারবেন।","Our strategy":"আমাদের কৌশল","The plan to grow the club.":"ক্লাব এগিয়ে নেওয়ার পরিকল্পনা।","Learn":"শিখুন","Build":"গড়ুন","Connect":"যুক্ত হোন","Serve":"সেবা করুন","Workshops, free courses, and mentoring from seniors and alumni.":"ওয়ার্কশপ, ফ্রি কোর্স এবং সিনিয়র ও অ্যালামনাইদের মেন্টরিং।","Model-making, competitions, and real student projects.":"মডেল তৈরি, প্রতিযোগিতা এবং বাস্তব শিক্ষার্থী প্রজেক্ট।","Industry visits, seminars, internships, and alumni networking.":"ইন্ডাস্ট্রি ভিজিট, সেমিনার, ইন্টার্নশিপ এবং অ্যালামনাই নেটওয়ার্কিং।","Safety awareness and community engineering volunteer work.":"নিরাপত্তা সচেতনতা ও কমিউনিটি ইঞ্জিনিয়ারিং স্বেচ্ছাসেবা।","Become a member":"সদস্য হোন","Apply online, pay the membership fee, and your digital ID card goes live after the admin verifies you.":"অনলাইনে আবেদন করুন, সদস্য ফি দিন; অ্যাডমিন যাচাই করলেই আপনার ডিজিটাল আইডি কার্ড চালু হবে।","Member benefits":"সদস্য সুবিধা","• Free access to premium courses":"• প্রিমিয়াম কোর্সে ফ্রি প্রবেশ","• Priority entry to workshops and visits":"• ওয়ার্কশপ ও ভিজিটে অগ্রাধিকার","• Certificates and networking":"• সার্টিফিকেট ও নেটওয়ার্কিং","• Voting rights in club elections":"• ক্লাব নির্বাচনে ভোটের অধিকার","• Official digital ID with QR verification":"• QR যাচাইসহ অফিসিয়াল ডিজিটাল আইডি","Get your Member ID":"আপনার মেম্বার আইডি নিন","Generate Member ID":"মেম্বার আইডি তৈরি করুন","Verify an ID":"আইডি যাচাই করুন","Contact and links":"যোগাযোগ ও লিংক","Find us online.":"অনলাইনে আমাদের খুঁজুন।","Emergency contacts":"জরুরি যোগাযোগ","Use these numbers during events and site visits.":"ইভেন্ট ও সাইট ভিজিটের সময় এই নম্বরগুলো ব্যবহার করুন।","National emergency:":"জাতীয় জরুরি নম্বর:","Quick Links":"দ্রুত লিংক","Member ID Card":"মেম্বার আইডি কার্ড","Public Verification":"পাবলিক যাচাই","Our Strategy":"আমাদের কৌশল","Admin Portal":"অ্যাডমিন পোর্টাল","Read more":"আরও পড়ুন","No news yet.":"এখনো কোনো খবর নেই।","No events published yet. Check back soon.":"এখনো কোনো ইভেন্ট প্রকাশিত হয়নি। পরে আবার দেখুন।","No photos yet. Event photos will appear here.":"এখনো কোনো ছবি নেই। ইভেন্টের ছবি যোগ হলে এখানে দেখাবে।","No courses yet. Check back soon.":"এখনো কোনো কোর্স নেই। পরে আবার দেখুন।","The committee will be announced soon.":"কমিটি শিগগিরই ঘোষণা করা হবে।","Message from the Faculty Advisor":"ফ্যাকাল্টি অ্যাডভাইজরের বার্তা","Page not found.":"পৃষ্ঠা পাওয়া যায়নি।","Back to home":"হোমে ফিরুন","Back to site":"সাইটে ফিরুন","Notices":"নোটিশ","NEWS":"খবর","TBA":"পরে জানানো হবে","Free":"ফ্রি","Details":"বিস্তারিত","Register":"নিবন্ধন করুন","Registration closed":"নিবন্ধন বন্ধ","This event has ended.":"এই ইভেন্ট শেষ হয়েছে।","Event not found":"ইভেন্ট পাওয়া যায়নি","This event may have been removed.":"এই ইভেন্টটি সরানো হয়ে থাকতে পারে।","See all events":"সব ইভেন্ট দেখুন","Back to events":"ইভেন্টে ফিরুন","ABOUT THIS EVENT":"এই ইভেন্ট সম্পর্কে","Registration fee":"নিবন্ধন ফি","Register now":"এখনই নিবন্ধন করুন","Required":"আবশ্যক","Student ID photo":"শিক্ষার্থী আইডির ছবি","Upload a clear photo of your student ID card (max 2 MB).":"আপনার শিক্ষার্থী আইডি কার্ডের পরিষ্কার ছবি আপলোড করুন (সর্বোচ্চ ২ MB)।","Registration is not open":"নিবন্ধন খোলা নেই","Back to event":"ইভেন্টে ফিরুন","Back to event details":"ইভেন্টের বিস্তারিতে ফিরুন","Event registration":"ইভেন্ট নিবন্ধন","Complete the form below to register for":"নিবন্ধনের জন্য নিচের ফর্মটি পূরণ করুন:","Team name":"দলের নাম","Institute/Organization":"প্রতিষ্ঠান/সংগঠন","Coupon code":"কুপন কোড","Apply":"প্রয়োগ করুন","Referral code":"রেফারেল কোড","Payment TrxID (optional)":"পেমেন্ট TrxID (ঐচ্ছিক)","+ Add member":"+ সদস্য যোগ করুন","Note:":"নোট:","By submitting this form, you agree to the event rules.":"এই ফর্ম জমা দিলে আপনি ইভেন্টের নিয়মে সম্মত হচ্ছেন।","Total amount to be paid":"মোট পরিশোধের পরিমাণ","Team members:":"দলের সদস্য:","Registration received":"নিবন্ধন গৃহীত হয়েছে","Your registration ID":"আপনার নিবন্ধন আইডি","How to pay":"কীভাবে পেমেন্ট করবেন","Take a screenshot of this page. Keep your registration ID safe.":"এই পৃষ্ঠার স্ক্রিনশট নিন। নিবন্ধন আইডি নিরাপদে রাখুন।","Notice not found":"নোটিশ পাওয়া যায়নি","This notice may have been removed.":"এই নোটিশটি সরানো হয়ে থাকতে পারে।","Open link":"লিংক খুলুন","Loading notice...":"নোটিশ লোড হচ্ছে...","Loading event...":"ইভেন্ট লোড হচ্ছে...","MEMBER CREDENTIALS":"০১ / সদস্য তথ্য","Join the Club & Generate Your ID":"ক্লাবে যোগ দিন ও আইডি তৈরি করুন","Fill in every detail, pay the membership fee and submit. Your ID card goes live after the admin verifies your payment.":"সব তথ্য পূরণ করুন, সদস্য ফি দিয়ে জমা দিন। অ্যাডমিন পেমেন্ট যাচাই করলেই আইডি কার্ড চালু হবে।","VERIFIED MEMBERS":"যাচাইকৃত সদস্য","SESSION":"সেশন","CREDENTIAL REGISTRATION":"তথ্য নিবন্ধন","Member Information":"সদস্যের তথ্য","Full name":"পূর্ণ নাম","Your full name":"আপনার পূর্ণ নাম","Full name *":"পূর্ণ নাম *","Student ID":"শিক্ষার্থী আইডি","Student ID *":"শিক্ষার্থী আইডি *","Batch":"ব্যাচ","Semester":"সেমিস্টার","Designation":"পদবি","Blood group":"রক্তের গ্রুপ","Phone number":"ফোন নম্বর","Email":"ইমেইল","Why do you want to join? *":"আপনি কেন যোগ দিতে চান? *","Tell us in a few lines why you want to join SUCEC.":"কয়েক লাইনে লিখুন কেন SUCEC-তে যোগ দিতে চান।","Member portrait photo *":"সদস্যের ছবি *","Click to upload or drag & drop":"আপলোড করতে ক্লিক করুন বা টেনে ছাড়ুন","— choose how you paid *":"— কীভাবে পেমেন্ট করেছেন বেছে নিন *","LIVE DIGITAL PREVIEW":"লাইভ ডিজিটাল প্রিভিউ","Check my application":"আমার আবেদন দেখুন","Already applied? Enter your Student ID and phone.":"আগে আবেদন করেছেন? শিক্ষার্থী আইডি ও ফোন নম্বর দিন।","Check status":"অবস্থা দেখুন","Submitting...":"জমা হচ্ছে...","Application sent!":"আবেদন পাঠানো হয়েছে!","Send again":"আবার পাঠান","Still could not record it. Please message the club.":"তবুও সংরক্ষণ করা যায়নি। ক্লাবে মেসেজ করুন।","No application found for these details.":"এই তথ্যে কোনো আবেদন পাওয়া যায়নি।","Application:":"আবেদন:","• Payment:":"• পেমেন্ট:","Your ID:":"আপনার আইডি:","Membership fee:":"সদস্য ফি:","Name *":"নাম *","Name":"নাম","Subject":"বিষয়","Message *":"বার্তা *","Message":"বার্তা","Our Campus Locations":"আমাদের ক্যাম্পাসের অবস্থান","Get directions →":"দিকনির্দেশ পান →","Message sent.":"বার্তা পাঠানো হয়েছে।","Send":"পাঠান","Get your Member ID Card":"আপনার মেম্বার আইডি কার্ড নিন","Enter your Student ID and the phone number the club has for you.":"আপনার শিক্ষার্থী আইডি ও ক্লাবের কাছে থাকা ফোন নম্বর দিন।","Show my ID card":"আমার আইডি কার্ড দেখান","Not found.":"পাওয়া যায়নি।","Student ID or phone does not match an approved member. Contact the club if you are a member.":"শিক্ষার্থী আইডি বা ফোন নম্বর অনুমোদিত সদস্যের সঙ্গে মেলেনি। সদস্য হলে ক্লাবে যোগাযোগ করুন।","Not verified.":"যাচাই হয়নি।","Members only":"শুধু সদস্যদের জন্য","Checking your access...":"আপনার প্রবেশাধিকার যাচাই হচ্ছে...","Log in to access":"প্রবেশ করতে লগইন করুন","Login":"লগইন","Log in":"লগইন করুন","Sign in":"সাইন ইন","Password":"পাসওয়ার্ড","Forgot password?":"পাসওয়ার্ড ভুলে গেছেন?","Member login":"মেম্বার লগইন","Student login":"শিক্ষার্থী লগইন","Teacher login":"শিক্ষক লগইন","Admin login":"অ্যাডমিন লগইন","Student / Teacher / Admin login":"শিক্ষার্থী / শিক্ষক / অ্যাডমিন লগইন","Choose your portal. After login, the system opens the dashboard that matches your position.":"আপনার পোর্টাল বেছে নিন। লগইনের পর আপনার পদের সঙ্গে মিলিয়ে ড্যাশবোর্ড খুলবে।","Join SUCEC":"SUCEC-তে যোগ দিন","New here? Join first, then create your own login in the Member Portal.":"নতুন? আগে যোগ দিন, তারপর মেম্বার পোর্টালে নিজের লগইন তৈরি করুন।","Activate your account":"আপনার অ্যাকাউন্ট চালু করুন","Create login":"লগইন তৈরি করুন","Create your login":"আপনার লগইন তৈরি করুন","First time?":"প্রথমবার?","Login ID":"লগইন আইডি","Your email":"আপনার ইমেইল","New password (min 6)":"নতুন পাসওয়ার্ড (কমপক্ষে ৬)","New password (min 8)":"নতুন পাসওয়ার্ড (কমপক্ষে ৮)","New password (min 10, letters and numbers)":"নতুন পাসওয়ার্ড (কমপক্ষে ১০, অক্ষর ও সংখ্যা)","Repeat password":"পাসওয়ার্ড আবার দিন","Repeat new password":"নতুন পাসওয়ার্ড আবার দিন","Activate":"চালু করুন","Change my password":"আমার পাসওয়ার্ড বদলান","Change Password":"পাসওয়ার্ড বদলান","Save password":"পাসওয়ার্ড সংরক্ষণ করুন","Set a new password":"নতুন পাসওয়ার্ড দিন","Password changed.":"পাসওয়ার্ড বদলানো হয়েছে।","The two passwords are not the same.":"দুটি পাসওয়ার্ড এক নয়।","Use at least 10 characters with letters and numbers.":"অক্ষর ও সংখ্যাসহ কমপক্ষে ১০টি ক্যারেক্টার ব্যবহার করুন।","Logout":"লগআউট","Switch account":"অ্যাকাউন্ট বদলান","Back":"পেছনে","Close":"বন্ধ করুন","Cancel":"বাতিল","Save":"সংরক্ষণ করুন","Saved":"সংরক্ষিত","Saving...":"সংরক্ষণ হচ্ছে...","Delete":"মুছুন","Edit":"সম্পাদনা","Remove":"সরান","Add":"যোগ করুন","Approve":"অনুমোদন করুন","Reject":"প্রত্যাখ্যান করুন","Open":"খুলুন","View":"দেখুন","Download":"ডাউনলোড","Submit":"জমা দিন","Reset":"রিসেট","Done":"সম্পন্ন","OK":"ঠিক আছে","All":"সব","Search panel":"প্যানেল খুঁজুন","Clear search":"খোঁজ মুছুন","Search results":"খোঁজার ফলাফল","Search members, events, notices...":"সদস্য, ইভেন্ট, নোটিশ খুঁজুন...","Search notices, events, sections...":"নোটিশ, ইভেন্ট, বিভাগ খুঁজুন...","Search by name, student ID, phone or member code...":"নাম, শিক্ষার্থী আইডি, ফোন বা মেম্বার কোড দিয়ে খুঁজুন...","Search by name or batch...":"নাম বা ব্যাচ দিয়ে খুঁজুন...","Search name / ID":"নাম / আইডি খুঁজুন","Search name or ID...":"নাম বা আইডি খুঁজুন...","Search name or position...":"নাম বা পদ খুঁজুন...","Search bills...":"বিল খুঁজুন...","MAIN MENU":"প্রধান মেনু","MEMBERS":"সদস্য","CLUB":"ক্লাব","FINANCE":"অর্থ","PORTALS":"পোর্টাল","INBOX":"ইনবক্স","MEMBER ACCESS":"সদস্য প্রবেশাধিকার","SITE":"সাইট","Dashboard":"ড্যাশবোর্ড","ID Requests":"আইডি অনুরোধ","Member Directory":"সদস্য তালিকা","Add Member / Publish":"সদস্য যোগ / প্রকাশ","Finance & Accounts":"অর্থ ও হিসাব","Attendance":"উপস্থিতি","Member Tasks":"সদস্যের কাজ","Portal Notices":"পোর্টাল নোটিশ","Portal Settings":"পোর্টাল সেটিংস","Messages":"বার্তা","Change Requests":"পরিবর্তনের অনুরোধ","Password Requests":"পাসওয়ার্ড অনুরোধ","Roles & Permissions":"ভূমিকা ও অনুমতি","Meetings":"সভা","Internal Documents":"অভ্যন্তরীণ নথি","Certificates":"সার্টিফিকেট","Reports & Feedback":"রিপোর্ট ও মতামত","Home Page Cards":"হোম পেজ কার্ড","Student / Teacher Logins":"শিক্ষার্থী / শিক্ষক লগইন","Public Site":"পাবলিক সাইট","Club Dashboard":"ক্লাব ড্যাশবোর্ড","Pending Member ID Requests":"অপেক্ষমাণ মেম্বার আইডি অনুরোধ","Session-wise Committee":"সেশনভিত্তিক কমিটি","Gallery photos":"গ্যালারির ছবি","Campus Locations":"ক্যাম্পাসের অবস্থান","Messages from Contact Form":"যোগাযোগ ফর্মের বার্তা","ID Change Requests":"আইডি পরিবর্তনের অনুরোধ","Executive Password Requests (20 tk)":"নির্বাহী পাসওয়ার্ড অনুরোধ (২০ টাকা)","Roles & Permissions (who can do what)":"ভূমিকা ও অনুমতি (কে কী করতে পারবেন)","Internal documents":"অভ্যন্তরীণ নথি","Issue certificates":"সার্টিফিকেট দিন","Reports and feedback from members":"সদস্যদের রিপোর্ট ও মতামত","Home page cards (About / What we do / Facilities / Strategy)":"হোম পেজ কার্ড (সম্পর্কে / আমরা যা করি / সুবিধা / কৌশল)","Student / Teacher shared logins":"শিক্ষার্থী / শিক্ষক শেয়ার্ড লগইন","Attendance (admin can mark anyone)":"উপস্থিতি (অ্যাডমিন সবাইকে দিতে পারবেন)","Tasks / Who does what":"কাজ / কে কী করবেন","Portal Notices (student notice box)":"পোর্টাল নোটিশ (শিক্ষার্থী নোটিশ বক্স)","Portal Settings (ON / OFF switches)":"পোর্টাল সেটিংস (চালু / বন্ধ সুইচ)","Export / Move out":"এক্সপোর্ট / সরিয়ে নিন","Export all data (move to any hosting)":"সব ডেটা এক্সপোর্ট করুন (যেকোনো হোস্টিংয়ে নিন)","CLUB PANEL":"ক্লাব প্যানেল","TEACHER PANEL":"শিক্ষক প্যানেল","STUDENT PANEL":"শিক্ষার্থী প্যানেল","Panel":"প্যানেল","Teacher":"শিক্ষক","Member":"সদস্য","Student":"শিক্ষার্থী","Export CSV":"CSV এক্সপোর্ট","+ Add Member":"+ সদস্য যোগ করুন","All clear. Nothing waiting.":"সব ঠিক আছে। কিছু অপেক্ষা করছে না।","No messages yet.":"এখনো কোনো বার্তা নেই।","To do":"করণীয়","Quick actions":"দ্রুত কাজ","Latest members":"সর্বশেষ সদস্য","Latest messages":"সর্বশেষ বার্তা","Month":"মাস","Income":"আয়","Expense":"ব্যয়","Net":"নিট","No data yet.":"এখনো কোনো ডেটা নেই।","Note":"নোট","Method":"পদ্ধতি","Number":"নম্বর","Undo verify":"যাচাই বাতিল করুন","Mark verified":"যাচাইকৃত করুন","No payments.":"কোনো পেমেন্ট নেই।","ADD ENTRY":"এন্ট্রি যোগ করুন","Expense / extra income":"ব্যয় / অতিরিক্ত আয়","Save entry":"এন্ট্রি সংরক্ষণ করুন","Collected by method":"পদ্ধতি অনুযায়ী সংগ্রহ","Balance":"ব্যালেন্স","Export accounts CSV":"হিসাব CSV এক্সপোর্ট","Month-wise summary":"মাসভিত্তিক সারসংক্ষেপ","Expense & extra income list":"ব্যয় ও অতিরিক্ত আয়ের তালিকা","Member payments":"সদস্য পেমেন্ট","Verified":"যাচাইকৃত","Not verified":"যাচাই হয়নি","Enter a valid amount.":"সঠিক পরিমাণ দিন।","NEW SESSION":"নতুন সেশন","Class / meeting":"ক্লাস / সভা","Create session":"সেশন তৈরি করুন","Mark all Present":"সবাইকে উপস্থিত করুন","ASSIGN WORK":"কাজ দিন","Who does what":"কে কী করবেন","Member *":"সদস্য *","Assign":"দিন","No tasks yet.":"এখনো কোনো কাজ নেই।","Student notice box":"শিক্ষার্থী নোটিশ বক্স","POST NOTICE":"নোটিশ প্রকাশ করুন","Post":"প্রকাশ করুন","Notice":"নোটিশ","For":"কার জন্য","No notices yet.":"এখনো কোনো নোটিশ নেই।","OFF by theme":"থিম থেকে বন্ধ","Date":"তারিখ","Status":"অবস্থা","Action":"কাজ","Type":"ধরন","Phone":"ফোন","Category":"বিভাগ","Title":"শিরোনাম","Title *":"শিরোনাম *","Description":"বিবরণ","Payment":"পেমেন্ট","Amount":"পরিমাণ","Session":"সেশন","Deadline":"শেষ তারিখ","Present":"উপস্থিত","Absent":"অনুপস্থিত","Leave":"ছুটি","open":"খোলা","Closed":"বন্ধ","Pending":"অপেক্ষমাণ","Approved":"অনুমোদিত","Rejected":"প্রত্যাখ্যাত","Active":"সক্রিয়","active":"সক্রিয়","disabled":"নিষ্ক্রিয়","Paid":"পরিশোধিত","Unpaid":"অপরিশোধিত","Due":"বাকি","Position":"পদ","Designation":"পদবি","Code":"কোড","Applied":"আবেদন করেছেন","Photo":"ছবি","Info":"তথ্য","Event":"ইভেন্ট","Course":"কোর্স","Resource":"উপকরণ","Section":"বিভাগ","Who":"কে","Work":"কাজ","Mark":"দিন","By":"দ্বারা","Where / why":"কোথায় / কেন","ID change fees":"আইডি পরিবর্তন ফি","Other income":"অন্য আয়","Total spent":"মোট ব্যয়","Add notice":"নোটিশ যোগ করুন","Link URL (optional, headline click korle new tab e khulbe)":"লিংক URL (ঐচ্ছিক, হেডলাইনে ক্লিক করলে নতুন ট্যাবে খুলবে)","Image / photo URL (optional)":"ছবির URL (ঐচ্ছিক)","Send to":"পাঠান","Everyone":"সবাই","Executive committee only":"শুধু নির্বাহী কমিটি","Show on the website":"ওয়েবসাইটে দেখান","Google Classroom (committee only)":"Google Classroom (শুধু কমিটি)","Publish":"প্রকাশ করুন","Add event":"ইভেন্ট যোগ করুন","Ends at (optional)":"শেষ হবে (ঐচ্ছিক)","Registration deadline (optional)":"নিবন্ধনের শেষ তারিখ (ঐচ্ছিক)","Venue":"স্থান","Event poster / cover image URL":"কভার ছবির URL","Registration link":"নিবন্ধন লিংক","Publish event":"ইভেন্ট প্রকাশ করুন","Publish notice":"নোটিশ প্রকাশ করুন","ADD EVENT":"ইভেন্ট যোগ করুন","ADD NOTICE":"নোটিশ যোগ করুন","Nothing here yet.":"এখানে এখনো কিছু নেই।","No members yet.":"এখনো কোনো সদস্য নেই।","Nothing here yet. Uporer form theke add koro.":"এখানে এখনো কিছু নেই। উপরের ফর্ম থেকে যোগ করুন।","Publish korlei website er Events section e show korbe.":"প্রকাশ করলেই ওয়েবসাইটের ইভেন্ট বিভাগে দেখাবে।","Website e dekhate \"Show on the website\" tick rakho.":"ওয়েবসাইটে দেখাতে “ওয়েবসাইটে দেখান” টিক রাখুন।","ADD MEMBER":"সদস্য যোগ করুন","Add member & generate ID card":"সদস্য যোগ করে আইডি কার্ড তৈরি করুন","Add member & generate ID":"সদস্য যোগ করে আইডি তৈরি করুন","Photo * (PNG/JPG, max 3MB)":"ছবি * (PNG/JPG, সর্বোচ্চ 3MB)","Please choose a photo.":"একটি ছবি বেছে নিন।","Please choose an image (JPG or PNG).":"একটি ছবি বেছে নিন (JPG বা PNG)।","Photo is still being prepared. Try again in a second.":"ছবি এখনো তৈরি হচ্ছে। এক সেকেন্ড পরে আবার চেষ্টা করুন।","Member added. ID:":"সদস্য যোগ হয়েছে। আইডি:","+ Add course":"+ কোর্স যোগ করুন","Course form ta Add Member / Publish page e khulbe.":"কোর্স ফর্মটি সদস্য যোগ / প্রকাশ পৃষ্ঠায় খুলবে।","No courses yet.":"এখনো কোনো কোর্স নেই।","Who sees":"কারা দেখবেন","Video":"ভিডিও","Publishing...":"প্রকাশ হচ্ছে...","GALLERY":"গ্যালারি","Add gallery photo":"গ্যালারিতে ছবি যোগ করুন","Caption (e.g. Workshop, Site visit)":"ক্যাপশন (যেমন ওয়ার্কশপ, সাইট ভিজিট)","...or image URL":"...অথবা ছবির URL","Add photo":"ছবি যোগ করুন","No photo yet.":"এখনো কোনো ছবি নেই।","Photo file ba image URL dao.":"ছবির ফাইল বা ছবির URL দিন।","JPG/PNG photo dao.":"JPG/PNG ছবি দিন।","No change requests yet.":"এখনো কোনো পরিবর্তনের অনুরোধ নেই।","Wants to change":"বদলাতে চান","Loading password requests...":"পাসওয়ার্ড অনুরোধ লোড হচ্ছে...","Executive password change payment":"নির্বাহী পাসওয়ার্ড পরিবর্তনের পেমেন্ট","No password change request yet.":"এখনো কোনো পাসওয়ার্ড পরিবর্তনের অনুরোধ নেই।","Fit photo":"ছবি মানানসই করুন","Payment verified":"পেমেন্ট যাচাই হয়েছে","Allow generate again":"আবার তৈরি করতে দিন","Edit all details":"সব তথ্য সম্পাদনা করুন","Committee profile":"কমিটি প্রোফাইল","Committee session (e.g. 2026-27)":"কমিটি সেশন (যেমন ২০২৬-২৭)","Short bio / message (shown on committee page)":"সংক্ষিপ্ত পরিচিতি / বার্তা (কমিটি পৃষ্ঠায় দেখাবে)","Facebook link":"Facebook লিংক","LinkedIn link":"LinkedIn লিংক","Show on public committee page":"পাবলিক কমিটি পৃষ্ঠায় দেখান","Save profile":"প্রোফাইল সংরক্ষণ করুন","SECURITY":"নিরাপত্তা","Password change payment lagbe":"পাসওয়ার্ড বদলাতে পেমেন্ট লাগবে","Bujhlam":"বুঝলাম","Mark / view names":"নাম দিন / দেখুন","No attendance session yet.":"এখনো কোনো উপস্থিতি সেশন নেই।","No attendance session yet. The admin creates sessions.":"এখনো কোনো উপস্থিতি সেশন নেই। অ্যাডমিন সেশন তৈরি করেন।","Student-wise (you can mark)":"শিক্ষার্থী অনুযায়ী (আপনি দিতে পারবেন)","Student-wise":"শিক্ষার্থী অনুযায়ী","Latest notices":"সর্বশেষ নোটিশ","No notice right now.":"এখন কোনো নোটিশ নেই।","My status":"আমার অবস্থা","Give attendance":"উপস্থিতি দিন","Post notice":"নোটিশ প্রকাশ করুন","View names":"নাম দেখুন","No work assigned to you yet.":"আপনাকে এখনো কোনো কাজ দেওয়া হয়নি।","No task assigned yet.":"এখনো কোনো কাজ দেওয়া হয়নি।","No committee data yet.":"এখনো কোনো কমিটি ডেটা নেই।","Where the money came from":"টাকা কোথা থেকে এসেছে","Income & expense list":"আয় ও ব্যয়ের তালিকা","No entries yet.":"এখনো কোনো এন্ট্রি নেই।","Watch":"দেখুন","No resources yet.":"এখনো কোনো উপকরণ নেই।","From":"থেকে","Subject / Message":"বিষয় / বার্তা","read":"পড়া হয়েছে","Mark read":"পড়া হয়েছে করুন","Reply":"উত্তর দিন","ADD LOCATION":"অবস্থান যোগ করুন","Campus / building":"ক্যাম্পাস / ভবন","Shows on the Contact page with a Google Map.":"যোগাযোগ পৃষ্ঠায় Google Mapসহ দেখাবে।","Add location":"অবস্থান যোগ করুন","Address":"ঠিকানা","No locations yet.":"এখনো কোনো অবস্থান নেই।","Home page cards":"হোম পেজ কার্ড","Card":"কার্ড","No custom cards yet. The default cards are showing.":"এখনো কোনো কাস্টম কার্ড নেই। ডিফল্ট কার্ড দেখাচ্ছে।","SHARED LOGINS":"শেয়ার্ড লগইন","Student / Teacher login":"শিক্ষার্থী / শিক্ষক লগইন","Login email":"লগইন ইমেইল","Student panel":"শিক্ষার্থী প্যানেল","Teacher panel":"শিক্ষক প্যানেল","Remove (no panel)":"সরান (কোনো প্যানেল নয়)","No login linked yet.":"এখনো কোনো লগইন যুক্ত নেই।","What you can do here":"এখানে আপনি যা করতে পারবেন","MY PROFILE":"আমার প্রোফাইল","My Profile":"আমার প্রোফাইল","My ID Card":"আমার আইডি কার্ড","My History":"আমার ইতিহাস","Resources":"উপকরণ","Feedback":"মতামত","My Tasks":"আমার কাজ","Submit Report":"রিপোর্ট জমা দিন","Documents":"নথি","Participants":"অংশগ্রহণকারী","Income & Expense":"আয় ও ব্যয়","Manage Meetings":"সভা পরিচালনা","Manage Documents":"নথি পরিচালনা","Issue Certificate":"সার্টিফিকেট দিন","Event link":"ইভেন্ট লিংক","No event yet.":"এখনো কোনো ইভেন্ট নেই।","My event registrations":"আমার ইভেন্ট নিবন্ধন","My attendance":"আমার উপস্থিতি","MY ATTENDANCE":"আমার উপস্থিতি","Feedback and suggestions":"মতামত ও পরামর্শ","Your message goes to the club committee.":"আপনার বার্তা ক্লাব কমিটির কাছে যাবে।","REPORT":"রিপোর্ট","Submit a report":"রিপোর্ট জমা দিন","Meeting report":"সভার রিপোর্ট","Activity report":"কার্যক্রমের রিপোর্ট","Choose an event":"একটি ইভেন্ট বেছে নিন","EVENT":"ইভেন্ট","Add an event (shows on the website)":"ইভেন্ট যোগ করুন (ওয়েবসাইটে দেখাবে)","Reports":"রিপোর্ট","MEETING":"সভা","Add a meeting":"সভা যোগ করুন","DOCUMENT":"নথি","Add an internal document":"অভ্যন্তরীণ নথি যোগ করুন","Keep the file on Google Drive / Docs and paste its link. It uses no website storage.":"ফাইলটি Google Drive / Docs-এ রেখে লিংক বসান। ওয়েবসাইটের স্টোরেজ লাগবে না।","CERTIFICATE":"সার্টিফিকেট","Issue a certificate":"সার্টিফিকেট দিন","Certificate title *":"সার্টিফিকেটের শিরোনাম *","Link (https://...) *":"লিংক (https://...) *","Issue":"দিন","Every member makes his":"প্রতিটি সদস্য নিজের","own login":"লগইন তৈরি করেন","from":"থেকে","Member Panel":"মেম্বার প্যানেল","Tick / untick below, it saves at once.":"নিচে টিক দিন / তুলুন, সঙ্গে সঙ্গে সংরক্ষিত হবে।","Add a new role / position name":"নতুন ভূমিকা / পদের নাম যোগ করুন","Add role":"যোগ করুন","Student / Teacher ID":"শিক্ষার্থী / শিক্ষক আইডি","Activation is not set up yet. Ask the admin.":"চালু করার ব্যবস্থা এখনো হয়নি। অ্যাডমিনকে বলুন।","Creating your login...":"আপনার লগইন তৈরি হচ্ছে...","Account ready. Please login.":"অ্যাকাউন্ট তৈরি। লগইন করুন।","Could not reach the server. Try again.":"সার্ভারে পৌঁছানো যায়নি। আবার চেষ্টা করুন।","Could not reach the server.":"সার্ভারে পৌঁছানো যায়নি।","Password change request pending":"পাসওয়ার্ড পরিবর্তনের অনুরোধ অপেক্ষমাণ","Refresh status":"অবস্থা আবার দেখুন","Income and expense":"আয় ও ব্যয়","Income only":"শুধু আয়","Expense only":"শুধু ব্যয়","All status":"সব অবস্থা","All methods":"সব পদ্ধতি","Duty":"দায়িত্ব","No duty assigned yet.":"এখনো কোনো দায়িত্ব দেওয়া হয়নি।","DUTY":"দায়িত্ব","Assign a duty":"দায়িত্ব দিন","Duty (what to do)":"দায়িত্ব (কী করতে হবে)","Give to a person":"একজনকে দিন","- choose a person -":"- একজনকে বেছে নিন -","...or to a position (everyone with it sees it)":"...অথবা একটি পদকে (ওই পদের সবাই দেখবেন)","Add duty":"দায়িত্ব যোগ করুন","Download PDF":"PDF ডাউনলোড","Login ID:":"লগইন আইডি:","Password (shown only now):":"পাসওয়ার্ড (শুধু এখন দেখাচ্ছে):","Copy login + password":"লগইন + পাসওয়ার্ড কপি করুন","Send it privately, not in a public group. It cannot be shown again. If it is lost, press Reset.":"ব্যক্তিগতভাবে পাঠান, পাবলিক গ্রুপে নয়। আবার দেখানো যাবে না। হারালে রিসেট চাপুন।","SHARED LOGIN":"শেয়ার্ড লগইন","New Student / Teacher login":"নতুন শিক্ষার্থী / শিক্ষক লগইন","The system makes a strong random password and shows it once.":"সিস্টেম শক্তিশালী এলোমেলো পাসওয়ার্ড তৈরি করে একবার দেখায়।","Student panel (all students)":"শিক্ষার্থী প্যানেল (সব শিক্ষার্থী)","Teacher panel (all teachers)":"শিক্ষক প্যানেল (সব শিক্ষক)","Label (only you see it)":"লেবেল (শুধু আপনি দেখবেন)","Shared logins":"শেয়ার্ড লগইন","Share on WhatsApp":"WhatsApp-এ শেয়ার করুন","Rules & documents":"নিয়ম ও নথি","No rule book or document has been posted yet.":"এখনো কোনো নিয়মের বই বা নথি প্রকাশিত হয়নি।","Add or extend a subscriber":"সাবস্ক্রাইবার যোগ বা মেয়াদ বাড়ান","Days to add":"যোগ করার দিন","30 days":"৩০ দিন","90 days":"৯০ দিন","180 days":"১৮০ দিন","1 year":"১ বছর","Note (payment, TrxID)":"নোট (পেমেন্ট, TrxID)","Revoke":"বাতিল করুন","No member with this Student ID.":"এই শিক্ষার্থী আইডির কোনো সদস্য নেই।","MY PLAN":"আমার প্ল্যান","Valid until":"মেয়াদ শেষ","Valid thru":"মেয়াদ শেষ","ID CARD":"আইডি কার্ড","General Member card colours":"সাধারণ সদস্য কার্ডের রঙ","Save for General Member cards":"সাধারণ সদস্য কার্ডের জন্য সংরক্ষণ করুন","Back to default":"ডিফল্টে ফিরুন","Loading executive members...":"নির্বাহী সদস্য লোড হচ্ছে...","EXECUTIVE MEMBERS":"নির্বাহী সদস্য","Manual colour for each executive member":"প্রতিটি নির্বাহী সদস্যের জন্য আলাদা রঙ","Show all members (General Member shoho)":"সব সদস্য দেখান (সাধারণ সদস্যসহ)","Save manual colours":"আলাদা রঙ সংরক্ষণ করুন","Default colour":"ডিফল্ট রঙ","Custom colour":"কাস্টম রঙ","No member found.":"কোনো সদস্য পাওয়া যায়নি।","CONTENT":"কনটেন্ট","Content control and Drive backup":"কনটেন্ট নিয়ন্ত্রণ ও Drive ব্যাকআপ","Blog address:":"ব্লগ ঠিকানা:","Drive copy:":"Drive কপি:","Premium:":"প্রিমিয়াম:","Sync now":"এখনই সিঙ্ক করুন","Syncing...":"সিঙ্ক হচ্ছে...","Done.":"সম্পন্ন।","EXPORT":"এক্সপোর্ট","Take all your data with you":"আপনার সব ডেটা সঙ্গে নিন","Read all my data":"আমার সব ডেটা পড়ুন","Download everything (one JSON file)":"সব ডাউনলোড করুন (একটি JSON ফাইল)","The other places your data lives":"আপনার ডেটা যেখানে যেখানে আছে","Website content":"ওয়েবসাইট কনটেন্ট","Google Drive":"Google Drive","Google Sheets":"Google Sheets","Photo and certificate files":"ছবি ও সার্টিফিকেট ফাইল","not available":"পাওয়া যাচ্ছে না","Club name & logo":"ক্লাবের নাম ও লোগো","Blog Posts":"ব্লগ পোস্ট","← Newer":"← নতুন","Older →":"পুরনো →","PREVIEW":"প্রিভিউ","CONNECT":"যোগাযোগ","SCAN TO VERIFY":"যাচাই করতে স্ক্যান করুন","ID Card":"আইডি কার্ড","Mission & Vision":"লক্ষ্য ও দৃষ্টিভঙ্গি","Faculty Advisor":"ফ্যাকাল্টি অ্যাডভাইজর","News":"খবর","Verified Members":"যাচাইকৃত সদস্য","Click \"ID Card\" to view the official digital ID.":"অফিসিয়াল ডিজিটাল আইডি দেখতে “আইডি কার্ড” ক্লিক করুন।","Confirm payment details":"পেমেন্টের তথ্য নিশ্চিত করুন","Change":"বদলান","Phone (the one you joined with)":"ফোন (যোগ দেওয়ার সময় যেটি দিয়েছিলেন)","What do you want to change?":"আপনি কী বদলাতে চান?","For approved club members and teachers. Use your Member ID and the phone number you joined with.":"অনুমোদিত ক্লাব সদস্য ও শিক্ষকদের জন্য। মেম্বার আইডি ও যোগ দেওয়ার ফোন নম্বর ব্যবহার করুন।","Member ID or phone is not correct, or your ID is not approved yet.":"মেম্বার আইডি বা ফোন নম্বর ঠিক নয়, অথবা আইডি এখনো অনুমোদিত হয়নি।","No courses yet":"এখনো কোনো কোর্স নেই","Connect Supabase to show courses.":"কোর্স দেখাতে Supabase যুক্ত করুন।","Drag the photo to move it. Use the slider or pinch to zoom.":"ছবি টেনে সরান। জুম করতে স্লাইডার বা পিঞ্চ ব্যবহার করুন।","Save fitted photo":"মানানসই ছবি সংরক্ষণ করুন","Use original":"আসলটি ব্যবহার করুন","Select":"বেছে নিন","Your photo is still being prepared. Please wait a second and press Submit again.":"আপনার ছবি এখনো তৈরি হচ্ছে। এক সেকেন্ড অপেক্ষা করে আবার জমা দিন।","Please tell us why you want to join (at least 15 characters).":"কেন যোগ দিতে চান লিখুন (কমপক্ষে ১৫ ক্যারেক্টার)।","Administration Portal":"প্রশাসন পোর্টাল","For Super Admin and Executive Committee officers. Use your own email and password.":"সুপার অ্যাডমিন ও নির্বাহী কমিটির কর্মকর্তাদের জন্য। নিজের ইমেইল ও পাসওয়ার্ড ব্যবহার করুন।","Email / Login ID":"ইমেইল / লগইন আইডি","This account has no Administration access. Ask the Super Admin to set your position.":"এই অ্যাকাউন্টের প্রশাসন প্রবেশাধিকার নেই। সুপার অ্যাডমিনকে আপনার পদ ঠিক করতে বলুন।","This login is not set up for this portal. Ask the admin to check this account.":"এই লগইন এই পোর্টালের জন্য তৈরি নয়। অ্যাডমিনকে অ্যাকাউন্টটি দেখতে বলুন।","This panel is switched off by the admin for now.":"অ্যাডমিন আপাতত এই প্যানেল বন্ধ রেখেছেন।","Check your email and confirm it, then login here.":"ইমেইল দেখে নিশ্চিত করুন, তারপর এখানে লগইন করুন।","Link your membership":"আপনার সদস্যপদ যুক্ত করুন","Type your Student ID and the phone number the club has for you. Only your teacher or the admin can mark attendance.":"আপনার শিক্ষার্থী আইডি ও ক্লাবের কাছে থাকা ফোন নম্বর দিন। শুধু শিক্ষক বা অ্যাডমিন উপস্থিতি দিতে পারবেন।","Show my attendance":"আমার উপস্থিতি দেখান","No session yet.":"এখনো কোনো সেশন নেই।","Only teachers and the admin mark attendance. Students can only see their own status. Mark anyone below.":"শুধু শিক্ষক ও অ্যাডমিন উপস্থিতি দেন। শিক্ষার্থীরা শুধু নিজের অবস্থা দেখতে পারবেন। নিচে যেকোনো জনকে দিন।","Switch a feature ON or OFF for everyone. A feature that is listed in":"সবার জন্য একটি ফিচার চালু বা বন্ধ করুন। যে ফিচার তালিকায় আছে","inside the theme (Edit HTML) stays OFF even if you switch it ON here.":"থিমের ভেতরে (Edit HTML) থাকলে এখানে চালু করলেও বন্ধ থাকবে।","Enter the number you paid from":"যে নম্বর থেকে পেমেন্ট করেছেন তা দিন","Exactly":"ঠিক","Bangladesh mobile number, like 01712345678":"বাংলাদেশি মোবাইল নম্বর, যেমন 01712345678","Enter your team name":"দলের নাম দিন","Search or select your institute":"প্রতিষ্ঠান খুঁজুন বা বেছে নিন","Enter coupon code":"কুপন কোড দিন","Enter referral code (if any)":"রেফারেল কোড দিন (যদি থাকে)","bKash / Nagad TrxID, if you already paid":"bKash / Nagad TrxID, যদি আগেই পেমেন্ট করে থাকেন","e.g. Treasurer":"যেমন কোষাধ্যক্ষ","e.g. sucec-student":"যেমন sucec-student","e.g. Students 2026":"যেমন শিক্ষার্থী ২০২৬","Drag to change the order":"ক্রম বদলাতে টানুন","Open menu":"মেনু খুলুন","Club panel menu":"ক্লাব প্যানেল মেনু","Only if this was marked verified by mistake":"শুধু ভুল করে যাচাই করা হলে","+ Add a position...":"+ একটি পদ যোগ করুন...","Other (type my own)...":"অন্য (নিজে লিখুন)...","EDIT MEMBER":"সদস্য সম্পাদনা","Save changes":"পরিবর্তন সংরক্ষণ করুন","Unlink his login":"তার লগইন আলাদা করুন","Position(s) - pick one or more":"পদ (এক বা একাধিক বেছে নিন)","General Member":"সাধারণ সদস্য","Executive Member":"নির্বাহী সদস্য","Organizing Secretary":"সাংগঠনিক সম্পাদক","Head Organizer":"প্রধান সংগঠক","Publication Secretary":"প্রকাশনা সম্পাদক","Cultural Secretary":"সাংস্কৃতিক সম্পাদক","Treasurer":"কোষাধ্যক্ষ","Head of IT Department":"আইটি বিভাগের প্রধান","Joint General Secretary":"যুগ্ম সাধারণ সম্পাদক","General Secretary":"সাধারণ সম্পাদক","Vice President":"সহ-সভাপতি","President":"সভাপতি","Phase 1 · Nov 2026 to Jan 2027":"পর্যায় ১ · নভে ২০২৬ থেকে জানু ২০২৭","Launch the club, form the committee, recruit first 100 members, open social pages.":"ক্লাব চালু করুন, কমিটি গঠন করুন, প্রথম ১০০ সদস্য নিন, সামাজিক পৃষ্ঠা খুলুন।","Phase 2 · Feb to Jun 2027":"পর্যায় ২ · ফেব্রু থেকে জুন ২০২৭","Run monthly workshops, start free courses, add member login for premium courses.":"মাসিক ওয়ার্কশপ চালান, ফ্রি কোর্স শুরু করুন, প্রিমিয়াম কোর্সের জন্য মেম্বার লগইন যোগ করুন।","Phase 3 · Jul to Dec 2027":"পর্যায় ৩ · জুলাই থেকে ডিসে ২০২৭","Industry partnerships, internship pipeline, first inter-university competition.":"ইন্ডাস্ট্রি অংশীদারিত্ব, ইন্টার্নশিপের সুযোগ, প্রথম আন্তঃবিশ্ববিদ্যালয় প্রতিযোগিতা।","All Participated Events":"সব অংশগ্রহণ করা ইভেন্ট","View all participated events":"সব অংশগ্রহণ করা ইভেন্ট দেখুন","Back to Home":"হোমে ফিরে যাও","Display Order":"প্রদর্শনের ক্রম","Phase 4 · 2028 onward":"পর্যায় ৪ · ২০২৮ থেকে","Alumni network, annual conference, research and sustainability projects.":"অ্যালামনাই নেটওয়ার্ক, বার্ষিক সম্মেলন, গবেষণা ও টেকসই প্রকল্প।"};

/* v176 certificate/attendance dictionary: English mode stays English, Bangla mode translates these UI strings. */
Object.assign(DICT,{"Certificates": "সার্টিফিকেট", "Delete session": "সেশন মুছুন", "Clear all entries": "সব এন্ট্রি মুছুন", "Delete entry": "এন্ট্রি মুছুন", "Open for students": "শিক্ষার্থীদের জন্য খোলা", "Closed": "বন্ধ", "No attendance session yet. Create one on the left.": "এখনো কোনো উপস্থিতির সেশন নেই। বামে একটি তৈরি করুন।", "Not marked": "চিহ্নিত হয়নি", "Search name / ID": "নাম / আইডি খুঁজুন", "Mark all Present": "সবাইকে উপস্থিত করুন", "Certificates are": "সার্টিফিকেট", "not shown in this shared Student Portal": "এই শেয়ার করা স্টুডেন্ট পোর্টালে দেখানো হয় না", ", because everyone uses the same Student ID and password here — your certificate must stay private.": " , কারণ এখানে সবাই একই স্টুডেন্ট আইডি ও পাসওয়ার্ড ব্যবহার করেন — আপনার সার্টিফিকেট ব্যক্তিগত থাকতে হবে।", "Go to the": "যান", "Member Portal": "মেম্বার পোর্টালে", "and login with your": "এবং লগইন করুন", "own Student ID + your own password": "নিজের স্টুডেন্ট আইডি ও নিজের পাসওয়ার্ড দিয়ে", ". First time? Activate your account there with your Student ID + phone number, then open": ". প্রথমবার? সেখানে স্টুডেন্ট আইডি ও ফোন নম্বর দিয়ে অ্যাকাউন্ট চালু করুন, তারপর খুলুন", "Going there will log out this shared login first.": "সেখানে গেলে আগে এই শেয়ার করা লগইন থেকে লগআউট হবে।", "Go to Member Portal": "মেম্বার পোর্টালে যান", "Certificates are not in this shared Student Portal. Login to the": "এই শেয়ার করা স্টুডেন্ট পোর্টালে সার্টিফিকেট নেই। লগইন করুন", "with your own Student ID + own password (first time: activate with Student ID + phone) to see and download only your own certificates.": "নিজের স্টুডেন্ট আইডি ও নিজের পাসওয়ার্ড দিয়ে (প্রথমবার: স্টুডেন্ট আইডি ও ফোন দিয়ে চালু করুন) শুধু নিজের সার্টিফিকেট দেখতে ও ডাউনলোড করতে।", "Upload certificate": "সার্টিফিকেট আপলোড", "Search by Student ID or name and select the exact person. The certificate will be tied to that person’s member ID — nobody else will be able to see or download it.": "স্টুডেন্ট আইডি বা নাম দিয়ে খুঁজে নির্দিষ্ট ব্যক্তিকে বেছে নিন। সার্টিফিকেট ওই ব্যক্তির মেম্বার আইডির সঙ্গে যুক্ত হবে — অন্য কেউ তা দেখতে বা ডাউনলোড করতে পারবে না।", "1. Search by Student ID, name or member code": "১. স্টুডেন্ট আইডি, নাম বা মেম্বার কোড দিয়ে খুঁজুন", "Type a Student ID or name…": "স্টুডেন্ট আইডি বা নাম লিখুন…", "Select the exact person first.": "আগে নির্দিষ্ট ব্যক্তিকে বেছে নিন।", "Certificate type": "সার্টিফিকেটের ধরন", "Personal — one person only (name written)": "ব্যক্তিগত — শুধু একজনের জন্য (নাম লেখা)", "Open for all — one file, no name, everyone can download": "সবার জন্য উন্মুক্ত — একটি ফাইল, নাম নেই, সবাই ডাউনলোড করতে পারবে", "Open for all": "সবার জন্য উন্মুক্ত", "Open certificate: upload one file with no name written on it. Every member will see the same file in My Certificates and can download it. General Members pay the General fee and Executives pay the Executive fee after the free time; payment unlocks it only for the person who paid.": "উন্মুক্ত সার্টিফিকেট: নাম ছাড়া একটি ফাইল আপলোড করুন। প্রতিটি সদস্য আমার সার্টিফিকেটে একই ফাইল দেখতে ও ডাউনলোড করতে পারবেন। ফ্রি সময়ের পর সাধারণ সদস্যরা সাধারণ ফি এবং নির্বাহী সদস্যরা নির্বাহী ফি দেবেন; পেমেন্ট শুধু যিনি দিয়েছেন তার জন্যই খুলবে।", "Your own certificates, plus open certificates that are the same for everyone. Another person’s personal certificate will not appear here.": "আপনার নিজের সার্টিফিকেট এবং সবার জন্য একই উন্মুক্ত সার্টিফিকেট। অন্যের ব্যক্তিগত সার্টিফিকেট এখানে আসবে না।", "Fee type": "ফির ধরন", "Auto — by position (General / Executive)": "স্বয়ংক্রিয় — পদ অনুযায়ী (সাধারণ / নির্বাহী)", "General Member fee": "সাধারণ সদস্যের ফি", "Executive fee": "নির্বাহী ফি", "2. Certificate title / event name *": "২. সার্টিফিকেটের শিরোনাম / ইভেন্টের নাম *", "3. Certificate file (PDF / JPG / PNG, max 10MB) *": "৩. সার্টিফিকেট ফাইল (পিডিএফ / জেপিজি / পিএনজি, সর্বোচ্চ ১০এমবি) *", "Free download time — set manually by Admin": "ফ্রি ডাউনলোডের সময় — অ্যাডমিন নিজে ঠিক করবেন", "Custom": "নিজের মতো", "Custom free days": "নিজের মতো ফ্রি দিন", "4. Fee tiers after the free time — set both sets manually (later = higher fee)": "৪. ফ্রি সময়ের পরের ফি ধাপ — দুটি সেটই নিজে ঠিক করুন (পরে = বেশি ফি)", "+ Add tier": "+ ধাপ যোগ করুন", "Example amounts only — you can change them. Leave the days empty in the last tier and that fee applies from then on. Only the set for the selected person will apply; the other set stays saved.": "শুধু উদাহরণের পরিমাণ — আপনি বদলাতে পারবেন। শেষ ধাপে দিনের ঘর খালি রাখলে সেই ফিই এরপর থেকে চলবে। শুধু বেছে নেওয়া ব্যক্তির সেটটাই লাগবে; অন্য সেট সংরক্ষিত থাকবে।", "Upload & issue certificate": "আপলোড করে সার্টিফিকেট দিন", "Who can see whose certificate?": "কার সার্টিফিকেট কে দেখতে পারবে?", "The file stays private, and the record saves the selected person’s member ID. When a member logs in, the server sends only the certificates of their own member ID; another person’s certificate will not appear in the list, and a guessed download link will not open — before download, the server checks again whether the certificate is theirs, whether the free time is still running, or whether payment is approved.": "ফাইল ব্যক্তিগত থাকে, এবং রেকর্ডে বেছে নেওয়া ব্যক্তির মেম্বার আইডি সংরক্ষিত হয়। কোনো সদস্য লগইন করলে সার্ভার শুধু তার নিজের মেম্বার আইডির সার্টিফিকেটগুলোই পাঠায়; অন্যের সার্টিফিকেট তালিকায় আসবে না, এবং অনুমান করা ডাউনলোড লিংকও খুলবে না — ডাউনলোডের আগে সার্ভার আবার যাচাই করে সার্টিফিকেটটি তার কিনা, ফ্রি সময় আছে কিনা, অথবা পেমেন্ট অনুমোদিত কিনা।", "Certificate payment requests": "সার্টিফিকেট পেমেন্টের অনুরোধ", "Check payment and Approve": "পেমেন্ট যাচাই করে অনুমোদন করুন", "No payment request yet.": "এখনো কোনো পেমেন্টের অনুরোধ নেই।", "Issued certificates": "দেওয়া সার্টিফিকেট", "Delete certificate": "সার্টিফিকেট মুছুন", "No certificate issued yet.": "এখনো কোনো সার্টিফিকেট দেওয়া হয়নি।", "For the first": "শেষ তারিখের পর প্রথম", "days after the deadline, fee": "দিন পর্যন্ত ফি", "the rest": "বাকি সব", "Remove": "সরান", "Selected:": "বেছে নেওয়া হয়েছে:", "Certificate tied to this person only. Fee type:": "সার্টিফিকেট শুধু এই ব্যক্তির সঙ্গে যুক্ত। ফির ধরন:", "General Member": "সাধারণ সদস্য", "Executive": "নির্বাহী সদস্য", "— this fee will apply": "— এই ফিটাই লাগবে", "— for the other type": "— অন্য ধরনের জন্য", "No one was found with this ID or name. Please check whether the ID is correct.": "এই আইডি বা নামে কাউকে পাওয়া যায়নি। আইডি ঠিক আছে কিনা যাচাই করুন।", "Search by Student ID or name and select the exact person first.": "স্টুডেন্ট আইডি বা নাম দিয়ে খুঁজে আগে নির্দিষ্ট ব্যক্তিকে বেছে নিন।", "Please select the certificate file.": "সার্টিফিকেট ফাইল বেছে নিন।", "The file is larger than 10MB.": "ফাইলটি ১০এমবির চেয়ে বড়।", "Please set the free days and at least one fee tier in both the General and Executive sets.": "ফ্রি দিন এবং সাধারণ ও নির্বাহী দুটি সেটেই অন্তত একটি ফি ধাপ ঠিক করুন।", "Uploading...": "আপলোড হচ্ছে...", "Please run supabase-certificates-v2.sql once first.": "আগে supabase-certificates-v2.sql একবার চালান।", "My Certificates": "আমার সার্টিফিকেট", "Only the logged-in person’s own certificates — another person’s will not appear here.": "শুধু লগইন করা ব্যক্তির নিজের সার্টিফিকেট — অন্যেরটা এখানে আসবে না।", "No certificate issued to you yet.": "এখনো আপনাকে কোনো সার্টিফিকেট দেওয়া হয়নি।", "General fee": "সাধারণ ফি", "Approved — download open": "অনুমোদিত — ডাউনলোড খোলা", "Payment pending — waiting for Admin approval": "পেমেন্ট অপেক্ষমাণ — অ্যাডমিনের অনুমোদনের অপেক্ষায়", "Locked": "লক করা", "Waiting for approval": "অনুমোদনের অপেক্ষায়", "Download": "ডাউনলোড", "Send Money by bKash / Nagad:": "বিকাশ / নগদে সেন্ড মানি করুন:", "Reference / note must be written:": "রেফারেন্স / নোটে লিখতে হবে:", "Payment method": "পেমেন্টের মাধ্যম", "Your sender number": "আপনার পাঠানো নম্বর", "Transaction ID": "ট্রান্স্যাকশন আইডি", "Submit payment": "পেমেন্ট জমা দিন", "Cancel": "বাতিল করুন", "present": "উপস্থিত", "absent": "অনুপস্থিত", "leave": "ছুটি"});
var PHRASES=[
["Pending ID requests","অপেক্ষমাণ আইডি অনুরোধ"],["Approved members","অনুমোদিত সদস্য"],
["Unread messages","অপঠিত বার্তা"],["Fees collected (tk)","সংগৃহীত ফি (টাকা)"],
["Upcoming events","আসন্ন ইভেন্ট"],["Active notices","সক্রিয় নোটিশ"],
["member ID request(s) waiting for approval","টি মেম্বার আইডি অনুরোধ অনুমোদনের অপেক্ষায়"],
["pending request(s)","টি অপেক্ষমাণ অনুরোধ"],["Registration closes in","নিবন্ধন বন্ধ হতে বাকি"],
["Registration deadline","নিবন্ধনের শেষ তারিখ"],["Starting soon","শিগগিরই শুরু হচ্ছে"],
["Closing soon","শিগগিরই বন্ধ হচ্ছে"],["Last hour","শেষ ঘণ্টা"],["Live now","এখন চলছে"],
["ends in","শেষ হতে বাকি"],["starts in","শুরু হতে বাকি"],["days","দিন"],["day","দিন"],
["hours","ঘণ্টা"],["hour","ঘণ্টা"],["minutes","মিনিট"],["minute","মিনিট"],
["seconds","সেকেন্ড"],["second","সেকেন্ড"],["seats left","টি আসন বাকি"],["seat left","টি আসন বাকি"],
["January","জানুয়ারি"],["February","ফেব্রুয়ারি"],["March","মার্চ"],["April","এপ্রিল"],
["May","মে"],["June","জুন"],["July","জুলাই"],["August","আগস্ট"],["September","সেপ্টেম্বর"],
["October","অক্টোবর"],["November","নভেম্বর"],["December","ডিসেম্বর"],
["Jan","জানু"],["Feb","ফেব্রু"],["Mar","মার্চ"],["Apr","এপ্রিল"],["Jun","জুন"],["Jul","জুলাই"],
["Aug","আগস্ট"],["Sep","সেপ্টে"],["Oct","অক্টো"],["Nov","নভে"],["Dec","ডিসে"],
["Monday","সোমবার"],["Tuesday","মঙ্গলবার"],["Wednesday","বুধবার"],["Thursday","বৃহস্পতিবার"],
["Friday","শুক্রবার"],["Saturday","শনিবার"],["Sunday","রবিবার"],
["Mon","সোম"],["Tue","মঙ্গল"],["Wed","বুধ"],["Thu","বৃহস্পতি"],["Fri","শুক্র"],["Sat","শনি"],["Sun","রবি"],
["Panel section","প্যানেল বিভাগ"],["Section","বিভাগ"],["Member","সদস্য"],["Event","ইভেন্ট"],
["Notice","নোটিশ"],["Course","কোর্স"],["Resource","উপকরণ"],["Searching...","খোঁজা হচ্ছে..."],
["No results","কোনো ফলাফল নেই"],["tk","টাকা"],["Free:", "ফ্রি:"],["days left", "দিন বাকি"],["Locked • now", "লক করা • এখন"],["Current fee", "বর্তমান ফি"],["Fee becomes", "ফি হবে"],["tk from", "টাকা থেকে"],["if not paid.", "যদি পেমেন্ট না করা হয়।"],["Issued", "দেওয়া হয়েছে"],["Free", "ফ্রি"],["days (until", "দিন (পর্যন্ত"],["Pay", "পেমেন্ট করুন"],["tk & unlock", "টাকা ও খুলুন"],["Unlock download —", "ডাউনলোড খুলুন —"],["Sender", "পাঠানো নম্বর"],["Reference:", "রেফারেন্স:"],["Student ID:", "স্টুডেন্ট আইডি:"],["Certificate issued to", "সার্টিফিকেট দেওয়া হয়েছে"],["Only they will see it in My Certificates in their portal.", "শুধু তিনিই তার পোর্টালে আমার সার্টিফিকেটে তা দেখবেন।"],["Present", "উপস্থিত"],["Absent", "অনুপস্থিত"],["Leave", "ছুটি"],["Not marked", "চিহ্নিত হয়নি"]
];
var lang='en';
try{var _saved=localStorage.getItem('sucec_lang');lang=_saved==='bn'?'bn':'en';if(_saved&&_saved!=='bn'&&_saved!=='en')localStorage.removeItem('sucec_lang')}catch(e){}
/* Cached words synced earlier from the Google Sheet (optional). Embedded
   DICT above is the instant cache: visitors never wait for the Sheet. */
try{var _cache=JSON.parse(localStorage.getItem('sucec_dict_cache')||'null');
 if(_cache&&typeof _cache==='object'&&!Array.isArray(_cache)){Object.keys(_cache).slice(0,5000).forEach(function(k){
   if(typeof k==='string'&&k.length<=300&&typeof _cache[k]==='string'&&_cache[k].length<=600)DICT[k]=_cache[k]})}}catch(e){}
var origText=new WeakMap(),origAttr=new WeakMap(),observer=null;
var SKIP='.notranslate,[translate="no"],[data-no-i18n],script,style,textarea,.post-body,.detail-body,.notice-ticker-track,#lang-wrap,#lang-float,.adm-lang,#sucec-ai-btn,#sucec-ai-box';
function skipped(node){var el=node.nodeType===1?node:node.parentElement;return !el||!!el.closest(SKIP)}
function escRe(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
/* Whole-node translation only. Phrase replacement is allowed solely inside
   number-bearing strings (dates, countdowns, counts), so names, IDs and
   ordinary sentences can never be partly corrupted. */
function translateString(v){
  if(!v||!/[A-Za-z]/.test(v))return v;
  var m=v.match(/^(\s*)([\s\S]*?)(\s*)$/),core=m[2].replace(/\s+/g,' ').trim();
  if(DICT[core])return m[1]+DICT[core].replace(/^(এমডি\.?|মোঃ|মো\.|মো:)\s+/,/^MD\.?(?=[\sA-Z])/.test(core)?'এমডি ':'মোঃ ')+m[3];
  if(core.length>220||!/\d/.test(core))return v;
  var out=core,changed=false;
  PHRASES.forEach(function(p){
    if(p[0].length<3)return;
    var re=new RegExp('\\b'+escRe(p[0])+'\\b','g');
    if(re.test(out)){out=out.replace(re,p[1]);changed=true}
  });
  return changed?m[1]+out+m[3]:v;
}

/* v47 auto-store: Bangla mode e ghure berale notun UI lekha Sheet e
   translate hoye save hobe; porer visitor cache theke instant pabe.
   Personal data / user-authored content kokhono pathano hoy na. */
var collectQueue={},collectTimer=null;
function collectable(core,node){
  if(!core||core.length<2||core.length>160||!/[A-Za-z]/.test(core))return false;
  if(/@|https?:|www\./i.test(core))return false;
  if(/\d{7,}/.test(core.replace(/[\s-]/g,'')))return false;
  if(/^[A-Z0-9][A-Z0-9\-_/]{5,}$/.test(core))return false;
  var el=node&&node.parentElement;
  var ui=el&&el.closest('button,a,label,h1,h2,h3,h4,th,nav,header,footer,.btn,[class*="title"],[class*="head"],[class*="label"]');
  return !!ui||core.length>28;
}
function queueCollect(core,node){
  if(lang!=='bn'||collectQueue[core])return;
  if(!(typeof CFG!=='undefined'&&/^https:\/\//.test(CFG.AI_SHEET_URL||'')))return;
  if(!collectable(core,node))return;
  collectQueue[core]=1;
  clearTimeout(collectTimer);collectTimer=setTimeout(flushCollect,2500);
}
function flushCollect(){
  var strings=Object.keys(collectQueue).slice(0,50);collectQueue={};
  if(!strings.length||!window.fetch)return;
  fetch(CFG.AI_SHEET_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},
    body:JSON.stringify({type:'collect',strings:strings})})
  .then(function(r){return r.json()}).then(function(d){
    if(!d||!d.translations)return;
    var added={};Object.keys(d.translations).forEach(function(k){
      if(typeof d.translations[k]==='string'&&d.translations[k]){DICT[k]=d.translations[k];added[k]=d.translations[k]}});
    if(Object.keys(added).length){
      try{var old=JSON.parse(localStorage.getItem('sucec_dict_cache')||'{}');
        Object.keys(added).forEach(function(k){old[k]=added[k]});
        localStorage.setItem('sucec_dict_cache',JSON.stringify(old))}catch(e){}
      if(lang==='bn')walk(document.body);
    }
  }).catch(function(){});
}
function fetchSheetTranslations(){
  if(!(typeof CFG!=='undefined'&&/^https:\/\//.test(CFG.AI_SHEET_URL||''))||!window.fetch)return;
  fetch(CFG.AI_SHEET_URL+(CFG.AI_SHEET_URL.indexOf('?')>-1?'&':'?')+'action=translations')
  .then(function(r){return r.json()}).then(function(d){
    if(!d||!d.translations)return;
    var added={};Object.keys(d.translations).slice(0,5000).forEach(function(k){
      var v=d.translations[k];
      if(k.length<=300&&typeof v==='string'&&v&&v.length<=600){DICT[k]=v;added[k]=v}});
    if(Object.keys(added).length){
      try{localStorage.setItem('sucec_dict_cache',JSON.stringify(added))}catch(e){}
      if(lang==='bn')walk(document.body);
    }
  }).catch(function(){});
}

function doText(node){
  if(skipped(node))return;
  var rec=origText.get(node);
  if(lang!=='bn'){ /* EN: restore known nodes only, never record/mutate new text */
    if(rec&&node.nodeValue!==rec.orig)node.nodeValue=rec.orig;
    return;
  }
  if(!rec){rec={orig:node.nodeValue,applied:null};origText.set(node,rec)}
  var want=translateString(rec.orig);rec.applied=want;
  if(want===rec.orig)queueCollect(String(rec.orig).replace(/\s+/g,' ').trim(),node);
  if(node.nodeValue!==want)node.nodeValue=want;
}
function doAttrs(el){
  if(el.nodeType!==1||skipped(el))return;
  var rec=origAttr.get(el);
  if(lang!=='bn'){
    if(rec)['placeholder','title','aria-label'].forEach(function(a){
      if(rec[a]&&el.getAttribute(a)!==rec[a].orig)el.setAttribute(a,rec[a].orig)});
    return;
  }
  if(!rec){rec={};origAttr.set(el,rec)}
  ['placeholder','title','aria-label'].forEach(function(a){
    if(!el.hasAttribute(a))return;
    if(!rec[a])rec[a]={orig:el.getAttribute(a),applied:null};
    var want=translateString(rec[a].orig);rec[a].applied=want;
    if(el.getAttribute(a)!==want)el.setAttribute(a,want);
  });
}
function walk(root){
  if(!root)return;
  if(root.nodeType===3){doText(root);return}
  if(root.nodeType!==1&&root.nodeType!==9)return;
  if(root.nodeType===1)doAttrs(root);
  var tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);
  var n;while((n=tw.nextNode())){if(n.nodeType===3)doText(n);else doAttrs(n)}
}
function syncButtons(){
  document.querySelectorAll('#lang-wrap button,#lang-float button,.adm-lang button').forEach(function(b){
    var on=b.getAttribute('data-lang')===lang;
    b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');
  });
}
function startObserver(){
  if(observer||lang!=='bn'||!document.body)return;
  observer=new MutationObserver(function(muts){
    if(lang!=='bn')return;
    muts.forEach(function(mu){
      if(mu.type==='characterData'){
        var rec=origText.get(mu.target);
        if(rec&&mu.target.nodeValue===rec.applied)return; /* our own write */
        if(!skipped(mu.target)){origText.set(mu.target,{orig:mu.target.nodeValue,applied:null});doText(mu.target)}
        return;
      }
      if(mu.type==='attributes'){
        var r=origAttr.get(mu.target),a=mu.attributeName;
        if(r&&r[a]&&mu.target.getAttribute(a)===r[a].applied)return;
        if(r&&r[a])delete r[a]; /* app set a new English value */
        doAttrs(mu.target);return;
      }
      mu.addedNodes.forEach(function(n){walk(n)});
    });
    ensureFloat();syncButtons();
  });
  observer.observe(document.body,{childList:true,subtree:true,characterData:true,
    attributes:true,attributeFilter:['placeholder','title','aria-label']});
}
function stopObserver(){if(observer){observer.disconnect();observer=null}}
function setLang(next,save){
  lang=next==='bn'?'bn':'en';
  if(save!==false){try{localStorage.setItem('sucec_lang',lang)}catch(e){}}
  document.documentElement.setAttribute('lang',lang);
  if(lang==='bn'){walk(document.body);startObserver()}
  else{stopObserver();walk(document.body)} /* EN: observer OFF, exact restore */
  syncButtons();
}
function ensureFloat(){
  if(document.getElementById('lang-float'))return;
  var d=document.createElement('div');d.id='lang-float';d.className='notranslate';d.setAttribute('translate','no');
  d.setAttribute('role','group');d.setAttribute('aria-label','Language');
  d.innerHTML='<button type="button" data-lang="en">EN</button><button type="button" data-lang="bn">বাংলা</button>';
  document.body.appendChild(d);syncButtons();
}
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('#lang-wrap button,#lang-float button,.adm-lang button');
  if(b)setLang(b.getAttribute('data-lang'));
});
/* Optional Google Sheet sync: background only, after load/idle, size-capped,
   plain CSV parsing (no eval). Failure leaves embedded dictionary untouched.
   Synced words are cached for the next visit and applied live if in BN mode. */
function parseCsv(text){
  var rows=[],row=[],cell='',q=false,i,c;
  for(i=0;i<text.length;i++){c=text[i];
    if(q){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else q=false}else cell+=c}
    else if(c==='"')q=true;
    else if(c===','){row.push(cell);cell=''}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);cell='';rows.push(row);row=[]}
    else cell+=c;
  }
  if(cell||row.length){row.push(cell);rows.push(row)}
  return rows;
}
function syncSheet(){
  var url=(typeof CFG!=='undefined'&&CFG.TRANSLATOR_SHEET_CSV_URL)||'';
  if(!/^https:\/\//i.test(url)||!window.fetch)return;
  fetch(url,{credentials:'omit'}).then(function(r){
    if(!r.ok)throw 0;return r.text();
  }).then(function(text){
    if(!text||text.length>524288)throw 0;
    var rows=parseCsv(text),added={},n=0;
    rows.forEach(function(r){
      if(!r||r.length<2||n>=5000)return;
      var en=String(r[0]||'').trim(),bn=String(r[1]||'').trim();
      if(!en||!bn||en.toLowerCase()==='english'||en.length>300||bn.length>600)return;
      DICT[en]=bn;added[en]=bn;n++;
    });
    if(n){try{localStorage.setItem('sucec_dict_cache',JSON.stringify(added))}catch(e){}
      if(lang==='bn')walk(document.body)}
  }).catch(function(){});
}
function init(){
  ensureFloat();
  new MutationObserver(function(){if(document.querySelector('.adm-lang button:not([aria-pressed])'))syncButtons()}).observe(document.body,{childList:true,subtree:true});
  setLang(lang,false);
  if(window.requestIdleCallback)requestIdleCallback(function(){syncSheet();fetchSheetTranslations()},{timeout:4000});
  else setTimeout(function(){syncSheet();fetchSheetTranslations()},1500);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.sucecSetLang=setLang;
})();


;
/* ===== fix11 preview: countdown, achievement highlight, polish (same colours) ===== */
function homeCountdown(e){
  var box=document.getElementById('evcount');if(!box)return;
  if(window.__evCountTimer){clearInterval(window.__evCountTimer);window.__evCountTimer=null}
  if(!e||!e.event_date){box.innerHTML='';return}
  var target=new Date(e.event_date).getTime();if(!(target>Date.now())){box.innerHTML='';return}
  box.innerHTML='<div class="ev-count"><div class="ev-count-txt"><span class="o-eyebrow">Next event starts in</span><h3><a href="'+evDetailHref(e)+'">'+esc(e.title)+'</a></h3><p>'+esc(fmtDT(e.event_date))+(e.venue?' &bull; '+esc(e.venue):'')+'</p></div><div class="ev-count-nums" role="timer" aria-label="Countdown to next event"></div></div>';
  var nums=box.querySelector('.ev-count-nums');
  function tick(){
    if(!document.body.contains(box)){clearInterval(window.__evCountTimer);window.__evCountTimer=null;return}
    var rem=Math.max(0,target-Date.now()),d=Math.floor(rem/864e5),h=Math.floor(rem/36e5)%24,m=Math.floor(rem/6e4)%60,s=Math.floor(rem/1e3)%60;
    nums.innerHTML=[[d,'Days'],[h,'Hours'],[m,'Minutes'],[s,'Seconds']].map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join('');
    if(rem<=0){clearInterval(window.__evCountTimer);window.__evCountTimer=null}
  }
  tick();window.__evCountTimer=setInterval(tick,1000);
}
function loadAchHighlight(){
  var box=document.getElementById('achhl');if(!box)return;
  function hide(){var s=document.getElementById('s-achievements');if(s)s.style.display='none'}
  if(!sb){hide();return}
  sb.from('member_achievements').select('*').eq('is_published',true).order('achieved_on',{ascending:false}).limit(3).then(function(r){
    var a=(r&&!r.error&&r.data)||[];if(!a.length){hide();return}
    box.innerHTML=a.map(function(x,i){return '<div class="card ach-card'+(i===0?' ach-feature':'')+'"><div class="b"><span class="tag">'+G('trophy')+' '+esc(x.category||'Achievement')+'</span><h3>'+esc(x.title)+'</h3><div class="muted">'+esc([x.organization,x.achieved_on?fmt(x.achieved_on):''].filter(Boolean).join(' - '))+'</div>'+(x.description?'<p class="muted">'+esc(String(x.description).slice(0,180))+'</p>':'')+(x.member_code?'<a class="btn sm" href="#profile/'+encodeURIComponent(x.member_code)+'">View profile</a>':'')+'</div></div>'}).join('');
  }).catch(hide);
}
(function(){
  var css='.ev-count{display:flex;flex-wrap:wrap;gap:18px;align-items:center;justify-content:space-between;margin:0 0 26px;padding:22px 24px;border-radius:18px;border:1px solid rgba(231,84,200,.35);background:linear-gradient(120deg,rgba(107,67,158,.16),rgba(231,84,200,.10))}'
  +'.ev-count h3{margin:4px 0;font-size:24px}.ev-count h3 a{color:inherit;text-decoration:none}.ev-count p{margin:0;opacity:.85}'
  +'.ev-count-nums{display:flex;gap:10px;flex-wrap:wrap}.ev-count-nums div{min-width:74px;text-align:center;padding:10px 8px;border-radius:14px;background:rgba(23,38,63,.55);color:#fff}.ev-count-nums b{display:block;font-size:28px;line-height:1}.ev-count-nums span{font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.85}'
  +'#nw .news-feature{grid-column:span 2}#nw .news-feature h3{font-size:24px;line-height:1.25}'
  +'#achhl .ach-feature{grid-column:span 2}#achhl .ach-feature h3{font-size:26px;line-height:1.25}.ach-card .b{padding:22px}'
  +'#fac .card img.ph,#cm .card img.ph{object-position:top center}'
  +'.card{transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}.card:hover{transform:translateY(-4px)}'
  +'a:focus-visible,button:focus-visible,input:focus-visible{outline:2px solid #e754c8;outline-offset:2px}'
  +'html,body{overflow-x:hidden}'
  +'@media (prefers-reduced-motion:reduce){.card{transition:none}.card:hover{transform:none}}';
  var st=document.createElement('style');st.id='fix11-polish';st.textContent=css;document.head.appendChild(st);
})();

/* ===== fix12: participated events page, manual display order, soft glow ===== */
var MANUAL_ORDER={home:[],committee:[],faculty:[]},MANUAL_ORDER_LOADED=false;
function loadManualOrder(){if(MANUAL_ORDER_LOADED||!sb)return Promise.resolve(MANUAL_ORDER);MANUAL_ORDER_LOADED=true;
 return Promise.resolve(sb.from('site_theme').select('*').eq('key','manual_order')).then(function(r){
  try{var v=r&&r.data&&r.data[0]&&JSON.parse(r.data[0].value);if(v)MANUAL_ORDER={home:v.home||[],committee:v.committee||[],faculty:v.faculty||[]}}catch(e){}
  if((MANUAL_ORDER.home.length||MANUAL_ORDER.committee.length||MANUAL_ORDER.faculty.length)&&/^#(home|committee|faculty)/.test(location.hash||'#home')&&typeof route==='function')route();return MANUAL_ORDER}).catch(function(){return MANUAL_ORDER})}
function applyManualOrder(rows,kind){var order=(MANUAL_ORDER&&MANUAL_ORDER[kind])||[];if(!order.length)return rows;
 var pos={};order.forEach(function(c,i){pos[String(c).toLowerCase()]=i});
 return (rows||[]).slice().sort(function(x,y){var a=pos[String(x.member_code||x.full_name||'').toLowerCase()],b=pos[String(y.member_code||y.full_name||'').toLowerCase()];
  if(a==null&&b==null)return 0;if(a==null)return 1;if(b==null)return -1;return a-b})}
function pParticipatedEvents(){
 setApp('<section class="sec"><div class="wrap"><p><a class="btn sm lt" href="#home">&larr; Back to Home</a></p>'
 +'<h2 class="t" style="text-align:center">All Participated Events</h2><p class="sub" style="text-align:center">Every event the club has joined, in serial order, each with its own live countdown.</p>'
 +noDb()+'<p class="sub" id="pe-total" style="text-align:center"></p><div id="pe-list"><p class="muted">Loading...</p></div>'
 +'<p style="text-align:center;margin-top:26px"><a class="btn sm lt" href="#home">&larr; Back to Home</a></p></div></section>');
 if(!sb)return;
 sb.from('events').select('*').eq('is_published',true).order('event_date',{ascending:true}).then(function(r){
  var box=document.getElementById('pe-list');if(!box)return;
  var rows=(r&&!r.error&&r.data)||[];
  var tot=document.getElementById('pe-total');if(tot)tot.textContent=rows.length?('Total events: '+rows.length):'';
  if(!rows.length){box.innerHTML='<p class="muted" style="text-align:center">No participated events yet. Events added from Admin Panel &gt; Events will appear here.</p>';return}
  box.innerHTML=rows.map(function(e,i){
   var href=evDetailHref(e);
   return '<div class="card pe-row" style="margin:0 0 14px"><div class="b" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between">'
   +'<div style="min-width:260px;flex:1"><span class="tag">'+esc(e.category||'Event')+'</span> <span class="muted">#'+(i+1)+'</span>'
   +'<h3 style="margin:6px 0"><a href="'+href+'" style="color:inherit;text-decoration:none">'+esc(e.title)+'</a></h3>'
   +'<div class="muted">'+(e.event_date?esc(fmtDT(e.event_date)):'Date to be announced')+(e.venue?' &bull; '+esc(e.venue):'')+'</div></div>'
   +'<div class="pe-timer" data-target="'+(e.event_date?new Date(e.event_date).getTime():'')+'" role="timer" aria-label="Countdown"></div>'
   +'<a class="btn sm lt" href="'+href+'">View details</a></div></div>'}).join('');
  function tick(){var els=box.querySelectorAll('.pe-timer');if(!document.body.contains(box)){clearInterval(window.__peTimer);window.__peTimer=null;return}
   els.forEach(function(el){var t=Number(el.getAttribute('data-target'));if(!t){el.innerHTML='<span class="muted">Date to be announced</span>';return}
    var rem=t-Date.now();if(rem<=0){el.innerHTML='<span class="tag">Event ended</span>';return}
    var d=Math.floor(rem/864e5),h=Math.floor(rem/36e5)%24,m=Math.floor(rem/6e4)%60,sec=Math.floor(rem/1e3)%60;
    el.innerHTML=[[d,'Days'],[h,'Hours'],[m,'Minutes'],[sec,'Seconds']].map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join('')})}
  tick();if(window.__peTimer)clearInterval(window.__peTimer);window.__peTimer=setInterval(tick,1000);
 }).catch(function(){var box=document.getElementById('pe-list');if(box)box.innerHTML='<p class="muted">Could not load events. Please reload.</p>'});
}
function orderAdm(b){
 var approved=visibleMembers((ADM||[]).filter(function(m){return m.status==='approved'}));
 function isFac(m){return /teacher|faculty|lecturer|professor|dean|advisor/i.test(String((m.member_type||'')+' '+(m.position||'')+' '+(m.designation||'')))}
 var committee=sortCommittee(approved.filter(function(m){return !isFac(m)}));
 var faculty=approved.filter(isFac).slice().sort(function(x,y){return facultyRank(x)-facultyRank(y)||String(x.full_name||'').localeCompare(String(y.full_name||''))});
 var home=homeFeaturedCommittee(committee,approved);
 var lists={home:applyManualOrder(home,'home'),committee:applyManualOrder(committee,'committee'),faculty:applyManualOrder(faculty,'faculty')};
 var titles={home:'Home (Meet the team, 4-5 people)',committee:'Committee page',faculty:'Faculty page'};
 b.innerHTML='<div class="adm-card" style="padding:18px"><h3 style="margin-top:0">Display order</h3>'
 +'<p class="muted">Default is regulation rank order. Use the up / down buttons or drag a row to move someone earlier or later, then Save. Reset returns to regulation order. Hidden members stay hidden.</p>'
 +['home','committee','faculty'].map(function(k){return '<h4 style="margin:20px 0 8px">'+titles[k]+'</h4><div class="ord-list" data-kind="'+k+'"></div>'}).join('')
 +'<p style="margin-top:20px"><button class="btn" id="ord-save">Save order</button> <button class="btn lt" id="ord-reset">Reset to regulation order</button></p><div id="ord-msg"></div></div>';
 function draw(kind){var box=b.querySelector('.ord-list[data-kind="'+kind+'"]');if(!box)return;
  box.innerHTML=lists[kind].length?lists[kind].map(function(m,i){return '<div class="ord-row" draggable="true" data-i="'+i+'" style="display:flex;gap:10px;align-items:center;padding:8px 10px;margin:0 0 6px;border:1px solid rgba(128,128,128,.35);border-radius:10px;cursor:grab">'
   +'<span class="muted" style="min-width:28px">'+(i+1)+'.</span><span style="flex:1"><b>'+esc(m.full_name)+'</b> <span class="muted">'+esc(m.position||m.designation||'')+'</span></span>'
   +'<button type="button" class="btn sm lt" data-up="'+i+'" aria-label="Move up">&uarr;</button><button type="button" class="btn sm lt" data-down="'+i+'" aria-label="Move down">&darr;</button></div>'}).join('')
   :'<p class="muted">No members in this list yet.</p>';
  box.querySelectorAll('[data-up],[data-down]').forEach(function(btn){btn.onclick=function(){var i=Number(btn.getAttribute('data-up')||btn.getAttribute('data-down')),j=btn.hasAttribute('data-up')?i-1:i+1;
   if(j<0||j>=lists[kind].length)return;var t=lists[kind][i];lists[kind][i]=lists[kind][j];lists[kind][j]=t;draw(kind)}});
  var dragI=null;
  box.querySelectorAll('.ord-row').forEach(function(row){
   row.addEventListener('dragstart',function(){dragI=Number(row.getAttribute('data-i'))});
   row.addEventListener('dragover',function(e){e.preventDefault()});
   row.addEventListener('drop',function(e){e.preventDefault();var j=Number(row.getAttribute('data-i'));if(dragI==null||dragI===j)return;
    var moved=lists[kind].splice(dragI,1)[0];lists[kind].splice(j,0,moved);dragI=null;draw(kind)})});
 }
 ['home','committee','faculty'].forEach(draw);
 function save(next,msg){var el=document.getElementById('ord-msg');if(el)el.innerHTML='<div class="msg">Saving...</div>';
  sb.from('site_theme').upsert({key:'manual_order',value:JSON.stringify(next),updated_at:new Date().toISOString()}).then(function(x){
   if(x.error)throw x.error;MANUAL_ORDER=next;MANUAL_ORDER_LOADED=true;
   if(el)el.innerHTML='<div class="msg ok">'+msg+'</div>'}).catch(function(e){if(el)el.innerHTML='<div class="msg bad">'+esc((e&&e.message)||e)+'</div>'})}
 document.getElementById('ord-save').onclick=function(){var next={};['home','committee','faculty'].forEach(function(k){
   next[k]=lists[k].map(function(m){return m.member_code||m.full_name})});save(next,'Order saved. It will show on the public pages.')};
 document.getElementById('ord-reset').onclick=function(){if(!confirm('Reset Home, Committee and Faculty to regulation rank order?'))return;
  save({home:[],committee:[],faculty:[]},'Reset done. Regulation rank order is active again.')};
 loadManualOrder().then(function(){lists={home:applyManualOrder(home,'home'),committee:applyManualOrder(committee,'committee'),faculty:applyManualOrder(faculty,'faculty')};['home','committee','faculty'].forEach(draw)});
}
(function(){
 var css='.pe-timer{display:flex;gap:8px;flex-wrap:wrap}.pe-timer div{min-width:64px;text-align:center;padding:8px 6px;border-radius:12px;background:rgba(23,38,63,.55);color:#fff}.pe-timer b{display:block;font-size:22px;line-height:1}.pe-timer span{font-size:10px;letter-spacing:.08em;text-transform:uppercase;opacity:.85}'
 +'.card,.o-c{position:relative;overflow:hidden;transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}'
 +'.card:hover,.o-c:hover{transform:translateY(-4px);border-color:rgba(231,84,200,.55);box-shadow:0 14px 34px rgba(231,84,200,.22),0 0 0 1px rgba(231,84,200,.25)}'
 +'.card::after,.o-c::after{content:"";position:absolute;top:0;bottom:0;left:-80%;width:55%;pointer-events:none;background:linear-gradient(105deg,transparent,rgba(255,255,255,.16),transparent);transform:skewX(-18deg);transition:left .55s ease}'
 +'.card:hover::after,.o-c:hover::after{left:130%}'
 +'#menu a{transition:color .2s ease,text-shadow .2s ease}#menu a:hover{text-shadow:0 0 14px rgba(231,84,200,.65)}'
 +'@media (prefers-reduced-motion:reduce){.card,.o-c{transition:none}.card:hover,.o-c:hover{transform:none}.card::after,.o-c::after{display:none}}';
 var st=document.createElement('style');st.id='fix12-polish';st.textContent=css;document.head.appendChild(st);
 loadManualOrder();
})();

/* ===== fix13: make preview 1-5 VISIBLE on live (no fake data) ===== */
function hideEmpty(el){var s=el&&el.closest&&el.closest('section');if(s)s.style.display='';if(el&&!el.innerHTML.trim())el.innerHTML='<div class="card news-feature f13-empty"><div class="b"><span class="tag">Latest news</span><h3>News and stories from the club</h3><p class="muted">Club news published from the Admin Panel will appear here, with the latest story shown larger.</p><a class="btn sm" href="#participated">View all participated events</a></div></div>'}
function homeCountdown(e){
  var box=document.getElementById('evcount');if(!box)return;
  if(window.__evCountTimer){clearInterval(window.__evCountTimer);window.__evCountTimer=null}
  if(!e){box.innerHTML='<div class="ev-count"><div class="ev-count-txt"><span class="o-eyebrow">Next event</span><h3>Upcoming programs will appear here</h3><p>Events added from the Admin Panel will show here with a live countdown.</p></div><a class="btn sm" href="#participated">View all participated events</a></div>';return}
  var target=e.event_date?new Date(e.event_date).getTime():0, upcoming=target>Date.now();
  box.innerHTML='<div class="ev-count"><div class="ev-count-txt"><span class="o-eyebrow">'+(upcoming?'Next event starts in':'Latest participated event')+'</span><h3><a href="'+evDetailHref(e)+'">'+esc(e.title)+'</a></h3><p>'+esc(e.event_date?fmtDT(e.event_date):'Date to be announced')+(e.venue?' &bull; '+esc(e.venue):'')+'</p></div><div class="ev-count-nums" role="timer" aria-label="Event countdown"></div></div>';
  var nums=box.querySelector('.ev-count-nums');
  function tick(){if(!document.body.contains(box)){clearInterval(window.__evCountTimer);window.__evCountTimer=null;return}
    var rem=Math.max(0,target-Date.now()),d=Math.floor(rem/864e5),h=Math.floor(rem/36e5)%24,m=Math.floor(rem/6e4)%60,s=Math.floor(rem/1e3)%60;
    nums.innerHTML=(upcoming?[[d,'Days'],[h,'Hours'],[m,'Minutes'],[s,'Seconds']]:[[0,'Days'],[0,'Hours'],[0,'Minutes'],[0,'Seconds']]).map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join('')+(upcoming?'':'<span class="tag" style="align-self:center">Event ended</span>');
    if(!upcoming||rem<=0){clearInterval(window.__evCountTimer);window.__evCountTimer=null}}
  tick();if(upcoming)window.__evCountTimer=setInterval(tick,1000);
}
function loadAchHighlight(){
  var box=document.getElementById('achhl');if(!box)return;
  var sec=document.getElementById('s-achievements');if(sec)sec.style.display='';
  function empty(){box.innerHTML='<div class="card ach-card ach-feature f13-empty"><div class="b"><span class="tag">Achievements</span><h3>Member achievements will be highlighted here</h3><p class="muted">Published achievements from the Admin Panel will appear here, with the latest highlight shown larger.</p></div></div>'}
  if(!sb){empty();return}
  sb.from('member_achievements').select('*').eq('is_published',true).order('achieved_on',{ascending:false}).limit(3).then(function(r){
    var a=(r&&!r.error&&r.data)||[];if(!a.length){empty();return}
    box.innerHTML=a.map(function(x,i){return '<div class="card ach-card'+(i===0?' ach-feature':'')+'"><div class="b"><span class="tag">'+esc(x.category||'Achievement')+'</span><h3>'+esc(x.title)+'</h3><div class="muted">'+esc([x.organization,x.achieved_on?fmt(x.achieved_on):''].filter(Boolean).join(' - '))+'</div>'+(x.description?'<p class="muted">'+esc(String(x.description).slice(0,180))+'</p>':'')+(x.member_code?'<a class="btn sm" href="#profile/'+encodeURIComponent(x.member_code)+'">View profile</a>':'')+'</div></div>'}).join('');
  }).catch(empty);
}
(function(){
  var css='.f13-empty{border:1px solid rgba(231,84,200,.4);background:linear-gradient(120deg,rgba(107,67,158,.14),rgba(231,84,200,.08))}.f13-empty .b{padding:26px}.f13-empty h3{font-size:26px;margin:10px 0}'
  +'#s-news,#s-achievements{display:block!important}'
  +'.card,.o-c,.o-g>* ,.pe-row,.ev-count{position:relative;transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}'
  +'.card:hover,.o-c:hover,.o-g>*:hover,.pe-row:hover{transform:translateY(-6px);border-color:rgba(231,84,200,.75)!important;box-shadow:0 18px 42px rgba(231,84,200,.32),0 0 0 1px rgba(231,84,200,.35),0 0 28px rgba(231,84,200,.28)}'
  +'.o-c img,.card img.ph{object-position:top center}'
  +'@media (prefers-reduced-motion:reduce){.card,.o-c,.o-g>*,.pe-row{transition:none}.card:hover,.o-c:hover,.o-g>*:hover{transform:none}}';
  var st=document.createElement('style');st.id='fix13-visible';st.textContent=css;document.head.appendChild(st);
  /* faculty clear-photo safety swap for any list bypassing visibleMembers */
  var PH={'angila tabassum':'fac-angila-clear.jpg','mohammad ashikur rahman':'fac-ashikur-clear.jpg','dipte khan':'fac-dipte-clear.jpg','hemlita mondal':'fac-hemlita-clear.jpg','lamia tasnim imam':'fac-lamia-clear.jpg','mobashira hossain sharna':'fac-mobashira-clear.jpg','rafi bin shahadat':'fac-rafi-clear.jpg','mollah siyam siraj':'fac-siyam-clear.jpg','tamanna haque himi':'fac-tamanna-clear.jpg','dewan tanvir ahammed':'fac-tanvir-clear.jpg','zeba fariha':'fac-zeba-clear.jpg'};
  function swap(){document.querySelectorAll('img[alt]').forEach(function(im){var f=PH[String(im.alt||'').trim().toLowerCase()];if(f&&im.getAttribute('src')!==f)im.setAttribute('src',f)})}
  new MutationObserver(swap).observe(document.documentElement,{childList:true,subtree:true});swap();
})();

/* ===== fix14: Home Meet the team - choose ANY members for top 4-5 =====
   Admin > Display Order > Home: add any approved member, remove, drag or
   up/down reorder (4-5 people), Save. Saved selection (member codes, in
   order) lives in the existing site_theme manual_order.home key - no SQL.
   No saved selection = previous default (Dean, President, VP, Organizing
   Secretary). Hidden members never appear. Committee/Faculty order,
   Padma Bridge and everything below Meet the team are unchanged. */
function homeMemberKey(m){return String((m&&(m.member_code||m.full_name))||'').trim().toLowerCase()}
function homeSelectedMembers(rows,allRows){
  var saved=(typeof MANUAL_ORDER!=='undefined'&&MANUAL_ORDER&&MANUAL_ORDER.home)||[];
  if(saved.length){
    var pool={},seen={};
    (allRows||[]).concat(rows||[]).forEach(function(m){var k=homeMemberKey(m);if(k&&!pool[k])pool[k]=m});
    var out=[];
    saved.forEach(function(c){
      var m=pool[String(c||'').trim().toLowerCase()];
      if(m&&!seen[homeMemberKey(m)]&&out.length<5){seen[homeMemberKey(m)]=1;out.push(m)}
    });
    if(out.length)return out;
  }
  return applyManualOrder(homeFeaturedCommittee(rows,allRows),'home');
}
function orderAdm(b){
  var approved=visibleMembers((ADM||[]).filter(function(m){return m.status==='approved'}));
  function isFac(m){return /teacher|faculty|lecturer|professor|dean|advisor/i.test(String((m.member_type||'')+' '+(m.position||'')+' '+(m.designation||'')))}
  var committee=sortCommittee(approved.filter(function(m){return !isFac(m)}));
  var faculty=approved.filter(isFac).slice().sort(function(x,y){return facultyRank(x)-facultyRank(y)||String(x.full_name||'').localeCompare(String(y.full_name||''))});
  /* every approved member can be put on Home: faculty first (Dean on top),
     then committee in regulation rank order */
  var pool=faculty.concat(committee);
  var lists={home:[],committee:applyManualOrder(committee,'committee'),faculty:applyManualOrder(faculty,'faculty')};
  var dirty=false,query='';
  function defaultHome(){return homeFeaturedCommittee(committee,approved)}
  function selectedFromSaved(){
    var saved=(MANUAL_ORDER&&MANUAL_ORDER.home)||[];
    if(!saved.length)return defaultHome();
    var byKey={};pool.forEach(function(m){byKey[homeMemberKey(m)]=m});
    var out=[],seen={};
    saved.forEach(function(c){var m=byKey[String(c||'').trim().toLowerCase()];
      if(m&&!seen[homeMemberKey(m)]&&out.length<5){seen[homeMemberKey(m)]=1;out.push(m)}});
    return out.length?out:defaultHome();
  }
  lists.home=selectedFromSaved();
  var titles={committee:'Committee page',faculty:'Faculty page'};
  b.innerHTML='<div class="adm-card" style="padding:18px"><h3 style="margin-top:0">Display order</h3>'
    +'<p class="muted">Home: choose any 4-5 members for Meet the team - add from the list below, remove with the Remove button, drag or use up / down to reorder, then Save. Committee and Faculty: drag or use up / down, then Save. Reset returns everything to regulation rank order. Hidden members stay hidden.</p>'
    +'<h4 style="margin:20px 0 8px">Home (Meet the team, choose 4-5 people)</h4>'
    +'<div class="ord-list" data-kind="home"></div>'
    +'<p class="muted" id="ord-home-count" style="margin:8px 0"></p>'
    +'<h5 style="margin:14px 0 8px">Add a member to Home</h5>'
    +'<input id="ord-home-search" type="search" placeholder="Search name or position..." style="width:100%;max-width:420px;padding:9px 12px;border-radius:10px;margin:0 0 8px">'
    +'<div id="ord-home-pool"></div>'
    +['committee','faculty'].map(function(k){return '<h4 style="margin:20px 0 8px">'+titles[k]+'</h4><div class="ord-list" data-kind="'+k+'"></div>'}).join('')
    +'<p style="margin-top:20px"><button class="btn" id="ord-save">Save order</button> <button class="btn lt" id="ord-reset">Reset to regulation order</button></p><div id="ord-msg"></div></div>';
  function rowHtml(m,i,kind){
    return '<div class="ord-row" draggable="true" data-i="'+i+'" style="display:flex;gap:10px;align-items:center;padding:8px 10px;margin:0 0 6px;border:1px solid rgba(128,128,128,.35);border-radius:10px;cursor:grab">'
      +'<span class="muted" style="min-width:28px">'+(i+1)+'.</span><span style="flex:1"><b>'+esc(m.full_name)+'</b> <span class="muted">'+esc(m.position||m.designation||'')+'</span></span>'
      +'<button type="button" class="btn sm lt" data-up="'+i+'" aria-label="Move up">&uarr;</button><button type="button" class="btn sm lt" data-down="'+i+'" aria-label="Move down">&darr;</button>'
      +(kind==='home'?'<button type="button" class="btn sm lt" data-remove="'+i+'">Remove</button>':'')
      +'</div>';
  }
  function drawPool(){
    var box=b.querySelector('#ord-home-pool');if(!box)return;
    var chosen={};lists.home.forEach(function(m){chosen[homeMemberKey(m)]=1});
    var q=query.trim().toLowerCase();
    var avail=pool.filter(function(m){
      if(chosen[homeMemberKey(m)])return false;
      if(!q)return true;
      return (String(m.full_name||'')+' '+String(m.position||m.designation||'')+' '+String(m.member_code||'')).toLowerCase().indexOf(q)>-1;
    });
    var full=lists.home.length>=5;
    box.innerHTML=avail.length?avail.map(function(m){
      return '<div style="display:flex;gap:10px;align-items:center;padding:8px 10px;margin:0 0 6px;border:1px dashed rgba(128,128,128,.35);border-radius:10px">'
        +'<span style="flex:1"><b>'+esc(m.full_name)+'</b> <span class="muted">'+esc(m.position||m.designation||'')+'</span></span>'
        +'<button type="button" class="btn sm" data-add="'+esc(homeMemberKey(m))+'"'+(full?' disabled title="Home already has 5 people - remove one first"':'')+'>+ Add to Home</button></div>';
    }).join(''):'<p class="muted">'+(q?'No member matches this search.':'Every approved member is already on Home.')+'</p>';
    box.querySelectorAll('[data-add]').forEach(function(btn){btn.onclick=function(){
      if(lists.home.length>=5)return;
      var k=btn.getAttribute('data-add');
      var m=pool.filter(function(x){return homeMemberKey(x)===k})[0];
      if(!m)return;
      lists.home.push(m);dirty=true;draw('home');
    }});
    var cnt=b.querySelector('#ord-home-count');
    if(cnt)cnt.textContent=lists.home.length+' of 5 selected for Home'+(lists.home.length<4?' - choose at least 4 people before saving.':lists.home.length>=5?' - full. Remove someone to add another.':' - you can add one more, or Save now.');
  }
  function draw(kind){
    var box=b.querySelector('.ord-list[data-kind="'+kind+'"]');if(!box)return;
    box.innerHTML=lists[kind].length?lists[kind].map(function(m,i){return rowHtml(m,i,kind)}).join('')
      :'<p class="muted">No members in this list yet.</p>';
    box.querySelectorAll('[data-up],[data-down]').forEach(function(btn){btn.onclick=function(){
      var i=Number(btn.getAttribute('data-up')||btn.getAttribute('data-down')),j=btn.hasAttribute('data-up')?i-1:i+1;
      if(j<0||j>=lists[kind].length)return;
      var t=lists[kind][i];lists[kind][i]=lists[kind][j];lists[kind][j]=t;dirty=true;draw(kind);
    }});
    box.querySelectorAll('[data-remove]').forEach(function(btn){btn.onclick=function(){
      lists.home.splice(Number(btn.getAttribute('data-remove')),1);dirty=true;draw('home');
    }});
    var dragI=null;
    box.querySelectorAll('.ord-row').forEach(function(row){
      row.addEventListener('dragstart',function(){dragI=Number(row.getAttribute('data-i'))});
      row.addEventListener('dragover',function(e){e.preventDefault()});
      row.addEventListener('drop',function(e){e.preventDefault();var j=Number(row.getAttribute('data-i'));
        if(dragI==null||dragI===j)return;
        var moved=lists[kind].splice(dragI,1)[0];lists[kind].splice(j,0,moved);dragI=null;dirty=true;draw(kind)});
    });
    if(kind==='home')drawPool();
  }
  var search=b.querySelector('#ord-home-search');
  if(search)search.oninput=function(){query=search.value;drawPool()};
  ['home','committee','faculty'].forEach(draw);
  function save(next,msg){
    var el=document.getElementById('ord-msg');if(el)el.innerHTML='<div class="msg">Saving...</div>';
    sb.from('site_theme').upsert({key:'manual_order',value:JSON.stringify(next),updated_at:new Date().toISOString()}).then(function(x){
      if(x.error)throw x.error;MANUAL_ORDER=next;MANUAL_ORDER_LOADED=true;dirty=false;
      if(el)el.innerHTML='<div class="msg ok">'+msg+'</div>';
    }).catch(function(e){if(el)el.innerHTML='<div class="msg bad">'+esc((e&&e.message)||e)+'</div>'});
  }
  document.getElementById('ord-save').onclick=function(){
    var el=document.getElementById('ord-msg');
    if(lists.home.length<4||lists.home.length>5){
      if(el)el.innerHTML='<div class="msg bad">Home needs 4 or 5 people - currently '+lists.home.length+' selected. Add or remove members, then Save.</div>';
      return;
    }
    var next={};['home','committee','faculty'].forEach(function(k){
      next[k]=lists[k].map(function(m){return m.member_code||m.full_name})});
    save(next,'Order saved. Home now shows your chosen '+lists.home.length+' people in this order.');
  };
  document.getElementById('ord-reset').onclick=function(){
    if(!confirm('Reset Home, Committee and Faculty to regulation rank order?'))return;
    lists={home:defaultHome(),committee:committee,faculty:faculty};
    ['home','committee','faculty'].forEach(draw);
    save({home:[],committee:[],faculty:[]},'Reset done. Regulation rank order is active again.');
  };
  loadManualOrder().then(function(){
    if(dirty)return;
    lists={home:selectedFromSaved(),committee:applyManualOrder(committee,'committee'),faculty:applyManualOrder(faculty,'faculty')};
    ['home','committee','faculty'].forEach(draw);
  });
}

/* fix16: panel animation exactly as approved preview v5.
   Night (dark): original aurora photo slow drift (CSS) + mist (CSS) +
   canvas aurora curtain rays, 120 twinkling stars, shooting stars,
   lake reflection shimmer, gentle snowfall 60-130 flakes (16-44 px/s).
   Morning/Day (light): ONLY blue sky + moving clouds (CSS cloud layer).
   No snow, no sun glow in day mode - canvas stays empty in light theme.
   Runs on admin/member/student/teacher panels + login. Admin icons and
   Home choose 4-5 (fix14) are unchanged above. */
(function(){
 var cv=null,ctx=null,glow=null,gctx=null,raf=0,last=0,t0=0,W=0,H=0;
 var stars=[],snow=[],shots=[],nextShot=0,wasDark=null;
 function rnd(a,b){return a+Math.random()*(b-a)}
 function isPanel(){
  return document.body.classList.contains('adm')||
   /^#(admin|member|student|teacher)(\/|$)/.test(location.hash||'')||
   !!document.querySelector('.adm-shell,.adm-login');
 }
 function size(){
  if(!cv)return;
  var dpr=Math.min(window.devicePixelRatio||1,1.5);
  W=window.innerWidth||1200;H=window.innerHeight||800;
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  glow.width=Math.max(2,Math.round(W/4));glow.height=Math.max(2,Math.round(H/4));
  stars=[];for(var i=0;i<120;i++)stars.push({x:Math.random()*W,y:Math.random()*H*.58,r:rnd(.4,1.3),p:rnd(0,6.28),s:rnd(.6,1.8)});
  snow=[];var n=Math.round(Math.min(130,Math.max(60,W*H/16000)));
  for(var j=0;j<n;j++)snow.push({x:Math.random()*W,y:Math.random()*H,r:rnd(.6,2.1),vy:rnd(16,44),sw:rnd(6,22),p:rnd(0,6.28),a:rnd(.22,.65)});
 }
 function spawnShot(now){
  var dir=Math.random()<.5?-1:1,ang=rnd(.5,.74),sp=rnd(540,840);
  shots.push({x:rnd(W*.18,W*.88),y:rnd(H*.04,H*.27),vx:Math.cos(ang)*sp*dir,vy:Math.sin(ang)*sp,born:now,life:rnd(.75,1.15),tail:rnd(120,205)});
  nextShot=now+rnd(1.3,3.6);
  if(Math.random()<.18)setTimeout(function(){if(shots.length<3)spawnShot(performance.now()/1000)},rnd(180,420));
 }
 function drawAurora(t){
  var gw=glow.width,gh=glow.height;
  gctx.clearRect(0,0,gw,gh);gctx.globalCompositeOperation='screen';
  var bands=[{c:'150,80,255',base:.21,amp:.032,sp:.11,ph:0,al:.17},
             {c:'60,230,205',base:.27,amp:.03,sp:.085,ph:2.1,al:.13},
             {c:'255,105,225',base:.16,amp:.026,sp:.13,ph:4.2,al:.11}];
  bands.forEach(function(b){
   var grad=gctx.createLinearGradient(0,0,0,gh*.46);
   grad.addColorStop(0,'rgba('+b.c+','+(b.al*.55)+')');
   grad.addColorStop(.55,'rgba('+b.c+','+b.al+')');
   grad.addColorStop(1,'rgba('+b.c+',0)');
   gctx.fillStyle=grad;gctx.beginPath();gctx.moveTo(0,0);
   for(var x=0;x<=gw;x+=4){
    var y=gh*(b.base+Math.sin(x/gw*5.2+t*b.sp*6.28+b.ph)*b.amp+Math.sin(x/gw*11-t*b.sp*4.4+b.ph)*b.amp*.45);
    gctx.lineTo(x,y);
   }
   gctx.lineTo(gw,0);gctx.closePath();gctx.fill();
  });
  /* aurora curtain rays: narrow vertical light, slowly swaying */
  for(var rx=0;rx<gw;rx+=3){var u=rx/gw;
   var wave=Math.sin(u*5.2+t*.69)*.032+Math.sin(u*11-t*.37)*.014;
   var top=gh*(.05+wave*.6),bot=gh*(.30+wave+Math.sin(u*17+t*.9)*.012);
   var ray=.5+.5*Math.sin(u*90+t*1.7+Math.sin(u*23-t*.6)*2.2);
   var ra=.05+.13*ray*ray;
   var rg=gctx.createLinearGradient(0,top,0,bot);
   rg.addColorStop(0,'rgba(150,90,255,0)');
   rg.addColorStop(.35,'rgba(120,110,255,'+(ra*.8)+')');
   rg.addColorStop(.72,'rgba(70,230,205,'+ra+')');
   rg.addColorStop(1,'rgba(70,230,205,0)');
   gctx.fillStyle=rg;gctx.fillRect(rx,top,2.2,bot-top);}
  ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=.55;
  ctx.imageSmoothingEnabled=true;ctx.drawImage(glow,0,0,W,H);ctx.restore();
 }
 function frame(nowms){
  if(!cv)return;
  raf=requestAnimationFrame(frame);
  var now=nowms/1000,dt=Math.min(.05,last?now-last:.016);last=now;
  var t=now-t0,dark=document.documentElement.dataset.theme==='dark';
  ctx.clearRect(0,0,W,H);
  if(dark!==wasDark){wasDark=dark;shots=[];nextShot=now+rnd(.7,1.6)}
  /* Morning/Day: clouds only (CSS layer). No snow, no canvas drawing. */
  if(!dark){ctx.globalAlpha=1;return}
  drawAurora(t);
  for(var i=0;i<stars.length;i++){var st=stars[i];
   ctx.globalAlpha=.18+.62*Math.abs(Math.sin(t*st.s+st.p));
   ctx.fillStyle='#eaf2ff';ctx.beginPath();ctx.arc(st.x,st.y,st.r,0,6.283);ctx.fill();}
  ctx.globalAlpha=1;
  if(now>=nextShot&&shots.length<3)spawnShot(now);
  shots=shots.filter(function(sh){
   var age=now-sh.born;if(age>sh.life)return false;
   sh.x+=sh.vx*dt;sh.y+=sh.vy*dt;
   var fade=Math.sin(Math.PI*Math.min(1,age/sh.life));
   var m=Math.hypot(sh.vx,sh.vy),ux=sh.vx/m,uy=sh.vy/m;
   var tx=sh.x-ux*sh.tail,ty=sh.y-uy*sh.tail;
   var gr=ctx.createLinearGradient(sh.x,sh.y,tx,ty);
   gr.addColorStop(0,'rgba(255,255,255,'+(.95*fade)+')');
   gr.addColorStop(.35,'rgba(205,228,255,'+(.45*fade)+')');
   gr.addColorStop(1,'rgba(180,210,255,0)');
   ctx.strokeStyle=gr;ctx.lineCap='round';
   ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(sh.x,sh.y);
   ctx.lineTo(sh.x-ux*sh.tail*.45,sh.y-uy*sh.tail*.45);ctx.stroke();
   ctx.lineWidth=.9;ctx.beginPath();
   ctx.moveTo(sh.x-ux*sh.tail*.45,sh.y-uy*sh.tail*.45);ctx.lineTo(tx,ty);ctx.stroke();
   var hg=ctx.createRadialGradient(sh.x,sh.y,0,sh.x,sh.y,7);
   hg.addColorStop(0,'rgba(255,255,255,'+(.9*fade)+')');
   hg.addColorStop(1,'rgba(190,220,255,0)');
   ctx.fillStyle=hg;ctx.beginPath();ctx.arc(sh.x,sh.y,7,0,6.283);ctx.fill();
   return true;
  });
  /* lake reflection: aurora colours shimmering on the water (lower part) */
  ctx.save();ctx.globalCompositeOperation='screen';ctx.lineCap='round';
  var reflCols=['150,90,255','70,230,205','255,105,225','190,220,255'];
  for(var ri=0;ri<70;ri++){var seed=ri*37.7;
   var ry=H*(.80+((seed*13)%17)/100);
   var rx2=((seed*29)%100)/100*W+Math.sin(t*.7+seed)*14;
   var len=18+((seed*7)%46)*(.7+.3*Math.sin(t*1.3+seed*2));
   var ral=.05+.11*Math.abs(Math.sin(t*(.8+(ri%5)*.17)+seed));
   ctx.strokeStyle='rgba('+reflCols[ri%4]+','+ral+')';ctx.lineWidth=1.4;
   ctx.beginPath();ctx.moveTo(rx2-len/2,ry);ctx.lineTo(rx2+len/2,ry);ctx.stroke();}
  ctx.restore();
  /* gentle snowfall - night only */
  ctx.fillStyle='#fff';ctx.shadowColor='transparent';ctx.shadowBlur=0;
  for(var j=0;j<snow.length;j++){var f=snow[j];
   f.y+=f.vy*dt;f.p+=dt*.7;
   if(f.y>H+4){f.y=-4;f.x=Math.random()*W}
   var x=f.x+Math.sin(f.p)*f.sw*.35;
   ctx.globalAlpha=f.a;ctx.beginPath();ctx.arc(x,f.y,f.r,0,6.283);ctx.fill();}
  ctx.globalAlpha=1;ctx.shadowBlur=0;
 }
 function start(){
  if(cv)return;
  var old=document.getElementById('sucec-aurora-fx');if(old)old.style.display='none';
  cv=document.createElement('canvas');cv.id='sucec-panel-fx';cv.setAttribute('aria-hidden','true');
  document.body.appendChild(cv);
  ctx=cv.getContext&&cv.getContext('2d');
  glow=document.createElement('canvas');gctx=glow.getContext&&glow.getContext('2d');
  if(!ctx||!gctx){cv.remove();cv=null;return}
  size();addEventListener('resize',size);
  t0=performance.now()/1000;last=0;wasDark=null;nextShot=t0+rnd(.7,1.6);
  raf=requestAnimationFrame(frame);
 }
 function stop(){
  if(raf)cancelAnimationFrame(raf);raf=0;
  removeEventListener('resize',size);
  if(cv){cv.remove();cv=null}shots=[];
 }
 function check(){if(isPanel())start();else stop()}
 document.addEventListener('visibilitychange',function(){
  if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0}
  else if(cv){last=0;raf=requestAnimationFrame(frame)}
 });
 addEventListener('hashchange',function(){setTimeout(check,60)});
 var q=false;
 new MutationObserver(function(){if(q)return;q=true;
  requestAnimationFrame(function(){q=false;check()})})
  .observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class','data-theme']});
 setInterval(check,700);
 check();
})();
