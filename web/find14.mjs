import model from './intent14.mjs'
const minute=t=>+t.slice(0,2)*60+ +t.slice(3)
export const stamp=ms=>new Date(ms+28800000).toISOString()
export function timePoint(mode,now=Date.now()){
 const t=stamp(now),day=stamp(now+86400000).slice(0,10)
 const hm=mode==='中午'?'12:00':mode==='今早'||mode==='明早'?'07:10':mode==='今晚'?'19:00':mode==='明天'?'12:00':t.slice(11,16)
 return {day:mode.startsWith('明')?day:t.slice(0,10),hm,min:minute(hm),mode,now}
}
export const schedule=(x,t)=>x.scheduled&&x.to!==x.from&&t.day===x.to?[['00:00',new Date(x.expires+288e5).toISOString().slice(11,16)]]:x.byDay?.[new Date(t.day).getUTCDay()]??(x.weekend&&[0,6].includes(new Date(t.day).getUTCDay())?x.weekend:x.windows)
export function describe(x,t){
 x={...x,windows:schedule(x,t)}
 const old=x.past||(x.to&&t.day>x.to)
 if(old)return {old:true,label:'已结束',rank:9}
 if(x.live)return {label:'现场动态',rank:0}
 if(x.from&&t.day<x.from)return {label:x.from.slice(5).replace('-','/')+' 起',rank:3}
 if(x.windows?.length===0)return {label:'今日常规休息',rank:5}
 if(!x.windows)return {label:'时间待核',rank:4}
 const open=x.windows.some(([a,b])=>minute(a)<=t.min&&minute(b)>t.min)
 const soon=x.windows.find(([a])=>minute(a)>t.min)
 if(open)return {label:x.cat==='活动'?'活动时段':'常规开放',rank:1,open}
 if(soon)return {label:soon[0]+' 开始',rank:2}
 if(x.cat==='活动'&&x.to>t.day&&x.name.includes('早餐'))return {label:'明早 '+x.windows[0][0],rank:2}
 if(t.mode==='明天'&&!t.specified&&(x.notice||x.scheduled)&&x.from===t.day&&x.windows.length)return {label:'明天 '+x.windows[0].join('–'),rank:2}
 if(x.to===t.day)return {old:true,label:'已结束',rank:9}
 return {label:'今日时段已过',rank:5}
}
export function classify(q){
 let v=new Map()
 for(let i=0;i<q.length;i++)for(let j=1;j<=3&&i+j<=q.length;j++){
  const id=model.features[q.slice(i,i+j)]
  if(Number.isInteger(id))v.set(id,(v.get(id)||0)+model.idf[id])
 }
 const l=Math.hypot(...v.values())||1
 const ex=model.weights.map((w,i)=>Math.exp([...v].reduce((s,[j,v])=>s+w[j]*v/l,model.bias[i])))
 const max=Math.max(...ex)
 return [model.labels[ex.indexOf(max)],max/ex.reduce((a,b)=>a+b)]
}
const hints=[['羽毛球','羽毛球'],['乒乓','乒乓'],['健身','健身房'],['篮球','篮球'],['游泳','游泳'],['网球','网球'],['跑步','跑步|运动场'],['讨论|研讨|开会','讨论|研讨|会议'],['充电桩|电动车','充电桩'],['地铁','地铁'],['校车|班车','校车|班车'],['成绩单','成绩单'],['洗衣','洗衣'],['洗澡|淋浴','浴室'],['取钱|提款|取款','ATM|银行'],['外卖','外卖柜'],['丢东西|失物','失物'],['看病|就医','医务室|校医院'],['京东|顺丰','京东|顺丰'],['照相|证件照','照相'],['咖啡|拿铁|美式','咖啡'],['红薯|地瓜','红薯'],['打[印]|复印|装订|彩印','打印'],['剪头发|理发|剪发','理发'],['奶茶|蜜雪','蜜雪'],['蛋糕|甜品|面包|烘焙','烘焙|面包|蛋糕'],['超市|便利店|生活用品','超市'],['汉堡|炸鸡','肯德基|麦当劳'],['水果','水果'],['清真','清真'],['聚餐|聚会|包厢','聚餐|包厢'],['早餐|早饭','早餐|早饭'],['打折|优惠|一折','折'],['吃面|拉面|面条|面馆','醉面|面条|拉面'],['煎饼','煎饼'],['快递|包裹|取件|拿件|驿站','快递|取件|驿站'],['电影|放映','电影|放映'],['讲座','讲座'],['班车|校车','班车'],['校园卡|一卡通|补卡','校园卡'],['眼镜','眼镜'],['研究生宿舍|雁西园','雁西园'],['麻辣|辣的|辣味','麻辣|香辣|辣味'],['插座','插座']]
import {groups,coords} from './data14.mjs'
export function atTime(q,t){
 const m=q.replace(/(近|远|早|晚|便宜|安静)一点/g,'$1').match(/([01]?\d|2[0-3]|二十[一二三]?|十[一二]?|[一二两三四五六七八九])(?:[:：点时])([0-5]\d|半)?/)
 if(!m)return t
 const n='零一二三四五六七八九',ch=m[1].replace('两','二')
 let hour=/^\d+$/.test(ch)?+ch:(ch.includes('十')?(ch.startsWith('二')?20:10):0)+Math.max(0,n.indexOf(ch.slice(-1)))
 if(hour<12&&/下午|晚上|今晚|夜里/.test(q))hour+=12
 const mm=m[2]==='半'?30:Number(m[2]||0)
 return {...t,min:hour*60+mm,hm:String(hour).padStart(2,'0')+':'+String(mm).padStart(2,'0'),specified:true}
}
function distance(c,k,ref){
 const a=coords(c,k)?.split(','),b=coords(c,ref)?.split(',')
 return a&&b?Math.round(Math.hypot((a[0]-b[0])*85200,(a[1]-b[1])*111000)):null
}
export function find(q,all,t,crowd){
 q=q.trim().replace(/\s/g,'')
 t=atTime(q,t)
 if(t.specified)crowd={}
 const c=all[0]?.c||'west'
 const aliases={图书馆:'library',...(c==='shahe'?{研究生宿舍:'yanxi',雁北:'west',雁南:'parcel',雁西:'yanxi'}:{教一:'j1',教三:'j3'})}
 const ref=[...Object.entries(groups[c]).map(([k,[v]])=>[v,k]),...Object.entries(aliases)].sort((a,b)=>b[0].length-a[0].length).find(([v])=>q.includes(v))
 const anchor=ref?.[1],nearby=anchor&&/附近|靠近|最近|周围|旁边|顺路|回|离|近点|近一点|路上/.test(q)
 const request=nearby?q.replace(ref[0],''):q
 const [pred,confidence]=classify(request)
 const exact=hints.find(([re])=>new RegExp(re).test(request))
 const quiet=/人少|不挤|排队短|空闲|不用排|不想排|不太挤|人不多/.test(q)
 const askCrowd=quiet||/人流|人多|拥挤|挤吗|排队/.test(q)
 const cat=/运动|健身|羽毛球|乒乓球|网球|跑步/.test(request)?'运动':/摊|集市|市集|义卖/.test(request)?'摊位':/复习|学习|自习|看书|刷题|背书|读书|安静/.test(request)?'自习':/食堂|吃饭|干饭|用餐|午饭|晚饭|窗口/.test(request)?'餐饮':/活动|招新|演出/.test(request)?'活动':confidence>.37?({study:'自习',meal:'餐饮',events:'活动',booth:'摊位',shop:'商户',service:'服务'})[pred]:''
 const ranked=[]
 const meal=/吃什么|吃点|吃的|夜宵|吃饭|宵夜|晚餐|早餐|午饭|晚饭|用餐/.test(request)
 const focus=nearby?[]:anchor?[anchor]:all.filter(x=>q.includes(x.group)||q.includes(x.name)).map(x=>x.place)
 const needsPower=/插座|充电/.test(q)
 for(const x of all){
  const status=describe(x,t)
  if(status.old||x.live&&(t.mode!=='现在'||t.specified))continue
  const txt=x.name+x.detail+x.group+(x.tags||'')
  const foodShop=meal&&x.cat==='商户'&&/面条|面食|汉堡|煎饼|炸鸡|披萨|甜点|蛋糕|烘焙/.test(txt)
  const direct=q.includes(x.name)||x.name.includes(q)||x.group.includes(q)
  if(x.land&&exact&&/快递|取件/.test(exact[1]))continue
  if(x.land&&!(exact&&new RegExp(exact[1]).test(x.name))&&(nearby||exact||!direct&&anchor!==x.place))continue
  if(focus.length&&!focus.includes(x.place))continue
  if(exact&&!(needsPower&&cat==='自习'&&exact[1]==='插座')&&!new RegExp(exact[1]).test(txt))continue
  if(!exact||needsPower&&cat==='自习'){
   if(!foodShop&&!direct&&cat&&x.cat!==cat&&!(cat==='餐饮'&&x.cat==='窗口')&&!x.detail.includes(q)&&(!focus.length||cat==='自习'))continue
   if(!foodShop&&!direct&&!cat&&!focus.length&&!askCrowd&&!txt.includes(q)&&!nearby)continue
  }
  if(/早餐|早饭/.test(q)&&!schedule(x,t)?.some(([start])=>start<'09:00')&&!x.name.includes('早餐')&&!x.tags?.includes('煎饼'))continue
  if(/还开|正在营业|还在营业|开着/.test(q)&&!status.open)continue
  if((t.specified||/今天|今晚|明天|明早/.test(q))&&x.cat==='活动'&&(x.from>t.day||status.rank===5||status.label.startsWith('明早')||(/今晚/.test(q)&&x.windows?.every(([,b])=>b<='18:00'))))continue
  if(t.specified&&x.windows&&!status.open)continue
  if(meal&&t.specified&&!x.windows&&!x.live)continue
  if(exact&&exact[1]==='打印'&&x.name.includes('成绩单')&&!q.includes('成绩单'))continue
  const cr=crowd[x.place],metres=nearby?distance(c,x.place,anchor):null
  const score=(nearby&&metres===0?8:0)+(needsPower&&txt.includes('插座')?6:0)+(direct&&!nearby?12:0)+(cat===x.cat?4:0)+(x.live?5:0)+(status.open?6:0)-status.rank+(askCrowd&&cr?({空闲:9,一般:5,较忙:quiet?-5:2,拥挤:quiet?-10:2}[cr.level]||0):0)-(nearby?Math.min(16,(metres??1000)/32):0)+(exact&&new RegExp(exact[1]).test(x.name)?3:0)
  ranked.push({...x,score,metres})
 }
 const result=ranked.sort((a,b)=>b.score-a.score||(a.from||'').localeCompare(b.from||''))
 const reason=[nearby?'按距'+ref[0]+'的直线距离和时段排序':exact?'匹配需求':cat||'地点匹配',askCrowd&&!result.some(x=>crowd[x.place])?'没有近期人流反馈':quiet?'优先近期人少的地点':'',/元|块|预算/.test(q)?'价格未核实':'',/安静/.test(q)?'未实测噪声':'',needsPower?'插座待确认':''].filter(Boolean).join(' · ')
 return {result,reason,cat,pred}
}
