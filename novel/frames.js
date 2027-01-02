// Yohaku · illustrations. The three values describe an existing plate, its grid and a zero-based cell.
const JA31=document.documentElement.lang.startsWith('ja'),tr31=(zh,ja)=>JA31?ja:zh
const plates31=[
 ['08_Yohaku','留給最後一個人的位子','最後のひとりの席'],
 ['tokyo13/2/0','第一筆生意','初めての注文'],
 ['ill33/3/8','小小的畫家','小さな絵描き'],
 ['ill33/3/1','三個人的星期天','三人の日曜日'],
 ['04_Saki','沙紀的第七條球道','沙紀と七番レーン'],
 ['ill34/3/8','等車的那一頭','ホームの向こう'],
 ['ill13/3/7','那年隅田川的風','あの年の隅田川'],
 ['05_Sumire','すみれ把耳機遞了過來','すみれのイヤホン'],
 ['ill12/2/1','淺草的兩張票','浅草、切符が二枚'],
 ['ill34/3/2','手邊的剪刀','手もとのはさみ'],
 ['ill31/3/4','留在錄音裡的聲音','録音に残った声'],
 ['ill35/3/7','搬家的腳步聲','引っ越しの足音'],
 ['ill45/3/8','隔著一層雨','雨の向こう'],
 ['07_Maho','真帆在銀座','銀座の真帆'],
 ['ill18/3/1','俱樂部的窗邊','クラブの窓際'],
 ['manga4/2/1','早餐少了一個人','一人ぶんの朝ごはん'],
 ['manga4/2/2','末排還有空位','最後列に空席あり'],
 ['ill9/2/1','父親的唱片','父のレコード'],
 ['06_Ritsuko','約律子出門','律子を誘う'],
 ['03_Mio','美緒和一件外套','美緒と一着のコート'],
 ['manga3/2/2','在京王線大廳等她','京王線のコンコースで'],
 ['ill45/3/2','一針一線','ひと針ずつ'],
 ['ill6/2/1','清早的縫紉機','早朝のミシン'],
 ['01_Chikage','寫給千景的第一行','千景に宛てた一行目'],
 ['ill31/3/6','玻璃裡的另一杯水','窓に映るもう一杯'],
 ['ill30/3/0','打烊前的電話','閉店前の電話'],
 ['manga3/2/1','兩隻襪子的賽跑','靴下の競走'],
 ['ill45/3/1','天快亮了','もうすぐ夜が明ける'],
 ['02_Natsu','我記得的なつ','俺の知っているなつ'],
 ['ill26/3/0','十月的最後一個星期二','十月最後の火曜日'],
 ['tokyo13/2/3','校樣攤開的時候','校正刷りを広げて'],
 ['walk15/2/1','開門的人','店を開ける人'],
 ['ill30/3/2','再把椅子搬回來','椅子をもう一度'],
 ['ill6/2/2','九點十分的那一場','九時十分の回']
]
function plate31(src,alt,extra=''){
 const [file,n='1',p='0']=src.split('/'),grid=Number(n),cell=Number(p)
 const trim=grid===1?0:0.027,denom=grid-1+trim
 const at=x=>denom?100*(x+trim/2)/denom:50
 const scale=100*grid/(1-trim)
 const url='../../art/'+file+(/\.png$/.test(file)?'':'.webp')
 return '<span class="frame31 '+extra+'" role="img" aria-label="'+e(alt)+'"><span class="art31" style="background-image:url('+url+');--sz31:'+scale+'% '+scale+'%;--pos31:'+at(cell%grid)+'% '+at(Math.floor(cell/grid))+'%"></span></span>'
}
const title31=t=>tr31(t[1],t[2])
function still31(t,id,num){
 const alt=title31(t)
 return '<figure class="photo31" data-print="'+id+'"><button class="view31" aria-label="'+e(tr31('放大','拡大')+'　'+alt)+'" onclick="open31('+id+')">'+plate31(t[0],alt)+'<span class="mag31" aria-hidden="true">＋</span></button><figcaption><span>'+e(alt)+'</span><span class="tag31">FILM　'+num+'</span></figcaption></figure>'
}
function front31(i){return still31(plates31[i],i,pad(i+1))}
function open31(id){
 const t=plates31[id]
 card(B[id].t,'<div class="full31">'+plate31(t[0],title31(t))+'<div class="legend31">'+e(title31(t))+'</div></div>')
}
const hooks31=[]
function render31(x,a,l){for(const hook of hooks31)hook(x,a,l)}
