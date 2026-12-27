import { state, t, h, windows, events } from '../main.js'
import { button } from '../core/ui.js'
import { apps } from './index.js'

export default function developer(body){
    const view=h('div',{className:'main'});let tab='log'
    const table=rows=>h('div',{className:'card',dir:'ltr'},...rows.map(([k,v])=>h('div',{className:'spec'},h('span',{textContent:k}),h('strong',{textContent:v}))))
    const draw=async()=>{
      const sw=await navigator.serviceWorker?.getRegistration()
      const data={log:events.map(e=>[`${e.time}  ${e.type}`,e.detail]),
        apps:Object.keys(apps).map(id=>[id,windows.has(id)?(windows.get(id).el.classList.contains('min')?'minimized':'running'):(state.off||[]).includes(id)?'available':'installed']),
        storage:Object.entries(state).map(([k,v])=>[k,(JSON.stringify(v)?.length/1024).toFixed(2)+' KB']),
        system:[['version','2.7.0'],['service worker',sw?.active?.state||'none'],['display mode',matchMedia('(display-mode: standalone)').matches?'standalone':'browser'],['language',state.lang],['theme',state.theme],['errors',events.filter(e=>e.type==='error').length]]}
      view.replaceChildren(data[tab].length?table(data[tab]):t('لا توجد أحداث','No events'))}
    body.append(h('div',{className:'row'},...[['log','سجل الأحداث','Event log'],['apps','التطبيقات','Registry'],['storage','التخزين','Storage'],['system','النظام','System']].map(([k,ar,en])=>button(ar,en,()=>{tab=k;draw()}))),view)
    draw();const timer=setInterval(draw,2000);return()=>clearInterval(timer)
  }
