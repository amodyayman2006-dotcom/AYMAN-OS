import { state, save, t, h } from '../main.js'
import { button, download } from '../core/ui.js'

export default function editor(body,id){
    let f=state.files.find(x=>x.id===id&&!x.img)
    const name=h('input',{value:f?.name||t('ملاحظة.txt','note.txt')}),area=h('textarea',{value:f?.data||'',dir:'auto'}),status=h('small')
    const store=()=>{if(!f){f={id:Date.now()};state.files.push(f)}f.name=name.value||'note.txt';f.data=area.value;save();status.textContent=t('حُفظ','Saved')}
    name.onchange=area.oninput=store
    body.append(name,area,h('div',{className:'row'},button('حفظ','Save',store),button('تنزيل','Download',()=>download(name.value,URL.createObjectURL(new Blob([area.value])))),status))
  }
