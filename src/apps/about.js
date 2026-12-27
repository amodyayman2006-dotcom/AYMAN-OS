import { t, h } from '../main.js'

export default function about(body){
    const row=(k,v)=>h('div',{className:'spec'},h('span',{textContent:k}),h('strong',{textContent:v}))
    body.append(h('div',{className:'hero'},h('img',{className:'photo',src:'./developer.jpg',alt:'Ayman Amoudi'}),h('h2',{textContent:'Ayman Amoudi'}),h('div',{textContent:'أيمن عامودي'}),h('small',{textContent:t('مطوّر AYMAN OS','Developer of AYMAN OS')})),
      h('div',{className:'card'},row(t('الإصدار','Version'),'2.1.0'),row(t('البناء','Build'),'2026.12'),row(t('البنية','Architecture'),t('بيئة تشغيل افتراضية على الويب','Web-based virtual environment')),row(t('الاتصال','Connection'),navigator.onLine?t('متصل','Online'):t('غير متصل','Offline')),row(t('التثبيت','Installation'),matchMedia('(display-mode: standalone)').matches?t('مثبّت','Installed'):t('في المتصفح','In browser'))))
  }
