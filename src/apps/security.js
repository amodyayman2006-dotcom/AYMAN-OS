import { state, save, t, h, replaceData } from '../main.js'
import { button, download } from '../core/ui.js'
import { parseBackup } from '../backup.js'

export default function security(body){
    const status=h('div',{role:'status'})
    const file=h('input',{type:'file',hidden:true,accept:'.json,application/json',onchange:async()=>{const f=file.files[0];file.value='';if(!f)return
      try{if(f.size>50e6)throw 0;const data=parseBackup(await f.text());if(!confirm(t('استبدال البيانات الحالية بالنسخة؟','Replace current data with this backup?')))return
        await replaceData(data)}catch{status.textContent=t('الملف ليس نسخة احتياطية صالحة','This is not a valid backup file')}}})
    body.append(h('div',{className:'card'},h('p',{textContent:t('بياناتك محفوظة في هذا المتصفح فقط. الأدوات هنا لا تحتاج خادماً.','Your data stays in this browser. No server is used by these tools.')}),h('p',{textContent:t('تنبيه: البحث في المتصفح يرسل كلمات البحث إلى Google، وقفل الشاشة ليس حماية أمنية.','Note: browser searches are sent to Google, and the lock screen is not real security.')})),
      button('تصدير نسخة احتياطية','Export backup',()=>{download('ayman-os-backup.json',URL.createObjectURL(new Blob([JSON.stringify({app:'AYMAN OS',version:1,data:state})],{type:'application/json'})));status.textContent=t('تم تصدير النسخة','Backup exported')}),
      button('استعادة نسخة','Restore backup',()=>file.click()),button('تفريغ سلة المحذوفات','Empty Recycle Bin',()=>{if(confirm(t('حذف نهائي؟','Delete permanently?'))){state.files=state.files.filter(f=>f.dir!=='trash');save();status.textContent=t('أُفرغت السلة','Bin emptied')}}),file,status)
  }
