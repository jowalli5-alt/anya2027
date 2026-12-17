const {eps,st,ph}=DATA,$=s=>document.querySelector(s);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
// очередь: пузыри появляются по одному
const queue=[];let busy=false;
function next(){const m=queue.shift();if(!m){busy=false;return}busy=true;m.classList.add('in');setTimeout(next,queue.length>6?40:140)}
const msgIO=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){msgIO.unobserve(e.target);queue.push(e.target)}});if(!busy)next()},{rootMargin:'0px 0px -6% 0px'});
const cardIO=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')));
for(const ep of eps){
  const c=el('article','card'),h=el('header');
  h.append(el('time','',ep.date),el('h3','',ep.title),el('p','',ep.note));c.append(h);
  let prev;
  for(const [me,text,time,media] of ep.m){
    const hid=text==='[сообщение скрыто]',row=el('div','msg'+(me?' me':'')+(hid?' hid':'')+(me!==prev?' new':''));
    if(me!==prev)row.append(el('small','',(me?'Ахмет':'Анька')+', '+time));
    if(media){const v=media[0]==='v',m=el(v?'video':'audio',v?'note':'voice');m.src=media[1];m.controls=true;m.preload='metadata';m.playsInline=true;m.onclick=e=>e.stopPropagation();row.append(m)}else row.append(el('span','',text));c.append(row);msgIO.observe(row);prev=me;
  }
  c.onclick=()=>c.querySelectorAll('.msg').forEach(m=>{msgIO.unobserve(m);m.classList.add('in')});
  $('#eps').append(c);cardIO.observe(c);
}
const tile=(box,big,small)=>{const d=el('div');d.append(el('b','',big),el('small','',small));$(box).append(d)};
ph.forEach(([w,d,n])=>tile('#ph',w,d+'. Сообщений: '+n));
const n=x=>x.toLocaleString('ru-RU'),peak=st.hours.indexOf(Math.max(...st.hours));
[[n(st.total),'сообщений всего'],[n(st.a)+' и '+n(st.total-st.a),'от Ахмета и от Аньки'],[st.days,'дней с перепиской'],
[st.night,'сообщений с «спокойной ночи», «споки» или «сладких снов»'],[st.morning,'сообщения с «доброе утро»'.replace('сообщения','сообщений')],
[n(st.laugh),'сообщений с длинным «ахаха»'],[peak+":00",'самый активный час'],[st.nightShare+'%','написано с полуночи до пяти утра'],
[n(st.best[1]),'сообщений за самый болтливый день, '+st.best[0].split('-').reverse().join('.')]].forEach(([a,b])=>tile('#st',a,b));
const max=Math.max(...st.hours);
st.hours.forEach((v,h)=>{const i=el('i');i.style.height=v/max*100+'%';i.title=h+':00: '+v;$('#hours').append(i)});
const links=[...document.querySelectorAll('nav a')],par=$('.par'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
addEventListener('scroll',()=>{const y=scrollY;$('#up').classList.toggle('in',y>600);
  if(!calm&&y<innerHeight)par.style.transform=`translateY(${y*.25}px)`;
  links.forEach(a=>a.classList.toggle('on',$(a.hash).getBoundingClientRect().top<innerHeight/2&&$(a.hash).getBoundingClientRect().bottom>innerHeight/2))},{passive:true});
$('#up').onclick=()=>scrollTo({top:0});
const song=$('#song'),snd=$('#snd'),play=()=>song.play().catch(()=>{});
song.volume=.5;song.onplay=()=>snd.textContent='🔊';song.onpause=()=>snd.textContent='🔇';
snd.onclick=()=>song.paused?play():song.pause();
$('.btn').addEventListener('click',play);
if(!calm)setInterval(()=>{if(document.hidden)return;const f=el('i','flake',['❄','❄','❄','🎄','✨','🧇','🎁'][Math.random()*7|0]);
  f.style.left=Math.random()*100+'vw';f.style.fontSize=10+Math.random()*14+'px';f.style.animationDuration=6+Math.random()*6+'s';
  f.onanimationend=()=>f.remove();document.body.append(f)},600);
const wishes=['🎄 С наступающим, Анька!','🧇 Новогоднее предупреждение: возможны вафли','🎁 Под ёлкой лежит: ещё один сериал вместе','❄️ Снайпер в сугробе не обнаружен','✨ Желаю в новом году досматривать серии не засыпая','🎅 Дед Мороз одобряет: ахмет вкусный багет'];
let w=0;const show=()=>{const p=$('#pop');p.textContent=wishes[w++%wishes.length];p.classList.add('in');setTimeout(()=>p.classList.remove('in'),4000)};
setTimeout(show,3000);
// новогодняя заставка перед каждым эпизодом
const G=[['🎄','С наступающим, Анька!','Открываем первый подарок'],['👋','Пусть в новом году будет много «привет»','и ни одного неловкого молчания'],['🏡','Тёплого дома','и чтобы снег чистил кто-нибудь другой'],['❄️','Уютной зимы','с чаем, пледом и долгими разговорами'],['🎮','Желаю общих побед','и чтобы интернет не подводил'],['🕹️','Новый год, новый уровень','проходить вместе веселее'],['🍿','Пусть сериалы не кончаются','а еда греется быстро'],['🎁','Подарок внутри','самые приятные слова'],['⭐','Желаю ярких вечеров','и поводов смеяться до утра'],['🎤','С Новым годом в стихах','рифмы прилагаются'],['💬','Пусть тебя всегда понимают','даже с полуслова'],['📱','Крепкого сна','и заряженного телефона'],['🧇','Вкусного Нового года','особенно с вафлями'],['🔌','Заряда на весь год','розеток хватит всем'],['💡','Светлых праздников','и крепких ламп'],['🚗','Больших желаний','хоть три машины сразу'],['🎅','Дед Мороз всё записал','дубайскую вафлю тоже'],['⛄','Мягких сугробов','и только добрых собак'],['🐾','Самый пушистый подарок','мяу и с Новым годом'],['📖','Новая страница','листаем дальше'],['🌙','Тихой ночи','и смешных снов'],['🎙️','Включай звук','тут живые голоса']];
function burst(box){if(calm)return;for(let i=0;i<28;i++){const s=el('i','spark',['✨','❄','🎉','⭐','•'][i%5]),a=i/28*6.283,r=90+Math.random()*130;
  s.style.setProperty('--x',Math.cos(a)*r+'px');s.style.setProperty('--y',Math.sin(a)*r+'px');s.style.color=['#ff8fc7','#7cc8ff','#ffd97a','#b7a1ff'][i%4];s.onanimationend=()=>s.remove();box.append(s)}}
const giftIO=new IntersectionObserver(es=>es.forEach(e=>{const t=e.target;if(e.isIntersecting){t.classList.add('in');burst(t)}else t.classList.remove('in')}),{threshold:.6});
document.querySelectorAll('.card').forEach((c,i)=>{const [icon,h,s]=G[eps[i].g],g=el('div','gift');g.append(el('em','',icon),el('strong','',h),el('span','',s));c.before(g);giftIO.observe(g)});
// приглушаем музыку, пока играет запись
let paused=false;const clips=[...document.querySelectorAll('.msg audio,.msg video')];
const restore=()=>{if(clips.some(c=>!c.paused))return;song.volume=.5;if(paused){paused=false;play()}};
clips.forEach(c=>{c.onplay=()=>{clips.forEach(o=>o!==c&&o.pause());song.volume=.06;if(song.volume>.1&&!song.paused){paused=true;song.pause()}};c.onpause=c.onended=restore});
// котик и журнал
const CAT='<svg viewBox="0 0 120 80"><path d="M22 42Q2 34 10 12" fill="none" stroke="#17151d" stroke-width="8" stroke-linecap="round"/><g stroke="#17151d" stroke-width="8" stroke-linecap="round"><path class="l" d="M32 55v18"/><path class="r" d="M46 55v18"/><path class="l" d="M68 55v18"/><path class="r" d="M80 55v18"/></g><ellipse cx="55" cy="48" rx="36" ry="18" fill="#17151d" stroke="#fff6"/><ellipse cx="64" cy="55" rx="20" ry="10" fill="#fff"/><path d="M74 30L76 7L89 19L101 7L106 30Z" fill="#17151d"/><circle cx="90" cy="32" r="19" fill="#17151d" stroke="#fff6"/><ellipse cx="94" cy="41" rx="11" ry="9" fill="#fff"/><g fill="#ffd97a"><circle cx="85" cy="28" r="3"/><circle cx="99" cy="28" r="3"/></g><circle cx="95" cy="37" r="2.5" fill="#ff8fc7"/></svg>';
const FX={cat(){const c=el('div','cat');c.innerHTML=CAT;c.onanimationend=e=>e.target===c&&c.remove();document.body.append(c)},
mag(){const m=el('div','mag'),b=el('div','book');['С днём рождения, Анька','Наши фото','Наши переписки','Пусть будет ещё много страниц','Журнал для Ани'].forEach((t,i,a)=>{const p=el('div','page',t);p.style.zIndex=i+1;p.style.animationDelay=.4+(a.length-1-i)*.6+'s';b.append(p)});b.firstChild.style.animation='none';m.append(b);document.body.append(m);const end=()=>m.remove();m.onclick=end;setTimeout(end,3800)}};
const fxIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){fxIO.unobserve(e.target);if(!calm)FX[e.target.dataset.fx]()}}),{threshold:1});
document.querySelectorAll('.card h3').forEach((h,i)=>{if(eps[i].fx){h.dataset.fx=eps[i].fx;fxIO.observe(h)}});
// финал
const LETTER=['С новым годом тебя, Аня, мы познакомились с тобой в этом году и у нас уже было много классных и смешных моментов.','Я надеюсь, в следующем году их будет еще больше.','Ты подарила мне много крутых эмоций и я реально тебе доверяю. : )','Желаю тебе всегда оставаться такой позитивной, как сейчас, никогда не грустить по мелочам и чтобы все твои мечты и желания исполнялись.'];
let d=0;LETTER.forEach(line=>{const p=el('p');line.split(' ').forEach(word=>{const w=el('span','w');for(const ch of word){const i=el('i','',ch);i.style.animationDelay=(d+=.055)+'s';w.append(i)}p.append(w,' ')});d+=.4;$('#letter').append(p)});
const cv=$('#fw'),cx=cv.getContext('2d');let parts=[],run=false;
function boom(){const x=Math.random()*cv.width,y=cv.height*(.1+Math.random()*.5),c=['#ff8fc7','#7cc8ff','#ffd97a','#b7a1ff','#7dffb0'][Math.random()*5|0];
  for(let i=0;i<60;i++){const a=i/60*6.283,v=1+Math.random()*5;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:70,c})}
  if(!run){run=true;tick()}}
function tick(){cx.clearRect(0,0,cv.width,cv.height);parts=parts.filter(p=>p.t-->0);
  for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.vx*=.97;p.vy*=.97;cx.globalAlpha=p.t/70;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,2.5,0,7);cx.fill()}
  if(parts.length)requestAnimationFrame(tick);else run=false}
const size=()=>{cv.width=innerWidth;cv.height=innerHeight};size();addEventListener('resize',size);
const volley=n=>{if(calm)return;for(let i=0;i<n;i++)setTimeout(boom,i*260)};
let auto;new IntersectionObserver(([e])=>{cv.classList.toggle('on',e.isIntersecting);clearInterval(auto);if(e.isIntersecting&&!calm)auto=setInterval(()=>document.hidden||boom(),1400)}).observe($('#finale'));
const once=(node,fn,th=.6)=>new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();fn()}},{threshold:th}).observe(node);
document.querySelectorAll('.mega').forEach(m=>once(m,()=>{m.classList.add('in');volley(3)}));
once($('#letter'),()=>$('#letter').classList.add('go'),.15);
once($('#hny'),()=>{const wait=()=>{$('#hny').classList.add('in');volley(12)};setTimeout(wait,600)});
$('#again').onclick=()=>volley(12);
// карта года
const cards=[...document.querySelectorAll('.card')];
[['Март','👋','Салам, Аня','Знакомство: с этого всё началось.'],['Июнь','🎮','Го в майн','Первые игры и «сладких снов, брат».'],['Октябрь','🐾','Ты подарила мне котёнка','Самый неожиданный подарок.'],['Октябрь','📖','Журнал на день рождения','Теперь подарок от меня.'],['Ноябрь','🌙','Ночной бред','Уснула с телефоном, а голосовое осталось.'],['Ноябрь','💜','Я рада, что познакомилась с тобой','Одна из самых тёплых ночей.'],['Декабрь','🧇','Если бы я была вафлей','Главный вопрос года.'],['Декабрь','🎙️','Хотела голосовое, а вышло видео','И так тоже хорошо.']].forEach(([month,icon,title,text])=>{
  const i=eps.findIndex(e=>e.title===title);if(i<0)return;
  const pt=el('div','pt'),head=el('button','dot'),body=el('div','more'),go=el('button','go','Открыть переписку');
  head.append(el('em','',icon),el('small','',eps[i].date),el('strong','',title));head.setAttribute('aria-expanded','false');
  head.onclick=()=>head.setAttribute('aria-expanded',pt.classList.toggle('open'));
  go.onclick=()=>cards[i].scrollIntoView({behavior:calm?'auto':'smooth'});
  body.append(el('p','',text),go);pt.append(head,body);$('#line').append(pt)});
// квиз
const all=eps.flatMap(e=>e.m),pick=['если я была бы вафлей ты бы общался со мной','а если бы я был розеткой ты бы общалась со мной?','наверное за хлебом','ахмет дубаев','ахмет дуфин','купи мне порш 911','с тебя плов с меня вафли','картавость это же прикольноооо','это только ночьб у нас начинается такое','ахмет сладкий винегрет','анюта упала без парашюта','я специально в закреп чтоб пересматривать это']
  .map(t=>all.find(m=>m[1]===t)).filter(Boolean);
let list,qi,score;const box=$('#q');
function ask(){box.textContent='';
  if(qi===list.length){const r=score/list.length;box.append(el('b','big',score+' из '+list.length),el('p','',r===1?'Ты хранитель архива. Ахмет в шоке 🏆':r>.6?'Почти всё помнишь. Вафля тобой гордится 🧇':r>.3?'Память как у лампы, которая ушла за хлебом 💡':'Срочно перечитать переписку. Всю. Сегодня 😄'));
    const b=el('button','btn','Ещё раз');b.onclick=start;box.append(b);volley(8);return}
  const [me,text]=list[qi],res=el('p','res'),row=el('div','opts');
  box.append(el('small','',(qi+1)+' из '+list.length),el('blockquote','',text),row,res);
  ['Аня','Ахмет'].forEach((name,who)=>{const b=el('button','opt',name);b.onclick=()=>{const ok=who===me;if(ok)score++;
    [...row.children].forEach((o,k)=>{o.disabled=true;if(k===me)o.classList.add('right')});if(!ok)b.classList.add('wrong');
    res.textContent=ok?'Точно! 🎉':'Неа, это '+(me?'Ахмет':'Аня')+' 🙈';qi++;setTimeout(ask,1300)};row.append(b)})}
function start(){list=[...pick].sort(()=>Math.random()-.5);qi=score=0;ask()}
start();
// счётчик дружбы
const units=['дней','часов','минут','секунд'].map(u=>{const d=el('div'),b=el('b');d.append(b,el('small','',u));$('#clock').append(d);return b});
const count=()=>{const s=Math.max(0,Math.floor(Date.now()/1000)-1772824763);[s/86400,s/3600%24,s/60%60,s%60].forEach((v,i)=>units[i].textContent=Math.floor(v))};
count();setInterval(count,1000);
// большие эффекты
const rnd=(a,b)=>a+Math.random()*(b-a),COL=['#ff8fc7','#7cc8ff','#ffd97a','#b7a1ff','#7dffb0'];
function explode(x,y,icons,count,dist,size){if(calm)return;for(let i=0;i<count;i++){const p=el('i','bit',icons[i%icons.length]),a=rnd(0,6.283),r=rnd(dist*.3,dist);
  p.style.cssText=`left:${x}px;top:${y}px;font-size:${rnd(size*.5,size)}px;color:${COL[i%5]};--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r}px`;p.onanimationend=()=>p.remove();document.body.append(p)}}
// стартовый подарок
const intro=el('button','intro');intro.append(el('em','','🎁'),el('strong','','Аня, тебе подарок'),el('span','','Нажми, чтобы открыть'));document.body.append(intro);document.body.classList.add('lock');
intro.onclick=()=>{intro.onclick=null;play();intro.classList.add('open');document.body.classList.remove('lock');
  explode(innerWidth/2,innerHeight/2,['🎉','✨','🎄','❄','🧇','💜','⭐'],90,innerHeight*.6,44);volley(8);setTimeout(()=>intro.remove(),900)};
// искры под пальцем
addEventListener('click',e=>{if(e.clientX&&!e.target.closest('.intro'))explode(e.clientX,e.clientY,['✨','💜','❄','⭐'],10,90,22)});
// гирлянда-прогресс
const gar=el('div','garland');for(let i=0;i<18;i++){const b=el('i');b.style.setProperty('--c',COL[i%5]);b.style.animationDelay=i*.12+'s';gar.append(b)}document.body.append(gar);
addEventListener('scroll',()=>{const k=scrollY/(document.documentElement.scrollHeight-innerHeight);[...gar.children].forEach((b,i)=>b.classList.toggle('lit',i/18<k))},{passive:true});
// сцены на пол-экрана
const SC=[['🎅','Хо-хо-хо!','🛷🎁✨'],['💜','Это была только разминка','💜💫✨'],['🧇','Вафельный шторм','🧇🍓🍫'],['🎆','Дальше ещё лучше','🎆🎉⭐'],['⛄','Метель из воспоминаний','❄⛄✨']];
const sceneIO=new IntersectionObserver(es=>es.forEach(e=>{const t=e.target;t.classList.toggle('in',e.isIntersecting);if(e.isIntersecting){const r=t.getBoundingClientRect();explode(innerWidth/2,r.top+r.height/2,[...t.dataset.i],44,innerWidth*.75,40);volley(3)}}),{threshold:.7});
const gifts=[...document.querySelectorAll('.gift')];
SC.forEach(([big,text,icons],k)=>{const g=gifts[(k+1)*4];if(!g)return;const s=el('div','scene');s.dataset.i=icons;s.append(el('em','',big),el('strong','',text));g.before(s);sceneIO.observe(s)});
// ёлка из огней перед финалом
const tree=el('div','tree');tree.append(el('b','','⭐'));for(let r=1,k=0;r<=11;r++){const row=el('div');for(let i=0;i<r;i++,k++){const d=el('i');d.style.setProperty('--c',COL[(k*3)%5]);d.style.setProperty('--d',k*.035+'s');row.append(d)}tree.append(row)}
$('#finale').prepend(tree);once(tree,()=>{tree.classList.add('in');volley(6)},.5);
// карточки наклоняются вслед за пальцем или мышью
if(!calm)cards.forEach(c=>{c.onpointermove=e=>{if(e.pointerType!=='mouse')return;const r=c.getBoundingClientRect();c.style.transform=`perspective(900px) rotateY(${(e.clientX-r.left-r.width/2)/r.width*5}deg)`};c.onpointerleave=()=>c.style.transform=''});
