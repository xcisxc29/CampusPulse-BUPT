// Published schedules. A timeslot does not imply real-time departure or a seat.
export function shuttle(c,t){
 const winter=t.day>='2027-01-04',week=new Date(t.day).getUTCDay()||7
 const west=c==='west'
 const url='https://hq.bupt.edu.cn/info/1010/'+(winter?'1765':'1541')+'.htm'
 if(t.day<'2026-09-07'||t.day>'2027-01-15'||(t.day>='2027-01-01'&&t.day<'2027-01-04'))return null
 const slots=west?(winter?'06:30 07:50 08:30 12:00 13:30 16:50 19:00':'06:50 07:50 08:30 12:00 13:30 16:50 19:30'):(winter?'06:30 09:00 11:00 12:00 13:00 15:45 17:20 18:40 21:10':'06:30 09:50 11:40 13:00 15:45 17:30 18:25 21:10')
 const all=slots.split(' ').filter(h=>week<=4||week===5&&!['16:50','21:10'].includes(h)||h===(west?'08:30':winter?'17:20':'17:30'))
 const next=all.find(h=>h>t.hm)
 return {url,all,next,place:west?'j3':'center',label:west?'教三楼西侧':'学生活动中心南侧',dest:west?'沙河':'西土城'}
}
