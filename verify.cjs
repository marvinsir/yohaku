// Run with Node and Playwright from the project checkout. Each case gets isolated storage.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const url = require('node:url').pathToFileURL(require('node:path').join(__dirname, 'index.html')).href
let browser
async function run(fn,width=390,height=844) {
 const context=await browser.newContext({viewport:{width,height},hasTouch:true,isMobile:true})
 try {
  const p=await context.newPage(),failures=[]
  p.setDefaultTimeout(8000)
  p.on('pageerror',err=>failures.push(err.message))
  await p.goto(url)
  await fn({p,e:(f,arg)=>p.evaluate(f,arg),click:selector=>p.locator(selector).first().tap()})
  assert.deepEqual(failures,[])
 } finally {await context.close()}
}
const cases={}
cases['43']=async()=>run(async({p,e,click,shot})=>{
 const errors=[];p.on('pageerror',err=>errors.push(err.message))
 const out=await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t+' '+root.innerText.slice(-108))};const tap=cmd=>{const b=document.querySelector('[onclick="'+cmd+'"]');ok(b,cmd);b.click()}
 let count=0;walk15.started=true
 for(mode=0;mode<3;mode++)for(let k=0;k<7;k++){
  begin(k,false);live8?next8():turn10(1);const was=root.querySelector(".speech")?.textContent;street15('map');home()
  ok(root.querySelectorAll('[onclick*="street15(\'notes\')"]').length===1,'notes');tap('begin('+k+',true)')
  ok(i===k&&root.querySelector(".speech")?.textContent===was,'position');count++
 }
 mode=s.lang8=0;walk15.contacts={1:{id:3},5:{id:null,order42:3},2:{id:null,order42:2}};street15('map');home();ok(+pending43()===5&&walkLead23().k===5&&root.innerText.includes(who7(5)),'newest');return count
 })
 console.log(43,out)
 await p.reload();await click('.start9 button:nth-child(2)');assert.equal(await e(()=>i),6)
 assert.deepEqual(errors,[])
})

cases['44']=async()=>run(async({p,e,click,shot})=>{
 const errors=[];p.on('pageerror',err=>errors.push(err.message))
 const out=await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t+' '+root.innerText.slice(-108))};const tap=cmd=>{const b=document.querySelector('[onclick="'+cmd+'"]');ok(b,cmd);b.click()}
 let a=walk15,n=0,nq=0;a.started=true
for(mode=0;mode<3;mode++)for(const help of [false,true])for(let b=0;b<4;b++)for(let p=0;p<8;p++){
 s.guide23=help;hour15(b);visit15(p);street15('map')
 let f=focus44();ok(root.querySelector('.here15').textContent===loc15(f.p)&&root.querySelector('.way15 .go15').textContent.includes(loc15(f.p)),'map')
 visit15(p)
 if(next15(p,b)[0]<0){let L=walkLead23(),btn=root.querySelector('.buttons15 .go15');ok(btn.textContent.includes(time15[L.b]),'label');btn.click();ok(a.p===L.p&&a.band===L.b&&a.shots.length===0&&next15(a.p,a.band)[0]>=0,'next');nq++}n++
}
mode=0;a.contacts={};a.notes={0:[0,0]};a.contacts[4]={id:null,entered:true,ans:0};hour15(0);root.querySelector('.way15 .go15').click();ok(a.stage==='meet'&&a.k===0,'miss')
for(let k=0;k<7;k++)a.contacts[k]={entered:true,id:null,ans:0};visit15(0);tap('point23()');ok(a.stage==='notes','done');return [n,nq]
 })
 console.log(44,out)
 
 assert.deepEqual(errors,[])
})

cases['45']=async()=>run(async({p,e,click,shot})=>{
 const errors=[];p.on('pageerror',err=>errors.push(err.message))
 const out=await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t+' '+root.innerText.slice(-108))};const tap=cmd=>{const b=document.querySelector('[onclick="'+cmd+'"]');ok(b,cmd);b.click()}
 let count=0
for(mode=0;mode<3;mode++)for(let k=0;k<7;k++){
 begin(k,false)
 let t=trips16.find(t=>t.k===k&&/^d\d+$/.test(t.trigger)),id=t.n,z=+t.trigger.slice(1)
 let q=s.phone[i]={p:Array(z).fill(0),base:[...path],t:k===2?'bill':k===5?'film':'invite',j:0}
 daily();openMessages10(true);replyInvite22(id,'go');ok(live16?.id===id,'open '+id);step16(0)
 let at=live16.at,x=detail16().text,dlg=document.getElementById("modal10");ok(at===1,'step')
 tap('skip45()');ok(dlg.open,'confirm');dlg.close();tap('slots10()');store10(1,true);ok(dlg.innerText.includes(w(t.title)),'info');dlg.close()
 tap('pause45()');ok(q.paused45[id]&&q.p.length===z&&!q.trip16,'pause');openMessages10(true);ok(dlg.innerText.includes('02/'),'paused mark');replyInvite22(id,'go');ok(live16.at===at&&detail16().text===x,'resume')
 home();ok(root.innerText.includes(w(t.title)),'home');begin(k,true);slots10();restore10(1);ok(live16.at===at&&detail16().text===x,'restore');exit16(false)
 ok(s.phone[k].done16[id]===2&&!s.phone[k].paused45?.[id]&&!s.phone[k].trip16,'pass');count++
}
return count
 })
 console.log(45,out)
 
 assert.deepEqual(errors,[])
})

cases['46']=async()=>run(async({p,e,click,shot})=>{
 const errors=[];p.on('pageerror',err=>errors.push(err.message))
 const out=await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t+' '+root.innerText.slice(-108))};const tap=cmd=>{const b=document.querySelector('[onclick="'+cmd+'"]');ok(b,cmd);b.click()}
 let n=0,dlg=document.getElementById('modal10')
for(mode=0;mode<3;mode++)for(let k=0;k<7;k++)for(let j=0;j<2;j++){
 begin(k,false);let q=s.phone[i]={p:[0,0],t:k===2?'bill':k===5?'film':'invite',base:[...path],j:0};daily();let initial=JSON.stringify(model(k,q).opts)
 ok(root.querySelector('.work46'),'no note '+k);tap('showWork46()');tap('answer46('+j+')');ok(dlg.innerText.includes(work46(k,5+j)),'reply');dlg.close()
 ok(!root.querySelector('.work46')&&q.p.length===2&&initial===JSON.stringify(model(k,q).opts),'changed')
 q.p.push(0,0,0);daily();ok(!root.querySelector('.work46'),'too early')
 q.p.push(0);daily();tap('showWork46()');ok(dlg.innerText.includes(work46(k,7+j)),'later');dlg.close();ok(!root.querySelector('.work46'),'repeat')
 openMessages10();ok(dlg.innerText.includes(work46(k,7+j))&&model(k,q).r.filter(x=>x[2]===work46(k,7+j)).length===1,'missing in phone');dlg.close()
 rewind7(1);ok(q.p.length===2&&q.shift46==null&&root.querySelector('.work46'),'rewind');n++
}
return n
 })
 console.log(46,out)
 
 assert.deepEqual(errors,[])
})

cases['47']=async()=>run(async({p,e,click,shot})=>{
 const errors=[];p.on('pageerror',err=>errors.push(err.message))
 const out=await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t+' '+root.innerText.slice(-108))};const tap=cmd=>{const b=document.querySelector('[onclick="'+cmd+'"]');ok(b,cmd);b.click()}
 let a=0,links=new Set
for(mode=0;mode<3;mode++){
 books9();document.querySelector('.press24').click();let d=document.getElementById('paper24');ok(d.open,'scrapbook');ok(d.querySelectorAll('ol li').length===22&&d.querySelector('ol:last-of-type').children.length===2,'order')
 for(let j=11;j<=19;j++){
  d.querySelector('[data-paper="open'+j+'"]').click()
  ok(d.querySelector('.read24 p')?.innerText.length>45,'empty')
  for(let x of d.querySelectorAll('a')){ok(x.href.startsWith('https:')&&x.rel.includes('noopener'),'link');links.add(x.href)}
  d.querySelector('[data-paper="index"]').click();a++
 }
 d.close()
 for(let k=0;k<7;k++){begin(k,false);s.phone[k]={p:[0,0],base:[...path],t:'invite',j:0};daily();tap('showWork46()');let m=document.getElementById('modal10');m.querySelector('.ref47 summary').click();ok(m.querySelector('.ref47[open] p')?.innerText.length>45,'job');m.close()}
}
return [a,links.size]
 })
 console.log(47,out)
 
 assert.deepEqual(errors,[])
})

cases['48']=async()=>run(async({p,e,click})=>{
const errors=[];p.on("pageerror",x=>errors.push(x.message));const url=p.url()
await p.goto(new URL('guide/index.html',url).href)
const links=await e(()=>{
 let a=[];for(m=0;m<3;m++)for(k=0;k<7;k++){
  render();const d=el('scene').querySelectorAll('article details');if(d.length!==2||el('spoil').open||[...d].some(x=>x.open))throw Error('spoiler')
  for(let x of d)x.open=true
  if(document.documentElement.scrollWidth>innerWidth+1)throw Error('overflow')
  a.push([m,k,el('scene').querySelector('.go48').href])
 }return a
})
for(let [m,k,link] of links){
 await p.goto(link)
 assert.equal(await e(()=>document.getElementById('modal10').open&&!location.search.includes('meet')),true)
 await e(k=>start48(k),k)
 assert.deepEqual(await e(()=>[mode,walk15.stage,next15(walk15.p,walk15.band)[0]]),[m,'site',k])
}
await e(()=>{begin(3,false);turn10(1);street15('map')})
await p.goto(links[3][2]);await click('[onclick="start48(3)"]');assert.deepEqual(await e(()=>[i,s.cursor10[i].at]),[3,1])
await p.goto(links[1][2]);await e(()=>{start48(1);walkIn42(1);encounter15(1)})
await p.goto(links[1][2]);await e(()=>start48(1));assert.deepEqual(await e(()=>[walk15.stage,walk15.k,walk15.line]),['meet',1,1])
assert.deepEqual(errors,[]);console.log(links.length,'guide links, resume story, interrupted meeting')
})

cases['49']=async()=>run(async({p,e,click})=>{
const url=p.url(),errs=[];p.on('pageerror',x=>errs.push(x.message))
for(let lang of ['zh','ja']){
 await p.goto(new URL('novel/'+lang+'/index.html',url).href)
 console.log(lang,await e(()=>{
 let total=0,words=0
 for(let [i,h] of [1,7,12,16,19,23,26,29].entries()){
 const saved=JSON.stringify([st.sel,st.marks])
 for(let cut of [true,false]){
 st.cut=cut;go(h,B[h].p.length-1)
 let d=paper.querySelector('[data-piece49]');if(!d||d.open)throw Error('scene '+h)
 d.querySelector('summary').click()
 if(!d.open||!d.innerText.includes(pieces49[i][1])||c!==h||document.documentElement.scrollWidth>innerWidth+1)throw Error('wrong chapter '+h)
 d.querySelector('button').click();if(d.open)throw Error('close')
 profile(i);let x=modal.querySelector('[data-piece49]');x.querySelector('summary').click()
 if(!x.innerText.includes(pieces49[i].at(-1)))throw Error('profile');dismiss();total+=2
 }
 if(saved!==JSON.stringify([st.sel,st.marks]))throw Error('changed progress')
 words+=pieces49[i].join('').length
 }
 return [total,words,B.length]
 }))
}
if(errs.length)throw Error(errs.slice(0,3))
},360,740)

cases['50']=async()=>run(async({p,e,click,shot})=>{
 const errors=[];p.on('pageerror',err=>errors.push(err.message))
 const out=await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t+' '+root.innerText.slice(-108))};const tap=cmd=>{const b=document.querySelector('[onclick="'+cmd+'"]');ok(b,cmd);b.click()}
 let n=0,help=()=>{root.querySelector('[onclick="size()"],[onclick="setup22()"]')?.click();let el=dlg22.querySelector('.now50 p');ok(el?.textContent.length>10&&!/NaN|undefined/.test(el.textContent),'help');ok(dlg22.querySelector('.coachSetting23'),'guide');dlg22.close();n++}
for(mode=0;mode<3;mode++){
 home();help();size();dlg22.querySelector('[onclick="quick23()"]').click();ok(dlg22.querySelectorAll('.manual23 b').length===8,'manual');dlg22.close()
 walk15.started=true;street15('map');help();visit15(1);help();raise15();help();street15('site');walkIn42(3);help()
 for(let k=0;k<7;k++){
  begin(k,false);help();let q=s.phone[k]={base:[...path],p:[0,0],j:0,t:k===2?'bill':k===5?'film':'invite'}
  daily();help();tap('showWork46()');tap('later50()');daily();ok(!root.querySelector('.work46')&&!q.shift46,'hide')
  openMessages10();tap('showWork46(true)');tap('answer46(1)');tap('openMessages10()')
  let d=document.getElementById('modal10');ok(d.innerText.includes(work46(k,6)),'phone');d.close();q.p.push(0,0,0,0);daily();tap('showWork46()');ok(d.innerText.includes(work46(k,8)),'echo');d.close()
  rewind7(1);ok(!q.later50&&q.shift46==null,'rewind')
  const id=trips16.find(t=>t.k===k&&/^d\d+$/.test(t.trigger)).n;jump16(id,'main');help();exit16(false)
 }
}
return n
 })
 console.log(50,out)
 
 assert.deepEqual(errors,[])
})

cases['branches']=async()=>run(async({p,e,click})=>{
 let errors=[];p.on('pageerror',e=>errors.push(e.message))
 await click('#snd')
 const out=await e(async()=>{
 let frames=0,counts=[],skips=[],backs=0,bad=[]
 if(onAir)soundToggle()
 for(mode=0;mode<3;mode++){
 let count=0
 i=0;path=['start'];s.sample16={};s.tryNight17={}
 for(let t of [...trips16].sort((a,b)=>a.n-b.n)){
 let id=t.n;jump16(id,'preview')
 if(!live16){skips.push([mode,id]);continue}
 for(let j=0;live16&&j<65;j++){
  if(live16.at===1&&!live16.peek&&j===1){back16();if(live16.at===0)backs++;else throw Error('rewind '+id)}
  let r=detail16();frames++
  if(!root.querySelector('.trip16')||!r.text||String(r.text).includes('undefined'))bad.push([mode,id,j])
  if(r.game)play16(j%3)
  else step16(r.opt.length?0:undefined)
 }
 if(live16)throw Error('stuck on '+id)
 if(!s.sample16[id])throw Error('did not store '+id)
 if(++count%12===0)await new Promise(r=>setTimeout(r,18))
 }
 counts.push(count)
 }
 mode=0;s.phone={};i=0;path=['start','west'];show();back()
 return {frames,backs,counts,skips,back:path.join('/'),bad:bad.slice(0,8)}
 })
 console.log(out);assert.deepEqual(out.bad,[]);assert.deepEqual(out.skips,[]);assert.deepEqual(out.counts,[134,134,134])
 if(errors.length)throw Error(errors[0])
},375,790)

cases['privacy']=async()=>run(async({p,e,shot,click})=>{const err=[],base=p.url();p.on("pageerror",v=>err.push(v.message));p.on('requestfailed',r=>{if(!r.failure().errorText.includes('ABORTED'))err.push(r.url().slice(-65))});for(let lang of ['zh','ja']){await p.goto(new URL('novel/'+lang+'/index.html',base).href);console.log(lang);
console.log(await e(async()=>{
let n=0,m=0;for(let cut of [true,false]){st.cut=cut;for(let h=0;h<34;h++){
 go(h);const el=paper.querySelector('header .frame31')
 if(!el)throw Error('header '+h)
 let img=new Image;img.src=getComputedStyle(el.querySelector('.art31')).backgroundImage.split('"')[1];await img.decode()
 paper.querySelector('header .view31,header .zoom32').click()
 if(!modal.open||!modal.querySelector('.turn39'))throw Error('zoom '+h);dismiss();n++
 if(paper.querySelector('header .play32')){const btn=paper.querySelector('.play32'),i=portraits32.findIndex(a=>a[0]===h);const set=new Set;for(let k=0;k<4;k++){await pose32(btn,i);set.add(btn.innerHTML)}if(set.size!==4)throw Error('face');m++}
 if(cut){step(1);if(paper.querySelector('header .photo31'))throw Error('repeat')}
}}
st.cut=false;go(4,113);await new Promise(r=>setTimeout(r,70));settings();let a=new URL(modal.querySelector('a.swap40').href);if(a.searchParams.get('p')!=='113'||a.searchParams.get('ch')!=='5')throw Error('lang '+a);modal.querySelectorAll('.toggle40 button')[1].click();dismiss()
for(let [h,k] of nights34){go(h-1,k);if(paper.querySelector('details.night34, .night34'))throw Error('hidden')}
settings();modal.querySelector('.toggle40 button').click();dismiss()
if(!paper.querySelector('.night34')||paper.querySelector('.night34').open)throw Error('fold')
return [n,m,!!st.skip40,new Set(plates31.map(a=>a[0])).size,nights34.map(x=>x[0])]
}))
}if(err.length)throw Error(err.slice(0,4))},390,812)

cases.endings=async()=>run(async({p})=>{
 p.setDefaultTimeout(30000)
 const out=await p.evaluate(async()=>{
 if(onAir)soundToggle();let contacts=Array(7).fill(0);let count=0,frames=0,over=0,day=0,visited=new Set(),marks=0,bad=[],mapped=0
 for(let file of ["art/00_Cast.webp","art/01_Chikage.webp","art/02_Natsu.webp","art/03_Mio.webp","art/04_Saki.webp","art/05_Sumire.webp","art/06_Ritsuko.webp","art/07_Maho.webp","art/08_Yohaku.webp","art/barber-case.png","art/bg0.webp","art/bg1.webp","art/chikage-rain.webp","art/door.webp","art/f0.webp","art/f1.webp","art/f2.webp","art/f3.webp","art/f4.webp","art/f5.webp","art/f6.webp","art/ill1.webp","art/ill10.webp","art/ill11.webp","art/ill12.webp","art/ill13.webp","art/ill14.webp","art/ill15.webp","art/ill16.webp","art/ill17.webp","art/ill18.webp","art/ill19.webp","art/ill2.webp","art/ill20.webp","art/ill22.webp","art/ill25.webp","art/ill26.webp","art/ill28.webp","art/ill3.webp","art/ill30.webp","art/ill31.webp","art/ill32.webp","art/ill33.webp","art/ill34.webp","art/ill35.webp","art/ill36.webp","art/ill37.webp","art/ill38.webp","art/ill39.webp","art/ill4.webp","art/ill40.webp","art/ill41.webp","art/ill42.webp","art/ill43.webp","art/ill44.webp","art/ill45.webp","art/ill5.webp","art/ill6.webp","art/ill7.webp","art/ill8.webp","art/ill9.webp","art/last-chair.png","art/maho-park-photo.webp","art/maho-park.webp","art/manga0.webp","art/manga1.webp","art/manga2.webp","art/manga3.webp","art/manga4.webp","art/more0.webp","art/more1.webp","art/more3.webp","art/more4.webp","art/more5.webp","art/n0.webp","art/n3.webp","art/n5.webp","art/natsu-gyoza.webp","art/palm.webp","art/print-0605.png","art/roof.webp","art/saki-park.webp","art/street0.webp","art/street1.webp","art/tokyo13.webp","art/toyama.webp","art/walk15.webp","art/wire-bar.webp","art/wire-cage.webp","art/wire-tower.webp","art/yohaku-night.png","art/yohaku-title.png","icon-16.png","icon-180.png","icon-192.png","icon-32.png","icon-48.png","icon.png","people/0.png","people/1.png","people/2.png","people/3.png","people/4.png","people/5.png","people/6.png","press/Yohaku-Ensemble.png","press/Yohaku-Hatsumode-2027.png","press/Yohaku-Ritsuko-JA.png","press/Yohaku-Sumire-ZH.png"]){let img=new Image;img.src=file;await img.decode();if(!img.width)throw Error(file)}
 function check(){frames++;if(root.querySelector('.choices button[onclick^="go("]')&&R[i]?.nodes?.[path.at(-1)]?.opts.length>1&&!root.querySelector('.inner19'))throw Error('missing thought '+i+' '+path.at(-1));let txt=root.textContent;if(/undefined|NaN|\[object Object\]/.test(txt))throw Error('broken '+i+' '+path.at(-1)+' '+txt.slice(0,160));if(frames%27===0&&document.documentElement.scrollWidth>innerWidth)over++}
 function complete(){
 let guard=0
 while(++guard<500){ if(root.querySelector(".trip16")){check();root.querySelector(".opts16 button").click();continue} 
 check()
 if(root.querySelector('.conversation14')){if(active14()?.step===0)contacts[i]++;root.querySelector('.choices14 button').click();continue}
 if(live8){next8((count+guard)%2);continue}
 if(test8){let t=test8;if(t.z===(t.guess===+(t.answer==='b')?4:3))finish8();else testStep8(t.z===1?count%3:-1);continue}
 if(root.querySelector('.after15')){root.querySelector('.buttons15 button').click();continue}
 if(root.querySelector(".exchange15")){root.querySelector(".buttons15 button").click();continue}
 if(pending(i)){let z=s.phone[i].p.length;if(z===2&&count%3!==0&&root.querySelector('.work46')){showWork46();answer46(count%2);document.getElementById('modal10').close()}advanceDay([count%2,0,count%2,0,Math.floor(count/2)%2,0,count%2,0,count%2,count%2,count%2,count%3,Math.floor(count/2)%2,0,Math.floor(count/2)%3,0][z]);if(z===15)day++;continue}
 if(read10&&read10.at<read10.seq.length-1){turn10(1);continue}
 if(i===6&&path.at(-1)==='sea'&&s.song9<8){sing9(s.song9+1);continue}
 if(root.querySelector('#b10')&&count%8===0){mark10();marks++}
 return
 }
 throw Error('loop '+i+' '+path+' '+root.innerText.slice(-80))
 }
 for(let lang=0;lang<3;lang++){
 mode=s.lang8=lang;s.seen=R.map(()=>[]);home()
 visited.clear()
 for(let [k,r] of R.entries()){console.log("checking",lang,k,frames);walk15.contacts[k]={id:null,band:0,ans:k%2,entered:true};
 for(let [id,n] of Object.entries(r.nodes)){
 for(let pack of L)if(pack[k][id].ops.some(v=>!v||v==='Continue'||v==='次へ'))bad.push([k,id])
 if(!label10(k,id))throw Error('title '+k+' '+id)
 mapped++
 }
 for(let [g,guide] of D.guides[k].entries()){
 await new Promise(resolve=>setTimeout(resolve,20)); begin(k,false)
 for(let t of guide.slice(1)){
 complete();let id=path.at(-1);visited.add(i+id)
 let btn=Array.from(root.querySelectorAll('.choices button')).find(el=>el.getAttribute('onclick').startsWith("go('"+t+"'"))
 if(!btn&&root.querySelector('.follow12'))btn=root.querySelector('button.speech');if(!btn)throw Error('missing '+lang+' '+k+' '+id+' -> '+t+' '+root.innerText.slice(-180));btn.click();document.querySelector('#inner19 [data-decide]')?.click()
 }
 complete();visited.add(i+path.at(-1));if(!s.seen[k].includes('E'+(g+1)))throw Error('ending '+lang+' '+k+g)
 flip10();check();count++
 }
 let queue=[['start']],seen=new Set()
 while(queue.length){
 let g=queue.shift(),end=g.at(-1)
 if(seen.has(end))continue
 seen.add(end)
 for(let [to,_,cond] of r.nodes[end].opts)if(!cond||cond==='+'||g.includes(cond))queue.push([...g,to])
 if(visited.has(k+end))continue
 await new Promise(resolve=>setTimeout(resolve,20)); begin(k,false)
 for(let t of g.slice(1)){
 complete();let btn=Array.from(root.querySelectorAll('.choices button')).find(el=>el.getAttribute('onclick').startsWith("go('"+t+"'"))
 if(!btn&&root.querySelector('.follow12'))btn=root.querySelector('button.speech');if(!btn)throw Error('side path '+lang+' '+k+' '+g+' '+root.innerText.slice(-120));btn.click();document.querySelector('#inner19 [data-decide]')?.click()
 }
 complete();visited.add(i+path.at(-1));check()
 }
 }
 books9();check();if(done()!==7||total()!==42)throw Error('journal')
 for(let k=0;k<7;k++)for(let j=1;j<7;j++){rerun10(k,j,0);check()}
 for(let z=0;z<13;z++){ending10(z);check()}
 letter10(2);document.querySelector('#letter').value='<我想念你> こんにちは';seal10(2);check()
 }
 let missing=R.map((r,k)=>Object.keys(r.nodes).filter(id=>!visited.has(k+id)))
 return {count,contacts,frames,over,day,marks,mapped,visited:visited.size,missing,bad:bad.slice(0,10)}
})
 console.log(out)
 assert.equal(out.count,126)
 assert.equal(out.visited,165)
 assert.deepEqual(out.missing.flat(),[])
 assert.deepEqual(out.bad,[])
 assert.equal(out.over,0)
},360,760)

cases['51']=async()=>run(async({p,e,click})=>{const out=await e(()=>{mode=0;const ok=(v,t)=>{if(!v)throw Error(t+' '+root.innerText.slice(-92))};
let total=0
for(const t of trips16.filter(x=>/^d\d+$/.test(x.trigger))){
 let z=+t.trigger.slice(1);ok(t.n===44||cal[t.k].dates[steps[z]]===t.date.slice(5),'day '+t.n)
 ok(due51(t,'d'+z)&&!due51(t,'rest')&&(!z||!due51(t,'d'+(z-1))),'due')
 ok(lookup16[t.n].trigger===t.trigger,'lookup');total++
}
for(mode=0;mode<3;mode++)for(let k=0;k<7;k++){
 begin(k,false);let q=s.phone[k]={p:[0,0,1],base:[...path],t:k===2?'bill':k===5?'film':'invite',j:0}
 daily();let t=lookup16[140+k];ok(q.invites22?.[t.n]==='new'&&!inviteCards22(q).includes(w(t.title)),'reveal '+k)
 q.p.push(0);delete q.invites22;offer16(q,'d4');ok(q.invites22[t.n]==='later'&&past51(q,t),'migration')
}return [total,'21 invitations & migrations']

});console.log(out)
})

cases['52']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let hits=0
for(mode=0;mode<3;mode++)for(let k=0;k<7;k++)for(let z of [3,6]){
 const id=(z===3?140:160)+k,t=lookup16[id];ok(t.trigger==='d'+z&&hint51(t)===w(cue52(t))&&w(cue52(t).slice(3)), 'cue '+id)
 {
 begin(k,false);let q=s.phone[k]={p:Array(z).fill(1),base:[...path],t:k===2?'bill':k===5?'film':'invite',j:0};daily()
 let el=root.querySelector('.cue52')
 ok(el&&el.innerText.includes(hint51(lookup16[id])),'no cue '+id)
 el.querySelectorAll('button')[1].click();daily();ok(!root.querySelector('.cue52')&&q.invites22[id]==='later','later')
 openMessages10(true);replyInvite22(id,'go');ok(live16.id===id,'jump');exit16(false);ok(q.p.length===z,'calendar')}
 hits++
}return hits
}))})

cases['53']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let n=0;for(mode=0;mode<3;mode++)for(let k=0;k<7;k++)for(let j of [0,1]){
 i=k;let id=140+k,q=s.phone[k]={p:Array(6).fill(0),base:['invite'],t:k===2?'bill':k===5?'film':'invite',j:0,done16:{[id]:1},notes19:{[id]:j}}
 let [x,y]=close53[2*k+j].map(v=>w(v));ok(model(k,q).x.includes(x),'draft')
 q.p.push(0);ok(model(k,q).x.includes(y)&&model(k,q).r.some(a=>a[2]===y),'sent')
 q.p[6]=1;ok(!model(k,q).r.some(a=>a[2]===y),'unsent')
 rewindDate21(3);ok(q.notes19[id]==null&&!model(k,q).x.includes(x),'rewind');n++
}return n
}))})

cases['54']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let n=0
for(let k=0;k<7;k++)for(let j=1;j<=6;j++){
 let id='E'+j
 for(mode=0;mode<3;mode++){
 s.history16={};s.letters54={};s.seen[k]=[id]
 let eligible=trips16.filter(t=>t.k===k&&available16(t,id)&&!(t.n>=80&&t.n<=86)),seen=new Set()
 for(let turn=0;turn<25;turn++){
 let a=letters54(k,id,-1)[0],html=letter54(k,id,-1)
 if(!a){ok(!html,'empty');break}
 ok((html.match(/open54\(/g)||[]).length===1&&!html.includes(w(a.list[0].title)),'one letter')
 let t=a.list[0];ok(!seen.has(t.n)&&!read54(t,id),'hidden');seen.add(t.n);s.letters54[t.n+'_'+id]=1;n++
 }
 ok(eligible.length===seen.size,'reachable')
 }
}return n
}))})

cases['55']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let count=0
for(mode=0;mode<3;mode++)for(let k=0;k<7;k++)for(let j=1;j<=6;j++)for(let scene=0;scene<4;scene++){
 let id='E'+j,q={source:'album',ending:id,id:[110,110,120,130][scene]+k,hist:[{at:0,j:scene%2}],friend:!coupled17(k,id)},a=plan55(q)
 ok(!!a===coupled17(k,id)&&!plan55({...q,source:'preview'}),'gate')
 if(a){s.door55=a;ok(a.scene===scene&&door55(k,id,-1).includes('choose55(0,')&&!door55((k+1)%7,id,-1),'invitation')
 for(let v of [0,1,2]){a.answer=v;ok(door55(k,id,-1).includes('choose55(3,'),'reply');count++}}
}return count
}))})

cases['56']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let n=0
for(mode=0;mode<3;mode++)for(let k=0;k<7;k++){
 const id='E'+loves17[k][0],a={k,id,answer:0};s.stays56={[k+'_'+id]:a}
 let r=shelf56(k,id,-1),y=r.indexOf('</details>')
 ok(y>0&&!/<details[^>]* open/.test(r)&&r.slice(y).includes(esc(bed56[k][mode*3+2])),'morning '+k)
 ok(!shelf56((k+1)%7,id,-1),'cross');for(let j of [1,2]){a.answer=j;ok(!shelf56(k,id,-1)&&!result55(a).includes('room56'),'skip')};n++
}return n
}))})

cases['57']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let count=0
for(mode=0;mode<3;mode++)for(let j=0;j<7;j++){
 s.seen=R.map(()=>[]);let [a,b]=scraps57[j],prev=scraps57[(j+6)%7];ok(prev[1]===a&&b!==a,'pair')
 ok(!paper57(-1,-1),'blank');s.seen[a]=['E3'];let single=paper57(-1,-1)
 ok(single.includes(w(scraps57[j].slice(5)))&&!paper57(b,-1),'single')
 s.seen[prev[0]]=['E1'];ok(paper57(a,-1).includes(w(prev.slice(2,5))),'link');count++
}return count
}))})

cases['58']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let n=0;for(mode=0;mode<3;mode++)for(let k=0;k<7;k++)for(let j of [0,1])for(let t=0;t<4;t++){
 i=k;let q=s.phone[k]={p:Array(10).fill(j),base:['invite'],t:k===2?'bill':k===5?'film':'invite',j:0}
 let m=model(k,q),v=home58[k].slice(mode*4);ok(m.x.includes(v[0])&&m.opts.length===2&&m.opts[0].includes(v[1]),'family')
 q.p.push(j);ok(model(k,q).x.includes(v[2+j]),'reply')
 q.p.push(Math.min(2,t),t===3?1:0,0);ok(model(k,q).x.includes(w(lesson58[t])),'growth');n++
}return n
}))})

cases['album60']=async()=>run(async({p,e})=>{
 console.log(await e(()=>{let n=0,f=0,accepted=0;const ok=(x,y)=>{if(!x)throw Error(y)}
for(mode=0;mode<3;mode++)for(let k=0;k<7;k++)for(let end=1;end<7;end++)for(let b of [110,120,130]){
 const id='E'+end,t=lookup16[b+k]
 if(!available16(t,id))continue
 s.seen[k]=[id];s.history16={};s.letters54={};s.doors60={};delete s.door55;s.stays56={}
 showBook16(k,id)
 ok(!root.innerHTML.includes('bookPick16('),'no book')
 open54(k,end,b+k);ok(live16?.ending===id,'missing '+b+' '+id)
 for(let j=0;j<30&&live16;j++){
 const r=detail16();if(live16.wire22){live16.wire22=null;draw16();continue}
 step16(r.opt.length?(r.q.at===0&&mode===1?1:0):undefined);f++
 }
 ok(!live16&&s.history16[b+k]?.ending===id&&root.innerHTML.includes('bookPick16('+(b+k)+')'),'finish '+(b+k)+' '+id)
 ok(!!s.door55===coupled17(k,id),'door')
 if(s.door55){
 ok(root.innerHTML.includes('choose55(0,'+k+','+end+')'),'choice');choose55(mode,k,end)
 ok(root.innerHTML.includes('choose55(3,')&&root.innerHTML.includes('class="room56"')===(mode===0),'privacy')
 choose55(3,k,end);ok(!s.door55&&!Object.keys(s.doors60).length&&!!s.stays56[k+'_'+id]===(mode===0),'shelf')
 accepted++
 }
 n++
}
return [n,f,accepted]}))
})
cases['settings60']=async()=>run(async({p,e,click})=>{
 await click('#preferences22')
 await click('#color-22-1')
 await e(()=>{if(!document.body.classList.contains('color'))throw Error('full color');dlg22.close()})
 await p.reload()
 await e(()=>{if(!document.body.classList.contains('color')||!s.color)throw Error('persistence');setup22();player22();if(!dlg22.open||!dlg22.querySelector('#box22'))throw Error('player');dlg22.close()})
 for(let lang of ['zh','ja']){
 await p.goto(new URL('novel/'+lang+'/index.html',url).href)
 await e(()=>{for(let j=0;j<7;j++)for(let hidden of [false,true]){st.skip40=hidden;profile(j);let d=modal.querySelector('.keys60');if(hidden?!!d:!d||d.open||d.querySelector('details').open)throw Error('night');dismiss()}})
 }
})
cases['59']=async()=>run(async({p,e})=>{
 const base=p.url()
 for(let lang of ['zh','ja']){
 await p.goto(new URL('novel/'+lang+'/index.html',base).href)
 console.log(await e(()=>{let count=0;for(let cut of [true,false])for(let h of [...ends59,30]){
 st.cut=cut;go(h,B[h].p.length-1);let cards=paper.querySelectorAll('.extra59')
 if(cards.length!==(h===30?7:1))throw Error('chapter '+h)
 for(let d of cards){if(d.open)throw Error('open');d.querySelector('summary').click();if(!d.open||!d.innerText.trim())throw Error('empty');d.querySelector('button').click();count++}
 }return count}))
 }
 await p.goto(new URL('guide/index.html',base).href)
 await e(()=>{for(m=0;m<3;m++)for(k=0;k<7;k++){render();if(!document.querySelector('.reader40 a[href*="ch=31"]'))throw Error('link')}})
})

cases['60']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let n=0
for(mode=0;mode<3;mode++){
 home();ok(!/tone8|audio9\(\)|playRoom22|player22\(\)|mixer13\(\)/.test(root.innerHTML)&&root.innerHTML.includes('id="snd"'),'cover')
 const before=onAir
 for(let v of [1,0]){
 setup22();setting22('color',v);const h=dlg22.innerHTML
 ok(h.includes('color-22-'+v+'" aria-pressed="true')&&h.includes('player22()')&&h.includes('mixer13()'),'settings')
 ok(+JSON.parse(localStorage.getItem(key)).color===v&&before===onAir,'persist')
 dlg22.close();n++
 }
 s.doors60={};for(let k=0;k<7;k++)for(let j of loves17[k]){s.door55={k,id:'E'+j,scene:0};saveDoor60()}
 ok(Object.keys(s.doors60).length===10,'separate')
 ok((doors60(0,'E1',-1).match(/class="letter54 door55"/g)||[]).length===1,'one invite')
}return n
}))})

cases['61']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let saved=JSON.stringify([s.slot10,s.fin,s.phone]);delete s.roll61
ok(Object.keys(ledger61()).length===0,'old');s.seen=R.map(()=>['E1'])
for(let k=0;k<7;k++)ok(can61(k),'link')
ok(!can61(0,'E5')&&!can61(1,'E4'),'sensitive')
s.seen[0].push('E5');s.lastEnd17={0:'E5'};ok(!can61(0)&&!entry61(0,'E5'),'not alive')
s.roll61={v:1,notes:{0:{pick:4,done:true}}};ok(!mark61(0),'invalid')
ok(saved===JSON.stringify([s.slot10,s.fin,s.phone]),'save');return 7
}))})

cases['62']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;
let hits=0,idx=0,[a,b]=pairs61[idx]
for(mode=0;mode<3;mode++)for(let order of [[a,b],[b,a]])for(let pick of [0,1]){
 s.seen=R.map(()=>[]);s.lastEnd17={};delete s.roll61
 s.seen[order[0]]=['E1'];ok(!both61(idx)&&!write61(idx,pick,true),'single')
 s.seen[order[1]]=['E1'];ok(both61(idx),'both')
 const before=JSON.stringify([s.seen,s.fin,s.slot10])
 open61(a);read61(idx);choose61(idx,pick)
 ok(mark61(idx)?.pick===pick&&!mark61(idx).done,'pause')
 s.roll61=JSON.parse(localStorage.getItem(key)).roll61
 finish61(idx);let d=links61[idx],html=body61(idx,2)
 ok(html.includes(esc(w(d.after[pick])))&&!html.includes(esc(w(d.after[1-pick])))&&html.includes(d.pub),'turn')
 i=b;let q=s.phone[b]={p:Array(13).fill(0),base:['invite'],t:b===2?'bill':b===5?'film':'invite',j:0}
 ok(model(b,q).x.includes(w(d.echo[pick])),'echo')
 write61(idx,1-pick,true);ok(!model(b,q).x.includes(w(d.echo[pick]))&&before===JSON.stringify([s.seen,s.fin,s.slot10]),'replace')
 hits++
}

return hits
}))})

cases['63']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;
let hits=0,idx=1,[a,b]=pairs61[idx]
for(mode=0;mode<3;mode++)for(let order of [[a,b],[b,a]])for(let pick of [0,1]){
 s.seen=R.map(()=>[]);s.lastEnd17={};delete s.roll61
 s.seen[order[0]]=['E1'];ok(!both61(idx)&&!write61(idx,pick,true),'single')
 s.seen[order[1]]=['E1'];ok(both61(idx),'both')
 const before=JSON.stringify([s.seen,s.fin,s.slot10])
 open61(a);read61(idx);choose61(idx,pick)
 ok(mark61(idx)?.pick===pick&&!mark61(idx).done,'pause')
 s.roll61=JSON.parse(localStorage.getItem(key)).roll61
 finish61(idx);let d=links61[idx],html=body61(idx,2)
 ok(html.includes(esc(w(d.after[pick])))&&!html.includes(esc(w(d.after[1-pick])))&&html.includes(d.pub),'turn')
 i=b;let q=s.phone[b]={p:Array(13).fill(0),base:['invite'],t:b===2?'bill':b===5?'film':'invite',j:0}
 ok(model(b,q).x.includes(w(d.echo[pick])),'echo')
 write61(idx,1-pick,true);ok(!model(b,q).x.includes(w(d.echo[pick]))&&before===JSON.stringify([s.seen,s.fin,s.slot10]),'replace')
 hits++
}
for(let p of [0,1]){let a=plan63(p);ok(a.room[0][4]===12&&a.beats.at(-1)>5&&strip63(p).includes('listen63'),'sound')}
return hits
}))})

cases['64']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;
let hits=0,idx=2,[a,b]=pairs61[idx]
for(mode=0;mode<3;mode++)for(let order of [[a,b],[b,a]])for(let pick of [0,1]){
 s.seen=R.map(()=>[]);s.lastEnd17={};delete s.roll61
 s.seen[order[0]]=['E1'];ok(!both61(idx)&&!write61(idx,pick,true),'single')
 s.seen[order[1]]=['E1'];ok(both61(idx),'both')
 const before=JSON.stringify([s.seen,s.fin,s.slot10])
 open61(a);read61(idx);choose61(idx,pick)
 ok(mark61(idx)?.pick===pick&&!mark61(idx).done,'pause')
 s.roll61=JSON.parse(localStorage.getItem(key)).roll61
 finish61(idx);let d=links61[idx],html=body61(idx,2)
 ok(html.includes(esc(w(d.after[pick])))&&!html.includes(esc(w(d.after[1-pick])))&&html.includes(d.pub),'turn')
 i=b;let q=s.phone[b]={p:Array(13).fill(0),base:['invite'],t:b===2?'bill':b===5?'film':'invite',j:0}
 ok(model(b,q).x.includes(w(d.echo[pick])),'echo')
 write61(idx,1-pick,true);ok(!model(b,q).x.includes(w(d.echo[pick]))&&before===JSON.stringify([s.seen,s.fin,s.slot10]),'replace')
 hits++
}

return hits
}))})

cases['65']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;
let hits=0,idx=3,[a,b]=pairs61[idx]
for(mode=0;mode<3;mode++)for(let order of [[a,b],[b,a]])for(let pick of [0,1]){
 s.seen=R.map(()=>[]);s.lastEnd17={};delete s.roll61
 s.seen[order[0]]=['E1'];ok(!both61(idx)&&!write61(idx,pick,true),'single')
 s.seen[order[1]]=['E1'];ok(both61(idx),'both')
 const before=JSON.stringify([s.seen,s.fin,s.slot10])
 open61(a);read61(idx);choose61(idx,pick)
 ok(mark61(idx)?.pick===pick&&!mark61(idx).done,'pause')
 s.roll61=JSON.parse(localStorage.getItem(key)).roll61
 finish61(idx);let d=links61[idx],html=body61(idx,2)
 ok(html.includes(esc(w(d.after[pick])))&&!html.includes(esc(w(d.after[1-pick])))&&html.includes(d.pub),'turn')
 i=b;let q=s.phone[b]={p:Array(13).fill(0),base:['invite'],t:b===2?'bill':b===5?'film':'invite',j:0}
 ok(model(b,q).x.includes(w(d.echo[pick])),'echo')
 write61(idx,1-pick,true);ok(!model(b,q).x.includes(w(d.echo[pick]))&&before===JSON.stringify([s.seen,s.fin,s.slot10]),'replace')
 hits++
}

return hits
}))})

cases['66']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;
let hits=0,idx=4,[a,b]=pairs61[idx]
for(mode=0;mode<3;mode++)for(let order of [[a,b],[b,a]])for(let pick of [0,1]){
 s.seen=R.map(()=>[]);s.lastEnd17={};delete s.roll61
 s.seen[order[0]]=['E1'];ok(!both61(idx)&&!write61(idx,pick,true),'single')
 s.seen[order[1]]=['E1'];ok(both61(idx),'both')
 const before=JSON.stringify([s.seen,s.fin,s.slot10])
 open61(a);read61(idx);choose61(idx,pick)
 ok(mark61(idx)?.pick===pick&&!mark61(idx).done,'pause')
 s.roll61=JSON.parse(localStorage.getItem(key)).roll61
 finish61(idx);let d=links61[idx],html=body61(idx,2)
 ok(html.includes(esc(w(d.after[pick])))&&!html.includes(esc(w(d.after[1-pick])))&&html.includes(d.pub),'turn')
 i=b;let q=s.phone[b]={p:Array(13).fill(0),base:['invite'],t:b===2?'bill':b===5?'film':'invite',j:0}
 ok(model(b,q).x.includes(w(d.echo[pick])),'echo')
 write61(idx,1-pick,true);ok(!model(b,q).x.includes(w(d.echo[pick]))&&before===JSON.stringify([s.seen,s.fin,s.slot10]),'replace')
 hits++
}

return hits
}))})

cases['67']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;
let hits=0,idx=5,[a,b]=pairs61[idx]
for(mode=0;mode<3;mode++)for(let order of [[a,b],[b,a]])for(let pick of [0,1]){
 s.seen=R.map(()=>[]);s.lastEnd17={};delete s.roll61
 s.seen[order[0]]=['E1'];ok(!both61(idx)&&!write61(idx,pick,true),'single')
 s.seen[order[1]]=['E1'];ok(both61(idx),'both')
 const before=JSON.stringify([s.seen,s.fin,s.slot10])
 open61(a);read61(idx);choose61(idx,pick)
 ok(mark61(idx)?.pick===pick&&!mark61(idx).done,'pause')
 s.roll61=JSON.parse(localStorage.getItem(key)).roll61
 finish61(idx);let d=links61[idx],html=body61(idx,2)
 ok(html.includes(esc(w(d.after[pick])))&&!html.includes(esc(w(d.after[1-pick])))&&html.includes(d.pub),'turn')
 i=b;let q=s.phone[b]={p:Array(13).fill(0),base:['invite'],t:b===2?'bill':b===5?'film':'invite',j:0}
 ok(model(b,q).x.includes(w(d.echo[pick])),'echo')
 write61(idx,1-pick,true);ok(!model(b,q).x.includes(w(d.echo[pick]))&&before===JSON.stringify([s.seen,s.fin,s.slot10]),'replace')
 hits++
}

return hits
}))})

cases['68']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;
let hits=0,idx=6,[a,b]=pairs61[idx]
for(mode=0;mode<3;mode++)for(let order of [[a,b],[b,a]])for(let pick of [0,1]){
 s.seen=R.map(()=>[]);s.lastEnd17={};delete s.roll61
 s.seen[order[0]]=['E1'];ok(!both61(idx)&&!write61(idx,pick,true),'single')
 s.seen[order[1]]=['E1'];ok(both61(idx),'both')
 const before=JSON.stringify([s.seen,s.fin,s.slot10])
 open61(a);read61(idx);choose61(idx,pick)
 ok(mark61(idx)?.pick===pick&&!mark61(idx).done,'pause')
 s.roll61=JSON.parse(localStorage.getItem(key)).roll61
 finish61(idx);let d=links61[idx],html=body61(idx,2)
 ok(html.includes(esc(w(d.after[pick])))&&!html.includes(esc(w(d.after[1-pick])))&&html.includes(d.pub),'turn')
 i=b;let q=s.phone[b]={p:Array(13).fill(0),base:['invite'],t:b===2?'bill':b===5?'film':'invite',j:0}
 ok(model(b,q).x.includes(w(d.echo[pick])),'echo')
 write61(idx,1-pick,true);ok(!model(b,q).x.includes(w(d.echo[pick]))&&before===JSON.stringify([s.seen,s.fin,s.slot10]),'replace')
 hits++
}

return hits
}))})

cases['69']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;{let checks69=0,win=document.getElementById('modal10')
 for(mode=0;mode<3;mode++){
 s.seen=R.map(()=>['E1']);s.seen[0].push('E5');s.lastEnd17={0:'E5'};delete s.alt69;delete s.ask69;delete s.roll61
 ok(!both61(4)&&!both61(5)&&paths69(-1).includes('switch69(0)'),'route')
 switch69(0);ok(both61(4)&&both61(5)&&!can61(0)&&!entry61(0,'E5'),'alternate')
 let before=JSON.stringify([s.seen,s.lastEnd17,s.slot10,s.fin])
 for(let j=6;j>=0;j--)for(let p of [0,1]){
 write61(j,p,true);eve69();ok(win.innerHTML.includes(w(aids69[j*3+p])),'offer');help69(j)
 ok(win.innerHTML.includes(w(aids69[j*3+2]))&&asked69(),'accept')
 write61(j,1-p,true);ok(!asked69(),'reset');checks69++}
 ok(available69().length===7&&before===JSON.stringify([s.seen,s.lastEnd17,s.slot10,s.fin]),'preserve');switch69(0);ok(available69().length===5,'remove')
 }
 let vol=document.getElementById('vol');vol.value='52';onAir=true;s.room10=true;s.v13place=50;ok(canHear69(),'sound check')
 let el=document.createElement('button'),status=document.createElement('small'),div=document.createElement('div');div.append(el,status)
 if(!el.nextElementSibling)el.nextElementSibling=status
 vol.value='0';listen63(el,1);ok(!player63&&!canHear69(),'zero');vol.value='55';onAir=false;listen63(el,0);ok(!player63&&!canHear69(),'muted')
 return checks69}
}))})

cases['70']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;{let count70=0,d=document.getElementById('modal10')
for(const language of [0,1,2])for(let direction of [1,-1]){mode=language;
 s.seen=R.map(()=>['E1']);s.lastEnd17={};delete s.ask69;delete s.roll61;delete s.print70
 let old=JSON.stringify([s.seen,s.slot10,s.fin,s.letters])
 for(let i=0;i<7;i++){
 let j=direction===1?i:6-i;write61(j,i%2,false);ok(!door70(),'unfinished');finish61(j);ok(!door70(),'no reply')}
 for(let i=0;i<7;i++){
 help69(i);ok(ready70()&&door70().includes('photo70'),'ready')
 photo70();ok(d.innerHTML.includes('wait70()')&&d.innerHTML.includes(esc(face16(pairs61[i][0]))),'dialog')
 wait70();cancel70();ok(tick70===null&&!s.print70,'cancel')
 reveal70();ok(d.innerHTML.includes('art/print-0605.png')&&s.print70&&d.innerHTML.includes(receipt79())&&receipt79()&&JSON.parse(localStorage.getItem(key)).print70,'picture')
 s.print70=false;count70++
 }
 ending10(ep10.length-2);ok(!root.innerHTML.includes('photo70()'),'too soon')
 ending10(ep10.length-1);ok(root.innerHTML.includes('photo70()')&&root.innerHTML.includes('letter10(6)'),'last')
 write61(6,1-mark61(6).pick,true);ok(!ready70(),'changed');help69(6);s.seen[0].push('E5');s.lastEnd17[0]='E5';ok(!ready70(),'closed');s.seen[0].pop();s.lastEnd17={}
 ok(ready70()&&old===JSON.stringify([s.seen,s.slot10,s.fin,s.letters]),'original')
}return count70}
}))})

cases['71']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;home();ok(edition71==='七つの灯'&&root.innerHTML.includes('夜明けの余白'),'cover');return 'cover'
}))})

cases['72']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;s.seen=R.map(()=>[]);s.runs={};s.history16={};delete s.side16;ok(spare72(),'new');home();let slot=root.querySelector('.treat15');if(slot)ok(slot.querySelector('.link16')&&slot.querySelector('.readNovel23'),'drawer');s.side16={id:1};ok(!spare72(),'side');delete s.side16;s.runs[0]=['start'];ok(!spare72(),'route');s.runs={};s.seen[4]=['E1'];ok(!spare72(),'end');return 4
}))})

cases['73']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let n=0;s.runs={};ok(!bookmarks73(),'empty');for(mode=0;mode<3;mode++){s.runs={};for(let k=0;k<7;k++){s.last9=k;s.runs[k]=['start'];let h=bookmarks73();ok(h.indexOf(who7(k))>0&&h.includes('begin('+k+',true)')&&!h.includes('undefined'),'route'+k);n++}s.runs[1]=['E3'];s.runs[2]=['oops'];ok(!bookmarks73().includes('begin(1,')&&!bookmarks73().includes('begin(2,'),'invalid')}return n
}))})

cases['74']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let a=walk15,n=0;a.started=true;for(mode=0;mode<3;mode++){a.contacts={0:{order42:1}};ok(!list74(),'single');for(let k=1;k<7;k++)a.contacts[k]={order42:k+1};ok(pending74()[0]===6&&list74().includes('meet74(0)'),'sort');for(let k of pending74()){meet74(k);ok(a.stage==='site'&&a.p===returnSpots15[k][0]&&a.band===returnSpots15[k][1]&&next15(a.p,a.band)[0]===k&&!a.contacts[k].entered,'meet');a.contacts[k].entered=true;n++}ok(!list74(),'clear')}return n
}))})

cases['75']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let n=0,a=walk15;for(let p=0;p<8;p++)for(let band=0;band<4;band++){let t={p,band,id:7,x:.2,y:.5,lens:1};Object.assign(a,t,{shots:[t,{...t,roof:true},{...t,band:(band+1)%4},{...t,ring:true}]});let j=JSON.stringify(a);ok(prints75().length===1&&previous75().includes('50 mm')&&JSON.stringify(a)===j,'frames');ok(matching42(a)===t,'dupe');n++}return n
}))})

cases['76']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let n=0;for(mode=0;mode<3;mode++)for(let k=0;k<7;k++){let t=trips16.find(x=>x.k===k&&/^d/.test(x.trigger)),id=t.n,b={at:1,source:'main',id},q={paused45:{[id]:b}};ok(resume76(q,t).includes('02 /'),'at');b.at=999;ok(!resume76(q,t),'corrupt');b.at=1;b.source='preview';ok(!resume76(q,t),'preview');n++}return n
}))})

cases['77']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let n=0;for(mode=0;mode<3;mode++)for(let k=0;k<7;k++)for(let v of [0,1]){let q={p:Array(9).fill(0),shift46:v},a=echo77(k,q);ok(a&&model(k,q).x.includes(a),'home');ok(!echo77(k,{...q,skip:true})&&!echo77(k,{...q,shift46:null}),'skip');q.p.pop();ok(!model(k,q).x.includes(a),'undo');n++}return n
}))})

cases['78']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;s.lastEnd17={};s.seen=R.map(()=>['E1']);let hits=0;for(mode=0;mode<3;mode++)for(let j=0;j<7;j++)for(let p=0;p<2;p++)for(let order of [[j,near78[j]],[near78[j],j]]){delete s.roll61;write61(order[0],p,true);ok(!splice78(j),'one');write61(order[1],p,true);let a=splice78(j);ok(a&&body61(j,2).includes(a)&&!body61(j,0).includes(a),'two');write61(j,1-p,true);ok(a!==splice78(j),'change');hits++}return hits
}))})

cases['79']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;s.seen=R.map(()=>['E1']);s.lastEnd17={};s.print70=false;ok(!receipt79(),'early');for(let j=0;j<7;j++)write61(j,1,true);s.print70=true;let n=0;for(mode=0;mode<3;mode++)for(let j=0;j<7;j++){s.ask69={j,pick:1};for(let v=0;v<2;v++){call79(v);ok(s.call79[j+'-1']===v&&receipt79().includes('✓')&&JSON.parse(localStorage.getItem(key)).call79[j+'-1']===v,'call');n++}}s.ask69.pick=0;ok(!receipt79(),'invalid');return n
}))})

cases['80']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let n=0;for(mode=0;mode<3;mode++)for(let a=0;a<2;a++)for(let c=0;c<2;c++){let y={a,c},f=['a0','a1','c0','c1','','','heavy'];ok(f.filter(t=>lineYU90(t,y,false)).length===4&&!lineYU90('heavy',y,false)&&lineYU90('heavy',y,true),'flags');n++}return n
}))})

cases['81']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let n=0;for(mode=0;mode<3;mode++)for(let p=0;p<2;p++){let cap=[0,2.3,6.1,8.3,11].map(t=>line81(p,t));ok(cap.every(Boolean)&&new Set(cap).size>=4,'timeline');let btn=document.createElement('button'),small=document.createElement('small'),wrap=document.createElement('div');wrap.append(btn,small);if(btn.isConnected===undefined){btn.nextElementSibling=small;btn.isConnected=true}else document.body.append(wrap);let a=player63={el:btn,label:'x'};fail81(a);ok(!player63&&small.textContent&&btn.textContent==='x','retry');wrap.remove();n++}return n
}))})

cases['82']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;for(let p=0;p<2;p++){let a=plan63(p);ok(a.room.some(r=>r[0]+r[4]>=12)&&a.beats.length>=4,'ambience')}return 2
}))})

cases['83']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;s.seen=R.map(()=>[]);ok(!ready70()&&bookmarks73()==='','new');return 1
}))})

cases['84']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;for(mode=0;mode<3;mode++){let p=related30(4);ok(p.includes('novel/')&&p.includes('guide/'),'links')}return 3
}))})

cases['85']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;ok(!replyInvite22.toString().includes('window.confirm')&&replyInvite22.toString().includes('resume76'),'once');return 1
}))})

cases['86']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let n=0;for(mode=0;mode<3;mode++)for(let k=0;k<7;k++){let link=related30(k);ok(link.includes('route='+k)&&link.includes('novel/'),'route');n++}ok(!related30(7),'secret');return n
}))})

cases['87']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let n=0;for(mode=0;mode<3;mode++)for(i=0;i<7;i++)for(let [j,route]of D.guides[i].entries()){path=['start'];s.seen[i]=['E1'];for(let id of route.slice(1)){let edge=R[i].nodes[path.at(-1)].opts.find(o=>o[0]===id);ok(edge&&eligible(edge[2]),'path');path.push(id);n++}ok(path.at(-1)==='E'+(j+1),'end')}return n
}))})

cases['88']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;ok(valid88({seen:R.map(()=>[])})&&!valid88({seen:Array(7).fill(4)})&&!slot88({i:8,path:['bad']}),'schema');for(let k=0;k<7;k++){i=k;path=['start'];s.phone[k]=null;store10(0,true);ok(slot88(s.slot10[0]),'save');if(k)ok(s.before88.i===k-1&&backup88().includes('copy88(0)'),'swap')}let initial=localStorage.getItem(key);protect88=true;can=false;save();ok(warning88().includes('status')&&localStorage.getItem(key)===initial,'protect');return 7
}))})

cases['89']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;for(let tag of ['a','select','summary','button','textarea','input'])ok(hold89({target:{closest:q=>q.split(',').includes(tag)}}),tag);ok(!hold89({target:{closest:()=>null}})&&hold89({isComposing:true}),'body');return 8
}))})

cases['90']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};mode=0;let n=0;for(let j=0;j<7;j++){let a=pairs61[j],b=pairs61[near78[j]];ok(new Set([...a,...b]).size===3,'shared');n++}ok(!valid88({seen:R.map(()=>[]),runs:{0:[]}})&&!valid88({seen:R.map(()=>[]),runs:{0:['bad']}}),'invalid run');ok(valid88({seen:R.map(()=>[]),runs:{0:['start']}}),'valid run');return n
}))})

cases['91']=async()=>run(async({p,e,click})=>{console.log(await e(()=>{const ok=(v,t)=>{if(!v)throw Error(t)};let n=0
for(mode=0;mode<3;mode++){
 const lines=new Set()
 for(const t of trips16){
  const msg=invite91(t),bg=about91({id:t.n,at:0})
  ok(msg&&bg?.text&&!lines.has(msg)&&!/[~^|]/.test(msg+bg.text),'mail/background '+mode+' '+t.n)
  lines.add(msg);n++
  if(t.trigger.startsWith('x'))ok(w(dest91[t.n]),'destination '+t.n)
 }
 ok(lines.size===134,'coverage')
 for(const id of [45,130,131,132,133,134,135,136])for(const j of [0,1]){
  const at=id===45?8:2
  ok(about91({id,at,hist:[{at:at-1,j}]}).text===w(places91[13+j]),'bar '+id)
 }
 ok(about91({id:103,at:3}).text===w(places91.roppongi)&&!about91({id:103,at:6}),'new location')
 ok(about91({id:31,at:8}).text===w(places91.boxes),'afterword')
 s.history16={};s.letters54={};s.mail54={};s.seen[3]=['E6'];s.doors60={};delete s.door55
 showBook16(3,'E6')
 ok(letter54(3,'E6',-1).includes('chooseLetter91(3,6,103)'),'find sushi')
 const original=letter54(3,'E6',-1)
 chooseLetter91(3,6,73);chooseLetter91(3,1,103);chooseLetter91(4,6,103)
 ok(letter54(3,'E6',-1)===original,'ineligible')
 chooseLetter91(3,6,103)
 ok(letter54(3,'E6',-1).includes('open54(3,6,103)')&&!read54(lookup16[103],'E6'),'preview only')
 ok(invite91(lookup16[103],'E1')!==invite91(lookup16[103],'E6'),'relationship')
 for(let j=0;j<2;j++)for(const id of [31,103]){
  s.letters54={};s.history16={};showBook16(3,'E6');chooseLetter91(3,6,id);open54(3,6,id)
  ok(live16?.friend&&live16.ending==='E6','friend')
  let count=0
  while(live16&&count++<15){let r=detail16();ok(r.text&&!r.text.includes('undefined')&&!r.text.includes('~'),'branch '+id);step16(r.opt.length?j:undefined)}
  ok(count===9&&!live16&&read54(lookup16[id],'E6')&&!read54(lookup16[id],'E1'),'finish '+id)
 }
}return n
}))})

function checkLab92(k){
 const ok=(v,t)=>{if(!v)throw Error(k+' '+mode+' '+t)}
 let count=0
 for(mode=0;mode<3;mode++)for(let early of [0,1])for(let draft of [0,1]){
  const q={p:Array(11).fill(0),shift46:early}
  q.p[6]=draft;q.p[10]=1-draft
  const show=()=>model(k,JSON.parse(JSON.stringify(q))),[act,hand,send,answer]=order92(k,q).map(w)
  const old=model(k,{p:q.p})
  ok(old.opts.length===3&&show().opts[3]===act&&show().opts.slice(0,3).join()===old.opts.join(),'options')
  ok(!order92(k,{...q,skip:true})&&!order92(k,{...q,shift46:'1'}),'invalid')
  ok(!model(k,{...q,shift46:1-early}).opts.includes(act),'other answer')
  for(const first of [0,1,2,3]){
   q.p.push(first)
   ok(show().x.includes(hand)===(first===3),'handoff')
   q.p.push(draft,0)
   ok(show().opts.length===(first===3?4:3)&&show().opts.includes(send)===(first===3),'follow-up')
   for(let last=0;last<show().opts.length;last++){
    q.p.push(last)
    let m=show(),sent=first===3&&last===3
    ok(!JSON.stringify(m).includes('undefined')&&m.x.includes(answer)===sent,'end')
    for(const t of [send,answer])ok(m.r.filter(row=>row[2]===t).length===Number(sent),'history')
    q.p.pop();count++
   }
   q.p.length=11
   ok(!show().x.includes(hand)&&!show().r.some(row=>row[2]===answer),'undo')
  }
 }
 return count
}

cases['92']=async()=>run(async({e})=>assert.equal(await e(checkLab92,0),156))

cases['93']=async()=>run(async({e})=>assert.equal(await e(checkLab92,1),156))

cases['94']=async()=>run(async({e})=>assert.equal(await e(checkLab92,2),156))

cases['95']=async()=>run(async({e})=>assert.equal(await e(checkLab92,3),156))

cases['96']=async()=>run(async({e})=>assert.equal(await e(checkLab92,4),156))

cases['97']=async()=>run(async({e})=>assert.equal(await e(checkLab92,5),156))

cases['98']=async()=>run(async({e})=>assert.equal(await e(checkLab92,6),156))

cases['99']=async()=>run(async({e})=>{
 const n=await e(()=>{
  const dlg=document.getElementById('modal10')
  const ok=(x,t)=>{if(!x)throw Error(t+' '+mode+' '+i)}
  const tap=cmd=>{const el=dlg.querySelector('button[onclick="'+cmd+'"]');ok(el,cmd);el.click()}
  let total=0
  for(mode=0;mode<3;mode++)for(let k=0;k<7;k++)for(let first of [0,1])for(let len of [2,3,4,5]){
   begin(k,false)
   const q=s.phone[k]={p:Array(len).fill(0),shift46:first,base:[...path],j:0,t:k===2?'bill':k===5?'film':'invite'}
   daily()
   openMessages10();tap('showWork46(true)');tap('revise99(true)')
   tap('showWork46(true)');ok(q.shift46===first,'keep')
   tap('revise99(true)');tap('replace99('+first+',true)')
   ok(q.shift46===1-first&&dlg.innerText.includes(work46(k,4-first))&&!dlg.innerText.includes(work46(k,3+first)),'change')
   replace99(first,true);ok(q.shift46===1-first,'stale click')
   tap('openMessages10()');ok(dlg.innerText.includes(work46(k,6-first)),'history')
   q.p=Array(6).fill(0);showWork46(true);ok(!dlg.querySelector('[onclick^="revise99"]'),'day five')
   replace99(1-first,true);dlg.close()
   q.p=Array(11).fill(0);ok(model(k,q).opts[3]===w(lab92[k][1-first][0]),'changed path')
   rewind7(1);ok(q.shift46==null,'rewind');total++
  }
  return total
 })
 assert.equal(n,168)
 console.log('Edit, keep, lock, rewind',n)
})

cases['labUI']=async()=>run(async ({p,e})=>{
 const stats=await e(()=>{
  const ok=(v,t)=>{if(!v)throw Error(t+' '+i+' '+mode+' '+root.innerText.slice(-120))}
  const tap=cmd=>{let b=root.querySelector('button[onclick="'+cmd+'"]');ok(b&&b.getBoundingClientRect().width>0,cmd);b.click()}
  let n=0
  for(mode=0;mode<3;mode++)for(let k=0;k<7;k++)for(let j of [0,1]){
   begin(k,false)
   const q=s.phone[k]={p:Array(11).fill(0),shift46:j,base:[...path],j:0,t:k===2?'bill':k===5?'film':'invite'}
   daily()
   const [act,hand,send,answer]=order92(k,q).map(w)
   ok(root.innerText.includes(act),'job')
   tap('advanceDay(3)');ok(root.innerText.includes(hand),'handoff')
   tap('advanceDay(0)');tap('advanceDay(0)')
   ok(root.innerText.includes(send),'send')
   tap('advanceDay(3)');ok(root.innerText.includes(answer),'answer')
   ok(JSON.parse(localStorage.getItem(key)).phone[k].p[14]===3,'saved')
   ok(document.documentElement.scrollWidth<=innerWidth+1,'overflow')
   openMessages10()
   const dlg=document.getElementById('modal10')
   ok(dlg.innerText.includes(answer),'phone')
   dlg.close()
   tap('undoDay()');tap('advanceDay(2)')
   ok(!root.innerText.includes(answer)&&!model(k,q).r.some(t=>t[2]===answer),'unsent')
   rewind7(8);tap('advanceDay(2)')
   ok(!root.innerText.includes(hand)&&q.p[11]===2,'miss')
   n++
  }
  return n
 })
 assert.equal(stats,42)
 console.log('Touch layout · lab, history, undo, missed appointments',stats)
})

cases['100']=async()=>run(async({p,e})=>{
 const base=p.url()
 const links=await e(()=>{
  let visits=[]
  for(mode=0;mode<3;mode++)for(i=0;i<7;i++)for(let a of [0,1]){
   const q=s.phone[i]={p:Array(15).fill(0),shift46:a,base:['start'],t:'invite'}
   if(onFile100(i,q))throw Error('ordinary path')
   q.p[11]=3
   const [act,hand,sent,reply]=order92(i,q).map(w)
   if(onFile100(i,q).includes(esc(reply)))throw Error('did not send')
   q.p[14]=3;showWork46(true)
   const dlg=document.getElementById('modal10'),ln=dlg.querySelector('details.lab100')
   ln.querySelector('summary').click()
   if(!ln.open||![act,hand,sent,reply].every(x=>ln.textContent.includes(x)))throw Error('file '+i)
   visits.push(ln.querySelector('a').href);dlg.close()
   q.closed=true;path=['start',q.t]
   if(!keepsake().includes(esc(reply)))throw Error('back of photo')
   q.skip=true
   if(onFile100(i,q)||keepsake())throw Error('skipped')
  }
  return [...new Set(visits)]
 })
 assert.equal(links.length,21)
 const labels=await e(()=>Object.values(lab92).map((rows,k)=>rows.map((a,j)=>[shift46[k][j+3],a[0],a[2]])))
 await p.goto(new URL('guide/index.html',base).href)
 assert.deepEqual(await e(()=>Object.values(labGuide92)),labels)
 for(let m=0;m<3;m++)for(let k=0;k<7;k++){
  await p.goto(links[m*7+k])
  if(m===2){
   assert.ok(await e(v=>['ja30','zh30'].every(id=>new URL(document.getElementById(id).href).searchParams.get('lab')===String(v)),k))
   continue
  }
  const value=await e(k=>{
   const id=[5,6,4,0,1,3,2][k],ch=[26,29,22,6,11,19,16][k]-1
   const card=modal.querySelector('[data-lab="'+k+'"]'),before=JSON.stringify(st)
   if(!modal.open||!card||!prints92[id].every(x=>card.textContent.includes(x)))throw Error('story '+k)
   if(modal.scrollWidth>modal.clientWidth+1)throw Error('overflow '+k)
   const addr=new URL(card.querySelector('a').href)
   if(addr.searchParams.get('lab')!==String(k))throw Error('swap')
   list100()
   if(JSON.stringify(st)!==before||modal.querySelectorAll('.choice').length!==7)throw Error('bookmark')
   profile(id)
   if(!modal.querySelector('details.lab92')?.textContent.includes(prints92[id][0]))throw Error('portrait')
   dismiss()
   for(const cut of [false,true]){
    st.cut=cut;go(ch,B[ch].p.length-1)
    const leaf=paper.querySelector('.lab92')
    if(!leaf||leaf.open||!prints92[id].every(x=>leaf.textContent.includes(x)))throw Error('chapter '+ch)
   }
   return true
  },k)
  assert.ok(value)
 }
 console.log('Lab links, translations and reader cards',links.length)
},360,740)

;(async()=>{
 const args=process.argv.slice(2)
 const selected=args.length?args:Object.keys(cases)
 browser=await chromium.launch({headless:true,channel:process.env.YOHAKU_BROWSER||undefined})
 try{
  for(const name of selected){
   assert(Object.hasOwn(cases,name), 'Unknown test '+name)
   console.log('Checking',name)
   await cases[name]()
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
