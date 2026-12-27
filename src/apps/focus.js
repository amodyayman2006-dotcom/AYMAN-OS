import { state, save, t, h, notify } from '../main.js'
import { button } from '../core/ui.js'

export default function focus(body){
    const face=h('div',{className:'big',style:'text-align:center;font-size:84px',textContent:'25:00'}),count=h('div',{style:'text-align:center'});let end=0
    const stats=()=>count.textContent=t('جلسات مكتملة: ','Completed sessions: ')+(state.sessions||0)
    const timer=setInterval(()=>{if(!end)return;const left=Math.max(0,Math.ceil((end-Date.now())/1000));face.textContent=`${String(left/60|0).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;if(!left){end=0;state.sessions=(state.sessions||0)+1;save();stats();notify(t('انتهت جلسة التركيز','Focus session done'))}},250)
    body.append(face,button('ابدأ 25 دقيقة','Start 25 minutes',()=>end=Date.now()+1500000),button('إيقاف','Stop',()=>{end=0;face.textContent='25:00'}),count);stats();return()=>clearInterval(timer)
  }
