// Window manager: open, focus, close, workspaces and the app switcher.
import { h, t, taskbar } from '../main.js'
import { apps, names } from '../apps/index.js'
import { createElement as svg, Minus, Square, X } from 'lucide'
import { tile } from './icons.js'
const os=document.getElementById('os')
let z=1,layer
export let ws=1
export const windows=new Map()
export const mount=el=>layer=el
export const events=[]
const log=(type,detail)=>{events.unshift({time:new Date().toLocaleTimeString('en-GB'),type,detail:String(detail)});events.length=Math.min(events.length,100)}
addEventListener('error',e=>log('error',e.message));addEventListener('unhandledrejection',e=>log('error',e.reason))
export function space(n){
  ws=n;windows.forEach(w=>w.el.classList.toggle('away',w.ws!==n))
  document.querySelectorAll('.spaces button').forEach((b,i)=>b.classList.toggle('sel',i+1===n))
}
export function switcher(){
  if(!windows.size)return
  let box=os.querySelector('.switcher')
  if(!box){box=h('div',{className:'switcher'},...[...windows].sort((a,b)=>b[1].el.style.zIndex-a[1].el.style.zIndex).map(([id])=>{const b=h('button',{onclick:()=>{box.remove();focus(id)}},tile(id),h('span',{textContent:t(...names[id])}));b.dataset.id=id;return b}));os.append(box)}
  const all=[...box.children],next=(all.findIndex(b=>b.classList.contains('sel'))+1||(all.length>1?1:0))%all.length
  all.forEach((b,i)=>b.classList.toggle('sel',i===next));all[next].focus()
}
export function focus(id){const w=windows.get(id);if(w.ws!==ws)space(w.ws);w.el.classList.remove('min');w.el.style.zIndex=++z;taskbar()}
export function close(id){log('close',id);const w=windows.get(id);w.cleanup?.();w.el.remove();windows.delete(id);taskbar()}
export function open(id,arg){
  if(windows.has(id)){if(arg===undefined)return focus(id);close(id)}
  const body=h('div',{className:'body'}),n=windows.size
  const btn=(ic,aria,fn,c='')=>{const x=h('button',{ariaLabel:aria,title:aria,onclick:fn,className:c});x.append(svg(ic));return x}
  const el=h('section',{className:'win'}),bar=h('header',{className:'title',ondblclick:()=>el.classList.toggle('max')},tile(id),h('span',{textContent:t(...names[id])}),
    btn(Minus,t('تصغير','Minimize'),()=>{el.classList.add('min');taskbar()}),btn(Square,t('تكبير','Maximize'),()=>el.classList.toggle('max')),btn(X,t('إغلاق','Close'),()=>close(id),'x'))
  Object.assign(el.style,{left:Math.max(8,(os.clientWidth-660)/2+n*28)+'px',top:36+n*24+'px',width:'660px',height:'480px'})
  el.append(bar,body);layer.append(el);el.onpointerdown=()=>{el.style.zIndex=++z}
  bar.onpointerdown=e=>{if(e.target.closest('button')||el.classList.contains('max'))return
    el.classList.remove('snap-l','snap-r');const x=e.clientX-el.offsetLeft,y=e.clientY-el.offsetTop;bar.setPointerCapture(e.pointerId)
    bar.onpointermove=m=>{el.style.left=Math.max(0,Math.min(m.clientX-x,os.clientWidth-el.offsetWidth))+'px';el.style.top=Math.max(0,Math.min(m.clientY-y,os.clientHeight-100))+'px'}
    bar.onpointercancel=()=>bar.onpointermove=null
    bar.onpointerup=u=>{bar.onpointermove=null;if(u.clientX<24)el.classList.add('snap-l');else if(u.clientX>innerWidth-24)el.classList.add('snap-r');else if(u.clientY<40)el.classList.add('max')}}
  log('open',id);windows.set(id,{el,ws});windows.get(id).cleanup=apps[id](body,arg);focus(id)
}
