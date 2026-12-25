function craft(kind,done){
 const play=$('#play'),tip=$('#tip'),msg=$('#msg'),note=$('#note')
 let timers=[],end=false
 const pause=(fn,t)=>timers.push(setTimeout(fn,t))
 const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const board=(w,h,items)=>`<svg class="board" role="group" viewBox="0 0 ${w} ${h}">
 <defs><linearGradient id="gold" x2="0.7" y2="1"><stop stop-color="#fff3bc"/><stop offset=".42" stop-color="#dda85e"/><stop offset=".74" stop-color="#916036"/><stop offset="1" stop-color="#fed78c"/></linearGradient>
 <linearGradient id="ivory" x2="0" y2="1"><stop stop-color="#dae5d5"/><stop offset=".5" stop-color="#fffae7"/><stop offset="1" stop-color="#83a6ac"/></linearGradient>
 <radialGradient id="pink"><stop stop-color="#ffc4b6"/><stop offset=".85" stop-color="#ea8283"/><stop offset="1" stop-color="#b8515c"/></radialGradient>
 <linearGradient id="jade" x2="1" y2="1"><stop stop-color="#224e58"/><stop offset="1" stop-color="#0b2b37"/></linearGradient></defs>${items}</svg>`
 const option=(id,label,cl='',disabled=false)=>`<button class="${cl}" data-pick="${id}"${disabled?' disabled':''}>${label}</button>`
 const tap=(id,label)=>`tabindex="0" role="button" aria-label="${label}" data-pick="${id}"`
 const label=(x,y,txt,size=17,color='#ffdf9d')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-size="${size}">${txt}</text>`
 const finish=text=>{end=true;msg.textContent=text;pause(done,1120)}
 let pick,stage
 if(window.craftStage&&['tea','drum','mosaic','cake','river'].includes(kind)){
  try{stage=window.craftStage(play,kind);play.insertAdjacentHTML('beforeend','<div id="demoButtons"></div>')}catch{play.innerHTML=''}
 }
 play.onclick=e=>{let b=e.target.closest('[data-pick]');if(b&&!b.disabled&&!end){Music.unlock();pick(b.dataset.pick)}}
 play.onkeydown=e=>{if(e.target.matches('[role=button]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(!end)pick(e.target.dataset.pick)}}
 function paint(str){let id=document.activeElement?.dataset.pick;play.innerHTML=str;if(id)play.querySelector('[data-pick="'+id+'"]')?.focus({preventScroll:true})}
 if(kind==='river'){
  tip.textContent='让三组梭船都沿着金线靠拢，接成一条过江的路。'
  note.textContent='用三组六船演示开合原理，实际调度更复杂。'
  let offsets=[2,-1,1],sel=0
  play.classList.add('boatGame')
  let drag=null,skipClick=false
  const boatGroup=target=>target.closest('[data-pick="0"],[data-pick="1"],[data-pick="2"]')
  play.onpointerdown=e=>{
   if(drag||e.button!==0||end)return
   skipClick=false
   const group=boatGroup(e.target)
   if(!group)return
   drag={group:+group.dataset.pick,y:e.clientY,pointer:e.pointerId}
   group.setPointerCapture(e.pointerId)
  }
  play.onpointercancel=e=>{if(drag?.pointer===e.pointerId)drag=null}
  play.onpointerup=e=>{
   if(drag?.pointer!==e.pointerId||end)return
   const distance=e.clientY-drag.y
   const selected=drag.group
   drag=null
   if(Math.abs(distance)<=19)return
   skipClick=true
   sel=selected
   Music.unlock()
   pick(distance>0?'down':'up')
  }
  play.onclick=e=>{
   if(skipClick&&e.detail){skipClick=false;return}
   const key=e.target.closest('[data-pick]')?.dataset.pick
   if(key!=null&&!end){Music.unlock();pick(key)}
  }
  function show(){
   if(stage){
    stage.act(offsets,sel)
    if(!$('#demoButtons button'))$('#demoButtons').innerHTML='<div class="actions moveBoat">'+option('up','往上移')+option('next','换组')+option('down','往下移')+'</div>'
    $('#demoButtons [data-pick=next]').textContent='换组 · '+'甲乙丙'[sel]
    msg.textContent='已对齐 '+offsets.filter(n=>!n).length+' / 3　·　可按住船组上下拖动'
    return
   }
   paint(board(480,204,`<rect width="480" height="204" rx="8" fill="url(#jade)"/>
   ${range(38,i=>`<path d="M${i*113%457} ${7+i*37%192}q6 -3 12 0t12 0" fill="none" stroke="#7ab2ae77"/>`)}
   <path d="M0 100H480" stroke="#ffe798" stroke-width="3" stroke-dasharray="5 3"/>
   ${[0,438].map(x=>`<rect x="${x}" y="78" width="42" height="44" rx="3" fill="#bca887"/><path stroke="#fee6b5" d="M${x} 85h42m-42 30h42"/>`).join('')}
   ${offsets.map((o,i)=>`<g transform="translate(${42+i*132},${100+o*27})" ${tap(i,'选第'+(i+1)+'组船')}>
    <rect x="1" y="-41" width="130" height="82" fill="${sel===i?'#ffe59918':'transparent'}" stroke="${sel===i?'#ffe395':'none'}" stroke-width="1.8" rx="6"/>
    ${range(6,n=>`<g transform="translate(${11+n*22},0)"><path d="M0 -34Q15 -15 6 29L-6 29Q-15 -15 0 -34Z" fill="#693e26" stroke="#ffdc97" stroke-width="1.6"/><path d="M-5-15H5M-6 18H6" stroke="#e09654"/></g>`)}
    <rect x="0" y="-10" width="132" height="20" fill="${o?'#b96c40':'#e9c27b'}"/>
    ${range(16,n=>`<path d="M${8*n+4} -10v20" stroke="#5d3a2d66"/>`)}
    <circle cx="66" cy="0" r="14" fill="${o?'#922e20':'#286554'}" stroke="#fff4c8"/>${label(66,6,'甲乙丙'[i],16)}
   </g>`).join('')}`)+`<div class="actions">${option('up','往上移')}${option('next','换组 · '+'甲乙丙'[sel])}${option('down','往下移')}</div>`)
   msg.textContent='已对齐 '+offsets.filter(n=>!n).length+' / 3　·　可按住船组上下拖动'
  }
  pick=id=>{
   if(id==='next')sel=(sel+1)%3
   else if(id==='up'||id==='down'){
    offsets[sel]=Math.max(-2,Math.min(2,offsets[sel]+(id==='up'?-1:1)))
    if(!offsets[sel]){let j=offsets.findIndex(x=>x);if(j>=0)sel=j}
   }else sel=+id
   Music.hit(id==='up'||id==='down'?'wake':'tap');show()
   if(!offsets.some(Boolean))finish('十八只梭船合拢，桥通了！')
  }
  show()
 }
 if(kind==='tea'){
  let cups=[0,0,0],drop=false,touched=new Set()
  tip.textContent='壶嘴放低，轮流点三只杯。每杯分两次，茶汤才均匀。'
  note.textContent='工夫茶艺节选 · 低洒茶汤与分茶'
  function show(){
   if(!stage)paint(board(440,245,`<ellipse cx="220" cy="121" rx="204" ry="115" fill="#21454a" stroke="url(#gold)" stroke-width="4"/>
    <ellipse cx="220" cy="121" rx="195" ry="107" fill="none" stroke="#c5a26877"/>
    ${cups.map((n,i)=>`<g transform="translate(${[116,220,324][i]} ${[149,74,149][i]})" ${tap(i,'茶杯'+(i+1)+' 已分'+n+'次')}>
    <ellipse rx="60" ry="53" cy="7" fill="#0a252a8c"/>
    <circle r="52" fill="url(#ivory)" stroke="#ffedcd" stroke-width="3"/>
    <circle r="45" fill="#b0c6c3" stroke="#425e81" stroke-width="2"/>
    <circle r="41" fill="#fcf4dd"/>
    <circle r="${[0,29,37,41][n]}" fill="${['none','#ecb653','#c77429','#ac4916'][n]}"/>
    <path d="M-26-21Q-14 -36 4 -32" fill="none" stroke="#fff9dfbb" stroke-width="4" stroke-linecap="round"/>
    ${label(0,7,n===3?'好':n+' / '+(drop?3:2),18,n>1?'#fffbe8':'#6c421d')}</g>`).join('')}`))
   msg.textContent=drop?'韩信点兵 · 最后几滴，三杯各点一次':'关公巡城 · 第 '+(Math.min(...cups)+1)+' 巡'
  }
  pick=id=>{
   let i=+id
   if(cups[i]>Math.min(...cups)){msg.textContent='这杯有了，先照顾还没分到的杯子。';return}
   cups[i]++;Music.hit('tea');stage?.act(i,cups);touched.add(i)
   if(cups.every(n=>n===2)){drop=true;tip.textContent='壶底的几滴茶更浓，再给每只杯点上一滴。'}
   show()
   if(cups.every(n=>n===3))finish('三杯一样浓。来，食茶！')
  }
  show()
 }
 if(kind==='mosaic'){
  let colors=['#ee7860','#77cfc4','#f7c75d'],names=['朱红','湖绿','金黄'],sel=0,filled=new Set()
  let petals=[0,2,1,0,1,2,0,1]
  tip.textContent='先选下方的瓷片，再点花瓣。对上花瓣里的记号，嵌满八瓣。'
  note.textContent='嵌瓷节选 · 将剪好的瓷片按纹样镶嵌'
  const mark=i=>['●','◆','▲'][i]
  function show(){
   let palette='<div class="actions mosaicPalette">'+names.map((n,i)=>option('c'+i,mark(i)+' '+n,sel===i?'selected':'')).join('')+'</div>'
   if(stage){
    if(!$('#demoButtons button'))$('#demoButtons').innerHTML=palette
    document.querySelectorAll('#demoButtons button').forEach((b,i)=>{b.classList.toggle('selected',i===sel);b.setAttribute('aria-pressed',i===sel?'true':'false')})
    msg.textContent='手中是'+names[sel]+'瓷片　·　'+filled.size+' / 8'
    return
   }
   paint(board(340,276,`<g transform="translate(170 138)">
   <circle r="135" fill="#082832" stroke="url(#gold)" stroke-width="3"/>
   ${range(32,n=>`<path fill="#548981" d="M-2 -131L-8 -115L4 -121Z" transform="rotate(${n*11.25})"/>`)}
   ${petals.map((c,i)=>`<g transform="rotate(${i*45})" ${tap(i,names[c]+'花瓣'+(i+1))}>
   <path d="M0 -21Q-56 -82 0 -115Q56 -82 0 -21Z" stroke="${colors[c]}" stroke-width="2.5" fill="${filled.has(i)?colors[c]:'#324650'}"/>
   ${filled.has(i)?'<path d="M0-25L-5-72L0-110L9-73Z" fill="#fffbba88"/><path d="M-18-67L-5-73L17-80M-11-52L5-57L11-53" stroke="#1d4346" fill="none"/>':label(0,-62,mark(c),22,colors[c])}</g>`).join('')}
   <circle r="26" fill="url(#gold)" stroke="#f7d995"/><circle r="14" fill="#bd5437"/></g>`)
   +`<div class="actions">${names.map((n,i)=>option('c'+i,mark(i)+' '+n,sel===i?'selected':'')).join('')}</div>`)
   msg.textContent='手中是'+names[sel]+'瓷片　·　'+filled.size+' / 8'
  }
  pick=id=>{
   if(id.startsWith('c'))sel=+id[1]
   else if(filled.has(+id)){msg.textContent='这瓣已嵌好，再挑一瓣。';return}
   else if(petals[id]!==sel){msg.textContent='这里还缺一片'+names[petals[id]]+'。';return}
   else {filled.add(+id);stage?.act(+id,filled)}
   Music.hit(id.startsWith('c')?'tap':'china');show()
   if(filled.size===8)finish('瓷花开了，把晚霞也留在屋脊上。')
  }
  show()
 }
 if(kind==='cake'){
  let progress=0,steps=['压入粿印','包入糯米馅','蒸熟','捏出粿皮','轻磕脱模'],order=[3,1,0,4,2]
  const hints=['先把粉团捏成能装馅的小碗。','粿皮捏好了，趁软包上馅，收好口。','把包好的粉团压进木模，边角也要压实。','把粿印翻过来，借一点巧劲。','垫上粿叶，最后上笼。']
  const recipe=()=>'<div class="actions recipe">'+steps.map((step,i)=>option(i,step,'',order.indexOf(i)<progress)).join('')+'</div>'
  const peach='M0 -92Q-16 -55 -57 -39C-130 0 -69 102 0 70C69 102 130 0 57 -39Q16 -55 0 -92Z'
  function show(){
   tip.textContent=hints[progress]||'揭盖，出笼！'
   if(stage){
    stage.act(progress)
    if(!$('#demoButtons .recipe'))$('#demoButtons').innerHTML=recipe()
    document.querySelectorAll('#demoButtons .recipe button').forEach((b,i)=>{b.disabled=order.indexOf(i)<progress})
    msg.textContent=progress?'已完成 '+progress+' / 5　·　'+steps[order[progress-1]]:'选出第一步'
    note.textContent=progress===3?'按实边角，木模里的纹样才会留下。':'红桃粿 · 米皮裹馅，粿印成形'
    return
   }
   paint(board(400,218,`<g transform="translate(200 112)">
   <ellipse rx="184" ry="103" fill="#16413c" stroke="#5f8873"/>
   ${range(12,i=>`<path d="M${i*24-144} -55l28 110" stroke="#9bc48a2b" stroke-width="2"/>`)}
   ${progress===3?'<rect x="0" y="-32" width="190" height="64" rx="18" fill="#975535"/><circle r="106" fill="#b36e47" stroke="#eda965" stroke-width="3"/>':''}
   ${progress<3?`<ellipse rx="${progress?93:68}" ry="68" fill="url(#pink)"/>${progress?'<ellipse rx="73" ry="52" fill="#c97069"/>':''}
   ${progress===2?range(165,i=>`<ellipse cx="${Math.sin(i*9)*Math.sqrt(i)*5}" cy="${Math.cos(i*9)*Math.sqrt(i)*3.5}" rx="6" ry="4" fill="${['#fae0ad','#cd9258','#be723f','#ebc690','#815331'][i%5]}"/>`):''}`:
   `<path d="${peach}" fill="url(#pink)" stroke="#f9b497" stroke-width="2"/><path d="${peach}" transform="scale(.83)" fill="none" stroke="#c5615f" stroke-width="5" stroke-dasharray="4 3"/><circle r="42" cy="6" fill="none" stroke="#c3615f" stroke-width="4"/>${label(0,27,'寿',54,'#bf5559')}`}
   ${progress===5?range(3,i=>`<path d="M${i*55-60} -45q-15 -20 0 -35t0 -26" fill="none" stroke="#ffffffa6" stroke-width="6"/>`):''}</g>`)+recipe())
   msg.textContent=progress?'已完成 · '+order.slice(0,progress).map(i=>steps[i]).join(' · '):'选出第一步'
  }
  pick=id=>{if(+id!==order[progress]){msg.textContent='先别急。'+hints[progress];return}progress++;Music.hit(progress===4?'knock':progress===5?'steam':'tap');show();if(progress===5)finish('一枚红桃粿，趁热尝。')}
  show()
 }
 if(kind==='drum'){
  let line=[0,0,1,0,2,1],words=['鼓','锣','钹'],p=0,busy=false
  tip.textContent='听一遍，照着亮起的顺序接奏六声。记不住也可以看谱跟敲。'
  note.textContent='原创练习句 · 可按数字键 1、2、3 演奏'
  function show(shine=-1){
   if(stage){
    if(shine!==-1)stage.act(line[shine])
    $('#demoButtons').innerHTML='<div class="beats">'+line.map((n,i)=>'<span class="'+(i===shine?'beat':i<p?'past':'')+'">'+words[n]+'</span>').join('')+'</div><div class="actions">'+option('hear',busy?'正在示范':'听一遍')+option('audio',Music.on?'关闭声音':'开启声音')+'</div>'
    return
   }
   paint(board(450,196,`<g transform="translate(0 28)">${line.map((n,i)=>`<circle cx="${50+i*70}" r="23" fill="${shine===i?'#f2c173':i<p?'#9a3929':'#082932'}" stroke="#cba56d"/>${label(50+i*70,7,words[n],20,shine===i?'#462d23':'#fff2ce')}`).join('')}</g>
    ${words.map((word,i)=>`<g transform="translate(${75+i*150} 118)" ${tap(i,word)}>
     <circle r="59" fill="${i?'url(#gold)':'#a63f2a'}" stroke="${line[shine]===i?'#fff':'#d9ab6c'}" stroke-width="${line[shine]===i?7:2}"/>
     <circle r="${[50,37,27][i]}" stroke="#8e5433" stroke-width="3" fill="${i?'url(#gold)':'#e9bf84'}"/>
     ${i===0?range(20,j=>`<circle transform="rotate(${j*18})" cy="-54" r="2.7" fill="#ffe298"/>`):''}
     ${label(0,10,word,29,'#45231d')}</g>`).join('')}`)+`<div class="actions">${option('hear',busy?'正在示范':'听一遍')}${option('audio',Music.on?'关闭声音':'开启声音')}</div>`)
  }
  pick=id=>{
   if(id==='audio'){sound(!Music.on);show();return}
   if(busy)return
   if(id==='hear'){
    busy=true;p=0;msg.textContent=Music.on?'先听鼓，再听锣和钹。':'静音中 · 跟着亮起的字看一遍'
    line.forEach((n,i)=>pause(()=>{Music.hit(n);show(i)},i*515))
    pause(()=>{busy=false;show();msg.textContent='轮到你了，从鼓开始。'},line.length*515);return
   }
   Music.hit(+id);stage?.act(+id)
   if(+id!==line[p]){msg.textContent='接下来敲“'+words[line[p]]+'”，从这里接上就好。';return}
   p++;show(p-1);msg.textContent='接上了 '+p+' / 6'
   if(p===line.length)finish('最后一声锣，巷子里都是回音。')
  }
  function onkey(e){if(!end&&!e.repeat&&['1','2','3'].includes(e.key))pick(String(+e.key-1))}
  window.addEventListener('keydown',onkey);play.cleanup=()=>window.removeEventListener('keydown',onkey)
  show();msg.textContent='鼓 · 鼓 · 锣 · 鼓 · 钹 · 锣'
 }
 return ()=>{
  stage?.remove();timers.forEach(clearTimeout);play.cleanup?.()
  play.onclick=play.onkeydown=play.onpointerdown=play.onpointerup=play.onpointercancel=null
 }
}
