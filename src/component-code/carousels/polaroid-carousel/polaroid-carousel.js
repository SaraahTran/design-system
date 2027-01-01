/* Code JS for: .xb-pol */
(function(){
  var PHOTOS=[ /* placeholder gradients — replace with <img class=xb-pol-photo> */
    'linear-gradient(160deg,#9ed0ff,#bcb9e0)','linear-gradient(160deg,#f1a9c1,#ffd37d)',
    'linear-gradient(160deg,#d5da6d,#9ed0ff)','linear-gradient(160deg,#fd9e65,#f1a9c1)',
    'linear-gradient(160deg,#bcb9e0,#f1a9c1)','linear-gradient(160deg,#ffd37d,#d5da6d)'];
  var STACK=[{x:0,y:6,rot:1.6,scale:1},{x:-17,y:-8,rot:-4.6,scale:.985},
             {x:19,y:-17,rot:5.8,scale:.97},{x:-4,y:-24,rot:-8,scale:.955}];
  document.querySelectorAll('.xb-pol:not([data-xb])').forEach(function(root){
    root.dataset.xb=1;
    var view=root.querySelector('.xb-pol-view'),track=root.querySelector('.xb-pol-track'),
        dots=root.querySelector('.xb-pol-dots'),index=0,dragX=0,dragging=false,drag=null,suppress=false;
    var slides=PHOTOS.map(function(bg,i){
      var s=document.createElement('div');s.className='xb-pol-slide';
      s.innerHTML='<div class="xb-pol-frame"><div class="xb-pol-photo" style="background:'+bg+'"></div><div class="xb-pol-blank"></div></div>';
      s.addEventListener('click',function(){if(suppress){suppress=false;return;}
        var d=depth(i);if(d!==0){index=i;render();}});
      track.appendChild(s);return s;});
    var dotEls=PHOTOS.map(function(_,i){
      var b=document.createElement('button');b.type='button';b.className='xb-pol-dot';
      b.setAttribute('aria-label','Show photo '+(i+1)+' of '+PHOTOS.length);
      b.innerHTML='<span></span>';b.onclick=function(){index=i;render();};
      dots.appendChild(b);return b;});
    function depth(i){var n=PHOTOS.length;return ((i-index)%n+n)%n;}
    function pose(d){return STACK[Math.min(d,STACK.length-1)];}
    function lerp(a,b,p){return{x:a.x+(b.x-a.x)*p,y:a.y+(b.y-a.y)*p,rot:a.rot+(b.rot-a.rot)*p,scale:a.scale+(b.scale-a.scale)*p};}
    function fmt(t){return 'translate('+t.x+'px,'+t.y+'px) rotate('+t.rot+'deg) scale('+t.scale+')';}
    function render(){
      var width=348,p=dragging?Math.min(1,Math.abs(dragX)/(width*.5)):0,n=PHOTOS.length;
      slides.forEach(function(s,i){
        var d=depth(i),isPrev=n>1&&d===n-1,transform,opacity;
        if(dragging&&dragX<0){
          if(isPrev){var over=Math.max(0,-dragX-width*.5)*.3;
            transform='translate('+(170*(1-p)-over)+'px,6px) rotate('+(9.2-7.6*p)+'deg) scale('+(.97+.03*p)+')';
            opacity=Math.min(1,p*3);}
          else{transform=fmt(lerp(pose(d),pose(d+1),p));
            opacity=d<=1?1:d===2?1-p:0;}
        }else if(d===0){
          var lift=dragging?dragX:0;
          transform='translate('+lift+'px,'+(6-p*10)+'px) rotate('+(1.6+lift*.045)+'deg) scale(1)';
          opacity=1;
        }else{transform=fmt(lerp(pose(d),pose(d-1),p));
          opacity=d<=2?1:d===3?p:0;}
        s.style.transform=transform;s.style.opacity=opacity;
        s.style.zIndex=(dragging&&dragX<0&&isPrev)?40:30-d;
        s.style.pointerEvents=d<=2?'auto':'none';
        s.style.transition=dragging?'none':'transform .52s cubic-bezier(.22,1.15,.36,1),opacity .4s ease';
        s.setAttribute('aria-hidden',d!==0?'true':'false');
      });
      dotEls.forEach(function(b,i){if(i===index)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
    }
    function scale(){return view.getBoundingClientRect().width/348;}
    view.addEventListener('pointerdown',function(e){
      if(e.button>0||e.target.closest('button'))return;
      var r=view.getBoundingClientRect();
      if(e.clientX-r.left<=72*scale())return; /* swipe-back edge, scaled */
      view.setPointerCapture(e.pointerId);
      drag={id:e.pointerId,startX:e.clientX,lastX:e.clientX,lastT:e.timeStamp,velocity:0,moved:0};
      dragging=true;dragX=0;render();});
    view.addEventListener('pointermove',function(e){
      if(!drag||drag.id!==e.pointerId)return;
      var s=scale(),dx=(e.clientX-drag.startX)/s,
          dt=Math.max(1,e.timeStamp-drag.lastT);
      drag.velocity=drag.velocity*.7+(((e.clientX-drag.lastX)/s)/dt)*.3;
      drag.lastX=e.clientX;drag.lastT=e.timeStamp;
      drag.moved=Math.max(drag.moved,Math.abs(dx));
      var limit=348*.85;dragX=Math.max(-limit,Math.min(limit,dx));render();});
    function end(cancelled){
      if(!drag)return;var d=drag;drag=null;dragging=false;
      var dx=dragX;dragX=0;
      if(!cancelled&&d.moved>6)suppress=true;
      if(!cancelled){
        var projected=dx+d.velocity*160,
            flung=Math.abs(d.velocity)>.45&&Math.abs(dx)>14,n=PHOTOS.length;
        if(projected>64||(flung&&d.velocity>0))index=(index+1)%n;
        else if(projected<-64||(flung&&d.velocity<0))index=(index-1+n)%n;
      }
      render();}
    view.addEventListener('pointerup',function(){end(false);});
    view.addEventListener('pointercancel',function(){end(true);});
    view.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'){index=(index+1)%PHOTOS.length;render();}
      else if(e.key==='ArrowLeft'){index=(index-1+PHOTOS.length)%PHOTOS.length;render();}});
    render();
  });
})();
