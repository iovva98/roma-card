const words=[...document.querySelectorAll('[data-en]')].map(el=>({el,ru:el.textContent,en:el.dataset.en}));
const copy={ru:{steps:['Эскиз','Монтаж','Финальный кадр'],ask:'Что нужно сделать?',model:'Какая у вас модель?',done:'Так выглядит заявка для мастера',again:'Начать заново',services:['Заменить экран','Заменить аккумулятор'],nav:'Навигация',scrub:'Этап монтажа',title:'Roman Iovva · Сайты, Reels и Telegram-боты',description:'Роман Иовва: сайты, короткие видео, Telegram-боты и 3D-прототипы. Избранные работы и контакты.'},en:{steps:['Sketch','The cut','Final frame'],ask:'What needs fixing?',model:'Which model do you have?',done:'This is what the technician would see',again:'Start over',services:['Replace the screen','Replace the battery'],nav:'Navigation',scrub:'Editing stage',title:'Roman Iovva · Websites, short videos and Telegram bots',description:'Roman Iovva: websites, short videos, Telegram bots and 3D prototypes. Selected work and contact details.'}};
let lang='ru',service=null,model=null;
const flow=document.querySelector('#flow'),scrub=document.querySelector('#scrub'),step=document.querySelector('.step'),edit=document.querySelector('.edit'),nums=['00:00:02','00:00:08','00:00:15'];
function frame(){const i=Number(scrub.value);edit.dataset.frame=i;step.textContent=copy[lang].steps[i];scrub.setAttribute('aria-valuetext',copy[lang].steps[i]);edit.querySelector('.timecode').textContent=nums[i];}
function renderDemo(focus=false){const t=copy[lang], p=document.createElement('p'); p.textContent=service===null?t.ask:model===null?t.model:t.done;
if(model){const detail=document.createElement('strong');detail.textContent=model+' · '+t.services[service];p.append(document.createElement('br'),detail);}
flow.replaceChildren(p);
const opts=service===null?t.services:model===null?['iPhone 14','POCO X7']:[t.again];
opts.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.textContent=x;b.addEventListener('click',()=>{if(service===null)service=i;else if(model===null)model=x;else {service=null;model=null;}renderDemo(true);});flow.append(b);});if(focus)flow.querySelector('button').focus();}
function setLang(l){lang=l;const t=copy[l];document.documentElement.lang=l;document.title=t.title;document.querySelector('meta[name=description]').content=t.description;document.querySelector('nav').setAttribute('aria-label',t.nav);scrub.setAttribute('aria-label',t.scrub);words.forEach(({el,ru,en})=>{el.textContent=l==='en'?en:ru;});document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));frame();renderDemo();renderTheme();try{localStorage.setItem('roman-language',l);}catch{}}
scrub.addEventListener('input',frame);document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
const group=document.querySelector('.contours'),ns='http://www.w3.org/2000/svg';
for(let i=0;i<28;i++){let d='';for(let j=0;j<=150;j++){const a=j*2*Math.PI/150,r=(45+i*2.4)*(1+.17*Math.cos(3*a+i*.13))+(i*1.1)*Math.sin(2*a+.55);const x=210+Math.cos(a)*r*1.63+Math.sin(i*.11)*17,y=150+Math.sin(a)*r*.99+Math.cos(i*.15)*8;d+=(j?'L':'M')+x.toFixed(1)+','+y.toFixed(1)+' ';}const p=document.createElementNS(ns,'path');p.setAttribute('d',d+'Z');p.setAttribute('stroke',i%5===0?'#f4c3ad':'url(#g)');p.setAttribute('opacity',.32+i*.023);p.setAttribute('stroke-width',i%5===0?'1.25':'.8');group.append(p);}
const themeSystem=matchMedia('(prefers-color-scheme: dark)'),themeGroup=document.querySelector('.theme-switch'),themeButtons=[...themeGroup.querySelectorAll('button')];
let themeChoice=document.documentElement.dataset.theme||null;
function renderTheme(){
  const active=themeChoice||(themeSystem.matches?'dark':'light');
  themeGroup.setAttribute('aria-label',lang==='en'?'Color theme':'Тема оформления');
  themeButtons.forEach(b=>{
    const light=b.dataset.themeChoice==='light', label=lang==='en'?(light?'Light theme':'Dark theme'):(light?'Светлая тема':'Тёмная тема');
    b.setAttribute('aria-label',label);b.title=label;b.setAttribute('aria-pressed',String(active===b.dataset.themeChoice));
  });
}
themeButtons.forEach(b=>b.addEventListener('click',()=>{
  themeChoice=b.dataset.themeChoice;document.documentElement.dataset.theme=themeChoice;
  try{localStorage.setItem('roman-theme',themeChoice);}catch{}
  renderTheme();
}));
themeSystem.addEventListener('change',renderTheme);
let saved;try{saved=localStorage.getItem('roman-language');}catch{}setLang(saved==='en'?'en':'ru');

