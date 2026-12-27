import {describe,schedule} from './find14.mjs?v=23'
const num=s=>'零一二三四五六七八九'.indexOf(s)
export function budget(q){
 const s=q.replace(/两/g,'二').match(/(\d{1,3}|[一二三四五六七八九]?十[一二三四五六七八九]?|[一二三四五六七八九])分钟/)?.[1]
 if(!s)return q.includes('半小时')?30:0
 if(+s>=0)return +s
 const [a,b]=s.split('十')
 return b==null?num(a):(a?num(a):1)*10+num(b)
}
const minutes=s=>Number(s.slice(0,2))*60+Number(s.slice(3))
export const clock=n=>(n<0?'前日 ':n>=1440?'次日 ':'')+String(Math.floor((n+1440)%1440/60)).padStart(2,'0')+':'+String((n+1440)%60).padStart(2,'0')
export function moments(list,t){
 const events=[]
 for(const x of list){
  if(x.land||x.live||describe(x,t).old||x.from&&x.from>t.day)continue
  for(const [a,b] of schedule(x,t)||[]){
   const end=minutes(b),start=minutes(a)
   if(end<=t.min)continue
   events.push({x,opens:start>t.min,when:start>t.min?start:end})
  }
 }
 const seen=new Set()
 return events.sort((a,b)=>a.when-b.when).filter(e=>!seen.has(e.x.place)&&seen.add(e.x.place)).slice(0,3)
}
export function assess(x,t,first,last,stay,pad,limit){
 const walk=first+last,total=walk+stay+pad,arr=t.min+first,deadline=t.min+limit
 const spans=schedule(x,t),window=spans?.find(([a,b])=>minutes(a)<=arr&&arr+stay<=minutes(b)&&arr<minutes(b))
 const uncertain=!spans||arr>=1440
 const closed=(!uncertain&&!window)||describe(x,t).old||!!(x.from&&t.day<x.from)
 const left=limit-total
 const latest=Math.min(deadline-total,window?minutes(window[1])-stay-first:Infinity)
 const rank=closed?3:left<0?2:uncertain?1:0
 return {rank,walk,total,left,latest,arr,closed,uncertain}
}

// For a specified deadline the user can leave later, within the same service window.
export function evaluate(x,t,first,last,stay,pad,limit,byDeadline=false){
 const d=assess(x,t,first,last,stay,pad,limit)
 if(!byDeadline||d.uncertain||describe(x,t).old||x.from&&t.day<x.from||d.left<0)return d
 for(const [a,b] of [...schedule(x,t)].reverse()){
  const latest=Math.min(t.min+d.left,minutes(b)-Math.max(1,stay)-first)
  const earliest=Math.max(t.min,minutes(a)-first)
  if(latest>=earliest)return {...d,rank:0,closed:false,latest,earliest,arr:latest+first,byDeadline:true}
 }
 return d
}

