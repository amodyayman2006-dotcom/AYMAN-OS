import { state, h } from '../main.js'
import { button } from '../core/ui.js'

export default function color(body){
    const sw=h('div',{style:'flex:1;border-radius:14px;min-height:140px'}),out=h('div',{className:'card'}),pick=h('input',{type:'color',value:state.accent,oninput:()=>draw()})
    const draw=()=>{const v=pick.value,rgb=`rgb(${[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)).join(', ')})`;sw.style.background=v;out.replaceChildren(...[v,rgb].map(c=>h('div',{className:'spec'},h('strong',{textContent:c,dir:'ltr'}),button('نسخ','Copy',()=>navigator.clipboard?.writeText(c)))))}
    body.append(pick,sw,out);draw()
  }
