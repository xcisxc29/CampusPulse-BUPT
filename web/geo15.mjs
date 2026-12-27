// Manually registered GCJ-02 reference points using the campus sketches and road intersections.
const ref={west:[116.35775,39.962,16.6],shahe:[116.2905,40.1584,16.3]}
function geo(c,x,y){
 const [lon,lat,z]=ref[c],k=256*2**z/360
 return [+(lon+(x-480)/k).toFixed(6),+(lat-(y-420)*Math.cos(lat*Math.PI/180)/k).toFixed(6)]
}
export const bounds={},land={}
for(const [c,ring,entries] of [
 ['west',[[285,156],[694,136],[726,777],[311,777]],`
library 校图书馆 488 350
main 主楼 515 488
study 综合食堂 402 238
food 学生食堂 589 293
j4 教四楼 381 422
j3 教三楼 382 562
gym 体育馆 627 424
northGate 北门 435 150
gate 南门 520 776
js 南区教学楼 405 667
east 东门 710 384
westGate 西门 299 496
j1 教一楼 496 427
j2 教二楼 505 565
market 商贸街 500 277
academy 学苑风味餐厅 537 289
center 学生活动中心 465 223
north 北门驿站 456 164
hall 科学会堂 572 486
hospital 校医院 385 607
field 体育场 644 546
mid 中门 450 622
office 办公楼 491 407
research 科研楼 584 238
innovate 创新楼 568 566
pool 游泳馆 678 423
ball 篮球场 586 358
tennis 网球场 637 355
square 时光广场 462 380
pine 小松林 460 319
service 综合服务楼 518 229
manage 经管楼 471 184
student 学生发展中心 488 294
history 校史馆 588 258
hotel 北邮锦江酒店 313 194
ne 东北门 698 194
d1 学一公寓 347 381
d2 学二公寓 405 380
d3 学三公寓 346 340
d4 学四公寓 404 337
d5 学五公寓 344 281
d6 学六公寓 576 171
d8 学八公寓 401 279
d9 学九公寓 343 219
d10 学十公寓 401 192
d11 学十一公寓 342 181
d13 学十三公寓 305 320
d29 学二十九公寓 678 354
international 留学生公寓 346 242
intl 国际学院楼 326 569
hong 鸿通楼 310 434
fountain 音乐喷泉 484 492
bright 明光楼 691 735
kindergarten 北邮幼儿园 612 669
family 南区家属区 548 715`],
 ['shahe',[[43,350],[276,309],[235,158],[589,40],[653,195],[684,195],[837,558],[199,790]],`
library 沙河图书馆 537 334
food 风味餐厅 409 340
south 南区学生餐厅 499 585
yanxi 雁西园 302 680
west 雁北园 339 391
parcel 雁南园 397 543
teaching 公共教学楼 488 465
smart 智慧教学楼 663 392
sports 运动场 229 381
gate 南门 603 642
westGate 西门 105 549
office 综合办公楼 465 358
lab 教学实验综合楼 594 427
engineer 工程实验楼 727 522
center 学生活动中心 480 390
square 教工餐厅 432 403
health 医务室 447 285
science 理学楼 753 548
cyber 网络空间安全学院 644 270
design 数字媒体与设计艺术学院 625 335
automation 智能工程与自动化学院 689 328
human 人文学院 718 416
marx 马克思主义学院 691 438
hall 报告厅 588 430
clock 甲子钟 310 452
tower 北邮星塔 475 270
station 西门快递站 147 501
court 篮球场 270 400
service 综合服务大厅 497 382
lake 校园水景 567 505
s1 雁南园S1区 365 481
s2 雁南园S2区 398 464
s3 雁南园S3区 411 501
s4 雁南园S4区 422 533
s5 雁南园S5区 433 570
s6 雁南园S6区 465 627
yanbeiA 雁北园A区 321 441
yanbeiB 雁北园B区 309 412
yanbeiC 雁北园C区 334 390
yanbeiD 雁北园D1区 369 401
yanbeiD2 雁北园D2区 354 329
yanbeiE 雁北园E区 311 353`]
]){
 bounds[c]=ring.map(([x,y])=>geo(c,x,y))
 land[c]=Object.fromEntries(entries.trim().split('\n').map(s=>{const [key,title,x,y]=s.split(' ');return [key,[title,geo(c,+x,+y).join(',')]]}))
}
