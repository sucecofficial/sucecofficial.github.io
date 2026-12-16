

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

