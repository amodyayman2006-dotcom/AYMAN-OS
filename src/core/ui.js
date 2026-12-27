import { t,h } from '../main.js'
export const button=(ar,en,fn)=>h('button',{textContent:t(ar,en),onclick:fn})
export const download=(name,url)=>h('a',{href:url,download:name}).click()
