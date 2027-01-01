/* Code JS for: .xb-film */
        /* Carousels exact Skills Library scripts (1 Jan 2027):
           Film Strip and Polaroid code entries verbatim —
           drag, glide, dots, all interactable. */
(function(){
  var FRAMES=[['Placeholder Game','#bcb9e0','#7e6fd0'],['Second Game','#fd9e65','#f1a9c1'],
    ['Third Game','#d5da6d','#9ed0ff'],['Fourth Game','#f1a9c1','#ffd37d'],
    ['Fifth Game','#9ed0ff','#bcb9e0'],['Sixth Game','#ffd37d','#d5da6d']];
  document.querySelectorAll('.xb-film:not([data-xb])').forEach(function(root){
    root.dataset.xb=1;
    var view=root.querySelector('.xb-film-view'),track=root.querySelector('.xb-film-track');
    FRAMES.forEach(function(f){
      var b=document.createElement('button');b.type='button';b.className='xb-film-frame';
      b.innerHTML='<span class="xb-film-img" style="background:linear-gradient(150deg,'+f[1]+','+f[2]+')"></span>'+
                  '<span class="xb-film-label">'+f[0]+'</span>';
      track.appendChild(b);});
    var tx=0,raf=0,drag=null,suppressUntil=0;
    var reduced=function(){return matchMedia('(prefers-reduced-motion: reduce)').matches;};
    function bounds(){var last=track.lastElementChild,
        padR=parseFloat(getComputedStyle(track).paddingRight)||0,
        content=last?last.offsetLeft+last.offsetWidth+padR:track.scrollWidth;
      return{min:Math.min(0,view.clientWidth-content),max:0};}
    function apply(v){tx=v;track.style.transform='translate3d('+v+'px,0,0)';}
    function clamp(v){var b=bounds();return Math.max(b.min,Math.min(b.max,v));}
    function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
    function animateTo(target){stop();if(reduced()){apply(target);return;}
      var from=tx,start=performance.now();
      var step=function(now){var t=Math.min(1,(now-start)/260);
        apply(from+(target-from)*(1-Math.pow(1-t,3)));
        raf=t<1?requestAnimationFrame(step):0;};
      raf=requestAnimationFrame(step);}
    function glide(vel){if(reduced())return;stop();var v=vel,last=performance.now();
      var step=function(now){var dt=Math.min(32,now-last);last=now;
        var b=bounds(),next=tx+v*dt;v*=Math.pow(.94,dt/16.7);
        if(next<=b.min){next=b.min;v=0;}if(next>=b.max){next=b.max;v=0;}
        apply(next);raf=Math.abs(v)>.02?requestAnimationFrame(step):0;};
      raf=requestAnimationFrame(step);}
    view.addEventListener('wheel',function(e){
      var dx=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:(e.shiftKey?e.deltaY:0);
      if(!dx)return;e.preventDefault();stop();apply(clamp(tx-dx));},{passive:false});
    view.addEventListener('pointerdown',function(e){
      if(!e.isPrimary||(e.pointerType==='mouse'&&e.button!==0))return;
      if(drag&&drag.id!==e.pointerId)return;stop();
      drag={id:e.pointerId,startX:e.clientX,startY:e.clientY,startTx:tx,
            lastX:e.clientX,lastT:e.timeStamp,vel:0,dragging:false};});
    view.addEventListener('pointermove',function(e){
      if(!drag||drag.id!==e.pointerId)return;
      var dx=e.clientX-drag.startX,dy=e.clientY-drag.startY;
      if(!drag.dragging){
        var ax=Math.abs(dx),ay=Math.abs(dy);
        if(ax<6&&ay<16)return;
        if(ay>=16&&ay>ax){drag=null;return;}
        if(ax<6)return;
        drag.dragging=true;
        try{view.setPointerCapture(e.pointerId);}catch(_){}}
      var dt=Math.max(1,e.timeStamp-drag.lastT);
      drag.vel=drag.vel*.7+((e.clientX-drag.lastX)/dt)*.3;
      drag.lastX=e.clientX;drag.lastT=e.timeStamp;
      var b=bounds(),raw=drag.startTx+dx;
      apply(raw>b.max?b.max+(raw-b.max)*.35:raw<b.min?b.min+(raw-b.min)*.35:raw);});
    function end(e){
      if(!drag||drag.id!==e.pointerId)return;
      var d=drag;drag=null;if(!d.dragging)return;
      suppressUntil=Date.now()+400;
      var clamped=clamp(tx);
      if(clamped!==tx)animateTo(clamped);
      else if(Math.abs(d.vel)>.05&&e.timeStamp-d.lastT<80)glide(d.vel);}
    view.addEventListener('pointerup',end);
    view.addEventListener('pointercancel',end);
    view.addEventListener('click',function(e){
      if(Date.now()<suppressUntil){e.preventDefault();e.stopPropagation();}},true);
    view.addEventListener('focusin',function(e){
      var el=e.target;if(!el.matches(':focus-visible'))return;
      var vr=view.getBoundingClientRect(),er=el.getBoundingClientRect();
      if(er.left<vr.left+8)animateTo(clamp(tx+(vr.left+8-er.left)));
      else if(er.right>vr.right-8)animateTo(clamp(tx-(er.right-(vr.right-8))));});
    new ResizeObserver(function(){apply(clamp(tx));}).observe(view);
  });
})();
