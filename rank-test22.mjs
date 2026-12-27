import network from './web/network21.mjs'
import {order22} from './web/rank22.mjs'
import {roadCost} from './web/graph21.mjs'
import assert from 'node:assert/strict'
for(const campus of ['shahe','west']){
 const {nodes}=network[campus],a=nodes[0],source=a.join(',')
 const points=nodes.map(p=>({p:p.join(','),d:Math.round(Math.hypot((a[0]-p[0])*85200,(a[1]-p[1])*111000)),road:roadCost(campus,source,p.join(',')),windows:[['00:00','23:59']]})).filter(x=>Number.isFinite(x.road))
 const x=points.find(x=>points.some(y=>x.d+10<y.d&&x.road>y.road+65))
 assert(x)
 const y=points.find(y=>x.d+10<y.d&&x.road>y.road+65)
 const top=order22([x,y],{campus,source,point:r=>r.p,t:{day:'2026-12-27',min:720},pop:()=>null,warning:()=>false,req:{near:true}})[0]
 console.log(campus,[x.d,x.road],[y.d,y.road],top.metres22)
 assert.equal(top.p,y.p)
}
