import {metric} from './graph21.mjs?v=23'
import {describe,schedule} from './find14.mjs?v=23'
import {accepts} from './dialog21.mjs?v=23'
export const manual='https://hq.bupt.edu.cn/info/1006/1096.htm'
const west=[
 ['学一餐厅','五香炸肉、冬瓜汆丸子、小鸡炖蘑菇、排骨莲藕汤、羊杂汤','基本伙食'],
 ['学二清真','辣椒炒鸡饭、湘味小炒牛肉饭','民族餐厅'],
 ['楼上楼餐厅','广式叉烧、东北压锅黄金勾、澳门烧肉、冬阴功海鲜锅、吊烧乳鸽','点菜聚餐'],
 ['风味餐厅（新','吊龙米线、炙烤五花肉饭、东坡肉饭、肉酱面、雷椒炒肉','地方风味'],
 ['学宜餐厅','酸菜鱼、鲜椒巴沙鱼、关东煮、桂花南瓜','自助称重'],
 ['学苑风味','烤盘饭','地方风味'],
 ['食尚餐厅','广式梅菜扣肉、煎烹大鲤鱼','教工餐厅 · 工作日，入场资格待核']
]
export function westFood(rows,groups){
 rows.push({id:'staff22',c:'west',name:'食尚餐厅（新食堂三层）',place:'study',cat:'餐饮',group:groups.west.study[0],url:manual,windows:[['06:30','08:00'],['11:00','13:00']],byDay:{0:[],6:[]},unverified:true})
 for(const [key,dishes,kind] of west){
  const x=rows.find(x=>x.c==='west'&&x.name.startsWith(key))
  if(!x)throw Error('missing restaurant '+key)
  Object.assign(x,{dishes,kind22:kind,tags:dishes+' '+kind+' '+x.name,url:manual,extra:null,detail:kind+' · '+dishes+'。当日供应与价格待核。'})
 }
}
export function matchWest(all,s){
 const pattern=s.word==='面'?/面(?!筋|包)/:s.word==='米饭'?/饭/:null
 return all.filter(x=>x.kind22).flatMap(x=>{
  const names=x.dishes.split('、').filter(n=>(!s.word||(pattern?pattern.test(n):n.includes(s.word)))&&accepts(n,s.omit)&&(!s.mild||!/[辣椒麻]/.test(n)))
  return names.length?[{...x,dishes:names.join('、'),detail:names.join('、')+' · 价格、配料及当日供应待核'}]:[]
 })
}
const mins=s=>s.split(':').reduce((h,m)=>h*60+Number(m),0)
export function order22(list,{campus,source,point,t,pop,warning,req,meal,quiet}){
 const road=metric(campus)
 const records=list.map((x,index)=>{
  const metres=road(source,point(x)),walk=metres==null?null:Math.ceil(metres/60)
  const signal=pop(x.offers?x.id:x.place)
  const seconds=signal?({空闲:-2,一般:0,较忙:6,拥挤:12}[signal.level]??0):0
  const span=schedule(x,t)?.find(([a,b])=>mins(a)<=t.min&&t.min<mins(b))
  const closing=span?mins(span[1])-t.min:null
  const risky=warning(x)||closing!==null&&walk!==null&&closing<=walk
  const open=describe(x,t).open
  const price=x.offers?Math.min(...x.offers.map(v=>v[1])):null
  const score=(risky?1e5:0)+(x.unverified?80:0)+(open?0:!x.windows?18:30)+(walk??22)*(req.near?3:1)+seconds*(quiet||req.queue?4:1)+(price||0)*(req.cheap?5:.3)+index*.001
  return {...x,walk22:walk,metres22:metres,score22:score,price22:price,risk22:risky,signal22:signal,open22:open}
 })
 records.sort((a,b)=>a.score22-b.score22)
 // Keep ranking deterministic. Prefer another building and an affordable alternative.
 if(req.queue&&records.some(x=>x.offers)){
  const wait=x=>x.signal22?.queue==='反馈不一'?4:({空闲:0,一般:1,较忙:2,拥挤:3}[x.signal22?.level]??4)
  return records.sort((a,b)=>Number(!!a.risk22)-Number(!!b.risk22)||wait(a)-wait(b)||a.score22-b.score22)
 }
 const best=records[0]
 if(!best)return records
 const others=records.slice(1).filter(x=>!x.risk22&&x.open22===best.open22)
 const alt=others.find(x=>x.place!==best.place)||others[0]
 const low=others.filter(x=>x!==alt).sort((a,b)=>(a.price22??Infinity)-(b.price22??Infinity))[0]
 const head=[best,alt,low].filter(Boolean)
 return [...head,...records.filter(x=>!head.includes(x))]
}
export function why22(x,origin){
 const facts=[]
 if(x.risk22)facts.push('有变动或时间紧，请先核对')
 else if(x.unverified)facts.push('开放条件待核')
 else if(x.offers)facts.push(x.open22?'餐厅常规时段内，窗口待核':x.windows?'非餐厅常规时段':'窗口时段未知')
 else facts.push(x.open22?'常规时段内':x.windows?'当前不在常规时段':'时段未知')
 if(x.walk22!=null)facts.push('从'+origin+'沿路网约 '+x.walk22+' 分')
 else facts.push('路网覆盖不足')
 if(x.price22!=null)facts.push('参考 ¥'+x.price22+' 起')
 if(x.signal22)facts.push((x.signal22.queue?'排队 ':'人流 ')+(x.signal22.queue||x.signal22.level)+' · '+Math.max(0,Math.floor((Date.now()-x.signal22.last)/60000))+' 分钟前上报')
 return facts.join(' · ')
}
