import { names } from './names.js'
import { state, save, t, h, open, close, desktop, windows } from '../main.js'
import { button } from '../core/ui.js'
import { apps } from './index.js'

export default function store(body){
    const info={todo:['قائمة مهام محفوظة','A saved to-do list'],focus:['مؤقت بومودورو للدراسة','Pomodoro study timer'],color:['اختيار الألوان ونسخ أكوادها','Pick colors and copy codes']}
    const draw=()=>body.replaceChildren(...Object.keys(apps).filter(id=>!['store','settings','about','files','security'].includes(id)).map(id=>{const off=(state.off||[]).includes(id)
      return h('div',{className:'spec'},h('div',{},h('strong',{textContent:t(...names[id])}),h('div',{textContent:info[id]?t(...info[id]):t('تطبيق مدمج','Built-in app')})),
        button(off?'تثبيت':'إزالة',off?'Install':'Remove',()=>{state.off=off?state.off.filter(x=>x!==id):[...(state.off||[]),id];if(!off&&windows.has(id))close(id);save();desktop();open('store')}))}))
    draw()
  }
