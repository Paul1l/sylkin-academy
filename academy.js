'use strict';
const one = (q,root=document)=>root.querySelector(q);
const all = (q,root=document)=>Array.from(root.querySelectorAll(q));
const icon = (id='out')=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const programs=[
 {title:'Мастер бескаркасных стелек 3.0',time:'6 недель',price:'от 90 000 ₽',text:'От осмотра стопы до изготовления и коррекции стелек. В группе или индивидуально с Виктором.'},
 {title:'Первый шаг',accent:'Первый <em>шаг</em>',time:'Для начинающих',price:'70 000 ₽',photo:'image-11.webp',text:'Освойте базовую технику и сделайте первую пару бескаркасных стелек. Начните с подбора материалов, разметки и формовки.',points:['Инструменты и заготовки для первой пары','Базовая последовательность изготовления','Примерка и проверка готовой пары']},
 {title:'Повышение квалификации',accent:'Повышение<br><em>квалификации</em>',time:'3 недели',price:'50 000 ₽',photo:'insole.webp',text:'Для тех, кто уже работает со стельками. Разберите сложные случаи и отработайте коррекцию на двух практических заданиях.',points:['Осмотр стопы и оценка нагрузки','Подбор валиков, клиньев и разгрузочных элементов','Две работы с видеоразбором и итоговый эфир']},
 {title:'Базовая ортопедия',accent:'Базовая<br><em>ортопедия</em>',time:'2 недели',price:'30 000 ₽',photo:'image-16.webp',text:'Как связаны стопа и движение всего тела? Разберитесь в основах биомеханики на примерах из практики Виктора.',points:['Функции стопы и распределение нагрузки','Семь видеоуроков и практическое задание','Итоговый эфир с Виктором и доступ к материалам на 6 месяцев']}
];
const topics=[
 ['Колени','knee','Сгибание и разгибание колена, положение ног и контроль движения во время занятий.',true],
 ['Плечи','shoulder','Движения плечевого сустава, работа лопаток и техника подъёма рук.'],
 ['Тазобедренный сустав','hip','Подвижность тазобедренного сустава и положение таза при движении ног.'],
 ['Локти','elbow','Сгибание и разгибание локтя, повороты предплечья и положение кисти.'],
 ['Пятки','heel','Постановка стопы, опора на пятку и перенос веса во время движения.',true]
].map(([title,id,text,demo])=>({title,id,text,demo,accent:id==='hip'?'Тазобедренный<br><em>сустав</em>':title,photo:id+'.svg',time:'Ортоклуб'}));
const courses=programs.concat(topics);
const dialog=one('#info');
function show(n){
 const c=courses[n];
 const body=c.id?'<p>'+ (c.demo?'В демоверсии Ортоклуба можно посмотреть пример занятия. Полная программа готовится.':'Направление готовится. У Виктора можно уточнить сроки выхода занятий.')+'</p>':'<ul>'+c.points.map(p=>'<li>'+p+'</li>').join('')+'</ul><b class="price">'+c.price+'</b>';
 const ask='https://t.me/ortoped_sylkin?text='+encodeURIComponent('Виктор, здравствуйте! Меня интересует '+(c.id?'направление Ортоклуба':'курс')+' «'+c.title+'». Подскажите, когда можно начать?');
 one('.description',dialog).innerHTML='<div class="label">'+c.time+'</div><h2 id="modal-heading">'+c.title+'</h2><p>'+c.text+'</p>'+body+'<a class="btn dark" rel="noopener" target="_blank" href="'+(c.demo?'https://t.me/OrthoClubAccessBot':ask)+'">'+(c.demo?'Открыть демо в Telegram':c.id?'Уточнить дату старта':'Спросить о курсе')+icon()+'</a>';
 dialog.showModal();
 dialog.scrollTop=0;
}
one('.close',dialog).onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
const hero=one('#showcase');
const carousel=one('.controls');
one('.catalog').innerHTML=programs.map((c,i)=>{
 const start=i?'<button data-details="'+i+'">':'<a href="master.html">';
 return start+'<span class="time">'+c.time+'</span><span class="subject"><strong>'+c.title+'</strong><span>'+c.text+'</span></span><b>'+c.price+'</b><span class="go">'+icon()+'</span>'+(i?'</button>':'</a>');
}).join('');
one('.joints').innerHTML=topics.map((c,i)=>'<button data-details="'+(i+programs.length)+'"><img alt="" src="assets/'+c.photo+'"><span>'+c.title+'</span><span class="go">'+icon()+'</span></button>').join('');
courses.forEach((c,i)=>{
 if(!i)return;
 const card=document.createElement('div');
 card.className='slide '+(c.id?'anatomy':'photo');
 card.innerHTML='<div class="art"><img alt="" src="assets/'+c.photo+'"></div><div class="wrap frame"><div class="copy"><div class="label"><i></i>'+(c.id?'Ортоклуб<span></span>Для себя':'Для специалистов<span></span>'+c.time)+'</div><h2>'+c.accent+'</h2><p>'+c.text+'</p><div class="actions"><button class="btn" data-details="'+i+'">'+(c.id?'О направлении':'О курсе')+icon('arrow')+'</button>'+(c.price?'<span class="cost">'+c.price+'</span>':'')+'</div></div></div>';
 card.inert=true;
 hero.insertBefore(card,carousel);
});
all('[data-details]').forEach(b=>b.onclick=()=>show(Number(b.dataset.details)));
const slides=all('.slide',hero);
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let position=0,stopped=motion.matches,timer,visible=true,start;
const pad=n=>String(n).padStart(2,'0');
one('.total').textContent=pad(slides.length);
function schedule(){
 clearTimeout(timer);
 if(!stopped && visible && !document.hidden && !dialog.open && !one('#menu').classList.contains('open'))timer=setTimeout(()=>move(1,false),8500);
}
function move(delta,manual=true){
 slides[position].inert=true;
 slides[position].classList.remove('active');
 position=(position+slides.length+delta)%slides.length;
 slides[position].inert=false;
 slides[position].classList.add('active');
 one('#current').textContent=pad(position+1);
 one('.track i').style.width=((position+1)/slides.length*100)+'%';
 if(manual)one('#announce').textContent=courses[position].title+', '+(position+1)+' из '+slides.length;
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
pauseShow(stopped);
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
dialog.onclose=schedule;
document.addEventListener('visibilitychange',schedule);
if('IntersectionObserver' in window)new IntersectionObserver(([item])=>{visible=item.isIntersecting;schedule()}).observe(hero);
const menu=one('#menu'), trigger=one('.menu');
function toggle(open){menu.classList.toggle('open',open);trigger.setAttribute('aria-expanded',String(open));schedule()}
trigger.onclick=()=>toggle(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!trigger.contains(e.target)&&menu.classList.contains('open'))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){toggle(false);trigger.focus()}});
