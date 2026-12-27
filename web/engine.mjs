import {names} from './places.mjs'
import {model as m,catalog} from './model.mjs'
export const title={dine:'用餐',study:'自习',parcel:'取快递',latest:'最晚出发',queue:'排队调整',other:'其他'}
export const hm=n=>String(Math.floor(n/60)%24).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
export const mins=t=>Number(t.split(':')[0])*60+Number(t.split(':')[1])
export function classify(text){
 const f=new Map()
 for(let i=0;i<text.length;i++)for(let n=1;n<=3&&n+i<=text.length;n++){
  const id=m.vocab[text.slice(i,i+n)]
  if(Number.isInteger(id))f.set(id,(f.get(id)||0)+m.idf[id])
 }
 const norm=Math.hypot(...f.values())||1
 const v=m.w.map((row,k)=>Math.exp([...f].reduce((s,[j,x])=>s+x*row[j]/norm,m.bias[k])))
 const top=Math.max(...v)
 return {intent:m.classes[v.indexOf(top)],confidence:top/v.reduce((s,x)=>s+x,0)}
}
export function defaults(c='west',now=720){
 return {campus:c,start:now,end:now+45,reserve:5,queue:0,tasks:[],origin:'library',dest:'library',latest:false,flex:false,day:0}
}
const han=s=>s.includes('十')?(s.split('十')[0]?han(s.split('十')[0]):1)*10+(s.split('十')[1]?han(s.split('十')[1]):0):Number([...s].map(t=>'零一二三四五六七八九'.indexOf(t==='两'?'二':t==='〇'?'零':t)).join(''))
export function parse(text,prior,now=720,c='west'){
 const q=text.replace(/(到|去|回|从)沙河校区/g,'$1').replace(/(到|去|回|从)西土城校区/g,'$1').replace(/\s+/g,'').replace(/(吃完饭|吃饭)(?:还想|还要|后|接着)/g,'$1再').replace(/还想|还要去/g,'再').replace(/(\d+)个半小时/g,(_,n)=>+n*60+30+'分钟').replace(/研究生宿舍楼?|研究生公寓/g,'雁西园').replace(/教([1234])楼/g,(_,n)=>'教'+' 一二三四'[n]+'楼').replace(/([零〇一二两三四五六七八九十]+)(?=个?半?小时|点|分|刻)/g,han).replace(/(\d+)个?半小时/g,(_,n)=>+n*60+30+'分钟').replace(/半小时/g,'30分钟').replace(/(\d+)个?小时/g,(_,n)=>+n*60+'分钟').replace(/：/g,':')
 const p=structuredClone(prior||defaults(c,now)),notes=[],signals=[]
 let issue=''
 if(c==='west'?text.includes('沙河'):/西土城|海淀校区/.test(text))issue='请切换到目标校区，暂不规划跨校区步行。'
 if(/后天|下周/.test(q))issue='目前支持今天与明天，请换一个日期。'
 if(/明天|明晚/.test(q))p.day=1
 if(/今天|今晚/.test(q))p.day=0
 let timed=false,changed=false
 const budget=q.match(/(?:还有|有|剩下|只有|仅剩|总共|预算|空闲|再过|剩|只有这|^)\s*(\d+)分钟/)||q.match(/(\d+)分钟(?:之后|后|内)/)
 if(budget){p.start=now;p.end=now+Number(budget[1]);timed=true}
 const clocks=[...q.matchAll(/(早上|上午|中午|下午|晚上|今晚|明晚)?\s*(\d{1,2})(?:点(半|\d{1,2}分?)?|:(\d{1,2}))/g)]
 for(const [i,t] of clocks.entries()){
  let h=+t[2],mi=t[3]==='半'?30:parseInt(t[3]||t[4]||'0')
  if(/下午|晚上|今晚|明晚/.test(t[1]||clocks[0][1])&&h<12)h+=12
  if(mi>59||h>23){issue='请核对时间，使用 24 小时制，例如 13:30。';continue}
  const after=q.slice(t.index+t[0].length)
  const start=/^(出发|开始|从)/.test(after)||clocks.length>1&&!i||budget&&!/^(前|之前|上课|有课)/.test(after)
  if(start){const len=p.end-p.start;p.start=h*60+mi;p.end=p.start+len}
  else{p.end=h*60+mi;if(p.day===1&&clocks.length===1)p.start=0}
  timed=true
 }
 const reserve=q.match(/(?:提前|预留|缓冲|留出|留)\s*(\d+)分钟/)
 if(reserve){p.reserve=+reserve[1];changed=true}
 const queue=q.match(/(?:排队|排了|排|等位|等餐|等|耽搁)(?:需要|要|了|等|得|大约|大概|还要|时间为|改成|改为|多了|增加|多排)?\s*(\d+)分钟/)
 if(queue){p.queue=(/再多|多等|多排|多了|增加/.test(q)?p.queue:0)+Number(queue[1]);changed=true}
 if(/不排队|不用等|取消排队/.test(q)){p.queue=0;changed=true}
 if(/再多(?:排)?(\d+)分钟/.test(q)&&!queue){p.queue+=Number(RegExp.$1);changed=true}
 if(/最晚|最迟|倒推|几点.*走|何时出发/.test(q))p.latest=true
 if(/现在出发/.test(q)){p.latest=false;p.start=now}
 if(/顺序不限|自动排序|怎么顺路|顺路|哪个先|比较顺序/.test(q)){p.flex=true;changed=true}
 if(/先.+再/.test(q))p.flex=false
 const labels=Object.entries(names[c]).sort((a,b)=>b[1].length-a[1].length)
 const alias=labels.map(x=>x[1]).join('|')+'|图书馆|食堂|学生食堂|风味食堂|学苑餐厅|教学楼|教室|驿站|快递站|南门|宿舍'
 const key=s=>labels.find(x=>x[1]===s)?.[0]||(s==='图书馆'?'library':s==='学苑餐厅'?'academy':/食堂/.test(s)?'food':/驿站|快递/.test(s)?'parcel':s==='南门'?'gate':s==='宿舍'?'unknown':'teaching')
 const origin=q.match(new RegExp('(?:从|现在在|我在|人在|^在)('+alias+')'))||q.match(new RegExp('^('+alias+')出发'))
 if(origin&&(!q.startsWith(origin[1])||q.includes('出发'))){p.origin=key(origin[1]);changed=true}
 const target=q.replace(origin?.[0]||'','').match(new RegExp('(?:回到|返回|赶到|到达|终点改为|终点是|回|去|到|在(?=.+有课))('+alias+'|起点)(?:上课|有课|集合|$|[，,。]|之前|前)'))
 if(target&&!(/取快递/.test(q)&&/快递站|驿站/.test(target[1]))){p.dest=target[1]==='起点'?p.origin:key(target[1]);changed=true}
 else if(/上课|有课|赶课/.test(q)){p.dest=labels.find(([id,n])=>q.includes(n+'上课')||q.includes(n+'有课'))?.[0]||'teaching';changed=true}
 else if(/回来|往返|回到原地/.test(q))p.dest=p.origin
 if(/自由离开|不用回|不返回/.test(q))p.dest=''
 if(/宿舍|寝室|健身房|游泳馆/.test(q)||c==='west'&&/雁西园|雁南园|雁北园|智慧教学楼/.test(q)||c==='shahe'&&/教[一二三四]楼|学苑风味/.test(q))issue='该地点暂未收录，请换成下方已核位的公共建筑。'
 let body=q.replace(origin?.[0]||'','').replace(target?.[0]||'','').replace(/(?:排队|等餐|等位|等|提前|预留|缓冲|留出)\D{0,3}\d+分钟/g,'').replace(/(?:还有|只有|预算|总共|再过)\d+分钟/g,'')
 const found=[]
 for(const part of body.split(/[,，。；、]|然后|接着|之后|再|顺便|先|并且|以及|和/).filter(Boolean)){
  const pred=classify(part.replace(/[0-9:]+(?:分钟)?/g,''))
  if(pred.confidence>.43)signals.push(title[pred.intent])
  let intent=pred.confidence>=.55?pred.intent:'other'
  if(/吃|用餐|打饭|午餐|早餐|晚餐|干饭/.test(part))intent='dine'
  else if(/自习|学习|复习|作业|看书/.test(part))intent='study'
  else if(/快递|取件|包裹/.test(part))intent='parcel'
  if(intent==='latest')p.latest=true
  if(!['study','dine','parcel'].includes(intent)||/不排队|不用排队/.test(part)&&!part.includes('吃'))continue
  if(/不吃|取消|不要|不去|不想|不用/.test(part)){p.tasks=p.tasks.filter(x=>x.id!==intent);changed=true;continue}
  const time=part.replace(/\d+分钟(?:之?后|之?内)/g,'').match(/(\d+)分钟/)
  const old=p.tasks.find(x=>x.id===intent)
  if(!found.some(x=>x.id===intent))found.push({id:intent,duration:time?+time[1]:old?.duration||({dine:25,study:30,parcel:5})[intent]})
 }
 if(found.length){
  if(!prior||/换成|改成只|重新规划|只想|只要|只去/.test(q)||found.length>1)p.tasks=found
  else for(const task of found){
   const i=p.tasks.findIndex(x=>x.id===task.id)
   if(i>=0)p.tasks[i]=task
   else if(/先/.test(q))p.tasks.unshift(task)
   else p.tasks.push(task)
  }
 }
 if(prior&&/用餐|吃饭/.test(q)&&/缩短|减少|增加/.test(q)&&!queue){
  const delta=q.match(/(?:缩短|减少|增加)(\d+)分钟/)
  const meal=p.tasks.find(t=>t.id==='dine')
  if(meal&&delta)meal.duration=(prior.tasks.find(t=>t.id==='dine')?.duration||25)+(/增加/.test(q)?1:-1)*Number(delta[1])
 }
 if(/换成学苑|去学苑|在学苑|学苑风味餐厅吃/.test(q)&&c==='west'){p.restaurant='academy';changed=true}
 if(/换成学生食堂|在学生食堂吃/.test(q)){p.restaurant='food';changed=true}
 if(/不限食堂|比较食堂/.test(q)){p.restaurant='';changed=true}
 if(p.origin==='unknown'||p.dest==='unknown')issue='请选择具体的校内公共建筑。'
 if(!prior&&!timed){if(p.latest)issue='需要在几点前到达？请补充截止时间，例如“下午两点前到”。';else notes.push('未指定截止时间，暂按 45 分钟，可修改。')}
 if(!p.tasks.length)issue=issue||'想安排什么？可以说“吃饭 25 分钟”或“自习半小时”。'
 if(prior&&!changed&&!timed&&!found.length&&!/最晚|最迟|几点|何时|现在出发/.test(q))issue=issue||'没有识别到调整内容，请说明要改的是排队、用餐、截止时间还是终点。'
 if(p.end<=p.start&&p.day===0)issue=issue||'截止时间已经过去。请指定更晚的时间，或说“明天”再试。'
 return {p,issue,notes,signals:[...new Set(signals)]}
}

export const group=(c,k)=>c==='shahe'?({food:'shahe_flavor',library:'shahe_library',south:'shahe_breakfast'})[k]||k:({food:'student_canteen'})[k]||k
export function choices(p,points){
 const variants=[]
 const orders=[p.tasks]
 if(p.flex&&p.tasks.length>1){
  if(p.tasks.length===2)orders.push([...p.tasks].reverse())
  else for(const order of [[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])orders.push(order.map(i=>p.tasks[i]))
 }
 for(const order of orders){
  const visit=(i,legs)=>{
   if(i===order.length){variants.push(p.dest?[...legs,{id:'end',at:p.dest,duration:0}]:legs);return}
   const t=order[i]
   const list=t.id==='dine'?['food','academy','south','breakfast']:t.id==='study'?['library']:['parcel']
   for(const at of list)if(points[at]&&(!p.restaurant||t.id!=='dine'||p.restaurant===at))visit(i+1,[...legs,{...t,at}])
  }
  visit(0,[])
 }
 return variants
}
export const legKey=(a,b)=>a+'>'+b
export function check(p){
 if(!p.tasks.length||p.tasks.some(t=>!Number.isInteger(t.duration)||t.duration<1||t.duration>240))return '任务时长应为 1–240 分钟。'
 if(![p.end,p.start,p.reserve,p.queue].every(Number.isInteger)||p.end<=p.start||p.end>1439||p.start<0)return '请确认同一天内的开始与截止时间。跨午夜请另选日期。'
 if(p.queue<0||p.queue>90||p.reserve<0||p.reserve>120)return '排队可设 0–90 分钟，预留可设 0–120 分钟。'
 return ''
}
// For one fixed route, each earlier departure may wait for opening. Feasibility is monotonic.
export function solve(p,options,walks){
 const good=[],bad=[]
 for(const legs of options){
  let from=p.origin,total=0
  const path=legs.map(t=>{
   const r=from===t.at?{min:t.id==='end'?0:3,inside:true}:walks[legKey(from,t.at)]
   const rows=catalog[p.campus].filter(x=>x.group===group(p.campus,t.at)&&x.intent===t.id)
   const windows=rows.flatMap(x=>x.windows.map(([a,b])=>[mins(a),mins(b),x]))
   const leg={...t,r,from,windows};from=t.at;total+=r?.min||0;return leg
  })
  if(path.some(x=>!x.r)){bad.push('部分路线未获得高德用时，已跳过。');continue}
  const run=(start,queue=p.queue,cut=0)=>{
   let time=start,steps=[]
   for(const t of path){
    const arrive=time+t.r.min,duration=t.duration-(t.id==='dine'?cut:0)
    const wait=t.id==='dine'?queue:0
    let begin=arrive+wait,place
    if(['study','dine'].includes(t.id)){
     let best=Infinity
     for(const [lo,hi,row] of t.windows){
      const b=Math.max(lo,arrive)+wait
      if(b+duration<=hi&&b<best){best=b;place=row}
     }
     if(!place)return null
     begin=best
    }
    time=begin+duration
    steps.push({...t,place,arrive,begin,finish:time})
   }
   return {steps,finish:time,slack:p.end-p.reserve-time,total,start}
  }
  const ok=r=>r&&r.slack>=0
  const max=(lo,hi,pred)=>{while(lo<hi){let m=Math.ceil((lo+hi)/2);if(pred(m))lo=m;else hi=m-1}return lo}
  const base=run(p.start)
  const limit=p.tasks.some(x=>x.id==='dine')?max(-1,90,n=>ok(run(p.start,n))):null
  if(!ok(base)){
   let tip='',meal=p.tasks.find(t=>t.id==='dine')
   if(limit>=0&&limit!=null)tip='排队减至 '+limit+' 分钟'
   if(meal)for(let i=1;i<=meal.duration-5;i++){
    const short=run(p.start,p.queue,i)
    if(ok(short)){tip+=(tip?'，或':'')+'用餐缩至 '+(meal.duration-i)+' 分钟，预计 '+hm(short.finish)+' 完成';break}
   }
   bad.push({path,limit,tip,base,reason:base?'距预留目标差 '+(-base.slack)+' 分钟':'没有足够的连续开放时段'});continue
  }
  const latest=max(p.start,p.end-p.reserve,n=>ok(run(n)))
  good.push({...run(p.latest?latest:p.start),latest,limit,base})
 }
 good.sort((a,b)=>b.latest-a.latest||a.total-b.total||a.finish-b.finish)
 return {good,bad}
}

// Compare the public POI with AMap's snapped walking-network endpoint.
// Never turn this straight-line offset into a made-up walking duration.
export function offsets(route){
 const meters=(x,y)=>{
  if(!x||!y)return null
  const [a,b]=x.split(',').map(Number),[c,d]=y.split(',').map(Number)
  const dist=Math.round(111195*Math.hypot((a-c)*Math.cos((b+d)*Math.PI/360),b-d))
  return Number.isFinite(dist)?dist:null
 }
 return [meters(route.origin,route.line?.[0]),meters(route.destination,route.line?.at(-1))]
}
