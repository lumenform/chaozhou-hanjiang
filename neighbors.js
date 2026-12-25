// The dialogue, album and the actors in the street share a single cast.
window.Townsfolk={
 river:{name:'阿澄',role:'拍桥的人',x:9,z:1.17,angle:Math.PI*.84,hi:'我每天都来拍这座桥。今天，差点又拍迟了。',ask:'桥还会跑不成？',reply:'跑的倒不是桥。你看中间那一截，十八只梭船连成路。船一解开，路就让给了水。',do:'去看梭船',
 title:'洗两张',note:'阿澄给我看刚拍的照片。桥上的人都走得很快，只有一对老人停在栏杆边，替彼此理了理被风吹乱的头发。\n“这张得洗两张。明天这个时候，他们还来。”',again:'瞧，刚才有人过桥的时候回了头。就是你。'},
 tea:{name:'玉姨',role:'茶铺掌柜',x:-39.8,z:-17.2,angle:Math.PI*.44,hi:'坐近些，刚好还有一只空杯。',ask:'为什么不先倒满一杯？',reply:'那最后一杯可就浓了。你把壶放低，轮着走一圈。末尾这几滴，三杯都得有。',do:'试试分茶',
 title:'留一只杯',note:'骑楼下又落了两滴雨。玉姨把竹凳往里挪了挪，拿开我面前的茶杯，换上一只刚烫过的。\n“我都要走了。”\n“知道。等雨停的工夫，还够喝一杯。”',again:'上回坐的那张凳子还在。来，食茶。'},
 mosaic:{name:'阿泉',role:'嵌瓷师傅',x:-32.18,z:-41.28,angle:-Math.PI*.44,hi:'往上看！檐上那朵花，刚才红，现在又亮了。',ask:'花瓣怎么会发光？',reply:'拿起一片看看。瓷片本来就是弯的，换个角度，光就从这瓣走到那瓣了。来，你也嵌一片。',do:'挑一片瓷',
 title:'一碗晚霞',note:'我替阿泉拾起一片碗沿。他用指腹擦了擦，又把它放回那堆碎瓷里。\n“这一片的弯刚刚好，留给凤尾尖。”\n斜阳照过来，半只白瓷碗里盛满了红云。',again:'楼上新添了一片凤尾。走过巷口时，记得回头看一眼。'},
 cake:{name:'阿蓉',role:'粿铺掌勺',x:-32.18,z:18.9,angle:-Math.PI*.55,hi:'先别走，等我把这屉粿揭开。',ask:'桃子上的花纹怎么来的？',reply:'看这块木头。粿皮包好馅，轻轻压进粿印里。边上也要压到，这样一磕，花纹才全。',do:'借个粿印',
 title:'缺了一角的花',note:'笼里一排红桃粿，右边那朵小花都缺了一瓣。阿蓉把粿印翻给我看，木头已经磨得发亮。\n“阿妈换过新的。后来家里人说，认不出哪一盘是咱家的了。”',again:'刚出笼的这几只烫手。给你垫张粿叶。'},
 drum:{name:'陈伯',role:'锣鼓师傅',x:-39.73,z:41.46,angle:Math.PI*.45,hi:'听见了？巷口那阵响，是我们在合练。',ask:'这么多人，听谁的？',reply:'先跟住鼓。这下我打，你接。错了也不要紧，听到下一声，再跟上来。',do:'接一段锣鼓',
 title:'巷口应了一声',note:'合练散了。陈伯正要给鼓蒙上布，巷口忽然响了两声。一个孩子蹲在石阶上，拿两根筷子敲空饼罐。\n陈伯摘下眼镜，掀开一角鼓布，认认真真地应了一声。',again:'今天你来起头，我跟着你。'},
 night:{name:'老许',role:'江边散步的老人',x:-2.12,z:15.6,angle:-Math.PI*.15,hi:'江边风凉。来，这个位子看桥最好。',ask:'你每天都来吗？',reply:'以前下了班，和老伴慢慢走到这里。桥灯一亮，她就知道，孙女该放学回家吃饭了。',do:'看一会儿江',
 title:'明天还来',note:'老许突然收了扇子，朝城门那边挥手。一个头发被风吹乱的阿婆正朝我们走来。\n“有人说要送你们两张照片。”\n“哦，小澄啊。”他笑了，“那我们明天早一点来。”',again:'你听，巷口又练上了。站这儿，鼓声过了水才到耳边。'}
}
window.Album=(()=>{
 const list=Object.keys(Townsfolk),met=new Set()
 try{for(let k of JSON.parse(localStorage.getItem('hj.friends')||'[]'))if(list.includes(k))met.add(k)}catch{}
 const remember=k=>{if(list.includes(k)){met.add(k);try{localStorage.setItem('hj.friends',JSON.stringify([...met]))}catch{}}}
 const portrait=k=>{
  const fresh=window.cityCastPortraits?.[k],index=list.indexOf(k)
  const style=fresh?'background-image:url('+fresh+');background-size:cover;background-position:center':'background-position:'+((index%3)*50)+'% '+Math.floor(index/3)*100+'%'
  return '<span class="portrait" role="img" aria-label="'+Townsfolk[k].name+'的小像" style="'+style+'"></span>'
 }
 function shelf(){
  return '<div class="shelf"><div class="shelfTitle">街坊手记 <small>已交谈　'+met.size+' / 6</small></div><div class="folks">'+list.map(k=>'<button class="'+(met.has(k)?'familiar':'')+'" data-act="read:'+k+'">'+portrait(k)+'<span>'+Townsfolk[k].name+'</span></button>').join('')+'</div></div>'
 }
 return {remember,met,portrait,shelf}
})()
