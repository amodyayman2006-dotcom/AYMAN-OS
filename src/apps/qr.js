import { t, h } from '../main.js'
import { button, download } from '../core/ui.js'
import QRCode from 'qrcode'

export default function qr(body){
    const canvas=h('canvas',{style:'width:260px;align-self:center;flex:none'}),text=h('input',{value:'AYMAN OS',dir:'auto',maxLength:500,ariaLabel:t('النص أو الرابط','Text or link'),oninput:()=>draw()})
    const draw=()=>QRCode.toCanvas(canvas,text.value||' ',{width:520,margin:2},()=>Object.assign(canvas.style,{width:'240px',height:'240px'}))
    body.append(text,canvas,button('تنزيل PNG','Download PNG',()=>download('qr.png',canvas.toDataURL())));draw()
  }
