// Selected paired inscriptions, arranged along a shortened, imaginary street.
// North is -Z in the walking map. The same records drive the meshes and the album.
window.StoneAlbum=(()=>{
 const rows=[
  {z:6.17,n:'状元',s:'状元',name:'状元',who:'林大钦',story:'走到坊下，再回头。两面都只有“状元”二字。明嘉靖十一年，潮安金石的林大钦中了状元。那一年，他才二十一岁。'},
  {z:-6.17,n:'铨曹冰鉴',s:'理学儒宗',name:'理学儒宗',who:'唐伯元',story:'数一数两根中柱前后，四只石狮坐得端端正正。街坊叫它“四狮亭”。一面讲唐伯元的学问，另一面赞他在吏部选人时看得准、守得正。'},
  {z:30,n:'文宗方伯',s:'皇命三锡',name:'文宗方伯',who:'黄琮',story:'黄琮曾管一方的学政，又任福建左布政使。“文宗”和“方伯”说的是他做过的两样差事。转到另一面，“锡”在这里是赐予的意思。'},
  {z:-30,n:'柱史',s:'柱史',name:'柱史',who:'许洪宥',story:'古时有官员常立在殿柱之下，“柱史”后来成了御史的代称。这座坊纪念许洪宥。抬头看这两个字，也记一下他敢说真话的性子。'},
  {z:54,n:'四进士',s:'四进士',name:'四进士',who:'萧与成等四人',story:'同一张榜上，写下四个潮州府的名字。明正德十二年，萧与成、陈大器、薛侃、苏信同榜中进士。坊额两面都记着这份喜讯。'},
  {z:-54,n:'三世尚书',s:'四朝大老',name:'三世尚书',who:'林熙春一家',story:'在这边数三代，转过身来数四朝。“三世”连着林熙春和他的父祖，“四朝”说的是林熙春在万历、泰昌、天启、崇祯四朝为官的经历。'}
 ]
 const archive=new Map()
 try{for(let [n,v] of JSON.parse(localStorage.getItem('hj.ink')||'[]'))if(Number.isInteger(n)&&rows[n]&&['n','s'].includes(v))archive.set(n,v)}catch{}
 const save=(n,v)=>{archive.set(n,v);try{localStorage.setItem('hj.ink',JSON.stringify([...archive]))}catch{}}
 const suffix=(n,v)=>n+(v==='s'?'s':'n')
 const shelf=()=>'<button class="inkShelf" data-act="arches"><span>拓</span><strong>石坊拓印册</strong><small>已拓　'+archive.size+' / 6　›</small></button>'
 const next=()=>{let n=rows.findIndex((r,i)=>!archive.has(i));return suffix(n,rows[n]?.z>0?'n':'s')}
 const list=()=>panel('石坊拓印册','牌坊街　·　'+archive.size+' / 6',
  '<p class="hint">选一座牌坊，拂过纸面拓下题字。集齐六座，留一卷墨香带回家。</p><div class="archGrid">'+rows.map((r,n)=>{
   let v=archive.get(n)||(r.n===r.name?'n':'s')
   return '<button data-act="ink:'+suffix(n,v)+'" class="'+(archive.has(n)?'kept':'')+'"><strong>'+r.name+'</strong><span>'+(archive.has(n)?'已拓 · '+r[v]:'揭开题字')+'</span></button>'
  }).join('')+'</div><div class="actions">'+btn('book','集印册','glass','book')+(archive.size===6?btn('printroll','赏长卷','primary'):btn('stone:'+next(),'去街上看','primary','walk'))+'</div><div class="footnote">长街经过艺术压缩。只在纸上体验，请爱护真实古迹。</div>','arches')
 const sheet=(w=1100,h=415)=>{
  const c=document.createElement('canvas');c.width=w;c.height=h
  return c.getContext('2d')
 }
 function fiber(g,dark=false,seed=154213){
  let w=g.canvas.width,h=g.canvas.height
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const grad=g.createLinearGradient(0,0,w,h)
  ;(dark?['#192a29','#36413b','#18262a','#3e453e']:['#e1c59c','#f9efd6','#f4e3bf','#e3cda9']).forEach((c,i)=>grad.addColorStop(i/3,c))
  g.fillStyle=grad;g.fillRect(0,0,w,h)
  const image=g.getImageData(0,0,w,h),pixels=image.data
  for(let i=0;i<pixels.length;i+=4){
   let n=(rand()-.5)*(dark?48:18)
   if(dark&&rand()<.036)n+=139
   for(let j=0;j<3;j++)pixels[i+j]+=n
  }
  g.putImageData(image,0,0)
  for(let i=0;i<w*h/246;i++){
   let x=w*rand(),y=h*rand()
   g.strokeStyle=i%2?'#ffffdd23':'#45210317'
   g.beginPath();g.moveTo(x,y);g.lineTo(x+7*rand(),y+5*rand()-2);g.stroke()
  }
 }
 function stroke(g,label,negative=false){
  const c=negative?'#fbf2da':'#967447'
  g.save();g.fillStyle=g.strokeStyle=c;g.textAlign='center';g.textBaseline='middle'
  g.lineWidth=7;g.strokeRect(42,40,1016,335)
  g.lineWidth=2;g.strokeRect(55,53,990,309)
  for(let sx of [1,-1])for(let sy of [1,-1]){
   g.save();g.translate(sx===1?61:1039,sy===1?59:356);g.scale(sx,sy);g.lineWidth=4
   g.beginPath();g.moveTo(63,0);g.lineTo(63,21);g.lineTo(22,21);g.lineTo(22,49);g.lineTo(42,49);g.lineTo(42,34);g.stroke();g.restore()
  }
  let advance=label.length===4?222:label.length===3?254:303
  g.font=(label.length===4?207:225)+'px Brush,Song,serif'
  for(let i=0;i<label.length;i++){
   let x=550+(i-(label.length-1)/2)*advance
   g.fillText(label[i],x,213)
  }
  g.restore()
 }
 function finished(label,n){
  const g=sheet();fiber(g,true,2302+n)
  stroke(g,label,true)
  let seed=217802+n*671
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  for(let i=0;i<11886;i++){
   g.fillStyle=i%3?'#131a193f':'#eaddc7a6'
   g.fillRect(rand()*1100,rand()*415,.66+rand()*2,.66+rand()*2)
  }
  return g.canvas
 }
 function stamp(g,x,y,w,letters){
  g.save();g.translate(x,y);g.rotate(-.05);g.scale(w/72,w/72)
  g.lineWidth=3;g.strokeStyle=g.fillStyle='#aa3928';g.strokeRect(-36,-36,72,72);g.fillRect(-32,-32,64,64)
  g.fillStyle='#fff0c8';g.font='29px Brush,Song,serif';g.textAlign='center';g.textBaseline='middle'
  for(let j=0;j<4;j++)g.fillText(letters[j],j<2?14:-14,j%2?15:-14)
  g.restore()
 }
 function open(code,redo=false){
  const n=Number(code[0]),v=code[1],r=rows[n]
  if(!r||!['n','s'].includes(v))return
  const label=r[v],other=v==='n'?'s':'n'
  const done=archive.has(n)&&!redo
  const toolbar=()=>'<div class="actions">'+btn('arches','拓印册','glass')+(done?btn('rerub:'+code,'重拓','glass'):btn('pat','拍一拍','primary'))+(done&&archive.size===6?btn('printroll','赏长卷','primary'):done?btn('stone:'+code,'看石坊','primary','walk'):'')+'</div>'
  panel(done?label:'纸上拓印','牌坊街　·　第'+('一二三四五六'[n])+'座　·　'+(v==='s'?'南面':'北面'),
   '<div class="inkPad"><canvas id="rubbing" width="1100" height="415" aria-label="'+label+'，按住涂抹或用下方按钮分次拓印"></canvas></div><div class="inkWords">'+
    (done?'<p>'+r.story+'</p>'+(r.n!==r.s?'<button data-act="ink:'+suffix(n,other)+'">读另一面　'+r[other]+'　›</button>':''):'<p class="inkHelp">按住纸面来回涂抹，或点“拍一拍”。</p><div class="inkGauge"><span></span></div><small id="inkProgress" aria-live="polite">拓墨　0%</small>')+
   '</div>'+toolbar(),'rubbing'+(done?' complete':''))
  const canvas=document.getElementById('rubbing')
  let live=true
  dispose=()=>{live=false}
  const start=()=>{
   if(!live||!canvas.isConnected)return
   const c=canvas.getContext('2d'),art=finished(label,n),base=sheet(),cover=sheet()
   fiber(base);base.globalAlpha=.22;stroke(base,label)
   if(done){c.drawImage(art,0,0);stamp(c,1002,339,89,'潮州古城');return}
   c.drawImage(base.canvas,0,0)
   cover.drawImage(art,0,0)
   const mask=sheet(),dab=sheet(242,242)
   const fade=dab.createRadialGradient(121,121,59,121,121,120)
   fade.addColorStop(0,'#000');fade.addColorStop(.58,'#000b');fade.addColorStop(1,'#0000')
   dab.fillStyle=fade;dab.fillRect(0,0,242,242)
   let points=Array.from({length:5*14},(_,i)=>[87+i%14*71,66+Math.floor(i/14)*71]),down=null,prior=null,lastHit=-1e3,finishedInk=false
   const mark=(x,y)=>{
    if(!live||finishedInk)return
    mask.drawImage(dab.canvas,x-121,y-121)
    points=points.filter(([u,v])=>(x-u)**2+(y-v)**2>103**2)
   }
   function refresh(){
    if(!live||finishedInk)return
    const t=performance.now()
    if(t-lastHit>120){lastHit=t;Music.hit('rub')}
    c.globalCompositeOperation='source-over'
    // The mask is kept separate so the history of the rubbing never bleeds outside the grain.
    cover.globalCompositeOperation='copy';cover.drawImage(art,0,0)
    cover.globalCompositeOperation='destination-in';cover.drawImage(mask.canvas,0,0)
    c.drawImage(base.canvas,0,0);c.drawImage(cover.canvas,0,0)
    const percent=Math.min(100,Math.round((70-points.length)*100/56))
    document.querySelector('.inkGauge span').style.width=percent+'%'
    document.getElementById('inkProgress').textContent='拓墨　'+percent+'%'
    if(percent>=100){
     finishedInk=true;save(n,v);c.drawImage(art,0,0)
     stamp(c,1002,339,89,'潮州古城')
     document.querySelector('.inkHelp').textContent='墨迹已干，收下这一张。'
     document.querySelector('[data-act=pat]').disabled=true
     Music.hit('china')
     setTimeout(()=>{if(live)open(code)},380)
    }
   }
   const move=e=>{
    if(down!==e.pointerId||finishedInk)return
    const box=canvas.getBoundingClientRect(),x=(e.clientX-box.x)*1100/box.width,y=(e.clientY-box.y)*415/box.height
    const [ox,oy]=prior||[x,y],steps=Math.min(60,Math.max(1,Math.ceil(Math.hypot(x-ox,y-oy)/28)))
    for(let i=1;i<=steps;i++)mark(ox+(x-ox)*i/steps,oy+(y-oy)*i/steps)
    prior=[x,y];refresh()
   }
   canvas.onpointerdown=e=>{if(down!==null||e.button!==0)return;down=e.pointerId;canvas.setPointerCapture(down);move(e)}
   canvas.onpointermove=move
   canvas.onlostpointercapture=()=>{down=prior=null}
   document.querySelector('[data-act=pat]').onclick=()=>{
    if(!points.length||finishedInk)return
    let x=points[0][0]+65
    for(let y=42;y<440;y+=46){mark(x-28,y);mark(x+32,y)}
    refresh()
   }
  }
  Promise.all([document.fonts.load('36px Brush',label),document.fonts.load('26px Song',label)]).then(start,start)
 }
 function scroll(){
  if(archive.size!==rows.length){list();return}
  panel('六坊墨迹','潮州古城　·　纸上留念','<img id="folioPrint" alt="六座石牌坊的拓印长卷"><div class="actions">'+btn('arches','拓印册','glass')+btn('saveInk','保存长卷','primary')+'</div><div class="footnote">长按图片也可保存</div>','printroll')
  const target=document.getElementById('folioPrint'),button=document.querySelector('[data-act=saveInk]')
  button.disabled=true
  Promise.all([document.fonts.load('36px Brush'),document.fonts.load('26px Song')]).then(()=>{
   if(!target.isConnected)return
   const c=sheet(1560,2320)
   fiber(c,false)
   const ink='#133438',light='#74563a'
   for(let q of [38,51]){
    c.strokeStyle=q===38?ink:light;c.lineWidth=q===38?4:2;c.strokeRect(q,q,1560-2*q,2320-2*q)
   }
   c.textAlign='left';c.fillStyle=ink;c.font='143px Brush,Song';c.fillText('六坊墨迹',119,253)
   stamp(c,769,188,109,'潮州古城')
   c.fillStyle=light;c.font='32px Song,serif';c.textAlign='right';c.fillText('一 夜 韩 江　 ·　 牌 坊 街',1430,184)
   c.font='27px Song,serif';c.fillText('六 座 石 坊　 一 卷 墨 香',1430,246)
   c.fillRect(112,312,1336,2)
   for(let [i,r] of rows.entries()){
    let v=archive.get(i),y=371+i*286
    c.save();c.translate(132,y);c.rotate(Math.sin(i*133.2)*.006)
    c.drawImage(finished(r[v],i),0,0,668,252)
    c.fillStyle=ink;c.font='62px Brush,Song';c.textAlign='left';c.fillText(r.name+'坊',745,87)
    c.font='35px Song,serif';c.fillStyle=light;c.fillText(r.who,748,153)
    c.font='29px Song,serif'
    c.fillText(r.n!==r.s?'北面　'+r.n+'　 ·　 南面　'+r.s:'南北同题　'+r.name,748,219)
    c.restore()
   }
   c.fillStyle=light;c.fillRect(112,2114,1336,2);c.textAlign='center'
   c.font='32px Song,serif';c.fillText('韩江边走过的这一程，收在一纸墨色里。',780,2192)
   target.src=c.canvas.toDataURL('image/png');button.disabled=false
   button.onclick=()=>{const a=document.createElement('a');a.href=target.src;a.download='一夜韩江·六坊墨迹.png';a.click()}
  })
 }
 return {rows,archive,suffix,shelf,list,scroll,open}
})()
