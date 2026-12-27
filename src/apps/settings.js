import { state, save, t, h, open, desktop, erase } from '../main.js'
import { button } from '../core/ui.js'

export default function settings(body){
    const select=(label,key,opts)=>{const s=h('select',{onchange:()=>{state[key]=s.value;save();desktop();open('settings')}},...opts.map(([value,textContent])=>h('option',{value,textContent})));s.value=state[key];return h('label',{className:'row'},label,s)}
    const accent=h('input',{type:'color',value:state.accent,oninput:()=>{state.accent=accent.value;save();document.documentElement.style.setProperty('--accent',accent.value)}})
    const wall=h('input',{type:'file',hidden:true,accept:'image/png,image/jpeg,image/webp',onchange:()=>{const f=wall.files[0];if(!f||f.size>5e6)return alert(t('اختر صورة أقل من 5 ميغابايت','Choose an image under 5 MB'));const r=new FileReader();r.onload=()=>{state.wall=r.result;save();desktop();open('settings')};r.readAsDataURL(f)}})
    body.append(select(t('اللغة','Language'),'lang',[['ar','العربية'],['en','English']]),select(t('المظهر','Theme'),'theme',[['dark',t('داكن','Dark')],['light',t('فاتح','Light')]]),h('label',{className:'row'},t('لون التمييز','Accent'),accent),h('div',{className:'row'},button('اختيار خلفية من جهازك','Choose your own wallpaper',()=>wall.click()),wall),
      h('div',{className:'walls'},...[['',"wallpaper",'الغروب','Dusk'],['./wall-slate.jpg','wall-slate','الضباب','Mist'],['./wall-sand.jpg','wall-sand','الرمال','Sand']].map(([v,f,ar,en])=>h('button',{className:state.wall===v?'sel':'',onclick:()=>{state.wall=v;save();desktop();open('settings')}},h('img',{src:`./${f}.jpg`,alt:''}),t(ar,en)))),
      button('مسح كل البيانات','Erase all data',()=>{if(confirm(t('سيُحذف كل شيء. متابعة؟','Erase everything?'))){erase()}}),
      h('small',{textContent:t('الخصوصية: بياناتك تبقى في هذا المتصفح ولا تُرسل لأي خادم. قفل الشاشة ليس حماية أمنية.','Privacy: your data stays in this browser. The lock screen is not a security feature.')}))
  }
