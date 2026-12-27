import test from 'node:test'
import assert from 'node:assert'
import { parseBackup } from '../src/backup.js'
const wrap=data=>JSON.stringify({app:'AYMAN OS',version:1,data})
test('restores a valid backup',()=>assert.equal(parseBackup(wrap({user:'Ayman',lang:'en'})).lang,'en'))
test('rejects a foreign file',()=>assert.throws(()=>parseBackup('{"a":1}')))
test('rejects broken JSON',()=>assert.throws(()=>parseBackup('{')))
test('blocks an external wallpaper',()=>assert.equal(parseBackup(wrap({user:'x',wall:'https://example.com/a.png'})).wall,''))
test('drops malformed files',()=>assert.equal(parseBackup(wrap({user:'x',files:[{name:1}]})).files.length,0))
