import { h, erase } from '../main.js'
import { button, download } from '../core/ui.js'

export default function paint(body){
    const c=h('canvas',{width:800,height:500}),x=c.getContext('2d'),color=h('input',{type:'color',value:'#17191d'}),size=h('input',{type:'range',min:2,max:40,value:6});let erase=false,last
    const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*800/r.width,(e.clientY-r.top)*500/r.height]}
    c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);last=pos(e)}
    c.onpointermove=e=>{if(!last)return;const p=pos(e);Object.assign(x,{strokeStyle:erase?'#f4f3ef':color.value,lineWidth:size.value,lineCap:'round'});x.beginPath();x.moveTo(...last);x.lineTo(...p);x.stroke();last=p}
    c.onpointerup=c.onpointercancel=()=>last=null;x.fillStyle='#f4f3ef';x.fillRect(0,0,800,500)
    body.append(h('div',{className:'row'},color,size,button('فرشاة','Brush',()=>erase=false),button('ممحاة','Eraser',()=>erase=true),button('تصدير PNG','Export PNG',()=>download('drawing.png',c.toDataURL()))),c)
  }
