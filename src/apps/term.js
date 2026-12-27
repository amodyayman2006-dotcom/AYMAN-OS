import { state, save, h, open, close, windows } from '../main.js'
import { calculate } from '../core/calc.js'
import { apps } from './index.js'

export default function term(body){
    const log=h('div',{className:'term'}),inp=h('input',{ariaLabel:'command',spellcheck:false,autocapitalize:'off'}),hist=[];let at=0
    const print=(text,c='')=>{log.append(h('div',{textContent:text,className:c,dir:'ltr'}));log.scrollTop=log.scrollHeight}
    const find=n=>state.files.find(f=>f.name===n&&f.dir!=='trash')
    const need=n=>{const f=find(n);if(!f)throw `${n||'?'}: No such file`;return f}
    const write=(n,data)=>{if(!n)throw 'usage: <command> <file>';const f=find(n);f?f.data=data:state.files.push({id:Date.now()+Math.random(),name:n,data});save()}
    const rand=n=>[...crypto.getRandomValues(new Uint32Array(n))]
    const born=performance.now()
    const cmd={
      help:['list commands',()=>Object.entries(cmd).map(([k,v])=>k.padEnd(11)+v[0]).join('\n')+'\nclear      clear screen\nTab completes, arrows recall history'],
      ls:['list files',()=>state.files.filter(f=>f.dir!=='trash').map(f=>f.name).join('   ')||'(empty)'],
      cat:['read a file',n=>need(n).data],
      touch:['create a file',n=>{if(!find(n))write(n,'')}],
      write:['write <file> <text>',v=>{const [n,...x]=v.split(' ');write(n,x.join(' '))}],
      rm:['delete a file',n=>{const f=need(n);state.files=state.files.filter(x=>x!==f);save()}],
      mv:['rename a file',v=>{const [o,n]=v.split(' ');if(!n||find(n))throw 'mv: invalid target';need(o).name=n;save()}],
      cp:['copy a file',v=>{const [o,n]=v.split(' ');write(n,need(o).data)}],
      grep:['grep <text> <file>',v=>{const [q,n]=v.split(' ');return need(n).data.split('\n').filter(l=>l.includes(q)).join('\n')}],
      wc:['count lines, words, chars',n=>{const d=need(n).data;return `${d.split('\n').length} ${d.split(/\s+/).filter(Boolean).length} ${d.length}`}],
      echo:['print text',v=>v],
      sha256sum:['SHA-256 of text',async v=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)))].map(b=>b.toString(16).padStart(2,'0')).join('')],
      base64:['encode text',v=>btoa(String.fromCharCode(...new TextEncoder().encode(v)))],
      unbase64:['decode text',v=>new TextDecoder().decode(Uint8Array.from(atob(v),c=>c.charCodeAt(0)))],
      rot13:['ROT13 cipher',v=>v.replace(/[a-z]/gi,c=>String.fromCharCode((c<='Z'?90:122)>=(c=c.charCodeAt(0)+13)?c:c-26))],
      passgen:['random password',v=>rand(Math.min(64,+v||16)).map(n=>'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%&*'[n%63]).join('')],
      calc:['calculator',v=>calculate(v)??'calc: invalid expression'],
      neofetch:['system summary',()=>`      /\\        ${state.user}@ayman-os\n     /  \\       OS: AYMAN OS 2.2 (web)\n    / /\\ \\      Uptime: ${Math.round((performance.now()-born)/1000)}s in this window\n   / ____ \\     Apps: ${Object.keys(apps).length}\n  /_/    \\_\\    Screen: ${innerWidth}x${innerHeight}\n                Files: ${state.files.length}`],
      ps:['running processes',()=>[...windows.keys()].map((id,i)=>`${100+i}  ${id}`).join('\n')],
      kill:['close a process: kill <name>',v=>{if(!windows.has(v))throw 'kill: no such process';close(v)}],
      whoami:['current user',()=>state.user],date:['date and time',()=>new Date().toString()],
      uname:['system name',()=>'AYMAN-OS web'],history:['past commands',()=>hist.join('\n')],
      apps:['list apps',()=>Object.keys(apps).join('  ')],
      open:['open an app',v=>{if(!Object.hasOwn(apps,v))throw 'open: no such app';open(v)}],
      search:['search in the browser',v=>open('browser',v)]
    }
    const prompt=()=>`┌──(${state.user}㉿ayman-os)-[~]\n└─$ `
    inp.onkeydown=async e=>{
      if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();at=Math.max(0,Math.min(hist.length,at+(e.key==='ArrowUp'?-1:1)));inp.value=hist[at]||'';return}
      if(e.key==='Tab'){e.preventDefault();const p=inp.value.split(' '),last=p.pop(),hit=(p.length?state.files.map(f=>f.name):Object.keys(cmd)).find(x=>x.startsWith(last));if(hit)inp.value=[...p,hit].join(' ');return}
      if(e.key!=='Enter')return
      const line=inp.value.trim();inp.value='';if(!line)return;hist.push(line);at=hist.length
      const [c,...rest]=line.split(' ');if(c==='clear')return log.replaceChildren()
      print(prompt()+line,'ps')
      try{if(!Object.hasOwn(cmd,c))throw `${c}: command not found`;const out=await cmd[c][1](rest.join(' '));if(out)print(out)}catch(err){print(String(err.message||err),'err')}
    }
    print('AYMAN OS terminal. Type help or neofetch.');body.dir='ltr';body.append(log,h('div',{className:'row cli'},h('b',{textContent:'$'}),inp));setTimeout(()=>inp.focus())
  }
