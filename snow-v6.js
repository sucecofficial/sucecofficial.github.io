
/* ===== script-07 ===== */


(function(){try{
 var cv=document.createElement('canvas');cv.id='sucec-snow';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
 var ctx=cv.getContext('2d');if(!ctx)return;
 var W=0,H=0,parts=[],raf=0,running=false;
 var COLORS=["255,255,255"];
 function panel(){return document.body.classList.contains('adm')||/^#(admin|member|student|teacher)(\/|$)/.test(location.hash)}
 function spawn(anywhere){
  return{x:Math.random()*W,y:anywhere?Math.random()*H:-6,
   r:.7+Math.random()*1.3,
   vy:.3+Math.random()*.72,
   sway:.4+Math.random()*1.1,phase:Math.random()*Math.PI*2,
   tw:.6+Math.random()*1.6,a:.6+Math.random()*.4,
   c:COLORS[(Math.random()*COLORS.length)|0]};
 }
 function draw(t){
  ctx.clearRect(0,0,W,H);
  if(panel())return;
  var dark=document.documentElement.getAttribute('data-theme')==='dark',scale=dark?1:.25;
  for(var i=0;i<parts.length;i++){
   var p=parts[i];
   p.y+=p.vy;p.phase+=.008;
   var x=p.x+Math.sin(p.phase)*p.sway*8;
   var tw=.74+.26*Math.sin(t*.001*p.tw+p.phase*3);
   ctx.beginPath();
   ctx.arc(x,p.y,p.r,0,Math.PI*2);
   ctx.fillStyle="rgba("+p.c+","+(p.a*tw*scale).toFixed(3)+")";
   ctx.fill();
   if(p.y>H+6)parts[i]=spawn(false);
  }
 }
 function resize(){
  var dpr=Math.min(window.devicePixelRatio||1,2);
  var w=window.innerWidth||document.documentElement.clientWidth;
  var h=window.innerHeight||document.documentElement.clientHeight;
  if(!w||!h)return;
  W=w;H=h;
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  var count=Math.max(140,Math.min(340,Math.round(W*H/4200)));
  if(!parts.length){
   for(var i=0;i<count;i++)parts.push(spawn(true));
  }else{
   while(parts.length<count)parts.push(spawn(true));
   if(parts.length>count)parts.length=count;
   for(var j=0;j<parts.length;j++){
    if(parts[j].x>W)parts[j].x=Math.random()*W;
    if(parts[j].y>H+6)parts[j].y=Math.random()*H;
   }
  }
  draw(window.performance&&performance.now?performance.now():Date.now());
 }
 function frame(t){
  if(!running)return;
  draw(t);
  raf=window.requestAnimationFrame(frame);
 }
 function start(){if(running)return;running=true;raf=window.requestAnimationFrame(frame)}
 function stop(){running=false;if(raf)window.cancelAnimationFrame(raf);raf=0}
 document.addEventListener("visibilitychange",function(){
  if(document.hidden)stop();else{resize();start()}
 });
 var resizeTimer=0;
 function queueResize(){
  window.clearTimeout(resizeTimer);resizeTimer=window.setTimeout(resize,150);
 }
 window.addEventListener("resize",queueResize,{passive:true});
 window.addEventListener("orientationchange",function(){
  window.setTimeout(resize,250);
 },{passive:true});
 resize();start();
}catch(e){}})();


;