import {normalize,constraints} from './context20.mjs'
import {mealRequest} from './dining19.mjs?v=23'
const excludes={牛肉:/牛|肥牛|牛腩|牛筋/,猪肉:/猪|排骨|里脊|五花|培根|肥肠|扣肉|红烧肉|叉烧|火腿|回锅肉|肉夹馍|肉末|肉沫|肉酱|卤肉|香肠/,羊肉:/羊/,鸡肉:/鸡(?!蛋)|鸡肉/,鸡蛋:/鸡蛋|蛋|荷包|番茄炒蛋/,花生:/花生|落花生/,虾:/虾/,鱼:/鱼/,海鲜:/鱼|虾|蟹|贝|蛤|鱿|海鲜|海味/,香菜:/香菜|芫荽/,葱:/葱/,蒜:/蒜/,奶:/奶|乳|芝士/,坚果:/果仁|核桃|花生|坚果|腰果|杏仁/,肉:/肉|排骨|鸡|鸭|牛|猪|羊|鱼|虾|肠|培根|蟹|荤|里脊|肥肠|火腿/}
const allergens=Object.keys(excludes).sort((a,b)=>b.length-a.length).join('|')
const neg=new RegExp('(?:不想吃|不能吃|别放|不加|不要加|不要|不吃|不含|忌口|排除|去掉|不放|拒绝|避开|对)('+allergens+')((?:(?:和|或|、|以及)(?:'+allergens+'))*)(?:过敏)?','g')
const after=new RegExp('('+allergens+')((?:(?:和|或|、|以及)(?:'+allergens+'))*)(?:我)?(?:就)?(?:不要了?|别放|不要放|不吃|不行|别加|免了|去掉|不想吃|不能吃|不可以)','g')
const specialties22=/五香炸肉|冬瓜汆丸子|小鸡炖蘑菇|排骨莲藕汤|羊杂汤|辣椒炒鸡饭|湘味小炒牛肉饭|广式叉烧|东北压锅黄金勾|澳门烧肉|冬阴功海鲜锅|吊烧乳鸽|吊龙米线|炙烤五花肉饭|东坡肉饭?|肉酱面|雷椒炒肉|酸菜鱼|鲜椒巴沙鱼|关东煮|桂花南瓜|烤盘饭|广式梅菜扣肉|煎烹大鲤鱼|叉烧|烧乳鸽|梅菜扣肉|吊龙|煎烹/
const dishRE=/牛肉面|拉面|刀削面|拌面|炒面|面条|米饭|盖浇饭|盖饭|炒饭|米线|米粉|水饺|饺子|馄饨|套餐|麻辣烫|鸡排|煎饼|小面|饭类|面食|面类|(?:吃|碗|份|成|要|找)面(?!条|包|筋|食|类)|(?:吃|成)饭类/
const unit=/(\d{1,3})\s*(?:元|块)(?:钱)?(?:以内|以下|内)?/
const duration=/(\d{1,3})分钟/
const placeNeg=/(?:别再推荐|别推荐|不推荐|不要推荐|不想去|不要去|不去|别去|排除|不要|避开|除了)(?:去|在)?(?:西土城|沙河)?(?:图书馆|(?:风味|教工|综合|南区|学苑)(?:学生)?(?:食堂|餐厅)?|公共教学楼|雁[西南北]园)/g
const release=new RegExp('('+allergens+')(?:现在|也|又|就)?(?:可以吃|可以了|可以加|也行|能吃了|没问题|不忌了|不用排除|不限制|可以|行了)|(?:不再忌|现在可以吃|可以吃|不用排除|取消排除|恢复吃|允许加)('+allergens+')','g')
const follow=/^(?:换米饭|换面|改吃|换吃|预算不限|不限制预算|不限预算|不用清淡|可以吃辣|不忌口|还是要|还是|算了|改回|换回|要不|就吃|那吃|那还是|我还是|也不要|不想吃|最好别|别放|别加|那就|那换|那再|能再|换成|换个|换一|改成|改为|预算|再|不要|不吃|不想去|别推荐|别去|排除|不去|不加|清淡|不辣|只看|便宜|近点|近一|更近|离我近|人少|少排|太远|太贵|放宽|取消|去掉|还要|撤销|恢复|上一步|[\d]+(?:块|元|分钟))/
export function accepts(s,omit=[]){return !omit.some(k=>excludes[k]?.test(s))}
export function update(previous,raw,c,groups,last=''){
 let q=normalize(raw).replace(/(?:吃|来|要|找)(?:点儿?|一?碗|一?份|些|个)面(?!包|条|筋|粉|团|饼|食)/g,'吃面条').replace(/最好别(?:放|加|有)|别加|不要放|不带|不来|不放|别来/g,'不加').replace(/(风味餐厅|教工餐厅|图书馆|学苑风味餐厅)(?:就)?(?:不要去|别去|不去|不要了?|不考虑)/g,'不去$1').replace(/预算(?:改成|为)?(\d+)(?!\d|元|块|分钟)/g,'预算$1元').replace(/(?:不要|别去|不去)这(?:个|家)(?:地方|食堂|餐厅)?/g,'不去'+last)
 if(/^换一?(个|家)(吧)?$/.test(q)&&last)q='不去'+last
 const allowed=[]
 const restore=[]
 q=q.replace(/(图书馆|风味餐厅|教工餐厅|南区食堂|公共教学楼)(?:现在|也)?(?:可以去了|可以了|可以去|也行|不排除)/g,(_,n)=>{restore.push(...constraints('不去'+n,c,groups).ban);return ''})
 q=q.replace(/(牛肉|猪肉|鸡肉|羊肉|鸡蛋|香菜|海鲜|花生)(?:没关系了|没关系|也行了|也行|不忌了|能吃了)/g,'$1可以了')
 q=q.replace(/(?:不可以吃|不可以加|不可以放|还是不能吃)/g,'不吃').replace(release,(_,a,b)=>{allowed.push(a||b);return ''})
 const uncapped=/预算不限|不限制预算|不限预算|预算不限制|不考虑价格|取消预算/.test(q)
 const spicy=/可以吃辣|不用清淡|辣的也行|可以辣/.test(q)
 const resetFood=/不忌口|取消忌口/.test(q)
 const continuing=previous?.c===c&&!/^(?:重新搜|新问题|重来|重新找)/.test(q)&&(allowed.length>0||restore.length>0||spicy||uncapped||resetFood||follow.test(q)||new RegExp('^('+allergens+')(?:和|、|我|就|不要|别|不|去掉|过敏)').test(q)||/^(?:面条|米饭|饺子|炒饭|水饺|套餐|米粉|米线)[吧呢啊呀]?$/.test(q))
 q=q.replace(/^(?:重新搜|新问题|重来|重新找)[：:， ]*/,'')
 const state=continuing?{...previous,omit:[...previous.omit],bans:[...previous.bans]}:{c,base:'',dish:'',cap:0,minutes:0,omit:[],bans:[],mild:false,near:false,cheap:false,quiet:false,allergy:false}
 state.bans=state.bans.filter(k=>!restore.includes(k))
 if(/取消排除/.test(q))state.bans=[]
 if(uncapped)state.cap=0
 if(spicy)state.mild=false
 if(!state.allergy)state.omit=state.omit.filter(k=>!allowed.includes(k))
 if(resetFood&&(!state.allergy||q.includes('取消忌口'))){state.omit=[];state.allergy=false}
 q=q.replace(/预算不限|不限制预算|不限预算|预算不限制|不考虑价格|可以吃辣|不用清淡|辣的也行|可以辣|不忌口/g,'').replace(/^(?:[，, ]+)|[，, ]+$/g,'')
 q=q.replace(/^(还是|换|换回|改回|改吃|换吃|换成|改成|还是吃|那就吃|那吃|就吃|我还是吃)?面(?:吧|呢|呀|啊)?(?=[，,。！! ]|$)/,'面条')
 
 if(/取消清淡/.test(q))state.mild=false
 if(/取消主食/.test(q))state.dish=''
 if(/取消时间/.test(q))state.minutes=0
 if(/取消距离/.test(q))state.near=false
 if(/取消低价/.test(q))state.cheap=false
 if(/取消人少/.test(q))state.quiet=false
 q=q.replace(/取消(?:预算|排除|忌口|清淡|主食|时间|距离|低价|人少)/g,'')
 if(!q.startsWith('取消')){
  state.allergy||=/过敏/.test(q)
  const add=k=>{if(!state.omit.includes(k))state.omit.push(k)}
  q=q.replace(neg,(_,a,b)=>{add(a);b.split(/和|或|、|以及/).filter(Boolean).forEach(add);return ''})
  q=q.replace(new RegExp('('+allergens+')过敏','g'),(_,k)=>{add(k);return ''})
  q=q.replace(after,(_,a,b)=>{add(a);b.split(/和|或|、|以及/).filter(Boolean).forEach(add);return ''})
  const bans=constraints(q,c,groups).ban
  for(const k of bans)if(!state.bans.includes(k))state.bans.push(k)
  q=q.replace(placeNeg,'')
  const money=q.match(unit),time=q.match(duration)
  if(money)state.cap=+money[1]
  if(time)state.minutes=+time[1]
  const dish=(c==='west'&&q.match(specialties22)?.[0])||q.match(dishRE)?.[0]||(/^(?:还是|换回|改回)?面[吧呢啊]?$/.test(q)?'面条':'')
  if(dish)state.dish=/^(饭类|吃饭类|成饭类)$/.test(dish)?'米饭':/^(?:[吃碗份成要找]面|面食|面类)$/.test(dish)?'面条':dish
  state.mild||=/不辣|不要辣|不吃辣|清淡|少辣/.test(q)
  state.near||=/太远|近一点|近点|更近|离我近|再近/.test(q)
  state.cheap||=/太贵|便宜|省钱/.test(q)
  state.quiet||=/人少|少排队/.test(q)
  if(!continuing){
   state.base=q.replace(/我[，,]/g,'').replace(unit,'{money}').replace(duration,'{duration}').replace(/不辣|不要辣|不吃辣|清淡|少辣/g,'')
   if(dish)state.base=state.base.replace(dish,/^吃面$/.test(dish)?'吃{dish}':'{dish}')
  }
 }
 const fill={money:state.cap?state.cap+'元':'',duration:state.minutes?state.minutes+'分钟':'',dish:state.dish}
 let text=state.base.replace(/{(money|duration|dish)}/g,(_,k)=>fill[k])
 for(const [k,v] of Object.entries(fill))if(v&&!state.base.includes('{'+k+'}'))text+='，'+v
 const parts=[text,...state.bans.map(k=>'不去'+groups[k][0]),state.mild?'不辣':'',state.near?'近一点':'',state.cheap?'低价优先':'',state.quiet?'人少优先':'']
 if(state.omit.length)parts.push('不吃'+state.omit.join('、'))
 const clean=parts.filter(Boolean).join('，').replace(/^[，, ]+|[，, ]+$/g,'').replace(/[，, ]{2,}/g,'，').replace(/(?:最多|预算|不超过|不高于)(?=，|$)/g,'').replace(/，+$/,'')
 const meal=mealRequest(parts.slice(0,state.omit.length?-1:undefined).join('，'))
 if(state.dish)meal.word=state.dish==='面条'?'面':state.dish
 return {state,text:clean,continuing,meal:{...meal,cap:state.cap,mild:state.mild,omit:state.omit,allergy:state.allergy,accept:n=>accepts(n,state.omit)}}
}
export function labels(s,groups){
 if(!s)return []
 return [[s.dish,'主食'],[s.cap?s.cap+'元内':'','预算'],[s.minutes?s.minutes+'分钟':'','时间'],[s.mild?'清淡':'','清淡'],[s.bans.length?'排除'+s.bans.map(k=>groups[k][0]).join('、'):'','排除'],[s.omit.length?'不吃'+s.omit.join('、'):'','忌口'],[s.near?'近处优先':'','距离'],[s.cheap?'低价优先':'','低价'],[s.quiet?'人少优先':'','人少']].filter(x=>x[0])
}
