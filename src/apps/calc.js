import { t, h } from '../main.js'
import { button } from '../core/ui.js'
import { calculate } from '../core/calc.js'

export default function calc(body){
    const out=h('input',{dir:'ltr',ariaLabel:t('العملية','Expression'),onkeydown:e=>e.key==='Enter'&&(out.value=(calculate(out.value)??t('خطأ','Error')))})
    out.className='display';const pad=h('div',{dir:'ltr',className:'pad'},...'sqrt( sin( cos( log( ( ) ^ C 7 8 9 / 4 5 6 * 1 2 3 - 0 . = +'.split(' ').map(k=>h('button',{textContent:k,className:'/*-+='.includes(k)?'op':/[0-9.]/.test(k)?'num':'',onclick:()=>out.value=k==='C'?'':k==='='?(calculate(out.value)??t('خطأ','Error')):out.value+k})))
    body.append(out,pad)
  }
