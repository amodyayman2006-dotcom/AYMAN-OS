// Key-value storage on IndexedDB; falls back to localStorage only if IndexedDB cannot be opened.
let opening
const open=()=>opening||=new Promise(res=>{
  try{const r=indexedDB.open('ayman-os',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch{res(null)}
})
async function run(mode,action){
  const db=await open()
  return new Promise((res,rej)=>{const tx=db.transaction('kv',mode),req=action(tx.objectStore('kv'));tx.oncomplete=()=>res(req.result);tx.onabort=tx.onerror=()=>rej(tx.error)})
}
const legacy=key=>{try{return JSON.parse(localStorage.getItem(key))??undefined}catch{return undefined}}
export async function set(key,value){
  if(!await open())return localStorage.setItem(key,JSON.stringify(value))
  await run('readwrite',s=>s.put(value,key))
}
export async function del(key){
  localStorage.removeItem(key)
  if(await open())await run('readwrite',s=>s.delete(key))
}
export async function get(key){
  if(!await open())return legacy(key)
  const value=await run('readonly',s=>s.get(key))
  if(value!==undefined)return value
  const old=legacy(key)
  if(old!==undefined){await set(key,old);localStorage.removeItem(key)}
  return old
}
