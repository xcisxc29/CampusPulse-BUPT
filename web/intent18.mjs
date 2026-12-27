import {budget} from './decision17.mjs?v=23'
import {atTime} from './find14.mjs?v=23'
export function intent(q){
 if(/校外|学校周边|校门外/.test(q))return 'outside'
 if(/时间可达|可达地图/.test(q))return 'atlas'
 if(/自习|看书|读书|复习|学习|刷题/.test(q)&&!/顺路|再去|最晚|再回/.test(q))return 'study'
 if(/能去哪|能干什么|能做什么|来得及做什么|可以去哪/.test(q)&&!/打印|咖啡|水果|快递|奶茶|吃饭/.test(q))return 'atlas'
 if(/现在|此刻|正在|眼下/.test(q)&&/活动|讲座|市集|摊位/.test(q))return 'live'
 if(/顺路|几点出发|最晚.*(出发|走)|来得及|赶课|再去|再吃饭|再上课|再回|上课前|上课.*(买|打印|取|拿)|(?:买|打印|取|拿).*上课/.test(q))return 'trip'
 if(/自习|看书|读书|复习|学习|刷题/.test(q))return 'study'
 return 'place'
}
export function timing(q,base){
 const time=atTime(q,base),limit=budget(q)
 const parts=q.split(/出发|动身/)
 if(parts.length>1){
  const start=atTime(parts[0],base),end=atTime(parts[1],base)
  if(start.specified&&end.specified)return {start:start.min,deadline:end.hm,limit:null}
 }
 const due=time.specified&&/(?:点(?:半|\d{2})?|时|[:：]\d{2})\s*(?:分?前|分?上课|分?到|开会|考试|必须)|赶在|最迟/.test(q)
 if(due)return {start:limit&&time.min>=limit?time.min-limit:base.min,deadline:time.hm,limit:limit||null}
 return {start:time.min,deadline:'',limit:limit||null}
}
export function status(d){
 if(d.failed)return ['路线待核','#64748b']
 if(d.closed)return ['时段不符','#bb3540']
 if(d.left<0)return ['超时 '+(-d.left)+' 分','#bb3540']
 if(d.uncertain)return ['时段待核','#64748b']
 const slack=d.latest-(d.earliest??d.start)
 return [slack<=2?'紧张 · 余 '+slack+' 分':'可去 · 余 '+slack+' 分',slack<=2?'#ad6000':'#007853']
}
