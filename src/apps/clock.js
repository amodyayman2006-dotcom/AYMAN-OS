import { state, t, h, notify } from '../main.js'
import { button } from '../core/ui.js'

export default function clock(body){
    const face=h('div',{className:'big'}),min=h('input',{type:'number',min:1,value:25,ariaLabel:t('الدقائق','Minutes')});let start=0,end=0
    const tick=setInterval(()=>{const now=Date.now();if(end&&now>=end){end=0;notify(t('انتهى المؤقت','Timer finished'))}
      face.textContent=start||end?new Date(end?end-now+999:now-start).toISOString().slice(11,19):new Date().toLocaleTimeString(state.lang)},200)
    body.append(face,h('div',{className:'row'},button('ساعة التوقيت','Stopwatch',()=>{end=0;start=Date.now()}),min,button('بدء المؤقت','Start timer',()=>{start=0;end=Date.now()+Math.max(1,+min.value)*60000}),button('إيقاف','Stop',()=>start=end=0)),
      ...['Asia/Amman','Europe/London','America/New_York','Asia/Tokyo'].map(z=>h('div',{className:'row'},z.split('/')[1].replace('_',' ')+': '+new Date().toLocaleTimeString(state.lang,{timeZone:z,hour:'2-digit',minute:'2-digit'}))))
    return()=>clearInterval(tick)
  }
