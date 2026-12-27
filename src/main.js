import '@fontsource/ibm-plex-sans-arabic/300.css'
import '@fontsource/ibm-plex-sans-arabic/400.css'
import '@fontsource/ibm-plex-sans-arabic/600.css'
import './style.css'
import { apps, names } from './apps/index.js'
import { tile } from './core/icons.js'
import { windows, events, focus, close, open, space, switcher, ws, mount } from './core/wm.js'
export { windows, events, close, open }
import { createElement as svg, Folder, FilePenLine, Calculator, SquareTerminal, Palette, Activity, Settings, Info, CalendarDays, AlarmClock, Clapperboard, Globe, Store, Code, QrCode, Cpu, ShieldCheck, ListTodo, Timer, Pipette, LayoutGrid, Bell, SlidersHorizontal, Minus, Square, X } from 'lucide'
const installed=id=>!(state.off||[]).includes(id)
export function notify(text){
  state.notifs=[{text,at:Date.now()},...(state.notifs||[])].slice(0,20);save()
  const n=h('div',{className:'toast',role:'status',textContent:text});os.append(n);setTimeout(()=>n.remove(),4000);taskbar()
}
function panel(kind){
  const old=os.querySelector('.panel');old?.remove();if(old?.dataset.kind===kind)return
  const p=h('aside',{className:'panel'});p.dataset.kind=kind
  const b=(a,e,fn)=>h('button',{textContent:t(a,e),onclick:fn})
  if(kind==='bell')p.append(h('h3',{textContent:t('الإشعارات','Notifications')}),...(state.notifs||[]).map(n=>h('div',{className:'note'},n.text,h('small',{textContent:new Date(n.at).toLocaleString(state.lang)}))),
    state.notifs?.length?b('مسح الكل','Clear all',()=>{state.notifs=[];save();p.remove();taskbar()}):t('لا توجد إشعارات','No notifications'))
  else p.append(h('h3',{textContent:t('مركز التحكم','Control Center')}),
    b('فاتح / داكن','Light / Dark',()=>{state.theme=state.theme==='dark'?'light':'dark';save();apply()}),
    b('English','العربية',()=>{state.lang=state.lang==='ar'?'en':'ar';save();desktop()}),
    b('ملء الشاشة','Full screen',()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()),
    b('قفل الشاشة','Lock screen',()=>{p.remove();lock()}))
  os.append(p)
}
function tour(){
  const steps=[['about','هذا AYMAN OS ومطوّره','Meet AYMAN OS and its developer'],['files','مدير ملفات بتخزين محلي','A file manager with local storage'],['calendar','تقويم مع مواعيد محفوظة','A calendar that saves events'],['term','Terminal بأوامر خاصة بالنظام، جرّب help','A terminal with its own commands, try help'],['settings','العربية والإنجليزية والمظهر والخلفيات','Languages, themes and wallpapers']]
  let i=0;const card=h('div',{className:'tour',role:'dialog'})
  const show=()=>{[...windows.keys()].forEach(close);const [id,ar,en]=steps[i];open(id)
    card.replaceChildren(h('strong',{textContent:t(ar,en)}),h('small',{textContent:`${i+1} / ${steps.length}`}),h('button',{textContent:i<steps.length-1?t('التالي','Next'):t('إنهاء','Finish'),className:'primary',onclick:()=>{if(++i<steps.length)show();else card.remove()}}),h('button',{textContent:t('خروج','Exit'),onclick:()=>card.remove()}))}
  os.querySelector('.tour')?.remove();os.append(card);show()
}
function widgets(){
  const bar=os.querySelector('.top time');if(bar)bar.textContent=new Date().toLocaleString(state.lang,{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
  const w=os.querySelector('.widgets');if(!w)return
  const now=new Date(),today=now.toLocaleDateString('en-CA'),ev=(state.events||[]).filter(e=>e.date>=today).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3)
  w.replaceChildren(h('div',{className:'widget'},h('div',{className:'big',textContent:now.toLocaleTimeString(state.lang,{hour:'2-digit',minute:'2-digit'})}),h('div',{textContent:now.toLocaleDateString(state.lang,{weekday:'long',day:'numeric',month:'long'})})),
    h('button',{className:'widget',onclick:()=>open('calendar')},h('strong',{textContent:t('المواعيد القادمة','Upcoming')}),...(ev.length?ev.map(e=>h('div',{textContent:e.date.slice(5)+'  '+e.title})):[h('div',{textContent:t('لا مواعيد. أضف موعداً.','Nothing yet. Add an event.')})])))
}
export const KEY='ayman-os'
import * as store from './storage.js'
export const state={lang:'ar',theme:'dark',accent:'#a99579',wall:'',user:'',files:[]}
export const save=()=>{store.set(KEY,state).catch(()=>alert(t('تعذر الحفظ، قد يكون التخزين ممتلئاً','Could not save, storage may be full')))}
const USERS=KEY+'-users'
let users={}
async function swap(uid){
  const all={...users},next=all[uid];delete all[uid]
  if(state.user){state.uid||='u'+Date.now();all[state.uid]=state}
  try{await store.set(USERS,all);next?await store.set(KEY,next):await store.del(KEY);location.reload()}
  catch{alert(t('تعذر تبديل المستخدم','Could not switch user'))}
}
export async function erase(){await store.del(KEY);await store.del(USERS);location.reload()}
export async function replaceData(data){await store.set(KEY,data);location.reload()}
const userButtons=()=>Object.entries(users).map(([uid,u])=>h('button',{textContent:u.user,onclick:()=>swap(uid)}))
export const t=(a,e)=>state.lang==='ar'?a:e
export const h=(tag,props={},...kids)=>{const el=Object.assign(document.createElement(tag),props);el.append(...kids);return el}
const os=document.getElementById('os')
let task
export function apply(){
  const r=document.documentElement;r.lang=state.lang;r.dir=state.lang==='ar'?'rtl':'ltr';r.dataset.theme=state.theme
  r.style.setProperty('--accent',state.accent);os.style.setProperty('--wall',`url("${new URL(state.wall||'./wallpaper.jpg',location.href).href}")`)
}
export function taskbar(){
  if(!task)return
  const b=(ic,label,fn,c='')=>{const x=h('button',{ariaLabel:label,title:label,onclick:fn,className:c});x.append(ic);return x}
  const pinned=['browser','term','files','calendar','media','settings'],ids=[...new Set([...pinned.filter(installed),...windows.keys()])]
  task.replaceChildren(b(svg(LayoutGrid),t('التطبيقات','Apps'),menu),...ids.map(id=>{const w=windows.get(id);return b(tile(id),t(...names[id]),()=>w?focus(id):open(id),w?'on':'')}),
    h('i'),b(svg(Bell),t('الإشعارات','Notifications'),()=>panel('bell'),state.notifs?.length?'dot':''),b(svg(SlidersHorizontal),t('مركز التحكم','Control Center'),()=>panel('cc')))
  widgets()
}
function menu(){
  const old=os.querySelector('.menu');if(old)return old.remove()
  const m=h('nav',{className:'menu launcher'}),run=fn=>()=>{m.remove();fn()}
  const item=(id,label,fn)=>h('button',{onclick:run(fn)},tile(id),h('span',{textContent:label}))
  const all=Object.keys(apps).filter(id=>!(state.off||[]).includes(id)).map(id=>item(id,t(...names[id]),()=>open(id)))
  const recent=state.files.filter(f=>!f.img&&f.dir!=='trash').slice(-4).reverse().map(f=>item('editor',f.name,()=>open('editor',f.id)))
  const q=h('input',{placeholder:t('ابحث في التطبيقات والملفات','Search apps and files'),oninput:()=>[...all,...recent].forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(q.value.toLowerCase())),onkeydown:e=>{if(e.key==='Enter')[...all,...recent].find(b=>!b.hidden)?.click()}})
  m.append(q,h('h4',{textContent:t('التطبيقات','Apps')}),h('div',{className:'tiles'},...all),...(recent.length?[h('h4',{textContent:t('آخر الملفات','Recent files')}),h('div',{className:'recent'},...recent)]:[]),
    h('footer',{},h('strong',{textContent:state.user}),h('button',{textContent:t('قفل','Lock'),onclick:run(lock)}),h('button',{textContent:t('إعادة التشغيل','Restart'),onclick:()=>location.reload()})))
  os.append(m);q.focus()
}
function context(e){
  if(!task||!e.target.matches('main,.icons,.widgets,#os'))return
  e.preventDefault();os.querySelector('.context')?.remove()
  const m=h('div',{className:'context',role:'menu'}),item=(a,en,fn)=>h('button',{role:'menuitem',textContent:t(a,en),onclick:()=>{m.remove();fn()}})
  m.append(item('ملف جديد','New file',()=>open('editor',0)),item('فتح Terminal','Open Terminal',()=>open('term')),item('تغيير الخلفية','Change wallpaper',()=>open('settings')),item('إظهار سطح المكتب','Show desktop',()=>{windows.forEach(w=>w.el.classList.add('min'));taskbar()}),item('حول النظام','About',()=>open('about')))
  os.append(m);m.style.left=Math.min(e.clientX,innerWidth-m.offsetWidth-8)+'px';m.style.top=Math.min(e.clientY,innerHeight-m.offsetHeight-8)+'px'
}
os.addEventListener('contextmenu',context)
addEventListener('pointerdown',e=>{if(!e.target.closest('.menu,.panel,.context,.task,.top'))os.querySelectorAll('.menu,.panel,.context').forEach(x=>x.remove())})
export function desktop(){
  windows.forEach((_,id)=>close(id));apply()
  const layer=h('main');mount(layer);task=h('footer',{className:'task'})
  os.replaceChildren(h('header',{className:'top'},h('img',{src:'./icon.svg',alt:''}),h('strong',{textContent:'AYMAN OS'}),h('button',{textContent:t('حول النظام','About'),onclick:()=>open('about')}),h('button',{textContent:t('الإعدادات','Settings'),onclick:()=>open('settings')}),h('button',{textContent:t('وضع العرض','Presentation'),onclick:tour}),h('span',{className:'spaces'},...[1,2,3].map(n=>h('button',{textContent:n,title:t('مساحة عمل ','Workspace ')+n,className:n===ws?'sel':'',onclick:()=>space(n)}))),h('button',{textContent:t('تبديل','Switch'),onclick:switcher}),h('i'),h('span',{textContent:state.user}),h('time')),h('div',{className:'widgets'}),h('div',{className:'icons'},...Object.keys(apps).filter(installed).map(id=>h('button',{className:'icon',onclick:()=>open(id)},tile(id),h('span',{textContent:t(...names[id])})))),layer,task);taskbar()
}
function lock(){
  const now=new Date()
  const c=h('div',{className:'lock'},h('div',{},h('div',{className:'huge',textContent:now.toLocaleTimeString(state.lang,{hour:'2-digit',minute:'2-digit'})}),h('div',{textContent:now.toLocaleDateString(state.lang,{weekday:'long',day:'numeric',month:'long'})})),
    h('div',{},h('div',{className:'avatar',textContent:[...state.user][0]||'A'}),h('h2',{textContent:state.user}),h('button',{className:'primary',textContent:t('دخول','Sign in'),onclick:()=>c.remove()}),h('div',{className:'users'},...userButtons(),h('button',{textContent:t('+ مستخدم جديد','+ New user'),onclick:()=>swap()}))))
  os.append(c)
}
function setup(){
  apply()
  const name=h('input',{placeholder:t('اسمك','Your name'),ariaLabel:t('اسمك','Your name')})
  const lang=h('select',{ariaLabel:'Language',onchange:()=>{state.lang=lang.value;setup()}},h('option',{value:'ar',textContent:'العربية'}),h('option',{value:'en',textContent:'English'}));lang.value=state.lang
  os.replaceChildren(h('div',{className:'center'},h('img',{src:'./icon.svg',alt:''}),h('h1',{textContent:t('أهلاً بك في AYMAN OS','Welcome to AYMAN OS')}),lang,name,h('button',{textContent:t('ابدأ الاستخدام','Get started'),onclick:()=>{state.user=name.value.trim()||t('مستخدم','User');save();desktop()}}),h('div',{className:'users'},...userButtons())))
}
addEventListener('keyup',e=>{const box=os.querySelector('.switcher');if(e.key==='Alt'&&box){box.querySelector('.sel')?.click()}})
addEventListener('keydown',e=>{if(e.altKey&&task){
  if(e.code==='KeyQ'){e.preventDefault();switcher()}
  if(['Digit1','Digit2','Digit3'].includes(e.code)){e.preventDefault();space(+e.code.slice(-1))}
  const top=[...windows.values()].filter(w=>w.ws===ws).sort((a,b)=>b.el.style.zIndex-a.el.style.zIndex)[0]?.el
  if(top&&e.code.startsWith('Arrow')){e.preventDefault();top.classList.remove('snap-l','snap-r','max');const c={ArrowLeft:'snap-l',ArrowRight:'snap-r',ArrowUp:'max'}[e.code];if(c)top.classList.add(c)}
}if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'&&task){e.preventDefault();menu()}if(e.key==='Escape')os.querySelectorAll('.menu,.panel,.switcher,.context').forEach(x=>x.remove());if(e.altKey&&e.code==='KeyW'){const top=[...windows].sort((a,b)=>b[1].el.style.zIndex-a[1].el.style.zIndex)[0];if(top)close(top[0])}})
addEventListener('online',taskbar);addEventListener('offline',taskbar);setInterval(widgets,10000)
apply();os.replaceChildren(h('div',{className:'center'},h('img',{src:'./icon.svg',alt:'AYMAN OS'}),h('h1',{textContent:'AYMAN OS'}),bootLog()))
function bootLog(){
  const pre=h('pre',{className:'boot',dir:'ltr'}),lines=['storage    IndexedDB',`registry   ${Object.keys(apps).length} applications`,'wm         window manager ready',`display    ${innerWidth}x${innerHeight}`,`network    ${navigator.onLine?'online':'offline'}`,'session    loading profile']
  lines.forEach((l,i)=>setTimeout(()=>pre.append(`[  OK  ] ${l}\n`),i*220));return pre
}
Promise.all([store.get(KEY),store.get(USERS),new Promise(r=>setTimeout(r,1500))]).then(([saved,list])=>{
  Object.assign(state,saved);users=list||{};apply();state.user?(desktop(),lock()):setup()
}).catch(()=>os.replaceChildren(h('div',{className:'center'},t('تعذر قراءة البيانات المحفوظة. أعد تحميل الصفحة.','Could not read saved data. Reload the page.'))))
if('serviceWorker'in navigator&&import.meta.env.PROD)navigator.serviceWorker.register('./sw.js')
