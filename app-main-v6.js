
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
function loadNewsBlogger(el,n){if(!el)return;fetch(feedBase()+'/feeds/posts/default?alt=json&max-results='+n).then(function(r){return r.json()}).then(function(j){var a=((j.feed&&j.feed.entry)||[]).filter(function(e){return !(e.category||[]).some(function(c){return c.term&&['committee','notice','about','activity','facility','event'].indexOf(c.term.toLowerCase())>-1})});el.innerHTML=a.length?a.map(function(e){var c=(e.content&&e.content.$t)||(e.summary&&e.summary.$t)||'',m=/<img[^>]+src=["']([^"']+)["']/i.exec(c),img=e.media$thumbnail?e.media$thumbnail.url.replace(/\/s72-c\//,'/s640/'):(m?m[1]:''),lk=(e.link||[]).filter(function(l){return l.rel==='alternate'})[0];return '<div class="card">'+(img?'<img class="ph" style="aspect-ratio:16/9" src="'+safeUrl(img)+'">':'<div class="o-ic" style="margin:16px 16px 0">'+G('news')+'</div>')+'<div class="b"><span class="tag">'+G('news')+' NEWS</span><h3>'+esc(e.title.$t)+'</h3><div class="muted">'+fmt(e.published.$t)+'</div><p class="muted">'+esc(c.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,110))+'</p>'+(lk?'<a class="btn sm" href="'+safeUrl(lk.href)+'">Read more</a>':'')+'</div></div>'}).join(''):(hideEmpty(el),'<p class="muted">No news yet.</p>')}).catch(function(){el.innerHTML='';hideEmpty(el)})}

/* GitHub version: News Option A (Admin Panel > News, Supabase club_news) first;
   if none / table not set up yet, fall back to the Blogger feed (Option B). */
function loadNews(el,n){
  if(!el)return;
  if(!sb){loadNewsBlogger(el,n);return}
  sb.from('club_news').select('*').eq('is_published',true).order('created_at',{ascending:false}).limit(n).then(function(r){
    var a=(r&&!r.error&&r.data)||[];
    if(!a.length){loadNewsBlogger(el,n);return}
    el.innerHTML=a.map(function(x){
      return '<div class="card">'+(x.image_url?'<img class="ph" style="aspect-ratio:16/9" src="'+safeUrl(x.image_url)+'">':'<div class="o-ic" style="margin:16px 16px 0">'+G('news')+'</div>')
      +'<div class="b"><span class="tag">'+G('news')+' NEWS</span><h3>'+esc(x.title)+'</h3><div class="muted">'+fmt(x.created_at)+'</div><p class="muted">'+esc(String(x.body||'').slice(0,220))+'</p>'
      +(x.link_url?'<a class="btn sm" href="'+safeUrl(x.link_url)+'" target="_blank" rel="noopener">Read more</a>':'')+'</div></div>';
    }).join('');
  }).catch(function(){loadNewsBlogger(el,n)});
}
function hideEmpty(el){var s=el.closest&&el.closest('section');if(s&&s.id==='s-news')s.style.display='none'}
function logoImg(){return LOGO()?'<img src="'+safeUrl(LOGO())+'" crossorigin="anonymous" alt="logo"/>':'<div style="width:48px;height:48px;background:#fff;border-radius:10px"></div>'}
var S = {}, SESSION = null;

function init(){
  applyBrand();addPageMenu();$('#burger').innerHTML=I('menu',26);(function(){var br=$('header.top .brand'),n=0,t=0;if(!br)return;br.addEventListener('click',function(e){var now=Date.now();if(now-t>2500)n=0;t=now;n++;if(n>=5){n=0;e.preventDefault();openModal(signinHtml())}})})();
  var hd=$('header.top');window.addEventListener('scroll',function(){hd.classList.toggle('scrolled',window.scrollY>30)});
  var soc=[['Facebook',CFG.FACEBOOK],['LinkedIn',CFG.LINKEDIN],['Instagram',CFG.INSTAGRAM],['YouTube',CFG.YOUTUBE]].filter(function(x){return x[1]}).map(function(x){return '<a href="'+safeUrl(x[1])+'" target="_blank" rel="noopener">'+x[0]+'</a>'}).join(' &middot; ');
  var ic=[['globe',CFG.WEBSITE||'/'],['mail',CFG.EMAIL?'mailto:'+CFG.EMAIL:''],['facebook',CFG.FACEBOOK],['linkedin',CFG.LINKEDIN],['instagram',CFG.INSTAGRAM],['youtube',CFG.YOUTUBE]].filter(function(x){return x[1]}).map(function(x){return '<a aria-label="'+x[0]+'" href="'+esc(x[1])+'" target="_blank" rel="noopener">'+I(x[0],18)+'</a>'}).join('');
  $('#foot').innerHTML='<div><img src="'+IMG.dept+'" alt="Department of Civil Engineering" style="height:52px;width:52px;border-radius:50%;background:#fff;object-fit:cover;margin-bottom:10px"><b>'+esc(BRANDNAME())+'</b><div>Department of Civil Engineering &middot; '+esc(CFG.UNIVERSITY)+'</div><div>'+esc(CFG.ADDRESS)+'</div>'+(CFG.EMAIL?'<div>'+esc(CFG.EMAIL)+'</div>':'')+'</div><div><h4>Quick Links</h4><a href="/#home">Home</a><a href="/#card">Member ID Card</a><a href="/#verify">Public Verification</a><a href="/#home/facilities">Facilities</a><a href="/#home/strategy">Our Strategy</a><a href="/#donate">Donate</a><a href="/#admin">Admin Portal</a></div><div><h4>Connect</h4><div class="ic">'+ic+'</div><small>&#169; '+new Date().getFullYear()+' '+esc(CFG.CLUB_NAME)+'. All rights reserved.</small></div>';
  if(!$('#app')) return;
  window.addEventListener('hashchange',route);
  try{var cs=JSON.parse(localStorage.getItem('sucec_settings')||'{}');Object.keys(cs).forEach(function(k){S[k]=cs[k]})}catch(e){}
  route();
  if(sb){ sb.from('site_settings').select('*').then(function(r){var before=JSON.stringify(S);(r.data||[]).forEach(function(x){S[x.key]=x.value});try{localStorage.setItem('sucec_settings',JSON.stringify(S))}catch(e){}if(JSON.stringify(S)!==before)route()}).catch(function(){}); sb.auth.getSession().then(function(r){SESSION=r.data.session}).catch(function(){}); }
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
  var pages={home:pHome,about:pAbout,events:pEvents,committee:pCommittee,faculty:pFaculty,profile:pMemberProfile,ambassadors:pAmbassadors,members:pMembers,card:pCard,verify:pCard,join:pJoin,donate:pDonate,contact:pContact,admin:pAdmin,p:pPage,event:pEventPage,notice:pNoticeDetail,rules:pRules,student:function(){pPortal('student')},teacher:function(){pPortal('teacher')},member:function(){pPortal('member')}};
  document.body.classList.toggle('hero-page',p==='home'||!pages[p]);document.body.classList.toggle('banner-page',['committee','faculty','profile'].indexOf(p)>-1); applyBrand(); (pages[p]||pHome)(arg); window.scrollTo(0,0); if(p==='home'&&arg)setTimeout(function(){homeScroll(arg)},40);
  ensureThemeToggle();setTimeout(fitNav,0);setTimeout(fitNav,350);
}
function setApp(html){$('#app').innerHTML=html;if(window.__sucecReveal)requestAnimationFrame(window.__sucecReveal)}
function noDb(){return !sb?'<div class="msg bad">Connection problem. Please check your internet connection and reload the page.</div>':''}

var BRIDGE="<div class=\"o-hbg\"><svg viewBox=\"0 0 1000 420\" preserveAspectRatio=\"xMaxYMax slice\" aria-hidden=\"true\">\n<defs>\n<linearGradient id=\"ob-sk2\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#241A6E\" stop-opacity=\"0\" /><stop offset=\".5\" stop-color=\"#3A2A9C\" stop-opacity=\".4\" /><stop offset=\".82\" stop-color=\"#B3379F\" stop-opacity=\".75\" /><stop offset=\"1\" stop-color=\"#F6A8CB\" stop-opacity=\".9\" /></linearGradient>\n<radialGradient id=\"ob-sun\" cx=\"760\" cy=\"318\" r=\"260\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#FFD6EC\" stop-opacity=\".85\" /><stop offset=\".4\" stop-color=\"#F08AC4\" stop-opacity=\".35\" /><stop offset=\"1\" stop-color=\"#B3379F\" stop-opacity=\"0\" /></radialGradient>\n<linearGradient id=\"ob-rv\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#6A3C9E\" stop-opacity=\".9\" /><stop offset=\".4\" stop-color=\"#241A6E\" /><stop offset=\"1\" stop-color=\"#05030F\" /></linearGradient>\n<pattern id=\"ob-tr\" x=\"0\" y=\"216\" width=\"40\" height=\"46\" patternUnits=\"userSpaceOnUse\"><path d=\"M0 0L20 46L40 0M0 0V46\" fill=\"none\" stroke=\"#0b0724\" stroke-width=\"2.4\" /></pattern>\n<filter id=\"ob-gl\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\"><feGaussianBlur stdDeviation=\"2.2\" /></filter>\n<filter id=\"ob-bl\"><feGaussianBlur stdDeviation=\"1.6\" /></filter>\n<clipPath id=\"ob-rc\"><rect y=\"318\" width=\"1000\" height=\"102\" /></clipPath>\n<g id=\"ob-br\"><rect x=\"0\" y=\"214\" width=\"1000\" height=\"4\" fill=\"#0b0724\" /><rect x=\"0\" y=\"216\" width=\"1000\" height=\"46\" fill=\"url(#ob-tr)\" /><rect x=\"0\" y=\"260\" width=\"1000\" height=\"4\" fill=\"#0b0724\" /><rect x=\"0\" y=\"264\" width=\"1000\" height=\"5\" fill=\"#0b0724\" /><g fill=\"#0b0724\"><path d=\"M48 266H72L67 332H53Z\" /><rect x=\"44\" y=\"263\" width=\"32\" height=\"5\" /><path d=\"M218 266H242L237 332H223Z\" /><rect x=\"214\" y=\"263\" width=\"32\" height=\"5\" /><path d=\"M388 266H412L407 332H393Z\" /><rect x=\"384\" y=\"263\" width=\"32\" height=\"5\" /><path d=\"M558 266H582L577 332H563Z\" /><rect x=\"554\" y=\"263\" width=\"32\" height=\"5\" /><path d=\"M728 266H752L747 332H733Z\" /><rect x=\"724\" y=\"263\" width=\"32\" height=\"5\" /><path d=\"M898 266H922L917 332H903Z\" /><rect x=\"894\" y=\"263\" width=\"32\" height=\"5\" /></g></g>\n<g id=\"ob-vh\" /><linearGradient id=\"ob-hb\"><stop offset=\"0\" stop-color=\"#fff3d0\" stop-opacity=\".5\" /><stop offset=\"1\" stop-color=\"#fff3d0\" stop-opacity=\"0\" /></linearGradient><linearGradient id=\"ob-bg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#150e4e\" /><stop offset=\"1\" stop-color=\"#43309a\" /></linearGradient><pattern id=\"ob-wn2\" width=\"7\" height=\"9\" patternUnits=\"userSpaceOnUse\"><rect x=\"2\" y=\"2.5\" width=\"2.6\" height=\"3.6\" fill=\"#ffd9a0\" /></pattern><g id=\"ob-car\"><path d=\"M0 -2.2V-3.6Q1 -4 3 -4.1L6 -4.3L8 -6.6Q9 -7.2 10.5 -7.2H14.5Q16 -7.2 16.8 -6.1L18.2 -4.2L19.6 -3.8Q20.2 -3.4 20.2 -2.6V-1.6H0Z\" fill=\"currentColor\" /><path d=\"M8.6 -4.5L9.8 -6.4H13V-4.5ZM13.8 -4.5V-6.4H15.6L16.9 -4.5Z\" fill=\"#9b82c9\" opacity=\".7\" /><path d=\"M0.5 -3.7Q10 -4.2 19.6 -3.7\" stroke=\"#fff\" stroke-opacity=\".22\" stroke-width=\".4\" fill=\"none\" /><circle cx=\"4.6\" cy=\"-1.9\" r=\"1.9\" fill=\"#05030F\" /><circle cx=\"4.6\" cy=\"-1.9\" r=\"0.76\" fill=\"#5a5496\" /><circle cx=\"15.8\" cy=\"-1.9\" r=\"1.9\" fill=\"#05030F\" /><circle cx=\"15.8\" cy=\"-1.9\" r=\"0.76\" fill=\"#5a5496\" /><path d=\"M20 -3.2L46 -5.2V0Z\" fill=\"url(#ob-hb)\" /><circle cx=\"19.7\" cy=\"-3.2\" r=\"1.1\" fill=\"#fff3d0\" /><circle cx=\"0.6\" cy=\"-3.2\" r=\".95\" fill=\"#ff3b4d\" /></g><g id=\"ob-bus\"><path d=\"M0 -2V-11.3Q0 -12.4 1.2 -12.4H43Q45 -12.4 46 -9.6V-2Z\" fill=\"currentColor\" /><g fill=\"#9b82c9\" opacity=\".7\"><rect x=\"3\" y=\"-10.6\" width=\"6\" height=\"4\" /><rect x=\"10\" y=\"-10.6\" width=\"6\" height=\"4\" /><rect x=\"17\" y=\"-10.6\" width=\"6\" height=\"4\" /><rect x=\"24\" y=\"-10.6\" width=\"6\" height=\"4\" /><rect x=\"31\" y=\"-10.6\" width=\"6\" height=\"4\" /><rect x=\"38\" y=\"-10.6\" width=\"6\" height=\"4\" /></g><rect x=\"0\" y=\"-5.2\" width=\"46\" height=\".6\" fill=\"#fff\" opacity=\".25\" /><circle cx=\"9\" cy=\"-2.4\" r=\"2.4\" fill=\"#05030F\" /><circle cx=\"9\" cy=\"-2.4\" r=\"0.96\" fill=\"#5a5496\" /><circle cx=\"36\" cy=\"-2.4\" r=\"2.4\" fill=\"#05030F\" /><circle cx=\"36\" cy=\"-2.4\" r=\"0.96\" fill=\"#5a5496\" /><path d=\"M46 -4L76 -6.5V0Z\" fill=\"url(#ob-hb)\" /><circle cx=\"45.5\" cy=\"-4\" r=\"1.1\" fill=\"#fff3d0\" /><circle cx=\"0.6\" cy=\"-4\" r=\".95\" fill=\"#ff3b4d\" /></g><g id=\"ob-trk\"><rect x=\"0\" y=\"-12.4\" width=\"24\" height=\"10.2\" fill=\"#3b3578\" /><rect x=\"0\" y=\"-12.4\" width=\"24\" height=\".8\" fill=\"#fff\" opacity=\".2\" /><path d=\"M25 -2.2V-9.4L29 -11.6H34.4Q36 -11.6 36 -10V-2.2Z\" fill=\"currentColor\" /><path d=\"M29.4 -9.2L31 -10.8H34V-9.2Z\" fill=\"#9b82c9\" opacity=\".7\" /><circle cx=\"5\" cy=\"-2.1\" r=\"2.1\" fill=\"#05030F\" /><circle cx=\"5\" cy=\"-2.1\" r=\"0.8400000000000001\" fill=\"#5a5496\" /><circle cx=\"10.5\" cy=\"-2.1\" r=\"2.1\" fill=\"#05030F\" /><circle cx=\"10.5\" cy=\"-2.1\" r=\"0.8400000000000001\" fill=\"#5a5496\" /><circle cx=\"30.5\" cy=\"-2.1\" r=\"2.1\" fill=\"#05030F\" /><circle cx=\"30.5\" cy=\"-2.1\" r=\"0.8400000000000001\" fill=\"#5a5496\" /><path d=\"M36 -3.2L62 -5.2V0Z\" fill=\"url(#ob-hb)\" /><circle cx=\"35.7\" cy=\"-3.2\" r=\"1.1\" fill=\"#fff3d0\" /><circle cx=\"0.6\" cy=\"-3.2\" r=\".95\" fill=\"#ff3b4d\" /></g><g id=\"ob-cy\"><rect x=\"0\" y=\"253\" width=\"28\" height=\"67\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"31\" y=\"251\" width=\"30\" height=\"69\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"64\" y=\"282\" width=\"19\" height=\"38\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"67\" y=\"274\" width=\"11\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"83\" y=\"260\" width=\"26\" height=\"60\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"110\" y=\"255\" width=\"14\" height=\"65\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"112\" y=\"247\" width=\"8\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"125\" y=\"239\" width=\"14\" height=\"81\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M132.0 239V225\" stroke=\"#33268f\" stroke-width=\"1\" opacity=\".55\" /><rect x=\"140\" y=\"274\" width=\"30\" height=\"46\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M155.0 274V260\" stroke=\"#33268f\" stroke-width=\"1\" opacity=\".55\" /><rect x=\"170\" y=\"247\" width=\"28\" height=\"73\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"198\" y=\"268\" width=\"22\" height=\"52\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"220\" y=\"252\" width=\"16\" height=\"68\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M228.0 252V238\" stroke=\"#33268f\" stroke-width=\"1\" opacity=\".55\" /><rect x=\"238\" y=\"284\" width=\"26\" height=\"36\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"264\" y=\"275\" width=\"20\" height=\"45\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"268\" y=\"267\" width=\"12\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"287\" y=\"262\" width=\"26\" height=\"58\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"315\" y=\"283\" width=\"24\" height=\"37\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"319\" y=\"275\" width=\"14\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"342\" y=\"280\" width=\"17\" height=\"40\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"345\" y=\"272\" width=\"10\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"359\" y=\"257\" width=\"28\" height=\"63\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"390\" y=\"276\" width=\"30\" height=\"44\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"423\" y=\"281\" width=\"26\" height=\"39\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"449\" y=\"251\" width=\"22\" height=\"69\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"472\" y=\"263\" width=\"19\" height=\"57\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"491\" y=\"279\" width=\"15\" height=\"41\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M491 279L506 270L506 279Z\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"508\" y=\"264\" width=\"23\" height=\"56\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"512\" y=\"256\" width=\"13\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"532\" y=\"250\" width=\"14\" height=\"70\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"547\" y=\"258\" width=\"32\" height=\"62\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"553\" y=\"250\" width=\"19\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"582\" y=\"248\" width=\"19\" height=\"72\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"602\" y=\"278\" width=\"20\" height=\"42\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"623\" y=\"258\" width=\"26\" height=\"62\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M636.0 258V244\" stroke=\"#33268f\" stroke-width=\"1\" opacity=\".55\" /><rect x=\"649\" y=\"286\" width=\"17\" height=\"34\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M649 286L666 277L666 286Z\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"669\" y=\"262\" width=\"22\" height=\"58\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"693\" y=\"277\" width=\"30\" height=\"43\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"724\" y=\"258\" width=\"21\" height=\"62\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"745\" y=\"275\" width=\"22\" height=\"45\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"749\" y=\"267\" width=\"13\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"767\" y=\"271\" width=\"16\" height=\"49\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"770\" y=\"263\" width=\"9\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"783\" y=\"270\" width=\"19\" height=\"50\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"803\" y=\"265\" width=\"16\" height=\"55\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M811.0 265V251\" stroke=\"#33268f\" stroke-width=\"1\" opacity=\".55\" /><rect x=\"821\" y=\"251\" width=\"30\" height=\"69\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"851\" y=\"266\" width=\"29\" height=\"54\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"880\" y=\"258\" width=\"16\" height=\"62\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M880 258L896 249L896 258Z\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"897\" y=\"284\" width=\"16\" height=\"36\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M897 284L913 275L913 284Z\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"913\" y=\"238\" width=\"18\" height=\"82\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M913 238L931 229L931 238Z\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"931\" y=\"284\" width=\"29\" height=\"36\" fill=\"#33268f\" opacity=\".55\" /><path d=\"M945.5 284V270\" stroke=\"#33268f\" stroke-width=\"1\" opacity=\".55\" /><rect x=\"960\" y=\"213\" width=\"29\" height=\"107\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"992\" y=\"288\" width=\"32\" height=\"32\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"998\" y=\"280\" width=\"19\" height=\"9\" fill=\"#33268f\" opacity=\".55\" /><rect x=\"6\" y=\"220\" width=\"22\" height=\"100\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M6 220L28 211L28 220Z\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"31\" y=\"214\" width=\"28\" height=\"106\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"36\" y=\"206\" width=\"16\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"59\" y=\"262\" width=\"23\" height=\"58\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"63\" y=\"254\" width=\"13\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"82\" y=\"211\" width=\"29\" height=\"109\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"87\" y=\"203\" width=\"17\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"113\" y=\"248\" width=\"18\" height=\"72\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"133\" y=\"210\" width=\"28\" height=\"110\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M133 210L161 201L161 210Z\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"163\" y=\"218\" width=\"20\" height=\"102\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"184\" y=\"224\" width=\"20\" height=\"96\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"205\" y=\"256\" width=\"18\" height=\"64\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"223\" y=\"238\" width=\"16\" height=\"82\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"226\" y=\"230\" width=\"9\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"242\" y=\"246\" width=\"22\" height=\"74\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M242 246L264 237L264 246Z\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"267\" y=\"216\" width=\"24\" height=\"104\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"293\" y=\"238\" width=\"15\" height=\"82\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M293 238L308 229L308 238Z\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"308\" y=\"222\" width=\"18\" height=\"98\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"311\" y=\"214\" width=\"10\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"328\" y=\"255\" width=\"21\" height=\"65\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"349\" y=\"260\" width=\"28\" height=\"60\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"379\" y=\"248\" width=\"16\" height=\"72\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M387.0 248V234\" stroke=\"url(#ob-bg)\" stroke-width=\"1\" opacity=\"1\" /><rect x=\"396\" y=\"213\" width=\"14\" height=\"107\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"398\" y=\"205\" width=\"8\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"411\" y=\"229\" width=\"22\" height=\"91\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"434\" y=\"202\" width=\"26\" height=\"118\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"463\" y=\"216\" width=\"18\" height=\"104\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"481\" y=\"209\" width=\"26\" height=\"111\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"510\" y=\"205\" width=\"24\" height=\"115\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"534\" y=\"242\" width=\"20\" height=\"78\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"556\" y=\"232\" width=\"31\" height=\"88\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"587\" y=\"144\" width=\"25\" height=\"176\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M599.5 144V130\" stroke=\"url(#ob-bg)\" stroke-width=\"1\" opacity=\"1\" /><rect x=\"615\" y=\"211\" width=\"22\" height=\"109\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"619\" y=\"203\" width=\"13\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"637\" y=\"269\" width=\"27\" height=\"51\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M637 269L664 260L664 269Z\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"665\" y=\"254\" width=\"29\" height=\"66\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"697\" y=\"262\" width=\"29\" height=\"58\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M711.5 262V248\" stroke=\"url(#ob-bg)\" stroke-width=\"1\" opacity=\"1\" /><rect x=\"728\" y=\"252\" width=\"31\" height=\"68\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"761\" y=\"225\" width=\"23\" height=\"95\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"785\" y=\"255\" width=\"23\" height=\"65\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"811\" y=\"221\" width=\"20\" height=\"99\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"834\" y=\"268\" width=\"14\" height=\"52\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M841.0 268V254\" stroke=\"url(#ob-bg)\" stroke-width=\"1\" opacity=\"1\" /><rect x=\"848\" y=\"262\" width=\"29\" height=\"58\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"853\" y=\"254\" width=\"17\" height=\"9\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"880\" y=\"222\" width=\"27\" height=\"98\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M893.5 222V208\" stroke=\"url(#ob-bg)\" stroke-width=\"1\" opacity=\"1\" /><rect x=\"908\" y=\"218\" width=\"24\" height=\"102\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"935\" y=\"182\" width=\"30\" height=\"138\" fill=\"url(#ob-bg)\" opacity=\"1\" /><path d=\"M950.0 182V168\" stroke=\"url(#ob-bg)\" stroke-width=\"1\" opacity=\"1\" /><rect x=\"965\" y=\"257\" width=\"22\" height=\"63\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"987\" y=\"254\" width=\"20\" height=\"66\" fill=\"url(#ob-bg)\" opacity=\"1\" /><rect x=\"470\" y=\"113\" width=\"22\" height=\"207\" fill=\"url(#ob-bg)\" /><rect x=\"473\" y=\"103\" width=\"16\" height=\"11\" fill=\"url(#ob-bg)\" /><path d=\"M481 103V79\" stroke=\"#1a1356\" stroke-width=\"1.4\" /><circle class=\"o-bk\" cx=\"481\" cy=\"79\" r=\"1.8\" fill=\"#ff3b4d\" /><rect x=\"470\" y=\"113\" width=\"22\" height=\"205\" fill=\"url(#ob-wn2)\" opacity=\".5\" /><rect x=\"622\" y=\"128\" width=\"20\" height=\"192\" fill=\"url(#ob-bg)\" /><rect x=\"625\" y=\"118\" width=\"14\" height=\"11\" fill=\"url(#ob-bg)\" /><path d=\"M632 118V94\" stroke=\"#1a1356\" stroke-width=\"1.4\" /><circle class=\"o-bk\" cx=\"632\" cy=\"94\" r=\"1.8\" fill=\"#ff3b4d\" /><rect x=\"622\" y=\"128\" width=\"20\" height=\"190\" fill=\"url(#ob-wn2)\" opacity=\".5\" /><rect x=\"820\" y=\"103\" width=\"24\" height=\"217\" fill=\"url(#ob-bg)\" /><rect x=\"823\" y=\"93\" width=\"18\" height=\"11\" fill=\"url(#ob-bg)\" /><path d=\"M832 93V69\" stroke=\"#1a1356\" stroke-width=\"1.4\" /><circle class=\"o-bk\" cx=\"832\" cy=\"69\" r=\"1.8\" fill=\"#ff3b4d\" /><rect x=\"820\" y=\"103\" width=\"24\" height=\"215\" fill=\"url(#ob-wn2)\" opacity=\".5\" /><rect x=\"930\" y=\"143\" width=\"20\" height=\"177\" fill=\"url(#ob-bg)\" /><rect x=\"933\" y=\"133\" width=\"14\" height=\"11\" fill=\"url(#ob-bg)\" /><path d=\"M940 133V109\" stroke=\"#1a1356\" stroke-width=\"1.4\" /><circle class=\"o-bk\" cx=\"940\" cy=\"109\" r=\"1.8\" fill=\"#ff3b4d\" /><rect x=\"930\" y=\"143\" width=\"20\" height=\"175\" fill=\"url(#ob-wn2)\" opacity=\".5\" /><g stroke=\"#1a1356\" fill=\"none\" stroke-width=\"1.3\"><path d=\"M560 318V153 M567 318V153\" /><path d=\"M560 153L567 165\" /><path d=\"M567 165L560 177\" /><path d=\"M560 177L567 189\" /><path d=\"M567 189L560 201\" /><path d=\"M560 201L567 213\" /><path d=\"M567 213L560 225\" /><path d=\"M560 225L567 237\" /><path d=\"M567 237L560 249\" /><path d=\"M560 249L567 261\" /><path d=\"M567 261L560 273\" /><path d=\"M560 273L567 285\" /><path d=\"M567 285L560 297\" /><path d=\"M560 297L567 309\" /><path d=\"M567 309L560 321\" /><path d=\"M530 153H615 M563 137L530 153M563 137L615 153\" /><path d=\"M608 153V179\" /></g><rect x=\"570\" y=\"228\" width=\"5\" height=\"90\" fill=\"#1a1356\" /><g stroke=\"#1a1356\" stroke-width=\"1.3\" fill=\"none\"><path d=\"M906 260L897 318M906 260L915 318M899 278H913 M898 292H914 M892 270H920 M892 270L897 278\" /></g><g stroke=\"#1a1356\" stroke-width=\"1.3\" fill=\"none\"><path d=\"M976 260L967 318M976 260L985 318M969 278H983 M968 292H984 M962 270H990 M962 270L967 278\" /></g><path d=\"M906 270Q940 280 976 270\" stroke=\"#1a1356\" fill=\"none\" stroke-width=\".8\" /></g></defs>\n<rect width=\"1000\" height=\"318\" fill=\"url(#ob-sk2)\" /><rect width=\"1000\" height=\"318\" fill=\"url(#ob-sun)\" /><circle cx=\"120\" cy=\"40\" r=\"0.9\" fill=\"#fff\" opacity=\".5\" /><circle cx=\"310\" cy=\"90\" r=\"0.7\" fill=\"#fff\" opacity=\".5\" /><circle cx=\"470\" cy=\"30\" r=\"1.0\" fill=\"#fff\" opacity=\".5\" /><circle cx=\"620\" cy=\"70\" r=\"0.8\" fill=\"#fff\" opacity=\".5\" /><circle cx=\"850\" cy=\"38\" r=\"0.9\" fill=\"#fff\" opacity=\".5\" /><circle cx=\"930\" cy=\"110\" r=\"0.7\" fill=\"#fff\" opacity=\".5\" /><circle cx=\"700\" cy=\"22\" r=\"0.8\" fill=\"#fff\" opacity=\".5\" />\n<path d=\"M0 318V308Q80 299 160 309T330 308T520 311T700 306T900 309T1000 305V318Z\" fill=\"#1a1356\" opacity=\".85\" />\n<use href=\"#ob-cy\" /><rect y=\"304\" width=\"1000\" height=\"16\" fill=\"#F6A8CB\" opacity=\".18\" filter=\"url(#ob-bl)\" />\n<rect y=\"318\" width=\"1000\" height=\"102\" fill=\"url(#ob-rv)\" /><ellipse cx=\"760\" cy=\"332\" rx=\"110\" ry=\"1.6\" fill=\"#ffd0ea\" opacity=\".3\" /><ellipse cx=\"730\" cy=\"346\" rx=\"70\" ry=\"1.6\" fill=\"#ffd0ea\" opacity=\".3\" /><ellipse cx=\"800\" cy=\"360\" rx=\"50\" ry=\"1.6\" fill=\"#ffd0ea\" opacity=\".3\" /><ellipse cx=\"750\" cy=\"376\" rx=\"36\" ry=\"1.6\" fill=\"#ffd0ea\" opacity=\".3\" /><ellipse cx=\"780\" cy=\"395\" rx=\"24\" ry=\"1.6\" fill=\"#ffd0ea\" opacity=\".3\" />\n<g clip-path=\"url(#ob-rc)\"><use href=\"#ob-cy\" transform=\"translate(0,636) scale(1,-1)\" opacity=\".2\" filter=\"url(#ob-bl)\" /><use href=\"#ob-br\" transform=\"translate(0,636) scale(1,-1)\" opacity=\".28\" filter=\"url(#ob-bl)\" /></g>\n<use href=\"#ob-br\" />\n<g fill=\"#ffe2b0\" filter=\"url(#ob-gl)\"><circle cx=\"8\" cy=\"258\" r=\"1.4\" /><circle cx=\"30\" cy=\"258\" r=\"1.4\" /><circle cx=\"52\" cy=\"258\" r=\"1.4\" /><circle cx=\"74\" cy=\"258\" r=\"1.4\" /><circle cx=\"96\" cy=\"258\" r=\"1.4\" /><circle cx=\"118\" cy=\"258\" r=\"1.4\" /><circle cx=\"140\" cy=\"258\" r=\"1.4\" /><circle cx=\"162\" cy=\"258\" r=\"1.4\" /><circle cx=\"184\" cy=\"258\" r=\"1.4\" /><circle cx=\"206\" cy=\"258\" r=\"1.4\" /><circle cx=\"228\" cy=\"258\" r=\"1.4\" /><circle cx=\"250\" cy=\"258\" r=\"1.4\" /><circle cx=\"272\" cy=\"258\" r=\"1.4\" /><circle cx=\"294\" cy=\"258\" r=\"1.4\" /><circle cx=\"316\" cy=\"258\" r=\"1.4\" /><circle cx=\"338\" cy=\"258\" r=\"1.4\" /><circle cx=\"360\" cy=\"258\" r=\"1.4\" /><circle cx=\"382\" cy=\"258\" r=\"1.4\" /><circle cx=\"404\" cy=\"258\" r=\"1.4\" /><circle cx=\"426\" cy=\"258\" r=\"1.4\" /><circle cx=\"448\" cy=\"258\" r=\"1.4\" /><circle cx=\"470\" cy=\"258\" r=\"1.4\" /><circle cx=\"492\" cy=\"258\" r=\"1.4\" /><circle cx=\"514\" cy=\"258\" r=\"1.4\" /><circle cx=\"536\" cy=\"258\" r=\"1.4\" /><circle cx=\"558\" cy=\"258\" r=\"1.4\" /><circle cx=\"580\" cy=\"258\" r=\"1.4\" /><circle cx=\"602\" cy=\"258\" r=\"1.4\" /><circle cx=\"624\" cy=\"258\" r=\"1.4\" /><circle cx=\"646\" cy=\"258\" r=\"1.4\" /><circle cx=\"668\" cy=\"258\" r=\"1.4\" /><circle cx=\"690\" cy=\"258\" r=\"1.4\" /><circle cx=\"712\" cy=\"258\" r=\"1.4\" /><circle cx=\"734\" cy=\"258\" r=\"1.4\" /><circle cx=\"756\" cy=\"258\" r=\"1.4\" /><circle cx=\"778\" cy=\"258\" r=\"1.4\" /><circle cx=\"800\" cy=\"258\" r=\"1.4\" /><circle cx=\"822\" cy=\"258\" r=\"1.4\" /><circle cx=\"844\" cy=\"258\" r=\"1.4\" /><circle cx=\"866\" cy=\"258\" r=\"1.4\" /><circle cx=\"888\" cy=\"258\" r=\"1.4\" /><circle cx=\"910\" cy=\"258\" r=\"1.4\" /><circle cx=\"932\" cy=\"258\" r=\"1.4\" /><circle cx=\"954\" cy=\"258\" r=\"1.4\" /><circle cx=\"976\" cy=\"258\" r=\"1.4\" /><circle cx=\"998\" cy=\"258\" r=\"1.4\" /></g><g fill=\"#ffe9c4\"><circle cx=\"8\" cy=\"258\" r=\"1.4\" /><circle cx=\"30\" cy=\"258\" r=\"1.4\" /><circle cx=\"52\" cy=\"258\" r=\"1.4\" /><circle cx=\"74\" cy=\"258\" r=\"1.4\" /><circle cx=\"96\" cy=\"258\" r=\"1.4\" /><circle cx=\"118\" cy=\"258\" r=\"1.4\" /><circle cx=\"140\" cy=\"258\" r=\"1.4\" /><circle cx=\"162\" cy=\"258\" r=\"1.4\" /><circle cx=\"184\" cy=\"258\" r=\"1.4\" /><circle cx=\"206\" cy=\"258\" r=\"1.4\" /><circle cx=\"228\" cy=\"258\" r=\"1.4\" /><circle cx=\"250\" cy=\"258\" r=\"1.4\" /><circle cx=\"272\" cy=\"258\" r=\"1.4\" /><circle cx=\"294\" cy=\"258\" r=\"1.4\" /><circle cx=\"316\" cy=\"258\" r=\"1.4\" /><circle cx=\"338\" cy=\"258\" r=\"1.4\" /><circle cx=\"360\" cy=\"258\" r=\"1.4\" /><circle cx=\"382\" cy=\"258\" r=\"1.4\" /><circle cx=\"404\" cy=\"258\" r=\"1.4\" /><circle cx=\"426\" cy=\"258\" r=\"1.4\" /><circle cx=\"448\" cy=\"258\" r=\"1.4\" /><circle cx=\"470\" cy=\"258\" r=\"1.4\" /><circle cx=\"492\" cy=\"258\" r=\"1.4\" /><circle cx=\"514\" cy=\"258\" r=\"1.4\" /><circle cx=\"536\" cy=\"258\" r=\"1.4\" /><circle cx=\"558\" cy=\"258\" r=\"1.4\" /><circle cx=\"580\" cy=\"258\" r=\"1.4\" /><circle cx=\"602\" cy=\"258\" r=\"1.4\" /><circle cx=\"624\" cy=\"258\" r=\"1.4\" /><circle cx=\"646\" cy=\"258\" r=\"1.4\" /><circle cx=\"668\" cy=\"258\" r=\"1.4\" /><circle cx=\"690\" cy=\"258\" r=\"1.4\" /><circle cx=\"712\" cy=\"258\" r=\"1.4\" /><circle cx=\"734\" cy=\"258\" r=\"1.4\" /><circle cx=\"756\" cy=\"258\" r=\"1.4\" /><circle cx=\"778\" cy=\"258\" r=\"1.4\" /><circle cx=\"800\" cy=\"258\" r=\"1.4\" /><circle cx=\"822\" cy=\"258\" r=\"1.4\" /><circle cx=\"844\" cy=\"258\" r=\"1.4\" /><circle cx=\"866\" cy=\"258\" r=\"1.4\" /><circle cx=\"888\" cy=\"258\" r=\"1.4\" /><circle cx=\"910\" cy=\"258\" r=\"1.4\" /><circle cx=\"932\" cy=\"258\" r=\"1.4\" /><circle cx=\"954\" cy=\"258\" r=\"1.4\" /><circle cx=\"976\" cy=\"258\" r=\"1.4\" /><circle cx=\"998\" cy=\"258\" r=\"1.4\" /></g>\n<g class=\"o-veh\"><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-0s\"><g transform=\"translate(-80,264)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/><image href=\"data:image/webp;base64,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\" x=\"0\" y=\"-7.7\" width=\"22\" height=\"7.7\"/></g></g><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-4s\"><g transform=\"translate(-80,264)\"><path d=\"M42.9 -3.4L69.4 -5.8V0Z\" fill=\"url(#ob-hb)\"/><image href=\"data:image/webp;base64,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\" x=\"0\" y=\"-15\" width=\"43.4\" height=\"15.5\"/></g></g><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-26s\"><g transform=\"translate(-80,264)\"><path d=\"M44.67 -3.4L71.17 -5.8V0Z\" fill=\"url(#ob-hb)\"/><image href=\"data:image/webp;base64,UklGRg4xAABXRUJQVlA4WAoAAAAQAAAAVQEAaQAAQUxQSGocAAABDMZtGzkS+y97w+V7R8QEdG+3LV/nV3Un9xpPa5W0JHQq2tVd7eH/f8itNbNxuhvemLV7c2ozpzaepg5qKyhubdvuvbVt23abxlnNeoOd3/yeZ/b3+84mJ7d/RwQkSHLjNkCiW85iF4DEXPLbVyBJlmzbtsWf1OQxMUwA7+m5HmWiMQaCiKAFQJKltvGDYAlQd3XP7gJykm9Gylk3ubePn39AUGBwaEhYRFhEdHTFChWrVK5cvXrtWjVj6tSuW7dhw/pNGjVs1qhx8xbtWrWKbdUmtkPX9h27tu/SpX3Xbn16devXo0ff/oP7xQ3qM2BgYsKg4YMHJ8UNjR81atiYhIRR46YMnzA2aVLC6DFTpo5KHj1uUsqM8TMnTJ4+a86UeVPSUifMSFs8fW5a8qx5S1OXpM2ZkzJn/oqZy2bPW7B62aKVc1bMWThv15tfGdnfc0xaTp+em56R9frr6/tPXn64cfbafw8dvXB0z8HjJ7fv37Z286LFyzYunbd4zYo5i1NTkpOTp6eOGzdF3D5m3JgRaSumjhw7LGFY/LDEoQMGDhicEB8fnzAkbkDPngMGtBl//j8te/ar27xrtwn9K1St4BteNSIk2EPuWY5lpJ2VOclYpjTcqcr8W59+qvLUxmylPjOP+5WtyTepcgw5WZzKxOUaVTk6rdmgNGny9Lk5Go1ZrTLk5ms4s0qjz9Wos5UqvTaPy8tTawxKjTZXpdZzSp1Sqc1VqjhtPqcUwehVnEbJKdUanU6t14iaGDgDp9MbTXqzwWQymMxWs9VisRYUFhQVFhUVFdt4HiEk4LLkAo8xLraZLUYxUk6tVqo5jUatUebm/P6dk/MtGxu/ZmR9+Jqeoc1+++H9q/efP358//zFi1cPb969ffv0haNrF66cPqBVdX9nQCwZW8JT3dpfEPD/rwtYENcoR6QLxHZxgedpHIKUI8ohoCS0Mssfj2xiuhl1GmX662uHlvaoFepBaSbWi4x1TFanlm9EvEKpOs0vIhAQSAgQxBcAjisjXuq5YQcKcUTHT6uNHHeCRRqag1RT4Oy1Vlxg4PI/HZ/bt5KvC9SNJNsRW+M4LyD8x3JqAyWryCYAAANIqEqjl8pMtA6nMlG7IjJbocWQ+e7mofHt/4r0kjkw91/OY2RnDSJLoFuCFBqAOoheEgFIIglUAjzYZKgooH4DBQd3Iuj16GhIIAIgG8kKsAsKzREENH4gaDAwAaROijvsaFKAL2dDWFTWVlRYyP18eWnfwo61w8BtrT/aPynxAOmAUCXooXgEOMWgHA5nNqkYlAcwQpBmAeIRppYKS4DzBM4OGiogMZRiFIlQFtBR0rLQUKBQYXKlWRJgKaBuxPMIUxCKVJB5LykSBFB+UBAoLDB7JHHRLwdRC2OHspUyCLsjkGhBpJmGD6DDFGAaAAIk+BHAbBccKHGaZQiplMyCRF3DeQloDvZ63sbzIhjAZM2e27fVhFtG8MZVCZRG+tYC/PA7kgpftbLQ5W/AHo0YrlUa2RrFgvqedwM6JNpS8eG2D6XUwwEmn10AdbO5jPbKykZGeQuKemtEO9pv+dca39xiUfLOJaNtwpk9TiLyWG9mGOXg/WLoaOHVFTDv9IGYR58212OygdyVH4gh4/Sw3gZ+9VGBgDIG96MarMrJ1yGd/+fyMNJ0ruiyRF4TTrDon0IpBkigiTaPBTYBDIrLGqzlAnIPO6fuwsVIXOTrl/6aa9TQSTtguro9DtT/XepNh/crO2bdjfiqel5RDJmOhjKXf8jY2tcFJHHRwe8VKb6U/cuVdADMgHgFAoBVKojz12cQhEhh8UcF6YSIhpRd4RWsxwMgePwG9lBgZk7JlLn0ycEIvmCYl7NZiyAjXL+Qo6dSEqCAaASr/0E+G5vjf9U1FSFmbXVAVh4krc8fJ47NPzmeJzG9URa4D9G8riqX/y6MS9m2zYv+ZCLmci6Wnghuajais3YcSF4PMArR0j6uCJtQRuxszggILDZiD/1YApG1Sh3d7QdGEtfFbXrBBeOHcSBRCToZvQhHAltRN/yLyB9PY1K7faFqRcd8Y5UhK7e9P5H7liUEHWgik8/4+xelFbErzSRzOhr9WmrcyyhmyvPQy4sdB9K7KIm669l8XIypRZOhg66UCLSN/YqPdeKs6rNiyKCs5v3vlRcTslNQvNhmNpFy63I9P8H1/hGtfehFLi/e+uN1C6WsDNjVVbeEmJ7nG3HVqYcjES1cu4S5xx7UL4GDNcdD/1XHW5ymYsub/S+UyFve3kr70Q0XHBGBsuZAk5eN7vG8WrJ2DCBqZZOH60KjXzwvYBiWibyC8T4yYWe3Yql7mOtY9gvDr3WOvEgZHoQu2beZ2tBeJs3jK0pv4yfLjzu2irPOey2ADIt06sTEa6EFLNPaEPbXs4FNbZ98crB5clZvZ2lEOnb3cNRnQgqbMx894LTk2VgS5PexJxcsyTeeNi0rSNl58YV91j4Lyx5JrjHQqsHc3wwR1gX2wdFnHjxvrUqOpxO8LySNVgCGoKP1Y1QPR0Cez0Pep2Imv5NhF0r8fqWTE9d4pUROqKDyVNtVvRpD5sE2yS5qoGFRVu4yo6JfJe736qGstcXZlkwzOW62VONX4F36NVFdPH1uOVYn7PPQ4/ZRsvpAmw9S7Uh3d5coBxrM5LyFnbU6mVqgj2nkVaen4kQm9BTKfhCYngB3i2Pq1Mlw8KMcGn3UvkNTfQfaSOsYkGM6UuOaYoGhKXoA4fmRzUZzkJAXep8DJ5rM4FcPVzf7+jyQNhOY0VLGwDaS641F0pwm6yBdvgiM6uPYhZlc0+LugCoRqNrcUPiCEqN96jIfh1vyAhqYCwbyFLEWnCqNK9OiwJJzapjnkIYXabLkQow+BW//2xQSEtT0xgS8FkH2w9qoAG7Y9ebkP/ELLGii9GXeYDMgoo2I68BC32Q2PDuETNopOR81YZmQrYUYyDxje5iCeN5Uk08kYrnkcL1/DWV30HBy1OhK7QjfNrgV0ehbq1314nf10nYL7BPv02vzorX4gnm8Acvy3vWBFqpmETmXWzYZMYK9PW9eZIG4m/XVEvnAOvso8dFj09z84EJ5D3+qfihj7P9qg7jS5CON8IerCT6r9z7y1TRtRjG/E3PU3W7Wca68/VqFwD98LnzkXge3VoyH2/vWCvEbrx7uV25UWfjXgBC5BChiv5A0+Up8JJ4+D9PYK5YHJy1qwYCJeHXJsFO5SopSFvixthDOBEEPI+5R52qPpUa/q7hokqxbInIA9JC1F59aiQCRS/26MO1Jr5sZOwdaT417+jNhgXn4djrdl0cel2Mp/F5SG1xZYjRVulEO1W1FIYo19MK5BDFtbyH7z3TiSvn5tfSwjrpN8R6doNHGqsz50QxvOqz1y+kgrGwg5qkAe3XmCEmKVic2dKGQzgH4ztLyCgqIgWGq3abxZ0BXntxk1oam1U+PjUIw/SqcuUgLa0zijuS+yO83oj+wk7k/VGrarJ4wCOqK5LIJH6bhHDhbTbGfu8BBaYTz8Kq8bMl9njV+MDgbMrfMk44VymaO4ThtVEplYglRAe7/1jZRI5/veyoGYyJd7sv9LpgAeRa9G4iZYh1+aSRKdimECTlFQoXpeICh9F5XdqyzknkrHOhUmZmmXunwx4cdxBP86yzUy6ZVCo2ORAaFLkj/fwx5Xa6OkB6OYbYftkd65L4p2zrsqakAPoZoAdoZjOh9Ja6xr0N7/qW17l7Vkn+4WoXZAk8TrgMpNOKKW7empzN1X9crJlMpE6BUai49noZeg1NFUhgeXpgR1E3HIIbRg238Vi7r3NRWtyWvMwtIAIpAQZWJXuvXW1z0dnbZkEH3+n3u8hbaSkQFk/3pI43rrQAk5eld3+BUknkVkceCGJwD1hoEBOsbtaMdwoz3XlABBb48rf9tLwTCYz2t6qTzQfbaBcd7YWv/Wk3fAoRTYACzKM7KWfxhXzCYGs8wkmzSdPGF5SjdOh61mEcokGEj2H6KUrNaVLB2Zq5VATykZJn91i4kaLLd3adpoviX7wpcjwskN5Gl7jIqGyO4zv/IXxciwDzZm6eCF2iYBuUI5trHBie967zWC1uLQKzxN5qH7Nedy6bhY4vPLl6gaBDJxm0jsRkK5fFwkyUw9s/XV1KsIFc3Sd6X2/0v97StnknyywDJPeGcI3tUQSnTncZNj2F/jYnwSHFeVgRqhH7n82oGhtIoLgG/zSMMFGANapASZYcQwQGBvsAeiX8lXGynsXSPiaUvxOzUcqSWnl1BI1pZX5Huq4sBxX6VSXatyvfQp3hRGZwGLdzVCFTxJeKWdyyrGYm64+ARBKTUWeShf+ikq2hCWm1jzO0Mgh4HofI5HtpHapw8qGUIr+/kbwss9UW6d+l+RpR+BF0KPQkCgeAUFpOhjnvwoRMsYq9dbPKLkhWpftYZuL+YwIvJffjU3WMi6ztuP6MBEDQSEjFf07mIxcFlOg/PeEz9G9OeJZJYuQYXKo/yfOgeFo4n1gyqWCbuawgjA30IbJSbXE7wwRCpnbPIMsjkkfkGVkvMS/7uBmlvarQm5nQJHzWnxA5y5EAIpok8YB26qp4tEE9zoHSGjdUO8dqJXNmQ+YnT97gpvnxfQdlMXzGY8LBxKGR32jHY88MRkmLVTSoy9uVqpg89d295vFAQJH56vbjdO4TDOrJSilADLIEXV7JrFuUFBTzl+KCsmN/LeCoMCYSUUSpHW3GwrAZ9ZwhN2hqXCcP0UWMERHHSFPWKsrOIQp9b/C/uXmAetwXTQ/i+iEfSfUhp7ZmBY43mv+zTdQ5dhHz9OeoYE0H11M4wgzQYAehERRpUegmIeJn7gvNRjJElLVbwIeMImNJN8idEXwNhgDdFCUB9eCUw0B4y6DkMQBdpu0SvMlFJ9DJyFzu7A156dRiNEXh7gVAQ1UmF+/9UIsXK4+k9uz5Unn20Bq3jWGl6bIRdj7TiNl0oOPTi4alP7fMWgI+L/U8NUmXgK2OjIJdKiS0+jJx1mth3EdkZ/uo2dZh4P97rGuDqyyQ7CBNI8jhJjYDse2B11YP6rHg8knqS7HPbfjkx8NRpOpfJk9lVPHHXsww5VkfN+ta3Z4crQwTNWZc+Fm5dfMV48bI7Fv53uiDATPYmDgsSdS0IUPOdaTpdq4LBPV82mRnbqT5+n9eBtKyFxOKV4mM7bjzEQO5jZxjgdPq4O6ZKts8kz6aoR64HPm+kvvxy0iU/L33NfbEqkmsHUynlpxK7FVzdHBLRaew3NiG08F9VWabhLK41we0ziMAk+aQTQRkCrJQhHnFIYA92uXDsEF7iP6oI1CIfI+Sd+TWfB8DOSrY3bD19wDBn1Z76RplEfD9KhAOuQoXMGCQiuL1UfpFF5Jpgr4KOg62dRCYv0xBlAvTeabacAAVFxVzOY2BEwtLb/sYIQBsuf0wwurVl/KD1UIMG8Z3sngeYXB9yUW+PwQgQ7VKvEQ372HHz8RbW2LdxalAWvVYuBFMYlC8hza9iI/ZiI/APA41iE5yk/fiGISc0UBE56NZAeH6U0sMegVZKVfCoxQnshKTvhPstkNUGiW8A7pgNYfBSvNhj6H4xkZLF0zTUKuIlkZmHtcCyKY5G2YJ2A520H4ZZKNFFRxcsYkqrUxOs7YbBh1PUav6BEdgtddOLgslbgzk5hV7FoFCIkepXD72dQY0XBQylgErbIhWVB3JxIeoXA2fc1Qvaof3FLA/P6NSWykX20GUQlSMy9qr4sIUfBimHlyl8qzv3MQmS+Km/RKWxfLreUJXCLvvVrHyFsuZNS3TOmageEZD0r2jFs/RIw6bIm88JPFJsghM7rP5PM72XWuvj48DWTzQfTmYX6n6FwEBsl3RD+Qi43/7AwEmbxK6xswKiCU/ZavIDsVvvwQPW+WC6aTMXY1hjiNgNDRHMFBRLK/F1OtTjPaBRAwucZ4/YvJbCHgV84H8KIaKMHv/tMvrxMsunli5wYlsbXewkumqB7p6+N3vt19M1Eo9FD4wrhNjSJDLXsJX2HWD4T1ai8ogghCXr6CXGU3VFqZXYhbPhBSDGZDRR44M0CcyKlq6Hf+njLZsJ6OFUajHf4yLz9Ax8VROqZsMTIb3uMgm+jX30AcWPUBafcK4V3zcise0tAzkmT+tyahu6jrBb6zUvrLa0XWPEa9wdCggkoReIqWmtupNlFo9UX6AdNFL+hbxINc0PsCSShy2bI8+8/fUEKcLcM/PFqs+oS/EnpfW9aS9OSFXO7jyRwbEBHJ8fuMybyRpsR4yUoUpfysYQP/gg33nSU54LqfpZ7UYeX5SqReiX2uovoRHtUX5dIKdzSHl+RnNoOeB9XxWwnd9InKZDErdq+GWyv44+jyYHdunHiH/RjFX3xkL8n44R6t/DoOMCzN7fjEgpCKVHdku/nKREOYyEBpCL9F0BEaBl+IrVJI/oHp7KOwuQ72W0DhMaBRN2UepENmGVgHuI+Oq1U8WbEyNImY22I7DI/hWu3glA6SWgvKnzq6yxyAPldR6x+fdpGlGM3IFcyx2tPbD4rPTh3AfjVWXld6E1auRVRXwEfj2LH5cMZyyVJwWEQeYvLG80ejwAptiLXlJ8DdtiPmuOKV/GPWbSo8WISseOEvSBAk41epTpy1h9Wb94vkspOkf+WjLXhwKiqWL8hpCnd7R0GWdCEKE0sgSx6eDwG0NO0yRWbwwvVyup85jVRFqsERAEtAh9NcY9URSpYaM4CIwRHKqHdQSwNo4FQQiROn/BU1jn65rVGKrXgfvhoB1rpaLoo7PoBGFKqWQeNNd6oYTEFADXgIFAIzm6IdSFB94X6KKDNRIHYgzDH9YEL7e3fVp7J3hkuULgPW138Dmzo1jqPCkWX1XGuX1DdD8Awu4dB0kU9mhyhUEezVgFqWOKpOlehIIQvS0xK/PaWXNxuZgwDqXgUTyLiljGY7ATob1vLe3hwAZ0kEDXXs/rdOkj5S50WFzl2f2axGiexLcKGP3VCD/oDPnSxcMK8EPoIQL5EIN6KZYGzzd5+T7p4xAZ3T11h0UQhFvFn6bW9DTV4BFAWRPnLP0/huJs87DfOEI27JhEvq+uFOCN993zfy+eD+ELaORai4NkSDTgnbYVIl+5zTgFDl4VFuhkW7mser+EK2ADi+kiWYoq2zGyjNcA5E/+fyQMTVZOYG0nj6rAsOIP3VNhRJMh1zC4YhbHz7ztj2AW7andjfQ/0eKgccM0O/0wz0hG9e+Xu4rECR2HWR5i3FaVbMS8eAy+I2hkElJxphbmb0XV4G2DflXlkBVoflYXFFaKCUm/KbU6TNaWrFRWnmHcRme2NuGzLyZXo6v9XNgNWMmo3AwTfQ6Mm/eF+l9W9QsP52syzysJMHcsOfLsVbtq6+qnGM4tHE0Am1oCeti2eduPAy0NTO9jMo+cWcZrFyDPQzOB95hh9uF72KT52NQKH+ZvqPpBmvii0eXUhTyUrvQKf4z0uU8WFwLJapFEcaX1cxos43sc8wgCC22/GjS0rVhRS5+R1hNL1mXzZYC5BmWll4Bzj9aO3wrLDYiMXIfl8QGDAjgoio0fdDldi3LtMoz7yHQsLvz37rlAyCEMrquHKkGSc1kIXgjWfJQ3Vr7y+H2OANdoFdAeX8+MAMLuU1FyzQxF4L8kbWv/TXryHrdIGNTzDcFzIQF8KN5Mnj+z6aYkZn7ICFlgKElFu1PFgHO+VOi+5AUPFHEqWYQ3OmJ5UimKA6g+zLqzov/zs3PkyMM3M2jMYLk48E0gMKd5wQhrhLhae4aICNysf+LozyHoPvlE6l4RIL7898XiQVmtjHu0SqhG129Pjajnv7j6BtbsHL/y0gsVBQ7x4lQQEE+cJ0jekEapAEEkVlkc2alHkmLi1XKExc5IA03iDxbxm10sWTTTcZ3/9iVL/JURdM8g3D04SgxxwUCP1nPx9A6s23fC5kcqm+Qc+Ec7MK4UougqsNaF9b7g0FxnqPRlKmLivoSYPpWbENx9mc7qxAAXh6eFlvOnD0AsKhAKLGgsaz/OycXdr2br+H1ff73PMBtUmT+URWYzSWFq/4xh8fWIxiz7jHX7sA8bWEzVA0KcS+sbHqoaQMKb7hLo/w4CEHwQVjOgKsDiVTlLABZog3dRp3oGB/tVrFuzQlhwjSYxjbqlvPlllJB2GQDppjfEFNbTeH1S71QS8+g4un/6D6P+mf/V6Yd5hwxT7JEqvUAZR5xlHXgMt3zPv1GcWgffZuJsmcP98M0/0XVEq778GfnkgqP//PT+5KX8R8h/iSvfsPlN6GVr+QNu5+c4tNnE7TwiJ44dSjwqmjiPlTEBB//9xnbTkojtuxmg/3qb8s8NScDuD/2Hsfe+f5KZ/14UaOPzLXJJOZ4nhALcZhdO1O35opTc/4Bo5BQLgSKTKM/oVw8WxSIoEaAPKZYkCojy0ndkMSJcqM9P//hLmfX19aMrt18/uXnuyM4txw7ty4M+QHJUnpctFZUoQqsB8ab8X59f3Drzvx0rZ01MSureqsRm7+72ySHekc3n9B7f4spXx/5xt9lDKDJrs5UWozLj29tnH35+enH/+rljF29ePHFwx5oNe3dtWD5n6siJs5PHxPfv1GlgXNfYlo3rNmreuF7tauUr16pWMTLE3zc02KdPNqZuUumyYFW1jEHtXoz4xJZdW4/tPXn5xINbd988unps94ZFySOH9IptVKdShX/XiA5UuLm6ODuTT9kv8RboC4zJJYOm1fKaC8QdHUMJ6SJG3y9fuXD8xr0r1188fvL+7YsPX9+9+/XjU3r2r3R1fqbGqLUWmXTKzB+fPmb8/vr++f2b1588uX313NE9m/ecPLB1zcKUiTOXzZ40ckjfzj2HxHVv36pRTNM2TevWqBQeGFUlKthP7uLu6+3hTPJVYh+QgxGCinwejkdBbd3ku0fQDPSVy+VecoWXwtvLy9tL7unh7upCiAfFycpEdxLBOMlK+I4b3D0U/4qoXKdp2557dFA9zELieaAUnJr5mQ7A2ddtrdxdWEbh7SqPDAytXT2qbvM6MR1im3Tu17FzwsCeieMSp6eNHz6wR/sWzbt3bdOkTqXwsJq1okP9PJ0YV283lvmHnaWcunOVdfiIMQ+lpz55lzOOeIzxwVrOrIyCDrw7AXELURH0vXCpUeDW5+SjZ58y1OZiDNzRgOXAzRviQlnHCBd/39WYKWNOMstKe+nBrrWX+J4AdQ338VFlpZAJR9rLGbYMEeb01w4OGtk7cpPLo4RD7Zpq1G/X1gMT1Z5uMsDtMBhIBjoXHdGprLnfiE/2CkBo4gM2xNuP53Y1ksvKWsiusUufGYsF4lsRUHvO/58Iqw5hB/DoH5o3e+IrkUPGP4y7Vkx+KmB61/wfV+goREDi700o78mUqa301SZyxP7vJqsNHl1wHv7+tx93lk08+T3H8O+3Q9Xf/vqXrUlVqWH4H8g9Itovef3v7/1n1pnpMQrXssnYj5OaiSvPvMk1WIsFSKhCi0Gb+fDi+mExHmK61eyZsuv25wylwWIqRgUGjsv99vHVvZ0zE5v4UL2X+VO5Irxl6umfCOMfa2YuWLtUvE3btXnv0U27j2yZ1S5U7sowsrIYr8oti+4wZcWek9evX71z5+alU6cPrl2QMvrvABcQYEC9DkOnzU5btnru1HHj4lrVqxIMIf+zuYd/WHSFCiFyD095OS+5p0Ku8ConV3i6/bPnMlZQOCB+FAAA0FgAnQEqVgFqAD5hMJJHJCMhoSC1XoiADAlnbO2x/KXL2OWxM1YYFsC59PMc7Y2JvKIne39lpU9x2xWvhX5Wfe/ud7FWU/tF1OPmv4r/k/33018BflNqI+1/9z/ZvqA+jSFjzu7q+oX7r/deL/7SewH+tHHxenewN+ffR++q/Tl9Yewf/PP7bvoBhn8n6ZwMx8zLml/KGSZSZu3p0G2rQ6WdgEkeDDwPvrAGDHTowXx+Xjcl7W9mH5m+Nq9wmi5+iRkAGzXMKVg3o39ZDhe63TvFgjfv74uXQWtSc217jenWdNAumpsJy2+shtjfXnDvrgOFrPLz7LGs5pXNgfr7SYgXuApgZJ1h0xOupAz6oh1PkV+MzPru9ccEPyioD0fJ99tQtY2lowDhP1W6clnmiMDVvr5KJeTlIH+oH2gonTF1UaKsNGGsUegoSxuAVdAEJ/kSsRVkL8Rso8LatY90bNND6mOphGo8N0F+oZxqgAyzjandUrGnu1ZSUO8tP29vIIrWNBrtGJqIUpLOdOeq2hEH9BWrviYYN4+0LLOJb72INSwKUklWq3J2hLk34AU8TaqXbI7KmVmroLLWYofb8LilJNBK9eiGgfeEpCYPsahlAs27Ez0DO0HWFa1/N+fbPTbfW7RfxWxmCmvGbqlTGVvS12XTFGjylLnVXfix3CvCruV9+OOx7AxsAwHFfeucY85VZ4k7dIynYKSX5xem/zMsOHPBbN308UrFOBj93QHcijvDm5LB3TrT7A/xlepBJKbQuAy/VIW749s3T+8yLSRsPVYVEeDw+ytMzygxoIWI6f1Xsu1uf9vism0wSe0nhT+pw7OE+5oFwjcG2IsDsYKTuxMah9gvShVnxg820Dq8FVS+gp5JdmFx3qCBZH2W/0MOR1i+6bg+K3zxapLHnTMIzi2C4MQpVqnvylamsyiLy0dUw/C7CfGyGkOfeIAA/v858v/bYZv26mjyZIRv9iCfMIDDYj/4WnIjN/vmacTmOb6tqcZdRt6Q1CXRmlpmBjvXpfaBmEKNQtHRewrcam3uJDoXa6C+6eEzo4Oj2uIEtCw5S70+Wi9Ebhe7XECKCwTNHmMU1D2I/WD2Vo9DMXzSUfJQidgSruCXGQebvFoRlAmO36Ftj+gm2zi7NNYEtQk+wA+7kLwgwsK9Cjd1iWDPmulwn+ojFJFneWWnxlhFh6Or3zzwlpSQbiFihyvT79obhi2rjsY1f1/q8LeKGjWXDK9TsAfBavi+3vhkK9j+05kh6opSRspT08Lb21Pm29frHLSy2BI9Yl/0F2/0qD0yOAQRKfeg/4oyAabnzCVXBj9WxZ/dfRuH/h8mFTqZKGkFqHCHw4KdcD9AVw13h+E7LvT43aEY2i0/NKLviNTEDJw/1CwyhX/aXTUD0zC2D/YqvPrPG1QckUf9J4VxwsTdduKRSG5jh13xpMLMMYLnYvX8CvyHVmSca6LxVBoHWy/kITM5meuDvByX58195cqKntp5vMssS9hJKpiXZfXm38W/z91NzCk0PqZAETwOnIt7385LBCkY3Tcy530/ccD//9IGupRYbw0utF7jSN5b9ZN1zOzL/83wReJ/zUp3h8movqJNsPAGRmi8nCPD8ek/ScDPMxyhJ2uQxKDN5tK+6v0kE1c/9TzfwogEIJLWTgzwt+ranbeswahrgfxW5cfsxcqI0E74zR5On++9jvh2ICCtdA36YafuLBt6SNZdH3mxIN3ErDB9h51CyP487jsP5L+hToaWS/yBIqJIXafpAmLF1sZBBZrKCX8eITOGXa10Dox2Ovf5xMCZXMeTOPZ4rEAmsS8tkV1+T7FK6EMdmF5jG5LEgeX9pQaU8pv05FPBZ/HNEXG/EPSAWLpxiJL1T299i8abdnuYYVTlF84yI5C2T+NUPcCXyH2e24lomVAcB7SinsOWwbqKmV1v1YOTL0qgqVM+dCwJOR0Fnu2I9R82BgzFvkKlw1rbYmXjLA+JcNeioMJWGnPwHFtZ2mhB5Hmg4vcpdzZao8V9/YNn+tyDMTv1Sexbh8O0SAOSEXiO+G3hwCBG0T0VwZoQdNwYqepEw/8cix1UEPVWjWLzupCmO9vNOFwPF6GHSBlUcByCF4wXjDzx8vkSPWFX8g3WyHy9+YAwy5COF4icPKs4iQe/MIFxsyzsUEFUYwwilwq/Sq47575QaJDSCvIOUUvtC9A0+yFDHE7q1t/BBd6fWafk7p3e10LDdAJtHywrVux364+JI5NMTlVdqBLM5pmrzfRfzkd+c26/KelryeUEl1e9FLJmf3Rg4gM85iOo0DledsWSCPl836T8yyt+xfgyeQAO3QlxLAzbLgT0VsMji5T8MofBJGYp2Ykl7XzWx06VrRskllfIbSlY178y+Ykkt3jIaLcKYkFVi2AFE6WWRlHfZV9ohkpRSGuUVAaZkkdZrJI2qXpLEvCkSNU1VS2jFn6l32G4Qnx35/yVGM+Bj4/QqEPTwi91nUdAQ+s0Pq9IHxkHp2YHRee7KlsOqoJqAiArR/pP9P0X03qDXc/dFaR2wa+9Ealob8ASvY2p3WYQdPlSjIhGFN24LLAqWpjLuVNoCDK+uNDTG2lcMikTQhRTxmLdR5IWeabUf7JUN5x5pshC6yCbdSqiIapeT4s37cwSh+H8PEvngkBSEzQqvDESbxw+h4troaQt1snrjxt96ZDTug7BPrMACtO2Ld4WIae1xYZ8yZEub+GfOZw+5lhnNzRSH9sN+P5WTwPSqNsR2W0Vqb3OJErk5vQzCdQV0r+u9FDNeAP5I6ccDmFlvFdMpYkDoSPNT/ykkljffmuc193YuC1y+r95IBFhevhhkrEY9ba4EL5zTcAa/cMMilqBbolhBeIB3yEhPVcItsPwhUFr8KkSD2oOofc/qtVy68jbhPmWfs53kzftqetjolaMUC4kuTOWZXAtQilf31D6EItHV7B0PlY6KVjFmAObZfE3SRcQX+P9XwfG8WI/pNHjun8HlVhPuGWfxl98iEnZJfc43CpG5NWWV+eiz2bgOpc1hu/3Zp4yptP9GhYiR16ubW33aAdumMSQvgI6SS1ErWEEccEK/DXab42yL3Ikjy1pIq3tn1z6gDX+kaERxbEaYEJn+Hqy4Af4d6iJ3Hr0aPTRO/92mPlYaanIdroqYgnStAllUJif353G7ZwSfqkIjiOzlwYURxUFOkZ8fy86bi7X27QfgVsrvF5SUuplROyHGLSysXAgLyvAC51IhKiHhHqzDfFpft/aI4GVBET6Z1Yh/OHkbRO0ek8P+IsFCDT5YvDBdyoIpUCIlPld427uauUctHWcIkCToKeTMemERifZ9pilnw7FYgZ9g+guKO5zWXn6k8bWBuoZMaEuRf8CGD/FmGdssyjJjO8gAymtW54OcQ5BY/apGQJMiGe0gn6FXwQTkpADciuafZ4ZklaJeXWeesA5ezicqe2a+TMdpyPsGsi9YnPtNiPRF3H6R+9AIxu+zF4WSvXDm4uMJ9BWEi07X2JMgfLNTAjCduJP2b+Oyg2jbNc4LCaTi4RetRWwGdD2sfhg57Rn7YVMyKfUPzPevoZEFexOMr/ciltFP3anqGhBGO3dfvJCoAWynItk+/INZTYT1WfRviai94GMv2sXAB9p0jSbIQ78fsLRf0agTJncHSktC6InbSpGrMtptzdi3rDNvV+dNUox/e0q8llINb5O/T4jvdtiBsQoFKcoA/2yOwGLxq5KQRhPReXOLp0XklePrvcHkjhYqDlAf5sNw7/x7RE2t/Ytknr+Gwccgn9qGw+6IT94TnAs3Te3wcjRbmOzW2rp96dCqi1Sa+48GSx24jkax5h50VPxFEGaVXk9+/PRr6l3VXyklhqKPp4zolUvDpVBYdXBTe4ZvNiSOpK6uuwCzeu/UBifiKDNn5vV+68/2Ky+Wlb/KCm+8m8NpWOPSbyso/zJRa0U4Y1kU2GC+vfPrDTut+c/irvOAYfxO5wdbnM0CDwX1OUojREBbmzow4td3er1ZkaRAFGyToa6AsLOdmNQBi+YfiQaKzMeb7pYuyNGj01RDQ7AbqOA1tfHaG3y+Q0Hn8PlwwKCRr7c3N51jSsNEK9PZOnil7yqUge/iLMAtrL2MHNvhBaX1IjbOBmbmPyEVDbple7BY42RMKIXpGuXK3n/qTsXUiratwJy4tYYIGKdZHy8MWGHoXc1omRAG5xsf07rTYbeW8ier9aSr5rP/ThtzoHqoObeSeAKKl6Mc2ymfI+V4N36Po4BdA/BsnwSCwrTPR5jL5Gmq5EUw/vb/vhaq3PI2MvOIEUM+/ZzQmLvfNlQRS77Sj5L/OrXLedMOd6LovsxAFBPuCBCq2eDoYFHsolrzUC0NB7yW17JQS7fmAqMeF5xn64McXrs+Z0r6FEI78M+7h9HKA/n93UyJLmMyB6fZbOCGaDgMVeL1Nxchid8HEvta2cfQ2K4WrD8KhcY/fhqV5wLq1D2JPBhFXaHY5qxm0qzJ+3OYg3U917AjrRAPm8guF5WM92c3DI6zvd56nsMMm/SITWuewxvtTMr/EdnPMQX2Cz9E/VJ8X2fZ33QzXKBDNwGw3ceJRtSm2DumwU27Ik37cDhA60DH8boleLpUWsfPAt7TriDqlNcfkklUo4uC0vv9E6ieP/LpNvYN2AoZk6m7Y19BnsRq25EdBzs8OJLsDh+ZKjJDl+K4nA4CAD7EBeBs1sYf+O/9LC7qe5V/wvs0OSU1NQ8AKnjzCVAQHMYKimdWX8tdUcgA5yhf1r1BtA+A/BwCEotH7aSVKhW2A3Pl9+XLWqSq/PaIK1rX85PHc/i6tM3zf8EwatazcWhGlXdantm7ngBkReZdOfJj4ZypwvrN/xkut/nPgsOIxFnJBCqZnPjARZlpha5Qh+ZRe8aCwkT/Vw40rZuahl0TJRequKYuWNK9c16WNXw9533i/6U9e5S9k2SI+xCBun9GdLLVokbts4EaLCeir8IxJ2v7enx8jYOfaEflDTzoaXyhNdKF79jeoSpiFPUx3RwZPaWvgQNnPIHcjfmd3tMHPcl46ifOw90AOc4sb832n9MUzuUw1ilWPhnThEuFnrZGb+lV7gyLalqUVETTXJI2u87bf5BGhF5NaeTfVX/gz//G6/bXMC2Rz7fYtgCMveyK+L3V0qtL82OFhbA8l7Tccq74MalIKIqOWh/YtYDIT6aP/g3RrG4KRL2iqSn3Nz7qw7F2U/doboA/PX24iT7nUNUt22f25M55/CTH573EH/yIEw92Xzl+b+v2gg/2k2tLv4b14gBJjNdP9/MbpNVUGWtjRpWuwub8XYKHpBsnkImm8qKV6rQuRrcq+KgqeUCieSoqQVfAEX6r1h/7OFnax4UIU0gEfVoFarEDazwmwtGk4OrF+hSZl0lqyeZmZAKRRXRBZrcuzk2bQzxInae5FAHi5y7KpdJwdAsvcNXPdUOPbcIqE5i21wzaaE/CHbs8dUNamk77E+fj30wAzcni58DNxiuEyOjbtbi92if1LEERni3IdYqB20qodQJPcPnjujRiHVcqnyfgQSg5bTQbONQIsWJqmEoS5LNs1eQ2SaBfeA0RgNC0HPACTRMJ41mYNk0lfLXDzBm+/Zc92dHMta7lZpTXnC1EtXNG/xvPEFJ4+Go/UjxjmhqPok4gAqUdUkNGonLRU3i/iiEL7v5WfgmL6vP2AGXdner/lKC3MYLXPbDaFYJh0gn0oGb3wNQN1rG0quU58CL8mQ2CtgfzkElOS5S6BDQRO2btVeZ69pPs52YiNCUR/Vv/g8CpTpxv/OYMdYqnO0T0lhW3XdLaXmQVVt6GIRdfH4opnPriqYmxxvW6/kGVD6nMbHyMiS8VSuugC7/Ev/wf/hxz07elfAk3IdzD95ceP0j3HWjOFDN8qioWnrXjbldF83Ie87LbxtETQvjN1WhvIEU/7FkP1YddZ6s3rFAmbDuDCf6K6eEgFnLs8vhv6ne43WmB6QtdnkyYtwJrvO4HlsqFwu5r/Z25NJYzX92o09/Rx67w7uuDlbxHNbFDmA7efxksuAzYD2+zfjuZFUcSd8vrliWFCzDk7s8Trr8c0wbkz3dtpEa0NMR6B02H8xMm5szbaXD3obWRyaCtrILCdfWekUhvo3929CnGwWhna1Iyd7pLXkIvxulWO3/zn+sv+LxKee3/xBSv4mIS1Oyy6kqyHAN8d28OTl10GuTR1y3CrimAwyx2Du0d93YczPGERH1xMS4iPVlgNwLkgiz8UgyoHXCTSQ+jJi0FJDYZc7W3YLU/LjPrCenW5MkMa/HmQbJNNLL6tTbrPMa+dSwp0y0McUqKFj2tkqF7JtOXti1NqxRsbK5XCQDzDpYKPgakQqde/Ef1qW0ElZttVVyz9GeN2fFd7RxgbtT11y9vgtSDrsr2zL7wGm/43ERfWItmboOXIkNHXiktIeU4ivEkCbQ4yClfYUo8DDr9J7VWhenMxT4Ftgl1VAPcTNNqQoVKq/nXBMniHYePSpTI/BHgbkSIHm7Ik3a46sZ/VyjqeETXSAmP7IaNZQsTZVyI9Cblo+LMlmCHbpOh3NvihzStX9j/ypiujSkzHGDSE4VlN60tstBR+g/TT7EwEht/mHHdYtDBw+hdE66OxT30FpaEm3HQIwEyhTk3W+lIltVSR2yPwXig8vysCqTSH9ddgBQkCc0/jpK6cHruyceY6FkhFqu7ih+sY/z/FPjaEGyuhTrjMRyJ2V/5v1uSiQhaPXgHr8werI4l1+v0qApIF66R+3GVj9+2tHAzOXPn0yM/YAxi/veSQMA0G/qJNhLqjGTdU2HuG/RKlzHlKQG6P/3MLLaKBRoJ2fXhOK5LemEF1+nwh1xqLWOKerfjeE/DDXTcM5j0oUFB/fEcKgVjZR6/6hHZg9HjrgDzgpoWLbnu5RuA2EA6WAaeRWIv7+HuNIBkuo12shM48j8WGfFxpM8bbgVjNCXIQDSDgQ6fpJo5bppur5BzA9LQmWAAAA=\" x=\"0\" y=\"-13.5\" width=\"45.17\" height=\"14\"/></g></g><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-8s\"><g transform=\"translate(-80,264)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/><g transform=\"translate(22,0) scale(-1,1)\"><image href=\"data:image/webp;base64,UklGRrITAABXRUJQVlA4WAoAAAAQAAAAxwAAQgAAQUxQSFQFAAAB8IZt0zFJ2rbtcUQb5aqxbdu2bdu2bdv2ZHPmsm2zbZtVEbH/yKyuzOw8z/wbEROAGiyqguLea7TveO5ZZ1786bAhPSyMfOS0c8469/g1V29Dt0k1CQCIICeKJgBo2fHUp9/7weSxc1hJnzDxPx+9/+rpJ23RnlCcVBU5URKAloPvHDFuCUtHRHgZo5jdz5vy/Q9uPHLdgQAwoEEl+0SB5iNe/h+L3cwjghWNcDNzZ8mZf/rwpqMu+dUeUE2SaaJA632jSNIsgtUc4ebB0kP2AwBVySpRoP3Ov5JhzpU03Dzc2Vm4ddsEQFWySIH+N/ydNOdK7ySX/OSpQ/sASCoZIwKc9VvSnLUwzEjyF08f1ghAU4aIAnt+RbqzZoZbkPzPi4f3A0QlIxKwykuddGeNdSPJ39yxA4CUMiApBpzzD9JYi92CXFw4owkQldomCdjjF6QHa7Ubyf8/tCMAlRqmwHqPLKY7a3lYkMs+PaIXkFKNkgS9bxrprPluJL89uwnQVIsU2Gc4acEsDAty9HXrAKKqSWqJKNZ8y2jBzLQgpz26M0omTSK1QYF9/0kaM9Wd7Bzy/L2HbdIfxapJVhoRSaqqgoZHltKCWRvG4ll//+DynRpRLJqkqkSSqmpC9wf+nnRmcZh5kOTSUSOfPH2T/gCgqSpEkqqi24EDBu160AEH7v+204LZHW7O4tn/+Pjq3Qah4pJUFSWl/xYHHvTAU+/865//WsaSzqwPd3OStD++tD+kfJI0oViadz/soSe/+6857D5IejAfhpuT/G8DpCySVACg9zr73vj090Z1sWTQzNw9mDejy8a1lkGSCgC07Hnja7+fwpJh5h7Mr86xPZKkANC6141fjjIWu7kH865zdFMPFEDvbc/7erSTpJsH83Fw4TbQFUgC7HTnL5eSpJkHc7TzHqTuFDhg6HKSbh7M2c7/NUFKJWw/zEnzYB4PPxxaJAnnTmVYMKcbnysF3EQa87vzF30EgPS5le7M8cG5GwBI2G4ZnbneeQIAxfbzI/LesQASXqcx710AJGy9ICLnGd8sepPG3PcVkqwzIyLvMZbdmPAUnbnf+S06xtYHX+FmOuuBAj4Mqw8a/kyvDzaezqgPTolgfXA564Svv6TXB8OG1AvvF+qDiHPqBZ5TCMt/YdG579fM/W4kH5WRsxYw8lu4kVz6s9MFL+9+xJKInGVRItxI8l8v7JoAHLl67/H0fOFmlSLNzILkwr89d3ADABVs1tI8zrpiRdwr5O5R6yq/+MNJLJ7+45u3GQAgJUFx23SSbubhwXBmZHgFf/LCF52VsPgB9nzz1TefOGqdBCCpoKRIr9OHj1nM0k5+fVdXVCA6x4wdNde6rAo9KuusYGwDjKBXgNcldKtJ0MOmnU5+7o2fThq9gOPPacAQWtmMTzd3NJzIWhjjxo4r79jx/9lUZf9Oj3J5jFoLqimpJkFPFSV7tzduf8rmQNp2DqNMzllrA1jt9bffqvib799+5HHHVvCY4w9sayl3a0svJHmBVjaejoSyiyRNipIqCZd3WZQlgldARVD7E9adRCtPFz/rm6R8pUUkaQKgeIydUQaPuBYJAFJVasWlggASdp9MK0cXfzcQgqqV1FBgeI+MvBZJirIwYbfJ7IqeePAnWyOhigWDXnaaxwqEOadegCTITMVOvyItViDcyA8GIKGqBTjiZyTDS0aQ/OH2SMhSReOri8jw0kHyv+cLEqpcEgY9/MN57H7+t0clKLI1Adu8NoXdd/756mZAUP0KyA6XfTZ0yJDCiJfO3lmAhKyVBKx/6qsjCkOGDBl294GDARVUEFZQOCA4DgAAUDcAnQEqyABDAD5hKJBGJCIhoS3UCtCADAlkBigBAnn91kcx+W/0X5Vc9P0FGZdy8/eRb1N/ch7gH6fdLzzK/tT+0HvgelX0Dv236z/0APLf9mf9yv3G9qi8dvzPhT5ivYnuNylIl/bn+682O+/4w6gX5D/Qv9V6NfxnbQ6r/j/QI9tvof/E43fmS9E7/c+Ul/lfHRoAfy7+gf9P+/ext/z/6X0Sfm/+Q/9XuD/yb+m/8P/B+2D7QfRa/Yxr6p+pFo0/uJ8p5qbl1M/9ACnfnkilcSxU3O1OMJiAOA4uR8qfvzt9cczCVt60QUJEB4wYmejrr/7z8f4CBTL8ZY7DGOi7EZyfA7+vSwZ+yB7tGKDg3r3BvxbvpECAZf4HDCnRpTlpk4n9ccSN8v6or6KLJROH2wwv5JQ65uTS2ApFwS7L/em8geJBSMX/zE/2q2Rg1LfFc81UBeqv4FmApmCfxJFc1Acseb2yOW+KHppGYyCo69fEqgwavZLwn6xd/t9lGXYWLDkFEEZd0kvwbV+s3L76Znb4jLdx3W0HsrtHpKDE116zglrnjF1eBhlsIbMEhNZanCPP55/PD3pEfVravFoIQAD+/nyUANvtEgTi530EguxP8mJPBxix58+rT3Ruzw4cmrE8067g1qEaOApFBgx7or3EHJd4dyXm6MQ4PEkfa8fiw1566ickDdbC5EiE9Y/0uMXx68zTWkKAg5R5GEsjCmOtczgt4SlfwHDEnkvLYokNCSjqXuNvZ9VCEc2f59vzw9Q3hA3TQOzJEWKefqpksWXcundkeg5o2Cx4l0IdP/+Gu2AO3SQULemFGytcGgDVvDA6IQ0Up/XyvNx5knYJsSHSrSZB4GD2fS4gQVd+OY7WRupxyWTr/NMNU+S6Ev3N9KR+JJyE3Zyrom8t9lavGgKIaxJ62pfU2+tQX23j+f5oNXq/3n2ryqaXSyRilykUdjwB6LH1jOT4ghpb+JQZb1TDaZ6n4U/P9J0tnnCkDY3IJoTebrehO9dyzhUH/AvscNkaKNDS01GDcq9E4tPtXa2oKfmyQTkaj0ewSasXgUYAxs/rmeckCdNNtHNUuTvyvUWDOK9nE49lbtDcAsF0ZQJgImS2oHj0lf+GZ7/AogfbJfZXi4yJZoYX/VTwd+tPmKkSgijnV6Fuie9uE7S9QCURdp71E9muNA0hAbzZ12MF9pNoqpZ809vLTXsy01G+H1OEkfyA6SlLj8TeTbPQAlOiVXZfnqPzLL7nOTxvhmQHtBCmGr6WRPGgL/CE/DSZ/5rwjweVodjv4DYxPkxnAS+RwyazRmqMMafjsOZCDues2Mi+RcPHnbzyWpnznH3xJh/Ci0SWchstE///r5yZM12F4u0fgSjbD3V3q5geq0Ilqi/XMWfbOhNxuv7O3Ncqxw/JBcaUNfK9c5hCV3d5CApK1ffpSDMChkgqO6bKjWmw3FrM9atNIt7bX3EJiKM8ifP/d3XfHZCdrx6wpgM5eOwaJ2nsexSQeIm22dR8+kfx6seNWMnh0MhndV3WCL65lCDs3BYp1N13tNZ3nW1hoOD1tcwrcxcuU2KM1jpANpTKdU87BccXLLHT0GczKAUdxNrEWZH/wpFT/dLZ0Gk5+K1KThlZV40A2QRNNgds691y3fDWuLeeULk3iVeK/ge6C3ZfAaTaoVjaBo9hOqR0fgB/Q9O81rbz/eXJUXWnNq6Df2IlEVPBpHarZf7D1Ti+d6ADw59Y3WJ9h+qJlcliUW27Xmy6+mxJCI2DD3a6deniofSszUaWhZYVfhMTYku7rL9ZtaXWdnx6fGTDZdzHg4pV+nMg/x6y5+iPqTKcBPwUHqxywcHGc3DzGT5kb1qlAIul5P4RKhvjgPGCDWDHY7ghTAvp8gkzYQn0ZPH2ekoEvl74xwqp4W0K9fczqtx6KSg3YTMFXRVeYBeyGW+yC7xvpMGRhq2zsa5lBOLcCkjU24A/ELNyRuwRe05HlNwyQph3JUzazaLjxr42h85ViXDGIhQpXjA7aX/+XwZ8nnNDfyw7cUZDHSYWjQk9xiYotOVkLX+UwFnI8U3pgi4UC81Jmbk3/pjORcRbytJ5NtXGAULXE6Ect2z8nL9h5CfAEhnbFJcEhbf6GFhGvSsAwltWWaqLTprSsV//oexJ7dCSrkLJclYbzK/sDDiNsL9I3pwjuznOsSWjloSKZwKt11yoF70SDYDxoG+ebI3m4d5C5A2BthWerV2llxZY4Krtvuctv6lZ3bWpiDrLIzcxcTFyDjzdyzeBuKRoS9iSERXth2Altk6U+BfsRgPHZgJa9wZ2VHze8flLZjBUD7jRaQm7FUYKiTBDj6O6QuoIDFLzFNGQU7G9htNg1YeijA36HfOmSmmCJwcUU8ChFNNDJV4mPNzLGhEvyaCrcIFZGpeX20LCgEVOBRLBOYcIgP+MpcrQ7rBznoDSWUI0aA95DhybSIH42NRLo68ax6+T9E7VTRodtWyxyaZCU+aBqkWKQdKAPmXJcNrItx1AY1ZfDVpTAq78FReLBP1fR8M8dujlyvRHGi3i+4QnhVQ6CD4XLtNGYyYsGAc+SqnBb+gOJN+Oe84ht/SzBdU4tOwpAzGCGc2oBmAEfxezHlLLpdze3ASq/olaJOVnZoUuzaS+d+xWybny001T3grEHyaUUl+OI0xV/ESF4e31cdy+O4i8JWLud3Qvz+nahBaJe023pnfp6d4Tup5cs+kexWZ/fErlK6BQYRjt3rt53hIj3MFE25hMmDMCIf2j5ItSAH3tT45mhFWT/CtsduFcOV3VMx2y0NkjODXGiga8+qIOpoTrVlPx99Pps8PICKJyWL/oZoPkpA1/Jl0RVpNLVUlMkQf/ORDI7mtMhkJbL4UTeGX1Hbwmb9610P3WBe9n2PfllANG4FNnI+wKNT3ToNGa1b0YPB3+SYbifqutRwL544ED/bOZxisNHg4JF1gsZlG/Zw0hS1V9H5VPmV9+dtujIRj4n6XMp6XsgNh98ZbXleSrL9yAnQ1QNNNByKZru+la9NleaH1fXd1pmG9xsRGnqybyxaBmfEIwaZYyHIV4VWwb5vH9K2BnphaVhzxXMkeTeI26MG/S42gshguHMobR/TtQ9+fvpJf279emQydPESPGpvGafbvNifeyfNW2xsSXZHZ86GNhXkoy264oiJrf25v3tRPwaffLRNvzvP0Za0gDk+a3rDVxTTCaFAdav1+2oUt0ycFezVxQpJjVHVNVGk7JRG+roWByjamhbfy2DXtj1/G/4oXmYR+W4UD+u99YjwgOnVlwF3I0fUGyUlMckRR4pVClWGtfCeRB6f9bEAwDG3qDp1ivYgDETOfjgop2zsppF/Abwh1RmNeWxUD5FvR4Nudye9IXqeX+oBf2gJgEWpe8cTJBfqRCDGNAeT9Gx7TexVFDpAd/lcEQkpaKQ4SF88+ydy8ZJcdB5oDBFBWzyR/uodWmifAwLegXnEIWKDsPIgkRiQGhVKrnCl5sz3RKF2XPrnH/DI9zQL/6fsS51jt9vDUzlzrN1uopu6EGeej650tgNPtZB8YdnQclcw8G2mAwpuJ8U3Pkx1wAas+xzdrDjeNXiOXvJexf5SgQt7NuH3mydjK6ZR535DZxu9W1wY/qc9GUp6BzMzKiYGULCxSXkXI1hbuk27ahVEx9VOX3tY3Cdk97VDZq89ozj/LwptHevAAB6is1dTXIa3iX931t400S/4WdkHB7do5hRov7jipyyz+0ItikBknp4vW9HO35nT8qrNjsIPu1MQWfziQc+Ywsqvz2WJAlORAKoJxODKINmwP4HxR5djXoM3wQxIihhZyrsyMM1trt6X0e+pNqF0Adf9zMYXeY9ZlM2QQDYmZ5QXPApnYZor2zfpHIpQTq6dtxiZS/i2/VhMDdNE/BYcziWyzpIEu7PJPNg2wL88jCzZ12A4535Hra6aoHY3JqAhuD9ygl7pnAOhxD052LmB+2VuvARTeatAnQd3qeknValnGDCRGDXhzxBxTjIKiVkz/VROW/03ryXZk0q7Z4p1ziiZlc6e/wFDS0lamP0BAGA+SpKbs+k9/qpMHCH9yoBUjFNtfutw90e5W7rf21+35OkHNQJid5a8j0d+Yez6vecmKH39Desj1fRNmMB9VaWhpKmt8bCf1LHaqel17FLsfyx4Vylc0sCcAyVYxfGL04UoHqQEpXoqPlDyn0+PSQK1hGje87vWy0YvC+zUNETx5VPf/1wPXOIncDGZ8pJwmMvRaLwE/urSLJhlDR21xhUYqFeMQPVvsGIaShCkDFUI277auJLbJ6DqWq61Y4wZD9fetGnrC9A3esUrsoTP3Ex5yj1WvC0Mpi43cZGQ3YLlvhiy5UsrfndP/g68QW9z/x34DkrykGLU2QEc16NHAcVYsbh4KRFD3QUdIHnaTLG9LpDOR0Cunm/AnLlCfVgb3ePM602Sf7jKXJl/KgWujr5wo1+8BP5WP1wD/zFFIvO5bPJv6iPv52arvuPOPvcsHmARf1YufmYSv2MlNSjHgKeGWVRafDVRkOg/qOsc3wsVUW6eSTLEYc2A/BsIDz45XeqDVW4E9vDF8Rdy11QUo2ZEQbVV7sPBjw+ltez1BX8L59/t0DFmwTNmZKK/9/Yk+1YpXlz3pgkEf1fWBQP8AIJHcgqNxh6jIv4jH3v8cY7CdzDicvm7p9SXX/Y4C9+3jiAcSi1s6//47TPm55XU6eM1CBAt6rE1l2YyNl4RHxutfNF43lz4P2w8N4TV/pdN5/JOG1sPqrtRpzuOgAxAdOzhUAAAAAAAZnXBWrEtEho9MoAy9grDH3mR6GAKq7/VbMI7MOEYDCFygW1ggAAAAAAA==\" x=\"0\" y=\"-7.37\" width=\"22\" height=\"7.37\"/></g></g></g><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-11s\"><g transform=\"translate(-80,264)\"><path d=\"M32.96 -3.4L59.46 -5.8V0Z\" fill=\"url(#ob-hb)\"/><image href=\"data:image/webp;base64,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\" x=\"0\" y=\"-13.78\" width=\"33.46\" height=\"14.28\"/></g></g><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-16s\"><g transform=\"translate(-80,264)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/><g transform=\"translate(22,0) scale(-1,1)\"><image href=\"data:image/webp;base64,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\" x=\"0\" y=\"-7.37\" width=\"22\" height=\"7.37\"/></g></g></g><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-18.5s\"><g transform=\"translate(-80,264)\"><path d=\"M31.49 -3.4L57.99 -5.8V0Z\" fill=\"url(#ob-hb)\"/><image href=\"data:image/webp;base64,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\" x=\"0\" y=\"-13.79\" width=\"31.99\" height=\"14.29\"/></g></g><g class=\"o-mv\" style=\"animation-duration:30s;animation-delay:-21s\"><g transform=\"translate(-80,264)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/><image href=\"data:image/webp;base64,UklGRoARAABXRUJQVlA4WAoAAAAQAAAAxwAARQAAQUxQSHUFAAABoIZt/+FWen//f9u1baRd27ZtG3XXtm3b9vaUa9u2eWw0/9/v/ZBJMsmZmXyNiAlABUWc93Ue5cpSuVwu17jkDh3NLZFtjw709sXZ2//M+c2tLS0tzR27L5lrmg3RzjukqYj3HsVd00rL7nhcV9uVA8N6ul/+f0Th8CFWsQ4fMfrj5/svaNlgEQBwXtIjumHFtQ8795LX33p33LTJjFGtqFbQIpXF7Z+3b9xuEQBe0qJ+vo3ar+r7YpyxxFDcirKazUxDCIGF/z564AKAdykgWGVgjDFSQ1BVM2Mymmkwkr+dsQDgXOIBM67/LENe1YxJbEHJX89ZFXAu6RxwNpVJroGcePfqgHOJ5jHHLTQmvAZy0l2rAU6Sy6PxBSqT3wI58a7VAC8J5bHeX8wzFS2QEy+dD/BJJA6b/cPAtLRA/nraLIBLHPE4bgqVKWpKvreXwLlkEeA4UpmuGshn1gK8JIhD/ek0Zeqqcsr9OcAlgwg8Zn6SakzjQP59agOcJAFQh5mfYjCmswXylfUBnwBzAiu/SWV6m3LatXNB3HTm0XrPNj8zMNWV/PwAwIuT6Uly40hlylsgH1oCALz33olI9Tng8LGmTH9V/n7gjEvOj6LOOe+dOKkWh7rbSWMmDORXw9/ddaeddltvzvlmRXHnvHNSMUHTIM2YEZVFp/3295cPPnz7wQetu+BiHpHivROJz2HdXxmYHU1NzUxZfOr/I1/rvrx548Z5EOm8k3g8Luc0ZlBT0xCCKqOHJv7Qf0HH+guj0Hkn5TncriGLlGhmGkJgpP755g3ta84KAN5LaYJ5f6JmmqJmGkJg4bRvHmhdqx6A81KCx1pGy0LRZhqUJIfevWHnOQF4V8LuZszYpkFJ8sfbdqgHxEvUxQxZq9A0GMn3zlsZgETsb5bFCjUYOb57RxR6rENaRiOpgeSz84rAYbnRWY60oHwCAkH959QsR6pOXAlOUPdO1mPgJfDwuIYh4xn/WwTwuDLz0bgbROb+kpr1lC/N4LE7jVnfOG555583zXw0OxVHUVkDsHP2z2uEq7ecxlpQ+eJ2U2uE3g0m0GqCvkWG1wpdwVgbXE2tDfqbabXBHbsPsRY0a21417QGUF6Jhxmyn9n4dqw2QS3zKTvgcDuHLOuZvbesuIXeIc1MQ6SqWfbKc0ojBAv1j2aZGoKaZRcLVqqqBuPfBwEQSOO2W29+4HVXX33NFQ9/9flEVmtISrVytXJxPtEIASAoecYZVlnvqPOveOfQ04JVKq2No94cPjRlauGUoT/feue9u7YBPArF+eKCaMHMf9Aqo9d1nXhCNR97/yuDL8T5Yv+3E8eOK3X8qC+tUkM7IbfaytGrLQJxABxiFHHOe486/7iFSgR7BUk5V9PSuVIbl5pjGEMllJ/Uo1znUUnxOJhaEe4kDb66ncSN8jcytQoEXgrvShQRQYUFc/9gGl/gvV4EySiuXC/XMh+f2eS14FDdHu0MsSm/mAuChBaZ6W2G2AIfhkOVi2sYZIhJ+VUTHBLbYZH3GWJS/t9UfRAs/ic1FuWo5eCQ4A6LfECNxdT2g0P1O+w8iRaDMX8AGpDg4huwxMfUOJQ3osE7J9UGYOPhZmWZjd0RKTjP79Ty1K7C9Fm31yldP4d8CGZFzDTkw98nHHdm18yJJWg89oTjjz/hp5APamZRpiGEkL+284STdlhunbkgVSX197BENTVlieMO9JJUDruwdLVClv5Lrtow6zV93T09wwb+GmmMHD762+6enp7neraFIMF3Ov3p7ud7enq7vxz9/xRGTvh+WE9PT0/388/13HvcqhBMp4vn9mpvOaetff9c07yI9kjFuZdZYvOOo844/ujmNeZFyYI4AQBWUDgg5AsAADAyAJ0BKsgARgA+YSiRRqQiIaEm9b0AgAwJaQAVxn22f6T8cfOfyX+yvcjk7dSduX+F50f7TxJ+Rf9/6gXq/zAoJ/Lz6/0CPZL6p/tv7z7KM2vwX7AH6v8VB5N7AH8r/uf/c9mL+x/8f+o9Fv55/mP/L/mvgK/lv9V/4/969tX2heip+ypv2uZAZ6Npv1HgslpBvZhan88nb4ghIypOR4rnFoalhtrdz4Jc6wOoGGRhudlCW86rE+6hLBf1WEDY5Il5n8YOq9thVGeSi4y2CGGNd1Dfoi2BXBL7vXjceKZ4vdImz9SlB8+cL4bFpzzj9bGwjYvf3FyMXcUXI6GK6uv8BDqKjFUxF3nX54KKZhK3yhxw0EKVM4EhG0WO1u9tGAN3a6VvLbPm3TPAxa4h5AQUc1RQWXkD/yFMX83/ATlTOil6wVYryLPVVtV0qQy0kTtqGPVXDhnIrMSj6LdktYFFp5tPwivFUsCIByHa6ZjtdOgJ21ylovTnuuUFn9/J4WozsN5Tdp1tNLHTNZ/O+9FGZJT+RU8rRzdAAP757e/KCTnIMg7xtYXKtFcQCbwAcEFmqib86R4Ssx/+DIWtVqAzrgSDDxXyOa/h6T2ND1oSpXJLk/edUyWRNqTQDra8NrcauJT10w3EmD8s8JXSllz1Vu+Ejn6cYfo3DNFXV+KDdNJwx1OoBRO4GqhYxn9FT5qXm+NZ5H8IiT+ilrH+gh9dZYMqq/34zWG/kdWJ/EVE1g6kQfRr0iLWaKQmP7WtbWbY74J0z+3NXiye1/THbMqhSIKp1Ft/ORZfBdQYv/pIyNDmZjCx/lbbqbIHEk+sK8MUR4405PvLLvNEJOXqUaGwUEzsjV4QNbHA42M6MypjLtjC52/k41A8b4iVzvdUNtRujXTy+OLhs7K+KPSushGLS33tszQRwmRvNLZHbdBGg5pmKFUYg6RXQGNJv6OXyFL9Juy7oHAeJgDp0tprdh2clBPz6QrXW6NBDACXyOu3lc9+LestRmeYJRiNzXjavBkvTOsjgtpWFu0XbgRe0MWfZad/LM/+fZuUHQ677/Ka4NZk9UtejKANaWLWSY/Sl9NYMQp5+o6voXnqIIfCxHyMA68Fp+pXRp2z+5PJ8/pkIyHIQbu4X/Webx6mSgA2blDIH3bJWHe2lpWdVZ18tOdkbPZHSVb0d7TBe4t6gkZWFYyBjfeb8kl/OvsaYzYrIioodlptXKuFAuWW5a4gZZoc9JcAUt1sFidu/AptlGqlkU6ZRqLqfHetRRyNqQnTiV/BTuk2ntJA42zZtPJndEkb+PbMlpTPY0cfvufXpV4vnwKJJo4pXq9w8pw8UfzPpr+jv1rd5ggquIXzoa/dwqf8FnETVj0EeJyHfnGjh0zvB0vhjMxb9uaM8PbCp3ut2vThqQmzK3k2C+W3XOsSoRHqMyc8a+8eIbzwtEMFbKQrJj4bI+ljFAHGiAMVmNT2cEXnuATABBBprpy3Etg5joaWl8MHQHTxDsvLpq0uSrnTbMybGV6RD/te9yspvL4kNakaf+eHTvZzS6gMoT37G/q5H5LaMQPjgjdpPYDYS50zjCvC/JJ1O36YTTR9C4D+Zby55x+Z3cTAHjdtpjeRYcmybzRZhoz8gl2Ak97A3tUtEzCe3OsD4l9u1igLYYf6h1wLN10kzM0U1iysJBMvNvl+52B2EOicFgOy12X9rjGlrrchi6X07h7cQ5P3WUY9WsJVkfFhXtQL7pfHuc/YeodFheQeDrYlD0TzAi70Pz9+LgNmzHSeT2rN1A1eV7yrFW2uac2qL1pJZ3kDfle0n74rt10B+FuhSTiBfqyLx7Y7SnFkFTdl9PsKMEZf8ot1Z769weLHvoC7aPc19+9lWq9WD0uWm3oxn1fil5QDHGEiuXt/vApum4xJOkLpVIIvS4WP2VivoLbmzfDKZ1SJ2XYjE5izvi0UVMl6pO6q8PknNvv++iTNr2nm8q80DHHZKDh+DPOhaL0UDVqdb3o8JkWcV5HvEQjXLOl3QJC9F6rhjtNe+xBf7jonZ5DsWJ3QvrupKKdfQsGZgDb3B+xGdHD1okq4vzwzERrfBtghACB/TvmnNelKr+O5f4TH7L/r4mf8Tzi94UemDtP2dYUId4iDfflzitT7pznxsEqkLm0hkmh9yKJx99nxH9krkqXhoV7/9/Sg+evOj/CWMJ4/vHOo1CpKgRFPj1VwN8NspSWQhtJunuC1QMko0dd2+8fEHl2a39YgNP44JiGowaI/9QzwHZxwB8O9yx4Pr7m/qFuutl886nErn3zwf6mRGq+LzGlOBaadFGjzjsY8RAX1iEGhwFUswy21/MrLeRYBIGiZuJhcT27+N6k+u1c36Vb7e+atwrBJb0Qdle/hy1RO1zL62eEP/jhesiazrPuFbJA2PU29+sXGstcjKLYTCU14zwlSVXoFuy5aIQbfHCr83T/3pw58WtqEGTpLVY5UxVTBIm3NGn+X3ItILv7PRySOqtiHFpzieBbC+V54UpPj/9c5JvM1ImQhQtdtkPlcPy1dRcTjlC+dEruspceX7+EuTthvrLx7NzJeGuY6WngD5b45kguD8ktaO4e8pUNgRtQ1byqVrX0rjWIFIjjhSFuF1doJ0Oe69R7DE+IYjqbrDlksq6IMdhBVR6Pxg+g8lB6KuOU+3a3L1Ji/hq/X++NODjfrlM85akLzZuEwVUT080IW6sUnKGUzQOrz/zu+m/961oHf3aX5zOPaG+qy7M3VeSTI6v1rjURR0xEMCUI9I2j5hoeY6IvxMIcxEP2B3ps2UnTMyo4cFble4Wn7EaCi3BE/zM7n8HJhxCYLsUZ1my4qghe5bdnOa4iKDyTZLXeRFiGaV5WA1MFh8l9teroFyyXPjtGjlab/FbNzQva7ZQ9JAvYTKfO9xIlg0tD4J5xv/FGDYxpidTd2X2lvGe9yiaO3TCxfvuVx0NtHhp/S4nvE9sqptmTz/wWM5i8r8Epp8WEMJbSWSOs/LOTUp20q6QXysD2cqlgF6NFPQizuE1o4x2fO1hTP15PYWDuOZRBf/fmxT2rzrCSDdhslz84W7DCO+0xZ/zOFXyuvzBhgSXzkn/5pluZ9YUWCFSlQb1qMl0eS/aCWdinPE6NfFmEN9FkSQajqF++wbWMA6XlRiGQHUXhWCdynJg2wqrv/qQKTE9LZBm77nbJIXUlflNsCDSC3cF+vpJU53bdT1l1yg0H9nAb0tiBVG4zJA/a417cysszFSRP3QT4nq54jHk04IMwB4pHeAe8VtqT9o5jLxd1GsaZla93ZqFUbeSAtW7yj8Pq46gKCg8JzNJrUbchdERpiIx3OqPyiiB8EIgzzkEPK/UNwdWRpKgCmrcXO7EayzmaDMsh3v+ryO4GQhZEFqqglsTI/V+hUBbH2vcql//MbfivqBF5QciEhrS+2AOym69+Py/ALdy/h0mk0LyCGQWR7ReQlCQqhGTPidZTykmgLqmDCBKrQbETN8qIytyO58wAOGVR3E0lBpkD4id8H0E7e84acpz3MmII29I+7JtVzAs+ybfyN+KV08RCxOqhcJM0ljbX0u/8NHvIUB2PuWWWZH1aGfMfVHskS7cEBKRL4sOMb4ypblPfQWfvqM5xkvwdUDt5scCBzOjGIsLDNckL+mTC1EwTcxS6QViqek7C9H6fvXzuR6SZ1TsdvUoHxd8BrcvygrhzV8Y4npG2FT/yVpgrlecB5ZiAd85YU78uEKeYOJhl9LnbrX+pP4xflWvQuuVSz0/rIXLQBWl2MYeOj7MlN/8VptlODKfxKCkLSr0FLKrri+mEH7jdDyyxQGAEfHb2+bc9sUX/hEJcj0BhLERTjsSyX09TQ+NmuS01BRpfumtK5FmS5DfwKvJs1HkF9fDt79NWFa91HSO7AXf9AoPBBfq81O7uA+cEyt+SbLAeDVNXN3D68KgVsG7YOSiUo2YI1YTYO+jtpY2gds7AtkUj6uDYdWvp/M5qsgDAydzQbcfeMSCExIdLN4GCflCCnhHeNmhdTw7sdZKNtd5mZYdQbmmmKyCUwxWiwpIN8AAAA\" x=\"0\" y=\"-7.7\" width=\"22\" height=\"7.7\"/></g></g><g class=\"o-ml\" style=\"animation-duration:26s;animation-delay:-2s\"><g transform=\"translate(1080,267)\"><g transform=\"scale(-1,1)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/></g><g transform=\"translate(-22,0)\"><image href=\"data:image/webp;base64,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\" x=\"0\" y=\"-7.37\" width=\"22\" height=\"7.37\"/></g></g></g><g class=\"o-ml\" style=\"animation-duration:26s;animation-delay:-6s\"><g transform=\"translate(1080,267)\"><g transform=\"scale(-1,1)\"><path d=\"M35.63 -3.4L62.13 -5.8V0Z\" fill=\"url(#ob-hb)\"/></g><g transform=\"scale(-1,1)\"><image href=\"data:image/webp;base64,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\" x=\"0\" y=\"-14\" width=\"36.13\" height=\"14.5\"/></g></g></g><g class=\"o-ml\" style=\"animation-duration:26s;animation-delay:-10s\"><g transform=\"translate(1080,267)\"><g transform=\"scale(-1,1)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/></g><g transform=\"translate(-22,0)\"><image href=\"data:image/webp;base64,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\" x=\"0\" y=\"-7.37\" width=\"22\" height=\"7.37\"/></g></g></g><g class=\"o-ml\" style=\"animation-duration:26s;animation-delay:-14s\"><g transform=\"translate(1080,267)\"><g transform=\"scale(-1,1)\"><path d=\"M45.35 -3.4L71.85 -5.8V0Z\" fill=\"url(#ob-hb)\"/></g><g transform=\"translate(-45.85,0)\"><image href=\"data:image/webp;base64,UklGRlpKAABXRUJQVlA4WAoAAAAQAAAAYgEAeAAAQUxQSAcfAAABDMZtGzmi+i97w+V7R8QEQEe1JtvpxvTDerPf6K2gjNnfczjzCuUl6eH/fziOfpmsbm22vbu6qZvtaZvdalH3bNt2cfZubdu2baRd21aMSX6/mefJzHx/k1y2f0cELEh22zbAyEX18T0ApOwUfnsSbdu1bdttcvuz8FNoAGQGQXtPXzCzlToOUhARngBIkiRJkiTzo9w1TM0QAZGIWd3Ns/5ItisR+rKVx9zv7vf73W/fbwTcirj78+fP7bePEnz7M9/++efPivvzz4gsdf98v/2v//u7r8afG35/pen/efgLYYS12awmo8WkN9qc9v8Gddjq4DnWpG+tra6uLMwtKKksys2/dVlbXHRbW1JVcP3sgcNnzxzcdeD4wS1bd25YtmLT1mWLlvz1S87SxX/+teDfH3+ZM+fnGb/M+uyjT9998Zlp49NS1KqeiVFBvsgdVygYJaNAKDpHxxNhuf3VLTS+b0v5/eU3Jv+e0kPwKeOhFFOcr4Y/HxKldPQ5BYQCh/+Hi2JPLmDOybJ2i9lqM5kdrJVlTVbitOgaKq9tmJkRLOtYRqlkpCCeuMoLi4QohDYa7kclo+Yr5jtuI+62FCtYfD6Nof5tz/+HXvxlbfjtwQQ9ZTN+EASR5zICmwB45ZJw58ehAbQ1UgBBfce88NVvu1pcC0D2PP4F9g1LcTJ4BOl3/WUFFOhB4TRI+SH43+i34FEl4e9DQTScR5LaUyEjjlk5oKihw/POS29E0pb7eo96/ruFB+9UVDXq7EJWQsxkej+CvqtRYT4Rf66vqMIG6FkDwmnQleOrYUssMe2QCgcBB6DmaBWCkxEpnBzCAKYpoOjYMN+Rcz/cqQbMLO3U64xWKIKB9f8voV7fBqaITpLX+6buEEQ5JJ9Yd4eWu84kKsRHwkxZq0cOugqtWFLiEmYa0A4gD2oTXGh5KIqBMxHSvHAgg0eZ/metUqCiiifFSOPnRD9sn+IEI2Z3AyacME72hphliLKs7XAUjFp8gh8RgAFABJTXLAKIilrPYBmBrAXHH5RyCEU/Ie2bNf77qN/rbRwmHKXTAC7AJXRx4Om5nv/hZBS1FTa1+TFCZMClBfEVjMP7jRd7k/rH58EcPNiRigbHFAeqQKlbIEvgcARoBHv3jaB9t2zM/zPPhaHU0VNhmheJkhhSibbW0vMle7BGhVIKvLrLOr81Cl/QwKbnJVPP0xEEMcAmhFGCKx5bmyNs3ufxouE3StjN8gRMtIb6cvKxYT7xnBhiwt0lEE3fzKsuYuMoaCi6BjeO4wL6RbsdzBKLdqhdREJf0Z3xKekq4gRCcMvqZNGGkWWYJ3BYkRDRFotg2W1f7Efd91B+S9nmrO66wn1hlbyvJgI5pwa/nhawzy7iTeG52rE5YgKXMwmRKccR416NYK82iNaK58Oy1C20zyJHtkGrVc5O+zHboMimVJL5Oo930k6TAG04NR3pG0HIlpMKz6sxrxIr3sJVVZftelSB0HfN4sVpuv8AKSlc5DHF0h4HPkBvPEFsGUc6Iq7Voff7xZyBtIODiNW7UMRqs3toYt6sHtZFDji7JgFfQ8S0P911YIf49hzE9NTuiZRv0HMVjKtE0rQtHcb7m5Rg27EDhlujWbk6UejEV5f+GEvCIUGa7D7/kQEHukAaPnGWzeqBEE9g/A6BYlj3cj+AHRnkVWMQ40lWCP1tStw0v3yolCgcTZNo3DdE+Jm2QFuGRUjh64TWVKNiklQGCN8+pydChOehJucahfWYeSWxrglpMijyBQOcKSdcO7P15so4bC6edftSJOaw6jtEhY3HvwpsLLBHvyzgOwlia/hdeDh4QOE0DpG6iAHwwUuhj6j54cLiKK40dQNdpqFiVUFNLaAYwFMADk61Et+vrNO2ABsSksEl/HCnr1knfP3PSQgNVNWGouORsP1FuA++ldEP9mdRUJUKN7ZccK28/Ad1cPBLM3J2gOQfawkK0QKqr/psNRlYRgdvhK+ZkYhQcD8DVYjn1zfrGGUAtFT/u6jde3ijWQ6Up+xAQJzllvl72qsCIJnUFW0MgTAAUuMowuGwxnjhF4TTbRkdiPacly3Gs5AjjodJCeXit3o2JX4/w8IoXnu8h1ccovIQzT6wjXibWOmv9WO/q9kP4j4q/4HDdTFXjtx5JcK1OvDfQzoSxkjOXoIaPVb9fieJ4PnypJ/AP3hqo4/VDz0yLVPeQ1/eXMfiEU00d24MxkQ8dEauPRmM1FRidhfidnwvr9HT7IOP6/y3G1Kx2uMU3ZF7PuMffFFZv4j+tl4GYXYTjBJEPzhHVfSPu5phkcBqJ2Wz+zBbozX/1SeJ0ZWYd81YzgklPnHfB5BADEb5nqzLilgIDxFcfaQTeipgBlIZWje+B5LL9yjiPKlOkbPs0fj8bu1RkMsKk6EdXGy98P/sWiQe1oz1/4IcGr/YR4zEMUo4UbfRVZAkJ6Yv7fCFNmTaF5MyzF46C/e2PY8p9z5M7UA3YMjXfazBgCJpHTWQtr7pcUMw6IfbapdnJ73U2R1Rr5RoS9ao/ub4x9y6mYK+OpZseVm9xLRhKMKjBqKf4uNugA9xEOAivzxaXZlbvWx6/clig+AkTDKC1HsxCQaC+kieXcExczxQV3T/2T/zVoIrn1jPPBsmuDexpPuFGaazLQ/nb1H4fU1pUHkvlNxtIsYh3AF0YK8/PXkMP4Yx6kjv1wWYC2LpC2WXuxX187wT0vBLUlO97ZEcTy7eHqEyMogbseL5vsXjGoyooLuqWzM8ruEM7OHl5lei0lmybdFNrelQMeu5Pw7bPr5ENrWtGyH1sxOQ4tUEBJoreLXed7E/lemYtbk5Bpdz/WRRxOQo0cFkKqr+l0p4xWQ+1sLOo7skLqvJabkieYKrf4gd8Szn9I8teLi+qGPqlzUjo6W+ngRZWpnz29VdnoMaVAgMrd/vAbial1TijiG8zZu9FNCXKSinBFd+G7OLotsa96LT684HGktUuTxMs9v6tQT30QxddfwDiV26kUFQcYzvX/VE1Zz1mscNQMbIW3KWeQyn9WNnyUehxHLq4EELQSLF72dRbA9Mg1P+xRB9kEeEFo1gQoj+l/P9th1+/aaqXuiOnVN7iRzzReTLH70oOwaGcd1/Kt49yDcjk88B81ACt3pNgFsWM1c3lcUAgHivst5nQiInG3+SlAUW82KDAKc6rI93Nq6wcmfpqYTYzk3HqcS1oaMNz6Iie3u5f7ztgyHYa2dTcRRQteQY3xjtWfwJ/T0XiFqFhmZDjcySaAAgeg0WcnYbOGI7PWXFvKNAEF/BBL561Tx0xBDKz8NxJxsnIDHzPzeHxw7S0Rw+HzlL/TxO8Pv1x/UyXAJoJfIlTvwrxSgkdjwDDmIu4/XyCpNdmQFHggyD2WaI1QTmMJxp1oc03/UP63X+fPMpuw8X95Iztcw+Ig5rGx58Xqe/aoj92ls6gTKjormO8kC2q68GiZaHL46Xr99kAPvhTFDaqdwUym/sMAzh60sbvdAyXAcUDVZVHE2YTVewzenWjezEQKl0VzA17C+LQ7LOHkhDMtdwqbj9GTFqYia+289SARiXuAtc9UHCf8YozeEExR4EPNh4NwliutWn4iANoSlL4JH3AhjzHK6qp4NX8tL1CO4LyjVy+wTl4t+7LCp5F67yJdzaio8mPQTORUteF/+xc/kUyoEYGIcJ5eg1mut37RuR8QTRxVRwfnwXlax4V4sWCJjr9IxGInGIXzPkmUwTyCfS8OhhGAQS37EkmKM83pR96MgWk0NS7uXMkyR8QT4AxLmj0Op4qLlw5kdmkM3hWynRPdLwro/yj9rM7OtA0mi+BvYQTftC8B/z7acuog4lmFE3XkXS+Q6t23yTHUtoQu7KDtjDnhtqwc2QOnjiNCn5kgIz+j5ezhAiguC0/kS+bd6+LRHVQYT1X/0dBSuN1B8tKDYchyxunLpCHooc5FlQOKXDKqCMfGMDdD/QX+xg7aMopPRhs0m3ZLNwIvQgvPek5AVOJAIBmTnbQ4n6pSEKLo2A5NeO3iGHI5aF4ljbffErW3UC2yXmY0mP0egIgH7emv/5qjvnmUf7gUi07eFQui/lmjTbyuA2z8kGZGjcMCqPA71wGO5iych7TAosl02l49/N44oU4taNvczzjHsXxtOm2JREhKvDChkeLDPl4FSvYkAZ3IIgbEDZR4T7AYjMM+CYp8oAPu7AGvfIJK3866ASWR2aN75iTcBl2Zlc/uqDAPQ5lhcTv6JWdx6MvvHQN7OEtq/yF24PkyI6/FO1lW9tRfUj7qJCcq7qefaOgYBn/q9qH5/lARqxw9qOAHl9qewnkKv3k8RtPaV5D9vGgTycgztiq+2B0FtnVwq8rCOKX2IPDLYTpkvYoz0Xaak8zsdsGb+69jBUlMWzg9HZSWj/i+duaKdVKrebG85Ta6ODBoSzR6mvvV5wgrYITmzd+WlEDC/RLqR4/MhRs1d2L7RQAPncLzWBg19UZfv7NRD3AMNn5GSa+ZC+BoXleA7f0jYH8Do8N4inbIWJb9DwJYB19ZUaW//luhUZQEDgscQFgMrL6EruJoJ4xB/q8lKpT2BsSsaQfSJVkUYfA8uZlUHlgzeCr36JhVMGqEGDgYskH2bvgLxuRK4O7IAI1ZHhovIjYv8Cna1iCxXjgw7GT/vXL3JkFZIog9nsz8RAnJXQPj7ZuQd7Md1fd6VCwQ07JihocFkJUjStryhpjv/0/MVInCzCDhBnnBYlJIZsaVfHXT5VmUig+bRV+L3f4z+DiL9l+sHGC/HysNV7eAdF8BPd6BlFjUuFNToKcRd20SH68K4BFKouXoXIMmlm0VdqzyA5J22H2c672br3FfeGcRuWqM1PifzKytEjyHTT7yn+HyQz8nP+DIb1d1R1rkX10BCeE0xtEG6z7bDOyavmOGrPtA86U8u60JNEmwe6/Pp68McirPp1+qKWHzZmTan8GMyz6qXKa5pRv//FxmaprFY4NZcetuzFyLFLEFY63/75NdOOYwL8szViVZ2JkYjIH1qmk0ZpRcq/kywm8mDzqfpfdswvMhAQIT+IXqvIKa7KSxJ5WQFLgszyd6eEODUc1YexjxCWHSvwzY2yY8zwCfBxFZJjC56irAzQMaWzRtCcKDgcQYIB2CB4SPPA9rZN0e4JrUbBPrm/XA/gkY88/DFiFM8RQfuK3qC9PVaex3ulJQUqwI/iGyzUnm9J3patqgLJj/+4QHPwhqFdrS0xR6vrBRBr4d2CxA8wgQYYI8qq1sUoy1upefAcXwWoYAp8UpbDmbeFk29lDkyF/4RdsxxLKffO/nwP87HFDoJKsiqRnyUgsxq1wPV+EQEjNz7g2V6siNBo/y/XYjcJ31dDZe0EaAxWeSv3PzcxxcvDDiDW3cMs5ES5X2F635cMNRGCsCC/ssvIMvhGQ7rBDjbWyaossCw/Rl47q5YWHRWwqXYthR9zAL9fC80iQx9LFJolojhKFL5Y30lJyMu1u5xLhabDq47sHuoQJH3eum3L3afUyWiOvvWo/DGkIyErF22WkOqnfJ+uLer1T8tLBpSZIpAVInpZzAXRzBcb6VSICNwavsTeghuKHKWIxRDEKIi6FG81c5uyIBakXATuPGZGIgUEST8xGtdtF9/XP2CJk4EPEu/XDcjIn8opiOre00dSoPIp3Hp5HnKBAjhtQZE4tbHEDrkbfX5XBwTFAkwW7tjNh3vcBRuOt3oGYE+JrTZycwl6/kz1NB47F/Pfnqbi7bMEgNqOSy6Q6HQ6RAINofrsUAYHinuUdeBsSEy35qzkV5MXOp9GtK+sKG7Z84p5aCIpUqRpEt8vZrBLW2mfa3h50YuPF8fBxeqMK1C/BhYDer0u6VUDAVhR9XvnKAU8AaTYg/NUoOw2BVaH0vG+kPDVB3zhKj+eEf28Gr45hTn/bs1XfGhATS8bDbLCL5Vi5saAGvSqISHuMng64l6qXgpAJHXBI5CSxpJ/mlMvZyIOuj2VBxHULlUbAFrhtpwQeHhh7iGnKjYLVznsMEd1aipfXAqSwTqxI16twR68iG99ZqmiOW6Q4Wxy4A+xD4tPz+2XyEvr4XQCioa1aql4iLIdD/XeX0ZIfR0ZnvzV+79NLF0it1DkrJZEpnLqYa2FfesaVlfOjE7KLiIA2qdLhL5TBDCACbH6ZM3G9HzIkpwHpplR5eH5UCK2oBQUTPa0J12kRLb7gpAIXO/3cG1P6Lzpku/DndBpAeICtBs4abcYY4+/sMT/qV4xoDuzCsOsy6QAKvosOyTB4eyXypfSV+uqiYYwu9XOqOTPqQ2wZdelQ1EotzzbpSOMs3RiSs9F+eiBX+czILKWNYkbA29NUsY3zDED+wzjwx8AzcRKKOtgyYAd6TxsgW5R/Ept3zhWIoN5GJZT1SpQSsDekY+fbOnNsgouX3weJeMqZjZ9SLIsAvDzOMbuWyGr3aQ0vz+v7QBf+Uv2zsCJppBD+4W93HJfLS8X6gfki6/GNyKp5Ngg8wLxH9AakJcc1V2wFe1so0AlFLr9cdIeQozSLYOHJdHbiwBe5Gn4W98gHfiKI6IfytHSI2lCoCRkEoWWCn+nkFPh/A7AGaxhVfAKrluhI4M3d5tGCFEKrtER//jVf2IrSGDm2gVDBmVzG6IAqOgv5/sPsIhCDle7pAUNRbFaPHPGf9Jd+hHMyxMN+ad43nphBA/5kBVKdg6zQ/8kB5u0U8j54ane2bCtv/i7joiA9qIPNH62EDENuY6DfrmIAbWYEtxZ9GJhx75iHib+IbUmsqrtr1D/8mMjAFJRP+w+j/zMRVzmzaO2YjipvJepRaNMauKyUemYp45/B1JJsYdfoeGAajcv0taaYe1M8GvkbFkelICSXz/jqipk0xuFuFYESND/IlBiV13XfkGpCdQjrVvAFWA0cIFPUCfwMq0Bz8vYgZqcJQS2DW3d0/lqqFqBRd0fNpJ+QRFB0vXJcFxOaM278leGUJMHFg9FQKKwvdF83b8eNe454H/kxlTCYtJ83Rtc0IeRyjl293sDPQyx8f8WTEQEfF9qdE5hPstpoK6kaduzXNkV1vFDARvTX/19SEohux4Y6AYu5JyLoAgKYe4vzpJfbD66RC1Mvsx5UJjXirD3kdOndXzNS0OgJ+BX/hbGqX062kBSmgiwLpNaPLku/TiPhi/J2n+XgFiasnLEV5iZPmM6itXkjdsfqdVRk+etYfEGb0ybRNDYDB9/OrGVbmJvIvntp9EtP+6eoAtZl9U98AyIq5YGEOjDk5jUiWSDRmIeYIF25xbfDwQohab7/yeDQHIvhwSYWqhS88fBzfr7Bn+2RczH/CnIHTFCqVkZGolmZ76j+HfAofmMNaMqbCKEvQnmFFhBuK+5OG6/ODDqh5B+3yaEKgtsgqiOJbpHQqHuVu2PAOR3ZfjzaALIuxK5NWqF7Au81mgw54j0F8b1vGHZLaWKYV/JrDY1We0lpyyQXnVGhKc59VzM1uJRma0aAZ2KQeKdKKV97db0CgHIAmeKXp+y/dBSppXIOaP8b/11Uj5HYB96CGt+8nscAxvN3q6nEA62ikRCN/YneFXYx3VxvVFoUV5LZtq+h09Uw3u0zhwinfxCOZV4FDBA/RT/syS/OCwlrFivjRW5IM7praWahQgLFrg/N/Sf6kpFp1zEAnasMgLRoC96t+SpC+ZgTvWMTUheCHQfPuf4chPQdouOADRlqhWMRw2k43OiIZIbCHz718KEnJZvxySD99B2j/h6m1o+KJ+Bt2E2CQKvbub7myyuoyTvKq2HOC9gSuOcXfnWBl1rBe9+MugLaCwbXi3Y7B3XRlkL/eU6SkjroiosLSZHBLjvSfH8ZMQ5++w6UzyqWFKejbq31Ko2y9g3vQ0ez72Mj5Wq6WDmurjY5qblMKKaP2b0FGmYgfyfNc/PlFseuv4xo+GuSihDq/Bn0ZS4MBuQVK3uFi+FPzIXYspckkL0kCdRfzWFLPtEq9JhOkv3EqVseGYSEVICoAC6TizHQUda/E1HgOk9X8fa6i6s9WevD01A0ZhO5Xn0p8+ybpQTxte3EPRMKsOkEkUmIlmo0SCyTVkcpJXu2Q7xYhU2RWaFHCswBHo+y5cM++WKvujB0lVfHvY9jfwexEmuMD883Sl1V+xfWiTwQL7x+eOG5eIq6psOf/mV9SUEbdZ+QynmYtUBo5J4CP0lPY614mI6zjAGSxHGmHxJyG2g4vkB6tkW+AAICYFgLvwvc5YnVvDBihKU7tUieffwEVIyxQXKv/q8m+gGEp00B9FY7Uhdk2XPCue0qhoOXZOU9ELHSjU3isTNz9F7Ps/BAEa+IKgmbDCFJSjVMtBgfQmnk6WfZCaJQUc5YfMbHrzImCVAu6HJ+YhpO0Qong8EhMTacHoWTP8KRYlhwzSKn/hWSlYbGNfC72KtPPwPQKguP/PM5iCyYO7f9b/SV9iL0PkpM6kiF9jYMGLRPSRKYDLM7bW3jm7+7fmBaIejwyODo4z7PfyTO020cL5cthSyzayMdRVh5PRrzSihisgUfka12YFWMLhoSB6XT18RIukaFnyzt1VWVBVd3rPoh3efHBEXiFyOWrL2hhocSBeofj5lVmtK8qghlOBGvSxyfF4z0P0IW0IKlBqhVVyRH1wcfBMKffW0UMofs6Gt8va5A6t+fmvqlMfH9o9AkK9Tc6ARzsGcgCwrJQo/0AIoCZEGtAnAAgkKEU1fCyr1UPT17qUq8XwPaAqIK1u8xE2R/cvuRIaklo6auxePbvzn64/fmpLcM86fMi8hlwsP4BgKAOI4OFwpjBkyQI8YKC3+eY9PaoiDBtQSbdz9Q7fV/OuIqoKI/3d00CMKgJE/mR7Oqq/LO7d9+T/fvPtkSt+kYIRknA/wDeDExn3iOUDCKJlHJxIEO0U4SsIAEAGdwSgSeNG7vYum/B4Loh0Iqe3OvJ9s+qby4twLO1dmf//hM5o+ET5uKEp58/J82Q5/zQ1mkidcYIsjWDIzJpcRFxDJHKawE0tnMyXGJYNUIAd823H6MVG95dTGrg5VnRQTQmkya3fYdc0NZbnaKyeP7lo048MXJ2eO6hfp64aisoxH9OkRiGmpE+wiHQNRxal1GBJNqp9wJgzKxlGEwu5mHCdpr7jRQiBLOBGiOIG0zZyR9K3EHY7oy9bTU2iuvHtXe+nYzo3bN2bPnDF7xgevvDAp7bHB9ydGMm4ki3vG1felQ7CsogHpSSQIJ4T/RXgPuRNb60rKquubOqX85Z69XN6pryspyT137Exus8Fix2xHfYNB5tytpPrgqjW/1rvGdZfJ+y80+aA3l2wIfBTv+WFaalrKoB6RIREhMifXBUvqGSOF3067lTU3VNbVNHe0lGm1N3KvnNy3/WTj3i0GdvO8q4RziFfsKsFl2vLGlg6DyWJ3srqm5jadyVh1ZF723tzr25evXr/leGnNyb/eePyJyQ8NGZb8cErG2znLZr758RdPDO078JGMjEfV6mED+g5Qj5809Ynnns7SjHnq++X7S532xpqGptq8WyUdLBEH0RxReYo6ppiD7UDLUPw8qzGPzsYjszLi5epJU9Sz9q//8l84tH9+lhNfPJ6arhmqGjJEnTpqcM/evfv2fKB7Yr+07rEfvpIQ/XiHKJyxJGn+678tfGWkKjkldcz4rMnTn34yU5M6Jn3ixJReMbF91YMfSOzW40FVqmZABJjZfrEJQQo/fzeICExUTfjozSmZk6ZkpaakP//OR78fqOPFaZt/0KTs8DcDdYmK9L4p47neyBgx07ZHpEJKtfQKDw46hHnMS5hy8AdTGfkQQ5QIhb55qFK8DTefX/TJ1MHRXtF2dxn0HfDSstsWYQdKvaaPVaC6SRkEykRHWyNdQXjdot4IKZD3ecD3bcBcxwjL/xklMzn/r2OxBox68pcrb5Ycnffx48Mj3RGLUUhjcLemJH1q6R7kh8jDxmXnYeFy8PnAZABQSHeU+ZkCfG7JGp7m5mUDkVe6T5oVHHWxM6KQj+wAAtIqOn1Kfz8g8L3ZaS3o8S2NwNBUhibUskXLLUh4iejgK87amn/9+u3cotKK6tr6lrLfe3spdY/ZpAWUFJc0fxAgktCt4IazCnUVF9qX9PG5dpvsGwBPCA7VKw7Cbmu7tuQFVVxc0oN9VEPUj2jGj1cFeamNvMBj4S3mb6Y/viQdMe4LxjAKBgDXpV70fHuTtlFvc0oHqsJQnbh3v0rtf+FemXC8tXj5sz27BmdKFPkz73AZ4W1P+SDkh+5ZLoql7mO/3HS+uFVvttntLOtwYMHAEg/crsnIKUFN+EMEtnzx2ACoS3IFKyPMJdFrKRtbJOIFH41UinLiHvcCKUJ7PaSZ/skv/8xbtmbb2eKahtYOvdFidzjNnWbC8xxtTAN/6gSe3Hb7N02IvB7Ma83v6WtCi48PQfcso/Y6Ckbp4+fvHxAQEBjTd7D60bTxE6c9/eJrj4978os/shes2LB97+FTF65pC0qr6praDRabw4mxRWew2lmnK6scnWXHct4cEdTVGAvuq05OHpmkQPdAlzudSR9fX5fUvj5+gcEhIaFh4RERkVFR0TExsbFxcXHxIo9zYRB7bExUWJAf05WoQQBWUDggLCsAAJCKAJ0BKmMBeQA+YSqRRqQiIaEoEs2AgAwJZAC/5Casx6ce4/L321uV/DL3j4++R7Ay7Hyn+p3+j90vzL/5HrB/UP/Q9wr9T+nr/d/Qj/R/9L+znu9f9j9lffV/WfUJ/rX+Y63f0HfLm/cr4fv7N/1/R+/+2au9w3+U/KPzV/I/o38/+ZPsGY5+u7Ug+Z/gf9n/if3U9rP+x4U/IL/B9QX8q/pH+o/Mz3DPse3Y1j/Vf9H1CPZv6r/v/8P+9X+Z9R7/h9I/sb7AP83/r3/H5Ej1f9bPgC/qH+R/9fsyf4v7eelr9D/13/s/13wGfzr+4f9ngi/3QC+pQkZ3veNEC1Tlwi5HwMaCOCv6r/B/INbAF9PZSvCwlTpBL+zcQqGb8MnUKnmd6slxIGBmxaUNjIyQHnByUcAuEMHT+9TFE5b27DvYx+ODo9mxQ1ZCCkPlkemcemoJLKAV+EEiU5ltOLzQc877dQy9n09MpuNV95fYhcDhWuEAbwpvZt7sBUZl8xWWL+vGp6vxbMksdsPG+2XU7DuPlfGWM2/9rgw4Bl/S82cuEX59dna4bp1pUJ5CMd6IJEbE9I4cp8L3go9mHoYyjK1nY4uAofjhUj4/Ys3zt6hpnqT87n3ZJMIIw8yLYOn/4FR2tP2EKgHfaYwtjSE4u6QMWrk+XU3QPW5uxnfn2TnpgfZJdY7Kwe0Wrt1KSp/JjRGjz8L5plhUD1FZaSMGkFvWcR3kFWKZlc6ShnfLmh52GQqPYecwdWnRkHjSmE0OG95hb5qHJGn91N8fHf9OMNnWtd5/feA/auhVIO38HpDb73T4AorjAinaOj6HecQZLFy26DCQ3lDP3Sz9NuSF2knPB6GXqTGIxzM1k1iOVomV00g8S5Yu9cmeENv2ZmPMdDsJClOuMkealcLoVPi5z2qimAKjT8sX0v5UmB8HxsvoHLnVB3Q5TB4ynPvsr4xjLP3kZu5z46K/pi2gpgr4VJ6SMT8QgYaCtyoQK3usS73Vuq1O2sVxj9zz0ezU0IQoIVkqn+EmT1S3xIxpBcHwPe52hGjpQRAEe2fgh3JjRoEPh3PMo6/8ZVqfZ53mYBxaZjsGGrBdeySlIf7cmB/Y1D8Ci0edFV2Qe55d8Tkr+2ijqjkzSxdyHtG/3yu8ffhQ8Q+FF1FHej1sb/izvVkmSXj04X3EKd2/66Q1Qeh9+cc/2xXKEaMA6JhHbLf0Uls/WLNWljuSwGl6CPztmpnTAwcyKKRlIR11w0WgQ0ZUkAhq3JhF4t5UIzxlGjMmXfkGLaE9Vpb8kcBooDMCgMxxjwjSmD79rvYg1La3pBN0lvq4y8Qei6OQBQzQAWmnXZXLWiISvyukirG9X5lLUDp/+gosH954d4R7rCGvWXa8IGRkjgu3W3ALLvDTsbiDDj5vCG4Vu+kbwMnN5uoOyDsbo/dPeKWJRQbmrHj3rnfGq/M5wQm1EM6xXGFgEJYaHixvOwgZ2wdru2ODfAAA0HW+40Zz6HI6BK4rY5xBiVwfuLr7uS9sn5n8iaomQL+1lJq7z3mskomgHi93wraIoZ6bxiB8TO1U47LtHrcsWJiTljmI7ikmlaXmFcX8JfD+WAslotOvZyzyWT5OeVj3GziL08RhquH3dAYuLQvS6Q11UvaYLbFsbhRDpod9wGR55YTMZ753m2EO70EVg5TERH9UaHWxK8wcYJ5AG+WCy/M3FpsPYva0zbskqh4uHY24NYOhDzSe5KnmkBmYLvcuW1NZ/wJKtHYhBXtY5tp8CzcIMCLNsSD6NxwB9NlBNde5UADuGygbc8OKOBak7+SpwAd1lX6poJmV0y8WGDG94OVlZoU2EHPBpWvv+1O3cdF1CsVuY6vczshnRZByhCHelpIAwpYvNvETKdI3CU1Ki4g0ZbrmBMqd5izvCkjpmd8NWPWERFpYcB9cfMMsO5l9d88/7LA7NzQ9z5yJf7vE/ORpnDxHUgshgBgtiXLAVnYIG5Fy7BDSi7XgmuvdwLFOrvXgFzTwRhWWCR2x7/kr8avdUUJRWCFT7B6m5rlRFPENxrGkBw6DevKgeKvQhO0ewYyuq8VDErAXesMtTENFmKwlhOBmj6itVg2uAHPr2tXt078kiVdHoUchmUC5PIXxj6kh8reYZ24wC1uoLBtM4pJVvi0ah4FC/K/PtB15FRHb78DLrb2um8uo5gMKrcCho7eZ2/8PJoPRN1TY8A886+mb26bIEEresEisRhoOFIACnU84Vm4Qne7OWm4Ub4/1J86YcLR/gUqAxyME/PFmP5NL3gvAHI+yf+9eH3FXvi/gB2KeIirXh1QSBqMP5scG0OSTOz/QA5q/gzPCoNwF348TOutqAQCXzq3LN1ODrOWwxQq8C53PF7st80RgDLzMu4ISUalQxcEjZVuHFwSeCIJ0cuaMndja4+Cf9kT60V2NUaZSOV06aJNM6MuBuA2H6EoRjyrtDuCdyEUVnFmzD7FpV8TZhehnY0vRaDuTpNwJv7cu7V8BhIhgyrV1QxP5w202/9Pj3QZ46/XS2cwYkH1VDQu0NsSd0iI8Aj0fGuC8m6o08gmrZrmQZwFLkwFINvYduljAt/Erc0ex/nDQ7vW17Q6SmEj7945plVNd8f3+KTdcqrKHhBHn79EAY+gEcMLdGUcpjm7iKz756PkfKzdAsFKhWRyv4dzpD3fJyEqmdmI8H18lpqY7unl/6VTqKWm9eeYgLB6klpiNpy95XzygZEcyqpngSYe6fB33m32yROK9+8sfMzajzD5Y0RoOIIbMpEQd1PUjxntrWjSzkSgfcwt1XbMR8EQXrROY2PcvXIK/t6/n+EeikQdbR1IxS9VCStiS8WINxLR+ws67dxSGKJjWmNew1y9KIzdxhlnD31xuDcUhLHPW3p29ECg2wiZsFLZbSYp3NuOlE/a5RFUf3U9mxoQKfVB4hSSgM7WT+dJkeRrIInHJYONnL8108vt1PKIU/nAlC1pRcg9FoU8QPhNv4XKi1533WZSm5/MHoCwLJGSS7FXH6QXHxcBSQOjZPuvonDgqnoNWKPsi8qWDWA+vTlrB7ClR28ZIkEXxtIYbvgt48EJMXINPCY/EaiVobGJr5aGj79IAWNOXdbu2nwBcs138r9gMdYNUz3XByjGO2PfK///+nAkerEI61+EZ1UTJrUaMfe85W4FhMd5e6UxIB+r0h4JhvIiPmbUOFmMfu00RX8MXbPizd7oXiLMxW4l2JgTZj8sw3KKkp9NjntX37qATR4e4SIZe88vMlBvqXXryI6KzKayyR4AeijqrIgWGlVJqOtZPMEeuMKlbDS0xYOBJ3QYwKm+MBiCwk5gTrXx0DO2VNs+Nsa/nJ2lo9ojqlhME8ygVCnd/LM8NwtR3fsryOTRAuo3I7/+mN0qqsNfyva5ZHqB4IZTNrQk9vtNGVSRrC8otmv8Si9eWhZnLzcjAsXVxIEz6g0z5dDzjZ+9hf+4+k8s0IZut0diJzpYch/soMzTtchgP99rO75xpwzk8x551PZUh81JVxt82Z3/q4xbaFqC42dg5cN15ofwhVIo/oOTeARhj1GN/eSG4mtOqbAtoZn/qsS2+I88Ac9nbVC4+akIEPYEljOYB8JJWIscQnn5bT6f/m/DI6PaN/dNvKQGp9lxpx265ZzWXDRdS7LZvNouQ31iSNv7HfphzsNOR3IS7KZe9pwwbltefA6nG0WALaY2lWw8hp1GT7p0TNg+fWyDBaPcHH1fmBXIa4PKaXjA0JUXoouI3aC1mAzGb0wO3z3ZnxtG1dNpImWiHdU5Mz/S8NdrfOBNmx5AKC0Bb77h41iTsE6q9CwMeLKQk29c5P+NqwAU92zMFcs31af0KjIS6QG+cXrv3WcKuJdDzDkVKqbsnlTOwlic8ZI5nXjXDRVPi23LyP7GWNkwL6rhoxjCJOq4ISOj2sjy/aXowFOVB5sLIASSO3L3gyREU3Ve2PdsLpfOSAKo2kBWxcH5Zgas6LHG3H9WcYra1GOEpzSpR8Ap9jEjynfPiMkOdUsEEFCJTOvGuQp55n5YjYH4Bc4w9y0bPk/3UzBm74lxIM8tsjM/3qe5RJMWRGFAlX1DGFYu0BympiR0FWTsZXymkCoegpzsDiM/9rmr/O2AxuFUlJWPpV7D3Q6qijEPoJExuX1nHCp1D2cEz088fIvpagZoykJfzo82CzVRA6lwFTmGOjtUHHMRk1vK8y5vdHwCa6u5OEHQ5WfFA1oKiTEWmrQJHCi/XdewqwM4HvsSWF4Hg4Hmc9H/orxgcyVrEwnTLVRpLWQ9eJeMq+/3iyt7HtrNXO8z9yvbZQHsjVuOjezh4hAvsjydAB2LvspTGikSWE6QUMvv6LSYXp3RELwWp/3+X/yalCGkOs3b4phKO3N0rDX3/2xro7XS6u8vo0CWR33UiCT8bC+diDmZhpWzJCD1VK1MtQdfajGhBl6VhZyjmGZ0ulWRrGSuv6CBqDU3suf6fGyD1Pp3HoJum6KA3jgGngx81ip3vVbZphwosw3NXH7ZfnBQZUkH0JSCwOnnMIteKHVxtikLU2eS9imOEuZp6SPorWi8xAI0GXYfDbujtIgWcc+CrX4J+n20vGIJfWVw2kQSjN9OZ/Vnwfwtp2MZpedOS9OTR1FoJ6QsS5oy1FFqx//3S9VesJf45JI4Dm73gHr/6Y7UWfT6UJSg7qzoYdVWg4xnKBQwNxe4u4fwJTEiUxuIIeWKFPev7RTg5E3OWhBT0865Wu9kuOfNsvSwV34IZJ0OELkzbuBkwqStLLnPyb1c+h1hPUFpEexyjxq6J6jdRuhAu+zHiAcO7vODLXOYn4CmSCur/sgWMnGkw/388t+RdtwaFTf3WmgvkixeNyeWzlYf6HHXz+yB1z+hJ7nEoHUi86/fiOfx/Q3mVtKx2XVB7wHJ46qAs77y6uUFB39vy6JRdlHekv1SlCtIHQh1seT8MDxcA03JnsjXHKfHuab5J9MLX3u42Q1BcacJB55bL2LvQrncvXsRCGQqVor4zCII02p48ydIepkJu8eemjMoGUEC5y6p/DVPEgkroVVp41KNghABLERtHqKswr8Y52gcB2SmnFppSGc5DSrKUnLcomQYwDPPzCWr1j+cFwNnE0EEr99ecG6BYGRmXOjSnoU7zRdFlXBjqyhr979fkekGciXxmgvWtlbZy4xUnrwbvaum3wRsdBlsAEQXHSrq3d7z1ZOyPQn72YsutNS9V3DNgyUl66z8cZRsgrhhiYGAOV1fTAocp1I//Sgf1riZ8SVQwHNZlG0DGUSKuM6K12ivmWLB9oTPip/dkqgSN5CzXlF37tz6HHP9Yh2JQT4LGXfKwb4O4IzDC2rXeP/ldZNEEYKSkhHrVevH1zThCJcYmPAiQhwIbRrL3HmKs267Bcv0qXxtanyc7ApuA8atxnpzvpVrNVl+C8CILeLll294UrKkJr8ERP8BWLrvIKB+n0+H/km8OGzWds41hW5wxQu+UyzrloudisU2RmHxcYdqNVi/FWsNlTPAGAKvJuvjkXniQX5RZGZZJAR3d4VMoWy2BW7sj2lCv9PkhVagZOb+yW77pmg1tM187sPWPJLrJg742cgkt4Bk0bR2s6UpZ51qSaBMRt3687GC404rL2/PsDd/J/i+Nj9RaKad/AajnAnA6Q0DIlfopPBkMF3f8I9wO3xivIug0/N67ABrxfxvELW17FwpK1tGO92gJPLZ8j6PGfQ2lTcTldhapvichOfT3vFXgKqvk4ngkqiX+ugT2CyvC3F7axzzp3UVscxSpSS4mPDqpmPzvCZvIo7ovNjW2dnPR5JKk5d58prZ1+RhHfgQK69y1KqR0n00f/tXxdh7tvVTNZoAOofLAtTrPoB6Mm48I7SbYffwRYGR4SZQpGeobwblaWfZew5fzjU2nttW3AILH6zgdYQ6xAYoBv7Geg86s3AdNKfcra7IOfshqave/TdCyO6F47/azOpWCSW+WjMhBQ5NmbTJxVyjCN85PiD/4DfeAeASyYHepMK1KuhqpwazITf53fa0HGU3x2RDrqsBBYukcP635dNnZuT2dKZZ3QuR/kXlTn6tt3buuhudyZdui4V9WGSXM2MbE2JNuP8oqDBIIBdCznogC+nv45XyYOWSHtswYt07kGM+jAbkSQNzO6Xe/1Y0ST6yRmOHvabL7HEEzFwFBIx68Vcx/uGELxT+xZoUUIRGAD+yINTJXIOg7KcuzK65XSidOgSLtynfvRx67N6sZw12cR4m8ObDAK2M3cP/vH28XcQlOYuqypH4SR2R9ZIss5aAMRmnGYGK+omcvH73vjBRdNWw8rqwqF/UDljrs1lRKMtH9hzRJHj6SfxOzlLENq4XuJj50BgwXo7qQvTUkUSD2CT0Uyz/+ysKT4TpJO8p2osryKE4PxBe0L04Y/vz6yLbCe5kFTjBofLkfeeyEmAm/Pt8sLrOnq6tsHx/FN+VnF/xr0hxyLsQlZwxUhzjSk9isN1R5qJ1phcQ9daJfn0r643LEUPLaoHtYZNL2rKvKbgeSUg7nkzWIOQapEkYZ1NdG0iyM7oqdEOqIZSIKWqKCEYPuv94RIgZZDu09nfRbgFHLG4PZvC47phDG0wobxw8HiGlLeV/1/2DDgWEMDrdtCAFX+vwoKjLgGGthHzZZzx/4H49Zma/aq4SClLigHSj9qbniskNIh29vwR96exEyp+N3DP1stVv27DnOyZQL0l6zxYZvHAFVCQY1T+WQ1w9XBOkq/mjcUFTYaTT3nhiQYO186b7FVa/CbSIIaK7eOr/uSKbelLtuj5caRFjKD8Cmz9qUm3Kxvx8wf97mw4c+/zHC5jceNIDipayw2lFsAN8k5x4D16YEyoAfx2OgCvN7KqWXvhT/ur3UAuvkPP8Mi2J48MBNQ3hNTtMyYoWBQUKyZyzTHsPZPo0Le4ap6bIxC/KscbCtoq3esrhyj3i/XPA5bTT5KHQOEkEznMhq9pB8IHmuXp/nu48ozR5vOtmehAkjfRBFUrm28qylrIiFFEisspoteA7Fnp+DolO0vt4uM/zb2eNS4WWRknmBGhHYC99WWIN6wUt6tYRZ3pYyc4nzYZ6slvYzbvSDKS8nHLcdnHsTHcPlDwQLVA/yd164E/HO+xwMceA0IjFAx+5N3vxDpcYWbJ8WBqfinYDQLfOzfuNHYf38NS3mJvRGXtLIjU/JciYi/Bmtf5N+AnaeDm2Buj5t871sSFvQjxvC7lDO4ZpNo7e+oaD9jWniPW27C5mDzLvWdXmR63wIUg77Q5DVFOaUdsNCg9xHWO1MKCHggFISn7yJ5JQ+1oRW4IO8EWH2A3N1mvEtJ1vfDC2N9s8+foEHxp54FZm1Vt08S8XhTOabPUMc72UqSZuQzVoNQYTwZ4+o9mbW9fBDoQe4P2y7MEZLddvbUQn97NLoK3GQBDmRLBZPMjxGGayzK3trz59WHM8KG5q2huIbQqRUfkg1UcMUbG5Hn5gmRuxY/7L+U3s/+lrQSz8M4oUxQI2C8aVLvd5M+iaXDK/yZCzXEKceuLSeTXJM2SvAXBFgy+UhhCMbYYuYKD9ml87zaiLTOFbPDF2W6iOrVRVuQBrUsPZbnriOc3bdi57QJY0ikZKTACM31MiBZ/UN5H8RZ7EUgk4GeNadu+feO2BcOIdH3YQ4iqV2RzDx1M42Brm173xtQy9rnoese5VE19c+DBXZTu/LgjmRrK5z1+b1A72lp+6W8l7be+iYeVw7G9cQhOQwzX30N7Tfz56/8hYenn8D7bZz2tvt879Y7GwO4bDtyKpPg29eb9LKiSV5E2+FswR35yTsHu9gCU8eEg42rAeWUo/8ICvbylVUcMc97uzUZW7QSJSRl07HdW1nGTey/JowWSNA7nCXUZVSv5r/THVUeetc4Lrv+usoFVrAvFf6AMmMKj4xLTCBFqVVgvHdpY4nwYVc+WjfeYf5I+BCx9jP8uuW8EMbS7s5hgaTlsn2c29dphGHkyDiUhVYWeVQ1F4OUNvxOY1ezgKU/PrMNDMv4ISFmkH3K08j1z+UZd+0b0bs7+zs1GX47FkRIkGgVJpH6efe1KEpjbc9sZf7DmM+luoUEodnki8SicnJ3YOvnJNjWb9X2iWZPp4xi9zbxyX0/eeET9tjOVX9Oay+RWzKrwqXt8vvsnuDtoTvMcB9rAyMa0OIv0mD3p2wYeii9qhS27fkNMPRJsPz9Snc76Cie0iAc7UyV4irR/Jdu+DwkqgiJp/wpM8P/cXRlGU57+YkIt4g6wOcKYfxIrX9KBQAOlpBBdk58wV97YFQEB1DLN5C2z9QzunylG7dSU/GPW/wbJymtj/v+JVxLPynX4SOPsKkoUPUE0BImbeQvtpPfquSfZVXIY6fdc6ND9X+ufIeV+/OKZnOLRdKTCR9SJw8gv6BmUJrBKb0GwYRoueISip3SKyQv62793+dVYAaykT+Bd6oFPODdKiH9C6hcYsgm93+7shDQmlxbrgpZ3MBxxdGKUB8mx7YyP9qp2eWfsV2m/3ngOABrqSaWGBXd1Qkwmc6BfoAaeiw6a2J7vIYCFypXsP+lJu3+WZbQSvuhEiQczYG+nD3wXSYOHxnRjMZuM15/mBQqAZcL/S0yFi3/f/Sm0bie14OEXz5j6EqBC88Zwou40Zz9DjAa2Rh44VcczuQknV+bhL+s6p8esAhvIB53arbRx5KVXuTSJdDhEb+OUG3M1oVN9a83yrX+JROKkMlErjnah1RmO3yJIhk7cSgyWSWnG4ghJjBh8CvRC/C0hq0T3cEtNHg/UIzT6rDfDbFrH7Dt00+QbYeL+WDMXjhytLh/MUcuKML3JYf2y8Sr6y4exj3U2zrAItUkJ2XylLi9Uf3uJ680fc8XCqm3mrmpiOJUwdk8Ebq8heZF8/zevjqWQRv0Fl7RLgm30jWtLzX9/sVJ1bkcNhsFOsWinbJ2FhM42Eo3VQMFwFqdlz/wNHT/ZqFZI3VtJH8JwHP1WoD2c/5MqYRVyQm3OEFq47qCGntneeWIPEj4MrEer7yiR4kwOgwR25oVZpZ+p7qIKqn4nrw45DdXbCEhX1y69UUEnMA6yZvg6nFC6mSLytIfJd9aOYDAE1JotIt84oLhKtfs8kn04YK7GhrLY3y0tm46WPYZM4MNI1gOhvO2pIcOKYDSX/u4o3kOf8twSW23wJvHAz92n0xZlUETTLnxjsTTy5O0riad8Fo70/KVm0higS0ym1RpYcjs09fJIWiFvh0MGuCbBr8wlTC0XojAU9ZeBRJF/a+nc6DpMljQuqM73vpP1FuWQLDtxpURTEq4ozxBIkvdwdjpSfhFzvRNXY0cOF3rbcZZ9gSBmbQopaSRg/+bO2C8Al/CcfSqQPDP3MWAur9eKOZ8KJ5YL9A7w8IMEMAhmISBZzrqXf+TOcrPZoDLsoGS03cJfvpZ4ZnJ8zkm1LcfwgmZzHch3rRu/MEGPygQmK2xjead4oEGYfdBxDWXLQbrxW6BKGLmgf6LoGj3Oorf4nuVPAA/YdnHY/w/iWep/lirbz/QPgCmWRKDF+zyv3UL38UrDFO+ALt1Cz2ZSLkx4SqczcfDUO4uv0NifTEYeExm7tKEkEi46Gdmp1t8mc8kdfqYr7Z2GgWmoQifJp5L3HnDb6XozlAetiDUwhp7UwETrPT6BCF8oiDKXZr6DrsA+52mD+shs4i1O7in+5RpNIQJuhK/U5PNLFPOmQG0w23mtnCH/W5I/cP5bkV41o/FYyHd/LAxbRps8spouR9oMPna3vn0YT5rTaYbtUdKBvzaQj6avTi+bSHyrXo8qOr9h2CP37GIv2GffmgsyaZlkM6B7xst7vCQ/lslN/1LFPcn3swKyd7EW6H1hwlgdb93/jPcf4M5cQFhgX5B0DIRBmrcFY6Fx+rwJnyP3cP9im9D5VPFfWcRjk/Co3BmS8In3LVjq2NHQ9S1G+eo/1ODmaZkSgeTaWF6TX3Ny+AN0dJ3l6omf/Tih3i5PWxLbIvHRnKFElhZ2KB0g3m0KeCvVu14ZVS+wxJaAOtt7tJ4HBscOMfIfjXSXl7eWBnpZUR7ArHrTlKE3C6x3jsb1d3GftgzlHMHYIbTxr0bbSxybnrnv6TYcMUYBkCdEmvMbBcx9OnfoBYSV22tpef7+GDslQfX95qp+x0wtD7eBNT78Dn/5F04m60JHb7kSQOLK0XGdfe7IUYifLe5e+pCCOH1XDMxoFT3DWMFe/kV85WidvpFsPRrJ+Ws/eatOhJa84FfCIEkdwyeaWgYPnF/+3dNv4v6N++MJLY+ED2dWoILhK0FgsNymWhJWZxybA1uW9nJrekwUqetQUhz2VJhFcx+/n4ahLm8Efs77JIn3wxJrp2KuG4veFjcwmXgF5RxIbjISN97OhtcV2+dTWNlA4FAsCKRDJF23lo6s9/0rmlm0VUyXPx+Fcgzy/uQVoFXRdYIKTSfwaLSI9tGWZWKl2OUuH7TbMMhKMq0qwKcHDGBLlXQ+qsOY6X5jiKWeGe6Fuo4kby7QKrEUrb3iv5LaiwCrjkfEH8g61GVHywCJCFx05R5EHR3keyeHlbThWKC9wNRZPRuqbTzEWOdywqROEvwWolBPzlZoVRrvQWryCZKrnyHM57+RU8g243mAO9lL7nRR8igK9bImLF35UaR9zAQxVXoIaSXH+eGmE1x2AEs4uxAfWuTSJ0zbBEkMZQQ63Qfd97rjPP9xDNipyoCbp7kGuKoDihUj3xW4hhMHPLlB3QMfB8R6dERxXks/LTzZoPJPAZCAPvRsEsr6QJzS1KAzFyP31HVdNCZkyxg/u7LiRQJGjWv8cta4zlbDGRYLZs40yBYn575qa27+jwKkYJaw3hv+cdCTItTvRqxyWrzjkEZfqXQEh0o3xknIrW2TnVrwhWyW6Fira8InQqimABdVwobVoKBXnAw+VuT6DeaVlHXe38AcQnqTemGky7NiUWmS2d5IzeL/kl3ZuxpFc/nvmuALPYhX9iJefkAkR0skmY/jwbbxsQyqNjuw7pCVy0gwWWrUV8cg7G5suYRpcxAva/Do/Q9bQXMTIGd+ibkc4CD3xheHZZM4smvtx3nN3bN/S+ziYvYvDYB+oAFF/UUFvHmOhNGu1blOzAKKJetC9OqotGfzQgYof2Xr90gDAeadUlNDdwKIMp0k4kKRQkoWkVwVe1R7AzgKTpBGHr0cNx6KfuAyTljRGg/nghPL813bjrZ3H639IsqYvFmB7QCnMtPe1fcfjREDOUWlWjnnxfk/F/2hykXJllPf9ar/TD9C3jVDjK+2XeuekoJAMkpyEZcDt4sVMH/B+nwEwH86YNdiXtvqL/H+dSB5fY+s4QYY+fi521kyDYS1IMQe58yEG3PBJtW88KDEK1H1yvSMd7B+yJC0JMuC33kI9e269feWEVZgebVtpsy3CRwww8xBpk+or7sG1qvPl7EQ0tIanDmYnB3Y4l7uSoQ1UqJciXgqSIqZbIx1TQtGPth1JFBvHO0H20OJzeTGdaeFBNk6v8q/L6NglMlH69xI+aEWPg8zUVujYA66Szp5uHerlDVmcoDJzy1iJ7Fc/z4KN3eckgj/P++XBK9Uai63I51ciDID5jRzEp+TFjEJ+ZGsUkm9GPEQXjdw3Aa3oUEjD9HBN9/CpXr0vXpQUJ6kkPTCwavqbqPFe+eMz2BO0PBO6xySLzWOVlesg6FRyWp1RQnqHoRqW30qQYaqZuVAEwmgLeo/9NA185elW8nQt+E9RgyUoLjiWcmHCUnUqwKzrBksCKzcmGQOyePca6B/SKAplFjRZZJOyFTrwcBFkcpmMlJ/oIzt3pmQfqSvsWtBWFku20WvPqo4iYiFyjfYNiMgxMupexgV4ZEEwq5WQraOLT5Kz//Ti8Lf39REZXbHpzXHgOhh4CQJNm26fLW62NLth3g30g0Qfgpf4CBe70eoe1hkWdD/MSYS8G3KahGej7TNexctMFHi9cfrOtwX0EnLULl5IqRBNkp8ye0Ia9/4lNHqRcje1tdM7fjucdlXgCO3y7rS6DZ/WKhvZP9qYGnMngMEFfR0wj5OZLcO4B82tnI8GzKEx5B33N9lgqQrUB9+0nM58LwJlZbPUX/y5+bfIs5kB6L41tDXQJpHw9rJT8OMoS/y4BAgKa3AnvsplKxExPuxbisdlaKSnG3aVuWyleVTTIxlFb2P26ePwmo61/bKjcTdhjCBN8swLknpi2I1PITjxdvGzVhJdDmdinXdeZweYyVxfM995mBS7nlxAmPqyvIy5nhTVpPQqOX/XvoQH3NQCwSMySHj5cNiDXr2dCN6ooI5rCed2v7nz0iKpoBFVNnp2iFizUgEa9pT9QpEoUxGNOFy+j6zj3opuuuHslMk4UiG8zzPCxwtWYCrzoiSIKOLhwbqsiTaLtVs6Mvo0mAG6bDSbnAus8OoWOahll9wnEb+DYRVL6uYfRrGX/byD803ElaXrrK0DkyTaQcgdMRCuprFXkt5VVBvYXM2WromHnXxgiwJrpJ1VDFnjNk+HDpon7Tg9l4kBwlmol7hxc9l4v20jrqdtMN0DG/dfm2pY00v+5tIBvp7Uu/G6MYtz61vphBt/CU3vGCT4T12bERqbI5A0Y04nzDdAR5vZuvDFhjT14uKNq5ijuVo8krkUQcNdT4YGzDJBJ+arrkj/Gd+L3Afx+cL5pcjxx8wd6OGzL8SKdUjTpwSbJyhBS+DJkWkJPvSC3hPzWboJMHFEMdEqAPKlqCEJxw5qpamIwNHUhD4scz288zGsXeLoufCUd2qrgj7yRa/Z7ErTCZiO2586SMwSYwkOjRcu2qH8RBi+vJ/mjJDZOlgbWBTOB/hE5+1+IL4SU/MZw++Mm5JZ/xxW+hK4F4+H/pE6vHufCHa6UiBeVxK4pW5eBlxEMucLECauInGS2ixpJhd5BzTgRlKQ/MQ749mbXT4EMx/QVTfz7tSKg7irlkvhqQ6xniNGKTqxbMuqCCjUwnxIx3iq5ruXg2VAtGx7Vn9YIzoS84A0jdOACsdynX2Y+IKSOjAZeSvJGotdcKbhPWSxLQxh+kfYR5sra81hX/HHc/Qo1//v+iJVO9VcDd2Gy/+4890zU234ysQkwi6CqvIEynGre5F6//bhcOsRq59T5zTFCMR0VODeMfue4u/3MCiN8nwkMLBFKKpBWAaJeH+XXxO6ykRLTRvRq7LhMZOq+5H9bnpP/IpkFOxIHJ2X+nvsBVURjEeaf8GrrrazbcKNHhUz1OsTJWvMTrLd3OWtFCY39lpbvbv7HVbzYUYuqHq8AS3yjA7j9xUw5ft/31MvQfkXv81Wtu2L5RAG8TwaN5kuq4tCEu6W7JLiVLnaSoqvjdSv2W3eGdv49kVk9Jy9Tusc7g7g1MwMQtkkwGU9AzpcNxMeU25OIDcLb/N6OAofXbCUWlv2MeEP2J35Ze3ty5K7H2EO2U81zckVpIo9/gFjxCWTXI+oHdLL5uSQkia9ZGXZ348CnDKbYr9jbRN4Yz0ujgxt0lHL3blfsv54OFnQPk1WiG1opQjE/59EjChfVAzv0QKpRwlnHThywVPQV7kdv85xPLBV2g78riRDXm5+/rj7lyA3w6SUpoX+8bTutG9xCu5SbIlJRd+CcqGQYWJCjnzaThDTGekPyPQLV1oxdMCUVRyi4qLdNENGu7Flf5zamvTGsQnSKMMAYWB2QVFiPaq7F+thmVY3De3EhT6emOI/jkM0VzXMY+GJMW7meJeXLRpJ9QmWATcAId63qKI+w7OaT7XCWwNE1CCniyWtdnFUA+ANwdECiPeavrRqCXPcun1pg7qYd0v8bbZ2MOryl56SoXLPA6OQ1LrTNk7kGWxq9yZEfJlHQjxghOmaR9c3k0hfz6C5SZqIxRqHe5d83BcduadvInTk/Z+sIzFtu6Avl3ts+mOpnfraUGmw+nCt7PxI25lACw1IyLEwgIstnx4GXUsoLbvRh75tjXgUQiHOPtOTplaqA0wqWpemeucWwUDqUrixKahM6kJxv72alHE+Tbx+PYIRYr2WwcREuX3aYOGoI5sKF24UdHffQncWbwVAy7b1YCLM5pFDimzebTD46UHLFYBBN1nUPKMdwGXoQALpZILh8A5Y4x8b2bPMtRlqju1M6sMZDqZbxCyL+mEWJ0bzQYki56sNL7KX5OU/zX4lkAjPwFIDkB7BJKtLb/iuBPxMET2PHSKYbF8WQjuj5doA5cUVpLep0NTAvTSNGE2OwsgyjB87axrQQw3pU4wkbPoqIq4KhRdEkaX7LoOY+5CzySJeIA9GcKrBrU3j3xhffGZC2wlfRZD+aRlPbLEHnotDqALKCPLMFZwAlIf9TF9juqC4cqMgnoAFgSCFJdAWr6TexFskpxZBSlLBPrCTiEpg82jZAbw6QPueu3/Hv5a//5jUh1KrwJkymux4jVKQeIbNXv+Asy7MDjzKRpFhr7nSXjuievoM/O0mFe363eFc86Q/OH480UWPu7IIbl0pdlkBYKySeWP8iUsgFNTzPZOT0mOgBjPlBx1aXVCOluAoIoEQ5BaDweGH3YCwBuecA/tsFJAC6ISizvWBxjPuN5vWbWO1guJY3R9WdKiy7+lFu5TmDMsCUk+FAHJWugMtzmJz4aws/N8w9v0PbteroMGq3HZoEdsEPxfnD4rBVcKmy38aN/Gojh5v+GDrFAir00PQtGdgKSrKZHdBaSNscTT/rznOY0mKF2agl8AAed/9ALGLfwAAToCPAKUWY4W4AAA==\" x=\"0\" y=\"-15.13\" width=\"45.85\" height=\"15.63\"/></g></g></g><g class=\"o-ml\" style=\"animation-duration:26s;animation-delay:-16.6s\"><g transform=\"translate(1080,267)\"><g transform=\"scale(-1,1)\"><path d=\"M46.7 -3.4L73.2 -5.8V0Z\" fill=\"url(#ob-hb)\"/></g><g transform=\"translate(-47.2,0)\"><image href=\"data:image/webp;base64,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\" x=\"0\" y=\"-19.5\" width=\"47.2\" height=\"20\"/></g></g></g><g class=\"o-ml\" style=\"animation-duration:26s;animation-delay:-19s\"><g transform=\"translate(1080,267)\"><g transform=\"scale(-1,1)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/></g><g transform=\"scale(-1,1)\"><image href=\"data:image/webp;base64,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\" x=\"0\" y=\"-7.7\" width=\"22\" height=\"7.7\"/></g></g></g><g class=\"o-ml\" style=\"animation-duration:26s;animation-delay:-23s\"><g transform=\"translate(1080,267)\"><g transform=\"scale(-1,1)\"><path d=\"M21.5 -3L46 -5V0Z\" fill=\"url(#ob-hb)\"/></g><g transform=\"translate(-22,0)\"><image href=\"data:image/webp;base64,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\" x=\"0\" y=\"-7.37\" width=\"22\" height=\"7.37\"/></g></g></g></g>\n</svg><span class=\"o-cap\">Padma Multipurpose Bridge · 6.15 km</span></div>";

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
  +'<div class="o-lg"><img class="o-hl-logo" style="width:130px;height:130px" onerror="this.onerror=null;this.src=IMG.club" src="'+safeUrl(LOGO())+'" alt="'+esc(CFG.SHORT)+' club logo"><img class="o-pill" src="'+IMG.su+'" alt="'+uni+'"></div>'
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
  +oSec('events',1,'Upcoming events','Next on the calendar','Our latest programs. Join in.','<div id="evposter"></div><div id="ev"><p class="o-sub">Loading...</p></div><p class="o-more"><a class="o-btn o-o" href="#events">All events &amp; news</a></p>')
  +oSec('news',0,'Latest news','Updates and stories','News and stories from the club.','<div class="grid" id="nw"></div>')
  +'<section class="o-alt" id="s-courses"><div class="o-w"><div class="o-hd"><div class="o-head"><span class="o-hic">'+G('video')+'</span><div class="o-head-txt"><div class="o-eyebrow">Free courses</div><h2>Learn at your own pace</h2><p class="o-sub" id="crsub">Free video courses and learning resources.</p></div></div><div id="crsbtn"></div></div><div id="crtabs"></div><div class="o-g" id="cg"><p class="o-sub">Loading...</p></div></div></section>'
  +oSec('team',0,'Committee','Meet the team','The people running the club.','<div id="cm"><p class="o-sub">Loading...</p></div><p class="o-more"><a class="o-btn o-o" href="#committee">View full committee</a> <a class="o-btn o-o" href="#members">Verified members</a></p>'+adv)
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
  loadNews($('#nw'),3);
  var dash=function(t,v,ic){return '<div class="o-st"><b>'+esc(v)+'</b><span>'+t+'</span></div>'};
  if(!sb){$('#st').innerHTML=noDb();return}
  Promise.all([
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
  ]).then(function(r){
    var n=r[0].data||[];
    homeTicker(n,r[1].data||[]);if(0)$('#tk').innerHTML='<div class="ticker"><div class="wrap">'+I('megaphone',16)+' &nbsp;'+n.map(function(x){return esc(x.title)}).join(' &nbsp;|&nbsp; ')+'</div></div>';
    if(!$('#st'))return;
    $('#st').innerHTML=dash('Active members',r[3].count||0)+dash('Events &amp; workshops',r[4].count||0)+dash('Site visits',S.site_visits||'0')+dash('Established',S.founded_year||'2026');
    var ws=(r[10]&&r[10].data)?r[10].data.filter(function(e){return /workshop|seminar/i.test(e.category||'')}).length:null;
    var pst=[[r[3].count,'Members'],[ws,'Workshops &amp; seminars'],[r[4].count,'Events organised'],[r[8]&&r[8].count,'Campus ambassadors'],[r[9]&&r[9].count,'Courses']].filter(function(x){return x[0]!=null}).slice(0,4);
    var pe=$('#pst');if(pe)pe.innerHTML=pst.length?pst.map(function(x){return '<div class="o-pstat"><b>'+esc(x[0])+'</b><span>'+x[1]+'</span></div>'}).join(''):'<p class="o-sub">Club numbers will appear here soon.</p>';
    var all=r[1].data||[],now=Date.now()-864e5,up=all.filter(function(e){return e.event_date&&new Date(e.event_date).getTime()>=now}).sort(function(a,b){return new Date(a.event_date)-new Date(b.event_date)}),
        past=all.filter(function(e){return !(e.event_date&&new Date(e.event_date).getTime()>=now)});
    renderEventPoster((typeof BEV!=="undefined"?BEV:[]).concat(up,past));$('#ev').innerHTML=oEvents(up.concat(past).slice(0,4));
    if(all[0]&&!HEV())$('#hn').textContent=fmtD(up[0]?up[0].event_date:all[0].event_date);
    try{var pb=(r[7]&&r[7].data&&r[7].data[0])?JSON.parse(r[7].data[0].value):null;if(pb&&!PAGE_BANNERS_LOADED){PAGE_BANNERS=pb;PAGE_BANNERS_LOADED=true}}catch(e){}
    var feat=homeFeaturedCommittee(r[2].data||[],(r[6]&&r[6].data)||[]);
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
    return '<div class="ev-poster-slide"><img src="'+safeUrl(e.cover_url)+'" alt=""><div class="ev-poster-info"><h3><a href="'+href+'">'+esc(e.title)+'</a></h3><div class="ev-poster-meta">'+esc(fmtDT(e.event_date))+(e.venue?' &bull; '+esc(e.venue):'')+'</div>'+reg+'</div></div>';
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
function evCards0(a){return a.length?a.map(function(e){var href=evDetailHref(e);return '<div class="card">'+(e.cover_url?'<a href="'+href+'"><img class="ph" style="aspect-ratio:16/9" src="'+safeUrl(e.cover_url)+'" alt=""></a>':'')+'<div class="b"><span class="tag">'+esc(e.category||'Event')+'</span><h3><a href="'+href+'" style="color:inherit;text-decoration:none">'+esc(e.title)+'</a></h3><div class="muted">'+fmtDT(e.event_date)+(e.venue?' &bull; '+esc(e.venue):'')+'</div><p class="muted">'+esc((e.description||'').slice(0,110))+'</p>'+evTimer(e)+evRegBtn(e,"btn sm","")+' <a class="btn sm lt" href="'+href+'">View more</a></div></div>'}).join(''):'<p class="muted">Nothing here yet.</p>'}
function mCards(a){return a.length?a.map(function(m){return '<div class="card">'+(m.photo_url?'<img class="ph" src="'+safeUrl(m.photo_url)+'">':'<div class="ph"></div>')+'<div class="b"><h3>'+'<a href="#profile/'+encodeURIComponent(m.member_code||m.full_name)+'" onclick="location.hash=this.getAttribute(\'href\');route();return false">'+esc(m.full_name)+'</a>'+'</h3><span class="tag">'+esc(m.position)+'</span><div class="muted">'+esc(m.department)+(m.batch?' &bull; Batch '+esc(m.batch):'')+'</div><div class="soc" style="margin-top:8px">'+(m.facebook_url?'<a target="_blank" rel="noopener" href="'+safeUrl(m.facebook_url)+'">'+FBI+'</a>':'')+(m.linkedin_url?'<a target="_blank" rel="noopener" href="'+safeUrl(m.linkedin_url)+'">'+LII+'</a>':'')+'<a href="#card/'+esc(m.member_code)+'">ID Card</a></div></div></div>'}).join(''):'<p class="muted">No members yet.</p>'}

/* ---------- OTHER PAGES ---------- */
function pAbout(){loadPages(function(P){var x=P.filter(function(y){return y.s==='about'})[0];if(x){setApp('<section class="sec"><div class="wrap"><div class="pgc"><h2 class="t">'+esc(x.t)+'</h2>'+cleanHtml(x.c)+'</div></div></section>')}else pAboutDef()})}
function pAboutDef(){setApp('<section class="sec"><div class="wrap"><h2 class="t">About '+esc(CFG.SHORT)+'</h2><p>'+esc(S.about_text||'')+'</p><h3>Mission &amp; Vision</h3><p>'+esc(S.mission||'')+'</p><div class="card"><div class="b"><h3>Faculty Advisor</h3><b><a href="#profile/'+encodeURIComponent(S.advisor_name||'')+'" style="color:inherit;text-decoration:none">'+esc(S.advisor_name||'')+'</a></b><div class="muted">'+esc(S.advisor_title||'')+'</div><p>'+esc(S.advisor_message||'')+'</p></div></div></div></section>')}
function pEvents(){setApp('<section class="sec"><div class="wrap"><h2 class="t" style="text-align:center">Highlighted events</h2>'+noDb()+'<div class="grid" id="ev"></div><h2 class="t" style="margin-top:44px">News</h2><div class="grid" id="nw"></div></div></section>');loadNews($('#nw'),12);if(sb)sb.from('events').select('*').eq('is_published',true).order('sort_order').order('event_date',{ascending:false}).then(function(r){$('#ev').innerHTML=evCards(r.data||[])})}
function getCommittee(){return sb.rpc('committee_list').then(function(x){if(!x.error&&Array.isArray(x.data))return {data:x.data};return sb.from('public_members').select('*').lt('position_rank',100).order('position_rank')})}
var COMMITTEE_ORDER=['Chief Advisor','Advisor','Co-Advisor','Mentor','President','Vice President (Administration)','Vice President (Planning & Development)','Vice President (Human Resources)','Vice President (Research & Innovation)','Vice President (Finance & Sponsorship Management)','Vice President (Media, IT & Publication)','Vice President (Event Management)','Vice President (Academic Affairs and Higher Studies)','Vice President (Career Development)','Vice President (Competition & Seminar)','Vice President (Alumni & Industry Relations)','Vice President (Cultural, Food & Sports)','Vice President','General Secretary','Joint Secretary','Head of IT Department','Head Organizer','Organizing Secretary','Treasurer','Finance Secretary','Human Resources Secretary','Cultural Secretary','Media and Publication Secretary','Women\'s Affairs Secretary','Planning and Development Secretary','Office Work Secretary','Sports Secretary','Food Management Secretary','Student and Social Welfare Secretary','Volunteers Coordinator','Senior Executive Member','Senior Executive Members','Executive Member','Executive Members','General Member','General Members'];
function committeeRank(m){var pos=String((m&&m.position)||(m&&m.designation)||'').split(/\s*[,&\/]\s*/),best=999;pos.forEach(function(p){var i=COMMITTEE_ORDER.map(function(x){return x.toLowerCase()}).indexOf(p.trim().toLowerCase());if(i>-1&&i<best)best=i});return best<999?best:(Number(m&&m.position_rank)||999)}
function sortCommittee(a){return (a||[]).slice().sort(function(x,y){return committeeRank(x)-committeeRank(y)||(Number(x.position_rank)||999)-(Number(y.position_rank)||999)||String(x.full_name||'').localeCompare(String(y.full_name||''))})}
function cCards(a){a=sortCommittee(a);return a.length?a.map(function(m){return '<div class="card">'+(m.photo_url?'<img class="ph" loading="lazy" '+(m._blog?'style="aspect-ratio:auto;height:auto;object-fit:contain" ':'')+'src="'+safeUrl(m.photo_url)+'">':'<div class="ph"></div>')+'<div class="b"><h3>'+'<a href="#profile/'+encodeURIComponent(m.member_code||m.full_name)+'" onclick="location.hash=this.getAttribute(\'href\');route();return false">'+esc(m.full_name)+'</a>'+'</h3><span class="tag">'+esc(m.position)+'</span><div class="muted">'+(m.batch?'Batch '+esc(m.batch):'')+(m.committee_year?' &bull; '+esc(m.committee_year):'')+'</div>'+(m.bio?'<p class="muted" style="margin:8px 0 0;line-height:1.5">'+esc(m.bio)+'</p>':'')+'<div class="soc" style="margin-top:8px">'+(m.facebook_url?'<a target="_blank" rel="noopener" href="'+safeUrl(m.facebook_url)+'">'+FBI+'</a>':'')+(m.linkedin_url?'<a target="_blank" rel="noopener" href="'+safeUrl(m.linkedin_url)+'">'+LII+'</a>':'')+''+'</div></div></div>'}).join(''):'<p class="muted">The committee will be announced soon.</p>'}
var PAGE_BANNERS={},PAGE_BANNERS_LOADED=false;
function bannerCfg(kind){var v=PAGE_BANNERS[kind];if(typeof v==='string')v={url:v};v=v||{};function n(x,d,a,b){x=Number(x);return isNaN(x)?d:Math.max(a,Math.min(b,x))}return {url:v.url||'',video_url:v.video_url||'',x:n(v.x,50,0,100),y:n(v.y,68,0,100),zoom:n(v.zoom,100,100,220)}}
function bannerSrc(kind){return safeUrl(bannerCfg(kind).url||IMG.banner||'')}
function bannerStyle(kind){var c=bannerCfg(kind);return 'object-position:'+c.x+'% '+c.y+'%;transform:scale('+(c.zoom/100)+');transform-origin:'+c.x+'% '+c.y+'%'}
function applyBannerImg(im){var kind=im.getAttribute('data-banner');im.src=bannerSrc(kind);im.style.cssText=bannerStyle(kind)}
function pageBanner(kind,label,title,crumb){var c=bannerCfg(kind),media=c.video_url?'<video data-banner="'+kind+'" src="'+safeUrl(c.video_url)+'" poster="'+bannerSrc(kind)+'" style="'+bannerStyle(kind)+'" autoplay muted loop playsinline></video>':'<img data-banner="'+kind+'" src="'+bannerSrc(kind)+'" style="'+bannerStyle(kind)+'" alt="">';return '<section class="page-banner">'+media+'<div class="page-banner-in"><div class="page-banner-label">'+esc(label)+'</div><h1>'+esc(title)+'</h1></div><div class="page-banner-crumb">'+crumb+'</div></section>'}
function loadPageBanners(){if(PAGE_BANNERS_LOADED||!sb)return;PAGE_BANNERS_LOADED=true;Promise.resolve(sb.from('site_theme').select('*').eq('key','page_banners')).then(function(r){try{if(r.data&&r.data[0])PAGE_BANNERS=JSON.parse(r.data[0].value)||{}}catch(e){}document.querySelectorAll('[data-banner]').forEach(applyBannerImg)}).catch(function(){})}
function storagePathFromUrl(u){var m=/\/storage\/v1\/object\/public\/member-photos\/(.+)$/.exec(String(u||''));return m?decodeURIComponent(m[1].split('?')[0]):''}
function removeStoredMedia(u){var p=storagePathFromUrl(u);return p?sb.storage.from('member-photos').remove([p]):Promise.resolve({})}
function savePageBanners(next){return sb.from('site_theme').upsert({key:'page_banners',value:JSON.stringify(next),updated_at:new Date().toISOString()}).then(function(x){if(x.error)throw x.error;PAGE_BANNERS=next;PAGE_BANNERS_LOADED=true})}
function deleteBannerMedia(kind,type){
  var c=bannerCfg(kind),u=type==='video'?c.video_url:c.url;
  if(!u){alert('Delete korar moto uploaded '+(type==='video'?'video':'photo')+' nai.');return}
  if(!confirm(kind+' banner '+(type==='video'?'video':'photo')+' delete korba?'))return;
  removeStoredMedia(u).then(function(){if(type==='video')c.video_url='';else c.url='';var next=Object.assign({},PAGE_BANNERS);next[kind]=c;return savePageBanners(next)}).then(function(){alert('Deleted.');admRender()}).catch(function(e){alert((e&&e.message)||e)});
}
function deleteDeanPhoto(){
  var d=deanInfo();if(!d.photo_url){alert('Delete korar moto Dean photo nai.');return}
  if(!confirm('Dean & Head photo delete korba?'))return;
  removeStoredMedia(d.photo_url).then(function(){var next=Object.assign({},PAGE_BANNERS);next.dean={name:d.name,title:d.title,photo_url:''};return savePageBanners(next)}).then(function(){alert('Deleted.');admRender()}).catch(function(e){alert((e&&e.message)||e)});
}
function profileBannerKind(m){var t=String(((m&&m.position)||'')+' '+((m&&m.designation)||'')+' '+((m&&m.member_type)||'')).toLowerCase();if(m&&S.advisor_name&&String(m.full_name||'').trim().toLowerCase()===String(S.advisor_name).trim().toLowerCase())return 'faculty';return /faculty|teacher|lecturer|professor|advisor/.test(t)?'faculty':'committee'}
function deanInfo(){var d=PAGE_BANNERS.dean||{};return {name:d.name||'Brig. Gen. (Retd) Prof. Habibur Rahman Kamal, ndc, psc, PhD',title:d.title||'Head of Department (HOD)',photo_url:d.photo_url||''}}
function pFaculty(){
  setApp(pageBanner('faculty','Faculty','Faculty Members','<a href="#home">Home</a> &rsaquo; <b>Faculty</b>')+'<section class="sec"><div class="wrap"><div id="dean"></div><div class="faculty-head"><small>OUR TEACHERS</small><h2>Faculty Members</h2><i></i></div><div class="grid" id="fac"><p class="muted">Loading...</p></div></div></section>');
  loadPageBanners();
  var deanMember=null;
  function drawDean(){var d=deanInfo(),el=$('#dean');if(!el)return;var nm=(deanMember&&deanMember.full_name)||d.name,ph=(deanMember&&deanMember.photo_url)||d.photo_url,pf=(deanMember&&deanMember.member_code)||nm;el.innerHTML='<div class="dean-card"><div class="dean-photo">'+(ph?'<img src="'+safeUrl(ph)+'" alt="">':'<div style="height:220px;display:flex;align-items:center;justify-content:center;font-size:54px;font-weight:700;color:#6b439e">'+esc(nm.split(/\s+/).slice(0,2).map(function(x){return x.charAt(0)}).join(''))+'</div>')+'</div><div><div class="dean-label">Dean &amp; Head</div><h2><a href="#profile/'+encodeURIComponent(pf)+'">'+esc(nm)+'</a></h2><p class="muted" style="font-size:18px">'+esc(d.title)+'</p><a class="btn sm" href="#profile/'+encodeURIComponent(pf)+'">View Profile &rarr;</a></div></div>'}
  drawDean();setTimeout(drawDean,900);
  if(!sb)return;
  sb.from('public_members').select('*').order('position_rank').order('full_name').then(function(r){
    var d=deanInfo(),rows=r.data||[];
    deanMember=rows.filter(function(m){return /dean/.test(String((m.position||'')+' '+(m.designation||'')).toLowerCase())})[0]||rows.filter(function(m){return String(m.full_name||'').trim().toLowerCase()===d.name.trim().toLowerCase()})[0]||null;
    drawDean();
    var all=rows.filter(function(m){var t=String((m.member_type||'')+' '+(m.position||'')+' '+(m.designation||'')).toLowerCase();return /teacher|faculty|lecturer|professor|advisor|dean/.test(t)&&(!deanMember||m.member_code!==deanMember.member_code)});
    if($('#fac'))$('#fac').innerHTML=all.length?cCards(all):'<p class="muted">Faculty member add hole ekhane dekhabe. Admin theke member type Teacher / Faculty diye add koro.</p>';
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
    var m=rs[0].data; if(!m){sb.from('public_members').select('*').ilike('full_name',code).maybeSingle().then(function(r2){if(r2.data){location.hash='#profile/'+encodeURIComponent(r2.data.member_code)}else{$('#pf').innerHTML='<div class="prof-head"><div><h2 class="t" style="margin:0">'+esc(code)+'</h2></div></div>'+profAcc('Personal Information','')+profAcc('Achievements','')+profAcc('Academic Qualification','')+profAcc('Training Experience','')+profAcc('Areas of Interest','')+profAcc('Publication','')+profAcc('Research','')+profAcc('Award & Scholarship','')+profAcc('Membership','')+profAcc('Club Roles & Experience','')}});return}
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
        +(m.photo_url?'<img src="'+safeUrl(m.photo_url)+'" alt="">':'')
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
        +(m.photo_url?'<img src="'+safeUrl(m.photo_url)+'" alt="">':'')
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
  sb.from('campus_ambassadors').select('*').eq('is_published',true).order('sort_order').order('full_name').then(function(r){
    var all=r.error?[]:(r.data||[]), sel=$('#amb-s');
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
  if(!sb)return;sb.from('public_members').select('*').order('position_rank').order('full_name').then(function(r){var all=r.data||[];$('#ml').innerHTML=mCards(all);
   $('#q').oninput=function(){var v=this.value.toLowerCase();$('#ml').innerHTML=mCards(all.filter(function(m){return (m.full_name+' '+(m.batch||'')+' '+m.member_code).toLowerCase().indexOf(v)>-1}))}})}

/* ---------- ID CARD + VERIFY ---------- */
function cardHtml(m,pv){
  var ph=m._photo?esc(m._photo):(m.photo_url?safeUrl(m.photo_url):''),role=String((pv?m.designation:(m.position||m.designation))||'').replace(/\s*,\s*/g,', '),
  fac=/teacher|faculty|lecturer|professor|dean/.test(String((m.member_type||'')+' '+role).toLowerCase()),
  tl=fac?[['Department',m.department||'Civil Engineering'],['Institution',CFG.UNIVERSITY||'Sonargaon University'],['Member ID',m.member_code||'SUCEC-'+String(CFG.SESSION||'').slice(-2)+'-XXXX'],['Card type',/dean/.test(role.toLowerCase())?'Dean & Head':'Faculty Member']]:pv?[['Student ID',m.student_id||'-'],['Batch',m.batch||'-'],['Semester',m.semester||'-'],['Blood group',m.blood_group||'-'],['Valid thru',CFG.VALID_THRU||'']]:[['Batch',m.batch||'-']].concat(m.semester?[['Semester',m.semester]]:[]).concat([['Valid thru',CFG.VALID_THRU||'']]).concat(m.department?[['Department',m.department]]:[]).concat(m.verified_at?[['Verified on',fmt(m.verified_at)]]:[]),
  cn=cIc(m.linkedin_url,LII)+cIc(m.facebook_url,FBI);
  return '<div class="ic2" id="'+(pv?'pvc':'idc')+'" data-mc="'+esc(m.member_code||'')+'" data-sid="'+esc(m.student_id||'')+'" data-role="'+esc(role)+'"'+cardPosStyle(role,m)+'><div class="h"><div class="lg">'+(LOGO()?'<img src="'+safeUrl(LOGO())+'" crossorigin="anonymous" alt="">':'SU')+'</div><div><small>'+esc((CFG.UNIVERSITY||'').toUpperCase())+'</small><b>'+esc(BRANDNAME())+'</b></div><div class="bdg">'+(pv?'<span class="pvt">PREVIEW</span>':I('check',20,'#f0b6e6'))+'</div></div>'
  +(ph?'<img class="pic" crossorigin="anonymous" src="'+ph+'">':'<div class="pic"></div>')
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
  openModal('<div style="display:flex;align-items:center;gap:12px;margin-bottom:8px"><img src="'+logo+'" alt="'+method+'" style="height:40px;width:auto"><h3 style="margin:0;flex:1">Pay with '+method+'</h3><button type="button" class="btn lt sm" onclick="closeModal()" aria-label="Close">'+I('x',14)+'</button></div>'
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
  var pub=sb.from('courses').select('*').eq('is_published',true).eq('visibility','public').order('sort_order').order('created_at');
  var who=s?sb.rpc('member_login',{p_code:s.c,p_phone:s.p}):Promise.resolve({data:null});
  var lock=sb.rpc('public_member_course_list');
  Promise.all([pub,who,lock]).then(function(r){
    var m=(r[1].data&&r[1].data[0])||null;MEM=m?{n:m.full_name,t:m.member_type}:null;
    if(s&&!m&&!r[1].error)memSet(null);
    var done=function(x){CRS=(r[0].data||[]).concat(x||[]);renderCourses()};
    if(!MEM){var L=r[2]&&r[2].data;if(typeof L==='string'){try{L=JSON.parse(L)}catch(e){L=null}}
      var lk=(r[2]&&r[2].error||!Array.isArray(L))?[{locked:1,title:'Members-only courses',description:'Premium courses are free for club members. Log in with your Member ID to see them.'}]:L.map(function(x){x.locked=1;return x});
      return done(lk)}
    sb.rpc('member_courses',{p_code:s.c,p_phone:s.p}).then(function(x){done(x.data)})
  })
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
     +'<div id="fpf" style="width:'+FS+'px;height:'+FS+'px;margin:0 auto;overflow:hidden;position:relative;border-radius:16px;border:3px solid #B3379F;background:#000;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none"><img id="fpi" alt="" draggable="false" style="position:absolute;left:0;top:0;max-width:none;width:'+iw+'px;height:'+ih+'px;transform-origin:0 0;pointer-events:none"></div>'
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
  +'<div class="fl full"><label>Membership fee: <b>'+fee+' tk</b> &mdash; choose how you paid *</label><div class="pm" id="pmlist">'+(CFG.PAY_METHODS||[]).map(function(m){return '<button type="button" class="pmrow" data-m="'+m+'"><img src="'+(m==='Nagad'?IMG.ng:IMG.bk)+'" alt="'+m+'"><span><b>'+m+'</b><small>Send Money &bull; tap to pay '+fee+' tk</small></span>'+I('chev',18)+'</button>'}).join('')+'</div><div id="pmsum"></div><input type="hidden" name="pay_method"><input type="hidden" name="pay_number"><input type="hidden" name="trx_id"></div>'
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
var NAVG=[['MAIN MENU',[['dash','Dashboard','house']]],['MEMBERS',[['pending','ID Requests','clipboard'],['members','Member Directory','users'],['new','Add Member / Publish','plus'],['committee','Committee','building']]],['CLUB',[['events','Events','calendar'],['notices','Notices','megaphone'],['news','News','news'],['courses','Courses','book'],['gallery','Gallery','globe'],['ach','Achievements','trophy'],['locations','Locations','pin']]],['FINANCE',[['fin','Finance & Accounts','wallet'],['don','Donations','wallet']]],['PORTALS',[['att','Attendance','check'],['tsk','Member Tasks','clipboard'],['pnt','Portal Notices','megaphone'],['pst','Portal Settings','edit']]],['INBOX',[['messages','Messages','mail'],['changes','Change Requests','edit'],['pwreq','Password Requests','key']]],['MEMBER ACCESS',[['roles','Roles & Permissions','users'],['t_meet','Meetings','calendar'],['t_mdocs','Internal Documents','book'],['t_cert','Certificates','check'],['t_inbox','Reports & Feedback','mic']]],['SITE',[['site','Home Page Cards','globe'],['plog','Student / Teacher Logins','key'],['pw','Change Password','key'],['_site','Public Site','globe'],['_out','Logout','logout']]]];
var TTL={roles:'Roles & Permissions (who can do what)',t_meet:'Meetings',t_mdocs:'Internal documents',t_cert:'Issue certificates',t_inbox:'Reports and feedback from members',site:'Home page cards (About / What we do / Facilities / Strategy)',plog:'Student / Teacher shared logins',pw:'Change Password',att:'Attendance (admin can mark anyone)',tsk:'Tasks / Who does what',pnt:'Portal Notices (student notice box)',pst:'Portal Settings (ON / OFF switches)',fin:'Finance & Accounts',don:'Donations (verify / transparency)',dash:'Club Dashboard',pending:'Pending Member ID Requests',members:'Member Directory',new:'Add Member / Publish',committee:'Session-wise Committee',events:'Events',notices:'Notices',news:'News (Admin Panel)',courses:'Courses',gallery:'Gallery photos',ach:'Achievements & Ambassadors',locations:'Campus Locations',messages:'Messages from Contact Form',changes:'ID Change Requests',pwreq:'Executive Password Requests (20 tk)'};
function admOpen(o){var r=document.getElementById('adm-root');if(!r)return;r.classList.toggle('open',o);document.getElementById('adm-tg').innerHTML=o?I('x',24):I('menu',26)}
document.addEventListener('keydown',function(e){if(e.key==='Escape')admOpen(false)});
var ADM_READY=false,LEDG=[],FINF='all';
function admShell(){
   setApp('<div class="adm-shell" id="adm-root"><div class="adm-bd" id="adm-bd"></div><aside class="adm-side" aria-label="Club panel menu"><div class="adm-ph"><div class="adm-brand">'+(LOGO()?'<img src="'+safeUrl(LOGO())+'" alt="">':'')+'<span>'+esc(CFG.SHORT)+' Panel</span></div><button type="button" class="adm-tg" id="adm-tg" aria-label="Open menu">'+I('menu',26)+'</button></div><nav id="adm-nav"></nav><div class="adm-foot"><div class="adm-lang notranslate" translate="no" role="group" aria-label="Language"><span>LANGUAGE</span><span class="adm-lang-btns"><button type="button" data-lang="en">EN</button><button type="button" data-lang="bn">বাংলা</button></span></div>'+esc(CFG.UNIVERSITY||'')+'<br>'+esc(CFG.CLUB_NAME)+'</div></aside><div class="adm-main"><div class="adm-top"><span>'+esc(CFG.CLUB_NAME.toUpperCase())+'</span><div class="adm-top-search"><label class="adm-sr">'+I('search',18)+'<input id="adm-ms" type="search" placeholder="Search members, events, notices..." aria-label="Search panel" autocomplete="off"><button type="button" id="adm-msc" class="panel-search-clear" aria-label="Clear search" hidden>'+I('x',16)+'</button></label><div id="adm-sres" class="panel-search-results" role="listbox" aria-label="Search results" hidden></div></div><span class="adm-theme-slot"></span><span>'+esc(SESSION.user.email)+' <button class="btn sm lt" onclick="switchAccount(\'admin\')">Switch account</button></span></div><div class="adm-pad"><span class="tag" style="background:#f6dff2;color:#8a1f78">CLUB PANEL</span><h1 id="adm-h"></h1><div class="adm-bar" id="adm-bar" style="display:none"><input id="aq" placeholder="Search by name, student ID, phone or member code..." style="flex:1;min-width:220px;padding:10px;border:1px solid #dde3f0;border-radius:8px"><button class="btn lt" id="aexp">Export CSV</button><button class="btn" id="aadd">+ Add Member</button></div><div id="adm-body"></div></div></div></div>');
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
  setApp('<div class="adm-shell" id="adm-root"><div class="adm-bd" id="adm-bd"></div><aside class="adm-side"><div class="adm-ph"><div class="adm-brand">'+(LOGO()?'<img src="'+safeUrl(LOGO())+'" alt="">':'')+'<span>'+({teacher:'Teacher',member:'Member'}[PROLE]||'Student')+' Panel</span></div><button type="button" class="adm-tg" id="adm-tg" aria-label="Menu">'+I('menu',26)+'</button></div><nav id="adm-nav"></nav><div class="adm-foot"><div class="adm-lang notranslate" translate="no" role="group" aria-label="Language"><span>LANGUAGE</span><span class="adm-lang-btns"><button type="button" data-lang="en">EN</button><button type="button" data-lang="bn">বাংলা</button></span></div>'+esc(PME.full_name)+'<br>'+esc(PME.student_id||'')+'</div></aside><div class="adm-main"><div class="adm-top"><span>'+esc(CFG.CLUB_NAME.toUpperCase())+'</span><div class="adm-top-search"><label class="adm-sr">'+I('search',18)+'<input id="adm-ms" type="search" placeholder="Search notices, events, sections..." aria-label="Search panel" autocomplete="off"><button type="button" id="adm-msc" class="panel-search-clear" aria-label="Clear search" hidden>'+I('x',16)+'</button></label><div id="adm-sres" class="panel-search-results" role="listbox" aria-label="Search results" hidden></div></div><span class="adm-theme-slot"></span><span>'+esc(PME.full_name)+' <button class="btn sm lt" onclick="switchAccount(PROLE)">Switch account</button></span></div><div class="adm-pad"><span class="tag" style="background:#f6dff2;color:#8a1f78">'+(PROLE==='teacher'?'TEACHER':'STUDENT')+' PANEL</span><h1 id="adm-h"></h1><div id="adm-body"></div></div></div></div>');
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
function pProfile(){return '<div class="adm-card" style="padding:16px;display:flex;gap:16px;align-items:center;margin-bottom:16px">'+(PME.photo_url?'<img src="'+safeUrl(PME.photo_url)+'" style="width:72px;height:72px;border-radius:16px;object-fit:cover">':'')+'<div><h2 style="margin:0">Welcome, '+esc(PME.full_name)+'</h2><div class="muted">'+esc(PME.position||PME.member_type||'')+(PME.batch?' &bull; Batch '+esc(PME.batch):'')+' &bull; '+esc(PME.member_code||'')+'</div></div></div>'}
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
    function bnFields(kind,label,c){return '<div class="bn-fit"><h4 style="margin:12px 0 0">'+label+'</h4><div class="bn-preview" id="bn-'+kind+'-box" title="Drag to adjust up, down, left and right"><img id="bn-'+kind+'-prev" src="'+bannerSrc(kind)+'" style="'+bannerStyle(kind)+'" alt=""><video id="bn-'+kind+'-vprev" src="'+safeUrl(c.video_url||'')+'" style="'+bannerStyle(kind)+(c.video_url?'':';display:none')+'" autoplay muted loop playsinline></video></div><p class="muted" style="margin:4px 0">Drag the preview photo/video to adjust it up, down, left and right.</p><label>'+label+' photo file (JPG/PNG, max '+PMAXT()+')</label><input type="file" id="bn'+kind[0]+'file" accept="image/*"><label>...or '+label+' image URL</label><input name="'+kind+'_url" type="url" placeholder="https://..." value="'+esc(c.url||'')+'"><button type="button" class="btn sm bad" style="margin-top:8px" onclick="deleteBannerMedia(\''+kind+'\',\'photo\')">Delete '+label+' photo</button><label>'+label+' video file (MP4/WebM, max 10MB)</label><input type="file" id="bn'+kind[0]+'vfile" accept="video/mp4,video/webm,video/quicktime"><label>...or '+label+' video URL</label><input name="'+kind+'_video_url" type="url" placeholder="https://...mp4" value="'+esc(c.video_url||'')+'"><button type="button" class="btn sm bad" style="margin-top:8px" onclick="deleteBannerMedia(\''+kind+'\',\'video\')">Delete '+label+' video</button><label>Left / Right <span id="bn-'+kind+'-xv">'+c.x+'%</span></label><input type="range" name="'+kind+'_x" min="0" max="100" value="'+c.x+'"><label>Up / Down <span id="bn-'+kind+'-yv">'+c.y+'%</span></label><input type="range" name="'+kind+'_y" min="0" max="100" value="'+c.y+'"><label>Zoom <span id="bn-'+kind+'-zv">'+c.zoom+'%</span></label><input type="range" name="'+kind+'_zoom" min="100" max="220" value="'+c.zoom+'"></div>'}
    b.innerHTML='<form class="f" id="bnf" style="margin-bottom:16px"><span class="tag">PAGE BANNERS</span><h3 style="font-size:20px;margin:8px 0 2px">Committee / Faculty big photo</h3><p class="muted" style="margin:0">Drag the preview photo/video or use the Left/Right, Up/Down and Zoom sliders, then Save. Committee and Faculty are fitted separately.</p><div class="two">'+bnFields('committee','Committee',bc)+bnFields('faculty','Faculty',bf)+'</div><h4 style="margin:18px 0 0">Faculty Dean &amp; Head</h4><label>Name</label><input name="dean_name" value="'+esc(deanInfo().name)+'"><label>Title</label><input name="dean_title" value="'+esc(deanInfo().title)+'"><label>Photo file (JPG/PNG, max '+PMAXT()+')</label><input type="file" id="bndeanfile" accept="image/*"><label>...or photo URL</label><input name="dean_photo_url" type="url" placeholder="https://..." value="'+esc(deanInfo().photo_url||'')+'"><button type="button" class="btn sm bad" style="margin-top:8px" onclick="deleteDeanPhoto()">Delete Dean photo</button><br><button class="btn sm" style="margin-top:12px">Save banner photos</button><div id="bnm"></div></form><div class="two"><form class="f" id="glf"><span class="tag">GALLERY</span><h3 style="font-size:20px;margin:8px 0 2px">Add gallery photo</h3><p class="muted" style="margin:0">Photo upload koro ba image link dao. Home page Gallery te latest 8 ta photo dekhabe.</p>'
      +'<label>Caption (e.g. Workshop, Site visit)</label><input name="caption" maxlength="80">'
      +'<label>Photo file (JPG/PNG, max '+PMAXT()+')</label><input type="file" id="glfile" accept="image/*">'
      +'<label>...or image URL</label><input name="image_url" type="url" placeholder="https://...">'
      +'<button class="btn sm" style="margin-top:12px">Add photo</button><div id="glm"></div></form>'
      +'<div class="adm-card" style="padding:16px"><h3 style="margin-top:0">Gallery photos ('+L.length+')</h3>'
      +(L.length?'<table class="t" data-sort="gallery">'+L.map(function(g){return '<tr data-id="'+g.id+'"><td><img src="'+safeUrl(g.image_url)+'" alt="" style="width:64px;height:64px;object-fit:cover;border-radius:10px"></td><td><b>'+esc(g.caption||'Club photo')+'</b><div class="muted">'+fmt(g.created_at)+'</div></td><td><button class="btn sm bad" data-id="'+esc(g.id)+'" onclick="delRow(\'gallery\',this.dataset.id)">Delete</button></td></tr>'}).join('')+'</table>':'<p class="muted">No photo yet.</p>')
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
   return '<tr><td>'+(m.photo_url?'<img src="'+safeUrl(m.photo_url)+'" style="width:40px;height:40px;border-radius:8px;object-fit:cover">':'')+'</td><td><b>'+esc(m.full_name)+'</b><br><span class="muted">'+esc(m.phone||'')+'</span></td><td>'+esc(m.student_id)+'</td><td><span class="tag">'+esc(m.batch||'-')+'</span></td><td>'+esc(m.member_type||'-')+'</td><td>'+esc(m.pay_method||'-')+' <span class="muted">'+esc(m.trx_id||'')+'</span><br><span class="tag" style="'+(pay?'background:#dcf5e6;color:#0d6b3a':'background:#fde3e8;color:#9b1c33')+'">'+esc(m.pay_status||'unpaid')+'</span></td><td>'+esc(m.position||'')+(m.designation?'<br><span class="muted">asked: '+esc(m.designation)+'</span>':'')+'</td><td><b>'+esc(m.member_code||'-')+'</b></td><td>'+fmt(m.created_at)+'</td><td><span class="tag">'+esc(m.status)+'</span></td><td style="white-space:nowrap"><button class="btn sm" onclick="viewM('+i+')">View</button> '+(act?(pay?'':'<button class="btn sm ok" onclick="setPay('+i+',\'verified\')">Paid</button> ')+'<button class="btn sm ok" onclick="setSt('+i+',\'approved\')">Approve</button> <button class="btn sm bad" onclick="setSt('+i+',\'rejected\')">Reject</button> ':'')+'<button class="btn sm" onclick="setPos('+i+')">Position</button> <button class="btn sm" onclick="changePhoto('+i+')">Change photo</button> <button class="btn sm" onclick="fitPhoto('+i+')">Fit photo</button></td></tr>'}).join('')+'</table></div>';
}
function viewM(i){var m=ADM[i],L=function(u){u=safeUrl(u);return u?'<a target="_blank" rel="noopener" href="'+u+'">'+u+'</a>':'-'},
 R=[['Full name',esc(m.full_name)],['Student ID',esc(m.student_id)],['Batch',esc(m.batch||'-')],['Semester',esc(m.semester||'-')],['Blood group',esc(m.blood_group||'-')],['Phone',esc(m.phone||'-')],['Email',esc(m.email||'-')],['Facebook',L(m.facebook_url)],['LinkedIn',L(m.linkedin_url)],['Member type',esc(m.member_type||'-')],['Requested designation',esc(m.designation||'-')],['Position (admin)',esc(m.position||'-')],['Member code',esc(m.member_code||'-')],['Amount',esc((m.pay_amount||'-')+' tk')],['Pay method',esc(m.pay_method||'-')],['Sender number',esc(m.pay_number||'-')],['Transaction ID',esc(m.trx_id||'-')],['Payment status',esc(m.pay_status||'-')],['Status',esc(m.status)],['Applied on',esc(fmtDT(m.created_at))],['Can generate again',m.regen_allowed?'Yes (one time)':'No']],
 h=document.createElement('div');h.className='modal';h.onclick=function(e){if(e.target===h)h.remove()};
 h.innerHTML='<div class="mbox"><div style="display:flex;gap:14px;align-items:center">'+(m.photo_url?'<img src="'+safeUrl(m.photo_url)+'" style="width:72px;height:72px;border-radius:14px;object-fit:cover">':'')+'<div><h3 style="margin:0">'+esc(m.full_name)+'</h3><span class="tag">'+esc(m.status)+'</span></div></div><dl>'+R.map(function(x){return '<dt>'+x[0]+'</dt><dd>'+x[1]+'</dd>'}).join('')+'</dl><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm ok" onclick="setPay('+i+',\'verified\');this.closest(\'.modal\').remove()">Payment verified</button><button class="btn sm ok" onclick="setSt('+i+',\'approved\');this.closest(\'.modal\').remove()">Approve</button><button class="btn sm bad" onclick="setSt('+i+',\'rejected\');this.closest(\'.modal\').remove()">Reject</button><button class="btn sm" onclick="allowRegen('+i+');this.closest(\'.modal\').remove()">Allow generate again</button><button class="btn sm" onclick="this.closest(\'.modal\').remove();editM('+i+')">Edit all details</button><button class="btn sm lt" onclick="this.closest(\'.modal\').remove()">Close</button></div></div>';
 document.body.appendChild(h)}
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
  Promise.all([sb?Promise.resolve(sb.rpc('public_portal_notices')).then(function(x){return x.data||[]}).catch(function(){return []}):[],blogNotices()]).then(function(r){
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
    setApp('<section class="sec"><div class="wrap"><p><a href="/#home">Back to home</a></p><article class="detail-card">'+(img?'<img src="'+img+'" alt="">':'')+'<div class="detail-body"><h1>'+esc(x.title)+'</h1><div class="detail-meta">'+esc(fmt(x.created_at))+'</div>'+(x.body?'<div class="detail-text">'+esc(x.body)+'</div>':'')+(link?'<p style="margin-top:22px"><a class="btn" href="'+link+'" target="_blank" rel="noopener">Open link</a></p>':'')+'</div></article></div></section>');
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
function siteCardHtml(c){var ic=ICO[c.icon]?c.icon:'target';return '<div class="o-c">'+(c.img?'<img src="'+safeUrl(c.img)+'" alt="" style="width:100%;border-radius:12px;margin-bottom:12px;display:block">':'<div class="o-ic">'+G(ic)+'</div>')+'<h3>'+esc(c.title)+'</h3><p>'+esc(c.body)+'</p></div>'}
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
  var ban=e.cover_url?'<img class="ev9-ban" alt="" src="'+safeUrl(String(e.cover_url).replace("/s600/","/s1600/"))+'">':"";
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
   +(c.id_photo!==false?'<label class="ev9-l">Student ID photo</label><input class="ev9-in" data-f="photo" type="file" accept="image/*" onchange="var p=this.nextElementSibling;if(this.files[0]){p.src=URL.createObjectURL(this.files[0]);p.style.display=\'block\'}"><img alt="" style="display:none;max-width:180px;border-radius:10px;margin-top:8px"><p class="ev9-hint">Upload a clear photo of your student ID card (max 2 MB).</p>':"")+'</div>';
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
  var ban=e.cover_url?'<img class="ev9-ban" alt="" src="'+safeUrl(String(e.cover_url).replace("/s600/","/s1600/"))+'">':"";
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
  b.innerHTML='<div class="adm-card" style="padding:16px;display:flex;gap:16px;align-items:center;margin-bottom:16px">'+(PME.photo_url?'<img src="'+safeUrl(PME.photo_url)+'" style="width:72px;height:72px;border-radius:16px;object-fit:cover">':'')+'<div><h2 style="margin:0">Welcome, '+esc(PME.full_name)+'</h2><div class="muted">'+esc(PME.position||PME.member_type||'')+(PME.batch?' &bull; Batch '+esc(PME.batch):'')+' &bull; '+esc(PME.member_code||'')+'</div></div></div>'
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
  b.innerHTML=L.length?'<div class="grid">'+L.map(function(e){return '<div class="card">'+(e.cover_url?'<img class="ph" style="aspect-ratio:16/9" src="'+safeUrl(e.cover_url)+'">':'')+'<div class="b"><span class="tag">'+esc(e.category||'Event')+'</span><h3>'+esc(e.title)+'</h3><div class="muted">'+fmtDT(e.event_date)+(e.venue?' &bull; '+esc(e.venue):'')+'</div><p class="muted">'+esc((e.description||'').slice(0,140))+'</p>'+evTimer(e)+'<button class="btn sm'+(e.registered?' lt':(evRegOpen(e)?'':' evdis'))+'"'+(e.registered?'':' data-evreg="'+esc(String(e.id))+'"')+' data-id="'+e.id+'" data-on="'+(e.registered?0:1)+'" onclick="mpReg(this)">'+(e.registered?'Cancel registration':(evRegOpen(e)?'Register me':'Registration closed'))+'</button>'+(e.registration_url?' <a class="btn sm lt" target="_blank" rel="noopener" href="'+safeUrl(e.registration_url)+'">Event link</a>':'')+'</div></div>'}).join('')+'</div>':'<p class="muted">No event yet.</p>'})};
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
var FBI='<img class="sic" alt="Facebook" src="images/img-d1bd434b82.png">',LII='<img class="sic" alt="LinkedIn" src="images/img-f1ffec7944.png">';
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
    var db=r[0].map(function(m){return Object.assign({},m)}),byCode={},byName={},out=db.slice();
    db.forEach(function(m){if(m.member_code)byCode[String(m.member_code).trim().toLowerCase()]=m;byName[cmName(m.full_name)]=m});
    r[1].forEach(function(p){
      var K=p._K||{},m=(K.id&&byCode[String(K.id).trim().toLowerCase()])||byName[cmName(p.full_name)];
      if(!m){out.push(p);return}                                    // not in the database: show the Blogger post as it is
      if(p.photo_url){m.photo_url=p.photo_url;m._blog=1}            // committee photo comes from the post
      if(K.position)m.position=p.position;if(K.batch)m.batch=p.batch;if(K.session)m.committee_year=p.committee_year;
      if(K.order)m.position_rank=p.position_rank;if(K.bio)m.bio=p.bio;if(p.facebook_url)m.facebook_url=p.facebook_url;if(p.linkedin_url)m.linkedin_url=p.linkedin_url;
    });
    out.sort(function(x,y){return (x.position_rank||100)-(y.position_rank||100)});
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

var DICT={"Home":"হোম","About":"সম্পর্কে","Activities":"কার্যক্রম","Events":"ইভেন্ট","Courses":"কোর্স","Committee":"কমিটি","Gallery":"গ্যালারি","Member ID":"মেম্বার আইডি","Join":"যোগ দিন","Contact":"যোগাযোগ","Donate":"ডোনেট করুন","Support SUCEC":"SUCEC-কে সহায়তা করুন","Donation amount (Tk)":"ডোনেশনের পরিমাণ (টাকা)","Your name":"আপনার নাম","Send Money only":"শুধু Send Money","Submit donation":"ডোনেশন জমা দিন","Reference code":"রেফারেন্স কোড","Copy":"কপি করুন","Copied":"কপি হয়েছে","Admin":"অ্যাডমিন","Menu":"মেনু","Loading...":"লোড হচ্ছে...","Checking...":"যাচাই হচ্ছে...","Join the club":"ক্লাবে যোগ দিন","Join the club & get ID":"ক্লাবে যোগ দিন ও আইডি নিন","See upcoming events":"আসন্ন ইভেন্ট দেখুন","LATEST EVENT":"সর্বশেষ ইভেন্ট","EST. 2026 // SONARGAON UNIVERSITY":"প্রতিষ্ঠা ২০২৬ // সোনারগাঁও বিশ্ববিদ্যালয়","Padma Multipurpose Bridge · 6.15 km":"পদ্মা বহুমুখী সেতু · ৬.১৫ কিমি","SUCEC is the official student club of the Department of Civil Engineering. Build ideas, shape the future, and grow with fellow engineers.":"SUCEC সিভিল ইঞ্জিনিয়ারিং বিভাগের অফিসিয়াল শিক্ষার্থী ক্লাব। ধারণা গড়ুন, ভবিষ্যৎ সাজান এবং সহপাঠী প্রকৌশলীদের সঙ্গে এগিয়ে যান।","About the club":"ক্লাব সম্পর্কে","Who we are and what we stand for.":"আমরা কারা এবং আমাদের লক্ষ্য কী।","What we do":"আমরা যা করি","Regular activities for every member.":"প্রতিটি সদস্যের জন্য নিয়মিত কার্যক্রম।","Events and plans":"ইভেন্ট ও পরিকল্পনা","Our latest programs. Join in.":"আমাদের সর্বশেষ আয়োজন। অংশ নিন।","All events & news":"সব ইভেন্ট ও খবর","Latest news":"সর্বশেষ খবর","Updates and stories from the club.":"ক্লাবের আপডেট ও গল্প।","Free video courses and learning resources.":"ফ্রি ভিডিও কোর্স ও শেখার উপকরণ।","The team running the club.":"ক্লাব পরিচালনাকারী দল।","Full committee":"পূর্ণ কমিটি","Verified members":"যাচাইকৃত সদস্য","Facilities":"সুবিধা","What members can use.":"সদস্যরা যা ব্যবহার করতে পারবেন।","Our strategy":"আমাদের কৌশল","The plan to grow the club.":"ক্লাব এগিয়ে নেওয়ার পরিকল্পনা।","Learn":"শিখুন","Build":"গড়ুন","Connect":"যুক্ত হোন","Serve":"সেবা করুন","Workshops, free courses, and mentoring from seniors and alumni.":"ওয়ার্কশপ, ফ্রি কোর্স এবং সিনিয়র ও অ্যালামনাইদের মেন্টরিং।","Model-making, competitions, and real student projects.":"মডেল তৈরি, প্রতিযোগিতা এবং বাস্তব শিক্ষার্থী প্রজেক্ট।","Industry visits, seminars, internships, and alumni networking.":"ইন্ডাস্ট্রি ভিজিট, সেমিনার, ইন্টার্নশিপ এবং অ্যালামনাই নেটওয়ার্কিং।","Safety awareness and community engineering volunteer work.":"নিরাপত্তা সচেতনতা ও কমিউনিটি ইঞ্জিনিয়ারিং স্বেচ্ছাসেবা।","Become a member":"সদস্য হোন","Apply online, pay the membership fee, and your digital ID card goes live after the admin verifies you.":"অনলাইনে আবেদন করুন, সদস্য ফি দিন; অ্যাডমিন যাচাই করলেই আপনার ডিজিটাল আইডি কার্ড চালু হবে।","Member benefits":"সদস্য সুবিধা","• Free access to premium courses":"• প্রিমিয়াম কোর্সে ফ্রি প্রবেশ","• Priority entry to workshops and visits":"• ওয়ার্কশপ ও ভিজিটে অগ্রাধিকার","• Certificates and networking":"• সার্টিফিকেট ও নেটওয়ার্কিং","• Voting rights in club elections":"• ক্লাব নির্বাচনে ভোটের অধিকার","• Official digital ID with QR verification":"• QR যাচাইসহ অফিসিয়াল ডিজিটাল আইডি","Get your Member ID":"আপনার মেম্বার আইডি নিন","Generate Member ID":"মেম্বার আইডি তৈরি করুন","Verify an ID":"আইডি যাচাই করুন","Contact and links":"যোগাযোগ ও লিংক","Find us online.":"অনলাইনে আমাদের খুঁজুন।","Emergency contacts":"জরুরি যোগাযোগ","Use these numbers during events and site visits.":"ইভেন্ট ও সাইট ভিজিটের সময় এই নম্বরগুলো ব্যবহার করুন।","National emergency:":"জাতীয় জরুরি নম্বর:","Quick Links":"দ্রুত লিংক","Member ID Card":"মেম্বার আইডি কার্ড","Public Verification":"পাবলিক যাচাই","Our Strategy":"আমাদের কৌশল","Admin Portal":"অ্যাডমিন পোর্টাল","Read more":"আরও পড়ুন","No news yet.":"এখনো কোনো খবর নেই।","No events published yet. Check back soon.":"এখনো কোনো ইভেন্ট প্রকাশিত হয়নি। পরে আবার দেখুন।","No photos yet. Event photos will appear here.":"এখনো কোনো ছবি নেই। ইভেন্টের ছবি যোগ হলে এখানে দেখাবে।","No courses yet. Check back soon.":"এখনো কোনো কোর্স নেই। পরে আবার দেখুন।","The committee will be announced soon.":"কমিটি শিগগিরই ঘোষণা করা হবে।","Message from the Faculty Advisor":"ফ্যাকাল্টি অ্যাডভাইজরের বার্তা","Page not found.":"পৃষ্ঠা পাওয়া যায়নি।","Back to home":"হোমে ফিরুন","Back to site":"সাইটে ফিরুন","Notices":"নোটিশ","NEWS":"খবর","TBA":"পরে জানানো হবে","Free":"ফ্রি","Details":"বিস্তারিত","Register":"নিবন্ধন করুন","Registration closed":"নিবন্ধন বন্ধ","This event has ended.":"এই ইভেন্ট শেষ হয়েছে।","Event not found":"ইভেন্ট পাওয়া যায়নি","This event may have been removed.":"এই ইভেন্টটি সরানো হয়ে থাকতে পারে।","See all events":"সব ইভেন্ট দেখুন","Back to events":"ইভেন্টে ফিরুন","ABOUT THIS EVENT":"এই ইভেন্ট সম্পর্কে","Registration fee":"নিবন্ধন ফি","Register now":"এখনই নিবন্ধন করুন","Required":"আবশ্যক","Student ID photo":"শিক্ষার্থী আইডির ছবি","Upload a clear photo of your student ID card (max 2 MB).":"আপনার শিক্ষার্থী আইডি কার্ডের পরিষ্কার ছবি আপলোড করুন (সর্বোচ্চ ২ MB)।","Registration is not open":"নিবন্ধন খোলা নেই","Back to event":"ইভেন্টে ফিরুন","Back to event details":"ইভেন্টের বিস্তারিতে ফিরুন","Event registration":"ইভেন্ট নিবন্ধন","Complete the form below to register for":"নিবন্ধনের জন্য নিচের ফর্মটি পূরণ করুন:","Team name":"দলের নাম","Institute/Organization":"প্রতিষ্ঠান/সংগঠন","Coupon code":"কুপন কোড","Apply":"প্রয়োগ করুন","Referral code":"রেফারেল কোড","Payment TrxID (optional)":"পেমেন্ট TrxID (ঐচ্ছিক)","+ Add member":"+ সদস্য যোগ করুন","Note:":"নোট:","By submitting this form, you agree to the event rules.":"এই ফর্ম জমা দিলে আপনি ইভেন্টের নিয়মে সম্মত হচ্ছেন।","Total amount to be paid":"মোট পরিশোধের পরিমাণ","Team members:":"দলের সদস্য:","Registration received":"নিবন্ধন গৃহীত হয়েছে","Your registration ID":"আপনার নিবন্ধন আইডি","How to pay":"কীভাবে পেমেন্ট করবেন","Take a screenshot of this page. Keep your registration ID safe.":"এই পৃষ্ঠার স্ক্রিনশট নিন। নিবন্ধন আইডি নিরাপদে রাখুন।","Notice not found":"নোটিশ পাওয়া যায়নি","This notice may have been removed.":"এই নোটিশটি সরানো হয়ে থাকতে পারে।","Open link":"লিংক খুলুন","Loading notice...":"নোটিশ লোড হচ্ছে...","Loading event...":"ইভেন্ট লোড হচ্ছে...","MEMBER CREDENTIALS":"০১ / সদস্য তথ্য","Join the Club & Generate Your ID":"ক্লাবে যোগ দিন ও আইডি তৈরি করুন","Fill in every detail, pay the membership fee and submit. Your ID card goes live after the admin verifies your payment.":"সব তথ্য পূরণ করুন, সদস্য ফি দিয়ে জমা দিন। অ্যাডমিন পেমেন্ট যাচাই করলেই আইডি কার্ড চালু হবে।","VERIFIED MEMBERS":"যাচাইকৃত সদস্য","SESSION":"সেশন","CREDENTIAL REGISTRATION":"তথ্য নিবন্ধন","Member Information":"সদস্যের তথ্য","Full name":"পূর্ণ নাম","Your full name":"আপনার পূর্ণ নাম","Full name *":"পূর্ণ নাম *","Student ID":"শিক্ষার্থী আইডি","Student ID *":"শিক্ষার্থী আইডি *","Batch":"ব্যাচ","Semester":"সেমিস্টার","Designation":"পদবি","Blood group":"রক্তের গ্রুপ","Phone number":"ফোন নম্বর","Email":"ইমেইল","Why do you want to join? *":"আপনি কেন যোগ দিতে চান? *","Tell us in a few lines why you want to join SUCEC.":"কয়েক লাইনে লিখুন কেন SUCEC-তে যোগ দিতে চান।","Member portrait photo *":"সদস্যের ছবি *","Click to upload or drag & drop":"আপলোড করতে ক্লিক করুন বা টেনে ছাড়ুন","— choose how you paid *":"— কীভাবে পেমেন্ট করেছেন বেছে নিন *","LIVE DIGITAL PREVIEW":"লাইভ ডিজিটাল প্রিভিউ","Check my application":"আমার আবেদন দেখুন","Already applied? Enter your Student ID and phone.":"আগে আবেদন করেছেন? শিক্ষার্থী আইডি ও ফোন নম্বর দিন।","Check status":"অবস্থা দেখুন","Submitting...":"জমা হচ্ছে...","Application sent!":"আবেদন পাঠানো হয়েছে!","Send again":"আবার পাঠান","Still could not record it. Please message the club.":"তবুও সংরক্ষণ করা যায়নি। ক্লাবে মেসেজ করুন।","No application found for these details.":"এই তথ্যে কোনো আবেদন পাওয়া যায়নি।","Application:":"আবেদন:","• Payment:":"• পেমেন্ট:","Your ID:":"আপনার আইডি:","Membership fee:":"সদস্য ফি:","Name *":"নাম *","Name":"নাম","Subject":"বিষয়","Message *":"বার্তা *","Message":"বার্তা","Our Campus Locations":"আমাদের ক্যাম্পাসের অবস্থান","Get directions →":"দিকনির্দেশ পান →","Message sent.":"বার্তা পাঠানো হয়েছে।","Send":"পাঠান","Get your Member ID Card":"আপনার মেম্বার আইডি কার্ড নিন","Enter your Student ID and the phone number the club has for you.":"আপনার শিক্ষার্থী আইডি ও ক্লাবের কাছে থাকা ফোন নম্বর দিন।","Show my ID card":"আমার আইডি কার্ড দেখান","Not found.":"পাওয়া যায়নি।","Student ID or phone does not match an approved member. Contact the club if you are a member.":"শিক্ষার্থী আইডি বা ফোন নম্বর অনুমোদিত সদস্যের সঙ্গে মেলেনি। সদস্য হলে ক্লাবে যোগাযোগ করুন।","Not verified.":"যাচাই হয়নি।","Members only":"শুধু সদস্যদের জন্য","Checking your access...":"আপনার প্রবেশাধিকার যাচাই হচ্ছে...","Log in to access":"প্রবেশ করতে লগইন করুন","Login":"লগইন","Log in":"লগইন করুন","Sign in":"সাইন ইন","Password":"পাসওয়ার্ড","Forgot password?":"পাসওয়ার্ড ভুলে গেছেন?","Member login":"মেম্বার লগইন","Student login":"শিক্ষার্থী লগইন","Teacher login":"শিক্ষক লগইন","Admin login":"অ্যাডমিন লগইন","Student / Teacher / Admin login":"শিক্ষার্থী / শিক্ষক / অ্যাডমিন লগইন","Choose your portal. After login, the system opens the dashboard that matches your position.":"আপনার পোর্টাল বেছে নিন। লগইনের পর আপনার পদের সঙ্গে মিলিয়ে ড্যাশবোর্ড খুলবে।","Join SUCEC":"SUCEC-তে যোগ দিন","New here? Join first, then create your own login in the Member Portal.":"নতুন? আগে যোগ দিন, তারপর মেম্বার পোর্টালে নিজের লগইন তৈরি করুন।","Activate your account":"আপনার অ্যাকাউন্ট চালু করুন","Create login":"লগইন তৈরি করুন","Create your login":"আপনার লগইন তৈরি করুন","First time?":"প্রথমবার?","Login ID":"লগইন আইডি","Your email":"আপনার ইমেইল","New password (min 6)":"নতুন পাসওয়ার্ড (কমপক্ষে ৬)","New password (min 8)":"নতুন পাসওয়ার্ড (কমপক্ষে ৮)","New password (min 10, letters and numbers)":"নতুন পাসওয়ার্ড (কমপক্ষে ১০, অক্ষর ও সংখ্যা)","Repeat password":"পাসওয়ার্ড আবার দিন","Repeat new password":"নতুন পাসওয়ার্ড আবার দিন","Activate":"চালু করুন","Change my password":"আমার পাসওয়ার্ড বদলান","Change Password":"পাসওয়ার্ড বদলান","Save password":"পাসওয়ার্ড সংরক্ষণ করুন","Set a new password":"নতুন পাসওয়ার্ড দিন","Password changed.":"পাসওয়ার্ড বদলানো হয়েছে।","The two passwords are not the same.":"দুটি পাসওয়ার্ড এক নয়।","Use at least 10 characters with letters and numbers.":"অক্ষর ও সংখ্যাসহ কমপক্ষে ১০টি ক্যারেক্টার ব্যবহার করুন।","Logout":"লগআউট","Switch account":"অ্যাকাউন্ট বদলান","Back":"পেছনে","Close":"বন্ধ করুন","Cancel":"বাতিল","Save":"সংরক্ষণ করুন","Saved":"সংরক্ষিত","Saving...":"সংরক্ষণ হচ্ছে...","Delete":"মুছুন","Edit":"সম্পাদনা","Remove":"সরান","Add":"যোগ করুন","Approve":"অনুমোদন করুন","Reject":"প্রত্যাখ্যান করুন","Open":"খুলুন","View":"দেখুন","Download":"ডাউনলোড","Submit":"জমা দিন","Reset":"রিসেট","Done":"সম্পন্ন","OK":"ঠিক আছে","All":"সব","Search panel":"প্যানেল খুঁজুন","Clear search":"খোঁজ মুছুন","Search results":"খোঁজার ফলাফল","Search members, events, notices...":"সদস্য, ইভেন্ট, নোটিশ খুঁজুন...","Search notices, events, sections...":"নোটিশ, ইভেন্ট, বিভাগ খুঁজুন...","Search by name, student ID, phone or member code...":"নাম, শিক্ষার্থী আইডি, ফোন বা মেম্বার কোড দিয়ে খুঁজুন...","Search by name or batch...":"নাম বা ব্যাচ দিয়ে খুঁজুন...","Search name / ID":"নাম / আইডি খুঁজুন","Search name or ID...":"নাম বা আইডি খুঁজুন...","Search name or position...":"নাম বা পদ খুঁজুন...","Search bills...":"বিল খুঁজুন...","MAIN MENU":"প্রধান মেনু","MEMBERS":"সদস্য","CLUB":"ক্লাব","FINANCE":"অর্থ","PORTALS":"পোর্টাল","INBOX":"ইনবক্স","MEMBER ACCESS":"সদস্য প্রবেশাধিকার","SITE":"সাইট","Dashboard":"ড্যাশবোর্ড","ID Requests":"আইডি অনুরোধ","Member Directory":"সদস্য তালিকা","Add Member / Publish":"সদস্য যোগ / প্রকাশ","Finance & Accounts":"অর্থ ও হিসাব","Attendance":"উপস্থিতি","Member Tasks":"সদস্যের কাজ","Portal Notices":"পোর্টাল নোটিশ","Portal Settings":"পোর্টাল সেটিংস","Messages":"বার্তা","Change Requests":"পরিবর্তনের অনুরোধ","Password Requests":"পাসওয়ার্ড অনুরোধ","Roles & Permissions":"ভূমিকা ও অনুমতি","Meetings":"সভা","Internal Documents":"অভ্যন্তরীণ নথি","Certificates":"সার্টিফিকেট","Reports & Feedback":"রিপোর্ট ও মতামত","Home Page Cards":"হোম পেজ কার্ড","Student / Teacher Logins":"শিক্ষার্থী / শিক্ষক লগইন","Public Site":"পাবলিক সাইট","Club Dashboard":"ক্লাব ড্যাশবোর্ড","Pending Member ID Requests":"অপেক্ষমাণ মেম্বার আইডি অনুরোধ","Session-wise Committee":"সেশনভিত্তিক কমিটি","Gallery photos":"গ্যালারির ছবি","Campus Locations":"ক্যাম্পাসের অবস্থান","Messages from Contact Form":"যোগাযোগ ফর্মের বার্তা","ID Change Requests":"আইডি পরিবর্তনের অনুরোধ","Executive Password Requests (20 tk)":"নির্বাহী পাসওয়ার্ড অনুরোধ (২০ টাকা)","Roles & Permissions (who can do what)":"ভূমিকা ও অনুমতি (কে কী করতে পারবেন)","Internal documents":"অভ্যন্তরীণ নথি","Issue certificates":"সার্টিফিকেট দিন","Reports and feedback from members":"সদস্যদের রিপোর্ট ও মতামত","Home page cards (About / What we do / Facilities / Strategy)":"হোম পেজ কার্ড (সম্পর্কে / আমরা যা করি / সুবিধা / কৌশল)","Student / Teacher shared logins":"শিক্ষার্থী / শিক্ষক শেয়ার্ড লগইন","Attendance (admin can mark anyone)":"উপস্থিতি (অ্যাডমিন সবাইকে দিতে পারবেন)","Tasks / Who does what":"কাজ / কে কী করবেন","Portal Notices (student notice box)":"পোর্টাল নোটিশ (শিক্ষার্থী নোটিশ বক্স)","Portal Settings (ON / OFF switches)":"পোর্টাল সেটিংস (চালু / বন্ধ সুইচ)","Export / Move out":"এক্সপোর্ট / সরিয়ে নিন","Export all data (move to any hosting)":"সব ডেটা এক্সপোর্ট করুন (যেকোনো হোস্টিংয়ে নিন)","CLUB PANEL":"ক্লাব প্যানেল","TEACHER PANEL":"শিক্ষক প্যানেল","STUDENT PANEL":"শিক্ষার্থী প্যানেল","Panel":"প্যানেল","Teacher":"শিক্ষক","Member":"সদস্য","Student":"শিক্ষার্থী","Export CSV":"CSV এক্সপোর্ট","+ Add Member":"+ সদস্য যোগ করুন","All clear. Nothing waiting.":"সব ঠিক আছে। কিছু অপেক্ষা করছে না।","No messages yet.":"এখনো কোনো বার্তা নেই।","To do":"করণীয়","Quick actions":"দ্রুত কাজ","Latest members":"সর্বশেষ সদস্য","Latest messages":"সর্বশেষ বার্তা","Month":"মাস","Income":"আয়","Expense":"ব্যয়","Net":"নিট","No data yet.":"এখনো কোনো ডেটা নেই।","Note":"নোট","Method":"পদ্ধতি","Number":"নম্বর","Undo verify":"যাচাই বাতিল করুন","Mark verified":"যাচাইকৃত করুন","No payments.":"কোনো পেমেন্ট নেই।","ADD ENTRY":"এন্ট্রি যোগ করুন","Expense / extra income":"ব্যয় / অতিরিক্ত আয়","Save entry":"এন্ট্রি সংরক্ষণ করুন","Collected by method":"পদ্ধতি অনুযায়ী সংগ্রহ","Balance":"ব্যালেন্স","Export accounts CSV":"হিসাব CSV এক্সপোর্ট","Month-wise summary":"মাসভিত্তিক সারসংক্ষেপ","Expense & extra income list":"ব্যয় ও অতিরিক্ত আয়ের তালিকা","Member payments":"সদস্য পেমেন্ট","Verified":"যাচাইকৃত","Not verified":"যাচাই হয়নি","Enter a valid amount.":"সঠিক পরিমাণ দিন।","NEW SESSION":"নতুন সেশন","Class / meeting":"ক্লাস / সভা","Create session":"সেশন তৈরি করুন","Mark all Present":"সবাইকে উপস্থিত করুন","ASSIGN WORK":"কাজ দিন","Who does what":"কে কী করবেন","Member *":"সদস্য *","Assign":"দিন","No tasks yet.":"এখনো কোনো কাজ নেই।","Student notice box":"শিক্ষার্থী নোটিশ বক্স","POST NOTICE":"নোটিশ প্রকাশ করুন","Post":"প্রকাশ করুন","Notice":"নোটিশ","For":"কার জন্য","No notices yet.":"এখনো কোনো নোটিশ নেই।","OFF by theme":"থিম থেকে বন্ধ","Date":"তারিখ","Status":"অবস্থা","Action":"কাজ","Type":"ধরন","Phone":"ফোন","Category":"বিভাগ","Title":"শিরোনাম","Title *":"শিরোনাম *","Description":"বিবরণ","Payment":"পেমেন্ট","Amount":"পরিমাণ","Session":"সেশন","Deadline":"শেষ তারিখ","Present":"উপস্থিত","Absent":"অনুপস্থিত","Leave":"ছুটি","open":"খোলা","Closed":"বন্ধ","Pending":"অপেক্ষমাণ","Approved":"অনুমোদিত","Rejected":"প্রত্যাখ্যাত","Active":"সক্রিয়","active":"সক্রিয়","disabled":"নিষ্ক্রিয়","Paid":"পরিশোধিত","Unpaid":"অপরিশোধিত","Due":"বাকি","Position":"পদ","Designation":"পদবি","Code":"কোড","Applied":"আবেদন করেছেন","Photo":"ছবি","Info":"তথ্য","Event":"ইভেন্ট","Course":"কোর্স","Resource":"উপকরণ","Section":"বিভাগ","Who":"কে","Work":"কাজ","Mark":"দিন","By":"দ্বারা","Where / why":"কোথায় / কেন","ID change fees":"আইডি পরিবর্তন ফি","Other income":"অন্য আয়","Total spent":"মোট ব্যয়","Add notice":"নোটিশ যোগ করুন","Link URL (optional, headline click korle new tab e khulbe)":"লিংক URL (ঐচ্ছিক, হেডলাইনে ক্লিক করলে নতুন ট্যাবে খুলবে)","Image / photo URL (optional)":"ছবির URL (ঐচ্ছিক)","Send to":"পাঠান","Everyone":"সবাই","Executive committee only":"শুধু নির্বাহী কমিটি","Show on the website":"ওয়েবসাইটে দেখান","Google Classroom (committee only)":"Google Classroom (শুধু কমিটি)","Publish":"প্রকাশ করুন","Add event":"ইভেন্ট যোগ করুন","Ends at (optional)":"শেষ হবে (ঐচ্ছিক)","Registration deadline (optional)":"নিবন্ধনের শেষ তারিখ (ঐচ্ছিক)","Venue":"স্থান","Event poster / cover image URL":"কভার ছবির URL","Registration link":"নিবন্ধন লিংক","Publish event":"ইভেন্ট প্রকাশ করুন","Publish notice":"নোটিশ প্রকাশ করুন","ADD EVENT":"ইভেন্ট যোগ করুন","ADD NOTICE":"নোটিশ যোগ করুন","Nothing here yet.":"এখানে এখনো কিছু নেই।","No members yet.":"এখনো কোনো সদস্য নেই।","Nothing here yet. Uporer form theke add koro.":"এখানে এখনো কিছু নেই। উপরের ফর্ম থেকে যোগ করুন।","Publish korlei website er Events section e show korbe.":"প্রকাশ করলেই ওয়েবসাইটের ইভেন্ট বিভাগে দেখাবে।","Website e dekhate \"Show on the website\" tick rakho.":"ওয়েবসাইটে দেখাতে “ওয়েবসাইটে দেখান” টিক রাখুন।","ADD MEMBER":"সদস্য যোগ করুন","Add member & generate ID card":"সদস্য যোগ করে আইডি কার্ড তৈরি করুন","Add member & generate ID":"সদস্য যোগ করে আইডি তৈরি করুন","Photo * (PNG/JPG, max 3MB)":"ছবি * (PNG/JPG, সর্বোচ্চ 3MB)","Please choose a photo.":"একটি ছবি বেছে নিন।","Please choose an image (JPG or PNG).":"একটি ছবি বেছে নিন (JPG বা PNG)।","Photo is still being prepared. Try again in a second.":"ছবি এখনো তৈরি হচ্ছে। এক সেকেন্ড পরে আবার চেষ্টা করুন।","Member added. ID:":"সদস্য যোগ হয়েছে। আইডি:","+ Add course":"+ কোর্স যোগ করুন","Course form ta Add Member / Publish page e khulbe.":"কোর্স ফর্মটি সদস্য যোগ / প্রকাশ পৃষ্ঠায় খুলবে।","No courses yet.":"এখনো কোনো কোর্স নেই।","Who sees":"কারা দেখবেন","Video":"ভিডিও","Publishing...":"প্রকাশ হচ্ছে...","GALLERY":"গ্যালারি","Add gallery photo":"গ্যালারিতে ছবি যোগ করুন","Caption (e.g. Workshop, Site visit)":"ক্যাপশন (যেমন ওয়ার্কশপ, সাইট ভিজিট)","...or image URL":"...অথবা ছবির URL","Add photo":"ছবি যোগ করুন","No photo yet.":"এখনো কোনো ছবি নেই।","Photo file ba image URL dao.":"ছবির ফাইল বা ছবির URL দিন।","JPG/PNG photo dao.":"JPG/PNG ছবি দিন।","No change requests yet.":"এখনো কোনো পরিবর্তনের অনুরোধ নেই।","Wants to change":"বদলাতে চান","Loading password requests...":"পাসওয়ার্ড অনুরোধ লোড হচ্ছে...","Executive password change payment":"নির্বাহী পাসওয়ার্ড পরিবর্তনের পেমেন্ট","No password change request yet.":"এখনো কোনো পাসওয়ার্ড পরিবর্তনের অনুরোধ নেই।","Fit photo":"ছবি মানানসই করুন","Payment verified":"পেমেন্ট যাচাই হয়েছে","Allow generate again":"আবার তৈরি করতে দিন","Edit all details":"সব তথ্য সম্পাদনা করুন","Committee profile":"কমিটি প্রোফাইল","Committee session (e.g. 2026-27)":"কমিটি সেশন (যেমন ২০২৬-২৭)","Short bio / message (shown on committee page)":"সংক্ষিপ্ত পরিচিতি / বার্তা (কমিটি পৃষ্ঠায় দেখাবে)","Facebook link":"Facebook লিংক","LinkedIn link":"LinkedIn লিংক","Show on public committee page":"পাবলিক কমিটি পৃষ্ঠায় দেখান","Save profile":"প্রোফাইল সংরক্ষণ করুন","SECURITY":"নিরাপত্তা","Password change payment lagbe":"পাসওয়ার্ড বদলাতে পেমেন্ট লাগবে","Bujhlam":"বুঝলাম","Mark / view names":"নাম দিন / দেখুন","No attendance session yet.":"এখনো কোনো উপস্থিতি সেশন নেই।","No attendance session yet. The admin creates sessions.":"এখনো কোনো উপস্থিতি সেশন নেই। অ্যাডমিন সেশন তৈরি করেন।","Student-wise (you can mark)":"শিক্ষার্থী অনুযায়ী (আপনি দিতে পারবেন)","Student-wise":"শিক্ষার্থী অনুযায়ী","Latest notices":"সর্বশেষ নোটিশ","No notice right now.":"এখন কোনো নোটিশ নেই।","My status":"আমার অবস্থা","Give attendance":"উপস্থিতি দিন","Post notice":"নোটিশ প্রকাশ করুন","View names":"নাম দেখুন","No work assigned to you yet.":"আপনাকে এখনো কোনো কাজ দেওয়া হয়নি।","No task assigned yet.":"এখনো কোনো কাজ দেওয়া হয়নি।","No committee data yet.":"এখনো কোনো কমিটি ডেটা নেই।","Where the money came from":"টাকা কোথা থেকে এসেছে","Income & expense list":"আয় ও ব্যয়ের তালিকা","No entries yet.":"এখনো কোনো এন্ট্রি নেই।","Watch":"দেখুন","No resources yet.":"এখনো কোনো উপকরণ নেই।","From":"থেকে","Subject / Message":"বিষয় / বার্তা","read":"পড়া হয়েছে","Mark read":"পড়া হয়েছে করুন","Reply":"উত্তর দিন","ADD LOCATION":"অবস্থান যোগ করুন","Campus / building":"ক্যাম্পাস / ভবন","Shows on the Contact page with a Google Map.":"যোগাযোগ পৃষ্ঠায় Google Mapসহ দেখাবে।","Add location":"অবস্থান যোগ করুন","Address":"ঠিকানা","No locations yet.":"এখনো কোনো অবস্থান নেই।","Home page cards":"হোম পেজ কার্ড","Card":"কার্ড","No custom cards yet. The default cards are showing.":"এখনো কোনো কাস্টম কার্ড নেই। ডিফল্ট কার্ড দেখাচ্ছে।","SHARED LOGINS":"শেয়ার্ড লগইন","Student / Teacher login":"শিক্ষার্থী / শিক্ষক লগইন","Login email":"লগইন ইমেইল","Student panel":"শিক্ষার্থী প্যানেল","Teacher panel":"শিক্ষক প্যানেল","Remove (no panel)":"সরান (কোনো প্যানেল নয়)","No login linked yet.":"এখনো কোনো লগইন যুক্ত নেই।","What you can do here":"এখানে আপনি যা করতে পারবেন","MY PROFILE":"আমার প্রোফাইল","My Profile":"আমার প্রোফাইল","My ID Card":"আমার আইডি কার্ড","My History":"আমার ইতিহাস","Resources":"উপকরণ","Feedback":"মতামত","My Tasks":"আমার কাজ","Submit Report":"রিপোর্ট জমা দিন","Documents":"নথি","Participants":"অংশগ্রহণকারী","Income & Expense":"আয় ও ব্যয়","Manage Meetings":"সভা পরিচালনা","Manage Documents":"নথি পরিচালনা","Issue Certificate":"সার্টিফিকেট দিন","Event link":"ইভেন্ট লিংক","No event yet.":"এখনো কোনো ইভেন্ট নেই।","My event registrations":"আমার ইভেন্ট নিবন্ধন","My attendance":"আমার উপস্থিতি","MY ATTENDANCE":"আমার উপস্থিতি","Feedback and suggestions":"মতামত ও পরামর্শ","Your message goes to the club committee.":"আপনার বার্তা ক্লাব কমিটির কাছে যাবে।","REPORT":"রিপোর্ট","Submit a report":"রিপোর্ট জমা দিন","Meeting report":"সভার রিপোর্ট","Activity report":"কার্যক্রমের রিপোর্ট","Choose an event":"একটি ইভেন্ট বেছে নিন","EVENT":"ইভেন্ট","Add an event (shows on the website)":"ইভেন্ট যোগ করুন (ওয়েবসাইটে দেখাবে)","Reports":"রিপোর্ট","MEETING":"সভা","Add a meeting":"সভা যোগ করুন","DOCUMENT":"নথি","Add an internal document":"অভ্যন্তরীণ নথি যোগ করুন","Keep the file on Google Drive / Docs and paste its link. It uses no website storage.":"ফাইলটি Google Drive / Docs-এ রেখে লিংক বসান। ওয়েবসাইটের স্টোরেজ লাগবে না।","CERTIFICATE":"সার্টিফিকেট","Issue a certificate":"সার্টিফিকেট দিন","Certificate title *":"সার্টিফিকেটের শিরোনাম *","Link (https://...) *":"লিংক (https://...) *","Issue":"দিন","Every member makes his":"প্রতিটি সদস্য নিজের","own login":"লগইন তৈরি করেন","from":"থেকে","Member Panel":"মেম্বার প্যানেল","Tick / untick below, it saves at once.":"নিচে টিক দিন / তুলুন, সঙ্গে সঙ্গে সংরক্ষিত হবে।","Add a new role / position name":"নতুন ভূমিকা / পদের নাম যোগ করুন","Add role":"যোগ করুন","Student / Teacher ID":"শিক্ষার্থী / শিক্ষক আইডি","Activation is not set up yet. Ask the admin.":"চালু করার ব্যবস্থা এখনো হয়নি। অ্যাডমিনকে বলুন।","Creating your login...":"আপনার লগইন তৈরি হচ্ছে...","Account ready. Please login.":"অ্যাকাউন্ট তৈরি। লগইন করুন।","Could not reach the server. Try again.":"সার্ভারে পৌঁছানো যায়নি। আবার চেষ্টা করুন।","Could not reach the server.":"সার্ভারে পৌঁছানো যায়নি।","Password change request pending":"পাসওয়ার্ড পরিবর্তনের অনুরোধ অপেক্ষমাণ","Refresh status":"অবস্থা আবার দেখুন","Income and expense":"আয় ও ব্যয়","Income only":"শুধু আয়","Expense only":"শুধু ব্যয়","All status":"সব অবস্থা","All methods":"সব পদ্ধতি","Duty":"দায়িত্ব","No duty assigned yet.":"এখনো কোনো দায়িত্ব দেওয়া হয়নি।","DUTY":"দায়িত্ব","Assign a duty":"দায়িত্ব দিন","Duty (what to do)":"দায়িত্ব (কী করতে হবে)","Give to a person":"একজনকে দিন","- choose a person -":"- একজনকে বেছে নিন -","...or to a position (everyone with it sees it)":"...অথবা একটি পদকে (ওই পদের সবাই দেখবেন)","Add duty":"দায়িত্ব যোগ করুন","Download PDF":"PDF ডাউনলোড","Login ID:":"লগইন আইডি:","Password (shown only now):":"পাসওয়ার্ড (শুধু এখন দেখাচ্ছে):","Copy login + password":"লগইন + পাসওয়ার্ড কপি করুন","Send it privately, not in a public group. It cannot be shown again. If it is lost, press Reset.":"ব্যক্তিগতভাবে পাঠান, পাবলিক গ্রুপে নয়। আবার দেখানো যাবে না। হারালে রিসেট চাপুন।","SHARED LOGIN":"শেয়ার্ড লগইন","New Student / Teacher login":"নতুন শিক্ষার্থী / শিক্ষক লগইন","The system makes a strong random password and shows it once.":"সিস্টেম শক্তিশালী এলোমেলো পাসওয়ার্ড তৈরি করে একবার দেখায়।","Student panel (all students)":"শিক্ষার্থী প্যানেল (সব শিক্ষার্থী)","Teacher panel (all teachers)":"শিক্ষক প্যানেল (সব শিক্ষক)","Label (only you see it)":"লেবেল (শুধু আপনি দেখবেন)","Shared logins":"শেয়ার্ড লগইন","Share on WhatsApp":"WhatsApp-এ শেয়ার করুন","Rules & documents":"নিয়ম ও নথি","No rule book or document has been posted yet.":"এখনো কোনো নিয়মের বই বা নথি প্রকাশিত হয়নি।","Add or extend a subscriber":"সাবস্ক্রাইবার যোগ বা মেয়াদ বাড়ান","Days to add":"যোগ করার দিন","30 days":"৩০ দিন","90 days":"৯০ দিন","180 days":"১৮০ দিন","1 year":"১ বছর","Note (payment, TrxID)":"নোট (পেমেন্ট, TrxID)","Revoke":"বাতিল করুন","No member with this Student ID.":"এই শিক্ষার্থী আইডির কোনো সদস্য নেই।","MY PLAN":"আমার প্ল্যান","Valid until":"মেয়াদ শেষ","Valid thru":"মেয়াদ শেষ","ID CARD":"আইডি কার্ড","General Member card colours":"সাধারণ সদস্য কার্ডের রঙ","Save for General Member cards":"সাধারণ সদস্য কার্ডের জন্য সংরক্ষণ করুন","Back to default":"ডিফল্টে ফিরুন","Loading executive members...":"নির্বাহী সদস্য লোড হচ্ছে...","EXECUTIVE MEMBERS":"নির্বাহী সদস্য","Manual colour for each executive member":"প্রতিটি নির্বাহী সদস্যের জন্য আলাদা রঙ","Show all members (General Member shoho)":"সব সদস্য দেখান (সাধারণ সদস্যসহ)","Save manual colours":"আলাদা রঙ সংরক্ষণ করুন","Default colour":"ডিফল্ট রঙ","Custom colour":"কাস্টম রঙ","No member found.":"কোনো সদস্য পাওয়া যায়নি।","CONTENT":"কনটেন্ট","Content control and Drive backup":"কনটেন্ট নিয়ন্ত্রণ ও Drive ব্যাকআপ","Blog address:":"ব্লগ ঠিকানা:","Drive copy:":"Drive কপি:","Premium:":"প্রিমিয়াম:","Sync now":"এখনই সিঙ্ক করুন","Syncing...":"সিঙ্ক হচ্ছে...","Done.":"সম্পন্ন।","EXPORT":"এক্সপোর্ট","Take all your data with you":"আপনার সব ডেটা সঙ্গে নিন","Read all my data":"আমার সব ডেটা পড়ুন","Download everything (one JSON file)":"সব ডাউনলোড করুন (একটি JSON ফাইল)","The other places your data lives":"আপনার ডেটা যেখানে যেখানে আছে","Website content":"ওয়েবসাইট কনটেন্ট","Google Drive":"Google Drive","Google Sheets":"Google Sheets","Photo and certificate files":"ছবি ও সার্টিফিকেট ফাইল","not available":"পাওয়া যাচ্ছে না","Club name & logo":"ক্লাবের নাম ও লোগো","Blog Posts":"ব্লগ পোস্ট","← Newer":"← নতুন","Older →":"পুরনো →","PREVIEW":"প্রিভিউ","CONNECT":"যোগাযোগ","SCAN TO VERIFY":"যাচাই করতে স্ক্যান করুন","ID Card":"আইডি কার্ড","Mission & Vision":"লক্ষ্য ও দৃষ্টিভঙ্গি","Faculty Advisor":"ফ্যাকাল্টি অ্যাডভাইজর","News":"খবর","Verified Members":"যাচাইকৃত সদস্য","Click \"ID Card\" to view the official digital ID.":"অফিসিয়াল ডিজিটাল আইডি দেখতে “আইডি কার্ড” ক্লিক করুন।","Confirm payment details":"পেমেন্টের তথ্য নিশ্চিত করুন","Change":"বদলান","Phone (the one you joined with)":"ফোন (যোগ দেওয়ার সময় যেটি দিয়েছিলেন)","What do you want to change?":"আপনি কী বদলাতে চান?","For approved club members and teachers. Use your Member ID and the phone number you joined with.":"অনুমোদিত ক্লাব সদস্য ও শিক্ষকদের জন্য। মেম্বার আইডি ও যোগ দেওয়ার ফোন নম্বর ব্যবহার করুন।","Member ID or phone is not correct, or your ID is not approved yet.":"মেম্বার আইডি বা ফোন নম্বর ঠিক নয়, অথবা আইডি এখনো অনুমোদিত হয়নি।","No courses yet":"এখনো কোনো কোর্স নেই","Connect Supabase to show courses.":"কোর্স দেখাতে Supabase যুক্ত করুন।","Drag the photo to move it. Use the slider or pinch to zoom.":"ছবি টেনে সরান। জুম করতে স্লাইডার বা পিঞ্চ ব্যবহার করুন।","Save fitted photo":"মানানসই ছবি সংরক্ষণ করুন","Use original":"আসলটি ব্যবহার করুন","Select":"বেছে নিন","Your photo is still being prepared. Please wait a second and press Submit again.":"আপনার ছবি এখনো তৈরি হচ্ছে। এক সেকেন্ড অপেক্ষা করে আবার জমা দিন।","Please tell us why you want to join (at least 15 characters).":"কেন যোগ দিতে চান লিখুন (কমপক্ষে ১৫ ক্যারেক্টার)।","Administration Portal":"প্রশাসন পোর্টাল","For Super Admin and Executive Committee officers. Use your own email and password.":"সুপার অ্যাডমিন ও নির্বাহী কমিটির কর্মকর্তাদের জন্য। নিজের ইমেইল ও পাসওয়ার্ড ব্যবহার করুন।","Email / Login ID":"ইমেইল / লগইন আইডি","This account has no Administration access. Ask the Super Admin to set your position.":"এই অ্যাকাউন্টের প্রশাসন প্রবেশাধিকার নেই। সুপার অ্যাডমিনকে আপনার পদ ঠিক করতে বলুন।","This login is not set up for this portal. Ask the admin to check this account.":"এই লগইন এই পোর্টালের জন্য তৈরি নয়। অ্যাডমিনকে অ্যাকাউন্টটি দেখতে বলুন।","This panel is switched off by the admin for now.":"অ্যাডমিন আপাতত এই প্যানেল বন্ধ রেখেছেন।","Check your email and confirm it, then login here.":"ইমেইল দেখে নিশ্চিত করুন, তারপর এখানে লগইন করুন।","Link your membership":"আপনার সদস্যপদ যুক্ত করুন","Type your Student ID and the phone number the club has for you. Only your teacher or the admin can mark attendance.":"আপনার শিক্ষার্থী আইডি ও ক্লাবের কাছে থাকা ফোন নম্বর দিন। শুধু শিক্ষক বা অ্যাডমিন উপস্থিতি দিতে পারবেন।","Show my attendance":"আমার উপস্থিতি দেখান","No session yet.":"এখনো কোনো সেশন নেই।","Only teachers and the admin mark attendance. Students can only see their own status. Mark anyone below.":"শুধু শিক্ষক ও অ্যাডমিন উপস্থিতি দেন। শিক্ষার্থীরা শুধু নিজের অবস্থা দেখতে পারবেন। নিচে যেকোনো জনকে দিন।","Switch a feature ON or OFF for everyone. A feature that is listed in":"সবার জন্য একটি ফিচার চালু বা বন্ধ করুন। যে ফিচার তালিকায় আছে","inside the theme (Edit HTML) stays OFF even if you switch it ON here.":"থিমের ভেতরে (Edit HTML) থাকলে এখানে চালু করলেও বন্ধ থাকবে।","Enter the number you paid from":"যে নম্বর থেকে পেমেন্ট করেছেন তা দিন","Exactly":"ঠিক","Bangladesh mobile number, like 01712345678":"বাংলাদেশি মোবাইল নম্বর, যেমন 01712345678","Enter your team name":"দলের নাম দিন","Search or select your institute":"প্রতিষ্ঠান খুঁজুন বা বেছে নিন","Enter coupon code":"কুপন কোড দিন","Enter referral code (if any)":"রেফারেল কোড দিন (যদি থাকে)","bKash / Nagad TrxID, if you already paid":"bKash / Nagad TrxID, যদি আগেই পেমেন্ট করে থাকেন","e.g. Treasurer":"যেমন কোষাধ্যক্ষ","e.g. sucec-student":"যেমন sucec-student","e.g. Students 2026":"যেমন শিক্ষার্থী ২০২৬","Drag to change the order":"ক্রম বদলাতে টানুন","Open menu":"মেনু খুলুন","Club panel menu":"ক্লাব প্যানেল মেনু","Only if this was marked verified by mistake":"শুধু ভুল করে যাচাই করা হলে","+ Add a position...":"+ একটি পদ যোগ করুন...","Other (type my own)...":"অন্য (নিজে লিখুন)...","EDIT MEMBER":"সদস্য সম্পাদনা","Save changes":"পরিবর্তন সংরক্ষণ করুন","Unlink his login":"তার লগইন আলাদা করুন","Position(s) - pick one or more":"পদ (এক বা একাধিক বেছে নিন)","General Member":"সাধারণ সদস্য","Executive Member":"নির্বাহী সদস্য","Organizing Secretary":"সাংগঠনিক সম্পাদক","Head Organizer":"প্রধান সংগঠক","Publication Secretary":"প্রকাশনা সম্পাদক","Cultural Secretary":"সাংস্কৃতিক সম্পাদক","Treasurer":"কোষাধ্যক্ষ","Head of IT Department":"আইটি বিভাগের প্রধান","Joint General Secretary":"যুগ্ম সাধারণ সম্পাদক","General Secretary":"সাধারণ সম্পাদক","Vice President":"সহ-সভাপতি","President":"সভাপতি","Phase 1 · Nov 2026 to Jan 2027":"পর্যায় ১ · নভে ২০২৬ থেকে জানু ২০২৭","Launch the club, form the committee, recruit first 100 members, open social pages.":"ক্লাব চালু করুন, কমিটি গঠন করুন, প্রথম ১০০ সদস্য নিন, সামাজিক পৃষ্ঠা খুলুন।","Phase 2 · Feb to Jun 2027":"পর্যায় ২ · ফেব্রু থেকে জুন ২০২৭","Run monthly workshops, start free courses, add member login for premium courses.":"মাসিক ওয়ার্কশপ চালান, ফ্রি কোর্স শুরু করুন, প্রিমিয়াম কোর্সের জন্য মেম্বার লগইন যোগ করুন।","Phase 3 · Jul to Dec 2027":"পর্যায় ৩ · জুলাই থেকে ডিসে ২০২৭","Industry partnerships, internship pipeline, first inter-university competition.":"ইন্ডাস্ট্রি অংশীদারিত্ব, ইন্টার্নশিপের সুযোগ, প্রথম আন্তঃবিশ্ববিদ্যালয় প্রতিযোগিতা।","Phase 4 · 2028 onward":"পর্যায় ৪ · ২০২৮ থেকে","Alumni network, annual conference, research and sustainability projects.":"অ্যালামনাই নেটওয়ার্ক, বার্ষিক সম্মেলন, গবেষণা ও টেকসই প্রকল্প।"};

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