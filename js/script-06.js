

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
   el.addEventListener('dragend',function(){el.classList.remove('dragging');save(box,curStore());dragEl=null;setTimeout(function(){moved=false},50)});
   el.addEventListener('dragover',function(e){if(!dragEl||dragEl===el)return;e.preventDefault();moved=true;
     var r=el.getBoundingClientRect(),after=(e.clientY-r.top)>(r.height/2)||((e.clientY-r.top)>-r.height&&(e.clientX-r.left)>(r.width/2)&&Math.abs(e.clientY-(r.top+r.height/2))<r.height/2);
     box.insertBefore(dragEl,after?el.nextSibling:el)});
   el.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation()}},true);
   var sx=0,sy=0,touch=false;
   el.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')return;sx=e.clientX;sy=e.clientY;touch=true;dragEl=el});
   el.addEventListener('pointermove',function(e){if(!touch||dragEl!==el)return;
     if(Math.abs(e.clientX-sx)+Math.abs(e.clientY-sy)<10)return;e.preventDefault();moved=true;el.classList.add('dragging');
     var t=document.elementFromPoint(e.clientX,e.clientY),over=t&&t.closest?t.closest(sel):null;
     if(over&&over!==el&&box.contains(over)){var r=over.getBoundingClientRect();box.insertBefore(el,(e.clientY-r.top)>(r.height/2)?over.nextSibling:over)}});
   function endTouch(){if(touch&&dragEl===el){el.classList.remove('dragging');save(box,curStore());setTimeout(function(){moved=false},80)}touch=false;dragEl=null}
   el.addEventListener('pointerup',endTouch);el.addEventListener('pointercancel',endTouch);
  });
 }
 bind();new MutationObserver(function(){bind();if(!dragEl)apply(box,curStore())}).observe(box,{childList:true});
}
function scan(){enhance(document.getElementById('adm-nav'),panelStore(),'a[data-t]');
 [].forEach.call(document.querySelectorAll('.stats'),function(box){enhance(box,'sucec_dashboard_stat_order','.stat')})}
new MutationObserver(function(){scan()}).observe(document.documentElement,{childList:true,subtree:true});
scan();
})();

