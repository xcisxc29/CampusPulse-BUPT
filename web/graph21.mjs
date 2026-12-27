import network from './network21.mjs'
const graphCache=new Map()
const distance=([x,y],[u,v])=>Math.hypot((x-u)*85200,(y-v)*111000)
function graph(c){
 if(graphCache.has(c))return graphCache.get(c)
 const {edges,nodes}=network[c],adj=nodes.map(()=>[])
 edges.forEach(([a,b])=>{let w=distance(nodes[a],nodes[b]);adj[a].push([b,w]);adj[b].push([a,w])})
 const paths=new Map()
 function costs(pos){
  if(paths.has(pos))return paths.get(pos)
  const pt=pos.split(',').map(Number)
  const d=nodes.map(()=>Infinity),used=new Uint8Array(nodes.length)
  let start=0
  for(let i=1;i<d.length;i++)if(distance(nodes[i],pt)<distance(nodes[start],pt))start=i
  const offset=distance(nodes[start],pt)
  d[start]=offset
  // Small campus graphs, Dijkstra cached per endpoint.
  for(let k=0;k<d.length;k++){
   let a=-1
   for(let i=0;i<d.length;i++)if(!used[i]&&(a<0||d[i]<d[a]))a=i
   if(a<0||!Number.isFinite(d[a]))break
   used[a]=1
   for(const [b,w] of adj[a])d[b]=Math.min(d[b],d[a]+w)
  }
  if(paths.size>16)paths.clear()
  const out={d,offset,pt,node:nodes[start]};paths.set(pos,out);return out
 }
 const result={costs,nodes,edges};graphCache.set(c,result);return result
}
export function reach(c,a,b,kind,minutes){
 if(!a||!network[c]||kind==='via'&&!b||minutes<=0)return {paths:[],approx:[]}
 const {costs,nodes,edges}=graph(c),x=costs(a),y=kind==='one'?null:kind==='return'?x:costs(b)
 if(x.offset>120||y?.offset>120)return {paths:[],approx:[],missing:true}
 const budget=minutes*60,allowed=[],rough=[],adj=new Map()
 for(const [i,j,approx] of edges){
  const w=distance(nodes[i],nodes[j])
  const need=Math.min(x.d[i]+w+(y?.d[j]||0),x.d[j]+w+(y?.d[i]||0))
  if(need>budget)continue
  if(approx){rough.push([nodes[i],nodes[j]]);continue}
  if(!adj.has(i))adj.set(i,new Set())
  if(!adj.has(j))adj.set(j,new Set())
  adj.get(i).add(j);adj.get(j).add(i)
 }
 // Trace each component once in each direction, few AMap objects even at 1500 edges.
 for(const [k,edges] of adj){
  if(!edges.size)continue
  let stack=[k],path=[nodes[k]]
  while(stack.length){
   const top=stack.at(-1),next=adj.get(top).values().next().value
   if(next===undefined){stack.pop();if(stack.length)path.push(nodes[stack.at(-1)]);continue}
   adj.get(top).delete(next);adj.get(next).delete(top);stack.push(next);path.push(nodes[next])
  }
  allowed.push(path)
 }
 if(allowed.length||rough.length)for(const end of new Set([x,y]))if(end&&end.offset>8)rough.push([end.pt,end.node])
 return {paths:allowed,approx:rough}
}

export function roadCost(c,a,b){
 if(!network[c]||!a||!b)return null
 if(a===b)return 0
 const g=graph(c),x=g.costs(a)
 if(x.offset>120)return null
 const pt=b.split(',').map(Number)
 let best=Infinity,index=-1
 g.nodes.forEach((n,i)=>{const m=distance(pt,n);if(m<best){best=m;index=i}})
 if(best>120||index<0)return null
 return Math.round(x.offset===0&&best===0?x.d[index]:Math.max(distance(x.pt,pt),x.d[index]+best))
}
export function metric(c){
 const cache=new Map()
 return (a,b)=>{
  if(!a||!b)return null
  const key=a+'|'+b
  if(!cache.has(key))cache.set(key,roadCost(c,a,b))
  return cache.get(key)
 }
}
