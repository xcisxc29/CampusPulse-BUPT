import menu from './menu19.mjs'
// Reference dishes and service ranges from BUPT Logistics, 2026-08-19.
export const source19='https://hq.bupt.edu.cn/info/1006/1096.htm'
const dishes={
 west:['酸菜鱼、关东煮、桂花南瓜','吊龙米线、东坡肉饭、肉酱面','小鸡炖蘑菇、冬瓜众丸子、排骨莲藕汤','辣椒炒鸡饭、湘味小炒牛肉饭','广式叉烧、冬阴功海鲜锅、烧乳鸽','烤盘饭'],
 shahe:['糖醋排骨、土豆牛肉、柠檬鸡、轻食','豉汁巴沙鱼、蜂蜜芥末鸡排','吊龙牛肉米线、烤鸭、鸭汤麻辣烫、柠檬茶','小笼包、自选餐','烤鱼、羊肉串']
}
export function enrich(rows,groups){
 for(const c of ['west','shahe']){
  rows.filter(x=>x.c===c&&x.cat==='餐饮'&&x.windows&&!x.past).forEach((x,i)=>{
   if(dishes[c][i]){x.dishes=dishes[c][i];x.detail='校方推荐 · '+x.dishes+'。以当天窗口为准。';x.tags+=' '+x.dishes;x.extra=source19}
  })
 }
 const additions=[
 ['food','风味餐厅三层','桂林米粉、小面、水饺、烤盘饭、海南鸡饭','10:30-13:30 16:30-20:00'],
 ['food','风味餐厅四层','北京烤鸭套餐、水煮系列','10:30-13:00 17:00-20:00'],
 ['square','教工餐厅一层','椒麻鸡肉饭、卤肉饭、口水鸡饭','06:30-22:00'],
 ['square','教工餐厅二层','兰州拉面、麻辣香锅、五谷鱼粉、水饺、牛肉汤','06:30-09:30 10:00-14:00 16:30-20:00'],
 ['square','教工餐厅四层','羊肉粉、刀削面、卤肉饭','10:30-13:00 16:30-20:00']]
 for(const [place,name,dishes,hours] of additions)rows.push({c:'shahe',place,name,dishes,id:'floor-'+place+name.at(-2),cat:'餐饮',group:groups.shahe[place][0],url:source19,tags:'餐厅 吃饭 午餐 晚饭 窗口 '+dishes,detail:(name==='教工餐厅二层'?'校方标为民族特色餐厅，清真标识须现场核实。':'校方推荐 · ')+dishes,windows:hours.split(' ').map(x=>x.split('-'))})
}
// Public dinner snapshot, 2026-10-07. No stock or current price inferred.
export const archive='https://github.com/94yi/bupt-shahe-menu/blob/main/data/menu.json'
export const windows19=menu.map(([id,building,floor,name,offers])=>({
 c:'shahe',id:'win-'+id,name,place:building==='A'?'food':'square',cat:'窗口',floor,building,offers,group:(building==='A'?'A 楼风味':'D 楼教工')+' · '+floor+'层',url:archive,
 detail:'晚餐菜单记录 · '+offers.slice(0,3).map(([s])=>s).join('、')
}))
export function mealRequest(q){
 const price=q.match(/(\d{1,3}|十|十五|二十|三十)\s*(?:元|块)/)?.[1]
 const cap=Number(price)||({十:10,十五:15,二十:20,三十:30})[price]||0
 const floor=q.match(/([一二三四五1-5])(?:楼|层)/)?.[1]
 const positive=q.replace(/(?:不想去|不要推荐|不要去|别推荐|别去|不去|不要|排除|除了)(风味|教工|A楼|D楼)/gi,'')
 const building=/风味|A楼/i.test(positive)?'A':/教工|D楼/i.test(positive)?'D':''
 const whole=/一餐|套餐|吃饭|吃点|吃什么|一顿|吃饱|午饭|晚饭|吃个|预算|便宜|省钱/.test(q)||!!cap
 const mild=/不吃辣|不辣|不要辣|清淡/.test(q)
 const food=q.replace(/不吃辣|不辣|不要辣/g,'').replace(/水果|面包|见面|对面|里面|楼上楼/g,'')
 const word=food.match(/套餐|麻辣香锅|麻辣烫|重庆小面|烤盘饭|小笼包|牛肉面|海南鸡饭|酸辣粉|鸡排|炒饭|煎饼|刀削面|炒面|烤肉饭|烤鸭|拉面|米粉|鱼粉|米线|饺子|水饺|猪脚饭|卤肉饭|牛肉汤|鸡肉|鸡饭|牛肉|盖饭|沙拉|轻食|减脂|面条|吃面|碗面|粥|蛋包饭|酸菜鱼|烤鱼|小面/)?.[0]||''
 return {cap,whole,mild,word:/面条|吃面|碗面/.test(word)?'面':word,floor:'一二三四五'[Number(floor)-1]||floor||'',building}
}
export function filterMenu({cap,whole,mild,word,floor,building,accept=()=>true,allergy=false}){
 if(allergy)return []
 const match=n=>!word||(word==='米饭'?/饭(?!团|盒|勺)/.test(n)&&!/面条|米线|炒面|拌面|拉面/.test(n):(word==='面'?/面(?!筋|包|点|粉|饼|酱|团)/.test(n):/饺子|水饺/.test(word)?/饺/.test(n):n.includes(word)))
 return windows19.filter(x=>(!floor||x.floor===floor)&&(!building||x.building===building)).flatMap(x=>{
  const offers=x.offers.filter(([n,p])=>accept(n)&&(!whole||isMain(n))&&(!cap||p<=cap)&&(!mild||!/(辣|麻|椒|川味|香锅|剁椒)/.test(n))&&match(n))
  if(whole)offers.sort((a,b)=>a[1]-b[1])
  if(!word&&!whole)offers.sort(([a],[b])=>Number(/单点|另加|火腿|鸡蛋|加量|餐具|辣酱|米饭$|黄瓜|配菜|饮料|面筋/.test(a))-Number(/单点|另加|火腿|鸡蛋|加量|餐具|辣酱|米饭$|黄瓜|配菜|饮料|面筋/.test(b)))
  return offers.length?[{...x,offers,detail:offers.slice(0,2).map(([s,p])=>s+' ¥'+p).join(' · ')}]:[]
 }).sort((a,b)=>word||cap?a.offers[0][1]-b.offers[0][1]:a.building.localeCompare(b.building)||'一二三四五'.indexOf(a.floor)-'一二三四五'.indexOf(b.floor))
}

export function isMain(n){
 return !/^加|半份|好评|单买|配料|加量|另加|配菜|单点|加蛋$|加面$|加饭|仅|酱料|饮料|面筋|面包|白米饭|纯米饭|^米饭|^白饭|^馒头|^大米饭|^面条$|^白面|打包|餐盒|每两|每斤|自选称重|加粉/.test(n)&&/饭|面(?!饼|酱|粉|团)|米粉|米线|肠粉|酸辣粉|河粉|螺蛳粉|炒粉|馄饨|饺|套餐|煎饼|麻辣烫|汉堡|卷饼|烤冷面|肉夹馍|拌粉|牛肉粉|凉皮|刀削|馅饼/.test(n)
}
