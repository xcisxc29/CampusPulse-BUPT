// Canonical campus names are supplied by the campus catalogue.
export const campuses={
 west:{gates:['westGate','east','northGate','gate'],intro:['gate','study','north','service','student','j1','library','hospital'],aliases:{综合餐厅:'study',教一:'j1',教三:'j3',学苑:'academy'}},
 shahe:{gates:['westGate','gate'],intro:['gate','west','parcel','yanxi','center','south','library','teaching','health'],aliases:{雁南园:'parcel',雁北园:'west',南区食堂:'south',风味食堂:'food',风味:'food',教工食堂:'square',教工:'square',公教楼:'teaching',公教:'teaching'}}
}
export function normalize(q){
 return q.trim().replace(/([一二两三四五六七八九十]+)(?=元|块|分钟|分内)/g,s=>{
 const n=a=>a==='两'?2:'零一二三四五六七八九'.indexOf(a)
 if(s.length===1&&s!=='十')return n(s)
 if(!s.includes('十'))return s
 const [a,b]=s.split('十');return (a?n(a):1)*10+(b?n(b):0)
 }).replace(/半个?小时/g,'30分钟').replace(/一刻钟/g,'15分钟').replace(/(\d+)分内/g,'$1分钟内')
}
const deny=/(?:不要再推荐|别再推荐|别推荐|不推荐|不考虑|不要推荐|不想去|不要去|排除|不去|别去|不要|避开|除了|不要这个)(?:去|在)?(?:沙河|西土城)?/g
export function constraints(q,c,groups){
 const aliases={图书馆:'library',...campuses[c].aliases,...Object.fromEntries(Object.entries(groups).map(([k,[name]])=>[name,k]))}
 const keys=Object.keys(aliases).sort((a,b)=>b.length-a.length),ban=new Set()
 for(const m of q.matchAll(deny)){
  const tail=q.slice(m.index+m[0].length)
  for(const bit of tail.split(/[，。；, ]/)[0].split(/和|或|、/)){
   const k=keys.find(s=>bit.startsWith(s));if(k)ban.add(aliases[k])
  }
 }
 const anchor=keys.find(s=>q.includes('从'+s)||q.includes('在'+s)||q.includes(s+'附近')||q.startsWith(s+'出发'))
 return {ban,anchor:aliases[anchor],near:/近一点|近点|最近|附近|近的|离我近/.test(q),events:/活动|讲座|演出|社团|展览|市集|比赛/.test(q)&&!q.includes('活动中心'),queue:/排队|等多久|排多久/.test(q)&&/窗口|档口|食堂|餐厅|吃饭/.test(q),cheap:/便宜|省钱/.test(q)}
}
export function revise(previous,raw,lastName='',dish=''){
 const input=normalize(raw)
 if(!previous||!(/^(?:那就|那再|那换|还有吗|还有没有|换一|换个|再换|再便宜|再近|便宜|近一|近点|离我近|排除|不去|不想去|别去|不要|不吃|别推荐|人少|清淡|只看|改成|换成|预算|放宽|取消|更便宜|更近|少排队|不辣|只要|太贵|太远)/.test(input)||/^\d+(元|块|分钟)(内|以内|以下)?$/.test(input)))return input
 let prev=previous
 if(/取消预算|\d+(元|块)/.test(input))prev=prev.replace(/\d+(元|块)(钱)?(以内|内|以下)?/g,'')
 if(/\d+分钟/.test(input))prev=prev.replace(/\d+分钟(以内|内)?/g,'')
 if(/取消排除/.test(input))prev=prev.replace(new RegExp(deny.source+'[^，, 。]*','g'),'')
 if(/取消/.test(input))return prev.trim().replace(/[，, ]+$/,'')
 if(/换成|改成/.test(input)&&dish&&!/元|块|分钟/.test(input))prev=prev.replace(dish,'')
 if(/^(?:那)?(?:预算)?(?:改成|换成)?\d+(元|块)(钱|内|以内)?$/.test(input)&&/\d+(元|块)/.test(previous))return previous.replace(/\d+(元|块)/,input.match(/\d+(元|块)/)[0])
 const next=input.replace(/(不要|别去|不去)这(个|家)(食堂|餐厅|地方)?/g,'不去'+lastName).replace(/^(?:再)?换一?(个|家)(吧)?$/,'不去'+lastName).replace(/太贵/,'便宜').replace(/太远|更近|再近/,'近一点')
 return (prev+'，'+next).slice(-180)
}
export function eventRow(x){return x.cat==='活动'&&!/班车|一折|打折|特价|折扣|优惠|运行调整|闭馆|停水|停电/.test(x.name+(x.live?x.detail:''))}
export function rank20(xs,r,ref,point,pop){
 const dist=x=>{const p=point(x);if(!p||!ref)return Infinity
 const [a,b]=p.split(','),[m,n]=ref.split(',');return Math.round(Math.hypot((a-m)*85200,(b-n)*111000))}
 const load=x=>({空闲:0,一般:1,较忙:3,拥挤:4}[pop(x.offers?x.id:x.place)?.level]??2)
 return xs.filter(x=>!r.ban.has(x.place)).sort((a,b)=>(r.queue||r.quiet?load(a)-load(b):0)||(r.near?dist(a)-dist(b):0)||(r.cheap&&a.offers&&b.offers?a.offers[0][1]-b.offers[0][1]:0))
}
export function relevant(news,c,groups,t){
 const found=new Map()
 for(const n of news){
  if(n.day>t.day||Date.parse(t.day)-Date.parse(n.day)>14*86400000||!/^https:\/\/[\w.-]+\.bupt\.edu\.cn\//.test(n.url))continue
  if(!/两校区/.test(n.name)&&n.name.includes(c==='west'?'沙河':'西土城'))continue
  for(const [k,[label]] of Object.entries(groups)){
   if(found.has(k))continue
   if(n.name.includes(label)||(k==='library'&&n.name.includes('图书馆'))||(k===(c==='west'?'j3':'center')&&/班车/.test(n.name)))found.set(k,n)
  }
 }
 return found
}

export function caution(x,live,now=Date.now()){
 const relevant=live.find(n=>n.place===x.place&&n.expires>now&&/闭馆|暂停开放|停业|暂停营业|临时关闭|已售罄|已打烊|施工|封闭/.test(n.detail)&&(!x.offers||n.detail.includes(x.name)))
 return relevant?'现场有变动反馈，出发前请核对':''
}
