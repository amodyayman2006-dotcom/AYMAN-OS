import { t, h } from '../main.js'
import { button } from '../core/ui.js'

export default function media(body){
    let url;const stage=h('div',{className:'stage',textContent:t('اختر صورة أو أغنية أو فيديو أو ملف PDF من جهازك','Choose an image, song, video or PDF from your device')})
    const pick=h('input',{type:'file',hidden:true,accept:'image/*,audio/*,video/*,application/pdf',onchange:()=>{const f=pick.files[0];if(!f)return;URL.revokeObjectURL(url);url=URL.createObjectURL(f)
      const tag=f.type==='application/pdf'?'iframe':f.type.startsWith('video')?'video':f.type.startsWith('audio')?'audio':'img'
      stage.replaceChildren(h(tag,{src:url,controls:true,title:f.name}))}})
    body.append(button('اختيار ملف','Choose file',()=>pick.click()),pick,stage);return()=>URL.revokeObjectURL(url)
  }
