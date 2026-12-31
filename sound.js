const Music=(()=>{
 let ctx,bus,echo,noise,bgm,on=false,beat=0,place='river',next=0,last=0;
 const tune=[293.66,440,493.88,587.33,659.25,739.99,880,987.77,1174.66]
 const line=[3,5,6,null,5,4,3,null,2,null,1,2,3,null,null,null,4,5,4,3,1,2,0,null,1,null,3,null,null,null,null,null,6,5,6,7,8,null,7,6,5,null,4,3,4,null,null,null,3,4,5,6,4,null,3,2,1,null,0,null,null,null,null,null]
 // Three quiet layers under the melody. World-space emitters follow the direction of the camera.
 let sceneInfo=null,ambience=[],nextDetail=0,nextWave=0,count=0
 const clamp=x=>Math.min(1,Math.max(0,x)),panLimit=x=>Math.max(-.94,Math.min(.94,x))
 function zone(kind,hz,q,pitch,seed){
  const source=ctx.createBufferSource(),g=ctx.createGain(),filter=ctx.createBiquadFilter()
  source.buffer=noise;source.loop=true;source.playbackRate.value=pitch
  filter.type=kind;filter.frequency.value=hz;filter.Q.value=q
  const side=ctx.createStereoPanner?.()
  g.gain.value=0;source.connect(filter);filter.connect(g)
  if(side){g.connect(side);side.connect(bus)}else g.connect(bus)
  source.start(0,seed)
  ambience.push({g:g.gain,p:side?.pan})
 }
 function field(i,l,r,d=.36){
  if(!ambience[i])return
  const g=ambience[i]
  g.g.setTargetAtTime(l,ctx.currentTime,d);g.p?.setTargetAtTime(panLimit(r),ctx.currentTime,d)
 }
 function view(x,z,rightX,rightZ,night,boat,talk){
  if(!on||document.hidden)return
  let row=boat===1,air=boat===2
  let water=row?1:clamp((x+15)/15)*clamp((210-x)/15)
  let shore=clamp(1-Math.abs(x+36)/13)*clamp(1-Math.abs(z)/77)
  const emitter=(X,Z,r)=>{
   let dx=X-x,dz=Z-z,length=Math.hypot(dx,dz)
   return [Math.pow(clamp((r-length)/(r-2)),1.6),panLimit((dx*rightX+dz*rightZ)/(length+.56))]
  }
  let tea=emitter(-39.8,-17.2,15),drums=emitter(-39.73,41.46,33),tile=emitter(-32.18,-41.28,12),cake=emitter(-32.18,18.9,14)
  const nightfall=night>.72
  sceneInfo={x,z,row,air,water,shore,tea,drums,tile,cake,nightfall,talk,rightZ}
  place=nightfall?'night':row||water>.49?'river':tea[0]>.25?'tea':'street'
  const t=ctx.currentTime
  let riverPan=x<0?rightX:x>192?-rightX:Math.sin(t*.43)*.55
  field(0,(.046+.016*Math.sin(t*1.14))*(row?2:1)*water,riverPan)
  field(1,(.016+.009*Math.sin(t*.79+.6))*(row?1.39:1)*water,-riverPan*.64)
  field(2,.024*cake[0]+.011*tea[0]+.0014*shore,cake[0]>tea[0]?cake[1]:tea[1],.21)
 }
 function soundscape(){
  let v=sceneInfo
  if(!v)return
  const {tea,drums,tile,cake,water,row,air,shore,nightfall,talk}=v,t=ctx.currentTime
  if(!air&&water>.42&&t>nextWave){
   nextWave=t+(row?1.65:2.6)+Math.random()*.54
   const side=Math.sin(t*.77)*.76
   const f=(row?.096:.045)*water
   burst(.56,f,560,side);burst(.38,f*.8,1280,side,.056);burst(.63,f*.54,1960,side,.093)
   if(row)tone(181,.69,.031,0,.625,'sine',.041,side)
  }
  if(t<nextDetail)return
  nextDetail=t+2.9+Math.random()*1.32
  count++
  const soft=talk?.52:1
  const chime=(hz,amp,delay,side)=>{
   tone(hz,1.3,amp*soft,delay,.999,'sine',.007,side)
   tone(hz*2.7,.42,amp*.44*soft,delay,1.002,'sine',.006,side)
  }
  if(drums[0]>.042){
   for(let [d,f] of [[0,134],[.322,141],[.82,107]]){
    tone(f,.58,.122*drums[0]*soft,d,.5,'sine',.012,drums[1])
    burst(.143,.056*drums[0]*soft,913,drums[1],d)
   }
   if(count%2)chime(584,.027*drums[0],.85,drums[1])
  }else if(tea[0]>.12){
   chime(1582,.036*tea[0],0,tea[1]);chime(1956,.018*tea[0],.101,tea[1])
   burst(.51,.058*tea[0],2345,tea[1],.34)
  }else if(cake[0]>.1){
   for(let d of [0,.28])tone(231,.23,.078*cake[0]*soft,d,.664,'sine',.006,cake[1])
  }else if(tile[0]>.12){
   for(let i=0;i<3;i++)chime(1280+i*271,.021*tile[0],i*.154,tile[1])
  }else if(shore>.38&&count%2===0){
   const side=Math.sin(t*.45)*.7
   chime(1318,.012,0,side);chime(1661,.008,.192,side)
  }else if(!nightfall&&water>.4&&count%3===1){
   const side=Math.sin(t*.39)*.83
   tone(1493,.33,.014,0,1.31,'sine',.046,side);tone(2080,.29,.012,.19,.735,'sine',.042,side)
  }
 }
 function level(){
  if(!ctx)return
  bus.gain.setTargetAtTime(on&&!document.hidden?.18:0,ctx.currentTime,.055)
 }
 document.addEventListener('visibilitychange',()=>{
  if(!ctx)return
  if(on&&!document.hidden){ctx.resume().catch(()=>{});next=ctx.currentTime+.065}
  level()
 })
 function reset(v){
  place=v;sceneInfo=null
  for(let i=0;i<ambience.length;i++)field(i,0,0,.22)
 }
 function route(node,side,send){
  if(Math.abs(side)>.012&&ctx.createStereoPanner){
   const p=ctx.createStereoPanner();p.pan.value=panLimit(side);node.connect(p);node=p
  }
  node.connect(bus);if(send)node.connect(echo)
 }
 function enable(v){
  if(v&&!ctx){
   const Engine=window.AudioContext||window.webkitAudioContext
   if(!Engine)return false
   try{ctx=new Engine()}catch{return false}
   bus=ctx.createGain();bus.gain.value=0;bus.connect(ctx.destination)
   echo=ctx.createDelay();echo.delayTime.value=.382;const fb=ctx.createGain();fb.gain.value=.29;echo.connect(fb);fb.connect(echo);fb.connect(bus)
   noise=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate);let arr=noise.getChannelData(0)
   for(let i=0;i<arr.length;i++)arr[i]=Math.random()*2-1
   let wind=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),g=ctx.createGain(),wave=ctx.createOscillator(),mod=ctx.createGain()
   wind.buffer=noise;wind.loop=true;filter.type="lowpass";filter.frequency.value=630;g.gain.value=.085;wave.frequency.value=.16;mod.gain.value=.047;wave.connect(mod);mod.connect(g.gain);wave.start();wind.connect(filter);filter.connect(g);g.connect(bus);wind.start()
   zone('lowpass',381,.84,.83,.21);zone('bandpass',1181,1.51,1.07,1.67);zone('highpass',2131,.59,.79,2.1);bgm=new Audio('game-bgm.wav');bgm.loop=true;bgm.preload='auto';bgm.volume=.28;bgm.playsInline=true
   setInterval(soundscape,180)
  }
  on=!!v;if(ctx){if(on){ctx.resume().catch(()=>{});next=ctx.currentTime+.1;bgm?.play().catch(()=>{})}else{bgm?.pause()}
  level()}
  return on
 }
 function tone(f,d,v,offset=0,ratio=1,type="sine",attack=.008,side=0){
  if(!ctx||!on)return
  let t=ctx.currentTime+Math.max(0,offset),osc=ctx.createOscillator(),g=ctx.createGain()
  osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(f*ratio,t+d*.46);osc.type=type
  g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(v,t+attack);g.gain.exponentialRampToValueAtTime(.00001,t+d)
  osc.connect(g);route(g,side,true);osc.start(t);osc.stop(t+d+.01)
 }
 function burst(d,v,f,side=0,offset=0){
  if(!on)return
  let t=ctx.currentTime+offset,src=ctx.createBufferSource(),g=ctx.createGain(),b=ctx.createBiquadFilter()
  src.buffer=noise;b.type='bandpass';b.frequency.value=f;src.connect(b);b.connect(g);route(g,side,false)
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);src.start(t);src.stop(t+d)
 }
 function pluck(f,o,v=.11){tone(f,2.2,v,o,.995);tone(f*2.007,1.25,v*.53,o);tone(f*3.02,.7,v*.23,o)}
 function score(){
  if(!on||document.hidden||place==='play')return
  soundscape()
  if(next<ctx.currentTime)next=ctx.currentTime+.02
  while(next<ctx.currentTime+.3){
   let n=line[beat%line.length],o=next-ctx.currentTime
   if(n!==null)pluck(tune[n]*(place==='night'?.5:1),o,.088)
   if(beat%8===0){let f=tune[[0,1,2,1,0,2,1,0][beat/8%8]];tone(f*.5,5,.095,o,1,"sine",.24);pluck(f*.75,o+.06,.052)}
   if(!sceneInfo&&beat%32===14&&place!=='night'){tone(1530,.34,.023,o,1.33);tone(2080,.43,.017,o+.2,.75)}
   beat++;next+=place==='street'?.35:.455
  }
 }
 function hit(id){
  if(!on)return
  if(id===0){tone(151,.6,.68,0,.45);tone(260,.29,.19,0,.49);burst(.13,.38,1420)}
  else if(id===1){[286,429,592,814,1264,1480,1922].forEach((f,i)=>tone(f,2.2-i*.18,.18/(1+i*.4),0,1.06));burst(.28,.36,3200)}
  else if(id===2){burst(.82,.51,6900);burst(.5,.27,3200);[1880,2473,2955,3961].forEach(f=>tone(f,.68,.044))}
  else if(id==='pound'){[0,.13,.33,.46].forEach((dt,i)=>{tone(i%2?174:141,.115,.22,dt,.56);tone(564,.048,.048,dt,.31)})}
  else if(id==='keys'){[733,958,1235,958].forEach((f,i)=>tone(f,.18,.049,i*.049,1.025))}
  else if(id==='thread'){burst(.32,.058,3520);tone(1616,.247,.043,.19,.963)}
  else if(id==='tea'){burst(.44,.13,1650);[624,736,911,859,960].forEach((f,i)=>tone(f,.1,.04,i*.045,1.4))}
  else if(id==='snap'){burst(.11,.18,3400);tone(440,.083,.13,0,.34);tone(294,.12,.11,.092,.65)}
  else if(id==='wake'){burst(.54,.14,896);tone(201,.42,.067,0,.61);burst(.3,.11,422)}
  else if(id==='steam'){burst(1.22,.12,2500);burst(.95,.17,990)}
  else if(id==='knock'){tone(234,.25,.27,0,.66);tone(363,.195,.09,.006,.64);burst(.126,.125,940)}
  else if(id==='china'){[1259,1892,3010].forEach((f,i)=>tone(f,.51-i*.081,.087/(i+1),0,.993));burst(.084,.047,3950)}
  else if(id==='blossom'){tone(81,.91,.22,0,.59,'sine',.033);burst(.93,.125,254);burst(.54,.036,3528)}
  else if(id==='win'){[0,1,3,5,6,8].forEach((n,i)=>pluck(tune[n],.13*i,.16))}
  else if(id==='rub'){burst(.22,.047,2124);burst(.136,.028,717)}
  else if(id==='walk'){if(performance.now()-last>360){
   let wood=sceneInfo&&Math.abs(sceneInfo.x-96)<12
   burst(.16,wood?.088:.11,wood?240:435)
   if(wood)tone(184,.16,.057,.006,.56)
   last=performance.now()
  }}
  else pluck(tune[5],0,.08)
 }
 return {enable,hit,get on(){return on},scene:reset,view,unlock(){if(ctx&&on&&ctx.state!=='running')ctx.resume().catch(()=>{})}}
})()
