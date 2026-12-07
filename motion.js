'use strict';
(()=>{
 const root=document.documentElement, toggle=document.getElementById('motion-toggle'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const reveals=[...document.querySelectorAll('.reveal')]; let observer; let paused=false;
 function updateMotion(){
  const off=paused||reduced.matches; root.classList.toggle('motion-off',off); toggle.setAttribute('aria-pressed',String(off));toggle.setAttribute('aria-label',reduced.matches?'Reduced motion enabled':off?'Resume animation':'Pause animation');toggle.innerHTML=reduced.matches?'— <span>Reduced motion</span>':off?'▶ <span>Play</span>':'Ⅱ <span>Pause</span>';toggle.disabled=reduced.matches;
  if(off){observer?.disconnect();reveals.forEach(e=>{e.classList.remove('pending');e.classList.add('visible')});}
 }
 if('IntersectionObserver'in window&&!reduced.matches){observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('pending');e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:0.07});reveals.forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('pending');observer.observe(e)}else e.classList.add('visible')})}
 toggle.addEventListener('click',()=>{paused=!paused;updateMotion()});reduced.addEventListener('change',updateMotion);updateMotion();
 const links=[...document.querySelectorAll('#nav a')],sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
 const progress=document.querySelector('.read-progress');let ticking=false;
 function updateScroll(){const top=window.scrollY;const total=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${total>0?Math.max(0,Math.min(1,top/total)):0})`;let active='';for(const s of sections)if(s.getBoundingClientRect().top<=155)active=s.id;links.forEach(a=>{const on=a.hash==='#'+active;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});ticking=false;}
 addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateScroll);ticking=true}},{passive:true});addEventListener('resize',updateScroll);updateScroll();
 const nav=document.getElementById('nav'),menu=document.getElementById('menu');document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu.click();menu.focus()}});document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!menu.contains(e.target))menu.click()});
})();
