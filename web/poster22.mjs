const two=n=>String(n).padStart(2,'0')
export function parsePoster(text,places,now=new Date(Date.now()+288e5)){
 const lines=text.replace(/[０-９]/g,s=>String(s.charCodeAt(0)-65296)).replace(/[：﹕]/g,':').split(/\r?\n/).map(v=>v.replace(/\s/g,'')).filter(Boolean)
 const flat=lines.join('|')
 const date=flat.match(/(?:(20\d\d)[年.\/-])?(\d{1,2})[月.\/-](\d{1,2})(?:日|号)?/)
 const clocks=[...flat.matchAll(/([01]?\d|2[0-3])(?::([0-5]\d)|点(半|[0-5]\d)?)/g)].map(m=>two(+m[1])+':'+(m[2]||(m[3]==='半'?'30':m[3])||'00'))
 const day=date?(date[1]||now.getUTCFullYear())+'-'+two(date[2])+'-'+two(date[3]):''
 const location=lines.find(x=>/地点|地址|场地/.test(x))||flat
 const place=Object.keys(places).filter(k=>k!=='film').sort((a,b)=>places[b][0].length-places[a][0].length).find(k=>location.includes(places[k][0])||k==='library'&&location.includes('图书馆')||k==='teaching'&&location.includes('公教楼'))||''
 const title=lines.find(x=>x.length>=3&&!/时间|日期|地点|地址|主办|报名|电话|联系人|20\d\d|微信|扫码|邮箱|@|https|[0-9]{6}/i.test(x))||''
 return {place,title:title.slice(0,60),start:day&&clocks[0]?day+'T'+clocks[0]:'',end:day&&clocks[1]?day+'T'+clocks[1]:''}
}
let library
function load(){
 if(window.Tesseract)return Promise.resolve()
 return library??=new Promise((ok,no)=>{
  const el=document.createElement('script')
  el.src='./ocr22.js';el.onload=ok;el.onerror=()=>{library=null;no(Error('文字识别组件未加载'))}
  document.head.append(el)
 })
}
export async function readPoster(file,progress){
 if(!file||file.size>10e6||!/^image\/(png|jpeg|webp)$/.test(file.type))throw Error('请选择 10 MB 内的 PNG、JPEG 或 WebP')
 const img=await createImageBitmap(file),canvas=document.createElement('canvas')
 const scale=Math.min(1.3,1900/Math.max(img.width,img.height))
 canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale)
 const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height)
 ctx.drawImage(img,0,0,canvas.width,canvas.height);img.close()
 await load()
 const worker=await window.Tesseract.createWorker('chi_sim',1,{workerPath:new URL('./worker22.js',location.href).href,workerBlobURL:false,corePath:new URL('./core22.js',location.href).href,langPath:location.origin,gzip:false,cacheMethod:'none',logger:m=>{if(m.status==='recognizing text')progress(Math.round(m.progress*100))}})
 try{await worker.setParameters({tessedit_pageseg_mode:'6'});return (await worker.recognize(canvas)).data.text}
 finally{await worker.terminate()}
}
export function posterForm(form,places){
 const el=id=>form.querySelector('#'+id),kind=el('kind'),scheduled=el('dated22'),msg=el('scanNote22')
 const sync=()=>{
  const active=kind.value==='活动'&&scheduled.checked
  el('event22').hidden=kind.value!=='活动';el('event22').disabled=kind.value!=='活动'
  el('dates22').hidden=!active;el('dates22').disabled=!active;el('ttl').parentElement.hidden=active
 }
 kind.onchange=scheduled.onchange=sync;sync()
 const fill=text=>{
  const p=parsePoster(text,places)
  el('where').value=p.place
  if(p.title&&!el('body').value)el('body').value=p.title
  scheduled.checked=true;sync()
  el('starts22').value=p.start;el('ends22').value=p.end;el('confirm22').checked=false
  msg.textContent='请核对校区、标题、地点与北京时间，缺失项请手填。识别图片不会随表单上传。'
 }
 el('scan22').onchange=async e=>{
  const submit=form.querySelector('button[type=submit]');submit.disabled=true
  msg.textContent='本机加载中文识别组件…'
  try{
   const text=await Promise.race([readPoster(e.target.files[0],p=>msg.textContent='本机识别中 '+p+'%'),new Promise((_,reject)=>setTimeout(()=>reject(Error('识别超时')),55000))])
   el('transcript22').value=text;fill(text)
  }catch(err){msg.textContent='识别未完成，可直接粘贴活动文字或手填。'}
  finally{submit.disabled=false}
 }
 el('parse22').onclick=()=>fill(el('transcript22').value)
 return ()=>{
  if(!el('where').value)throw Error('请选择校内地点')
  if(el('dates22').disabled)return {}
  const starts=Date.parse(el('starts22').value+'+08:00'),ends=Date.parse(el('ends22').value+'+08:00')
  if(!(ends>Math.max(Date.now(),starts))||ends-starts>864e5||ends>Date.now()+31*864e5)throw Error('请核对日期和时间，单场限 24 小时，需在未来 31 天内结束。')
  return {starts,ends}
 }
}
export const fields22='<fieldset id="event22" hidden><details><summary>识别海报或粘贴文字</summary><small>浏览器本地识别，首次约需下载 7 MB。原图不会自动上传。</small><input id="scan22" type="file" accept="image/jpeg,image/png,image/webp"><textarea id="transcript22" placeholder="可在这里粘贴活动通知"></textarea><button type="button" id="parse22">从文字填入</button><small role="status" id="scanNote22"></small></details><label class="check"><input id="dated22" type="checkbox">按活动起止时间发布</label><fieldset id="dates22"><label>开始 · 北京时间<input id="starts22" type="datetime-local" required></label><label>结束 · 北京时间<input id="ends22" type="datetime-local" required></label><label class="check"><input type="checkbox" required id="confirm22">我已核实活动、校区、地点和时间</label></fieldset></fieldset>'
