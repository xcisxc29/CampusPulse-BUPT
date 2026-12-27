const shop='https://hq.bupt.edu.cn/info/1006/1099.htm',wash='https://hq.bupt.edu.cn/info/1006/1106.htm',stack='https://libportal.bupt.edu.cn/a/ruguanzhinan/guancangfenbu/',hours='https://libportal.bupt.edu.cn/a/ruguanzhinan/kaifangshijian/'
const win=s=>s?s.split(' ').map(v=>v.split('-')):undefined
export function expand(rows,groups){
 const add=(c,place,name,detail,url,period,cat='服务',extra={})=>{
  const x={c,place,name,detail,url,cat,group:groups[c][place][0],id:'extra21-'+rows.length,tags:name+' '+detail,windows:win(period),...extra}
  rows.push(x);return x
 }
 for(const [k,f] of Object.entries({d1:'1–5 层洗漱间',d2:'1–5 层洗漱间',d3:'1–15 层洗漱间',d4:'4、7、10 层洗漱间',d5:'1–15 层洗漱间',d6:'1–6 层洗衣间',d8:'4、7、10 层洗漱间',d9:'1–5 层洗漱间',d10:'1 层水房及 2–15 层洗漱间',d11:'1–5 层洗漱间',d13:'南北侧 1–5 层洗漱间',international:'2–5 层洗衣间'}))add('west',k,groups.west[k][0]+'洗衣点',f+' · 楼内设施，门禁和设备状态以现场为准。',wash,'06:00-23:30')
 for(const [c,n,k,h,detail] of [
 ['west','图文制作社','market','08:30-21:30','图文制作、活动场地布置。商贸区参考点，具体店面待核。'],
 ['west','泸溪河烘焙','market','08:00-21:00','糕点、现烤点心。商贸区参考点，门店及折扣请现场确认。'],
 ['west','西门邮局','westGate','09:00-17:00','邮政、集邮及文创服务，定位到校门附近。'],
 ['west','东区邮驿站','east','09:00-19:00','收发快递。东门为区域参考点，请按取件短信确认。'],
 ['shahe','地下生活区 · 设备维修','west','','雁北园地下生活区，可咨询手机和电脑维修。'],
 ['shahe','地下生活区 · 配钥匙','west','','雁北园生活区的钟表及配钥匙服务，柜台时间待核。'],
 ['shahe','地下超市 · 便民工具','west','','打气、针线、充电和失物认领等，具体供应请在店内确认。'],
 ['shahe','地下超市 · 夜间自助','west','00:00-07:00 23:00-24:00','夜间扫码自助购物，人工柜台时段另计。']
 ])add(c,k,n,detail,shop,h,/烘焙|图文/.test(n)?'商户':'服务')
 for(const [name,h,sun,sat] of [['瑞幸咖啡','07:00-20:00','07:00-21:00','07:00-20:30'],['联通营业厅','09:00-18:00','',''],['库迪咖啡','07:00-19:00','08:00-20:00','08:00-20:00'],['肯悦咖啡','07:00-21:00'],['醉面','09:30-21:30']]){
  const x=rows.find(x=>x.name===name);if(!x)continue
  Object.assign(x,{windows:win(h),url:shop,detail:name==='联通营业厅'?'工作日办理号卡及宽带。':name==='醉面'?'肉酱面、红烧牛肉面和米饭等，供应以当日为准。':x.group+' · 校方常规营业时段，优惠请在门店确认。'})
  if(sun!==undefined)x.byDay={0:win(sun)||[],6:win(sat)||[]}
 }
 for(const [c,keys] of [['west',['j1','j2','j3','j4','js']],['shahe',['teaching','smart']]]){
  for(const k of keys)add(c,k,groups[c][k][0]+' · 查空教室','备选教学楼，未接入课表。先在企业微信「微教学」查空闲教室，核实开放后再前往。','https://guide.byrdocs.org/海淀校区/日常活动/',null,'自习',{unverified:true,tags:'自习 教室 看书 学习 复习'})
 }
 for(const [name,detail] of [['咨询台','南侧 125 室 · 借阅规则与馆藏咨询'],['知识产权咨询','南侧 124 室 · 专利及信息服务'],['主题研讨室','北侧 126 室 · 读书沙龙及项目研讨，需事先咨询'],['书证与馆际互借','东侧 217 室 · 图书证业务及馆际互借']])add('west','library',name,detail,stack)
 for(const [n,d] of [['新书借阅室','西侧 208 室'],['中外文报刊阅览室','西侧 308 室']])add('west','library',n,d+' · 周三中午暂停服务，节假日另行通知。',hours,'08:00-22:00','服务',{byDay:{3:win('08:00-11:30 18:30-22:00')}})
 add('west','library','数字化与特藏室','四层 · 工作日开放，周三仅上午。',hours,'08:00-11:30 13:30-17:30','服务',{byDay:{0:[],3:win('08:00-11:30'),6:[]}})
 for(const [n,d] of [['24 小时还书机','一层北区 · 自助还书，夜间请确认入口'],['北邮发展成就展','一层南区，参观前请确认开放情况'],['馆际互借中心','东配楼 104 室'],['工科技术借阅','二层 · 工科书架及自助借还'],['知识产权信息服务','东配楼 201 室'],['文史数理借阅','三层 · 文史数理书架及自助文印'],['人文经管借阅','四层 · 人文经管书架与咨询台'],['教材专架','五层北区 · 教材、工科参考书与展览'],['冥想区 · 阅读自习','五层南区 · 主馆时段，座位待确认']])add('shahe','library',n,d,stack,n.includes('24')?'00:00-24:00':/层/.test(d)&&!d.includes('一层')?'08:00-22:00':'',n.includes('自习')?'自习':'服务')
}
export function calendar(list,t,schedule){
 const events=[],seen=new Set()
 for(const x of list){
  if(x.live||x.land||x.past||x.from&&x.from>t.day||x.to&&x.to<t.day)continue
  for(const [a,b] of schedule(x,t)||[])for(const hm of [a,b]){
   const id=[x.id,hm].join('-')
   if(seen.has(id)||hm==='00:00'&&b==='24:00'||a==='00:00'&&hm==='24:00')continue
   seen.add(id);events.push({x,hm,opens:hm===a})
  }
 }
 return events.sort((a,b)=>a.hm.localeCompare(b.hm))
}
