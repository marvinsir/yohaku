// A contact sheet, separate from the choices made in a story.
const portraits32=[
 [4,3,[1,2,3],['低頭想了想','笑得瞇起了眼','鼓起了臉頰'],['考え込む','目を細めて笑う','頬をふくらませる']],
 [7,4,[3,1,2],['望向一旁','垂下眼睛','露出笑容'],['横を向く','うつむく','ほほえむ']],
 [13,6,[1,3,2],['有點意外','皺了一下眉','一下子笑開了'],['少し驚く','眉をひそめる','思わず笑う']],
 [18,5,[3,1,2],['瞥了我一眼','閉上眼睛','抿著嘴笑'],['こちらをちらりと見る','目を閉じる','口もとがゆるむ']],
 [19,2,[3,1,2],['收起笑意','垂下眼簾','笑出了聲'],['真顔になる','目を伏せる','声を立てて笑う']],
 [23,0,[1,3,2],['閉上眼睛','半信半疑地看我','笑了起來'],['目を閉じる','いぶかしげに見る','笑い出す']],
 [28,1,[3,1,2],['抬眼看我','移開視線','笑得閉上了眼'],['上目づかいで見る','視線をそらす','目を閉じて笑う']]
]
const portraitTag32=tr31('點肖像，看看下一張','タップで次の表情へ')
function portrait32(i,header){
 const [h,k]=portraits32[i],name=short[i]
 const src=header?plates31[h][0]:'f'+k+'/2/0'
 const zoom=header?'<button class="zoom32" onclick="open31('+h+')" aria-label="'+tr31('放大原圖','元の絵を拡大')+'">＋</button>':''
 const prim=header?title31(plates31[h]):name
 return '<figure class="photo31 face32" '+(header?'data-print="'+h+'"':'')+'><button type="button" class="play32" onclick="pose32(this,'+i+')" aria-label="'+name+'　'+portraitTag32+'">'+plate31(src,prim)+'</button>'+zoom+'<figcaption><span aria-live="polite">'+e(prim)+'</span><span class="tip32">'+portraitTag32+'</span></figcaption></figure>'
}
async function pose32(btn,i){
 const [h,k,poses,zh,ja]=portraits32[i],p=((+btn.dataset.pos||0)+1)%4
 btn.dataset.pos=p
 const token=btn.paintId=(btn.paintId||0)+1
 const base=btn.closest('figure').hasAttribute('data-print'),t=plates31[h]
 const alt=p?short[i]+tr31('','　')+tr31(zh,ja)[p-1]:base?title31(t):short[i]
 const src=p||!base?'f'+k+'/2/'+(p?poses[p-1]:0):t[0]
 const im=new Image();im.src='../../art/'+src.split('/')[0]+'.webp'
 try{await im.decode()}catch{btn.dataset.pos=0;return}
 if(!btn.isConnected||btn.paintId!==token)return
 const frame=btn.firstElementChild
 const tmp=document.createElement('div');tmp.innerHTML=plate31(src,alt)
 const next=tmp.firstElementChild.firstElementChild
 frame.replaceChildren(next);frame.setAttribute('aria-label',alt)
 btn.parentElement.querySelector('figcaption span').textContent=alt
 if(next.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)next.animate([{opacity:.72},{opacity:1}],{duration:190,easing:'ease-out'})
}
const basicFront32=front31,basicProfile32=profile
front31=function(h){
 const i=portraits32.findIndex(t=>t[0]===h)
 return i<0?basicFront32(h):portrait32(i,true)
}
profile=function(i){
 basicProfile32(i)
 const el=$('pane').querySelector('.still')
 if(el&&portraits32[i])el.outerHTML=portrait32(i,false)
}
