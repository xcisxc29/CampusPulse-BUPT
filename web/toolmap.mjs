const a=document.createElement('a');a.href='./';a.id='return13';a.textContent='← 返回行动规划';document.body.append(a)
let last=null,src=''
async function show(){
 const node=document.querySelector('.board .viewport')
 if(!node||node===last)return
 last=node
 node.textContent='正在加载高德校园地图…'
 try{
 const u=await window.pulseExtra({campus:localStorage.pulseCampus||'west',op:'map',zoom:16})
 if(node!==last){URL.revokeObjectURL(u);return}
 URL.revokeObjectURL(src);src=u;const img=new Image();img.alt='高德校园地图';img.src=u;node.replaceChildren(img)
 }catch{node.textContent='高德地图暂不可用。'}
}
new MutationObserver(show).observe(document.getElementById('root'),{childList:true,subtree:true});show()
