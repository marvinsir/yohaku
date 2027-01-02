// Mark the three flash-forwards at the opening, especially for readers coming from a route.
const opening40={
 7:['二〇一七年三月','二〇一七年三月'],
 12:['二〇二三年二月','二〇二三年二月'],
 19:['二〇二五年秋　新宿東口','二〇二五年秋　新宿東口']
}
hooks31.push((h,start,end)=>{
 if(st.skip40)paper.querySelector('.night34')?.remove()
 if(opening40[h]&&start<=3){
  const lead=document.createElement('small')
  lead.className='opening40'
  lead.textContent=tr31(...opening40[h])
  if(start===0){
   const top=paper.querySelector('header small')
   top.textContent=top.textContent.split('　').slice(1).join('　')
   $('p0').before(lead)
  }
  const line=$('p3')
  if(line){
   const back=lead.cloneNode()
   back.textContent=B[h].d.split('　')[0]
   line.before(back)
  }
 }
})
const settings40=settings
settings=function(){
 settings40()
 const box=document.createElement('div')
 box.className='toggle40'
 const set=(v,label)=>'<button class="'+(!!st.skip40===v?'on':'')+'" aria-pressed="'+(!!st.skip40===v)+'" onclick="setOpt(\'skip40\','+v+')">'+label+'</button>'
 box.innerHTML='<small>'+tr31('兩個人的夜晚','ふたりの夜')+'</small><div class="opts">'+set(false,tr31('保留選讀入口','閉じて表示'))+set(true,tr31('完全隱藏','表示しない'))+'</div>'
 const pad=$('pane').querySelector('.pad')
 pad.querySelector('.sound36').after(box)
 const link=$('sibling95').cloneNode(true)
 link.removeAttribute('id')
 link.className='ghost swap40'
 const url=new URL(link.href)
 url.searchParams.set('ch',c+1);url.searchParams.set('p',j)
 link.href=url.href
 link.textContent=tr31('同一段讀日文','同じ箇所を繁体字で読む')+'　⇄'
 pad.append(link)
}
