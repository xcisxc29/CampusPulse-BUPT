import saved23 from './bulletins23.mjs'
let math23=saved23, university23=[]
import {westFood,matchWest,order22,why22} from './rank22.mjs'
import {metric} from './graph21.mjs?v=23'
import {posterForm,fields22} from './poster22.mjs'
import {caution,campuses,revise,constraints,eventRow,rank20,relevant} from './context20.mjs'
import {shuttle} from './shuttle19.mjs'
import {enrich,filterMenu,windows19,mealRequest} from './dining19.mjs?v=23'
import {parseLocal,interpret,locateText,matchesTask,pickNear,sequencePlan} from './understand19.mjs?v=23'
import {intent,timing,status} from './intent18.mjs?v=23'
import {budget,clock,moments,evaluate} from './decision17.mjs?v=23'
import {rows,groups,coords} from './data14.mjs?v=23'
import {preset} from './places.mjs'
import {find,describe,timePoint,schedule,atTime} from './find14.mjs?v=23'
import {loadAtlas,pinsFor,focusPin,showRoute,resetMap,fitResults,getGps,frame19,range20} from './map14.mjs?v=23'
import {update,labels,accepts} from './dialog21.mjs?v=23'
import {expand,calendar} from './supply21.mjs'
import seed from './seed21.mjs'
enrich(rows,groups)
expand(rows,groups)
westFood(rows,groups)
const streets={shahe:metric('shahe'),west:metric('west')}
const road=(a,b)=>streets[campus](a,b)
let rotation22=0
let state21=null,history21=[],cityFeed=seed.city
const $=id=>document.getElementById(id)
const esc=s=>String(s??'').replace(/[<>"'&]/g,v=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[v]))
const paths={ai:'M12 2Q12 12 2 12q10 0 10 10 0-10 10-10Q12 12 12 2M20 2v5m-2-2h4',go:'M4 12h16m-6-6 6 6-6 6',star:'M12 3l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',refresh:'M20 10a8 8 0 1 0-1 7M20 4v6h-6',menu:'M4 6h16M4 12h16M4 18h16',route:'M8 5h9a4 4 0 0 1 0 8H7a3 3 0 0 0 0 6h10M8 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M22 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',full:'M4 10V4h6M20 14v6h-6M4 14v6h6M20 10V4h-6',home:'M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0M12 2v5m0 10v5M2 12h5m10 0h5',food:'M4 3v6q0 3 3 3t3-3V3M7 3v18M19 21V3q-5 2-5 11h5',book:'M12 6Q6 3 2 5v14q4-2 10 1 6-3 10-1V5q-4-2-10 1v14',shop:'M3 9l2-6h14l2 6q-2 4-6 1-3 3-6 0-4 3-6-1M5 12v9h14v-9m-9 9v-6h4v6',event:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h2m4 0h2m-8 3h2',service:'M3 7l9-4 9 4v10l-9 4-9-4ZM3 7l9 4 9-4m-9 4v10',people:'M12 8a4 4 0 1 0-8 0 4 4 0 1 0 8 0M2 21q0-6 6-6t6 6M16 4q7 4 0 8m1 3q5 1 5 6'}
const icon=(k,n=18,fill=false)=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)))
const themes={活动:['#7850ba','#f1ebfd','event'],餐饮:['#c65b22','#fff0df','food'],商户:['#0a8269','#e0f5ea','shop'],摊位:['#c14470','#ffeaf2','shop'],自习:['#306bcc','#e8f0ff','book'],服务:['#566579','#edf1f6','service'],人流:['#047e84','#daf5f3','people'],窗口:['#c65b22','#fff0df','food']}
themes.运动=['#087f91','#e8f6fc','event']
themes.地标=['#336b64','#ecf5f3','service']
const tabs=['全部','活动','餐饮','人流','商户','摊位','自习','服务','运动','地标']
const local=location.hostname==='127.0.0.1'
const api=local?'https://campuspulse-bupt.xcisxc.chatgpt.site/walk':'/walk'
const device=localStorage.device14||crypto.randomUUID();localStorage.device14=device
let campus=localStorage.pulseCampus==='shahe'?'shahe':'west',mode='现在',cat='全部',live=[],crowd={},only=false,selected=null,query='',id=0,sync=false,results=[],timer,updated=0
let fav=new Set(JSON.parse(localStorage.saved14||'[]'))
const current=()=>atlas?atlas.t:manualTime?timePoint(mode):atTime(query,timePoint(mode))
const near=k=>!!coords(campus,k)&&!preset[campus][k]
const address=k=>groups[campus][k]?.[0]||'校内'
const age=ts=>Math.max(0,Math.floor((Date.now()-ts)/60000))
const human=ts=>age(ts)?age(ts)+' 分钟前':'刚刚'
const send=async(data)=>{
 const res=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json','X-Pulse':'route'},body:JSON.stringify({campus,...data}),signal:AbortSignal.timeout(16000)})
 if(!res.ok)throw Error((await res.json().catch(()=>({}))).detail||'暂时无法连接，请稍后重试。')
 return data.op==='atlas'?res.blob():res.json()
}
function toast(s){clearTimeout(timer);$('toast').hidden=false;$('toast').textContent=s;timer=setTimeout(()=>$('toast').hidden=true,3400)}
function dialog(t,content){$('title').textContent=t;$('inside').innerHTML=content;$('box').showModal();$('box').scrollTop=0}
$('close').onclick=()=>$('box').close()
$('box').onclose=()=>{if(!$('box').open)$('inside').innerHTML=''}
$('more').onclick=()=>dialog('校园脉搏 · v2.3','<div class="links"><button data-prefs>常用地点与缓冲</button><button data-starter>新生入校指南</button><button data-source>图片来源与许可</button><a href="./trial.html" target="_blank">匿名试用</a></div><p>资料核对日 2026-12-26。校方与学生指南分开标注，动态由同学自愿提供，过期自动隐藏。首页使用高德 JS API。绿色校界和区域点根据校图与道路估算，不代表测绘边界。定位仅在点击后请求，附近坐标通过本站转交高德转换，不写入社区数据库。</p><small>服务端共享限额每分钟 36 次，辅助规划静态底图每日 48 次，路线与检索合计每日 360 次。周边及实景每日 220 次，固定点位按缓存复用。设备随机编号用于限制重复反馈。</small>')
const origin=x=>x.scheduled?'同学预告':x.offers?'晚餐菜单快照':x.land?'校图参考':x.live?'同学发布':x.url.includes('byrdocs')?'学生指南':x.url.includes('bjsc')?'场馆公告':'校方资料'
function population(k){const cr=crowd[k];return mode==='现在'&&!current().specified&&cr&&age(cr.last)<cr.ttl?cr:null}
function info(x,t){
 if(x.unverified&&x.kind22)return '<span class="tag">入场条件待核</span>'
 if(x.unverified)return '<span class="tag">需查空教室</span>'
 if(x.offers){const q=queueAt(x);return '<span class="tag '+(q?'open':'')+'">'+(q?'排队 '+esc(q.queue)+' · '+q.count+' 条':'10 月晚餐快照')+'</span>'}
 if(!x.live&&warning(x))return '<span class="tag hot">现场变动待核</span>'
 if(eventRow(x)&&mode==='明天'&&!t.specified&&x.from===t.day&&x.windows?.[0])return '<span class="tag">明天 '+esc(x.windows[0].join('–'))+'</span>'
 const d=describe(x,t),cr=population(x.place)
 let text=x.land&&cat!=='人流'?'区域参考':d.old?'往期 · '+x.to:cat==='人流'?(cr?cr.level:'暂无反馈'):d.label
 return '<span class="tag '+(cr?.level==='拥挤'&&cat==='人流'?'hot':d.open||x.live||cat==='人流'&&cr?'open':'')+'">'+esc(text)+'</span>'
}
function mark(x){return '<button data-fav="'+x.id+'" aria-label="收藏'+esc(x.name)+'" class="'+(fav.has(x.id)?'saved':'')+'">'+icon('star',17,fav.has(x.id))+'</button>'}

const photos=['BUPT_shahe_library.jpg','BUPT_shahe_canteen.jpg','BUPT_shahe_teaching.jpg','BUPT_shahe_dormitory.jpg','BUPT_shahe_gate.jpg','BUPT_East_Gate_(20220324134533).jpg','West_gate_of_BUPT_(20250305153111).jpg','BUPT_shahe_all.jpg']
const captions=['图书馆远景','食堂与雁北园','教学楼天井','雁南园','南门迎新','东门','西门','教学区全景']
const credit=i=>'<a target="_blank" rel="noreferrer" href="https://commons.wikimedia.org/wiki/File:'+photos[i]+'">'+captions[i]+' · '+([5,6].includes(i)?'N509FZ':'Faranten')+'</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="noreferrer" target="_blank">CC BY-SA 4.0</a>'
const indexOfPic=k=>(campus==='west'?{east:5,westGate:6}:{library:0,food:1,west:1,square:1,parcel:3,gate:4,teaching:7,lab:7,lake:7,smart:2})[k]
function recall22(){
 try{
  const n=JSON.parse(localStorage['walk22'+campus]||'null')
  if(!n||Date.now()<n.due||Date.now()>n.until)return
  return [...rows,...windows19].find(x=>x.id===n.id&&x.c===campus)
 }catch{}
}
function prompt22(){
 const x=recall22()
 if(!x||mode!=='现在')return ''
 return '<div class="recall22"><button data-recall>'+esc(x.name)+' · '+(x.offers?'排队多久？':'人多吗？')+'</button><button data-dismiss aria-label="忽略反馈提醒">×</button></div>'
}
const point=x=>x?.pos||coords(campus,x?.place)
const themes16={周边:['#995909','#fff0dd','shop'],新生:['#00765d','#e8f6ed','book']}
Object.assign(themes,themes16)
let outside=[],topic='美食',gate='all',requestId=0,news=seed.items,noticeAt=0,view='normal',target=null,distances=null,from='library',epoch=0,nearbyLoading=false,outError='',tripDest='',manualTime=false
const scenes=new Map(),legs=new Map()
const addr=k=>k==='all'?'全部校门':k==='gps'?'我的位置':address(k)
const xy=k=>k==='gps'?getGps():coords(campus,k)
const opts=(keys,k)=>keys.map(v=>'<option value="'+v+'" '+(v===k?'selected':'')+'>'+addr(v)+'</option>').join('')
const choices=()=>[...(getGps()?['gps']:[]),...new Set([...Object.keys(preset[campus]),'westGate','gate',...Object.keys(groups[campus]).filter(k=>coords(campus,k))])]
const firstYears=Object.fromEntries(Object.entries(campuses).map(([k,x])=>[k,x.intro]))
const rules=q=>{const r=constraints(q,campus,groups[campus]);if(state21?.text===q){r.ban=new Set(state21.state.bans);r.cheap=state21.state.cheap;r.near||=state21.state.near}return r}
const links=t=>relevant(articles19(),campus,groups[campus],t)
const warning=x=>mode==='现在'&&!current().specified?caution(x,live):''
const queueAt=x=>x.offers?population(x.id):null
const windowAt=(x,base)=>{const floor=base.find(y=>y.place===x.place&&y.dishes&&y.name.includes(x.floor+'层'));return {...x,windows:floor?.windows,detail:x.group+' · '+x.detail}}
let official22=[]
const bj22=date=>new Date(date+288e5).toISOString()
function posted22(x,c){
 const event=Number.isFinite(x.starts)
 const start=event?bj22(x.starts):'',end=event?bj22(x.expires):''
 const item={...x,c,cat:x.kind,live:!event,scheduled:event,hasPhoto:x.hasPhoto,name:x.kind+' · '+address(x.place),detail:x.body,group:address(x.place),url:''}
 if(!event)return item
 return {...item,name:x.body,detail:address(x.place)+' · '+start.slice(5,10)+' '+start.slice(11,16)+' 至 '+(end.slice(0,10)===start.slice(0,10)?'':end.slice(5,10)+' ')+end.slice(11,16),from:start.slice(0,10),to:end.slice(0,10),windows:[[start.slice(11,16),start.slice(0,10)===end.slice(0,10)?end.slice(11,16):'24:00']]}
}
function notices22(feed){
 return (feed.upcoming||[]).flatMap((n,i)=>{
  const c=n.campus,place=Object.keys(groups[c]||{}).find(k=>groups[c][k][0]===n.venue)||(n.venue==='图书馆'?'library':n.venue==='操场'?(c==='west'?'field':'sports'):null)
  if(!place||!/^https:\/\/(?:[a-z0-9-]+\.)*bupt\.edu\.cn\//i.test(n.url))return []
  return [{id:'notice23-'+c+'-'+n.day+'-'+n.a.replace(':','')+'-'+place+'-'+Array.from(n.name).reduce((s,k)=>(31*s+k.charCodeAt(0))>>>0,0),c,place,name:n.name,detail:n.day+' · '+n.a+'–'+n.b+' · '+n.venue+'，报名和具体房间请核对校方原文。',cat:'活动',group:n.venue,from:n.day,to:n.day,windows:[[n.a,n.b]],url:n.url,notice:true}]
 })
}
const scope=()=>[...official22.filter(x=>x.c===campus),...live.filter(n=>n.expires>Date.now()),...rows.filter(x=>x.c===campus)]
const photoOf=x=>x.photo||scenes.get(campus+x.place)?.photo||(indexOfPic(x.place)!=null?'./photo'+indexOfPic(x.place)+'.jpg':'')
const portrait=(x,large=false)=>{
 const src=photoOf(x),n=indexOfPic(x.place),[fg,bg,key]=themes[x.cat]
 if(!src)return large?'':'<div class="badge" style="--color:'+fg+';--light:'+bg+'">'+icon(key,22)+'</div>'
 const by=x.live?'同学现场照片':src.startsWith('./')?credit(n):'高德地图 · '+esc(scenes.get(campus+x.place)?.name||x.name)
 return '<figure class="'+(large?'hero':'thumb')+'"><img loading="lazy" referrerpolicy="no-referrer" src="'+esc(src)+'" alt="'+esc(src.startsWith('./')?captions[n]:x.name)+'">'+(large?'<figcaption>'+by+'</figcaption>':'')+'</figure>'
}
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.closest('figure')?.setAttribute('hidden','')},true)
const menus=['全部','餐饮','活动','周边']
const matches=(x,k)=>k==='全部'||x.cat===k||k==='餐饮'&&(x.cat==='窗口'||x.cat==='商户'&&/餐|咖啡|奶茶|面包|煎饼|汉堡|披萨|面条/.test(x.name+x.tags))
const btn=(k,label)=>'<button data-cat="'+k+'" class="'+(cat===k?'active':'')+'">'+label+'</button>'
let memory20=null,viewport=null,studentFeed=seed.notices,parsed19=null,menuFilter=null,liveFocus='',inputEpoch=0
const cfg19=q=>parsed19?.q===q?parsed19.cfg:parseLocal(q)
const pref19=()=>{try{return JSON.parse(localStorage['prefs19'+campus]||'{}')}catch{return {}}}
function preferences(){
 const cfg=pref19(),option=(label,key)=>'<label>'+label+'<select id="'+key+'"><option value="">未设置</option>'+opts(choices().filter(k=>k!=='gps'),cfg[key])+'</select></label>'
 dialog('常用地点 · '+(campus==='west'?'西土城':'沙河'),'<form id="prefs19">'+option('宿舍','room19')+option('常去的教学楼','class19')+'<label>默认缓冲（分钟）<input id="pad19" type="number" min="0" max="60" value="'+(Number.isInteger(cfg.pad)?cfg.pad:2)+'" required></label><label>默认餐费上限（沙河菜单，可留空）<input id="budget21" type="number" min="1" max="200" value="'+(Number.isInteger(cfg.budget21)&&cfg.budget21>0?cfg.budget21:'')+'"></label><label class="check"><input type="checkbox" id="mild21" '+(cfg.mild21?'checked':'')+'>优先清淡，过滤明显辣味</label><small>仅保存在此浏览器，分校区使用。可选择未设置以清除。</small><button class="green">保存</button></form>')
 $('prefs19').onsubmit=e=>{e.preventDefault();localStorage['prefs19'+campus]=JSON.stringify({room19:$('room19').value,class19:$('class19').value,budget21:+$('budget21').value,mild21:$('mild21').checked,pad:+$('pad19').value});$('box').close();toast('已保存到本机')}
}
const pendingUnknown23=(q,x)=>/插座|充电|电源|安静|空座/.test(q)||/人少|不挤/.test(q)&&!x.signal22
function timeline(list,t){
 const active=list.filter(x=>!x.land&&!x.live&&!warning(x)&&!x.unverified&&describe(x,t).open)
 const events=moments(list.filter(x=>!warning(x)),t)
 const field=list.filter(x=>x.live),queues=campus==='shahe'?windows19.filter(queueAt):[]
 const signals=Object.keys(crowd).filter(k=>population(k)&&groups[campus][k]).sort((a,b)=>crowd[b].last-crowd[a].last)
 const observations=field.length+signals.length+queues.length
 const agenda=list.filter(x=>eventRow(x)&&!x.live&&(!x.from||x.from<=t.day)&&(!x.to||x.to>=t.day)&&!describe(x,t).old)
 const soon=changes19(list,t)
 const block=(title,n,k)=>'<button data-focus="'+k+'" aria-pressed="'+(k==='open'?onlyOpen:liveFocus===k)+'"><b>'+n+'</b>'+title+'</button>'
 const third=observations?block('现场反馈',observations,'live'):agenda.length?block('活动安排',agenda.length,'events'):'<button data-day21="全部"><b>'+new Set(calendar(list,t,schedule).map(e=>e.x.id)).size+'</b>服务日历 ›</button>'
 const metrics='<div class="metrics19">'+block('常规开放',active.length,'open')+block('一小时内变化',soon.length,'soon')+third+'</div>'
 if(onlyOpen||liveFocus)return metrics+'<button class="reset19" data-focus="">‹ 返回全部动态</button>'
 const line=(tag,x,title,label)=>'<button class="line19" data-other="'+x.id+'"><b>'+tag+'</b><span>'+esc(title)+'</span><small>'+esc(label)+'</small></button>'
 const lines=[]
 if(field.length)lines.push(line('现场',field[0],field[0].detail,human(field[0].created)))
 if(queues.length)lines.push('<button class="line19" data-follow="食堂哪个窗口排队最短"><b>排队</b><span>'+esc(queues[0].name)+'</span><small>'+esc(queueAt(queues[0]).queue)+'</small></button>')
 if(signals.length)lines.push('<button class="line19" data-cat="人流"><b>人流</b><span>'+esc(address(signals[0]))+' · '+esc(crowd[signals[0]].level)+'</span><small>'+human(crowd[signals[0]].last)+'</small></button>')
 const hot=agenda.find(x=>x.place!=='film'&&describe(x,t).open)||agenda.find(x=>describe(x,t).open)||agenda.sort((a,b)=>String(a.windows?.[0]?.[0]).localeCompare(String(b.windows?.[0]?.[0])))[0]
 if(hot)lines.push(line(hot.place==='film'?'校外':'活动',hot,hot.name,describe(hot,t).open?'进行中':describe(hot,t).label))
 const bus=shuttle(campus,t)
 const next=events.find(e=>e.x!==hot&&!/校车|班车/.test(e.x.name))
 if(next){
  const {x,when,opens}=next
  lines.push(line(clock(when),x,x.name,(when-t.min)+' 分钟后'+(opens?'开始':'结束')))
 }
 if(bus?.next)lines.push('<button class="line19" data-bus><b>校车</b><span>'+bus.label+' → '+bus.dest+'</span><small>计划 '+bus.next+' ›</small></button>')
 const feature=active.find(x=>x!==next?.x&&x.place!==next?.x.place&&x.cat===((t.min>=660&&t.min<840||t.min>=990&&t.min<1200)?'餐饮':t.min>=1320?'商户':'自习')&&!changes19([x],t).length&&x!==next?.x)
 if(feature&&lines.length<3)lines.push(line('可选',feature,feature.name,'常规时段内 ›'))
 const latest=recent23(t).find(n=>!/初审|名单|已结束|顺利举办|召开|喜报/.test(n.name))
 if(latest)lines.push(link23(latest))
 const link=(observations||agenda.length)?'<button data-day21="全部">服务日历 ›</button>':''
 return metrics+'<section class="feed19 moment23"><div class="now23"><strong>'+(mode==='现在'?'接下来':'时段预览')+'</strong>'+link+'</div>'+lines.slice(0,5).join('')+(!lines.length?'<button class="line19" data-day21="全部">查看全天服务时段 ›</button>':'')+'</section><button class="go19" data-try><span>'+icon('go',16)+' 时间可达地图</span><small>看看还来得及去哪 ↗</small></button>'
}
function recent23(t){
 const a=articles19().filter(n=>n.day<=t.day&&Date.parse(t.day)-Date.parse(n.day)<=30*864e5)
 return [...a.filter(n=>/班车|校车|闭馆|开放时间|停水|运行调整|放假/.test(n.name)),...a.filter(n=>!/班车|校车|闭馆|开放时间|停水|运行调整|放假/.test(n.name))]
}
function link23(n){
 return '<a class="line19" href="'+esc(n.url)+'" target="_blank" rel="noreferrer"><b>公告</b><span>'+esc(n.name)+'</span><small>'+esc(n.day.slice(5))+' 发布 ↗</small></a>'
}

function schedule21(filter='全部'){
 const t=current(),service=scope().filter(x=>!x.live&&!x.land&&!x.past)
 const today=calendar(service,t,schedule)
 const types=['全部','餐饮','商户','服务','自习','运动']
 const lines=today.filter(e=>filter==='全部'||e.x.cat===filter)
 const next=lines.filter(e=>e.hm>=t.hm),before=lines.filter(e=>e.hm<t.hm)
 const entry=({x,hm,opens})=>'<button class="line19" data-other="'+x.id+'"><b>'+hm+'</b><span>'+esc(x.name)+'</span><small>'+(opens?'开始':'结束')+'</small></button>'
 dialog('校园日历 · '+t.day.slice(5),'<section class="daily21"><p>按公布时段整理，不代表实时营业。点击服务查看位置和出处。</p><div class="slots21">'+types.map(v=>'<button data-day21="'+v+'" aria-pressed="'+(v===filter)+'">'+v+'</button>').join('')+'</div><h4>'+t.hm+' 之后 · '+next.length+' 项变化</h4>'+(next.map(entry).join('')||'<p>今天该类服务没有后续安排。</p>')+'<details><summary>更早时段 · '+before.length+'</summary>'+before.map(entry).join('')+'</details>'+bus19(t)+bulletins()+city21()+'</section>')
}
function city21(){
 const today=timePoint('现在').day
 const city=cityFeed.filter(n=>n.day<=today&&Date.parse(today)-Date.parse(n.day)<21*86400000&&/^https:\/\/www\.bjsc\.net\.cn\//.test(n.url))
 return city.length?'<details class="news"><summary>校外 · 北京科学中心近期发布 · '+city.length+'</summary><small>以下为发布日期，活动时间、年龄和预约条件见原文。</small>'+city.map(n=>'<a href="'+esc(n.url)+'" target="_blank" rel="noreferrer">'+esc(n.day.slice(5)+' · '+n.name)+' ↗</a>').join('')+'</details>':''
}
function changes19(list,t){
 return list.filter(x=>!x.land&&!x.live&&(!x.from||x.from<=t.day)&&schedule(x,t)?.some(w=>w.some(h=>{const [a,b]=h.split(':').map(Number);return a*60+b>t.min&&a*60+b<=t.min+60})))
}
function bus19(t){
 const b=shuttle(campus,t)
 if(!b)return ''
 const wait=b.next?b.next+' → '+b.dest:'今日常规班次已结束'
 return '<details class="news schedule19"><summary>校车 · '+wait+'</summary><p>'+t.day+' · '+b.label+'发车<br>'+b.all.join('　')+'</p><small>仅供正常教学日参考，节假日、寒假和临时调度以校方通知为准。请提前 5 分钟候车。</small><button data-station="'+b.place+'">查看候车点</button><a href="'+b.url+'" target="_blank" rel="noreferrer">核对校方时刻表 ↗</a></details>'
}
function articles19(){
 return [...university23.filter(n=>n.campus==='all'||n.campus===campus).map(n=>({...n,source:'校方直连'})),...math23.map(n=>({...n,source:'数学科学学院'})),...news.map(n=>({...n,source:'后勤部'})),...studentFeed.map(n=>({...n,source:'学生处'})),...schoolNews.map(n=>({...n,source:'未来学院'}))].sort((a,b)=>b.day.localeCompare(a.day))
}
function bulletins(){
 const a=articles19()
 if(!a.length)return ''
 return '<details class="news"><summary>校方公告与报道 · '+a.length+'</summary><small>'+(noticeAt?'按发布日期排列':'内置公告快照 · 12 月 27 日')+'，参加条件和有效期见原文。</small>'+a.map(n=>'<a href="'+esc(n.url)+'" target="_blank" rel="noreferrer">'+esc(n.day.slice(5))+' · '+n.source+'　'+esc(n.name)+' ↗</a>').join('')+'</details>'
}
function foodPanel(){
 const f=menuFilter||{}
 const select=(id,title,options,val)=>'<select id="'+id+'" aria-label="'+title+'"><option value="">'+title+'</option>'+options.map(([v,l])=>'<option value="'+v+'" '+(String(v)===String(val)?'selected':'')+'>'+l+'</option>').join('')+'</select>'
 return '<div class="food19"><button data-food class="'+(!menuFilter?'on':'')+'">餐厅与商户</button><button data-menu class="'+(menuFilter?'on':'')+'">窗口菜单 · 50</button></div>'+(menuFilter?'<div class="filters19">'+select('building19','全部餐厅',[['A','风味 A 楼'],['D','教工 D 楼']],f.building)+select('floor19','全部楼层',[...'一二三四五'].map(k=>[k,k+'层']),f.floor)+select('price19','参考价',[...new Set([10,15,20,f.cap].filter(Boolean))].map(k=>[k,k+'元内']),f.cap)+'</div><small class="note19">2026-10-07 晚餐快照 · 价格与供应以现场为准</small>':'')
}
function menuDetail(x){
 if(x.offers)return '<section class="menu19"><b>'+esc(x.group)+' · 晚餐参考价</b><p>2026-10-07 菜单快照，当前供应和价格待核对。</p>'+x.offers.map(([n,p])=>'<div><span>'+esc(n)+'</span><b>¥'+p+'</b></div>').join('')+'</section>'
 if(!x.dishes||campus!=='shahe'||!['square','food'].includes(x.place))return ''
 const floor=x.name.match(/([一二三四五])层/)?.[1]
 return '<button class="reset19" data-floor="'+floor+'" data-building="'+(x.place==='food'?'A':'D')+'">查看本层窗口和参考价 →</button>'
}
function chain19(q,cfg){
 const t=timePoint(mode),spec=timing(q,t),keys=choices(),pref=pref19(),places=locateText(q,keys,addr,pref.room19)
 const optsFor=(k,empty=false)=>'<select required>'+(empty?'<option value="">请选择</option>':'')+opts(keys,k)+'</select>'
 const tripSource=xy(places.start||from)
 const tasks=cfg.tasks.map(k=>({k,candidates:scope().filter(x=>!rules(q).ban.has(x.place)&&!warning(x)&&point(x)&&matchesTask(x,k)&&!describe(x,t).old).sort((a,b)=>Number(!!b.windows)-Number(!!a.windows)||(road(tripSource,point(a))??1e6)-(road(tripSource,point(b))??1e6))}))
 if(tasks.some(g=>!g.candidates.length)){toast('缺少可核实的地点 · '+tasks.filter(g=>!g.candidates.length).map(g=>g.k).join('、'));return}
 const deadline=spec.deadline||(!cfg.size?'':'')
 const due=!!deadline||!cfg.size
 dialog('按顺序办事','<form id="chain19"><small>按输入顺序核对每一站。预计停留可修改，不含实际排队。</small><label id="start19">从哪里出发'+optsFor(places.start||from)+'</label>'+tasks.map(({k,candidates},i)=>'<div class="stop19"><label>'+(i+1)+' · '+k+'<select>'+candidates.map((x,j)=>'<option value="'+j+'">'+esc(x.name)+'</option>').join('')+'</select></label><label>停留（分）<input type="number" min="0" max="120" required value="'+(k==='吃饭'?20:4)+'"></label></div>').join('')+'<label id="finish19">最后到哪里'+optsFor(places.end||(/上课/.test(q)&&pref.class19)||'',true)+'</label><div class="stop19"><label>'+(due?'最早出发':'出发时刻')+'<input id="clock19" required type="time" value="'+clock(spec.start)+'"></label><label>'+(due?'最迟到达<input required type="time" id="deadline19" value="'+deadline+'">':'共几分钟<input required type="number" min="1" max="720" id="duration19" value="'+cfg.size+'">')+'</label></div><label>缓冲（分）<input id="extra19" required type="number" min="0" max="60" value="'+(pref.pad??2)+'"></label><button class="green">核对全程</button></form><div id="chainResult" role="status"></div>')
 const form=$('chain19'),out=$('chainResult')
 let revision=0
 form.oninput=()=>{revision++;out.innerHTML='';form.querySelector('button').disabled=false}
 form.onsubmit=async e=>{
  e.preventDefault()
  const v=++revision,valid=()=>form.isConnected&&v===revision&&$('box').open
  const start=$('start19').querySelector('select').value,end=$('finish19').querySelector('select').value
  const minute=id=>$(id).valueAsNumber/60000
  const now={...t,min:minute('clock19')},limit=due?minute('deadline19')-now.min:+$('duration19').value
  if(limit<=0){out.textContent='请确认当天到达时刻晚于出发时刻。';return}
  const stops=Array.from(form.querySelectorAll('.stop19')).slice(0,-1).map((node,i)=>({x:tasks[i].candidates[+node.querySelector('select').value],stay:+node.querySelector('input').value}))
  const points=[xy(start),...stops.map(s=>point(s.x)),xy(end)],routes=[],pad=+$('extra19').value
  form.querySelector('button').disabled=true
  try{
   for(let i=1;i<points.length;i++){
    if(!valid())return
    out.textContent='核对第 '+i+' 段步行路线…'
    routes.push(await leg(points[i-1],points[i]))
   }
   if(!valid())return
   const r=sequencePlan(stops,routes.map(mins),now,limit,pad,due)
   out.innerHTML='<h3>'+(r.over?'超时 '+r.over+' 分钟':!r.chosen?'营业时段不匹配':r.unknown?'用时足够，营业仍待核实':due?'最晚 '+clock(r.chosen.start)+' 出发':'预计来得及')+'</h3><p>全程 '+r.total+' 分钟，含缓冲 '+pad+' 分钟</p>'+stops.map(({x,stay},i)=>'<p>'+(r.chosen?clock(r.chosen.arr[i])+'　':'')+esc(x.name)+' · 停留 '+stay+' 分'+(!schedule(x,t)?' · 时段待核':'')+'</p>').join('')+(r.chosen?'<p>'+clock(r.chosen.start+r.total-pad)+'　抵达'+esc(addr(end))+'</p>':'')+'<button class="green">查看全程路线</button>'
   out.querySelector('button').onclick=()=>{$('box').close();clear();query=q;$('query').value=q;view='filter';render();drawChain(stops,start,end,routes,r.total)}
   out.scrollIntoView({block:'nearest'})
  }catch{if(valid())out.textContent='路线暂时不可用，未给出到达承诺。'}finally{if(valid())form.querySelector('button').disabled=false}
 }
}
function drawChain(stops,start,end,routes,total){
 sequence={stops,start,end,routes,total}
 const pins=[start,...stops.map(s=>s.x.place),end].map((k,i)=>({key:'path'+i,coords:xy(k),label:addr(k),custom:(i===0?'起':i===stops.length+1?'终':i)+' · '+(stops[i-1]?.x.name||addr(k)),xs:[],color:'#007659',start:true,option:stops[i-1]?.x}))
 pinsFor(pins,p=>p.option?show(p.option):toast(p.label),'filter')
 const line=routes.flatMap(r=>r.line)
 if(line.length)showRoute(line)
 $('heading').textContent='多站路线 · '+total+' 分钟'
 $('summary').textContent=addr(start)+' → '+addr(end)+' · 含停留与缓冲'
 $('pulse').innerHTML='<button data-chain>修改行程</button><button data-reset>退出路线</button>'
 $('cards').innerHTML=stops.map(({x,stay},i)=>'<button class="option18" data-other="'+x.id+'">'+(i+1)+'　'+esc(x.name)+' · '+stay+' 分钟</button>').join('')
}
let sequence=null

let atlas=null,schoolNews=seed.campusNews,onlyOpen=false
function stageTrip(data,params){
 const prior=state21,history=history21;clear();state21=prior;history21=history;atlas={...params,data};view='filter'
 if(innerWidth<=800)main.style.setProperty('--sheet','48%')
 render();fitResults()
}
function showAtlas(){
 const {data,start,end,direct,stay,pad,limit,t}=atlas
 const list=data.map(d=>d.failed?d:{...d,start:t.min,...evaluate(d.x,t,d.first,d.last,stay,pad,limit,atlas.due)}).sort((a,b)=>(a.rank??4)-(b.rank??4)||a.total-b.total)
 results=list.map(d=>d.x)
 $('time').disabled=true
 $('heading').textContent='时间可达地图'
 $('summary').textContent=({one:'单程 · '+addr(start)+'出发',return:'往返 · '+addr(start),via:addr(start)+' → '+addr(end)})[atlas.kind]+' · '+t.day.slice(5)+' '+clock(t.min)+(atlas.due?' 起可出发':' 出发')+(atlas.kind==='via'?' · 直达 '+direct+' 分':'')
 $('pulse').innerHTML='<button data-adjust>更改条件</button><button data-reset>退出试算</button>'
 $('cards').innerHTML='<div class="controls18"><label>到达时限 <strong>'+clock(t.min+limit)+'</strong> · 共 '+limit+' 分钟</label><input id="scale20" aria-label="可用分钟" type="range" min="1" max="'+Math.max(60,limit)+'" value="'+limit+'"><div>'+[5,10,15,30].map(n=>'<button data-budget="'+n+'" aria-pressed="'+(n===limit)+'">'+n+' 分</button>').join('')+'</div><small><span id="network21"></span><br>校内路网按 60 米/分估算，深色为高德候选路线。门禁待核。<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a> · <a download href="./network21.mjs">路网数据 ODbL</a><br>含停留 '+stay+' 分和缓冲 '+pad+' 分'+(atlas.kind==='via'?(direct+pad>limit?' · 直达也可能迟到':' · 直达最晚 '+clock(t.min+limit-direct-pad)):'')+'</small></div>'+list.map((d,i)=>{
  const [label,color]=status(d)
  return '<button class="option18" style="--tone:'+color+'" data-option="'+i+'"><span><b>'+(i+1)+'　'+esc(d.x.name)+'</b><strong>'+label+'</strong></span><small>'+(d.failed?'未取得完整路线 · 可更改条件重试':(d.byDeadline?'最晚出发时 ':'')+clock(d.arr)+' 到达 · '+(d.walk?'步行 '+d.walk+' 分':'同一参考点，楼内另计')+' · 共 '+d.total+' 分'+(d.rank===0?' · 最晚 '+clock(d.latest)+' 走':''))+'</small></button>'
 }).join('')+'<p class="fine18">'+(atlas.due?'到达时限内可延后出发。':'按所选出发时刻试算。')+'余量取到达时限和店铺打烊前的较小值，2 分钟以内标为紧张。仅核对列表中的候选，无门禁与排队实测。</p>'
 atlas.list=list
 const slider=$('scale20')
 slider.oninput=()=>{
  slider.previousElementSibling.textContent='预览至 '+clock(t.min+Number(slider.value))+' · '+slider.value+' 分钟，松开更新地点'
  range20(xy(start),xy(end),{...atlas,limit:Number(slider.value)},true)
 }
 slider.onchange=()=>{atlas.limit=Number(slider.value);render();$('cards').scrollTop=0}
 syncAtlas()
}
function syncAtlas(){
 const {list,start,end}=atlas
 if(target)range20(null,null,{list:[]});else range20(xy(start),xy(end),atlas)
 const pins=list.map((d,i)=>{
  const [label,color]=status(d)
  return {key:'choice'+i,label:d.x.name,short:(i+1)+' · '+(d.failed?'?':d.total+'分'),custom:d.x.name.slice(0,6)+' · '+(d.failed?'待核':d.total+'分'),coords:point(d.x),color,timed:true,xs:[d.x],selected:d.x.id===target?.id,option:d}
 })
 for(let i=pins.length-1;i>0;i--){
  const j=pins.findIndex(p=>p.coords===pins[i].coords)
  if(j>=i)continue
  const keep=pins[i].selected?pins[i]:pins[j]
  const count=(pins[j].count||1)+1
  pins[j]={...keep,count,short:count+'处 · '+(keep.option.failed?'待核':keep.option.total+'分'),custom:count+'处 · '+(keep.option.failed?'待核':keep.option.total+'分')}
  pins.splice(i,1)
 }
 for(const [k,tag] of (atlas.kind==='via'?[[start,'起'],[end,'终']]:[[start,atlas.kind==='one'?'起':'往返']])){
  const p=pins.find(v=>v.coords===xy(k))
  if(p){p.custom=tag+' · '+p.custom;p.short=tag+' '+(p.short||p.custom);continue}
  pins.push({key:k,label:addr(k),short:tag+'点',custom:tag+' · '+addr(k),coords:xy(k),color:'#163a5b',xs:[],start:true})
 }
 $('legend').classList.add('scale18')
 $('legend').innerHTML=[['可去','#007853'],['紧张','#ad6000'],['不符','#bb3540'],['待核','#64748b']].map(([n,c])=>'<span style="--color:'+c+'">'+n+'</span>').join('')
 pinsFor(pins,p=>p.option?openChoice(p.option):toast(p.custom),'filter')
}
function openChoice(d){
 const a=atlas
 show(d.x)
 if(d.line?.length)showRoute(d.line,a.baseline)
 $('routeResult').textContent='单独前往该地点可在上方另选起点。'
 $('sheet').insertAdjacentHTML('afterbegin','<div class="decision18">'+esc(addr(a.start))+' → '+esc(d.x.name)+(a.end?' → '+esc(addr(a.end)):'')+(a.kind==='via'?'<br>蓝色途经 · 灰色虚线直达':'')+'<br><b>'+status(d)[0]+'</b>'+(d.failed?'':' · 步行 '+d.walk+' 分 · 共 '+d.total+' 分')+'</div>')
 if(innerWidth<=800)main.style.setProperty('--sheet','42%')
}
function openAtlas(q='时间可达地图'){
 if($('box').open)$('box').close()
 decide(q,true)
}

function decide(q,many=false){
 if(atlas?.query)q=atlas.query
 const placeKeys=choices(),allowed=scope().filter(x=>!rules(q).ban.has(x.place)&&!warning(x))
 const prev=atlas,cfg=prev?.cfg||cfg19(q),pref=pref19(),places=locateText(q,placeKeys,addr,pref.room19)
 const begin=prev?.start||rules(q).anchor||places.start||from
 const end=prev?.end||(rules(q).ban.has(places.end)?'':places.end)||(/吃饭|用餐/.test(q)?'food':/上课/.test(q)?pref.class19||'':'')
 const kind=prev?.kind||(q==='时间可达地图'?'one':cfg.travel)
 const t=prev?.t||timePoint(mode==='往期'?'现在':mode)
 const spec=timing(q,t)
 const due=prev?.due||!prev&&(spec.deadline||!spec.limit&&/最晚|几点出发|几点走/.test(q))
 const select=(id,k)=>'<select id="'+id+'">'+(id==='end17'?'<option value="">选择目的地</option>':'')+opts(placeKeys,k)+'</select>'
 const input=(name,id,n,max)=>'<label>'+name+'<input type="number" required min="'+(id==='limit17'?1:0)+'" max="'+max+'" id="'+id+'" value="'+n+'"></label>'
 let picks=prev?.data.map(d=>d.x)||(many?pickNear(allowed,cfg,t,xy(begin),kind==='one'?null:xy(kind==='return'?begin:end),point,population,road):results.filter(x=>point(x)&&!x.land&&!x.out&&!x.live&&!warning(x)).slice(0,menuFilter?5:3))
 if(!prev&&menuFilter&&picks.length){
  const all=results.filter(x=>x.offers&&point(x)&&!warning(x))
  const distinct=[...new Map([...all].reverse().map(x=>[x.place,x])).values()].reverse()
  picks=[...distinct,...all.filter(x=>!distinct.includes(x))].slice(0,5)
 }
 if(!picks.length){toast('暂无可计算的候选地点，请核对现场变动和筛选条件');return}
 const pool=[...new Map([...picks,...allowed.filter(x=>!x.land&&!x.live&&point(x)&&!describe(x,t).old&&['商户','餐饮','服务','自习'].includes(x.cat))].map(x=>[x.id,x])).values()]
 const chooser=many?'<details class="choices18"><summary>自选途经地点 · 最多 5 处</summary><button type="button" id="clear18">清空选择</button>'+pool.map((x,i)=>'<label><input type="checkbox" value="'+i+'" '+(picks.some(y=>x.id===y.id)?'checked':'')+'>'+esc(x.name)+'</label>').join('')+'</details>':''
 const timingField=due?'<label>当天最迟到达<input type="time" id="due18" required value="'+(prev?.due?clock(prev.t.min+prev.limit):spec.deadline)+'"></label>':input('总共几分钟','limit17',prev?.limit??spec.limit??(many?15:''),1440)
 const modes='<div class="modes19">'+[['one','单程'],['return','往返'],['via','途经']].map(([v,n])=>'<label><input type="radio" name="trip19" value="'+v+'" '+(v===kind?'checked':'')+'><span>'+n+'</span></label>').join('')+'</div>'
 dialog(many?'时间可达地图':'顺路办事','<form id="plan17">'+modes+'<p>'+esc(q)+' · '+(many?'分别途经 '+picks.length+' 个候选，可自选':'比较 '+picks.length+' 个候选')+'</p><div><label>从哪里出发'+select('begin17',begin)+'</label><label id="endLabel19">最后到哪里'+select('end17',end)+'</label></div><div><label>'+t.day.slice(5)+(due?' 最早出发':' 出发')+'<input type="time" id="time17" required value="'+clock(prev?.t.min??spec.start)+'"></label>'+timingField+'</div><div>'+input('停留（分）','stay17',prev?.stay??((picks.some(x=>x.offers)||/吃饭|用餐/.test(q))&&!/快递/.test(q)?15:4),120)+input('缓冲（分）','pad17',prev?.pad??pref.pad??2,60)+'</div>'+chooser+'<button class="green" id="run17">'+(many?'在地图上查看':'比较高德步行路线')+'</button><small>请确认起终点和北京时间。停留与缓冲可修改，排队和门禁请自行预留。'+(/快递/.test(q)&&/吃饭/.test(q)?'仅算取件后抵达餐厅，未计用餐。':'')+'请预留排队和进楼时间。</small></form><div id="answer17" aria-live="polite"></div>')
 const form=$('plan17'),box=$('answer17')
 const tripKind=()=>form.elements.trip19.value
 const configure=()=>{
  const via=tripKind()==='via'
  $('endLabel19').hidden=!via;$('endLabel19').style.display=via?'grid':'none'
  $('end17').disabled=!via;$('end17').required=via
  form.querySelector('p').textContent=(many?'按地点和时段初筛，最多 5 处':q)+' · '+({one:'只计算去程',return:'回到出发点',via:'办完事后到达终点'})[tripKind()]
 }
 configure()
 let custom=prev?.custom||false
 const recalc=()=>{
  if(!many||custom)return
  const a=$('begin17').value,k=tripKind(),m=$('time17').valueAsNumber/60000
  picks=pickNear(allowed,cfg,{...t,min:m},xy(a),k==='one'?null:xy(k==='return'?a:$('end17').value),point,population,road)
  form.querySelectorAll('[type=checkbox]').forEach(v=>v.checked=picks.some(x=>x.id===pool[+v.value].id))
 }
 form.onchange=e=>{if(e.target.type==='checkbox')custom=true;configure();recalc()}
 
 let rev=0
 if(many)$('clear18').onclick=()=>{custom=true;form.querySelectorAll('[type=checkbox]').forEach(b=>b.checked=false);form.oninput()}
 form.oninput=()=>{rev++;box.innerHTML='';$('run17').disabled=false}
 form.onsubmit=async e=>{
  e.preventDefault()
  if(many){
   picks=Array.from(form.querySelectorAll('[type=checkbox]:checked'),b=>pool[+b.value])
   if(!picks.length||picks.length>5){box.textContent='请选 1 至 5 个地点。';return}
  }
  const token=++rev,valid=()=>token===rev&&form.isConnected&&$('box').open
  const kind=tripKind(),start=$('begin17').value,end=kind==='one'?'':kind==='return'?start:$('end17').value,a=xy(start),b=end?xy(end):null
  const minute=id=>{const [h,m]=$(id).value.split(':').map(Number);return h*60+m}
  const now={...t,min:minute('time17'),hm:$('time17').value,specified:true},stay=+$('stay17').value,pad=+$('pad17').value,max=due?minute('due18')-now.min:+$('limit17').value
  if(max<=0){box.textContent='最迟到达时间须晚于出发时间，请核对当天时刻。';return}
  const params={cfg,custom,query:q,kind,start,end,t:now,stay,pad,limit:max,due:!!due}
  const route=(a,b)=>!b||a===b?{seconds:0,line:[]}:leg(a,b)
  const data=[],missing=[]
  $('run17').disabled=true;box.textContent='正在核对直达路线…'
  try{
   const baseline=await route(a,b),direct=mins(baseline);params.direct=direct;params.baseline=baseline.line
   let limited=false
   for(const x of picks){
    if(!valid())return
    if(limited){missing.push({x,failed:true});continue}
    box.textContent='正在比较 · '+x.name
    try{
     const [r,s]=await Promise.all([route(a,point(x)),route(point(x),b)])
     data.push({x,first:mins(r),last:mins(s),line:[...r.line,...s.line],...evaluate(x,now,mins(r),mins(s),stay,pad,max,!!due)})
    }catch(err){limited=/上限|限额/.test(err.message);missing.push({x,failed:true})}
   }
   if(!valid())return
   const toMap=()=>{$('box').close();stageTrip([...data,...missing],params)}
   if(many||kind!=='via'){toMap();return}

   data.sort((a,b)=>a.rank-b.rank||a.total-b.total)
   const best=data[0]
   box.innerHTML='<h3>'+(!best?'途经路线不足，先看直达':best.rank===0?'建议去'+esc(best.x.name):direct+pad>max?'直达也可能迟到':best?.rank===1?'先确认营业，再决定是否绕行':'建议直达，暂时跳过这件事')+'</h3><p>目标 '+clock(now.min+max)+' 前到 · 直走 '+direct+' 分钟 · 含缓冲最晚 '+clock(now.min+max-direct-pad)+' 出发</p>'+data.map((d,i)=>'<button data-path="'+i+'"><strong>'+esc(d.x.name)+' · '+(d.closed?'时段不符':d.left<0?'超时 '+(-d.left)+' 分钟':d.uncertain?'营业待核':'最晚 '+clock(d.latest)+' 出发')+'</strong><span>'+(d.byDeadline?'最晚出发时 ':'')+clock(d.arr)+' 到店 · 步行 '+d.walk+' 分钟（多走 '+Math.max(0,d.walk-direct)+'）</span><span>含停留与缓冲共 '+d.total+' 分钟 · '+(schedule(d.x,now)?.map(x=>x.join('–')).join(' / ')||'无已知时段')+'</span><b>看路线 →</b></button>').join('')+(data.length<picks.length?'<small>有 '+(picks.length-data.length)+' 条途经路线未返回，未参与推荐。</small>':'')
   box.insertAdjacentHTML('afterbegin','<button id="view18">在地图上对比 →</button>');$('view18').onclick=toMap
   box.onclick=e=>{const link=e.target.closest('[data-path]');if(!link)return;const d=data[+link.dataset.path];$('box').close();show(d.x);if(d.line.length)showRoute(d.line,params.baseline);if(innerWidth<=800)main.style.setProperty('--sheet','35%');$('routeResult').textContent='途经此处步行 '+d.walk+' 分钟，灰色虚线为直达，含停留及缓冲共 '+d.total+' 分钟';toast('经'+d.x.name+' · 步行 '+d.walk+' 分钟')}
   box.scrollIntoView({block:'nearest'})
  }catch(err){if(valid())box.textContent=/限额|上限/.test(err.message)?'路线额度暂时用完，请稍后再试。':'高德路线暂不可用，请稍后重试。'}
  finally{if(valid())$('run17').disabled=false}
 }
}

const isTrip=q=>cfg19(q).type==='trip'
function summaryCards(){
 if(sequence){const {stops,start,end,routes,total}=sequence;if(!target)drawChain(stops,start,end,routes,total);return}
 if(atlas)return showAtlas()
 const t=current(),past=mode==='往期',all=scope()
 $('time').value=mode;$('time').disabled=cat==='周边'||cat==='人流'||cat==='新生'
 $('chips').innerHTML=menus.map((k,i)=>btn(k,['此刻','美食','活动','周边'][i])).join('')+'<button id="extras" class="'+(!menus.includes(cat)?'active':'')+'">'+(menus.includes(cat)?'更多':cat)+' ▾</button>'
 $('star').classList.toggle('on',only);$('around').classList.toggle('on',cat==='新生');$('around').textContent=cat==='新生'?'退出指南':'新生指南';$('around').setAttribute('aria-pressed',cat==='新生')
 let list=all.filter(x=>!!describe(x,t).old===past&&(!x.live||mode==='现在')&&(!only||fav.has(x.id))),why=''
 if(menuFilter&&cat==='餐饮'&&!past){
  list=filterMenu(menuFilter).map(x=>windowAt(x,all))
  if(!isTrip(query)&&(t.specified||/现在|正在|此刻|今晚|中午|明早/.test(query)))list=list.filter(x=>describe(x,t).open||rules(query).queue&&queueAt(x))
 }
 else if(cat==='周边')list=outside
 else if(cat==='新生')list=firstYears[campus].map(k=>all.find(x=>x.place===k&&x.land)).filter(Boolean)
 else if(cat==='人流'){
  list=all.filter(x=>x.land&&(!query||(x.name+x.group).includes(query))).map(x=>({...x,cat:'人流',detail:population(x.place)?population(x.place).count+' 条近期观察 · '+human(population(x.place).last):'暂无反馈 · 点开更新现场情况'}))
  list.sort((a,b)=>(population(b.place)?.last||0)-(population(a.place)?.last||0))
 }else if(query&&!past){
  const task=isTrip(query)&&cfg19(query).tasks.length?[cfg19(query).tasks[0]]:null
  const r=find(task?task[0]:manualTime?query.replace(/(明早|今晚|明天|晚上|下午|上午|早上|今天|[一二两三四五六七八九十0-9]+[点时:：](半|\d{2})?)/g,''):query,list.filter(x=>matches(x,cat)),task?{...t,specified:false}:t,mode==='现在'?crowd:{})
  list=r.result;why=r.reason
  const cfg=cfg19(query),food=cfg.meal
  if(/班车|校车/.test(query))why='点击时刻表查看分校区班次'
  if(isTrip(query)&&cfg.tasks.length&&!list.length)list=all.filter(x=>matchesTask(x,cfg.tasks[0]))
  if(isTrip(query)&&!list.length&&cfg.tasks.length)why='缺少可核实的候选地点'
  const keyword=mealRequest(query).word
  if(keyword&&!isTrip(query)&&!cfg.excludes.length){
   const foodRows=all.filter(x=>x.dishes&&x.dishes.includes(keyword)&&(!t.specified||describe(x,t).open))
   if(foodRows.length){list=foodRows;why='校方推荐菜 · 当日供应待确认'}
  }
  if(cfg.tasks[0]==='饮料'||cfg.excludes.length){
   list=all.filter(x=>!x.past&&cfg.tasks.some(k=>matchesTask(x,k))&&!cfg.excludes.some(k=>matchesTask(x,k)))
   why=cfg.caffeine?'已排除咖啡和奶茶 · 咖啡因含量请核对包装':'已排除 '+cfg.excludes.join('、')
  }
  if(cfg.quiet)list.sort((a,b)=>({空闲:0,一般:1,较忙:3,拥挤:4}[population(a.place)?.level]??2)-({空闲:0,一般:1,较忙:3,拥挤:4}[population(b.place)?.level]??2))
  if(cfg.quiet&&!list.some(x=>population(x.place))&&!why.includes('没有近期'))why+=' · 暂无人流依据'
  if(food.cap&&!menuFilter)why+=' · 无法核实价格是否符合预算'
  if(query.includes('清真')&&campus==='shahe'){list=[];why='没有确认清真标识的窗口'}
  if(cfg.type==='chain'){list=all.filter(x=>cfg.tasks.some(k=>matchesTask(x,k)));why='按顺序办理 · '+cfg.tasks.join(' → ')}
  if(intent(query)==='live'){
   list=list.filter(x=>(x.live||describe(x,t).open)&&['活动','摊位'].includes(x.cat))
   why='仅显示现场发布或符合当前时段的活动'
  }
  if(cfg.type==='study'&&budget(query)){
   const n=budget(query)
   list=list.filter(x=>x.live||schedule(x,t)?.some(([a,b])=>a<=t.hm&&b>=clock(t.min+n)&&t.min+n<1440))
   why='按连续开放 '+n+' 分钟筛选，未计步行和座位'
  }
  if(/附近|离我|最近的/.test(query)&&!Object.values(groups[campus]).some(([n])=>query.includes(n))){
   const ref=xy(from)
   if(ref){
    const [lon,lat]=ref.split(',').map(Number)
    list=list.filter(point).map(x=>{const [x1,y1]=point(x).split(',');return {...x,metres:Math.round(Math.hypot((x1-lon)*85200,(y1-lat)*111000))}}).sort((a,b)=>Math.floor(a.metres/150)-Math.floor(b.metres/150)||b.score-a.score)
    why='以'+addr(from)+'为参照 · '+why
   }
  }
 }else{
  list=list.filter(x=>matches(x,cat)&&(only||!x.land||cat==='地标')&&(!query||(x.name+x.detail).includes(query)))
  list.sort((a,b)=>past?b.to.localeCompare(a.to):describe(a,t).rank-describe(b,t).rank||(a.from||'').localeCompare(b.from||''))
  if(cat==='全部'&&!only&&!past){
   const lead=[],seen=new Set()
   for(const x of list)if(x.live||!seen.has(x.cat)){lead.push(x);seen.add(x.cat)}
   const weight=x=>x.live||x.scheduled?0:describe(x,t).open?(x.cat==='活动'?1:2):describe(x,t).rank+3
   list=[...lead.sort((a,b)=>weight(a)-weight(b)),...list.filter(x=>!lead.includes(x))]
  }
 }
 if(only&&campus==='shahe')list.push(...windows19.filter(x=>fav.has(x.id)))
 const req=rules(query),notice=links(t)
 const ref22=req.anchor||pref19().room19||from
 const meal22=query&&cfg19(query).meal
 const west22=campus==='west'&&query&&!req.events&&!/清真|咖啡|打印|快递|水果|自习|奶茶|校外/.test(query)&&!!(meal22.word||/食堂|吃点|吃饭|吃什么|晚餐|午餐|聚餐|餐厅|烤盘饭|叉烧|羊杂汤|酸菜鱼|肉酱面|烤肉|东坡肉|吊龙|煎烹|关东煮|梅菜扣肉/.test(query))
 if(query&&cat!=='周边'&&!past){
  if(west22&&!meal22.allergy){
   const term=query.match(/叉烧|排骨莲藕汤|肉酱面|东坡肉|吊龙|梅菜扣肉|桂花南瓜|烤盘饭|羊杂汤|关东煮|烧乳鸽|五香炸肉|煎烹|广式叉烧/)?.[0]
   
   const named=query.match(/学一餐厅|学二清真|学宜餐厅|学苑风味|楼上楼|食尚餐厅/)
   const westList=matchWest(all,{...meal22,word:meal22.word||term}).filter(x=>!named||x.name.includes(named[0]))
   if(westList.length||term||meal22.word||named){
    list=westList
    why='校方参考菜 · 当日供应待核'+(meal22.cap?' · 无公开价格，无法确认预算':'')
   }
  }
  if(!menuFilter&&!west22&&state21?.state.omit.length)list=list.filter(x=>accepts(x.name+x.detail,state21.state.omit))
  if(!menuFilter&&state21?.state.allergy){list=[];why='没有可确认过敏原安全的菜单，请向窗口核实。'}
  if(!menuFilter&&/洗衣|打印|配钥匙|修电脑|设备维修|借书|还书|冥想|查空教室|研讨|特藏/.test(query)&&!isTrip(query)){
   const key=query.match(/洗衣|打印|配钥匙|修电脑|设备维修|借书|还书|冥想|查空教室|研讨|特藏/)[0]
   const more=all.filter(x=>!x.land&&!x.past&&!x.live&&x.name.includes(({修电脑:'维修',借书:'借阅'})[key]||key))
   list=[...new Map([...more,...list].map(x=>[x.id,x])).values()]
   const named=Object.keys(groups[campus]).find(k=>query.includes(addr(k)))
   if(named&&list.some(x=>x.place===named))list=list.filter(x=>x.place===named)
   if(more.length)why='校内服务 · 点开查看地点和时段'
  }
  if(req.events&&!/优惠|一折|折扣|特价|班车/.test(query)){
   const wholeDay23=mode==='明天'&&!t.specified&&!/上午|下午|早上|晚上|中午/.test(query)
   const topic=query.match(/讲座|演出|社团|展览|市集|比赛/)?.[0]
   list=all.filter(x=>eventRow(x)&&!(x.place==='film'&&/校内|学校里|校园里/.test(query))&&(!describe(x,t).old||wholeDay23&&x.from===t.day)&&(!x.live||mode==='现在')&&(!x.from||x.from<=t.day)&&(!x.to||x.to>=t.day)&&(!topic||(x.name+x.detail).includes(topic))&&(!/现在|正在|此刻/.test(query)||x.live||describe(x,t).open))
   why=list.length?'符合日期的活动 · 参加条件见详情':'没有已核实的匹配活动，试试查看校方公告'
  }
  if(!menuFilter&&cfg19(query).tasks.includes('自习')&&req.ban.size&&!isTrip(query)){
   list=all.filter(x=>x.cat==='自习'&&!x.past&&!describe(x,t).old)
   why='自习地点 · 座位、插座和安静程度需现场确认'
  }
  list=rank20(list,{...req,quiet:cfg19(query).quiet},xy(req.anchor||from),point,population)
  if(req.near)why='以'+addr(ref22)+'为起点 · 优先按校内路网估算'
  if((req.near||req.anchor||menuFilter||west22||isTrip(query)||cfg19(query).tasks.length)&&!req.events&&!state21?.state.allergy&&!/摊位|商贩|小摊/.test(query)){
   list=order22(list,{campus,source:xy(ref22),point,t,pop:population,warning,req,quiet:cfg19(query).quiet,meal:meal22})
   if(list.length&&rotation22){
    const eligible=list.filter(x=>!x.risk22&&x.open22===list[0].open22)
    if(eligible.length>1){const next=eligible[rotation22%eligible.length];list=[next,...list.filter(x=>x!==next)]}
   }
  }
  if(req.ban.size)why+=' · 已排除'+[...req.ban].map(addr).join('、')
  if(!req.events&&!menuFilter&&mode==='现在'&&!t.specified&&/摊位|商贩|小摊|市集|窗口|摆摊/.test(query)){
   const posts=live.filter(x=>x.expires>Date.now()&&!req.ban.has(x.place)&&(/窗口/.test(query)?x.kind==='窗口':x.kind==='摊位'))
   if(posts.length){list=[...posts,...list.filter(x=>!x.live)];why='优先显示现场发布，点开可确认'}
  }
  if(list.some(warning)){list.sort((a,b)=>Number(!!warning(a))-Number(!!warning(b)));why+=' · 有现场变动，谨慎前往'}
  if(list.some(x=>notice.has(x.place)))why+=' · 有相关公告，请核实'
 }
 const queue23=req.queue&&!meal22?.allergy&&!req.events&&!past&&!distances&&!menuFilter?.allergy&&!!query
 if(queue23&&menuFilter){
  const recent=x=>!!queueAt(x)&&queueAt(x).queue!=='反馈不一'
  list.sort((a,b)=>Number(recent(b))-Number(recent(a)))
 }
 const noQueue23=queue23&&!list.some(x=>queueAt(x)&&queueAt(x).queue!=='反馈不一')
 if(noQueue23&&menuFilter&&!meal22.word&&!/饮料|果汁|甜点|甜品|饮品/.test(query)){
  const mains=new Map(filterMenu({...menuFilter,whole:true}).map(x=>[x.id,x]))
  list=list.filter(x=>mains.has(x.id)&&!/水吧|饮品|果汁|甜品/.test(x.name)).map(x=>({...x,...windowAt(mains.get(x.id),all),price22:Math.min(...mains.get(x.id).offers.map(a=>a[1]))}))
  list=order22(list,{campus,source:xy(ref22),point,t,pop:population,warning,req:{near:true,cheap:req.cheap}})
 }
 const fullList=list
 if(liveFocus==='soon')list=changes19(list,t)
 if(liveFocus==='events')list=list.filter(x=>eventRow(x)&&!x.live&&(!x.from||x.from<=t.day)&&(!x.to||x.to>=t.day))
 if(liveFocus==='live')list=[...(campus==='shahe'?windows19.filter(queueAt):[]),...list.filter(x=>x.live),...all.filter(x=>x.land&&population(x.place)).map(x=>({...x,cat:'人流',detail:population(x.place).level+' · '+human(population(x.place).last)}))]
 if(onlyOpen)list=list.filter(x=>!x.land&&!x.live&&!warning(x)&&!x.unverified&&describe(x,t).open)
 if(viewport)list=list.filter(x=>point(x)&&viewport(point(x)))
 if(distances)list=list.filter(x=>distances.get(x.place)!=null).sort((a,b)=>distances.get(a.place)-distances.get(b.place))
 results=list
 $('heading').textContent=only?'我的收藏':cat==='周边'?'校门之外':distances?'步行可达':query?'推荐地点':past?'往期记录':cat==='全部'?'校园此刻':cat==='餐饮'?'校园美食':cat==='新生'?'新生入校指南':cat
 const count=list.filter(x=>describe(x,t).open).length,valid=Object.keys(crowd).filter(k=>population(k)).length
 $('summary').textContent=distances?rangeText:cat==='周边'?progress+' · 高德检索 · '+(gate==='all'?'按返回校门最短直线距离':'直线距离'):cat==='新生'?'到校、住宿、用餐和办事 · 点开地标查看相关服务':past?'历史资料，不能代表当前供应':query?t.hm+' · '+why:cat==='人流'?'按最近反馈排序 · 未知不代表空闲':cat==='全部'&&!only?(count?count+' 条符合常规时段':'暂无确认开放的服务')+' · '+(valid?valid+' 处有人流反馈':'暂无近期人流反馈'):(list.length+' 条 · '+t.day.slice(5)+' '+t.hm)
 $('pulse').innerHTML=cat==='周边'?'<select id="gate" aria-label="出发校门">'+opts(['all',...gates()],gate)+'</select><select id="topic" aria-label="周边类型">'+['全部',...categories].map(s=>'<option '+(topic===s?'selected':'')+'>'+s+'</option>').join('')+'</select><button data-range>步行筛选</button>':cat==='新生'?'<button data-reset>退出新生模式</button>':query&&list.length?['离图书馆近一点','那里人多吗','带我去'].map(v=>'<button data-follow="'+v+'">'+v+'</button>').join(''):distances?'<button data-range>更改出发点</button><button data-reset>退出筛选</button>':''
 if(distances)$('pulse').innerHTML='<button data-range>更改步行条件</button><button data-unlimit>退出步行筛选</button>'
 if(!distances&&cat!=='周边'&&query&&/附近|离我|最近的/.test(query))$('pulse').innerHTML='<select id="reference" aria-label="附近参考点">'+opts(choices(),from)+'</select><button data-range>查步行时间</button>'
 if(query&&!menuFilter&&!['study','live','chain'].includes(cfg19(query).type)&&cat!=='周边'&&!past&&list.some(x=>point(x)&&!x.land&&!x.live))$('pulse').insertAdjacentHTML('afterbegin','<button data-decide>算顺路</button>')
 if(query&&cfg19(query).type==='chain')$('pulse').innerHTML='<button data-chain>按顺序规划</button>'
 if(menuFilter){$('pulse').innerHTML=query&&list.length?'<button data-decide>核算用时</button>':'';$('time').disabled=true}
 if(query&&cat!=='周边'&&!atlas&&!distances&&!viewport){
  if(list[0]?.score22!=null&&list.filter(x=>!x.risk22&&x.open22===list[0].open22).length>1)$('pulse').insertAdjacentHTML('beforeend','<button data-next22>换一个</button>')
  const chips=[...(menuFilter?['再便宜点','不吃辣']:[]),'近一点',...(list.length&&!req.events?['不要这个地方']:[])]
  $('pulse').insertAdjacentHTML('beforeend',chips.filter(v=>!query.includes(v)).slice(0,menuFilter?1:2).map(v=>'<button data-follow="'+v+'">'+v+'</button>').join('')+'<button data-reset>清除</button>')
 }
 const home=cat==='全部'&&!only&&!past&&!query&&!distances
 if(home)$('summary').textContent=(mode==='现在'?'北京 '+t.hm+' · ':'预览 '+t.day.slice(5)+' '+t.hm+' · ')+(mode==='现在'&&t.min<360?'夜间服务与早间安排':(mode==='现在'&&!live.length&&!valid?'按常规时段整理 · 暂无现场反馈':'按常规时段和现场反馈整理'))
 if(menuFilter)$('summary').textContent=list.length+' 个窗口 · '+list.reduce((a,x)=>a+x.offers.length,0)+' 项参考菜品'+(menuFilter.mild?' · 已排除明显辣味，口味待核':'')
 if(menuFilter){
  const count=list.filter(x=>queueAt(x)&&queueAt(x).queue!=='反馈不一').length
  if(!isTrip(query)&&(t.specified||/现在|正在|此刻|今晚|中午|明早/.test(query)))$('summary').textContent+=' · 按餐厅时段筛选，窗口待核'
  $('summary').textContent+=(menuFilter.whole?' · 主食优先':'')+(req.ban.size?' · 排除'+[...req.ban].map(addr).join('、'):'')+(req.near?' · 靠近'+addr(req.anchor||from):'')+(req.cheap?' · 低价优先':'')
  if(menuFilter.omit?.length)$('summary').textContent+=' · 已按菜名排除'+menuFilter.omit.join('、')+'，配料请另核'
  if(menuFilter.allergy)$('summary').textContent='缺少完整配料及过敏原信息，暂不推荐。'
  if(req.queue&&!menuFilter.allergy)$('summary').textContent=count?count+' 个窗口有反馈 · '+(list[0]?.risk22||!list[0]?.open22?'时段存疑，先核对营业情况':'仅比较近期上报'):'暂无窗口排队反馈，不能判断哪里最快'
 }
 if(viewport){
  $('summary').textContent='取景范围内 · '+list.length+' 条已加载记录'
  $('pulse').innerHTML='<button data-area>更新这个区域</button><button data-allarea>查看全部</button>'
 }
 const noEvent23=req.events&&!list.length&&!past&&!/优惠|校车|班车|折扣/.test(query)
 let extra23=''
 if(noQueue23){
  $('heading').textContent='用餐参考'
  $('summary').textContent=mode==='现在'&&!t.specified?'暂无可靠排队反馈，无法判断哪个窗口最快':'无法预测这个时段的排队情况'
  const open23=order22(all.filter(x=>x.cat==='餐饮'&&x.dishes&&!x.unverified&&!x.past&&!req.ban.has(x.place)&&!warning(x)&&describe(x,t).open),{campus,source:xy(ref22),point,t,pop:population,warning,req:{near:true}})
  const seen=new Set()
  const choices=open23.filter(x=>!x.risk22&&x.walk22!=null&&!seen.has(x.place)&&seen.add(x.place)).slice(0,2)
  const strict=meal22.cap||meal22.mild||meal22.omit?.length||meal22.word||menuFilter?.building||menuFilter?.floor||/清真|过敏/.test(query)
  extra23='<div class="advice23"><b>'+(strict?'保留你的用餐条件':choices.length?'先看附近餐厅':'先查餐厅时段')+'</b><p>'+(strict?'仅按已有菜单和餐厅时段筛选。':'从'+esc(addr(ref22))+'出发，按常规时段和路网估算。')+(list.length?'下方按参考条件排序，排队情况未知。':'')+'</p>'+(!strict?choices.map(x=>'<button class="line19" data-other="'+x.id+'"><span>'+esc(x.name)+'</span><small>约 '+x.walk22+' 分钟 ›</small></button>').join(''):'')+'<button data-day21="餐饮">查看餐饮时段 ›</button></div>'
 }
 if(noEvent23){
  $('pulse').innerHTML='<button data-day21="全部">服务日历</button><button data-reset>清除</button>'
  $('heading').textContent='校园活动'
  $('summary').textContent=t.day.slice(5)+' · 暂无已核实的匹配活动'
  const recreation=all.filter(x=>x.cat==='运动'&&!x.past&&describe(x,t).open&&!warning(x)&&!req.ban.has(x.place)).slice(0,2)
  const options=all.filter(x=>eventRow(x)&&!x.live&&x.from>t.day&&!describe(x,t).old).sort((a,b)=>a.from.localeCompare(b.from)).slice(0,2)
  extra23='<div class="advice23"><b>'+(options.length?'其他日期的活动':recreation.length?'自主活动 · 常规开放时段':'近期校方通知')+'</b>'+(!options.length?recreation.map(x=>'<button class="line19" data-other="'+x.id+'"><span>'+esc(x.name)+'</span><small>查看地点 ›</small></button>').join(''):'')+options.map(x=>'<button class="line19" data-other="'+x.id+'"><span>'+esc(x.name)+'</span><small>'+x.from.slice(5)+' ›</small></button>').join('')+recent23(t).filter(n=>!/初审|名单|已结束|顺利举办|召开|喜报/.test(n.name)).slice(0,1).map(link23).join('')+'<button data-day21="全部">查看服务日历 ›</button><button data-submit23>提供活动海报 ›</button></div>'
 }
 const empty=menuFilter?.allergy?'请向窗口核实原料与交叉接触风险。':req.events&&!list.length?'没有已核实的活动，优惠和班车另列。':req.ban.size&&!list.length?'已排除指定地点，没有符合全部条件的记录。可输入“取消排除”。':viewport?'这个范围没有匹配的地点，试试缩小地图后更新。':liveFocus==='live'?'暂无近期现场反馈。人流未知不代表空闲。':liveFocus==='soon'?'一小时内没有已知变化。':menuFilter?'未匹配菜单，可调整楼层、菜名或预算。':query.includes('清真')&&campus==='shahe'?'沙河教工餐厅二层标注为民族特色，未查到清真认证，请到店核实。':onlyOpen?'当前没有已确认开放的服务，试试调整时间。':intent(query)==='study'&&budget(query)&&!list.length?'没有查到连续开放足够久的自习点，试试其他时段。':nearbyLoading?'正在查询校门附近的地点…':outError|| (only?'本机还没有符合条件的收藏。':distances?'候选路线中没有符合条件的地点，请放宽时间。':cat==='周边'?'附近未返回匹配地点，换个校门或类别试试。':cat==='摊位'||/摊|市集/.test(query)?'暂时没有已确认的现场摊位。<button data-archive>看往期展销</button>':cat==='活动'||/活动|讲座/.test(query)?'这个时段暂无已核实活动。<button data-events>查看近期安排与通知</button>':'没有足够依据，试试其他时段或清除筛选。<button data-reset>返回推荐</button>')
 const chips21=state21&&query&&!distances&&cat!=='周边'?labels(state21.state,groups[campus]):[]
 const active21=chips21.length||history21.length&&query?'<div class="slots21">'+chips21.map(([a,k])=>'<button data-follow="取消'+k+'">'+esc(a)+' ×</button>').join('')+(history21.length?'<button data-follow="撤销">↶ 撤销</button>':'')+'</div>':''
 const campusFeed=cat==='餐饮'&&campus==='shahe'&&!past?foodPanel():cat==='餐饮'&&campus==='west'&&!past&&!query?'<details class="news"><summary>西土城 · 七处餐厅参考菜</summary><small>校方常规安排，寒暑假另计。无公开价格，菜品以现场为准。</small>'+all.filter(x=>x.kind22).map(x=>'<button class="line19" data-other="'+x.id+'"><b>'+esc(x.name.slice(0,3))+'</b><span>'+esc(x.dishes)+'</span><small>查看 ›</small></button>').join('')+'</details>':''
 const newsBlock=req.events&&list.length?'':req.events?bulletins()+city21():cat==='活动'&&!past&&!query?bus19(t)+bulletins()+city21():/班车|校车/.test(query)&&!past?bus19(t):''
 const hero=campus==='west'?6:4
 const launch=(!query&&!only&&!past&&cat==='全部'&&!distances&&!onlyOpen&&!liveFocus&&!live.length&&!viewport)?'<button id="discover" data-explore class="discover"><img src="./photo'+hero+'.jpg" alt=""><span><b>从'+(hero===6?'西门':'南门')+'出发</b><small>探索校外美食、商店和地铁</small></span><i>→</i></button>':''
 $('cards').innerHTML=(!query&&!only&&!past&&cat==='全部'&&!distances&&!viewport?prompt22()+timeline(fullList,t):'') +active21+extra23+newsBlock+campusFeed+(list.map((x,i)=>{
  const cr=x.offers?null:population(x.place),d=distances?.get(x.place)
  const ranked=query&&i<3&&x.score22!=null&&!x.live&&!distances
  const tag22=ranked?i?'备选 '+i:pendingUnknown23(query,x)||x.risk22||x.unverified||!x.open22||west22&&meal22.cap||req.queue&&(!queueAt(x)||queueAt(x).queue==='反馈不一')?'待核实':'首选':''
  const pending23=[/插座|充电|电源/.test(query)?'插座可用性':'',/安静|自习|座位/.test(query)?'空座与安静程度':'',/人少|不挤/.test(query)&&!x.signal22?'现场人流':'',west22&&meal22.cap?'预算':'',noQueue23?'排队时间':''].filter(Boolean)
  const reasons=ranked?'<small class="why22">'+esc(why22(x,addr(ref22)))+'</small>'+(pending23.length?'<small class="pending23">待确认 · '+pending23.join('、')+'</small>':''):''
  return '<article tabindex="0" role="button" data-id="'+x.id+'" class="card'+(ranked&&i===0?' first22':'')+'">'+portrait(x)+'<div class="body"><h3>'+(tag22?'<em class="best22">'+tag22+'</em>':'')+esc(x.name)+'</h3><p>'+esc(x.detail)+'</p>'+reasons+'<div class="line">'+(x.out?'<span class="tag">校外</span>':info(x,t))+'<small>'+esc(x.group)+(x.metres!=null?' · 约 '+x.metres+' 米':'')+(d!=null?' · 步行 '+d+' 分钟':'')+(cr&&cat!=='人流'?' · '+esc(cr.level):'')+'</small></div></div>'+(x.out?'›':mark(x))+'</article>'
 }).join('')||(noEvent23?'':'<div class="empty">'+empty+'</div>'))+launch
 syncPins()
}
function syncPins(){
 if(atlas)return syncAtlas()
 const by=new Map(),tim=current(),notices=links(tim)
 const soon=new Set(changes19(results,tim))
 const priority=x=>x.live||x.scheduled?0:queueAt(x)?1:eventRow(x)&&describe(x,tim).open?2:soon.has(x)?3:4
 const ordered=!results.length&&rules(query).events&&!viewport&&!distances?scope().filter(x=>x.land&&campuses[campus].intro.includes(x.place)):cat==='全部'&&!query?[...results].sort((a,b)=>priority(a)-priority(b)):results
 if(cat==='全部'&&!query&&campus==='shahe'&&!only&&!onlyOpen&&!viewport&&!liveFocus&&!distances&&mode==='现在'){
  const reported=windows19.filter(queueAt)
  if(reported.length)ordered.unshift(...reported)
 }
 for(const x of [target,...ordered])if(x&&point(x)&&!by.has(x.place))by.set(x.place,x)
 const pins=[...by].map(([key,x])=>{
  const cr=population(key),custom=x.offers?(x.building==='D'?'D 楼 · 教工':'A 楼 · 风味'):x.out?x.name:view==='crowd'&&cr?address(key)+' · '+cr.level:distances?.has(key)?address(key)+' · '+distances.get(key)+'分':''
  const floor21=x.floor||x.name.match(/([一二三四五])层/)?.[1]
  const stamp=x.scheduled||x.notice&&x.cat==='活动'?(describe(x,tim).open?'进行中':'预告'):x.live?x.kind:(warning(x)?'待核':queueAt(x)?.queue)||(!x.offers&&cr?.level)||(eventRow(x)&&describe(x,tim).open?'活动中':notices.has(key)?'公告':soon.has(x)?(floor21?floor21+'层':'')+(describe(x,tim).open?'将结束':'将开放'):'')
  const state=x.live?'fresh':soon.has(x)?'urgent19':describe(x,current()).open?'active19':''
  return {key,state,attention:!!stamp,short:stamp?address(key).replace(/学生餐厅|餐厅|食堂/,'').slice(0,Math.max(2,8-stamp.length))+'·'+stamp:x.offers?x.building+' 楼':null,faded:!!target&&key!==target.place,glyph:icon(themes[x.cat][2],13),label:x.out?x.name:address(key),coords:point(x),xs:[x],selected:target?.place===key,custom:stamp?(custom||address(key)).split(' · ')[0]+' · '+stamp:custom,color:view==='crowd'?({空闲:'#159564',一般:'#629c44',较忙:'#e19a29',拥挤:'#d73836'}[cr?.level]||'#849999'):themes[x.cat][0],signal:cr}
 })
 if(cat==='周边'||distances){
  for(const key of distances?[from]:gate==='all'?gates():[gate])
  if(!by.has(key)&&xy(key))pins.unshift({key,custom:'起点 · '+addr(key),label:addr(key),color:'#00755c',xs:[],coords:xy(key),start:true})
 }
 pinsFor(pins,a=>a.start?toast('当前起点 · '+a.label):show(a.xs[0]),cat==='周边'||distances?'filter':view)
}
function render(){summaryCards()}
function clearView(){
 viewport=null;atlas=null;menuFilter=null;sequence=null;liveFocus='';onlyOpen=false;$('legend').classList.remove('scale18');$('legend').innerHTML=''
 clearTimeout(timer);$('toast').hidden=true;
 epoch++;target=null;distances=null;selected=null;only=false;view='normal';$('panel').hidden=true;$('panel').innerHTML='';$('stream').classList.remove('details');$('cards').scrollTop=0;resetMap()
}
function clear(){rotation22=0;state21=null;history21=[];memory20=null;clearView();query='';$('query').value='';mode='现在';cat='全部';manualTime=false;requestId++;nearbyLoading=false;outError=''}
function choose(k,keep=true){
 memory20=null
 if(!keep||k==='周边'||k==='新生'||cat==='周边')clear();else clearView()
 cat=k;view=k==='人流'?'crowd':k==='全部'?'normal':'filter'
 if(k==='人流'||k==='新生')mode='现在';if(!xy(from))from='library'
 if(k==='周边'){from=gate==='all'?'library':gate;around();return}
 if(k==='活动')loadNews()
 render()
}
async function loadNews(){
 if(Date.now()-noticeAt<900000)return
 try{const feed=await send({op:'news'});official22=[...new Map(notices22(feed).map(x=>[x.id,x])).values()];university23=feed.university||[];math23=feed.department?.length?feed.department:saved23;studentFeed=feed.notices?.length?feed.notices:seed.notices;news=feed.items?.length?feed.items:seed.items;schoolNews=feed.campusNews?.length?feed.campusNews:seed.campusNews;cityFeed=feed.city?.length?feed.city:seed.city;noticeAt=Date.now();if(!atlas&&!target)render()}catch{}
}
const gates=()=>campuses[campus].gates
const categories=['美食','地铁','咖啡','购物','药店','公园','打印','水果','奶茶']
const nearbyCache=new Map()
let progress=''
async function around(){
 const n=++requestId,found=new Map()
 const jobs=(topic==='全部'?categories:[topic]).flatMap(t=>(gate==='all'?gates():[gate]).map(g=>[g,t]))
 let done=0,failed=0
 outside=[];nearbyLoading=true;outError='';progress='查询中';render()
 const run=async()=>{
  while(jobs.length&&n===requestId){
   const [g,t]=jobs.shift(),code=campus+g+t
   try{
    let data=nearbyCache.get(code)
    if(!data||Date.now()-data.ts>1800000){
     data={...await send({op:'around',gate:g,topic:t}),ts:Date.now()}
     nearbyCache.set(code,data)
    }
    if(n!==requestId)return
    for(const x of data.items){
     if(t==='打印'&&!/印|图文|复印|文印|标书/.test(x.name))continue
     if(t==='水果'&&!/果|鲜|生鲜/.test(x.name))continue
     if(/成人用品|情趣用品|情趣成人/.test(x.name))continue
     if(found.has(x.id)&&found.get(x.id).metres<=x.meters)continue
     found.set(x.id,{out:true,c:campus,id:'out-'+x.id,place:'out-'+x.id,cat:'周边',name:x.name,pos:x.location,metres:x.meters,detail:(/大学|学院|校区|学校/.test(x.name+x.address)?'可能需要进校许可 · ':'')+(x.address||'地址请在高德核对'),photo:x.photo,hours:x.hours,group:address(g),entry:g})
    }
   }catch(err){failed++;if(/限额|上限/.test(err.message)){failed+=jobs.length;jobs.length=0}}
   if(n!==requestId)return
   done++
   outside=[...found.values()].sort((a,b)=>a.metres-b.metres)
   progress=outside.length+' 处 · 查询中'
   if(done===1||done%4===0){render();if(!target&&!distances&&done===1)fitResults()}
  }
 }
 await Promise.all([run(),run()])
 if(n!==requestId)return
 progress=outside.length+' 处'+(failed?' · '+failed+' 组未返回，可刷新':'')
 if(failed&&!outside.length)outError='周边查询不完整，请稍后刷新或缩小筛选范围。'
 nearbyLoading=false;render();if(!target&&!distances)fitResults()
}
const optionRoute=(k)=>'<select aria-label="出发地点" id="depart">'+opts(choices(),k)+'</select>'
const placeUrl=x=>point(x)?'https://uri.amap.com/marker?position='+point(x)+'&name='+encodeURIComponent(x.out?x.name:x.group):'https://uri.amap.com/search?city=北京&keyword='+encodeURIComponent(x.group)
function back(){
 epoch++;target=null;selected=null;$('panel').hidden=true;$('panel').innerHTML='';$('stream').classList.remove('details');resetMap();render()
 if(!sequence&&(atlas||cat==='周边'||distances||query||viewport))fitResults()
}
function show(x,routeNow=false){
 if(!x)return
 clearTimeout(timer);$('toast').hidden=true
 if($('map').classList.contains('full'))$('full').click()
 epoch++;selected=x.id;target=x
 if(point(x))focusPin(point(x))
 syncPins()
 const k=x.place,p=$('panel'),note=links(current()).get(k),cr=x.offers?queueAt(x):population(k),tim=schedule(x,current())?.map(v=>v.join('–')).join('　'),expired=describe(x,current()).old
 const at=scope().filter(y=>y.place===k&&!y.land&&y.id!==x.id&&!describe(y,current()).old)
 const head='<div class="dh"><button id="back">‹ 返回</button><strong>'+esc(x.out?'校外地点':address(k))+'</strong>'+(x.out?'<span></span>':mark(x))+'</div>'
 const pop=!x.out&&!expired&&mode==='现在'&&!current().specified&&point(x)?'<section class="part"><h3>'+(x.offers?'窗口排队 · '+esc(x.name):'现场人流')+'</h3><p>'+(cr?esc(cr.queue||cr.level)+' · '+cr.count+' 条 · '+human(cr.last):'暂无近期反馈')+'</p><div class="row">'+['空闲','一般','较忙','拥挤'].map((l,i)=>'<button data-level="'+l+'">'+(x.offers?['不用等','5分内','5–10分','10分以上'][i]:l)+'</button>').join('')+'</div><small>点选即反馈 · 同一设备每处限频 · 有效 '+(cr?.ttl||(['library','study'].includes(k)&&!x.offers?30:15))+' 分钟</small></section>':''
 const by=x.out?'高德周边检索 · 营业与出入规则请核实':x.land?'参考校图估算位置，入口请现场核实':(x.live||x.scheduled)?(x.scheduled?'同学预告 · ':'同学实报 · ')+human(x.created)+' · '+x.confirms+' 人确认<div class="row"><button data-vote="confirm">'+(x.scheduled&&Date.now()<x.starts?'信息相符':'还在现场')+'</button><button data-vote="flag">已结束或有误</button></div>':'<a href="'+esc(x.url)+'" target="_blank" rel="noreferrer">'+origin(x)+' ↗</a>'+(x.extra?'　<a href="'+esc(x.extra)+'" target="_blank" rel="noreferrer">学生指南 ↗</a>':'')
 const start=atlas?.start||(x.score22!=null&&(rules(query).anchor||pref19().room19))||(x.out&&gate==='all'&&!distances?x.entry:xy(from)===point(x)?(k==='library'?'food':'library'):from)
 const route=point(x)?'<section class="part"><h3>怎么去</h3><div class="row">'+optionRoute(start)+'<button class="green" data-walk>步行路线</button></div><details id="via"><summary>顺路去这里，比较绕行时间</summary><label>最终目的地<select id="finish">'+opts(choices(),campus==='west'?'main':'yanxi')+'</select></label><button data-detour>比较直达与途经</button></details><p id="routeResult" role="status"></p></section>':''
 p.innerHTML=head+'<div id="sheet"><div id="photo">'+portrait(x,true)+'</div><h2>'+esc(x.name)+'</h2><div class="row">'+(x.out?'<span class="tag">距'+x.group+'约 '+x.metres+' 米 · 直线</span>':info(x,current()))+'<a href="'+placeUrl(x)+'" target="_blank" rel="noreferrer">高德导航 ↗</a><button data-share>分享</button></div><p>'+esc(x.detail)+'</p>'+(x.from?'<p>'+x.from+' 至 '+x.to+'</p>':'')+((tim||x.hours)?'<p class="hours">常规时段　'+esc(tim||x.hours)+'</p>':'')+'<small>'+by+'</small>'+(!x.live&&warning(x)?'<p class="note20">'+warning(x)+'</p>':'')+(note?'<a class="note20" target="_blank" rel="noreferrer" href="'+esc(note.url)+'">相关公告 · '+esc(note.name)+' ↗</a>':'')+pop+route+(at.length?'<section class="part"><h3>这里还有</h3>'+at.map(y=>'<button class="also" data-other="'+y.id+'">'+esc(y.name)+' ›</button>').join('')+'</section>':'')+'</div>'
 $('sheet').querySelector('.part')?.insertAdjacentHTML(x.offers?'afterend':'beforebegin',menuDetail(x));if(x.offers&&menuFilter){
   const clues=[x.group,menuFilter.cap?'参考价不超过 '+menuFilter.cap+' 元':'',menuFilter.mild?'已过滤明显辣味':'',menuFilter.omit?.length?'按菜名过滤'+menuFilter.omit.join('、'):'',queueAt(x)?'有近期排队反馈':'无近期排队反馈'].filter(Boolean)
   $('sheet').querySelector('h2').insertAdjacentHTML('afterend','<div class="note20">匹配依据 · '+esc(clues.join(' · '))+'。供应、配料与实际价格请向窗口核实。</div>')
  }
  p.hidden=false;$('stream').classList.add('details');p.scrollTop=0
 if(innerWidth<=800)main.style.setProperty('--sheet','58%')
 if(x.hasPhoto||!photoOf(x)&&!x.out&&point(x))getPic(x)
 if(routeNow&&point(x))walk(false)
}
async function getPic(x){
 const key=campus+x.place
 try{
  if(x.hasPhoto){const r=await send({op:'image',id:x.id});x.photo='data:image/jpeg;base64,'+r.photo}
  else if(!scenes.has(key)){scenes.set(key,null);const data=await send({op:'scene',place:x.place});scenes.set(key,data.items[0]||null)}
  if(target===x&&$('photo'))$('photo').innerHTML=portrait(x,true)
 }catch{}
}
const inflight=new Map()
function leg(a,b){
 const key=campus+a+'-'+b
 if(!inflight.has(key))inflight.set(key,lookupLeg(a,b).finally(()=>inflight.delete(key)))
 return inflight.get(key)
}
async function lookupLeg(a,b){
 if(!a||!b)throw Error('地点缺少坐标')
 if(a===b)return {seconds:0,distance_m:0,line:[]}
 const key=campus+a+'-'+b,old=legs.get(key)
 if(old&&Date.now()-old.time<180000)return old.r
 let r
 const area=campus
 try{r=await send({origin:a,destination:b})}catch(e){
  if(area!==campus||/限额|上限/.test(e.message))throw e
  await new Promise(ok=>setTimeout(ok,700))
  if(area!==campus)throw e
  r=await send({origin:a,destination:b})
 }
 if(!r.seconds||!r.line?.length)throw Error('未获得完整步行路线')
 legs.set(key,{time:Date.now(),r});return r
}
const mins=r=>Math.ceil(r.seconds/60)
async function walk(compare){
 if(!$('depart'))return
 const start=$('depart').value,end=$('finish').value,place=point(target),v=++epoch,box=$('routeResult')
 const a=xy(start),b=xy(end)
 if(a===place||compare&&(b===place||b===a)){box.textContent='请选不同的起点、途经点和终点。';return}
 box.textContent='正在核对高德步行路线…';box.scrollIntoView({block:'nearest'})
 try{
  const [go,next,direct]=await Promise.all([leg(a,place),compare&&leg(place,b),compare&&leg(a,b)])
  if(v!==epoch)return
  const total=go.seconds+(next?next.seconds:0),extra=direct?Math.ceil(total/60)-mins(direct):0
  const msg=compare?'直达 '+mins(direct)+' 分钟，途经约 '+Math.ceil(total/60)+' 分钟，'+(extra>0?'多走 '+extra+' 分钟':'预计无明显绕行')+'。未计停留和门禁。':addr(start)+'出发 · '+go.distance_m+' 米 · 步行约 '+mins(go)+' 分钟'
  if(!compare&&!target.out&&!target.live&&!target.scheduled){
   try{localStorage['walk22'+campus]=JSON.stringify({id:target.id,due:Date.now()+go.seconds*1000,until:Date.now()+go.seconds*1000+1200000})}catch{}
  }
  box.textContent=msg;showRoute(next?[...go.line,...next.line]:go.line,direct?.line)
  if(innerWidth<=800)main.style.setProperty('--sheet','34%')
  toast(msg);box.scrollIntoView({block:'nearest'})
 }catch(e){if(v===epoch)box.textContent=e.message+'，可在高德核对。'}
}
let rangeText=''
function range(){
 dialog('步行可达地点','<p>从选定起点出发，核对当前列表中直线较近的最多 6 个不同地点，按高德步行时间筛选。校门通行和排队需另留时间。</p><label>从哪里出发'+optionRoute(cat==='周边'?(gate==='all'?outside[0]?.entry||'westGate':gate):from)+'</label><div class="row">'+[5,10,15].map(t=>'<button data-limit="'+t+'">'+t+' 分钟</button>').join('')+'</div>')
}
async function reach(limit){
 const start=$('depart').value,a=xy(start),k=campus
 from=start;$('box').close()
 distances=null;render()
 const [x,y]=a.split(',').map(Number),unique=new Map()
 for(const r of results)if(point(r)&&point(r)!==a){
  const [u,v]=point(r).split(',').map(Number)
  unique.set(r.place,{r,d:road(a,point(r))??Math.hypot((x-u)*85200,(y-v)*111000)*1.45})
 }
 const batch=[...unique.values()].sort((a,b)=>a.d-b.d).slice(0,6)
 const v=++epoch,hits=new Map();let ok=0
 $('summary').textContent='正在查步行路线，请稍候…'
 for(let i=0;i<batch.length;i+=2){
  if(v!==epoch||k!==campus)return
  await Promise.all(batch.slice(i,i+2).map(async({r})=>{try{const t=mins(await leg(a,point(r)));ok++;if(t<=limit)hits.set(r.place,t)}catch{}}))
 }
 if(v!==epoch)return
 distances=hits;rangeText=addr(start)+' · '+limit+' 分钟内 · 核实 '+ok+'/'+batch.length+' 个候选，符合 '+hits.size+' 处'
 if(!ok)rangeText=batch.length?'路线暂未返回，请稍后重试。':'当前无可查询的目的地。'
 render();fitResults()
}
async function search(s){
 const last=target||results[0],raw=s.trim()
 if(query&&/^(换一个|换一家|还有别的吗|换个推荐)[吧吗？?]?$/.test(raw)&&document.querySelector('[data-next22]')){$('query').value=query;document.querySelector('[data-next22]').click();return}
 rotation22=0
 const memory=memory20&&memory20.campus===campus&&Date.now()-memory20.time<90000?memory20:null
 const pick=raw.match(/^第([一二三四五1-5])个(?:怎么样|呢|详情|在哪|如何)?[？?]?$/)
 if(pick){const x=results[(Number(pick[1])||'零一二三四五'.indexOf(pick[1]))-1];$('query').value=query;if(x)show(x);else toast('列表里没有该项');return}
 if(!raw){clear();render();return}
 const undo=/^(撤销|上一步|恢复上一步)$/.test(raw)
 if(undo&&!history21.length){$('query').value=query;toast('没有可撤销的条件');return}
 const old=state21||memory?.state
 const pref=pref19()
 const turn=undo?history21.pop():update(old?.state,raw,campus,groups[campus],memory?.place||(last?addr(last.place):''))
 if(!undo&&!turn.continuing&&campus==='shahe'&&/吃什么|吃点|吃饭|想吃|来份|吃个|晚餐|午餐/.test(raw)&&!/咖啡|上课|早餐|打印|快递/.test(raw)){
  if(pref.budget21&&!turn.state.cap){turn.meal.cap=turn.state.cap=pref.budget21;turn.meal.whole=true}
  if(pref.mild21&&!/吃辣|麻辣|香辣|辣的/.test(raw))turn.meal.mild=turn.state.mild=true
 }
 if(!undo){
  if(turn.continuing&&old)history21=[...history21.slice(-7),old]
  else history21=[]
 }
 const q=turn.text
 if(!/^(带我去|导航|怎么去|那里人多吗|人多吗|排队吗|那边人多吗)/.test(q))state21=turn
 memory20=null
 const follow=turn.continuing&&!!query
 if(query&&last&&/^(带我去|导航|怎么去|那里人多吗|人多吗|排队吗|那边人多吗)/.test(q)){
  $('query').value=query;show(last,!/人多|排队/.test(q))
  if(/人多|排队/.test(q)){const cr=population(last.place);toast(cr?cr.level+' · '+cr.count+' 条反馈':'暂无近期现场反馈')}
  return
 }
 const generation=++inputEpoch,semantic=await interpret(q)
 if(generation!==inputEpoch)return
 semantic.meal=turn.meal
 parsed19={q,cfg:semantic}
 const append=follow&&q.startsWith(query)
 const context=rules(q)
 if(context.anchor&&xy(context.anchor))from=context.anchor
 clearView();manualTime=false;query=q
 if(!q){clear();render();return}
 if(semantic.type==='atlas'){clear();state21=turn;mode=q.includes('明天')?'明天':q.includes('明早')?'明早':q.includes('中午')?'中午':q.includes('今晚')?'今晚':'现在';render();openAtlas(q);return}
 if(semantic.type==='outside'){
  topic=semantic.topic
  gate='all';choose('周边',false);query=q;$('query').value=q;$('query').blur();return
 }
 if(cat==='新生'||cat==='人流'||cat==='周边'){cat='全部';requestId++;nearbyLoading=false;outError=''}
 cat='全部';if(!append)mode=q.includes('明早')?'明早':q.includes('明天')?'明天':q.includes('中午')?'中午':q.includes('今早')?'今早':q.includes('今晚')?'今晚':'现在'
 const food={...semantic.meal}
 if(campus==='shahe'&&['place','trip'].includes(semantic.type)&&!/清真|咖啡|水果|奶茶|自习|打印|地铁|早餐|早饭/.test(q)&&(context.queue||food.word||food.cap||food.mild&&/吃|餐/.test(q)||/晚餐菜单|窗口菜单|食堂菜单|档口|便宜.*吃|吃.*便宜/.test(q))){
  cat='餐饮';menuFilter=food
 }
 $('query').value=query;$('query').blur();view='filter';render()
 if(semantic.type==='chain'){chain19(q,semantic);return}
 if(results[0]&&point(results[0]))focusPin(point(results[0]))
 if(isTrip(q)&&document.querySelector('[data-decide]'))decide(query);else if(isTrip(q)&&!semantic.tasks.length)openAtlas(q)
 if(innerWidth<=800)main.style.setProperty('--sheet','48%')
}

async function refresh(){
 const g=++id,c=campus
 try{
 const [b,s]=await Promise.all([send({op:'board'}),send({op:'status'})])
 if(g!==id||campus!==c)return
 live=b.items.filter(x=>groups[c][x.place]&&themes[x.kind]&&/^[0-9a-f-]{36}$/.test(x.id)).map(x=>posted22(x,c))
 crowd=s;updated=Date.now();sync=true
 }catch{if(g!==id)return;sync=false;crowd={};live=[]}
 $('connection').textContent=sync?'已同步 · '+timePoint('现在').hm:'动态暂不可用'
 render()
}
function start(){
 $('campus').value=campus;localStorage.pulseCampus=campus;clear();from='library';gate='all';live=[];crowd={};sync=false;updated=0
 $('connection').textContent='同步中';loadAtlas(campus,send);render();refresh();loadNews()
}
$('campus').onchange=e=>{campus=e.target.value;start()}
$('refresh').onclick=()=>cat==='周边'?(nearbyCache.clear(),clearView(),around()):refresh().then(()=>toast(sync?'已更新':'连接失败，请稍后重试'))
$('publish').onclick=()=>{
 dialog('发布校园动态 · '+(campus==='shahe'?'沙河':'西土城'),'<form id="post" style="display:grid"><label>地点<select required id="where"><option value="">请选择地点</option>'+Object.keys(groups[campus]).filter(k=>k!=='film').map(k=>'<option value="'+k+'">'+address(k)+'</option>').join('')+'</select></label><label>类型<select id="kind"><option>摊位</option><option>活动</option><option>窗口</option><option>服务</option></select></label>'+fields22+'<label>活动标题或现场情况<textarea id="body" required minlength="3" maxlength="70" rows="3" placeholder="例如，南门外有社团义卖，预计到 17 点"></textarea></label><label>现场照片（可选）<input id="upload" type="file" accept="image/jpeg,image/png,image/webp"></label><label class="check"><input type="checkbox" id="agree">我有权发布此图，照片不含人脸、证件或私人信息。</label><label>有效时间<select id="ttl">'+[15,30,60,120,240].map(m=>'<option value="'+m+'">'+m+' 分钟</option>').join('')+'</select></label><small>仅发布亲眼所见的公共信息。勿填个人信息或联系方式。提交后待审核，过期自动隐藏。设备随机编号用于限频。</small><button type="submit" class="green">提交审核</button><p id="status" role="status"></p></form>')
 const schedulePost=posterForm($('post'),groups[campus])
 $('post').onsubmit=async e=>{
  e.preventDefault()
  const status=$('status'),b=e.target.querySelector('button');b.disabled=true
  try{const payload={op:'publish',...schedulePost(),device,place:$('where').value,kind:$('kind').value,body:$('body').value.trim(),ttl:+$('ttl').value};await send({...payload,photo:await encodePhoto()});$('box').close();toast('已提交审核，暂未公开。')}catch(e){status.textContent=e.message;b.disabled=false}
 }
}
$('form').onsubmit=e=>{e.preventDefault();search($('query').value)}
$('query').oninput=()=>{
 inputEpoch++
 if(!$('query').value&&query){
  const last=target||results[0],prev={state:state21,campus,query,place:last?addr(last.place):'',dish:menuFilter?.word||'',time:Date.now()}
  clear();render();memory20=prev
 }
}
$('star').onclick=()=>{const v=!only;clear();only=v;render()}
$('time').onchange=e=>{clearView();manualTime=true;mode=e.target.value;view=query||cat!=='全部'?'filter':'normal';render()}
$('around').onclick=()=>choose(cat==='新生'?'全部':'新生',false)
$('layer').onclick=()=>dialog('地图与筛选','<div class="pick"><button data-try>时间可达地图</button><button data-area>只看地图范围内</button>'+['全部','活动','餐饮','人流','周边','地标'].map(k=>btn(k,k==='人流'?'人流分布':k==='全部'?'恢复默认':k)).join('')+'<button data-range>步行可达</button></div><p>绿色线为校界参考。绿色下划线表示常规时段内，橙色下划线表示一小时内有时段变化，橙色外框为同学发布。人流图层仅突出有近期反馈的位置，绿色代表空闲，橙红色代表较忙或拥挤。灰色表示未知。</p>')
document.addEventListener('change',e=>{
 if(['building19','floor19','price19'].includes(e.target.id)&&menuFilter){
  Object.assign(menuFilter,{building:$('building19').value,floor:$('floor19').value,cap:+$('price19').value});render()
 }
 if(e.target.id==='reference'){from=e.target.value;render();fitResults()}
 if(['gate','topic'].includes(e.target.id)){query='';$('query').value='';gate=$('gate').value;topic=$('topic').value;from=gate==='all'?'library':gate;clearView();around()}
})
$('cards').onkeydown=e=>{if(e.target.tagName==='ARTICLE'&&e.key==='Enter')e.target.click()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('box').open&&target)back()})
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,article,a');if(!b)return
 const d=b.dataset
 if(d.next22!==undefined){rotation22++;render();$('cards').scrollTop=0;if(results[0]&&point(results[0]))focusPin(point(results[0]));return}
 if(d.submit23!==undefined){$('publish').click();$('kind').value='活动';$('kind').dispatchEvent(new Event('change'));$('event22').querySelector('details').open=true;return}
 if(d.recall!==undefined){const x=recall22();if(x){show(x);$('sheet').querySelector('[data-level]')?.scrollIntoView({block:'center'})}return}
 if(d.dismiss!==undefined){localStorage.removeItem('walk22'+campus);render();return}
 if(d.follow){search(d.follow);return}
 if(d.area!==undefined){
  $('box').close()
  if(target||atlas||sequence){toast('请先返回地点列表');return}
  viewport=frame19()
  if(!viewport){toast('地图加载完成后重试');return}
  view='filter';$('cards').scrollTop=0;render()
 }
 if(d.allarea!==undefined){viewport=null;view=cat==='全部'&&!query?'normal':'filter';render();fitResults()}
 if(d.prefs!==undefined)preferences()
 if(d.day21){schedule21(d.day21);return}
 if(d.bus!==undefined)dialog('两校区班车',bus19(current()).replace('<details ','<details open '))
 if(d.station){$('box').close();show(scope().find(x=>x.place===d.station&&/候车点/.test(x.name))||scope().find(x=>x.place===d.station&&x.land))}
 if(d.chain!==undefined)chain19(query,cfg19(query))
 if(d.focus!==undefined){
  $('cards').scrollTop=0
  onlyOpen=d.focus==='open'&&!onlyOpen;liveFocus=onlyOpen||liveFocus===d.focus||d.focus==='open'?'':d.focus
  view=onlyOpen||liveFocus?'filter':'normal';render()
 }
 if(d.menu!==undefined||d.floor){choose('餐饮',false);menuFilter={floor:d.floor||'',building:d.building||''};render()}
 if(d.food!==undefined)choose('餐饮',false)
 if(b.id==='extras')dialog('更多发现','<div class="pick">'+['商户','摊位','自习','服务','运动','地标','人流','新生'].map(k=>btn(k,k==='新生'?'新生指南':k)).join('')+'<button data-range>步行可达</button></div>')
 if(b.id==='back')back()
 if(d.cat==='周边'){gate='all';topic='美食'}
 if(d.cat){$('box').close();choose(d.cat,!['全部','活动','餐饮'].includes(d.cat))}
 if(d.unlimit!==undefined){clearView();render();if(cat==='周边')fitResults()}
 if(d.reset!==undefined)choose('全部',false)
 if(d.explore!==undefined){gate=campus==='west'?'westGate':'gate';topic='美食';choose('周边',false)}
 if(d.events!==undefined)choose('活动',false)
 if(d.archive!==undefined){clear();mode='往期';choose('摊位')}
 if(d.starter!==undefined){$('box').close();choose('新生',false)}
 if(d.source!==undefined)dialog('照片来源与许可','<p>校园配图来自 Wikimedia Commons，按原许可展示，页面可能裁切预览。校区景观照不代表实时现场。</p>'+photos.map((_,n)=>'<p>'+credit(n)+'</p>').join('')+'<p>高德 POI 照片由接口返回，现场图来自经审核的同学发布。</p>')
 if(d.try!==undefined||d.adjust!==undefined)openAtlas()
 if(d.budget&&atlas){atlas.limit=+d.budget;render();$('cards').scrollTop=0}
 if(d.option!==undefined&&atlas)openChoice(atlas.list[+d.option])
 
 if(d.tomorrow!==undefined){clear();mode=timePoint('现在').min<360?'今早':'明早';render()}
 if(d.decide!==undefined)decide(query)
 
 if(d.id)show(results.find(x=>x.id===d.id))
 if(d.other){if($('box').open)$('box').close();show(scope().find(x=>x.id===d.other))}
 if(d.walk!==undefined)walk(false)
 if(d.detour!==undefined)walk(true)
 if(d.range!==undefined&&nearbyLoading){toast('正在合并各校门结果，完成后即可筛选');return}
 if(d.range!==undefined){$('box').close();range()}
 if(d.limit)reach(+d.limit)
 if(d.fav){if(fav.has(d.fav))fav.delete(d.fav);else fav.add(d.fav);localStorage.saved14=JSON.stringify([...fav]);b.classList.toggle('saved',fav.has(d.fav));b.innerHTML=icon('star',17,fav.has(d.fav));render()}
 if(d.share!==undefined&&target){
  const url=target.out?placeUrl(target):'https://campuspulse-bupt.xcisxc.chatgpt.site/?campus='+campus+'&place='+target.place
  try{await navigator.clipboard.writeText(url);toast('已复制地点链接')}catch{dialog('分享地点','<p>'+esc(url)+'</p>')}
 }
 if(target&&(d.level||d.vote)){
  b.disabled=true
  try{
   await send(d.level?{op:'pulse',place:target.offers?target.id:target.place,level:d.level,device}:{op:d.vote,id:target.id,device})
   if(d.level)localStorage.removeItem('walk22'+campus);back();toast('已收到反馈');await refresh()
  }catch(e){b.disabled=false;toast(e.message)}
 }
})
async function encodePhoto(){
 const f=$('upload').files[0]
 if(!f)return null
 if(!$('agree').checked)throw Error('请确认你拥有照片发布权，且无个人隐私。')
 if(f.size>10000000||!['image/jpeg','image/png','image/webp'].includes(f.type))throw Error('请选择 10 MB 以内的 JPG、PNG 或 WebP。')
 const img=await createImageBitmap(f)
 try{
  const canvas=document.createElement('canvas')
  for(const width of [900,680,480,320]){
   const factor=Math.min(1,width/Math.max(img.width,img.height))
   canvas.width=Math.max(1,Math.round(factor*img.width));canvas.height=Math.max(1,Math.round(factor*img.height))
   canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height)
   const data=canvas.toDataURL('image/jpeg',.74).split(',')[1]
   if(data.length<=100000){
    const raw=atob(data)
    let clean=raw.slice(0,2),i=2
    while(i+4<raw.length){
     const tag=raw.charCodeAt(i+1),n=256*raw.charCodeAt(i+2)+raw.charCodeAt(i+3)
     if(tag===218)return btoa(clean+raw.slice(i))
     if(n<2)break
     if(tag<224||tag===224&&n===16)clean+=raw.slice(i,i+2+n)
     i+=n+2
    }
   }
  }
  throw Error('照片仍然太大，请换一张。')
 }finally{img.close()}
}
window.addEventListener('landmark',e=>show(rows.find(x=>x.c===campus&&x.land&&x.place===e.detail)))
window.addEventListener('notice',e=>toast(e.detail))
window.addEventListener('gpsready',()=>{from='gps';toast('已定位，附近搜索将参考当前位置');if(query)render()})
const grip=$('grip'),main=document.querySelector('main')
let down=0,moved=false
grip.onpointerdown=e=>{down=e.clientY;moved=false;grip.setPointerCapture(e.pointerId)}
grip.onpointermove=e=>{if(!down)return;if(Math.abs(down-e.clientY)>6)moved=true;if(moved)main.style.setProperty('--sheet',Math.min(78,Math.max(15,(innerHeight-e.clientY)/main.clientHeight*100))+'%')}
grip.onpointercancel=grip.onpointerup=()=>{down=0}
grip.onclick=()=>{if(!moved)main.style.setProperty('--sheet',$('stream').clientHeight/main.clientHeight>.55?'32%':'70%')}
const deep=new URLSearchParams(location.search)
if(['west','shahe'].includes(deep.get('campus')))campus=deep.get('campus')
start()
const link=rows.find(x=>x.c===campus&&x.land&&x.place===deep.get('place'))
if(link)show(link)
setInterval(()=>{if(!document.hidden&&!$('box').open){refresh();if(cat==='活动'||cat==='全部')loadNews()}},60000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-updated>30000)refresh()})
