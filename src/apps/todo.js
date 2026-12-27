import { state, save, t, h } from '../main.js'
import { button } from '../core/ui.js'

export default function todo(body){
    const list=h('div',{className:'card'}),inp=h('input',{placeholder:t('مهمة جديدة ثم Enter','New task, then Enter')})
    const draw=()=>list.replaceChildren(...(state.todos||[]).map(x=>h('div',{className:'spec'},h('label',{},h('input',{type:'checkbox',checked:x.done,onchange:()=>{x.done=!x.done;save();draw()}}),' ',h(x.done?'s':'span',{textContent:x.text})),button('حذف','Delete',()=>{state.todos=state.todos.filter(y=>y!==x);save();draw()}))))
    inp.onkeydown=e=>{if(e.key==='Enter'&&inp.value.trim()){state.todos=[...(state.todos||[]),{text:inp.value.trim()}];inp.value='';save();draw()}}
    body.append(inp,list);draw()
  }
