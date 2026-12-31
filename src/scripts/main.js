
(function(){
  var root=document.documentElement;
  root.classList.add("js");
  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduced){document.querySelectorAll("svg").forEach(function(s){if(s.pauseAnimations)s.pauseAnimations();});}

  var btn=document.getElementById("themeBtn");
  btn.addEventListener("click",function(){
    var light=root.getAttribute("data-theme")!=="light";
    root.setAttribute("data-theme",light?"light":"dark");
    btn.textContent=light?"● Dark":"☀ Light";
  });

  var track=document.getElementById("marqueeTrack");
  if(track)track.innerHTML+=track.innerHTML;

  /* smooth progress bar + nav shadow, lerped in rAF */
  var bar=document.getElementById("progress"),nav=document.querySelector("nav");
  var target=0,current=0,rafId=null;
  function progressLoop(){
    current+=(target-current)*0.14;
    if(Math.abs(target-current)<0.0005)current=target;
    bar.style.transform="scaleX("+current+")";
    rafId=(current!==target)?requestAnimationFrame(progressLoop):null;
  }
  function onScroll(){
    var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    target=max>0?Math.min(1,Math.max(0,h.scrollTop/max)):0;
    if(nav)nav.classList.toggle("scrolled",h.scrollTop>12);
    if(reduced){current=target;bar.style.transform="scaleX("+current+")";return;}
    if(!rafId)rafId=requestAnimationFrame(progressLoop);
  }
  document.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",onScroll,{passive:true});onScroll();

  /* reveal on scroll: staggered among siblings, settled after entrance */
  var reveals=document.querySelectorAll(".reveal");
  function settle(el){
    el.addEventListener("animationend",function(){
      el.classList.add("settled");el.style.animationDelay="";
    });
    setTimeout(function(){el.classList.add("settled");el.style.animationDelay="";},1900);
  }
  if(reduced||!("IntersectionObserver" in window)){
    reveals.forEach(function(el){el.classList.add("in","settled");});
  }else{
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(!e.isIntersecting)return;
        var sibs=e.target.parentElement?Array.prototype.filter.call(e.target.parentElement.children,function(c){return c.classList&&c.classList.contains("reveal");}):[];
        var idx=Math.max(0,sibs.indexOf(e.target));
        e.target.style.animationDelay=Math.min(idx,5)*110+"ms";
        e.target.classList.add("in");settle(e.target);io.unobserve(e.target);
      });
    },{threshold:0,rootMargin:"0px 0px 280px 0px"});
    reveals.forEach(function(el){io.observe(el);});
  }

  /* counters, ease-out expo */
  function count(el){
    var end=+el.getAttribute("data-count");
    if(reduced){el.textContent=end;return;}
    var start=null,dur=1700;
    function tick(t){
      if(!start)start=t;
      var p=Math.min((t-start)/dur,1);
      var eased=p===1?1:1-Math.pow(2,-10*p);
      el.textContent=Math.round(end*eased);
      if(p<1)requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if("IntersectionObserver" in window){
    var cio=new IntersectionObserver(function(entries){
      entries.forEach(function(e){if(e.isIntersecting){count(e.target);cio.unobserve(e.target);}});
    },{threshold:.5});
    document.querySelectorAll("[data-count]").forEach(function(el){cio.observe(el);});
  }else{
    document.querySelectorAll("[data-count]").forEach(count);
  }

  /* smooth FAQ open/close */
  if(!reduced){
    document.querySelectorAll("details").forEach(function(d){
      var summary=d.querySelector("summary");
      summary.addEventListener("click",function(ev){
        if(!d.animate)return;
        ev.preventDefault();
        var startH=d.offsetHeight;
        if(d.open){
          var endH=summary.offsetHeight;
          d.style.overflow="hidden";
          var anim=d.animate([{height:startH+"px"},{height:endH+"px"}],{duration:380,easing:"cubic-bezier(.22,1,.36,1)"});
          anim.onfinish=function(){d.open=false;d.style.overflow="";};
        }else{
          d.open=true;
          var fullH=d.offsetHeight;
          d.style.overflow="hidden";
          var anim2=d.animate([{height:startH+"px"},{height:fullH+"px"}],{duration:460,easing:"cubic-bezier(.22,1,.36,1)"});
          anim2.onfinish=function(){d.style.overflow="";};
        }
      });
    });
  }
})();
