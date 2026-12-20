const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const paths={
 map:"M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17M15 5v17",
 book:"M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4Q16 3 12 6v15 M5 8l4 1 M5 12l4 1 M16 9l3-1",
 sound:"M2 10h4l6-5v14l-6-5H2z M15 8q4 4 0 8 M18 5q7 7 0 14",
 mute:"M2 10h4l6-5v14l-6-5H2z M16 10l5 5m0-5-5 5",
 full:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
 shrink:"M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6",
 lamp:"M8 4h8M9 2h6m-6 15h6M7 4Q1 10 7 16h10q6-6 0-12zM11 4q-4 6 0 12m2-12q4 6 0 12M12 17v5m-2-3v2m4-2v2",
 close:"M5 5l14 14M19 5 5 19",
 pin:"M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
 walk:"M16 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 13l2-4 5-2 4 5h4M12 7l-2 8 5 2 1 5M10 15l-2 4-5 2",
 eye:"M1 12Q12-4 23 12 12 28 1 12M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
 home:"M2 10l10-8 10 8M5 8v12h5v-7h4v7h5V8",
 card:"M2 5h20v14H2z M15 8h4v4h-4zM5 10h6M5 14h6"
}
function icon(n){return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[n]}"/></svg>`}
function btn(act,label,style='glass',ic=''){return `<button class="${style}" data-act="${act}">${ic?'<i>'+icon(ic)+'</i>':''}${label}</button>`}
$$('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const places={
 river:{name:'广济桥',time:'落日',title:'十八梭船',seal:'桥',task:'合拢浮桥',at:[82,51],pos:[17,0],align:73,
 text:'“桥上怎么有船？”船家把缆绳往岸上一抛。韩江上这座湘子桥，中段用十八只梭船相连。合起来，人过江。解开来，船过江。',fact:'潮州人说“十八梭船廿四洲”。这座始建于南宋的桥，把梁桥、浮桥和拱桥合在了一起。看，船板铺成的路，跟着水起伏。'},
 gate:{name:'广济门',time:'薄暮',at:[58,43],pos:[-5,0],align:50,text:'仰头看，广济楼的檐角一层高过一层。身后是韩江和湘子桥。穿过这道东门，街里的茶香就顺着风飘出来了。'},
 street:{name:'牌坊街',time:'初灯',at:[34,52],pos:[-36,0],align:48,text:'刚落过一阵雨。沿着太平路，抬头看一座座石牌坊，低头看骑楼檐下还在滴水。拐进旁边的小巷，有人挪了把竹凳给你。'},
 tea:{name:'工夫茶席',time:'闻香',title:'关公巡城',seal:'茶',task:'分一巡茶',at:[22,33],pos:[-40,-18],align:39,
 text:'“来，食茶。”一只小壶，三只小杯。阿姨把最靠近你的一杯转了转，空出桌边的位置。这一巡凤凰单丛，请你来分。',fact:'潮州工夫茶多用乌龙茶。壶嘴放低，轮流洒茶叫“关公巡城”，末了把浓茶一点点分到各杯叫“韩信点兵”。分得匀，谁也不吃亏。'},
 mosaic:{name:'嵌瓷工坊',time:'霞光',title:'瓷片生花',seal:'瓷',task:'嵌一朵花',at:[42,19],pos:[-32,-42],align:62,
 text:'师傅把一只花碗翻过来，沿着碗沿剪下一弯红。你认出来了，刚从屋脊上看见的那一片凤羽，原来也曾是一只碗。',fact:'潮州嵌瓷俗称“贴饶”或“扣饶”。匠人把彩瓷剪成合用的形状，再一片片镶嵌。下回路过祠堂，不妨抬头找找屋脊上的花鸟。'},
 cake:{name:'红桃粿铺',time:'炊烟',title:'桃印留福',seal:'粿',task:'做红桃粿',at:[44,72],pos:[-32,18],align:48,
 text:'竹笼揭开，白汽漫过半条巷子。阿姐给木粿印拍上一层薄粉。她说，压匀了，磕出来的桃子才会有清清楚楚的花纹。',fact:'红桃粿是潮汕人家常见的节庆粿品。米制的皮，包进各家偏爱的馅，再用粿印压出桃形。花纹刻在木头里，也留在一家人的记忆里。'},
 drum:{name:'大锣鼓场',time:'入夜',title:'锣鼓传声',seal:'鼓',task:'跟敲锣鼓',at:[21,86],pos:[-40,42],align:36,
 text:'鼓槌抬起来，人群就静了。先是一声低低的鼓，接着锣声撞上屋瓦。老师傅朝你点点头，把下一句留给了你。',fact:'潮州大锣鼓是潮州音乐的一种演奏形式。许多人合在一起，鼓点引路，锣钹应答。刚才那一小段是为这趟旅程写的练习句。'},
 night:{name:'韩江夜色',time:'月上',at:[81,80],pos:[-2,21],align:67,
 text:'过桥时天还亮着。再回到江边，一城的灯都落进水里。你把今晚的故事收在一张明信片上，寄给想一起看潮州的人。'}
}
const route=['river','gate','street','tea','mosaic','cake','drum','night'],tasks=route.filter(k=>places[k].seal),gallery=['river','street','tea','mosaic','cake','drum']
const app=$('#app'),dlg=$('#dialog'),home=$('#home'),spot=$('#spot'),walk=$('#walk')
let stamps=new Set(),mode='home',here='river',slide=0,art='river',scene,loadScene,toastTimer,dispose,pref,soundChosen=false,entering=false,nearest=null
try{stamps=new Set(JSON.parse(localStorage.getItem('hj.seals')||'[]').filter(s=>tasks.includes(s)));pref=localStorage.getItem('hj.mute')}catch{}
const nextTask=()=>tasks.find(k=>!stamps.has(k))||'night'
function store(){try{localStorage.setItem('hj.seals',JSON.stringify([...stamps]))}catch{}$('#counter').textContent=stamps.size?stamps.size+'/5':''}
store()
function toast(msg){$('#toast').textContent=msg;$('#toast').className='show';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').className='',2800)}
function sound(on,save=true){
 let e=Music.enable(on),b=$('[data-act=sound]');b.firstElementChild.innerHTML=icon(e?'sound':'mute')
 b.ariaLabel=e?'关闭声音':'开启声音';b.title=b.ariaLabel
 if(save){soundChosen=true;try{localStorage.setItem('hj.mute',e?'0':'1')}catch{}}
 if(on&&!e)toast('此浏览器暂时无法播放声音')
}
function greet(){if(!soundChosen){sound(pref!=='1',false);soundChosen=true}Music.unlock()}
function clearPlay(){if(dispose)dispose();dispose=null;Music.scene(mode==='walk'?'street':art)}
function closeDialog(){clearPlay();if(dlg.open)dlg.close()}
dlg.oncancel=()=>clearPlay()
dlg.onclick=e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog()}}
function panel(title,over,body,type=''){
 clearPlay()
 dlg.className=type;dlg.innerHTML=`<div class="panel"><button class="circle close" aria-label="关闭" data-act="close"><i>${icon('close')}</i></button><div class="kicker">${over}</div><h2 id="dialogTitle">${title}</h2>${body}</div>`
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function map(){
 panel('古城游览图','一 夜 韩 江',`<div id="atlas">${route.map(k=>{let p=places[k];return `<button class="pin ${stamps.has(k)?'done':''}" style="left:${p.at[0]}%;top:${p.at[1]}%" data-act="visit:${k}">${p.name}</button>`}).join('')}</div><p class="hint">点地名直达 · 朱红为已集印 · 艺术示意图</p><div class="actions">${btn('enter','步行漫游','glass','walk')}${btn('visit:'+nextTask(),stamps.size===5?'去看烟花':'推荐 · '+places[nextTask()].name,'primary')}</div>`,'map')
}
function book(){
 panel('我的集印册',`已收集　${stamps.size} / 5`,`<div class="stamps">${tasks.map(k=>`<button class="${stamps.has(k)?'done':''}" data-act="visit:${k}"><span class="seal">${places[k].seal}</span>${places[k].title}</button>`).join('')}</div>
 <p class="hint">${stamps.size===5?'五印齐了，江边的烟花在等你。':'点印章去体验。集齐五枚，解锁韩江烟花和纪念明信片。'}</p>
 <div class="actions">${btn('map','游览图','glass','map')}${btn('visit:'+nextTask(),stamps.size===5?'赏烟花':'去'+places[nextTask()].name,'primary','lamp')}</div>
 <details><summary>关于这座城 · 资料与制作</summary>
 <p>《一夜韩江》是以潮州为灵感的互动游记。街巷比例、店铺、人物与对白为艺术创作。画卷使用 AI 生成，题字与建筑细节为意象，不能作实地导览或史料。以广济桥、牌坊街为线索，摘取工夫茶艺、嵌瓷、潮州音乐及地方小吃中的部分环节。演奏与烟花为虚拟创作，无实景演出安排。</p>
 <p>进度只保存在本机浏览器中。无障碍游览可用游览图直达各处，Tab 选取、回车确认，Esc 返回。背景乐与音效由程序实时合成。字体为马善政毛笔楷书及思源宋体系列 Noto Serif SC，三维渲染采用 Three.js。</p>
 ${[['古城与广济桥','https://www.gdfao.gov.cn/zwgk/zdly/czs/content/post_1333422.html'],['牌坊与骑楼','https://www.gqb.gov.cn/news/2020/1014/49735.shtml'],['工夫茶艺','https://www.ihchina.cn/Article/Index/detail?id=15247'],['潮州嵌瓷','https://www.ihchina.cn/Article/Index/detail?id=14216'],['潮州音乐','https://www.ihchina.cn/art/detail/id/12554.html'],['潮州小吃','https://www.qb.gd.gov.cn/ztzl/2021ycsf/xwdt/content/post_524416.html'],['软件许可','three-LICENSE.txt'],['楷书许可','brush-OFL.txt'],['宋体许可','song-OFL.txt']].map(([n,u])=>`<a target="_blank" rel="noopener noreferrer" href="${u}">${n}</a>`).join('')}</details>`)
}
function picture(k){
 art=k;let url='art/'+k+'.webp',v=$('#vista'),image=new Image()
 image.onload=()=>{if(k===art){v.style.backgroundImage='url("'+url+'")';v.style.backgroundPosition=`${places[k].align}% center`;v.style.opacity=1}}
 image.onerror=()=>{v.style.opacity=1;toast('画卷未载入，请重新打开此处')}
 image.src=url;Music.scene(k)
}
function cover(n){
 slide=(n+gallery.length)%gallery.length
 let k=gallery[slide],p=places[k];picture(k)
 $('#slideNo').textContent='0'+(slide+1)
 $('#dots').innerHTML=gallery.map((item,i)=>`<button aria-label="预览${places[item].name}" data-act="slide:${i}" class="${slide===i?'active':''}"></button>`).join('')
 $('#viewName').innerHTML=`<i>${icon('pin')}</i>${p.name}<span> · ${p.time}</span>`
}
function show(v){
 closeDialog();app.classList.remove('clean');$('#toast').className=''
 mode=app.dataset.mode=v;home.hidden=v!=='home';spot.hidden=v!=='spot';walk.hidden=$('#world').hidden=v!=='walk'
 scene?.pause(v!=='walk')
 if(v==='home')cover(slide)
 if(v==='walk'){Music.scene('street');scene.resize();scene.updateTarget()}
}
let wasWalking=false
function visit(k){
 greet()
 if(mode!=='spot')wasWalking=mode==='walk'
 here=k;show('spot');picture(k)
 let p=places[k],end=k==='night',all=stamps.size===5,after=route[route.indexOf(k)+1]||nextTask()
 let lead=end?(all?'收藏明信片':'去集印'):p.task?(stamps.has(k)?'再玩一次':p.task):'去'+places[after].name
 let action=end?(all?'card':'book'):p.task?'play':'visit:'+after
 let text=end&&!all?'夜色落下来，江面上的灯连成一条金线。城里还有几家铺子为你留了灯，集齐五枚印再回来，看看天上会发生什么。':p.text
 spot.innerHTML=`<button id="back" data-act="back">${wasWalking?'返回漫游':'回到首页'}</button><button id="look" class="circle" aria-label="切换纯净画面" data-act="look"><i>${icon('eye')}</i></button>
 <div class="spotText"><div><div class="over"><span></span>潮州古城 · ${p.time} ${stamps.has(k)?' · 已集印':''}</div><h2>${p.name}</h2><p>${text}</p></div><div class="actions">${['river','night'].includes(k)?btn('ride','泛舟','glass'):''}${btn('walkhere','在此漫游','glass','walk')}${btn(action,lead,'primary',end&&all?'card':'')}</div></div>`
 if(end&&all){fireTime=0;Music.hit('win')}
}
function play(){
 let k=here,p=places[k]
 panel(p.title,p.name+'　·　互动体验',`<p class="hint" id="tip"></p><div id="play"></div><div id="msg" aria-live="polite"></div><div class="footnote" id="note"></div>`)
 Music.scene('play')
 dispose=craft(k,()=>{
  let fresh=!stamps.has(k);stamps.add(k);store();Music.hit('win')
  let dest=(k==='river'&&fresh&&stamps.size===1)?'gate':nextTask()
  panel(fresh?'收下一枚印':'故地重游','潮州古城　·　'+stamps.size+' / 5',`<span class="seal award">${p.seal}</span><p class="hint">${p.fact}</p><div class="actions">${btn('walkhere','回到街上','glass','walk')}${btn('visit:'+dest,stamps.size===5?'点亮韩江':dest==='gate'?'穿过广济门':'去'+places[dest].name,'primary','lamp')}</div>`)
  if(k===here)spot.querySelector('[data-act=play]').textContent='再玩一次'
  if(k===here&&!spot.querySelector('.over').textContent.includes('已集印'))spot.querySelector('.over').append(' · 已集印')
 })
}
async function enter(k,boat=false){
 if(entering)return
 greet();closeDialog();entering=true;$('#curtain').hidden=false
 try{
  if(!window.makeCity){
   loadScene??=new Promise((ok,fail)=>{let s=document.createElement('script');s.src='city3d.js';s.onload=ok;s.onerror=fail;document.body.append(s)})
   await loadScene
  }
  if(!scene){
   await document.fonts.load('20px Brush','潮州')
   scene=window.makeCity({places,select:visit,notify:toast,active:()=>mode==='walk'&&!dlg.open,target:nextTask,has:k=>stamps.has(k),near(k){
    nearest=k
    $('#walkAction').innerHTML=(k?btn('visit:'+k,places[k].name+' · '+(places[k].task||'驻足看看'),'primary','pin'):btn('map','查看游览图','glass','map'))+(matchMedia('(pointer:coarse)').matches?'<p>左下摇杆行走 · 拖动看四周</p>':'<p>WASD 行走 · 拖动环视 · E 进入</p>')
   }})
  }
  if(k)scene.go(k)
  show('walk');if(boat)scene.ride()
 }catch(err){console.warn('漫游暂不可用',err);loadScene=null;visit(k||'river');toast('当前设备未能开启三维漫游，已切换至画卷游览')}
 finally{entering=false;$('#curtain').hidden=true}
}
function back(){
 if(app.classList.contains('clean'))app.classList.remove('clean')
 else if(mode==='spot'&&wasWalking)enter()
 else show('home')
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button[data-act]');if(!b||entering)return
 let [a,k]=b.dataset.act.split(':')
 Music.unlock();if(a!=='sound'&&a!=='look')Music.hit('tap')
 switch(a){
 case 'map':map();break
 case 'book':book();break
 case 'close':closeDialog();break
 case 'enter':enter();break
 case 'walkhere':enter(here);break
 case 'ride':enter(here,true);break
 case 'auto':scene.auto();break
 case 'visit':visit(k);break
 case 'play':play();break
 case 'back':back();break
 case 'look':app.classList.toggle('clean');break
 case 'sound':sound(!Music.on);if(Music.on)Music.hit('tap');break
 case 'home':show('home');break
 case 'slide':cover(+k);break
 case 'tour':visit(gallery[slide]);break
 case 'full':(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>toast('此浏览器暂不支持全屏'));break
 case 'phrase':phrase=(phrase+1)%4;postcard();break
 case 'card':postcard();break
 case 'save':{let a=document.createElement('a');a.href=$('#card').src;a.download='一夜韩江·潮州五印.png';a.click();break}
 }
})
if(!document.fullscreenEnabled)$('[data-act=full]').hidden=true
document.onfullscreenchange=()=>{let b=$('[data-act=full]');b.firstElementChild.innerHTML=icon(document.fullscreenElement?'shrink':'full');b.ariaLabel=document.fullscreenElement?'退出全屏':'全屏'}
window.addEventListener('keydown',e=>{
 if(dlg.open||e.repeat||entering||e.altKey||e.ctrlKey||e.metaKey)return
 let key=e.key.toLowerCase()
 if(key==='escape')back()
 if(key==='m')map()
 if(key==='b')book()
 if(mode==='walk'&&!walk.classList.contains('boating')&&key==='e'&&nearest)visit(nearest)
 if(mode==='home'&&['arrowleft','arrowright'].includes(key))cover(slide+(key==='arrowright'?1:-1))
})
let swipe=null
app.addEventListener('pointerdown',e=>{if(mode==='home'&&!e.target.closest('button'))swipe=e.clientX})
app.addEventListener('pointerup',e=>{if(swipe!==null&&Math.abs(e.clientX-swipe)>50&&mode==='home')cover(slide+(e.clientX<swipe?1:-1));swipe=null})
let phrase=0
async function postcard(){
 panel('一夜韩江','潮州古城 · 五印纪念',`<img alt="潮州古城五印纪念明信片" id="card"><div class="actions">${btn('phrase','换一句寄语','glass')}${btn('save','保存明信片','primary','card')}</div><div class="footnote">手机上也可长按图片保存</div>`)
 let target=$('#card'),button=$('[data-act=save]');button.disabled=true
 let img=new Image();img.src='art/night.webp';await img.decode();await document.fonts.ready
 let c=document.createElement('canvas');c.width=1600;c.height=1120;let g=c.getContext('2d')
 g.fillStyle='#fff3d9';g.fillRect(0,0,1600,1120);g.drawImage(img,32,32,1536,864)
 g.fillStyle='#fff4dc';g.font='125px Brush';g.fillText('一夜韩江',160,244);g.font='36px Song';g.fillText(['愿下回过桥，身旁有你。','茶已斟好，等你落座。','一江灯火，寄你平安。','走过千山，记得回家食茶。'][phrase],174,321)
 g.fillStyle='#163c41';g.font='60px Brush';g.fillText('潮州古城',82,1011);g.font='26px Song';g.fillText(new Date().toLocaleDateString('zh-CN')+'   ·   韩江留念',85,1059)
 tasks.forEach((k,i)=>{g.save();g.translate(700+i*192,1004);g.rotate(i%2?.08:-.09);g.beginPath();g.arc(0,0,61,0,7);g.fillStyle='#a43424';g.fill();g.lineWidth=3;g.strokeStyle='#fff3d9';g.beginPath();g.arc(0,0,55,0,7);g.stroke();g.fillStyle='#fff3d9';g.textAlign='center';g.font='76px Brush';g.fillText(places[k].seal,0,25);g.restore()})
 target.src=c.toDataURL();button.disabled=false
}
const air=$('#air'),ctx=air.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches
let w,h,fireTime=0,sparks=[],last=0
function resize(){w=air.width=innerWidth;h=air.height=innerHeight}
resize();window.addEventListener('resize',resize)
function fire(x,y){
 let col=['#ffd970','#ffc1bc','#fff3c0','#96ffff'][Math.random()*4|0]
 for(let i=0;i<88;i++){let a=Math.random()*Math.PI*2,r=(.3+.7*Math.random())*Math.min(h,w)*.22
 sparks.push({x,y,vx:Math.cos(a)*r,vy:Math.sin(a)*r,t:0,col})}
}
function draw(t){
 requestAnimationFrame(draw)
 if(t-last<32)return
 let dt=Math.min(.06,(t-last)*.001);last=t
 ctx.clearRect(0,0,w,h)
 if(dlg.open||mode==='walk')return
 let s=t*.001
 ctx.globalCompositeOperation='lighter'
 if(!still){
 for(let i=1;i<=48;i++){
  let x=(i*.61803%1)*w+Math.sin(s*.35+i)*21,y=h-((i*47+s*(5+i%15))%(h*.78))
  ctx.globalAlpha=.25+.22*Math.sin(s+i*i)
  ctx.fillStyle='#ffce72';ctx.beginPath();ctx.arc(x,y,.7+i%4*.36,0,7);ctx.fill()
 }
 if(art==='river'||art==='night')for(let i=0;i<110;i++){
  let x=(Math.sin(i*4.37)*.32+.49)*w,y=(.61+.37*(i*.34821%1))*h
  ctx.globalAlpha=.13+.13*Math.sin(s*2.8+i*8);ctx.fillStyle='#ffc86f';ctx.fillRect(x+Math.cos(s+i)*8,y,1+11*(.5+.5*Math.cos(s*2+i)),1.4)
 }
 }
 if(mode==='spot'&&art==='night'&&stamps.size===5){
  if(t>fireTime&&(!still||!fireTime)){fireTime=t+1270;fire(w*(.23+Math.random()*.53),h*(.17+Math.random()*.19))}
  sparks=sparks.filter(p=>(p.t+=dt)<1.8)
  for(let p of sparks){let k=(1-Math.exp(-2*p.t))*.62
   ctx.strokeStyle=p.col;ctx.globalAlpha=Math.pow(1-p.t/1.8,1.2);ctx.lineWidth=1.8
   ctx.beginPath();ctx.moveTo(p.x+p.vx*k,p.y+p.vy*k+p.t*p.t*23);ctx.lineTo(p.x+p.vx*(k-.027),p.y+p.vy*(k-.027)+p.t*p.t*21);ctx.stroke()
  }
 }
 ctx.globalAlpha=1
}
cover(0);requestAnimationFrame(draw)
