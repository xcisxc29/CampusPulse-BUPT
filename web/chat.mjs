import {names,preset} from './places.mjs'
import {offsets,parse,defaults,hm,mins,choices,legKey,solve,check,title,group} from './engine.mjs'
const $=id=>document.getElementById(id)
const icons={menu:'M4 6h16M4 12h16M4 18h16',send:'M12 20V4m-7 7 7-7 7 7',clock:'M12 7v5l4 2 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',edit:'M12 4H5a2 2 0 0 0-2 2v13q0 2 2 2h13q2 0 2-2v-7M18 3l3 3-10 10-4 1 1-4z',food:'M4 3v6q0 3 3 3t3-3V3M7 3v18M19 21V3q-5 2-5 11h5',book:'M12 6Q6 3 2 5v14q4-2 10 1 6-3 10-1V5q-4-2-10 1v14',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',play:'M5 4l15 8-15 8z',doc:'M5 2h10l4 4v16H5zM9 11h6M9 15h6',check:'M3 12l6 6L21 5',expand:'M4 10V4h6M20 14v6h-6M4 14v6h6M20 10V4h-6',sliders:'M3 7h5m4 0h9M3 17h10m4 0h4M8 5h4v4H8zM13 15h4v4h-4z',spark:'M12 2Q12 12 2 12q10 0 10 10 0-10 10-10Q12 12 12 2M20 2v4m-2-2h4',arrow:'M4 12h16m-6-6 6 6-6 6'}
const icon=(k,n=18)=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.i,el.dataset.i==='spark'?39:18)))
const esc=x=>String(x).replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]))
const local=location.hostname==='127.0.0.1'
const url=local?'https://campuspulse-bupt.xcisxc.chatgpt.site/walk':'/walk'
const clock=()=>new Date(Date.now()+28800000).toISOString().slice(11,16)
const tick=()=>$('clock').textContent='北京时间 '+clock()
tick();setInterval(tick,10000)
const examples=[
 ['clock','最晚几点出发？','12:45 前回图书馆，吃饭 25 分钟','中午12:00从图书馆出发，吃饭25分钟，12:45前回图书馆，提前5分钟到，最晚几点走？'],
 ['food','还可以排多久？','45 分钟吃饭往返，留足 5 分钟','中午12:00从图书馆出发，只有45分钟，吃饭25分钟再回图书馆，预留5分钟'],
 ['book','先自习，再吃饭','晚间两小时，比较两种任务顺序','19:00从图书馆出发，21:00前回图书馆，自习60分钟、吃饭25分钟，提前5分钟到，比较顺序']]
$('templates').innerHTML=examples.map(([i,t,s],j)=>'<button data-case="'+j+'">'+icon(i,21)+'<span><strong>'+t+'</strong><small>'+s+'</small></span>'+icon('arrow')+'</button>').join('')
let campus=localStorage.pulseCampus==='shahe'?'shahe':'west',points,zoom=15,p=null,history=[],walks={},options=[],active=0,wait=false,revision=0,maprev=0,mapurl='',shown=[],pick='',signals=[],notes=[],error='',sample=false
const cache=new Map(),labels=()=>names[campus],name=k=>labels()[k]||'自由离开',campusName=()=>campus==='west'?'西土城':'沙河'
function dialog(t,html){$('mt').textContent=t;$('content').innerHTML=html;$('modal').showModal()}
$('close').onclick=()=>$('modal').close()
$('modal').onclose=()=>{$('content').innerHTML=''}
async function call(data,retry=true){
 const body=JSON.stringify({campus,...data}),old=cache.get(body)
 if(old&&Date.now()-old.at<180000)return old.value
 const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json','X-Pulse':'route'},body,signal:AbortSignal.timeout(14000)})
 if(retry&&[502,503,504].includes(r.status)){
  await new Promise(resolve=>setTimeout(resolve,950))
  if(JSON.parse(body).campus===campus)return call(data,false)
 }
 if(!r.ok)throw Error(r.status===429?'高德查询已达共享限额，请稍后重试。':'高德服务暂时不可用，请稍后重试。')
 const v=data.op==='map'?await r.blob():await r.json()
 cache.set(body,{at:Date.now(),value:v})
 return v
}
const mark=(xy,t,color)=>'<g transform="translate('+xy.join(' ')+')"><circle r="13" fill="'+color+'" stroke="white" stroke-width="3"/><text text-anchor="middle" fill="white" font-size="15" y="5">'+esc(t)+'</text></g>'
const center=()=>campus==='west'?[116.3585,39.9631]:[116.2904,40.1584]
function project([x,y],inv=false){
 const [a,b]=center(),k=512*2**zoom/360
 const lat=t=>Math.asinh(Math.tan(t*Math.PI/180))*180/Math.PI
 return inv?[a+(x-400)/k,Math.atan(Math.sinh((lat(b)-(y-270)/k)*Math.PI/180))*180/Math.PI]:[400+(x-a)*k,270+(lat(b)-lat(y))*k]
}
function trace(steps){
 shown=steps
 const lines=steps.map((s,i)=>{
 const xy=(s.r.line||[]).map(pt=>project(pt.split(',').map(Number)))
 return xy.length>1?'<polyline points="'+xy.join(' ')+'" stroke="'+['#065cdb','#098964','#9b4bc8','#e77829'][i%4]+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="7" stroke-opacity=".82" fill="none"/>':''
 }).join('')
 const ids=steps.length?[...new Set([steps[0].from,...steps.map(x=>x.at)])]:[]
 $('trace').innerHTML=lines+ids.map((id,i)=>mark(project(points[id].split(',').map(Number)),i+1,'#182925')).join('')
 if(steps.length)$('mapbody').innerHTML='<strong>行程地点</strong>'+ids.map((id,i)=>'<button data-point="'+id+'">'+(i+1)+'　'+name(id)+'<span>高德查看 ↗</span></button>').join('')+'<p>编号按首次到访排序。折线来自高德，重叠路段可分段导航。</p>'
 else $('mapbody').innerHTML='<strong>校内地点</strong>'+Object.keys(points).slice(0,4).map(id=>'<button data-point="'+id+'">'+icon('pin',16)+name(id)+'<span>查看 ↗</span></button>').join('')+'<small>L 图书馆　F 食堂 · 建筑入口以现场为准</small>'
}
async function loadMap(){
 const gen=++maprev
 $('maptitle').textContent=campusName()+'校区'
 $('photo').hidden=true;$('trace').style.visibility='hidden';$('load').hidden=false;$('load').textContent='正在加载高德地图…';$('mapstate').textContent='请求中'
 $('openmap').href='https://uri.amap.com/marker?position='+points.library+'&name=北邮图书馆'
 $('minus').disabled=zoom===15;$('plus').disabled=zoom===17
 try{
 const photo=await call({op:'map',zoom})
 if(gen!==maprev)return
 if(!photo.type.startsWith('image/'))throw Error('未获得地图')
 URL.revokeObjectURL(mapurl);mapurl=URL.createObjectURL(photo)
 $('photo').src=mapurl;await $('photo').decode()
 if(gen!==maprev)return
 $('load').hidden=true;$('photo').hidden=false;$('trace').style.visibility='visible';$('mapstate').textContent='高德地图 · '+zoom+' 级'
 trace(shown)
 }catch(e){if(gen===maprev){$('mapstate').textContent='未加载';$('load').innerHTML='高德地图加载失败或已限额<button id="retry">重新加载</button>';$('retry').onclick=loadMap}}
}
$('minus').onclick=()=>{zoom--;loadMap()};$('plus').onclick=()=>{zoom++;loadMap()}
$('expand').onclick=()=>{$('geo').classList.toggle('large');pick='';$('map').style.cursor='';$('maptitle').textContent=campusName()+'校区'}
function reset(){
 revision++;p=null;history=[];options=[];walks={};error='';sample=false;active=0;signals=[];notes=[];busy(false);$('query').value='';$('thread').innerHTML='';$('welcome').hidden=false;$('follow').hidden=true;trace([]);$('shell').classList.remove('show')
}
function init(){
 $('campus').value=campus;localStorage.pulseCampus=campus;points={...preset[campus]};zoom=15;pick='';reset();loadMap()
}
$('campus').onchange=e=>{campus=e.target.value;init()}
$('new').onclick=()=>{reset();$('query').focus()}
$('toggle').onclick=()=>$('shell').classList.toggle(innerWidth<=1120?'show':'hide')
document.addEventListener('click',e=>{if(!e.target.closest('#nav,#toggle'))$('shell').classList.remove('show')})

function busy(v){wait=v;$('send').disabled=v;$('adjust').disabled=v}
function scroll(){
 const el=$('current')
 if(!el)return
 if(innerWidth<=820)el.scrollIntoView({block:'start'})
 else $('scroll').scrollTop=el.offsetTop-$('scroll').offsetTop-8
}
function log(q){
 const last=$('current')
 if(last){const prev=last.querySelector('h2')?.textContent||last.querySelector('.warn')?.textContent||'已更新条件';last.removeAttribute('id');last.textContent=prev;last.className='sub'}
 $('welcome').hidden=true
 $('thread').insertAdjacentHTML('beforeend','<div class="bubble">'+esc(q)+'</div><div id="current" class="answer">正在比较高德步行路线…</div>')
 history.push(q);scroll()
}
const timing=()=>[sample?'示例':p.day?'明天':'今天',hm(p.start)+' – '+hm(p.end),'提前 '+p.reserve+' 分钟'].join(' · ')
const nav=(s)=>'https://uri.amap.com/navigation?from='+points[s.from]+'&to='+points[s.at]+'&mode=walk&src=CampusPulse&callnative=0'
const label=path=>path.filter(t=>t.id!=='end').map(t=>name(t.at)).join(' → ')
function warn(s){$('current').innerHTML='<div class="note warn">'+esc(s)+'</div><button class="pill" data-edit>调整条件</button>';trace([]);scroll()}
async function calculate(){
 if(!p)return
 const gen=++revision
 active=0;error='';walks={};busy(true)
 const missing=[p.origin,p.dest,...p.tasks.map(x=>x.id==='parcel'?'parcel':'')].find(x=>x&&!points[x])
 if(missing){busy(false);warn('请先确认'+name(missing)+'的具体位置。');$('current').insertAdjacentHTML('beforeend','<button class="pill" data-pin="'+missing+'">核位 · '+name(missing)+'</button>');return}
 const issue=check(p)
 if(issue){busy(false);warn(issue);return}
 options=choices(p,points)
 const need=new Map()
 for(const legs of options){
  let from=p.origin
  for(const t of legs){if(from!==t.at)need.set(legKey(from,t.at),{origin:points[from],destination:points[t.at]});from=t.at}
 }
 const jobs=[...need]
 if(jobs.length>10)error='本轮仅按前 10 段路线比较。'
 await Promise.all(jobs.slice(0,10).map(async([key,pair],i)=>{
  try{
   if(!cache.size||!cache.has(JSON.stringify({campus,...pair})))await new Promise(resolve=>setTimeout(resolve,390*i))
   if(gen!==revision)return
   const a=await call(pair)
   if(gen!==revision)return
   if(a.campus!==campus||a.origin!==pair.origin||a.destination!==pair.destination||!(a.duration_s>0&&a.distance_m>0))throw Error()
   walks[key]={...a,min:Math.ceil(a.duration_s/60)}
  }catch(e){if(gen===revision)error=e.message?.includes('限额')?e.message:'部分步行路线未返回，仅比较已知路线。'}
 }))
 if(gen!==revision)return
 busy(false);render();scroll()
}
function render(stay=false){
 const {good,bad}=solve(p,options,walks)
 active=Math.min(active,Math.max(0,good.length-1))
 const best=good[active],problem=bad.filter(x=>typeof x==='object').sort((a,b)=>(b.limit??-1)-(a.limit??-1))[0]
 const limit=best?.limit??problem?.limit
 const meal=p.tasks.find(t=>t.id==='dine')
 const gaps=new Map()
 for(const step of best?.steps||[]){
  if(step.r.inside)continue
  offsets(step.r).forEach((v,i)=>{
   const id=i===0?step.from:step.at
   if(v===null||v>60)gaps.set(id,Math.max(v||0,gaps.get(id)||0))
  })
 }
 const gapText=gaps.size?'<div class="note warn"><b>入口待核实 · 仅按高德路网倒推</b><br>'+[...gaps].map(([id,n])=>name(id)+(n?'与路线端点相距约 '+n+' 米（直线）':'缺少端点信息')+' <button data-pin="'+id+'">重新核位</button>').join('<br>')+'<br>楼门到路网的用时未单独计入，请额外预留时间。</div>':''
 const summary=best?'<h2>'+(p.latest?'最晚 <em>'+hm(best.latest)+'</em> 出发':'预计 <em>'+hm(best.finish)+'</em> 完成')+'</h2><div>'+name(p.origin)+' → '+label(best.steps)+(p.dest?' → '+name(p.dest):'')+'</div><div class="sub">步行与楼内预留 '+best.total+' 分钟 · '+(p.latest?'预计 '+hm(best.finish)+' 完成':'最晚 '+hm(best.latest)+' 出发')+'</div>':'<h2>'+(problem?'当前安排来不及':'路线资料不足')+'</h2>'
 const queue=meal&&limit!=null?'<div class="note '+(!best?'warn':'')+'"><b>'+(limit>=0?(limit===90?'至少可排 ':'最多可排 ')+limit+' 分钟':'不排队也无法完成')+'</b>　假设排队 '+p.queue+' 分钟<input aria-label="排队分钟" type="range" min="0" max="'+Math.max(30,p.queue,Math.min(90,limit+10))+'" value="'+p.queue+'">'+(limit>=0?'<button data-delay="'+limit+'">试试临界值</button>'+(limit<90?'<button data-delay="'+(limit+1)+'">再多 1 分钟</button>':''):'')+'<button data-delay="0">不排队</button></div>':''
 const time=best?'<ol class="timeline"><li><b>'+hm(best.start)+'</b>　'+name(p.origin)+'出发</li>'+best.steps.map(s=>'<li><b>'+hm(s.arrive)+'</b>　'+(s.place?.name||name(s.at))+(s.id==='end'?' · 到达':'')+'<small>'+(s.r.inside?'同楼预留 '+s.r.min+' 分钟':s.r.distance_m+' 米 · 步行约 '+s.r.min+' 分钟 <a target="_blank" rel="noreferrer" href="'+nav(s)+'">导航 ↗</a>')+(s.id==='end'?'':'　'+hm(s.begin)+'–'+hm(s.finish)+' '+title[s.id])+'</small></li>').join('')+'</ol>':''
 const compare=good.length>1?'<strong>比较可行安排</strong>'+good.map((g,i)=>'<button class="option '+(active===i?'chosen':'')+'" data-opt="'+i+'">'+label(g.steps)+' · '+g.total+' 分钟路程 <b>最晚 '+hm(g.latest)+'</b></button>').join(''):''
 const details='<details><summary>计算过程与数据来源</summary><p>设备端分类'+(signals.length?'识别到 '+signals.join('、'):'结合上轮计划')+'。高德返回 '+Object.keys(walks).length+' 段步行路线，逐段向上取整。检查 '+options.length+' 种安排，按可出发时间从晚到早排序。</p><p>以 '+hm(p.end-p.reserve)+' 为目标，反复试算出发分钟，并检查开放、排队和停留时长。最多可排按 '+hm(p.start)+' 出发计算。排队为假设，楼内换层预留 3 分钟。</p>'+[...new Set(Object.values(walks).map(r=>esc(r.source)))].join('<br>')+(best?.steps||[]).filter(s=>s.place).map(s=>'<p><a href="'+esc(s.place.source)+'" target="_blank" rel="noreferrer">'+s.place.name+' · 校方时段 ↗</a> '+s.place.windows.map(w=>w.join('–')).join(' / ')+'</p>').join('')+bad.map(b=>'<p>'+esc(typeof b==='string'?b:label(b.path)+' · '+b.reason)+'</p>').join('')+'</details>'
 const answer='<small>'+timing()+'</small>'+summary+gapText+(error?'<p class="note warn">'+esc(error)+' <button data-retry>重试</button></p>':'')+(!best&&problem?'<div class="note warn">'+problem.reason+'。'+(problem.tip||'请调整时段或减少任务。')+'</div>':'')
 const out='<div class="summary13">'+answer+'</div>'+queue+'<div class="below13">'+compare+time+details+'<small>'+esc(notes.join(' '))+' '+(p.tasks.some(x=>x.id==='parcel')?'快递站营业与取件条件请现场确认。':'')+'按学期常规时段估算，临时调整请核实。</small></div>'
 const el=$('current')
 if(stay){
  const input=el.querySelector('input[type=range]')
  if(input){const box=document.createElement('div');box.innerHTML=out;const src=box.querySelector('input');if(src){
    el.querySelector('.summary13').innerHTML=answer
    el.querySelector('.below13').innerHTML=box.querySelector('.below13').innerHTML
    input.parentElement.className=src.parentElement.className
    input.previousSibling.textContent=src.previousSibling.textContent
    input.parentElement.querySelector('b').textContent=src.parentElement.querySelector('b').textContent
   }else el.innerHTML=out}
 }else el.innerHTML=out
 $('follow').hidden=false;trace(best?.steps||[])
}
async function send(q,example=false){
 if(wait||!q.trim())return
 const mention=q.replace(/研究生宿舍楼?|研究生公寓/g,'雁西园').replace(/在哪里|在哪儿|在哪|位置|怎么走|[？?。]/g,'').trim()
 const matched=Object.entries(labels()).find(([k,t])=>t===mention)
 if(matched){$('query').value='';locate(matched[0]);return}
 const r=parse(q.replace(/\s/g,''),p,mins(clock()),campus)
 $('query').value='';log(q);signals=r.signals;notes=r.notes
 if(r.issue){if(r.issue.startsWith('需要在')||!p&&!/校区|未收录|后天|请选择具体/.test(r.issue))p=r.p;warn(r.issue);return}
 p=r.p
 if(example)sample=true
 await calculate()
}
$('ask').onsubmit=e=>{e.preventDefault();send($('query').value)}
$('query').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('ask').requestSubmit()}}
$('follow').onclick=e=>{if(e.target.tagName==='BUTTON')send(e.target.textContent)}
function selectOptions(id,allow=false){return (allow?'<option value="">自由离开</option>':'')+Object.keys(labels()).map(k=>'<option value="'+k+'" '+(id===k?'selected':'')+'>'+name(k)+(points[k]?'':' · 待核位')+'</option>').join('')}
function adjust(){
 const a=structuredClone(p||defaults(campus,mins(clock())))
 if(!a.tasks.length)a.tasks=[{id:'dine',duration:25}]
 const field=(t,k,v,type='number')=>'<label>'+t+'<input id="f'+k+'" type="'+type+'" required value="'+v+'"></label>'
 dialog('调整计划','<p class="sub">北京时间 · '+(sample?'示例时段':a.day?'明天':'今天')+' · 同一天内</p><form id="fields"><div class="fields"><label>起点<select id="fo">'+selectOptions(a.origin)+'</select></label><label>终点<select id="fd">'+selectOptions(a.dest,true)+'</select></label>'+field('最早出发','start',hm(a.start),'time')+field('截止时间','end',hm(a.end),'time')+field('提前到达（分）','reserve',a.reserve)+field('排队（分）','queue',a.queue)+a.tasks.map(t=>field(title[t.id]+'（分）',t.id,t.duration)).join('')+'<label>计算目标<select id="fl"><option value="1">最晚出发</option><option value="0" '+(!a.latest?'selected':'')+'>按起始时间出发</option></select></label></div><button class="primary">重新计算</button></form>')
 $('fields').onsubmit=e=>{
 e.preventDefault();a.origin=$('fo').value;a.dest=$('fd').value;a.start=mins($('fstart').value);a.end=mins($('fend').value);a.latest=$('fl').value==='1';a.queue=+$('fqueue').value;a.reserve=+$('freserve').value
 a.tasks.forEach(t=>t.duration=+$('f'+t.id).value);p=a;$('modal').close();log('调整计划 · '+timing());calculate()
 }
}
$('adjust').onclick=adjust
function locate(k='library'){
 dialog('核对地点','<select id="location" aria-label="建筑">'+selectOptions(k)+'</select><p class="sub" id="hint"></p><button id="lookup">查高德候选</button><button id="manual">在地图上选点</button><div id="matches"></div><small>只选择校内公共建筑的入口。手动点位仅在本页面使用，切换校区或刷新即清空。</small>')
 const explain=()=>{const id=$('location').value;$('matches').innerHTML=points[id]?'<button data-point="'+id+'">在高德核对 '+name(id)+' ↗</button>':'';$('hint').textContent=(id==='yanxi'?'雁西园（研究生宿舍楼）已建成，位于沙河校区西南侧。':id==='parcel'?(campus==='west'?'快递站在北门附近、经管楼北侧。':'快递站在西门附近、运动场西侧。'):'')+(points[id]?'已有候选位置，请核对入口。':'暂无已确认位置。')}
 explain();$('location').onchange=explain
 $('lookup').onclick=async()=>{
  const id=$('location').value,box=$('matches')
  box.textContent='检索中…'
  const key=group(campus,id)
  try{const res=await call({group:campus==='shahe'&&!key.startsWith('shahe_')?'shahe_'+key:key})
   if(id!==$('location')?.value)return
   const terms=id==='yanxi'?/雁西园|研究生宿舍/:id==='parcel'?/驿站|快递/:['j1','j2','j3','j4','smart','teaching'].includes(id)?new RegExp(name(id)):null
   const list=res.candidates.filter(item=>!terms||terms.test(item.name))
   box.textContent=list.length?'请核实名称与地址后选择':'没有可靠匹配，请手动选点。'
   for(const item of list){const b=document.createElement('button');b.textContent=item.name+' · '+item.address;b.onclick=()=>choose(id,item.location);box.append(b)}
  }catch{box.textContent='查询失败或已限额。请核实后手动选点。'}
 }
 $('manual').onclick=()=>{
  if($('photo').hidden){$('matches').textContent='请等待真实地图加载后再选点。';return}
  pick=$('location').value;$('modal').close();$('geo').classList.add('large');$('maptitle').textContent='点选'+name(pick)+'入口';$('map').style.cursor='crosshair'
 }
}
function choose(id,pos){
 if(Object.entries(points).some(([a,v])=>a!==id&&v===pos)){dialog('请重新核位','不同建筑不能使用相同坐标。');return}
 points[id]=pos;$('modal').close();trace([])
 if(p&&p.tasks.length){log('已核对'+name(id)+'，重新计算');calculate()}
}
$('map').onclick=e=>{
 if(!pick||$('photo').hidden)return
 const r=$('map').getBoundingClientRect(),coords=project([(e.clientX-r.x)*800/r.width,(e.clientY-r.y)*540/r.height],true).map(x=>x.toFixed(6)).join(',')
 const id=pick;pick='';$('geo').classList.remove('large');$('maptitle').textContent=campusName()+'校区';$('map').style.cursor=''
 dialog('确认'+name(id)+'入口','<p>高德坐标 '+coords+'</p><p>请确认是校内公共建筑入口。</p><button class="primary" id="yes">使用该位置</button>');$('yes').onclick=()=>choose(id,coords)
}
$('poi').onclick=$('locate').onclick=()=>locate()
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||wait)return
 const d=b.dataset
 if(d.case!==undefined){reset();send(examples[+d.case][3],true)}
 if(d.edit!==undefined)adjust()
 if(d.pin)locate(d.pin)
 if(d.retry!==undefined)calculate()
 if(d.opt!==undefined){active=+d.opt;render();scroll()}
 if(d.delay!==undefined){p.queue=+d.delay;active=0;render();scroll()}
 if(d.point)window.open('https://uri.amap.com/marker?position='+points[d.point]+'&name='+encodeURIComponent(name(d.point)),'_blank','noopener,noreferrer')
})
$('thread').oninput=e=>{if(e.target.type==='range'){p.queue=+e.target.value;active=0;render(true)}}
init()


const arrival=new URLSearchParams(location.search).get('to')
if(arrival&&Object.hasOwn(preset[campus],arrival)){
 dialog('前往'+name(arrival),'<label>选择起点　<select id="startHere">'+Object.keys(points).filter(k=>k!==arrival&&points[k]).map(k=>'<option value="'+k+'">'+name(k)+'</option>').join('')+'</select></label><p><button class="pill" id="goHere">查看高德步行路线</button></p><p id="leg"></p>')
 $('goHere').onclick=async()=>{
  const from=$('startHere').value,leg=$('leg'),button=$('goHere'),s={from,at:arrival}
  button.disabled=true;leg.textContent='正在查询…'
  try{
   const r=await call({origin:points[from],destination:points[arrival]})
   if(!leg.isConnected||r.origin!==points[from]||r.destination!==points[arrival]||!(r.duration_s>0))throw Error()
   trace([{...s,r}]);leg.innerHTML=name(from)+' → '+name(arrival)+'，约 '+r.distance_m+' 米，步行 '+Math.ceil(r.duration_s/60)+' 分钟。关闭弹窗查看地图。'
  }catch{leg.textContent='路线暂不可用，请在高德核对。'}
  finally{button.disabled=false;if(leg.isConnected&&points[arrival])leg.innerHTML+='<p><a href="'+nav(s)+'" target="_blank" rel="noreferrer">打开高德导航 ↗</a></p>'}
 }
}
