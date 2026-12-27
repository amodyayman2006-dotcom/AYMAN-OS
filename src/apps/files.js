import { state, save, t, h, open } from '../main.js'
import { button, download } from '../core/ui.js'

export default function files(body){
    state.dirs||=['المستندات','التنزيلات','الصور'];let dir='';const grid=h('div',{className:'grid'}),side=h('nav',{className:'side'}),q=h('input',{placeholder:t('بحث','Search'),oninput:()=>draw()})
    const here=()=>dir==='trash'?'':dir
    const up=h('input',{type:'file',hidden:true,accept:'text/*,image/*,.md',onchange:()=>{const f=up.files[0];if(!f)return
      if(f.size>5e6)return alert(t('الحد 5 ميغابايت','Limit is 5 MB'))
      const r=new FileReader(),img=f.type.startsWith('image/');r.onload=()=>{state.files.push({id:Date.now(),name:f.name,data:r.result,img,dir:here()});save();draw()};img?r.readAsDataURL(f):r.readAsText(f)}})
    const view=f=>{if(!f.img)return open('editor',f.id);grid.replaceChildren(button('رجوع','Back',draw),h('img',{src:f.data,alt:f.name,style:'max-width:100%;grid-column:1/-1'}))}
    const done=()=>{save();draw()}
    const card=f=>{
      const move=h('select',{ariaLabel:t('نقل إلى','Move to'),onchange:()=>{f.dir=move.value;done()}},h('option',{textContent:t('نقل إلى','Move to'),disabled:true,selected:true}),h('option',{value:'',textContent:t('الرئيسية','Home')}),...state.dirs.map(d=>h('option',{value:d,textContent:d})))
      return h('div',{className:'file'},h('button',{className:'thumb',ariaLabel:f.name,onclick:()=>view(f)},f.img?h('img',{src:f.data,alt:''}):h('span',{textContent:f.data?.slice(0,90)||'',dir:'auto'})),h('div',{textContent:f.name}),
        h('div',{},...(dir==='trash'?[button('استعادة','Restore',()=>{f.dir='';done()}),button('حذف نهائي','Delete forever',()=>{state.files=state.files.filter(x=>x!==f);done()})]:
          [move,button('تسمية','Rename',()=>{const n=prompt(t('الاسم الجديد','New name'),f.name);if(n){f.name=n;done()}}),button('تنزيل','Save',()=>download(f.name,f.img?f.data:URL.createObjectURL(new Blob([f.data])))),button('للسلة','Trash',()=>{f.dir='trash';done()})])))}
    function draw(){
      side.replaceChildren(...[['',t('الرئيسية','Home')],...state.dirs.map(d=>[d,d]),['trash',t('سلة المحذوفات','Recycle Bin')]].map(([k,label])=>h('button',{textContent:label,className:k===dir?'sel':'',onclick:()=>{dir=k;draw()}})),
        button('+ مجلد','+ Folder',()=>{const n=prompt(t('اسم المجلد','Folder name'))?.trim();if(n&&n!=='trash'&&!state.dirs.includes(n)){state.dirs.push(n);done()}}))
      grid.replaceChildren(...state.files.filter(f=>(f.dir||'')===dir&&f.name.toLowerCase().includes(q.value.toLowerCase())).map(card))
      if(!grid.children.length)grid.append(t('لا توجد ملفات هنا','No files here'))}
    body.append(h('div',{className:'split'},side,h('div',{className:'main'},h('div',{className:'row'},button('ملف جديد','New file',()=>open('editor',0)),button('رفع','Upload',()=>up.click()),button('تحديث','Refresh',draw),q),up,grid)));draw()
  }
