(function(){
  var scene=document.getElementById('vsg-scene'), list=document.getElementById('vsg-list');
  if(!scene||!list) return;
  var items=list.querySelectorAll('.vsg-item'), layers=scene.querySelectorAll('.vsg-layer');
  function select(n){
    items.forEach(function(it){
      var on=it.getAttribute('data-layer')===String(n);
      it.setAttribute('data-open',on);
      var b=it.querySelector('button');
      b.setAttribute('aria-expanded',on);
      b.classList.toggle('text-[#8E939A]',!on);
    });
    layers.forEach(function(l,i){ l.classList.toggle('is-active',(3-i)===n); });
    scene.setAttribute('data-active',n);
  }
  // Keep block height constant: equalise all panel texts to the tallest one
  var paras=list.querySelectorAll('.vsg-panel p');
  function equalise(){
    var max=0;
    paras.forEach(function(p){ p.style.minHeight=''; });
    paras.forEach(function(p){ max=Math.max(max,p.offsetHeight); });
    paras.forEach(function(p){ p.style.minHeight=max+'px'; });
  }
  equalise();
  window.addEventListener('resize',equalise);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(equalise);
  var stage=scene.parentElement;
  if(window.matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
    stage.addEventListener('mousemove',function(e){
      var r=stage.getBoundingClientRect();
      var x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      scene.style.setProperty('--rx',(-y*6).toFixed(2)+'deg');
      scene.style.setProperty('--ry',(x*6).toFixed(2)+'deg');
    });
    stage.addEventListener('mouseleave',function(){
      scene.style.setProperty('--rx','0deg'); scene.style.setProperty('--ry','0deg');
    });
  }
  items.forEach(function(it){
    it.querySelector('button').addEventListener('click',function(){ select(Number(it.getAttribute('data-layer'))); });
  });
})();
