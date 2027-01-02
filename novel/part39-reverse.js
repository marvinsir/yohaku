// A print always leads to an original, public paragraph. Nothing from a fold is indexed here.
printBody33=function(id){
 const [h,k]=entries33[id],t=plates31[id],line=B[h].p[k]
 return '<div class="mount39"><div class="recto39">'+plate31(t[0],title31(t))+'<div class="legend31">'+e(title31(t))+'</div></div><div class="verso39" hidden><small>'+pad(h+1)+'　'+e(B[h].t)+'　／　'+(k+1)+'</small><blockquote>'+e(line)+'</blockquote><small>'+e(B[h].d)+'</small></div></div><button class="turn39" aria-pressed="false" onclick="reverse39(this)">'+tr31('翻到背面','裏返す')+'　↺</button>'
}
function reverse39(b){
 const mount=b.previousElementSibling,front=mount.firstElementChild,back=mount.lastElementChild
 front.hidden=!front.hidden;back.hidden=!front.hidden
 b.setAttribute('aria-pressed',String(front.hidden))
 b.textContent=(front.hidden?tr31('翻回照片','写真に戻す'):tr31('翻到背面','裏返す'))+'　↺'
 if(mount.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)mount.animate([{transform:'perspective(1100px) rotateY(-64deg)',opacity:.34},{transform:'perspective(1100px) rotateY(0)',opacity:1}],{duration:265,easing:'ease-out'})
 cue36('slip')
}
return33=function(id){
 const [h,k]=entries33[id]
 go(h,k)
 if(!k)return
 const el=$('p'+k)
 requestAnimationFrame(()=>{
  if(!el.isConnected||reader.hidden||modal.open)return
  window.scrollTo({top:window.scrollY+el.getBoundingClientRect().top-73,behavior:'instant'})
  el.classList.add('anchor39');el.setAttribute('tabindex','-1');el.focus({preventScroll:true})
  setTimeout(()=>el.classList.remove('anchor39'),2600)
  locate();persist()
 })
}
// Reading inside an interlude or looking at a print must not advance the bookmark past it.
const locate39=locate
locate=function(){
 locate39()
 if(reader.hidden||lock||st.cut||!printed.length)return
 const prev=printed[Math.max(0,j-1)]
 for(let el=prev.nextElementSibling;el&&!el.matches('p[id^=p]');el=el.nextElementSibling){
  if(!el.matches('details.night34[open],figure[data-print]'))continue
  const rect=el.getBoundingClientRect()
  if(rect.top<=88&&rect.bottom>76){j=Number(prev.id.slice(1));track();break}
 }
}
const home39=home
home=function(){
 if(!modal.open)locate()
 const anchor=j
 home39()
 if(!st.cut){st.j=j=anchor;persist();caption()}
}
function albumLink39(){
 const bar=$('pane').querySelector('.pad')
 if(bar)bar.insertAdjacentHTML('beforeend','<button class="ghost entry33" onclick="album33()">'+albumName33+'　↗</button>')
}
const opts39=settings
settings=function(){opts39();albumLink39()}
