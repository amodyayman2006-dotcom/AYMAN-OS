import { state, t, h } from '../main.js'
import { button } from '../core/ui.js'

export default function browser(body,query){
    const q=h('input',{placeholder:t('ابحث في Google أو اكتب رابطاً','Search Google or enter a URL'),value:query||''}),view=h('div',{className:'web'}),out=h('a',{target:'_blank',rel:'noopener',className:'out',textContent:t('فتح في تبويب','Open in tab')})
    const show=url=>{out.href=url;out.hidden=false;view.replaceChildren(h('iframe',{src:url,title:t('صفحة الويب','Web page'),sandbox:'allow-scripts allow-forms allow-same-origin allow-popups',referrerPolicy:'no-referrer'}))}
    const home=()=>{q.value='';out.hidden=true;view.replaceChildren(h('div',{className:'start'},h('img',{src:'./icon.svg',alt:'',width:80}),h('h2',{textContent:t('بحث AYMAN','AYMAN Search')})))}
    const go=()=>{const v=q.value.trim();if(!v)return home()
      const isUrl=/^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(v)
      show(isUrl?(v.startsWith('http')?v:'https://'+v):'https://www.google.com/search?igu=1&hl='+state.lang+'&q='+encodeURIComponent(v))}
    q.onkeydown=e=>e.key==='Enter'&&go()
    body.append(h('div',{className:'row url'},button('الرئيسية','Home',home),q,button('بحث','Search',go),out),view);query?go():home()
  }
