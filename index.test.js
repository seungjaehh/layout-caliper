import test from 'node:test'
import assert from 'node:assert/strict'
import {evaluate} from './index.js'
import {measure} from './index.js'
const run=(x,width=40,height=40)=>evaluate({viewport:320,minSide:40,boxes:[{x,width,height}]})
test('edge',()=>assert.ok(run(280).pass))
test('left',()=>assert.equal(run(-3).issues[0].left,3))
test('right',()=>assert.equal(run(280.5).issues[0].right,0.5))
test('height',()=>assert.equal(run(0,40,20).issues[0].shortfall,20))
test('invalid',()=>{assert.throws(()=>run('1'));assert.throws(()=>run(1,-1))})
test('no text',()=>assert.deepEqual(measure([{getBoundingClientRect:()=>({x:0,width:40,height:40,text:'hidden'})}],320,40),{pass:true,checked:1,issues:[]}))
