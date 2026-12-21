
/* ===== script-05 ===== */


/* v47: SUCEC AI assistant. Answer Google Sheet QA tab theke ashe
   (CFG.AI_SHEET_URL); Sheet setup na thakle embedded preset answer cholbe.
   Unknown question Sheet e log hoy na (privacy). */
(function(){
var FALLBACK_QA=[
 {keywords:['join','member hobo','vorti','সদস্য','যোগ'],answer:'Join korte Join page e form puron kore membership fee dao. Admin verify korlei digital Member ID card live hobe.',answer_en:'To join, fill in the form on the Join page and pay the membership fee. Once the admin verifies it, your digital Member ID card will be live.',answer_bn:'যোগ দিতে Join page-এ ফর্ম পূরণ করে membership fee দিন। Admin verify করলেই আপনার digital Member ID card চালু হবে।',link:'#join'},
 {keywords:['fee','taka','bkash','nagad','payment','ফি','টাকা'],answer:'Membership fee Join page e dekhano thake. bKash/Nagad e payment kore TrxID dite hoy.',answer_en:'The membership fee is shown on the Join page. Pay by bKash/Nagad and submit the TrxID.',answer_bn:'Membership fee Join page-এ দেখানো আছে। bKash/Nagad-এ payment করে TrxID দিতে হয়।',link:'#join'},
 {keywords:['member id','id card','verify','qr','আইডি'],answer:'Join approve hole Member ID page theke Student ID ar phone diye digital ID card dekhte parba.',answer_en:'After your joining is approved, you can view your digital ID card from the Member ID page using your Student ID and phone number.',answer_bn:'Join approve হলে Member ID page থেকে Student ID ও phone number দিয়ে digital ID card দেখতে পারবেন।',link:'#card'},
 {keywords:['event','workshop','seminar','ইভেন্ট'],answer:'Upcoming event Events page e ache — date, venue ar registration link shoho.',answer_en:'Upcoming events are on the Events page, with date, venue and registration link.',answer_bn:'আসন্ন event Events page-এ আছে — date, venue ও registration link সহ।',link:'#events'},
 {keywords:['notice','নোটিশ'],answer:'Latest notice home page er notice bar e rolling hoy, Events & News page eo paba.',answer_en:'The latest notices roll on the home page notice bar and are also on the Events & News page.',answer_bn:'সর্বশেষ notice home page-এর notice bar-এ rolling হয়, Events & News page-এও পাবেন।',link:'#events'},
 {keywords:['course','কোর্স'],answer:'Free video course Courses section e ache. Kichu course sudhu member der jonno.',answer_en:'Free video courses are in the Courses section. Some courses are for members only.',answer_bn:'Free video course Courses section-এ আছে। কিছু course শুধু member-দের জন্য।',link:'#courses'},
 {keywords:['password','login','পাসওয়ার্ড','লগইন'],answer:'Member login e Login ID holo Student ID. Password bhule gele Forgot password use koro ba admin ke bolo.',answer_en:'For member login, the Login ID is your Student ID. If you forget your password, use Forgot password or contact the admin.',answer_bn:'Member login-এ Login ID হলো আপনার Student ID। Password ভুলে গেলে Forgot password ব্যবহার করুন বা admin-কে জানান।',link:'#member'},
 {keywords:['committee','president','কমিটি'],answer:'Full committee list Committee section e ache.',answer_en:'The full committee list is in the Committee section.',answer_bn:'সম্পূর্ণ committee list Committee section-এ আছে।',link:'#committee'},
 {keywords:['contact','যোগাযোগ'],answer:'Contact section e email, phone ar campus location ache.',answer_en:'The Contact section has the email, phone number and campus location.',answer_bn:'Contact section-এ email, phone number ও campus location আছে।',link:'#contact'},
 {keywords:['hello','hi','salam','হ্যালো'],answer:'Assalamu alaikum! Join, Member ID, event, course ba notice niye question koro.',answer_en:'Assalamu alaikum! Ask me about joining, Member ID, events, courses or notices.',answer_bn:'আসসালামু আলাইকুম! যোগ দেওয়া, Member ID, event, course বা notice নিয়ে প্রশ্ন করুন।',link:''}
];
var qa=null;
try{qa=JSON.parse(localStorage.getItem('sucec_qa_cache_v3')||'null')}catch(e){}
if(!Array.isArray(qa)||!qa.length)qa=FALLBACK_QA;
function sheetUrl(){return (typeof CFG!=='undefined'&&/^https:\/\//.test(CFG.AI_SHEET_URL||''))?CFG.AI_SHEET_URL:''}
function fetchQa(){
  var u=sheetUrl();if(!u||!window.fetch)return;
  fetch(u+(u.indexOf('?')>-1?'&':'?')+'action=qa').then(function(r){return r.json()})
  .then(function(d){
    if(d&&Array.isArray(d.qa)&&d.qa.length){
      qa=d.qa.slice(0,500);
      try{localStorage.setItem('sucec_qa_cache_v3',JSON.stringify(qa))}catch(e){}
    }
  }).catch(function(){});
}
function matchQa(text){
  var t=' '+String(text||'').toLowerCase().replace(/\s+/g,' ')+' ';
  var best=null,score=0;
  qa.forEach(function(item){
    var sc=0;(item.keywords||[]).forEach(function(k){
      k=String(k||'').trim().toLowerCase();
      if(k&&t.indexOf(k)>-1)sc+=k.length;
    });
    if(sc>score){score=sc;best=item}
  });
  return score>0?best:null;
}
function lang(){try{return localStorage.getItem('sucec_lang')==='bn'?'bn':'en'}catch(e){return 'en'}}
function detectLang(text){var t=String(text||'');if(/[\u0980-\u09FF]/.test(t))return 'bn';var w=t.toLowerCase().split(/[^a-z]+/);var bg=['ki','kivabe','hobe','dao','bolo','chai','kora','korbo','korle','ache','theke','jonno','koto','kobe','kothay','hobo','vorti','taka','na','ar','ami','tumi','apni','bolen','den','lagbe','parbo','jante','somossa','kemon','valo','dhonnobad','assalamu','salam'];for(var i=0;i<w.length;i++)if(bg.indexOf(w[i])>-1)return 'bg';return 'en'}
function pickAnswer(hit,L){return hit['answer_'+L]||(L==='bg'?hit.answer_banglish||hit.answer:hit.answer)||''}
var T={
 en:{hi:'Hi! I am the SUCEC assistant. Ask me about joining, Member ID, events, courses or notices.',ph:'Type your question...',go:'Send',
     unknown:'Sorry, I do not have an answer for that yet. Try asking about joining, Member ID, events, courses or notices — or message the club from the Contact section.',
     quick:['How to join?','Member ID','Upcoming events','Courses']},
 bn:{hi:'হ্যালো! আমি SUCEC assistant। যোগ দেওয়া, Member ID, event, course বা notice নিয়ে জিজ্ঞেস করুন।',ph:'আপনার প্রশ্ন লিখুন...',go:'পাঠান',
     unknown:'দুঃখিত, এই প্রশ্নের উত্তর আমার কাছে নেই। যোগ দেওয়া, Member ID, event, course বা notice নিয়ে জিজ্ঞেস করুন, অথবা Contact section থেকে ক্লাবে মেসেজ করুন।',
     quick:['কীভাবে যোগ দেব?','Member ID','আসন্ন event','Course']},
 bg:{unknown:'Sorry, ei question er answer amar kache nai. Join, Member ID, event, course ba notice niye ask koro, ba Contact section theke club ke message dao.'}
};
function build(){
  if(document.getElementById('sucec-ai-btn'))return;
  var btn=document.createElement('button');btn.id='sucec-ai-btn';btn.type='button';
  btn.setAttribute('aria-label','SUCEC assistant');
  btn.innerHTML='<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>';
  var box=document.createElement('div');box.id='sucec-ai-box';box.className='notranslate';box.setAttribute('translate','no');
  box.innerHTML='<div id="sucec-ai-head"><span>SUCEC Assistant</span><button id="sucec-ai-x" type="button" aria-label="Close">&times;</button></div>'
    +'<div id="sucec-ai-log"></div><div id="sucec-ai-quick"></div>'
    +'<div id="sucec-ai-row"><input id="sucec-ai-in" maxlength="500"><button id="sucec-ai-go" type="button"></button></div>';
  document.body.appendChild(btn);document.body.appendChild(box);
  var log=box.querySelector('#sucec-ai-log'),inp=box.querySelector('#sucec-ai-in'),
      go=box.querySelector('#sucec-ai-go'),quick=box.querySelector('#sucec-ai-quick'),greeted=false;
  function add(text,who,link,label){
    var d=document.createElement('div');d.className='sucec-ai-m '+(who==='u'?'sucec-ai-u':'sucec-ai-b');
    d.textContent=text;
    if(link){var a=document.createElement('a');a.href=link;a.textContent=label||'Open page →';a.style.cssText='display:inline-block;margin-top:8px;padding:6px 12px;border-radius:999px;background:#7b2d8b;color:#fff;font-weight:600;text-decoration:none';d.appendChild(document.createElement('br'));d.appendChild(a)}
    log.appendChild(d);log.scrollTop=log.scrollHeight;return d;
  }
  function refreshLang(){
    var t=T[lang()];inp.placeholder=t.ph;go.textContent=t.go;
    quick.innerHTML='';
    t.quick.forEach(function(q){
      var b=document.createElement('button');b.type='button';b.textContent=q;
      b.onclick=function(){ask(q)};quick.appendChild(b);
    });
  }
  function logChat(question,answer,lang,source){
    try{
      if(!window.CFG||!CFG.AI_SHEET_URL)return;
      var hash=String(location.hash||'#home').toLowerCase();
      var me=window.PME||{},sess=window.SESSION||{},user=sess.user||{};
      var pos=String(me.position||me.designation||'');
      var area='Public Website',panel='Public';
      if(hash.indexOf('#admin')===0){area='Portal';panel='Administration Panel'}
      else if(hash.indexOf('#student')===0){area='Portal';panel='Student Panel'}
      else if(hash.indexOf('#teacher')===0){area='Portal';panel='Faculty / Teacher Panel'}
      else if(hash.indexOf('#member')===0){area='Portal';panel=/teacher|faculty|lecturer|professor|dean/i.test(pos+' '+(me.member_type||''))?'Faculty Panel':(pos&&!/general member/i.test(pos)?'Executive Panel':'Member Panel')}
      var payload=JSON.stringify({type:'log',question:question,answer:answer,lang:lang,source:source,page:location.hash||'#home',area:area,panel:panel,person_name:me.full_name||'',person_id:me.member_code||me.student_id||user.id||'',position:pos,account_email:user.email||me.email||''});
      if(navigator.sendBeacon){navigator.sendBeacon(CFG.AI_SHEET_URL,new Blob([payload],{type:'text/plain;charset=utf-8'}))}
      else fetch(CFG.AI_SHEET_URL,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain;charset=utf-8'},body:payload}).catch(function(){});
    }catch(e){}
  }
  function contactPosition(text){
    var t=' '+String(text||'').toLowerCase()+' ';
    if(!/(phone|number|contact|mobile|whatsapp|call|নাম্বার|নম্বর|ফোন|যোগাযোগ)/.test(t))return '';
    var map=[
      [/dean|ডিন/,'Dean & Head'],[/chief advisor|চিফ অ্যাডভাইজর/,'Chief Advisor'],
      [/co[- ]advisor|কো-অ্যাডভাইজর/,'Co-Advisor'],[/mentor|মেন্টর/,'Mentor'],
      [/faculty advisor|ফ্যাকাল্টি অ্যাডভাইজর/,'Faculty Advisor'],
      [/vice president|\bvp\b|ভাইস প্রেসিডেন্ট/,'Vice President'],
      [/president|প্রেসিডেন্ট|সভাপতি/,'President'],
      [/general secretary|\bgs\b|জেনারেল সেক্রেটারি|সাধারণ সম্পাদক/,'General Secretary'],
      [/joint secretary|জয়েন্ট সেক্রেটারি/,'Joint Secretary'],
      [/organizing secretary|organising secretary|\bos\b|অর্গানাইজিং সেক্রেটারি|সাংগঠনিক সম্পাদক/,'Organizing Secretary'],
      [/head organizer|হেড অর্গানাইজার/,'Head Organizer'],
      [/head of it|it head|আইটি হেড/,'Head of IT Department'],
      [/treasurer|ট্রেজারার|কোষাধ্যক্ষ/,'Treasurer'],
      [/finance secretary|ফাইন্যান্স সেক্রেটারি/,'Finance Secretary'],
      [/cultural secretary|কালচারাল সেক্রেটারি|সাংস্কৃতিক সম্পাদক/,'Cultural Secretary'],
      [/media.*publication|publication.*media|মিডিয়া.*পাবলিকেশন/,'Media and Publication Secretary'],
      [/lecturer|লেকচারার/,'Lecturer'],[/assistant professor|অ্যাসিস্ট্যান্ট প্রফেসর/,'Assistant Professor'],
      [/associate professor|অ্যাসোসিয়েট প্রফেসর/,'Associate Professor'],[/professor|প্রফেসর/,'Professor'],
      [/faculty|teacher|ফ্যাকাল্টি|শিক্ষক/,'Faculty'],[/advisor|অ্যাডভাইজর|উপদেষ্টা/,'Advisor']
    ];
    for(var i=0;i<map.length;i++)if(map[i][0].test(t))return map[i][1];
    return '';
  }
  function ask(text){
    text=String(text||'').trim();if(!text)return;
    add(text,'u');inp.value='';
    var typing=add('...','b');
    var L=detectLang(text);
    var lbl=L==='bn'?'পেজ খুলুন →':(L==='bg'?'Page khulo →':'Open page →');
    var pos=contactPosition(text);
    if(pos&&window.CFG&&CFG.SUPABASE_URL&&CFG.SUPABASE_ANON_KEY){
      fetch(CFG.SUPABASE_URL.replace(/\/$/,'')+'/rest/v1/rpc/assistant_contact',{
        method:'POST',
        headers:{'apikey':CFG.SUPABASE_ANON_KEY,'Authorization':'Bearer '+CFG.SUPABASE_ANON_KEY,'Content-Type':'application/json'},
        body:JSON.stringify({p_position:pos})
      }).then(function(r){return r.json()}).then(function(rows){
        typing.remove();
        if(Array.isArray(rows)&&rows.length){
          var lines=rows.map(function(m){return m.full_name+' ('+m.position+') — '+m.phone}).join('\n');
          var ans=(L==='bn'?'যোগাযোগের নম্বর:\n':(L==='bg'?'Contact number:\n':'Contact number:\n'))+lines;add(ans,'b');logChat(text,ans,L,'contact');
        }else{
          var ans2=L==='bn'?'এই পদের কারও ফোন নম্বর এখনো যোগ করা হয়নি।':(L==='bg'?'Ei position er karo phone number ekhono add kora hoy nai.':'No phone number has been added for this position yet.');add(ans2,'b','#contact',lbl);logChat(text,ans2,L,'contact');
        }
      }).catch(function(){
        typing.remove();
        var ans3=L==='bn'?'যোগাযোগের তথ্য এখন লোড করা যাচ্ছে না।':(L==='bg'?'Contact info ekhon load kora jacche na.':'Contact information could not be loaded right now.');add(ans3,'b','#contact',lbl);logChat(text,ans3,L,'contact');
      });
      return;
    }
    setTimeout(function(){
      var hit=matchQa(text);
      typing.remove();
      var ans4=hit?pickAnswer(hit,L):T[L].unknown;
      add(ans4,'b',hit?(hit.link||''):'#contact',lbl);
      logChat(text,ans4,L,hit?'qa':'unknown');
    },450);
  }
  btn.onclick=function(){
    box.classList.toggle('open');refreshLang();
    if(box.classList.contains('open')&&!greeted){greeted=true;add(T[lang()].hi,'b')}
    if(box.classList.contains('open'))inp.focus();
  };
  box.querySelector('#sucec-ai-x').onclick=function(){box.classList.remove('open')};
  go.onclick=function(){ask(inp.value)};
  inp.addEventListener('keydown',function(e){if(e.key==='Enter')ask(inp.value)});
  document.addEventListener('click',function(e){
    if(e.target.closest&&e.target.closest('#lang-wrap button,#lang-float button,.adm-lang button'))
      setTimeout(refreshLang,50);
  });
  refreshLang();
}
function init(){
  build();
  if(window.requestIdleCallback)requestIdleCallback(fetchQa,{timeout:4000});
  else setTimeout(fetchQa,1500);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.sucecAiMatch=matchQa;
})();


;

/* ===== script-06 ===== */


/* v126 drag panel menu/stat cards, order saved in this browser; v179: separate saved order per panel (admin/member/student/teacher) so one panel order cannot move another panel menu items */
(function(){
function keyOf(el){return el.getAttribute('data-t')||((el.querySelector('small')||{}).textContent||'').trim()}
function panelStore(){var h=(location.hash||'').replace('#','').split('/')[0];if(['admin','member','student','teacher'].indexOf(h)<0)h='panel';return 'sucec_panel_nav_order_'+h}
function save(box,store){try{var keys=[].map.call(box.children,function(x){return keyOf(x)}).filter(Boolean);localStorage.setItem(store,JSON.stringify(keys));box.dataset.appliedSig=store+'|'+keys.join(',')}catch(e){}}
function apply(box,store){var order=[];try{order=JSON.parse(localStorage.getItem(store)||'[]');if(!order.length&&store==='sucec_panel_nav_order_admin')order=JSON.parse(localStorage.getItem('sucec_panel_nav_order')||'[]')}catch(e){}
 if(!order.length)return;var items=[].slice.call(box.children);
 items.sort(function(a,b){if(store!=='sucec_panel_nav_order_admin'){var la=a.classList&&a.classList.contains('adm-lbl'),lb=b.classList&&b.classList.contains('adm-lbl');if(la&&!lb)return -1;if(lb&&!la)return 1}var ia=order.indexOf(keyOf(a)),ib=order.indexOf(keyOf(b));return (ia<0?999:ia)-(ib<0?999:ib)});
 var keys=items.map(function(x){return keyOf(x)}).filter(Boolean);
 if(box.dataset.appliedSig===store+'|'+keys.join(','))return;
 box.dataset.appliedSig=store+'|'+keys.join(',');
 items.forEach(function(x){box.appendChild(x)})}
function enhance(box,store,sel){
 if(!box||box.dataset.dragReady)return;box.dataset.dragReady='1';
 function curStore(){return box.id==='adm-nav'?panelStore():store}
 apply(box,curStore());
 var dragEl=null,moved=false;
 function items(){return [].slice.call(box.querySelectorAll(sel))}
 function bind(){
  items().forEach(function(el){
   if(el.dataset.dragBound)return;el.dataset.dragBound='1';el.draggable=true;el.title=(el.title?el.title+' - ':'')+'Drag kore age/piche nao';
   el.addEventListener('dragstart',function(e){dragEl=el;moved=false;el.classList.add('dragging');try{e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',keyOf(el))}catch(x){}});
   el.addEventListener('dragend',function(){el.classList.remove('dragging');items().forEach(function(x){x.classList.remove('drop-before','drop-after')});save(box,curStore());dragEl=null;setTimeout(function(){moved=false},50)});
   el.addEventListener('dragover',function(e){if(!dragEl||dragEl===el)return;e.preventDefault();try{e.dataTransfer.dropEffect='move'}catch(x){}moved=true;
     var r=el.getBoundingClientRect(),sameRow=e.clientY>r.top&&e.clientY<r.bottom,after=sameRow?(e.clientX-r.left)>(r.width/2):(e.clientY-r.top)>(r.height/2);
     items().forEach(function(x){x.classList.remove('drop-before','drop-after')});el.classList.add(after?'drop-after':'drop-before');
     box.insertBefore(dragEl,after?el.nextSibling:el)});
   el.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation()}},true);
   var sx=0,sy=0,touch=false;
   el.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')return;sx=e.clientX;sy=e.clientY;touch=true;dragEl=el});
   el.addEventListener('pointermove',function(e){if(!touch||dragEl!==el)return;
     if(Math.abs(e.clientX-sx)+Math.abs(e.clientY-sy)<10)return;e.preventDefault();moved=true;el.classList.add('dragging');
     var t=document.elementFromPoint(e.clientX,e.clientY),over=t&&t.closest?t.closest(sel):null;
     if(over&&over!==el&&box.contains(over)){var r=over.getBoundingClientRect(),sr=e.clientY>r.top&&e.clientY<r.bottom,af=sr?(e.clientX-r.left)>(r.width/2):(e.clientY-r.top)>(r.height/2);box.insertBefore(el,af?over.nextSibling:over)}});
   function endTouch(){if(touch&&dragEl===el){el.classList.remove('dragging');save(box,curStore());setTimeout(function(){moved=false},80)}touch=false;dragEl=null}
   el.addEventListener('pointerup',endTouch);el.addEventListener('pointercancel',endTouch);
  });
 }
 box.addEventListener('dragover',function(e){if(dragEl)e.preventDefault()});
 box.addEventListener('drop',function(e){if(dragEl){e.preventDefault();save(box,curStore())}});
 bind();new MutationObserver(function(){bind();if(!dragEl)apply(box,curStore())}).observe(box,{childList:true});
}
function scan(){enhance(document.getElementById('adm-nav'),panelStore(),'a[data-t]');
 [].forEach.call(document.querySelectorAll('.stats'),function(box){enhance(box,'sucec_dashboard_stat_order','.stat')})}
new MutationObserver(function(){scan()}).observe(document.documentElement,{childList:true,subtree:true});
scan();
})();


;
/* fix2: broken image fallback everywhere (logo/banner/photo) */
(function(){
 function fb(img){
  if(!img||img.dataset.fbDone)return;img.dataset.fbDone='1';
  var src=img.getAttribute('src')||'';
  if(src.indexOf('images/img-f5d9b827f0')>-1||src.indexOf('images/img-c87dd82c47')>-1){img.style.visibility='hidden';return}
  if(img.closest&&img.closest('.page-banner,.bn-preview')){img.src='images/img-f5d9b827f0.webp';return}
  if(img.id==='logo'||(img.closest&&img.closest('.adm-brand,.lg,.o-hero,.brand'))){img.src='images/img-c87dd82c47.jpg';img.style.display='block';return}
  img.style.visibility='hidden';
 }
 document.addEventListener('error',function(e){if(e.target&&e.target.tagName==='IMG')fb(e.target)},true);
 function scan(){document.querySelectorAll('img').forEach(function(img){if(img.complete&&img.naturalWidth===0&&(img.getAttribute('src')||''))fb(img)})}
 var scanQueued=false;new MutationObserver(function(){if(scanQueued)return;scanQueued=true;requestAnimationFrame(function(){scanQueued=false;scan()})}).observe(document.documentElement,{childList:true,subtree:true});scan();setTimeout(scan,800);setTimeout(scan,2500);
})();
/* fix4: animated aurora scene on login + panel (dark) — photo fixed, only sky animates:
   aurora colour movement, twinkling stars, gentle snowfall, real falling shooting stars */
(function(){
 var cv=null,ctx=null,raf=null,stars=[],snow=[],shots=[],nextShot=0,last=0,t0=0,W=0,H=0;
 var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 var glow=document.createElement('canvas'),gctx=glow.getContext&&glow.getContext('2d');
 function rnd(a,b){return a+Math.random()*(b-a)}
 function size(){
  if(!cv)return;
  var dpr=Math.min(window.devicePixelRatio||1,1.5);
  W=innerWidth;H=innerHeight;
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  glow.width=Math.max(2,Math.round(W/4));glow.height=Math.max(2,Math.round(H/4));
  stars=[];for(var i=0;i<120;i++)stars.push({x:Math.random()*W,y:Math.random()*H*.58,r:rnd(.4,1.3),p:rnd(0,6.28),s:rnd(.6,1.8)});
  snow=[];var n=Math.round(Math.min(130,Math.max(60,W*H/16000)));
  for(var j=0;j<n;j++)snow.push({x:Math.random()*W,y:Math.random()*H,r:rnd(.6,2.1),vy:rnd(16,44),sw:rnd(6,22),p:rnd(0,6.28),a:rnd(.22,.65)});
 }
 function spawnShot(now){
  var dir=Math.random()<.5?-1:1,ang=rnd(.5,.74),sp=rnd(540,840);
  shots.push({x:rnd(W*.18,W*.88),y:rnd(H*.04,H*.27),vx:Math.cos(ang)*sp*dir,vy:Math.sin(ang)*sp,
   born:now,life:rnd(.75,1.15),tail:rnd(120,205)});
  nextShot=now+rnd(1.3,3.6);
  if(Math.random()<.18)setTimeout(function(){if(cv&&shots.length<3)spawnShot(performance.now()/1000)},rnd(180,420));
 }
 function drawAurora(t){
  if(!gctx)return;
  var gw=glow.width,gh=glow.height;
  gctx.clearRect(0,0,gw,gh);gctx.globalCompositeOperation='screen';
  var bands=[
   {c:'150,80,255',base:.21,amp:.032,sp:.11,ph:0,al:.17},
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
  ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=.5;
  ctx.imageSmoothingEnabled=true;ctx.drawImage(glow,0,0,W,H);ctx.restore();
 }
 function frame(nowms){
  if(!cv)return;
  raf=requestAnimationFrame(frame);
  var now=nowms/1000,dt=Math.min(.05,last?now-last:.016);last=now;
  var t=now-t0;
  ctx.clearRect(0,0,W,H);
  drawAurora(t);
  /* twinkling stars (sky only) */
  for(var i=0;i<stars.length;i++){var st=stars[i];
   ctx.globalAlpha=.18+.62*Math.abs(Math.sin(t*st.s+st.p));
   ctx.fillStyle='#eaf2ff';ctx.beginPath();ctx.arc(st.x,st.y,st.r,0,6.283);ctx.fill();}
  ctx.globalAlpha=1;
  /* shooting stars: thin diagonal, fading tail, glowing head */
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
   hg.addColorStop(0,'rgba(255,255,255,'+(.9*fade)+')');hg.addColorStop(1,'rgba(190,220,255,0)');
   ctx.fillStyle=hg;ctx.beginPath();ctx.arc(sh.x,sh.y,7,0,6.283);ctx.fill();
   return true;
  });
  /* gentle snowfall */
  ctx.fillStyle='#fff';
  for(var j=0;j<snow.length;j++){var f=snow[j];
   f.y+=f.vy*dt;f.p+=dt*.7;
   if(f.y>H+4){f.y=-4;f.x=Math.random()*W}
   var x=f.x+Math.sin(f.p)*f.sw*.35;
   ctx.globalAlpha=f.a;ctx.beginPath();ctx.arc(x,f.y,f.r,0,6.283);ctx.fill();}
  ctx.globalAlpha=1;
 }
 function start(){
  if(cv||reduced)return;
  cv=document.createElement('canvas');cv.id='sucec-aurora-fx';cv.setAttribute('aria-hidden','true');
  document.body.appendChild(cv);
  ctx=cv.getContext&&cv.getContext('2d');
  if(!ctx){cv.remove();cv=null;return}
  size();addEventListener('resize',size);
  t0=performance.now()/1000;last=0;nextShot=t0+rnd(.7,1.6);
  raf=requestAnimationFrame(frame);
 }
 function stop(){
  if(raf)cancelAnimationFrame(raf);raf=null;
  removeEventListener('resize',size);
  if(cv){cv.remove();cv=null}shots=[];
 }
 function check(){
  var on=document.body.classList.contains('adm')&&document.documentElement.dataset.theme==='dark';
  if(on)start();else stop();
 }
 document.addEventListener('visibilitychange',function(){
  if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=null}
  else if(cv){last=0;raf=requestAnimationFrame(frame)}
 });
 var checkQueued=false;
 new MutationObserver(function(){if(checkQueued)return;checkQueued=true;
  requestAnimationFrame(function(){checkQueued=false;check()})})
  .observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class','data-theme']});
 check();
})();
