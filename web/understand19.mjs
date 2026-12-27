import {budget} from './decision17.mjs?v=23'
import {timing,intent} from './intent18.mjs?v=23'
import {schedule,describe} from './find14.mjs?v=23'
import {mealRequest} from './dining19.mjs?v=23'
const dictionary=[
 ['快递',/快递|包裹|取件|驿站/],['咖啡',/咖啡|拿铁|美式/],['奶茶',/奶茶|蜜雪/],['打印',/打印|复印|装订/],['水果',/水果/],['饮料',/饮品|饮料|喝点|解渴|瓶装水/],['超市',/超市|便利店/],['面包',/面包|烘焙/],['早餐',/早餐|早饭/],['煎饼',/煎饼/],['自习',/自习|看书|学习|复习/],['吃饭',/吃饭|午餐|午饭|晚餐|晚饭|用餐/]
]
export function parseLocal(text){
 const q=text.replace(/\s+/g,'')
 const excludes=[]
 const caffeine=/无咖啡因|不含咖啡因|不喝咖啡因|不能.*咖啡因|不要咖啡因/.test(q)
 if(caffeine)excludes.push('咖啡','奶茶')
 for(const [name,re] of dictionary)if(new RegExp('(?:不要推荐|别推荐|不想去|不要|别去|不喝|不想喝|不想吃|不吃|排除|除了|不去|不买|不要去)(?:买|喝|吃)?(?:'+re.source+')').test(q))excludes.push(name)
 const tasks=dictionary.filter(([k,re])=>re.test(q)&&!excludes.includes(k)).sort((a,b)=>q.search(a[1])-q.search(b[1])).map(x=>x[0])
 if(!tasks.length&&excludes.includes('咖啡'))tasks.push('饮料')
 const size=budget(q),meal=mealRequest(q)
 const outside=/校外|学校周边|校门外|出校/.test(q)
 const topic=/打印|复印|图文/.test(q)?'打印':/地铁/.test(q)?'地铁':/药/.test(q)?'药店':/公园/.test(q)?'公园':/购物|超市/.test(q)?'购物':/咖啡/.test(q)&&!excludes.includes('咖啡')?'咖啡':/奶茶/.test(q)?'奶茶':/水果/.test(q)?'水果':/美食|吃饭|餐厅|火锅/.test(q)?'美食':'全部'
 const back=/(?:从|在|^)(雁[西南北]园|学[一二三四五六七八九十]+公寓|宿舍).*回到?(?:宿舍|寝室|公寓)/.test(q)||/(?:从|在)(图书馆|公教楼|公共教学楼|雁[西南北]园|教学楼).*回到?\1/.test(q)||/往返|来回|返回原地|回到原地|回到起点|回原地|回来|再回去|折返/.test(q)||/(从|在)图书馆.*回到?图书馆/.test(q)
 const through=/上课|赶课|顺路|途经|路上|再去|然后去|再到|再回|最后到|赶到|必须到|回宿舍|回图书馆|回雁|前到|到达|到.*楼/.test(q)
 const travel=back?'return':through?'via':'one'
 if(!tasks.length&&(meal.cap||meal.word)&&/吃|饭|餐/.test(q))tasks.push('吃饭')
 const chain=tasks.length>1&&/(再|然后|接着|最后|之后|顺便)/.test(q)&&!/(或者|还是|或是)/.test(q)&&!(tasks.length===2&&tasks[1]==='吃饭'&&!/上课|再回|再到/.test(q))
 const type=outside?'outside':chain?'chain':intent(q)==='live'?'live':!tasks.length&&(/时间可达|能去哪|可以去哪|能做什么|能干什么/.test(q)||size&&through)?'atlas':back||tasks.length&&(through||size&&/分钟内|来得及/.test(q))||intent(q)==='trip'?'trip':intent(q)
 return {type,travel,topic,tasks,excludes:[...new Set(excludes)],caffeine,size,meal,quiet:/少排队|不用排|排队短|排队最短|人少|不挤|不排队|不用排队/.test(q)}
}
// Optional semantic adapter. No remote provider is installed. It receives text only.
// Local constraints remain authoritative. Candidate IDs, prices and routes never come from a provider.
let semanticAdapter=null
export function setSemanticAdapter(fn){if(fn!==null&&typeof fn!=='function')throw TypeError('invalid adapter');semanticAdapter=fn}
export async function interpret(text){
 const local=parseLocal(text)
 if(!semanticAdapter)return local
 try{
  const reply=await Promise.race([semanticAdapter({text,version:1}),new Promise(resolve=>setTimeout(resolve,1500))])
  const tasks=Array.isArray(reply?.tasks)?reply.tasks.filter(k=>dictionary.some(([name])=>name===k)&&!local.excludes.includes(k)).slice(0,4):[]
  return !local.tasks.length&&tasks.length?{...local,tasks}:local
 }catch{return local}
}
export function locateText(q,keys,name,home){
 const names=keys.map(k=>[name(k),k])
 for(const [alias,k] of Object.entries({'图书馆':'library','雁西园':'yanxi','雁北园':'west','雁南园':'parcel','公教楼':'teaching','公教':'teaching','教一':'j1','教三':'j3','宿舍':home}))if(k&&keys.includes(k))names.push([alias,k])
 const hits=names.map(([s,k])=>[q.indexOf(s),k,s]).filter(([i])=>i>=0).sort((a,b)=>a[0]-b[0]||b[2].length-a[2].length)
 const seq=hits.filter(([i,k],n)=>!hits.slice(0,n).some(([p,v,s])=>i<p+s.length||v===k))
 let start='',end=''
 if(seq.length&&(/从|我在|现在在|位于|出发/.test(q)||seq.length>1))start=seq.shift()[1]
 if(seq.length)end=seq.at(-1)[1]
 return {start,end}
}
export function matchesTask(x,k){
 const rule=dictionary.find(x=>x[0]===k)?.[1]
 if(!rule||x.land||x.live||x.past||x.notice||x.cat==='活动'&&k!=='早餐')return false
 if(k==='饮料')return /超市|便利店|饮品|饮料|水吧|蜜雪/.test(x.name+x.tags+x.detail)
 if(k==='吃饭')return x.cat==='餐饮'&&x.windows
 if(k==='自习')return x.cat==='自习'
 return rule.test(x.name+' '+(x.tags||''))&&!/成绩单/.test(x.name)
}
export function pickNear(list,cfg,t,a,b,point,crowd,road=()=>null){
 const dist=(p,q)=>{if(!p||!q)return 0;const [x,y]=p.split(','),[m,n]=q.split(',');return Math.hypot((x-m)*85200,(y-n)*111000)}
 const seen=new Set(),cats=new Set()
 const ranked=list.filter(x=>point(x)&&!x.unverified&&!x.live&&!x.land&&!x.notice&&!x.past&&!describe(x,t).old&&!x.offers&&['餐饮','商户','服务','自习','运动'].includes(x.cat)&&(!cfg.tasks.length||cfg.tasks.some(k=>matchesTask(x,k)))&&!cfg.excludes.some(k=>matchesTask(x,k))).map(x=>{
  const d=describe(x,t),at=point(x)
  return {x,score:(road(a,at)??dist(a,at)*1.45)+(road(b,at)??dist(at,b)*1.45)+(d.open?0:d.rank===4?320:650)+(a===at?220:0)+(cfg.quiet&&['较忙','拥挤'].includes(crowd(x.place)?.level)?800:0)}
 }).sort((x,y)=>x.score-y.score)
 const out=[]
 for(const diverse of [true,false])for(const {x} of ranked){
  if(out.length===5)break
  if(seen.has(point(x))||diverse&&cats.has(x.cat))continue
  out.push(x);seen.add(point(x));cats.add(x.cat)
 }
 return out
}
export function sequencePlan(stops,legs,t,limit,pad,byDeadline){
 const values=stops.map(({x,stay})=>({x,stay,spans:schedule(x,t)?.map(pair=>pair.map(s=>Number(s.slice(0,2))*60+Number(s.slice(3))))}))
 const unknown=values.some(v=>!v.spans)
 const total=legs.reduce((a,b)=>a+b,0)+stops.reduce((a,b)=>a+b.stay,0)+pad
 const max=t.min+limit-total
 let chosen=null
 for(let start=byDeadline?max:t.min;start>=t.min;start--){
  let now=start,arr=[],ok=true
  for(let i=0;i<values.length;i++){
   now+=legs[i];arr.push(now)
   const {spans,stay,x}=values[i]
   if(describe(x,t).old||x.from&&x.from>t.day||now>=1440||spans&&!spans.some(([a,b])=>now>=a&&now+stay<=b&&now<b))ok=false
   now+=stay
  }
  if(ok){chosen={start,arr};break}
 }
 return {total,unknown,chosen,over:Math.max(0,-max+t.min)}
}
