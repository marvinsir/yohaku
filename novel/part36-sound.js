// Gesture-activated Web Audio. No samples, autoplay or network access.
const channels36=[['fx','level36',tr31('翻頁與快門','ページとシャッターの音')]]
st.level36=st.level36>=0&&st.level36<=100?Number(st.level36):38
let allowed36=false,paused36=false,bedUpdate36=()=>{}
let starting90=false,failed90=false
function warn90(){
 if(document.hidden||paused36||failed90)return
 failed90=true;report82();toast(tr31('聲音未啟動，請再點一次。','音が出ないときは、もう一度タップしてください。'))
}
function wake36(){
 if(!allowed36||document.hidden||paused36)return false
 try{
  if(!ctx||ctx.state==='closed')ctx=new (window.AudioContext||window.webkitAudioContext)()
  if(ctx.state==='running'){failed90=false;return true}
  if(!starting90){
   starting90=true
   ctx.resume().then(()=>{starting90=false;if(ctx.state==='running'){failed90=false;bedUpdate36()}else warn90()},()=>{starting90=false;warn90()})
  }
  return true
 }catch{starting90=false;warn90();return false}
}
function getSound36(){
 if(document.hidden||paused36)return
 allowed36=true
 if(st.fx||st.bed37){wake36();bedUpdate36()}
}
for(const ev of ['click','keydown','pointerup'])window.addEventListener(ev,evt=>{
 if(!allowed36||failed90||ctx?.state==='suspended'||ctx?.state==='interrupted')getSound36()
},{capture:true})
function pauseSound36(){
 bedUpdate36()
 if(ctx&&ctx.state==='running')ctx.suspend().catch(()=>{})
}
document.addEventListener('visibilitychange',()=>document.hidden?pauseSound36():bedUpdate36())
window.addEventListener('pagehide',()=>{paused36=true;pauseSound36()})
window.addEventListener('pageshow',()=>{paused36=false;bedUpdate36()})
function texture36(sec){
 const b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*sec),ctx.sampleRate)
 const d=b.getChannelData(0)
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
 return b
}
function cue36(name){
 if(!st.fx||!st.level36||!wake36())return
 const seq={
  page:[[0,.15,860,2300,.12,.043],[.069,.14,3400,800,.068,.046],[.175,.051,350,290,.16,.003]],
  shutter:[[0,.038,1450,650,.28,.001],[.022,.035,3300,1500,.16,.002],[.079,.048,1060,440,.2,.001]],
  slip:[[0,.12,2600,800,.092,.012],[.05,.09,900,330,.11,.018]]
 }[name]
 const now=ctx.currentTime
 for(const [at,d,f0,f1,amp,rise] of seq){
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),t=now+at
  src.buffer=texture36(d);filter.type='bandpass';filter.Q.value=.8
  filter.frequency.setValueAtTime(f0,t);filter.frequency.exponentialRampToValueAtTime(f1,t+d)
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(amp*st.level36/100,t+rise);gain.gain.linearRampToValueAtTime(0,t+d)
  src.connect(filter).connect(gain).connect(ctx.destination);src.start(t)
 }
}
snap=()=>cue36('page')
document.addEventListener('click',ev=>{
 if(ev.target.closest('.play32,.zoom32,.view31,.prints33 button'))cue36('shutter')
 else if(ev.target.closest('.nav33 button,.filters33 button,#back,button[onclick="dismiss()"]'))cue36('slip')
},true)
function controls36(){
 return '<div class="sound36">'+channels36.map(([k,v,name])=>'<div class="line36"><button data-sound="'+k+'" aria-pressed="'+!!st[k]+'" onclick="switch36(this)">'+name+'　<span></span></button><label><input type="range" min="0" max="100" value="'+st[v]+'" aria-label="'+name+'　'+tr31('音量','音量')+'" oninput="level36(this,\''+v+'\')" onchange="if(st.'+k+')cueLevel36(\''+k+'\')"><output>'+st[v]+'%</output></label></div>').join('')+'</div>'
}
function cueLevel36(k){if(k==='fx')cue36('page');else bedUpdate36()}
function sync36(){
 document.querySelectorAll('[data-sound]').forEach(b=>{
  const on=!!st[b.dataset.sound];b.setAttribute('aria-pressed',String(on))
  b.querySelector('span').textContent=on?tr31('開','オン'):tr31('關','オフ')
 })
}
function switch36(b){
 const k=b.dataset.sound
 getSound36()
 st[k]=!st[k]
 if(st[k]&&!wake36()){st[k]=false;toast(tr31('這個瀏覽器不能播放聲音。','このブラウザでは音を再生できません。'))}
 sync36();persist()
 if(st[k])cueLevel36(k)
 else bedUpdate36()
}
function level36(slider,v){
 st[v]=Number(slider.value);slider.nextElementSibling.value=slider.value+'%'
 persist();if(v!=='level36')bedUpdate36()
}
const settings36=settings
settings=function(){
 settings36()
 const node=$('pane').querySelectorAll('.opts')[3]
 node.previousElementSibling.textContent=tr31('聲音','サウンド')
 node.outerHTML=controls36()
 sync36()
}
$('caption').insertAdjacentHTML('afterend','<div class="strip36"><button data-sound="fx" onclick="switch36(this)">'+tr31('音效','効果音')+'　<span></span></button></div>')
sync36()
