const el=k=>document.getElementById(k)
let startAt,seconds
el('start').onclick=()=>{if(startAt)return;localStorage.pulseCampus=el('campus').value==='沙河'?'shahe':'west';startAt=Date.now();el('campus').disabled=true;el('next').hidden=false;el('start').textContent='再次打开地图 ↗'}
el('stop').onclick=()=>{seconds=Math.max(0,Math.round((Date.now()-startAt)/1000));el('elapsed').textContent='用时 '+seconds+' 秒';el('report').hidden=false;el('stop').disabled=true}
el('report').onsubmit=e=>{e.preventDefault();const values=[el('campus').value,seconds,...Array.from(document.querySelectorAll('form select'),x=>x.value)]
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff校区,耗时秒,找到地点,信息来源,人流信息,主要困难\r\n'+values.join(',')+'\r\n'],{type:'text/csv;charset=utf-8'}));a.download='校园脉搏-匿名试用.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
