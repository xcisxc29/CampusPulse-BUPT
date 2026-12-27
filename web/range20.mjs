// Geometric estimate only. Distances in local metres. A full return uses two legs.
export function boundary(start,end,kind,minutes){
 if(!start||minutes<=0||kind==='via'&&!end)return []
 const [x,y]=start.split(',').map(Number),[u,v]=(kind==='via'?end:start).split(',').map(Number)
 const lon=111320*Math.cos(y*Math.PI/180),lat=111000
 const dx=(u-x)*lon,dy=(v-y)*lat,c=Math.hypot(dx,dy)/2,angle=Math.atan2(dy,dx)
 const a=minutes*60/(kind==='one'?1:2)
 if(a<=c)return []
 const b=Math.sqrt(a*a-c*c)
 return Array.from({length:72},(_,i)=>{
  const t=Math.PI*i/36,m=a*Math.cos(t),n=b*Math.sin(t)
  return [(x+u)/2+(m*Math.cos(angle)-n*Math.sin(angle))/lon,(y+v)/2+(m*Math.sin(angle)+n*Math.cos(angle))/lat]
 })
}
