// Acceptance cases. No imports from the implementation. Expected fields are explicit.
export const cases=[]
for(const noun of ['面条','米饭','盖饭','炒饭','水饺','套餐','米粉','牛肉面','米线','馄饨'])
 for(const lead of ['预算','我想吃','找一份','帮我挑个','今天吃'])
 for(const [amount,cap] of [['十元',10],['12块',12],['十五块钱',15],['20元',20]])
 cases.push(['基础',[lead+amount+'以内的'+noun],{cap,dish:noun}])
for(const [money,cap] of [['十元',10],['12元',12],['十五块',15],['十八块',18],['20元',20]])
 for(const [place,k] of [['风味餐厅','food'],['教工餐厅','square']])
 for(const omit of ['牛肉','猪肉','羊肉','虾','鸡蛋'])
 for(const dish of ['面条','米饭'])cases.push(['组合',['想吃'+money+'的'+dish+'，不要辣，不去'+place+'，不吃'+omit],{dish,cap,omit:[omit],bans:[k],mild:true}])
for(const cap of [8,10,12,15,20])for(const dish of ['米粉','米饭','套餐','炒饭','盖饭','水饺','馄饨','牛肉面','拉面','拌面'])
 cases.push(['追问',['18元以内的面条','再便宜点','改成'+cap+'元','不去风味餐厅','换成'+dish],{cap,cheap:true,dish,bans:['food']}])
for(const omit of ['牛肉','鸡蛋','香菜','虾','鱼','花生','坚果','猪肉','海鲜','羊肉'])for(const deny of ['不能吃','不吃','不要','不要加','不加'])cases.push(['否定',['15元以内的面条，'+deny+omit],{omit:[omit]}])
for(const m of [5,10,15,20,25,30,35,40,45,60])for(const [pos,k] of [['雁西园','yanxi'],['雁北园','west'],['雁南园','parcel'],['图书馆','library'],['公共教学楼','teaching']])for(const [tail,travel] of [['再回到'+pos,'return'],['然后去上课','via']])
 cases.push(['用时',['从'+pos+'出发，'+m+'分钟内买咖啡'+tail],{minutes:m,travel,anchor:k}])
for(const n of [5,10,15,20,25,30,35,40,45,60])for(const k of ['library','food','square','teaching','yanxi'])cases.push(['反馈',[k],{ttl:n}])
for(const n of [1,2,3,4,5,6,7,8,9,10])for(const k of ['花生','牛奶','鸡蛋','虾','坚果'])cases.push(['无解',[n+'元套餐，我对'+k+'过敏'],{allergy:true,cap:n}])

