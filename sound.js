const Music=(()=>{
 let ctx,bus,echo,noise,on=false,beat=0,place='river',next=0,last=0;
 const tune=[293.66,440,493.88,587.33,659.25,739.99,880,987.77,1174.66]
 const line=[3,5,6,null,5,4,3,null,2,null,1,2,3,null,null,null,4,5,4,3,1,2,0,null,1,null,3,null,null,null,null,null,6,5,6,7,8,null,7,6,5,null,4,3,4,null,null,null,3,4,5,6,4,null,3,2,1,null,0,null,null,null,null,null]
 function enable(v){
  if(v&&!ctx){
   const Engine=window.AudioContext||window.webkitAudioContext
   if(!Engine)return false
   ctx=new Engine()
   bus=ctx.createGain();bus.gain.value=0;bus.connect(ctx.destination)
   echo=ctx.createDelay();echo.delayTime.value=.382;const fb=ctx.createGain();fb.gain.value=.29;echo.connect(fb);fb.connect(echo);fb.connect(bus)
   noise=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate);let arr=noise.getChannelData(0)
   for(let i=0;i<arr.length;i++)arr[i]=Math.random()*2-1
   let wind=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),g=ctx.createGain(),wave=ctx.createOscillator(),mod=ctx.createGain()
   wind.buffer=noise;wind.loop=true;filter.type="lowpass";filter.frequency.value=630;g.gain.value=.085;wave.frequency.value=.16;mod.gain.value=.047;wave.connect(mod);mod.connect(g.gain);wave.start();wind.connect(filter);filter.connect(g);g.connect(bus);wind.start()
   setInterval(score,125)
  }
  on=!!v;if(ctx){if(on){ctx.resume().catch(()=>{});next=ctx.currentTime+.1}
  bus.gain.setTargetAtTime(on?.52:0,ctx.currentTime,.065)}
  return on
 }
 function tone(f,d,v,offset=0,ratio=1,type="sine",attack=.008){
  if(!ctx||!on)return
  let t=ctx.currentTime+Math.max(0,offset),osc=ctx.createOscillator(),g=ctx.createGain()
  osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(f*ratio,t+d*.46);osc.type=type
  g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(v,t+attack);g.gain.exponentialRampToValueAtTime(.00001,t+d)
  osc.connect(g);g.connect(bus);g.connect(echo);osc.start(t);osc.stop(t+d+.01)
 }
 function burst(d,v,f){
  if(!on)return
  let t=ctx.currentTime,src=ctx.createBufferSource(),g=ctx.createGain(),b=ctx.createBiquadFilter()
  src.buffer=noise;b.type='bandpass';b.frequency.value=f;src.connect(b);b.connect(g);g.connect(bus)
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);src.start(t);src.stop(t+d)
 }
 function pluck(f,o,v=.11){tone(f,2.2,v,o,.995);tone(f*2.007,1.25,v*.53,o);tone(f*3.02,.7,v*.23,o)}
 function score(){
  if(!on||document.hidden||place==='play')return
  if(next<ctx.currentTime)next=ctx.currentTime+.02
  while(next<ctx.currentTime+.3){
   let n=line[beat%line.length],o=next-ctx.currentTime
   if(n!==null)pluck(tune[n]*(place==='night'?.5:1),o,.088)
   if(beat%8===0){let f=tune[[0,1,2,1,0,2,1,0][beat/8%8]];tone(f*.5,5,.095,o,1,"sine",.24);pluck(f*.75,o+.06,.052)}
   if(beat%32===14&&place!=='night'){tone(1530,.34,.023,o,1.33);tone(2080,.43,.017,o+.2,.75)}
   beat++;next+=place==='street'?.35:.455
  }
 }
 function hit(id){
  if(!on)return
  if(id===0){tone(151,.6,.68,0,.45);tone(260,.29,.19,0,.49);burst(.13,.38,1420)}
  else if(id===1){[286,429,592,814,1264,1480,1922].forEach((f,i)=>tone(f,2.2-i*.18,.18/(1+i*.4),0,1.06));burst(.28,.36,3200)}
  else if(id===2){burst(.82,.51,6900);burst(.5,.27,3200);[1880,2473,2955,3961].forEach(f=>tone(f,.68,.044))}
  else if(id==='tea'){burst(.44,.13,1650);[624,736,911,859,960].forEach((f,i)=>tone(f,.1,.04,i*.045,1.4))}
  else if(id==='win'){[0,1,3,5,6,8].forEach((n,i)=>pluck(tune[n],.13*i,.16))}
  else if(id==='walk'){if(performance.now()-last>360){burst(.16,.11,435);last=performance.now()}}
  else pluck(tune[5],0,.08)
 }
 return {enable,hit,get on(){return on},scene(v){place=v},unlock(){if(ctx&&on&&ctx.state!=='running')ctx.resume().catch(()=>{})}}
})()
