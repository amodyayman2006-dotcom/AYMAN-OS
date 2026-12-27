import { state, save, t, h, notify } from '../main.js'
import { button } from '../core/ui.js'

export default function calendar(body){
    let cur=new Date(),sel=cur.toLocaleDateString('en-CA')
    const draw=()=>{
      const y=cur.getFullYear(),mo=cur.getMonth(),ev=state.events||[]
      const cells=[...Array(new Date(y,mo,1).getDay()).fill(0),...Array.from({length:new Date(y,mo+1,0).getDate()},(_,i)=>i+1)]
      const title=h('input',{placeholder:t('عنوان الموعد','Event title')})
      const add=()=>{if(!title.value.trim())return;state.events=[...ev,{id:Date.now(),date:sel,title:title.value.trim()}];save();notify(t('أُضيف الموعد','Event added'));draw()}
      title.onkeydown=e=>e.key==='Enter'&&add()
      body.replaceChildren(h('div',{className:'row'},button('السابق','Previous',()=>{cur=new Date(y,mo-1,1);draw()}),h('strong',{textContent:cur.toLocaleDateString(state.lang,{month:'long',year:'numeric'})}),button('التالي','Next',()=>{cur=new Date(y,mo+1,1);draw()})),
        h('div',{className:'month'},...Array.from({length:7},(_,i)=>h('small',{textContent:new Date(2023,0,1+i).toLocaleDateString(state.lang,{weekday:'short'})})),...cells.map(d=>{if(!d)return h('span');const k=new Date(y,mo,d).toLocaleDateString('en-CA');return h('button',{textContent:d,className:(k===sel?'sel ':'')+(ev.some(e=>e.date===k)?'has':''),onclick:()=>{sel=k;draw()}})})),
        h('div',{className:'row'},title,button('إضافة موعد','Add event',add)),
        ...ev.filter(e=>e.date===sel).map(e=>h('div',{className:'row'},e.title,button('حذف','Delete',()=>{state.events=ev.filter(x=>x!==e);save();draw()}))))
    };draw()
  }
