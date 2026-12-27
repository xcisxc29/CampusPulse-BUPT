import {bounds,land} from './geo15.mjs'
import {coords} from './data14.mjs'
const $=id=>document.getElementById(id),root=$('stage')
let view='normal',heat=[],gps=null
let map,c='west',items=[],action,sdk,marks=[],border=[],signature='',revision=0,query,route,here,ready=false
const base=location.hostname==='127.0.0.1'?'https://campuspulse-bupt.xcisxc.chatgpt.site':location.origin
const center=()=>c==='west'?[116.35805,39.96153]:[116.28977,40.15804]
function initial(){
 const mobile=root.clientWidth<=800,sz=c==='west'?[460,660,16.6]:[810,760,16.3]
 return Math.min(18,sz[2]+Math.log2(Math.max(.22,Math.min((root.clientWidth-(mobile?34:130))/sz[0],(root.clientHeight-(mobile?65:112))/sz[1]))))
}
function locate(){if(map){map.setZoomAndCenter(initial(),center(),true);draw()}}
function mount(){
 if(!map)return
 if(here){map.remove(here);here=null;gps=null}
 if(border.length)map.remove(border)
 clearRoute()
 const path=bounds[c]
 border=[new AMap.Polygon({path,strokeColor:'#007b60',strokeWeight:2.6,strokeOpacity:.94,fillColor:'#edfff4',fillOpacity:.18,bubble:true,zIndex:5}),new AMap.Polygon({path:[[[115,39],[118,39],[118,42],[115,42]],path.slice().reverse()],strokeWeight:0,strokeOpacity:0,fillColor:'#758987',fillOpacity:.14,bubble:true,zIndex:4})]
 map.add(border);signature='';locate()
}
function draw(){
 if(!map)return
 const z=map.getZoom(),detail=z>=17.15,all=land[c],by=new Map(items.map(x=>[x.key,x]))
 let candidates=[...new Set([...items.filter(x=>x.timed).map(x=>x.key),...items.filter(x=>x.selected).map(x=>x.key),...items.filter(x=>x.attention||x.start||x.xs.some(t=>t.live)).map(x=>x.key),...($('query').value||!document.querySelector('[data-cat="全部"].active')?by.keys():[]),...Object.keys(all),...by.keys()])]
 if(view!=='normal')candidates=candidates.filter(k=>by.has(k))
 else if(z<17.25)candidates=candidates.filter((k,i)=>i<14||by.get(k)?.selected||by.get(k)?.xs.some(x=>x.live))
 const used=[],out=[]
 for(const k of candidates){
  const a=by.get(k),v=a?.coords||coords(c,k)
  if(!v)continue
  const title=all[k]?.[0]||a.label.replace(' · 区域',''),point=v.split(',').map(Number),p=map.lngLatToContainer(point)
  const active=!!a?.selected,live=a?.xs.some(t=>t.live),num=a?.xs.length||0
  const mobile=root.clientWidth<=600,compact=mobile&&z<17.25
  const short=compact?title.replace('沙河图书馆','图书馆').replace('南区学生餐厅','南区餐厅').replace('公共教学楼','教学楼').replace('雁北园生活区','雁北园'):title
  const text=(mobile&&a?.short||a?.custom||short).slice(0,a?.timed?14:compact?(a?.attention?11:9):14)
  const w=(mobile?12:17)+text.length*(mobile?11:12)+(a&&!a.timed?12:0)
  const important=a?.attention||a?.timed||a?.start||Object.keys(all).indexOf(k)<12||a?.xs.some(t=>t.live)
  const dy=(a?.timed||a?.short?[0,14,-14,27,-27,40,-40,54,-54]:important?[0,15,-15,27,-27]:[0]).find(offset=>!used.some(([x,y,l])=>Math.abs(p.y+offset-y)<(mobile?26:30)&&Math.abs(p.x-x)<(w+l)/2+3))
  if(dy===undefined&&!active)continue
  used.push([p.x,p.y+(dy||0),w]);out.push({k,a,point,text,active,live,dy:dy||0,important})
 }
 const sig=c+view+out.map(o=>o.k+o.point+o.text+o.active+o.a?.color+o.live+o.dy+o.a?.label+o.a?.state+o.a?.faded).join('|')
 if(sig===signature)return
 signature=sig
 if(marks.length)map.remove(marks)
 marks=out.map(({k,a,point,text,active,live,dy,important})=>{
  const el=document.createElement('button')
  el.className='station'+(important?' primary':'')+(dy>0?' down':dy<0?' up':'')+(a?' topic':'')+(a?.timed?' timed':'')+(active?' picked':'')+(live?' fresh':'')+(a?.faded?' faded':'')+' '+(a?.state||'')
  el.style.setProperty('--tone',a?.color||'#315a55')
  el.textContent=text
  if(a?.glyph&&view!=='crowd'){el.insertAdjacentHTML('afterbegin',a.glyph);el.classList.add('symbol')}
  el.setAttribute('aria-label',a?.label||text);el.title=(a?.label||text)+(a?.state==='active19'?' · 常规开放':a?.state==='urgent19'?' · 一小时内变化':'')
  el.setAttribute('aria-pressed',String(active))
  const marker=new AMap.Marker({position:point,content:el,anchor:'center',offset:new AMap.Pixel(0,dy),zIndex:active?180:live?150:a?120:100,bubble:false})
  const open=()=>{const hit=items.find(i=>i.key===k);if(hit)action(hit);else window.dispatchEvent(new CustomEvent('landmark',{detail:k}))}
  marker.on('click',open);el.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();open()}}
  return marker
 })
 map.add(marks)
}
export function resetMap(){clearRange();clearRoute();locate()}
export function pinsFor(list,click,type='normal'){
 items=list;action=click;view=type
 if(map&&heat.length){map.remove(heat);heat=[]}
 if(map&&type==='crowd'){
  heat=list.filter(a=>a.signal).map(a=>new AMap.Circle({center:a.coords.split(',').map(Number),radius:48,fillColor:a.color,fillOpacity:.3,strokeWeight:0,strokeOpacity:0,bubble:true}))
  if(heat.length)map.add(heat)
 }
 draw()
}
export function fitResults(){
 if(map&&items.length){
  const points=items.map(x=>x.coords.split(',').map(Number)),axis=i=>points.map(a=>a[i])
  const x=axis(0),y=axis(1),dx=Math.max(...x)-Math.min(...x),dy=Math.max(...y)-Math.min(...y)
  const z=Math.min(16.6,Math.max(12,Math.log2(Math.min(Math.max(155,root.clientWidth-190)/Math.max(.0005,dx),Math.max(130,root.clientHeight-155)*.76/Math.max(.0005,dy))*360/256)))
  map.setZoomAndCenter(z,[(Math.max(...x)+Math.min(...x))/2,(Math.max(...y)+Math.min(...y))/2],true);draw()
 }
}
export const getGps=()=>gps
export function frame19(){
 if(!map||!ready)return null
 const bounds=map.getBounds(),sw=bounds.getSouthWest(),ne=bounds.getNorthEast()
 return value=>{const [x,y]=value.split(',').map(Number);return x>=sw.lng&&x<=ne.lng&&y>=sw.lat&&y<=ne.lat}
}

export function focusPin(pos){
 clearRoute()
 if(!map||!pos)return
 map.setZoomAndCenter(Math.max(map.getZoom(),17.25),pos.split(',').map(Number),false,320)
}
let comparison=null
function clearRoute(){if(comparison){map.remove(comparison);comparison=null}if(route){map.remove(route);route=null}}
export function showRoute(line,baseline){
 if(!map)return
 clearRoute()
 route=new AMap.Polyline({path:line.map(p=>p.split(',').map(Number)),strokeColor:'#175fee',strokeWeight:6,outlineColor:'#fff',isOutline:true,showDir:true,zIndex:25})
 if(baseline?.length>1){
  comparison=new AMap.Polyline({path:baseline.map(p=>p.split(',').map(Number)),strokeColor:'#526677',strokeWeight:5,strokeStyle:'dashed',strokeDasharray:[8,6],zIndex:22})
  map.add(comparison)
 }
 map.add(route);map.setFitView(comparison?[route,comparison]:[route],false,root.clientHeight<460?[50,48,63,35]:[85,70,150,70],18)
}
async function start(){
 const {key}=await query({op:'sdk'})
 if(!key)throw Error()
 window._AMapSecurityConfig={serviceHost:base+'/_AMapService'}
 await new Promise((ok,no)=>{
  const s=document.createElement('script');s.src='https://webapi.amap.com/maps?v=2.0&key='+encodeURIComponent(key)
  s.onload=ok;s.onerror=no;document.head.append(s)
 })
 map=new AMap.Map('stage',{viewMode:'2D',center:center(),zoom:initial(),zooms:[12,20],features:['bg','road','building'],resizeEnable:true,rotateEnable:false,pitchEnable:false,showIndoorMap:false,animateEnable:true,keyboardEnable:true})
 map.on('zoomend',draw)
 map.on('complete',()=>{ready=true;root.classList.add('ready');$('loading').hidden=true;draw()})
 mount()
}
export async function loadAtlas(campus,send){
 clearRange()
 c=campus;query=send;const g=++revision
 if(map&&ready){mount();return}
 $('loading').hidden=false;$('loading').textContent='正在连接高德地图…'
 try{
  await (sdk??=start())
  if(g!==revision)return
  if(!ready)await new Promise(ok=>setTimeout(ok,14000))
  if(!ready)throw Error()
 }catch{
  if(g!==revision||ready)return
  $('loading').innerHTML='高德地图暂未加载，仍可查阅校园信息<button>重新连接</button>'
  $('loading').querySelector('button').onclick=()=>{map?.destroy();map=null;sdk=null;signature='';loadAtlas(c,query)}
 }
}
$('plus').onclick=()=>map?.zoomIn()
$('minus').onclick=()=>map?.zoomOut()
$('home').onclick=()=>{clearRoute();locate()}
function full(){ $('map').classList.toggle('full');setTimeout(()=>{map?.resize();locate()},100) }
$('full').onclick=full
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('map').classList.contains('full')&&!$('box').open)full()})
$('locate').onclick=()=>{if(!map||!navigator.geolocation)return
 const fail=e=>window.dispatchEvent(new CustomEvent('notice',{detail:e?.code===1?'定位未授权，可以直接选择校内地标。':'定位暂时不可用，可选校内地标。'}))
 const at=c
 navigator.geolocation.getCurrentPosition(async({coords:g})=>{
 if(at!==c)return
 if(Math.abs(g.longitude-center()[0])>.04||Math.abs(g.latitude-center()[1])>.04)return window.dispatchEvent(new CustomEvent('notice',{detail:'当前位置不在所选校区附近。'}))
 try{
  const r=await query({op:'locate',origin:g.longitude.toFixed(5)+','+g.latitude.toFixed(5)})
  if(at!==c)return
  gps=r.pos;const pos=r.pos.split(',').map(Number)
  if(here)map.remove(here)
  here=new AMap.CircleMarker({center:pos,radius:8,fillColor:'#246fff',fillOpacity:1,strokeColor:'#fff',strokeWeight:3,zIndex:160})
  map.add(here);map.setZoomAndCenter(18,pos);window.dispatchEvent(new Event('gpsready'))
 }catch{fail()}
 },fail,{timeout:9000})}

import {reach} from './graph21.mjs?v=23'
let surfaces=[]
function clearRange(){if(map&&surfaces.length)map.remove(surfaces);surfaces=[]}
export function range20(a,b,trip,preview=false){
 clearRange()
 if(!map||!ready)return
 const net=reach(c,a,b,trip.kind,trip.limit-trip.stay-trip.pad)
 const msg=$('network21')
 if(msg)msg.textContent=net.missing?'起终点离已知路网较远，以下方路线为准':!net.paths.length&&!net.approx.length?'当前预算下无完整可达路段':'浅绿为可达路段 · 虚线为估算连接'
 for(const path of net.paths)surfaces.push(new AMap.Polyline({path,bubble:true,strokeColor:'#00a585',strokeWeight:7,strokeOpacity:.31,zIndex:12}))
 for(const path of net.approx)surfaces.push(new AMap.Polyline({path,bubble:true,strokeStyle:'dashed',strokeColor:'#077f72',strokeOpacity:.85,strokeWeight:4,zIndex:13}))
 if(!preview)for(const d of trip.list){
  if(d.failed||d.line?.length<2||d.total>trip.limit||d.closed)continue
  surfaces.push(new AMap.Polyline({path:d.line.map(p=>p.split(',').map(Number)),bubble:true,strokeColor:d.uncertain?'#677987':d.left<=2?'#ae6408':'#007965',strokeOpacity:.66,strokeWeight:4,zIndex:16}))
 }
 if(surfaces.length)map.add(surfaces)
}
