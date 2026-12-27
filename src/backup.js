// Validates a backup file: only known keys with expected shapes are restored.
const str=v=>typeof v==='string'
const list=(v,ok)=>Array.isArray(v)?v.filter(x=>x&&ok(x)):[]
export function parseBackup(text){
  const d=JSON.parse(text)
  if(d?.app!=='AYMAN OS'||d.version!==1||!d.data||!str(d.data.user))throw new Error('invalid')
  const s=d.data
  return{
    user:s.user.slice(0,60),lang:s.lang==='en'?'en':'ar',theme:s.theme==='light'?'light':'dark',
    accent:/^#[0-9a-f]{6}$/i.test(s.accent)?s.accent:'#a99579',
    wall:['','./wall-slate.jpg','./wall-sand.jpg'].includes(s.wall)||/^data:image\/(png|jpeg|webp);base64,/.test(s.wall)?s.wall:'',
    files:list(s.files,f=>str(f.name)&&str(f.data)&&Number.isFinite(f.id)&&(!f.img||f.data.startsWith('data:image/'))),
    dirs:Array.isArray(s.dirs)?list(s.dirs,str):undefined,off:list(s.off,str),
    events:list(s.events,e=>str(e.title)&&/^\d{4}-\d\d-\d\d$/.test(e.date)),
    todos:list(s.todos,x=>str(x.text)),notifs:list(s.notifs,n=>str(n.text)&&Number.isFinite(n.at)),
    sessions:Number.isFinite(s.sessions)?s.sessions:0
  }
}
