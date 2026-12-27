// Safe expression parser (no eval). Returns null on invalid input.
export function calculate(src){
  const s=src.replace(/\s/g,'');let i=0
  const eat=c=>s[i]===c&&++i
  const atom=()=>{if(eat('-'))return -atom();if(eat('(')){const v=sum();if(!eat(')'))throw 0;return v}
    const f=/^(sqrt|sin|cos|log)/.exec(s.slice(i));if(f){i+=f[0].length;return Math[f[0]==='log'?'log10':f[0]](atom())}
    const n=/^\d+(\.\d+)?/.exec(s.slice(i));if(!n)throw 0;i+=n[0].length;return +n[0]}
  const pow=()=>{const v=atom();return eat('^')?v**pow():v}
  const mul=()=>{let v=pow();for(;;){if(eat('*'))v*=pow();else if(eat('/'))v/=pow();else return v}}
  const sum=()=>{let v=mul();for(;;){if(eat('+'))v+=mul();else if(eat('-'))v-=mul();else return v}}
  try{const v=sum();return i===s.length&&Number.isFinite(v)?String(+v.toPrecision(12)):null}catch{return null}
}
