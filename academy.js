'use strict';
const one = (q,root=document)=>root.querySelector(q);
const all = (q,root=document)=>Array.from(root.querySelectorAll(q));

const menu=one('#menu'), trigger=one('.menu');
let scheduleCarousel=()=>{};
function toggle(open){
 menu.classList.toggle('open',open);
 trigger.setAttribute('aria-expanded',String(open));
 scheduleCarousel();
}
trigger.onclick=()=>toggle(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!trigger.contains(e.target)&&menu.classList.contains('open'))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){toggle(false);trigger.focus()}});
const lesson=one('#lesson');
if(lesson){
 const legacy=()=>{
  if(['#courses','#ortho'].includes(location.hash))location.replace('courses.html'+(location.hash==='#ortho'?'#ortho':'#specialists'));
 };
 legacy();
 window.addEventListener('hashchange',legacy);
 const video=one('video',lesson);
 one('#watch').onclick=()=>{lesson.showModal();video.play().catch(()=>{})};
 one('.close',lesson).onclick=()=>lesson.close();
 lesson.onclick=e=>{if(e.target===lesson)lesson.close()};
 lesson.onclose=()=>video.pause();
}
const layout=one('#layout');
if(layout){
 const hero=one('#showcase'), grid=one('#items');
 const groupButtons=all('[data-filter]');
 let slides=[];
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let position=0,stopped=motion.matches,timer,visible=true,start;
const pad=n=>String(n).padStart(2,'0');
one('.total').textContent=pad(slides.length);
function schedule(){
 clearTimeout(timer);
 if(!stopped && visible && !document.hidden && !hero.hidden && !one('#menu').classList.contains('open'))timer=setTimeout(()=>move(1,false),8500);
}
function move(delta,manual=true){
 slides[position].inert=true;
 slides[position].classList.remove('active');
 position=(position+slides.length+delta)%slides.length;
 slides[position].inert=false;
 slides[position].classList.add('active');
 one('#current').textContent=pad(position+1);
 one('.track i').style.width=((position+1)/slides.length*100)+'%';
 if(manual)one('#announce').textContent=one('h2',slides[position]).innerText+', '+(position+1)+' из '+slides.length;
 schedule();
}
const pause=one('.pause');
function pauseShow(value){
 stopped=value;
 pause.setAttribute('aria-label',stopped?'Включить показ':'Остановить показ');
 one('path',pause).setAttribute('d',stopped?'M6 4L15 10L6 16Z':'M7 5v10M13 5v10');
 schedule();
}
pause.onclick=()=>pauseShow(!stopped);

motion.addEventListener('change',()=>pauseShow(motion.matches));
one('#prev').onclick=()=>move(-1);
one('#next').onclick=()=>move(1);
hero.addEventListener('keydown',e=>{if(/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();const n=e.key==='ArrowLeft'?-1:1;one(n===1?'#next':'#prev').focus({preventScroll:true});move(n)}});
hero.addEventListener('touchstart',e=>{start=e.touches[0];clearTimeout(timer)},{passive:true});
hero.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(start && Math.abs(start.clientX-t.clientX)>45 && Math.abs(start.clientY-t.clientY)<65)move(start.clientX>t.clientX?1:-1);start=null;schedule()},{passive:true});
hero.addEventListener('touchcancel',schedule);
hero.addEventListener('focusin',e=>{if(e.target.closest('.copy'))clearTimeout(timer)});
hero.addEventListener('focusout',schedule);
all('.actions',hero).forEach(a=>{a.onmouseenter=()=>clearTimeout(timer);a.onmouseleave=schedule});

document.addEventListener('visibilitychange',schedule);
if('IntersectionObserver' in window)new IntersectionObserver(([item])=>{visible=item.isIntersecting;schedule()}).observe(hero);

 scheduleCarousel=schedule;
 function render(){
  const group=['specialists','ortho'].includes(location.hash.slice(1))?location.hash.slice(1):'all';
  const matches=g=>group==='all'||g===group;
  groupButtons.forEach(a=>a.setAttribute('aria-current',a.dataset.filter===group?'true':'false'));
  all('[data-group]').forEach(s=>s.hidden=!matches(s.dataset.group));
  const allSlides=all('.slide',hero);
  allSlides.forEach(s=>{s.inert=true;s.classList.remove('active')});
  slides=allSlides.filter(s=>matches(s.dataset.type));
  position=0;
  one('.total').textContent=pad(slides.length);
  one('#announce').textContent='';
  move(0,false);
  pauseShow(stopped);
 }
 layout.hidden=false;
 layout.onclick=()=>{
  grid.hidden=!grid.hidden;
  hero.hidden=!grid.hidden;
  one('span',layout).textContent=grid.hidden?'Карточки':'Слайды';
  one('svg',layout).innerHTML=grid.hidden?'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>':'<rect x="2" y="5" width="15" height="14" rx="2"/><path d="M21 7v10"/>';
  schedule();
 };
 window.addEventListener('hashchange',()=>{render();window.scrollTo({top:0,behavior:'instant'})});
 render();
}
