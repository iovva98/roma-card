(() => {
const slides=[
 {ru:['Общий план','Сначала город','Новогодняя площадь задаёт место и настроение.','Новогодняя площадь Тирасполя'],en:['Wide shot','The city comes first','The holiday square sets the scene.','Tiraspol’s holiday square at night']},
 {ru:['Переход','У входа в мастерскую','С площади переходим к вывеске Mobile Phone.','Фасад мастерской Mobile Phone'],en:['Transition','At the workshop door','From the square, we cut to the Mobile Phone storefront.','The Mobile Phone storefront']},
 {ru:['Крупный план','Мастер за работой','В финале показываем сам ремонт: руки, инструмент и телефон.','Мастер ремонтирует телефон'],en:['Close-up','At the repair bench','The final frame gets close to the hands, tools and phone.','Technician repairing a phone']}
];
const root=document.querySelector('.carousel'),photo=root.querySelector('.photo-target'),pictures=[...root.querySelectorAll('.slide-photo')],dots=[...root.querySelectorAll('[data-slide]')],back=root.querySelector('.previous'),next=root.querySelector('.next'),caption=root.querySelector('.case-caption');
const trans=[...document.querySelectorAll('[data-en]')].map(node=>({node,ru:node.textContent,en:node.dataset.en}));
const words={ru:{prev:'Предыдущий кадр',next:'Следующий кадр',pick:'Выбрать кадр',item:'Кадр',carousel:'Раскадровка Mobile Phone',type:'карусель'},en:{prev:'Previous frame',next:'Next frame',pick:'Choose a frame',item:'Frame',carousel:'Mobile Phone storyboard',type:'carousel'}};
let active=0,lang='ru',animation=null,touch=null,suppressUntil=0;
function select(index,animate=true){const target=(index+slides.length)%slides.length,w=words[lang],v=slides[target][lang];if(animation){animation.cancel();animation=null;}active=target;
pictures.forEach((img,i)=>{const yes=i===target;img.classList.toggle('is-current',yes);img.alt=yes?v[3]:'';if(yes)img.removeAttribute('aria-hidden');else img.setAttribute('aria-hidden','true');});
dots.forEach((dot,i)=>{dot.setAttribute('aria-label',w.item+' '+(i+1)+': '+slides[i][lang][1]);if(i===target)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');});
root.querySelector('.counter').textContent=(target+1)+' / '+slides.length;
caption.querySelector('.caption-label').textContent=v[0];caption.querySelector('.caption-title').textContent=v[1];caption.querySelector('.caption-description').textContent=v[2];
if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&caption.animate)animation=caption.animate([{opacity:.2,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:270,easing:'ease-out'});
}
function setLang(value){lang=value;const w=words[lang];document.documentElement.lang=lang;trans.forEach(x=>x.node.textContent=x[lang]);root.setAttribute('aria-label',w.carousel);root.setAttribute('aria-roledescription',w.type);root.querySelector('.dots').setAttribute('aria-label',w.pick);back.setAttribute('aria-label',w.prev);next.setAttribute('aria-label',w.next);photo.setAttribute('aria-label',w.next);document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));try{localStorage.setItem('roman-language',lang)}catch{}select(active,false);}
photo.addEventListener('click',()=>{if(performance.now()>=suppressUntil)select(active+1);});
photo.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.pointerType==='pen'){touch={x:e.clientX,y:e.clientY,id:e.pointerId};try{photo.setPointerCapture(e.pointerId)}catch{}}});
photo.addEventListener('pointerup',e=>{if(!touch||touch.id!==e.pointerId)return;const dx=e.clientX-touch.x,dy=e.clientY-touch.y;touch=null;if(Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)*1.3){suppressUntil=performance.now()+420;select(active+(dx<0?1:-1));}});
photo.addEventListener('pointercancel',()=>{touch=null});
back.addEventListener('click',()=>select(active-1));next.addEventListener('click',()=>select(active+1));dots.forEach(b=>b.addEventListener('click',()=>select(Number(b.dataset.slide))));
root.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();select(active+(e.key==='ArrowRight'?1:-1));}});
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));let saved;try{saved=localStorage.getItem('roman-language')}catch{}setLang(saved==='en'?'en':'ru');
})();
