import test from 'node:test'
import assert from 'node:assert'
import { calculate } from '../src/core/calc.js'
test('operator precedence',()=>assert.equal(calculate('2+3*4'),'14'))
test('functions',()=>assert.equal(calculate('sqrt(16)+2^3'),'12'))
test('rejects code',()=>assert.equal(calculate('alert(1)'),null))
test('division by zero',()=>assert.equal(calculate('1/0'),null))
