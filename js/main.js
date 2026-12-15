document.getElementById('yr').textContent=new Date().getFullYear();

document.getElementById('f').addEventListener('submit',function(){document.getElementById('ft').value='Hello Libal Trinity Academy. My name is '+document.getElementById('fn').value+'. '+document.getElementById('fm').value});
(function(){var t=document.querySelector('.track'),d=document.querySelectorAll('.dots button'),n=d.length,i=0,timer;
function go(k){i=(k+n)%n;t.style.transform='translateX(-'+i*100+'%)';d.forEach(function(b,j){b.setAttribute('aria-current',j===i?'true':'false')})}
function stop(){clearInterval(timer)}
function start(){stop();if(window.matchMedia('(prefers-reduced-motion:reduce)').matches)return;timer=setInterval(function(){go(i+1)},5500)}
d.forEach(function(b,j){b.addEventListener('click',function(){go(j);start()})});
var h=document.querySelector('.hero');h.addEventListener('mouseenter',stop);h.addEventListener('mouseleave',start);
go(0);start()})();
(function(){var lb=document.getElementById('lb'),im=lb.querySelector('img'),cp=lb.querySelector('figcaption'),all=[].slice.call(document.querySelectorAll('.cult img,.gal img')),ph=all,k=0;
function show(i){k=(i+ph.length)%ph.length;im.src=ph[k].src;im.alt=ph[k].alt;cp.textContent=ph[k].parentNode.querySelector('figcaption').textContent}
all.forEach(function(p){function o(){ph=[].slice.call(p.closest('.cult,.gal').querySelectorAll('img'));show(ph.indexOf(p));lb.showModal()}p.addEventListener('click',o);p.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();o()}})});
lb.querySelector('.lbx').onclick=function(){lb.close()};lb.querySelector('.lbp').onclick=function(){show(k-1)};lb.querySelector('.lbn').onclick=function(){show(k+1)};
lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(k-1);if(e.key==='ArrowRight')show(k+1)})})();
(function(){var d=document.querySelector('nav details');if(!d)return;d.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){d.removeAttribute('open')})});document.addEventListener('click',function(e){if(!d.contains(e.target))d.removeAttribute('open')})})();

(function(){var l=document.getElementById('loader');if(!l)return;var t0=Date.now(),min=window.matchMedia('(prefers-reduced-motion:reduce)').matches?500:2200,gone=false;function hide(){if(gone)return;gone=true;l.classList.add('done');l.setAttribute('aria-hidden','true');setTimeout(function(){l.style.display='none'},800)}function go(){setTimeout(hide,Math.max(0,min-(Date.now()-t0)))}if(document.readyState==='complete')go();else window.addEventListener('load',go);setTimeout(hide,8000)})();
