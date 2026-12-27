import {cases} from './cases21.mjs'
import assert from 'node:assert/strict'
import {update} from './web/dialog21.mjs'
import {parseLocal} from './web/understand19.mjs'
import {groups,coords} from './web/data14.mjs'
import {constraints,caution} from './web/context20.mjs'
import {filterMenu} from './web/dining19.mjs'
import {reach} from './web/graph21.mjs'
let errors=[],totals={}
for(const [suite,steps,expected] of cases){
 totals[suite]=(totals[suite]||0)+1
 try{
  if(suite==='反馈'){
   const n={place:steps[0],expires:expected.ttl*60e3,detail:'暂停营业'}
   assert.ok(caution(n,[n],n.expires-1));assert.equal(caution(n,[n],n.expires),'')
   continue
  }
  let turn
  for(const s of steps)turn=update(turn?.state,s,'shahe',groups.shahe)
  const actual={...turn.state,travel:parseLocal(turn.text).travel,anchor:constraints(turn.text,'shahe',groups.shahe).anchor}
  for(const [k,v]of Object.entries(expected))assert.deepEqual(actual[k],v,k+': '+JSON.stringify(actual[k])+' != '+v)
  if(suite==='组合'||suite==='否定'||suite==='无解'){
   const menu=filterMenu(turn.meal)
   if(expected.allergy)assert.equal(menu.length,0)
   for(const w of menu)for(const [n,p]of w.offers){
    assert.ok(p<=actual.cap)
    for(const k of actual.omit)assert.ok(!n.includes(k))
   }
  }
 }catch(e){errors.push([steps,e.message.slice(0,95)])}
}
console.log(cases.length,totals,'errors',errors.length,errors.slice(0,4))
for(const c of ['shahe','west']){
 const start=coords(c,c==='shahe'?'yanxi':'j3'),end=coords(c,'library')
 const count=(kind,t)=>reach(c,start,end,kind,t).paths.reduce((s,p)=>s+p.length,0)
 console.log(c,['one','return','via'].map(k=>[5,15,30].map(n=>count(k,n))))
 assert.ok(count('one',10)>=count('return',10)&&count('return',15)>0)
 assert.ok(count('via',30)>0&&count('via',2)===0)
}
if(errors.length)process.exitCode=1
