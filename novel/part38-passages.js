// Plates sit after a paragraph so that its answer, not its prompt, leads to the image.
const inserts38=[
 [1,24,'manga1/2/3','靠窗的位子','窓際の席'],
 [2,62,'wire-bar','這位還沒走','まだお帰りじゃない'],
 [4,12,'ill33/3/4','升到一半','てっぺんまであと半分'],
 [5,37,'ill32/3/3','沒人修的球道','故障中のレーン'],
 [8,29,'ill38/3/1','第八秒','八秒目'],
 [12,32,'ill32/3/0','先不算日子','ボトルの期限はそのままに'],
 [13,4,'ill30/3/8','雨停以前','雨がやむまで'],
 [14,5,'ill30/3/4','銀座八丁目','銀座八丁目'],
 [16,35,'ill34/3/4','影片還沒播完','まだ終わらない動画'],
 [17,55,'ill45/3/5','兩人分一本書','二人で一冊'],
 [19,3,'ill15/3/5','七月的柴又','七月の柴又'],
 [20,9,'toyama/2/1','大久保公園附近','大久保公園のそば'],
 [21,88,'tokyo13/2/2','到了車站才想起來','駅まで来て思い出した'],
 [22,73,'ill26/3/2','暗袋裡的布標','内ポケットのネームタグ'],
 [24,37,'street1/2/3','打烊前二十分鐘','閉店二十分前'],
 [24,84,'manga1/2/1','小優的名片','優ちゃんの名刺'],
 [26,44,'ill31/3/7','房間外的熱水','部屋の露天風呂'],
 [27,39,'ill36/3/7','第三家花店','三軒目の花屋'],
 [29,53,'ill15/3/1','替人家騰書架','本棚に空きをつくる'],
 [30,29,'ill35/3/0','沒拍好的那一格','撮りそこねた一枚'],
 [31,25,'manga4/2/3','八月那一卷','八月のフィルム'],
 [34,69,'ill35/3/5','替誰留著的座位','誰かのための一席'],
 [1,4,'last-chair.png','剩下的第七把椅子','最後に残った七脚目'],
 [10,4,'barber-case.png','父親的剪刀套','父のシザーケース']
]
const first38=plates31.length
for(const [h,p,...t] of inserts38){entries33.push([h-1,p]);plates31.push(t)}
const front38=front31
front31=h=>st.plain38?'':front38(h)
hooks31.push((h,a,l)=>{
 if(st.plain38)return
 inserts38.forEach(([ch,k],i)=>{
  if(ch!==h+1||k<a||k>=l)return
  const id=first38+i
  $('p'+k).insertAdjacentHTML('afterend',still31(plates31[id],id,pad(ch)+' · '+pad(i+1)))
 })
})
const set38=settings
settings=function(){
 set38()
 const options=[tr31('圖文','挿絵あり'),tr31('純文字','本文のみ')].map((t,i)=>'<button aria-pressed="'+(!!st.plain38===!!i)+'" class="'+(!!st.plain38===!!i?'on':'')+'" onclick="setOpt(\'plain38\','+!!i+')">'+t+'</button>').join('')
 $('pane').querySelector('.pad').insertAdjacentHTML('afterbegin','<small>'+tr31('正文插圖','本文の挿絵')+'</small><div class="opts">'+options+'</div>')
}
// Ambient cuts are independent of the reader's illustration preference.
const passages38={
 1:[[24,'room']],2:[[51,'bar'],[69,'lab']],4:[[27,'room']],
 5:[[37,'hall'],[51,'city'],[68,'hall'],[73,'room']],6:[[4,'room']],
 7:[[16,'room']],8:[[27,'wind'],[31,'room']],9:[[7,'room']],
 11:[[18,'room']],12:[[30,'bar'],[35,'room']],13:[[1,'rain'],[5,'bar'],[19,'room']],
 14:[[4,'bar'],[17,'room'],[129,'city']],15:[[92,'bar'],[98,'city']],
 16:[[8,'room']],17:[[20,'city'],[41,'cinema'],[50,'room'],[98,'cinema'],[105,'room']],
 19:[[3,'rail'],[6,'room']],20:[[5,'city'],[22,'room']],21:[[9,'room'],[78,'bar'],[86,'city'],[88,'rail'],[91,'room']],
 22:[[73,'room']],23:[[7,'room']],24:[[17,'bar'],[34,'lab'],[39,'room'],[52,'rain'],[53,'room'],[81,'bar'],[105,'room']],
 25:[[5,'room']],26:[[16,'room'],[41,'wind'],[43,'water'],[47,'room']],
 27:[[8,'wind'],[13,'room'],[39,'city'],[51,'room']],29:[[2,'room'],[28,'city'],[34,'room']],
 30:[[3,'room'],[29,'lab'],[38,'room']],31:[[3,'room']],32:[[18,'room']],34:[[59,'city'],[65,'cinema'],[79,'room']]
}
beds37.hall=[[165,.38,.151,.47],[630,.081,.136,.25],[2350,.012,.41,.38]]
beds37.rain=[[365,.12,.091,.42],[1320,.067,.33,.24],[4500,.049,.52,.15],[7110,.026,1.42,.25]]
const chapter38=place37
place37=(h,k)=>{
 let name=chapter38(h,k)
 for(const [at,mode] of passages38[h+1]||[]){if(at>k)break;name=mode}
 if(h===21&&k>=73||h===25&&k>=47)return name
 if(k>=quiet37[h+1])return 'room'
 return name
}
