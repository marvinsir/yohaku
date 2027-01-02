// Each bed is filtered, slowly modulated noise. Fade between spaces, never stack loops.
channels36.push(['bed37','level37',tr31('環境聲','環境音')])
st.bed37=st.bed37===true
st.level37=st.level37>=0&&st.level37<=100?Number(st.level37):32
document.querySelector('.strip36').insertAdjacentHTML('beforeend','<button data-sound="bed37" onclick="switch36(this)">'+tr31('環境聲','環境音')+'　<span></span></button>')
sync36()
const beds37={
 room:[[185,.25,.073,.24],[1240,.025,.112,.18]],
 bar:[[255,.23,.068,.31],[735,.065,.225,.21],[2450,.009,.093,.45]],
 city:[[155,.42,.082,.68],[465,.105,.16,.5],[1810,.027,.076,.74]],
 wind:[[310,.16,.139,.75],[1110,.055,.078,.74],[3640,.02,.222,.41]],
 rail:[[126,.43,.086,.54],[410,.17,.102,.69],[1660,.028,2.6,.6]],
 dryer:[[120,.55,.92,.34],[392,.152,.93,.42],[1030,.039,1.83,.51]],
 water:[[580,.1,.23,.55],[2030,.055,.155,.65],[4680,.024,.71,.3]],
 lab:[[166,.275,.25,.26],[640,.062,.167,.42],[2370,.024,.33,.58]],
 cinema:[[120,.35,.069,.22],[660,.039,.16,.19],[1180,.034,12,.46]]
}
const map37='room lab room wind city room wind city city room city room room city room city cinema room room lab rail room lab room bar bar dryer room city lab lab lab room lab'.split(' ')
const quiet37={5:96,11:94,15:99,17:149,22:60,26:47,29:102}
let place37=(h,k)=>k>=quiet37[h+1]?'room':map37[h]
let live37=null,noise37=null,frame37=0
const labels82={room:['室內','室内'],city:['街邊','街の音'],wind:['風聲','風'],bar:['吧檯','カウンター'],rail:['電車','電車'],dryer:['烘衣機','乾燥機'],water:['水聲','水音'],lab:['沖印店','写真店'],cinema:['放映廳','映画館'],hall:['球道','ボウリング場'],rain:['雨聲','雨']}
function report82(name=''){
 const node=document.getElementById('place82')
 if(!node)return
 const label=name&&labels82[name]?tr31(...labels82[name]):st.bed37&&st.level37===0?tr31('音量為零','音量ゼロ'):''
 if(node.textContent!==label)node.textContent=label
 node.hidden=!label||reader.hidden
}
function stop37(fade,next=''){
 report82(next)
 if(!live37)return
 const {gain,nodes}=live37,t=ctx.currentTime
 live37=null
 gain.gain.cancelScheduledValues(t)
 gain.gain.setTargetAtTime(0,t,fade/5)
 for(const node of nodes)node.stop(t+fade)
}
bedUpdate36=function(){
 if(!st.bed37||!st.level37||paused36||document.hidden||reader.hidden||!allowed36){
  stop37(.09);return
 }
 if(!wake36()){report82();return}
 const name=place37(c,j),now=ctx.currentTime,volume=.62*st.level37/100
 if(live37?.name===name){
  report82(name)
  if(live37.volume!==volume){live37.volume=volume;live37.gain.gain.setTargetAtTime(volume,now,.04)}
  return
 }
 stop37(.95,name)
 if(!noise37)noise37=texture36(5.32)
 const gain=ctx.createGain(),nodes=[]
 gain.gain.value=0;gain.gain.setTargetAtTime(volume,now,.24);gain.connect(ctx.destination)
 for(const [freq,amp,rate,amount] of beds37[name]){
  const s=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),depth=ctx.createGain(),swell=ctx.createOscillator(),mix=ctx.createGain()
  s.buffer=noise37;s.loop=true;filter.type='bandpass';filter.Q.value=1.24;filter.frequency.value=freq
  depth.gain.value=amp*amount;mix.gain.value=amp;swell.frequency.value=rate
  swell.connect(depth).connect(mix.gain);s.connect(filter).connect(mix).connect(gain)
  s.start(now,Math.random()*4);swell.start();nodes.push(s,swell)
 }
 live37={name,nodes,gain,volume}
}
function follow37(){
 if(!st.bed37)return
 cancelAnimationFrame(frame37)
 frame37=requestAnimationFrame(()=>{
  if(!reader.hidden&&!modal.open&&!lock)locate()
  if(live37?.name!==place37(c,j)||reader.hidden)bedUpdate36()
 })
}
document.querySelector('.strip36').insertAdjacentHTML('beforeend','<small id="place82" hidden style="align-self:center;margin-inline:5px"></small>')
hooks31.push(()=>{bedUpdate36();follow37()})
modal.addEventListener('close',follow37)
window.addEventListener('resize',follow37,{passive:true})
window.addEventListener('scroll',follow37,{passive:true})
const home37=home
home=function(){fold34();home37();bedUpdate36()}
