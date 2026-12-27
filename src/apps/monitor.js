import { state, t, h, windows } from '../main.js'

export default function monitor(body){
    const card=h('div',{className:'card'}),row=(a,e,v)=>h('div',{className:'spec'},h('span',{textContent:t(a,e)}),h('strong',{textContent:v,dir:'auto'}))
    const draw=async()=>{
      const est=await navigator.storage?.estimate?.(),bat=await navigator.getBattery?.(),na=t('غير متاح','Not available'),mb=n=>(n/1048576).toFixed(1)+' MB'
      const agent=navigator.userAgent,browser=/Edg\//.test(agent)?'Edge':/Firefox\//.test(agent)?'Firefox':/Chrome\//.test(agent)?'Chrome':/Safari\//.test(agent)?'Safari':na
      card.replaceChildren(row('المتصفح','Browser',browser),row('المنصة','Platform',navigator.platform||na),row('أنوية المعالج (حسب المتصفح)','CPU cores (as reported)',navigator.hardwareConcurrency||na),
        row('الشاشة','Screen',`${screen.width} × ${screen.height}`),row('التخزين المستخدم','Storage used',est?`${mb(est.usage)} / ${mb(est.quota)}`:na),row('بيانات النظام','System data',(JSON.stringify(state).length/1024).toFixed(1)+' KB'),
        row('البطارية','Battery',bat?Math.round(bat.level*100)+'%'+(bat.charging?' ⚡':''):na),row('الشبكة','Network',navigator.onLine?t('متصل','Online'):t('غير متصل','Offline')),
        row('العمل دون إنترنت','Offline support',navigator.serviceWorker?.controller?t('مفعّل','Active'):t('غير مفعّل','Inactive')),row('النوافذ المفتوحة','Open windows',windows.size))}
    body.append(card);draw();const timer=setInterval(draw,3000);return()=>clearInterval(timer)
  }
