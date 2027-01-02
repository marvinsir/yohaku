const albumName33=tr31('回顧相簿','思い出のアルバム')
const entries33=plates31.map((_,h)=>[h,0])
const owner33=h=>[ -1,0,0,0,0,0,-1,1,1,1,1,-1,2,2,2,2,3,3,3,4,4,4,4,5,5,5,6,6,6,-1,-1,-1,-1,-1][h]
if(!Array.isArray(st.seen33))st.seen33=[]
function collect33(){
 if(reader.hidden||document.hidden||modal.open||st.plain38)return
 let changed=false
 for(const el of paper.querySelectorAll('figure[data-print]')){
  const id=Number(el.dataset.print)
  if(st.seen33.includes(id))continue
  const {top,bottom,height}=el.getBoundingClientRect()
  if(height>0&&Math.min(innerHeight,bottom)-Math.max(top,54)>=.35*Math.min(height,innerHeight-54)){
   st.seen33.push(id);changed=true
  }
 }
 if(changed)persist()
}
let tick33
function watch33(){cancelAnimationFrame(tick33);tick33=requestAnimationFrame(collect33)}
hooks31.push(watch33)
for(const type of ['scroll','resize','pageshow'])window.addEventListener(type,watch33,{passive:true})
modal.addEventListener('close',watch33)
document.addEventListener('visibilitychange',watch33)
function prints33(who){
 return entries33.map((_,id)=>id).filter(id=>st.seen33.includes(id)&&(who===-2||(entries33[id][0]===23&&entries33[id][1]===84?7:owner33(entries33[id][0]))===who))
 .sort((a,b)=>entries33[a][0]-entries33[b][0]||entries33[a][1]-entries33[b][1])
}
function album33(who=-2,from=false,offset=0){
 if(!modal.open)collect33()
 const all=prints33(-2),sel=prints33(who)
 const options=[tr31('全部','すべて'),tr31('街景','街の風景'),...short]
 const filters=options.map((v,i)=>'<button aria-pressed="'+(who===i-2)+'" onclick="album33('+(i-2)+','+from+')">'+v+'</button>').join('')
 const list=sel.map(id=>'<button onclick="open31('+id+','+who+','+from+',modal.scrollTop)">'+plate31(plates31[id][0],title31(plates31[id]))+'<span>'+pad(entries33[id][0]+1)+'　'+e(title31(plates31[id]))+'</span></button>').join('')
 const hint=tr31('讀到插圖時，就會在這裡留下一張照片。','読み進めると、ここに挿絵が一枚ずつ増えていきます。')
 card(albumName33,'<div class="pad"><p>'+all.length+' / '+entries33.length+'　'+hint+'</p><nav class="filters33">'+filters+'</nav><div class="prints33">'+list+'</div>'+(list?'':'<p>'+tr31('這一頁還是空的。','このページはまだ空白です。')+'</p>')+'</div>',from?gallery:null)
 modal.scrollTop=offset
}
function printBody33(id){const t=plates31[id];return plate31(t[0],title31(t))+'<div class="legend31">'+e(title31(t))+'</div>'}
function return33(id){go(...entries33[id])}
open31=function(id,who=null,from=false,offset=0){
 const inAlbum=who!==null
 const ids=prints33(who),idx=ids.indexOf(id)
 const move=d=>'<button '+(ids[idx+d]===undefined?'disabled':'onclick="open31('+ids[idx+d]+','+who+','+from+','+offset+')"')+' aria-label="'+(d<0?tr31('上一張','前の写真'):tr31('下一張','次の写真'))+'">'+(d<0?'←':'→')+'</button>'
 const nav=inAlbum?'<div class="nav33">'+move(-1)+'<button class="ghost" onclick="return33('+id+')">'+tr31('讀這一段','この場面を読む')+'</button>'+move(1)+'</div>':''
 card(pad(entries33[id][0]+1)+'　'+B[entries33[id][0]].t,'<div class="full31">'+printBody33(id)+nav+'</div>',inAlbum?()=>album33(who,from,offset):null)
}
const gallery33=gallery
gallery=function(){
 gallery33()
 $('pane').querySelector('.pad').insertAdjacentHTML('afterbegin','<button class="ghost entry33" onclick="album33(-2,true)">'+albumName33+'　↗</button>')
}
$('start').parentElement.insertAdjacentHTML('beforeend','<button class="ghost" onclick="album33()">'+albumName33+'</button>')
