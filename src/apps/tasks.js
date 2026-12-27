import { names } from './names.js'
import { t, h, open, close, windows } from '../main.js'
import { button } from '../core/ui.js'

export default function tasks(body){
    const draw=()=>body.replaceChildren(...[...windows.keys()].map(id=>h('div',{className:'row'},h('span',{textContent:t(...names[id])}),button('إظهار','Show',()=>open(id)),button('إنهاء','End',()=>{close(id);if(id!=='tasks')draw()}))))
    setTimeout(draw);const timer=setInterval(draw,2000);return()=>clearInterval(timer)
  }
