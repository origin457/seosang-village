const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+drawings[n]+'</svg>'
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const path=n=>'assets/'+n+'.webp',pic=(n,alt='',cls='')=>'<img class="'+cls+'" src="'+path(n)+'" alt="'+esc(alt)+'">'
const boardKeys=["notice","press","board","write","edit","remove"];const urlFor=k=>(boardKeys.includes(k.split("-")[0])?"board.html":"index.html") + (k?"?page="+encodeURIComponent(k):"");
const go=(k,t,c="")=>`<a class="${c}" href="${urlFor(k)}">${t}</a>`
const ext=(url,t,c='external')=>'<a href="'+url+'" target="_blank" rel="noopener" class="'+c+'">'+t+' '+icon('arrow-up-right')+'</a>'
const para=t=>'<p class="bodytext">'+t+'</p>',actions=(...a)=>'<div class="actions">'+a.join('')+'</div>',info=t=>'<p class="callout">'+t+'</p>'
const pages={archive:'마을 연표',mag:'서상마을 매거진',quiz:'히카와 퀴즈',faq:'자주 묻는 질문',shelf:'내 보관함',paths:'취향별 길잡이',island:'3D 마을 탐험',movie:'히카의 14초 초대장',village:'서상마을 소개',farm:'공동농장',directions:'오시는 길',family:'히카마 패밀리',jicama:'히카마란?',recipe:'히카마 요리교실',notice:'공지사항',press:'언론보도',photos:'서상마을 갤러리',board:'자유게시판',market:'특산물 장터',visit:'방문 안내',menu:'전체 메뉴',search:'통합검색',sources:'자료 출처',write:'게시글 작성',film:'서상마을 TV',tour:'히카와 농장 산책',card:'마을 엽서 만들기',edit:'게시글 수정',remove:'게시글 삭제'}
const nav=[['마을 소개','village','archive','island','farm','tour','visit','directions'],['마을 매거진','mag','paths','quiz','faq','shelf'],['히카마 이야기','jicama','family','recipe'],['마을 소식','notice','press','board'],['영상·갤러리','film','movie','photos','card'],['특산물 장터','market']]
const quick=[['village','home','마을 소개'],['island','root','3D 마을 탐험'],['film','wow','서상마을 TV'],['notice','megaphone','마을 소식'],['market','basket','특산물 장터'],['directions','map','오시는 길']]
const slides=[
 ['거제 하청에서 자란','아삭한 히카마','공동농장 이야기','farm',1],
 ['히카와 함께하는','서상마을 여행','마을 둘러보기','village',0,true],
 ['산지에서 식탁까지','거제 히카마','쇼핑몰로 이동하기',mallHome,2],
 ['히카네 장터에서','뭘 만나볼까요?','특산물 만나보기','market',2,true],
 ['들녘을 품은','거제 서상마을','오시는 길','directions',0]
]
const hero=$('.hero'),motion=matchMedia('(prefers-reduced-motion: reduce)')
all('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i))
all('[data-go]').forEach(b=>b.onclick=()=>location.href=urlFor(b.dataset.go))
function menuItem([label,...keys],big){
 const links=keys.map(k=>go(k,pages[k])).join('')+(keys[0]==='market'?ext(mallHome,'직영몰',''):'')
 return big?'<div><h3>'+label+'</h3>'+links+'</div>':'<div class="navitem">'+go(keys[0],label)+'<div class="sub">'+links+'</div></div>'
}
$('.mast nav').innerHTML=nav.map(a=>menuItem(a,false)).join('')
function read(k,f){try{return JSON.parse(localStorage.getItem('seosang:'+k))??f}catch{return f}}
function save(k,v){try{localStorage.setItem('seosang:'+k,JSON.stringify(v));return true}catch{return false}}
let messageTimer
function notify(t){$('#status').textContent=t;clearTimeout(messageTimer);messageTimer=setTimeout(()=>$('#status').textContent='',1900)}
let zoom=read('zoom',100)
function applyScale(v){zoom=Math.min(120,Math.max(90,v));document.documentElement.style.fontSize=zoom+'%';document.documentElement.classList.toggle('large',zoom>100);save('zoom',zoom);$('#smaller').disabled=zoom<=90;$('#larger').disabled=zoom>=120}
applyScale(zoom)
for(let [id,d] of [['smaller',-10],['reset',0],['larger',10]])$('#'+id).onclick=()=>{applyScale(d?zoom+d:100);notify('글자 크기 '+zoom+'%')}
const cats=['notice','press','board'];let user=read('posts',[]);const list=k=>k==='press'?press:k==='board'?[...user,...samples]:notices
const jump=k=>go(k,pages[k]+icon('chevron-right'),'external')
const mapUrl='https://map.naver.com/p/search/'+encodeURIComponent('경남 거제시 하청면 유계5길 9')
const blocks={
 island:()=>`<div id="model"><div id="land"><div id="pins"></div><div class="turn"><button data-turn="-1" aria-label="왼쪽 회전">↶</button><button data-turn="0">처음 각도</button><button data-turn="1" aria-label="오른쪽 회전">↷</button></div></div><div id="places"></div><div id="spot" aria-live="polite"></div><div id="progress"></div></div>`+para('화면을 좌우로 끌어 마을을 돌리고 번호를 눌러 보세요. 농사 과정을 쉽게 이해하도록 만든 모형으로 실제 장소의 위치와는 다릅니다.')+actions(jump('directions'),jump('film')),
 movie:()=>'<video class="localfilm" controls playsinline preload="metadata" poster="assets/cover.webp" src="assets/hello.mp4"></video><h3>거제 서상마을로 놀러 와!</h3>'+para('히카가 소개하는 서상마을의 첫 수확과 식탁입니다. 2026년, 20여 농가가 약 1,200평의 공동농장에서 함께 키운 히카마를 만나 보세요.')+actions(jump('island'),jump('film'),jump('card')),
 
 village:()=>pic('hero0','히카와 마을 풍경','cover')+'<h3>유계천 위쪽, 서편 마을</h3>'+para('거제시 하청면 유계리, 유계천 상류 서쪽에 자리한 마을입니다. 서편의 윗마을이라는 뜻에서 서상(西上)이라는 이름이 생겼습니다.')+para('이곳에서는 이웃들이 함께 밭을 일구고 히카마를 기릅니다. 예전 마을회관은 수확한 농산물을 함께 손질하는 작업장으로 다시 문을 열었습니다.')+actions(jump('archive'),jump('farm'),jump('film'),jump('directions'),ext(originUrl,'거제시 지명 유래')),
 farm:()=>pic('harvest','밭에서 거둔 히카마','cover')+'<h3>이웃이 함께 짓는 농사</h3>'+para('서상마을 주민들은 약 1,200평의 밭을 공동농장으로 가꿨습니다. 2026년 첫 수확에는 20여 농가가 참여했습니다. 수확한 히카마는 생과로 맛보기도 하고, 얇게 말리거나 차로 우려 마시기도 합니다.')+actions(jump('tour'),jump('photos'),jump('press'),ext('https://youtu.be/-tqqCzvK3e8','히카마 영상')),
 directions:()=>pic('hero0','서상마을을 그린 일러스트','cover')+'<h3>서상마을회관 · 경상남도 거제시 하청면 유계5길 9</h3>'+para('네이버 지도에서 ‘거제시 하청면 유계5길 9’을 검색합니다. 같은 이름의 마을이 있으니 거제시 하청면인지 확인해 주세요.')+info('마을회관은 위치 검색을 위한 기준점입니다. 공동농장의 방문 장소와 집결지는 별도 안내를 확인하세요.')+actions(ext(mapUrl,'네이버 지도에서 찾기'),jump('visit')),
 visit:()=>'<h3>서상마을에 오시기 전에</h3>'+para('공동농장과 작업장은 주민들이 일하는 곳입니다. 농장 안으로 들어가거나 수확하는 모습은 사전에 허락을 받고 촬영해 주세요. 마을길을 지날 때는 농기계와 주민들의 통행을 위해 길을 비워 주세요.')+info('현재 홈페이지에서 접수 중인 체험 일정은 없습니다. 일정이 정해지면 공지사항에서 안내합니다.')+actions(jump('directions'),jump('notice')),
 family:()=>pic('family','밀짚모자를 쓴 꼬마와 농부, 앞치마를 두른 히카, 아기 히카마와 일꾼 친구','full')+'<h3>안녕! 나는 서상마을 길잡이 히카야.</h3>'+para('초록 잎 한 장에 하얀 앞치마를 두른 친구가 나야. 밀짚모자 농부와 꼬마, 두 잎이 난 아기와 공구 벨트를 찬 친구까지, 다 같이 마을 곳곳에서 너를 기다리고 있어!')+para('PC에서는 마우스를 움직여 봐. 내가 따라갈게! 화면 위의 ‘히카 따라오기’를 눌러 잠시 쉬게 할 수도 있어.')+actions(jump('recipe'),jump('farm')),
 jicama:()=>pic('fresh','히카마 생과와 단면','cover')+'<h3>땅속에서 자라는 아삭한 뿌리채소</h3>'+para('황갈색 껍질을 벗기면 수분이 많은 하얀 속살이 나옵니다. 한입 베어 물면 배처럼 아삭하고 무처럼 시원해요.')+'<h3>어떻게 먹을까요?</h3>'+para('둥글게 자란 뿌리를 깨끗이 씻고 겉껍질을 벗겨 하얀 속살을 사용하세요. 가늘게 썰면 샐러드에, 도톰하게 썰면 국이나 볶음에 잘 어울립니다.')+actions(jump('recipe'),jump('market')),
 sources:()=>para('마을의 위치와 이름은 거제시 지명 자료를, 공동농장 이야기는 지역 언론의 보도를 참고했습니다. 메인 배너의 풍경과 수확, 상차림은 농장과 히카마 자료를 참고해 AI로 재구성한 장면입니다. 지형과 건물 배치는 실제와 다를 수 있습니다. 그림 배너에는 히카마 패밀리가 등장합니다.')+actions(ext(originUrl,'거제시 하청면 지명 유래'),ext('https://findby.co.kr/details/53205-483104811552-st-652b094a8c641f9e3889232d','회관 도로명주소'),jump('press'))+para('제품 사진과 캐릭터는 기존 거제 히카마 자료를 활용했습니다. 매거진 삽화와 요리교실의 일부 예시 이미지는 AI로 제작했습니다. 글꼴은 Pretendard와 배민 주아체, 아이콘은 Lucide를 사용합니다.'),
 menu:()=>'<div class="menuGrid">'+nav.map(a=>menuItem(a,true)).join('')+'<div><h3>이용 안내</h3>'+go('search','통합검색')+go('sources','자료 출처')+'</div></div>',
 search:()=>'<label for="query">마을 소식과 먹거리 찾기</label><input type="search" id="query" placeholder="예) 공동농장, 생과, 젤리스틱"><div id="hits"></div>',
}
function search(){
 let q=$('#query').value.trim().replace(/\s/g,'').toLowerCase()
 let entries=Object.entries(pages).filter(([k])=>!['search','write','menu','remove','edit'].includes(k)).map(([k,t])=>[k,t,'메뉴',({village:'서상마을 유계리 유계천 유래',farm:'마을공동농장 히카마 재배 공동작업장',directions:'길찾기 지도 마을회관 교통 위치',visit:'체험 예약 문의',family:'히카 캐릭터'})[k]||''])
 entries.push(...products.map(p=>['market-'+p.key,p.name,'특산물',p.note+p.category]),...kitchen.map(([t,,g,,d,s],i)=>['recipe-'+i,t,'요리',g+d+s]),...editions.map((e,i)=>['mag-'+i,e[1].replace('\n',' '),'카드뉴스',e[0]+e[7].flat().join(' ')]),...helpItems.map(([c,t,d],i)=>['faq-'+i,t,'질문',c+d]))
 entries.push(...historyParts().map(([date,t,g,n,d])=>['archive',t,'마을 연표',date+d]))
 entries.push(...films.map(([id,t,d])=>['film-'+id,t,'영상',d]),...album.map(([id,t,g],i)=>['photo-'+i,t,'갤러리',g]));cats.forEach(k=>entries.push(...list(k).map((o,i)=>[itemKey(k,i),o.title,pages[k],o.text||o.label])))
 let result=q?entries.filter(([k,t,c,s])=>(t+c+s).toLowerCase().replace(/\s/g,'').includes(q)):entries.filter(a=>['village','farm','directions','recipe','market'].includes(a[0]))
 $('#hits').innerHTML='<p class="muted">'+(q?'검색 결과 '+result.length+'건':'추천 메뉴')+'</p>'+result.map(([k,t,c])=>{let label='<strong>'+esc(t)+'</strong><small>'+c+'</small>';return k.startsWith('https:')?ext(k,label,'result'):go(k,label+icon('chevron-right'),'result')}).join('')+(!result.length?info('다른 검색어로 찾아보세요. 예를 들어 ‘히카마’나 ‘오시는 길’을 입력해 보세요.'):'')
}
function landing(){
$('.quick').innerHTML=quick.map(([k,n,t])=>go(k,pic(n)+t)).join('')
let slide=0,timer,playing=!motion.matches
function carousel(i){
 slide=(i+slides.length)%slides.length
 const [a,b,c,k,layout,art]=slides[slide],external=k===mallHome
 hero.dataset.slide=layout
 hero.classList.toggle('scenic',!art)
 hero.classList.toggle('shopSlide',external)
 $('#switchScene span').textContent=art?'풍경으로 보기':'그림으로 보기'
 $('.control span').textContent=number2(slides.length)
 $('.pin').innerHTML=icon(external?'sprout':'map-pin')+(external?'한국아열대농업개발원 직영몰':'경상남도 거제시 하청면')
 all('.scene img').forEach((el,j)=>{el.classList.toggle('on',slide===j);el.setAttribute('aria-hidden',slide!==j)})
 $('h1').innerHTML=a+'<br><em>'+b+'<svg class="rays" viewBox="0 0 48 50" fill="none" stroke="#ffab16" stroke-width="6" stroke-linecap="round"><path d="M6 22L13 4M21 30L38 16M28 42L44 41"/></svg></em>'
 const link=$('#heroLink')
 link.innerHTML=c+icon(external?'arrow-up-right':'arrow-right')
 link.href=external?k:urlFor(k)
 if(external){link.target='_blank';link.rel='noopener';link.title='직영몰 새 창 열기'}
 else for(const attr of ['target','rel','title'])link.removeAttribute(attr)
 $('.control strong').textContent='0'+(slide+1);$('.line b').style.width=(slide+1)*100/slides.length+'%';schedule()
}
function schedule(){
 clearTimeout(timer)
 $('#play').innerHTML=icon(playing?'pause':'play');$('#play').setAttribute('aria-label',playing?'배너 일시정지':'배너 재생')
 if(playing&&!document.hidden)timer=setTimeout(()=>carousel(slide+1),8800)
}
$('#prev').onclick=()=>carousel(slide-1);$('#next').onclick=()=>carousel(slide+1)
$('#play').onclick=()=>{playing=!playing;schedule()}
hero.onkeydown=e=>{if(e.key==='ArrowLeft')carousel(slide-1);if(e.key==='ArrowRight')carousel(slide+1)}
let start
hero.ontouchstart=e=>start=e.touches[0].clientX
hero.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>60)carousel(slide-Math.sign(dx))}
$('#switchScene').onclick=()=>{
 const isArt=!!slides[slide][5]
 for(let j=1;j<=slides.length;j++){
  if(!!slides[(slide+j)%slides.length][5]!==isArt){carousel(slide+j);break}
 }
}
document.addEventListener('visibilitychange',schedule);carousel(0)
$('.products').innerHTML=productsHtml()
$('.gallery').innerHTML=photos(4);let tab='notice'
function post(k,i){
 let o=list(k)[i],r='<span class="tag">'+esc(o.label)+'</span><strong>'+esc(o.title)+'</strong><time>'+o.date+'</time>'
 return go(itemKey(k,i),r,'post')
}
function drawNews(){
 $('.tabs').innerHTML=cats.map(k=>'<button data-cat="'+k+'" aria-pressed="'+(tab===k)+'">'+pages[k]+'</button>').join('')
 $('#newslist').innerHTML=list(tab).slice(0,4).map((_,i)=>post(tab,i)).join('')
 $('#more').setAttribute('aria-label',pages[tab]+' 더보기')
}
$('.tabs').onclick=e=>{let b=e.target.closest('button');if(b){tab=b.dataset.cat;drawNews();$('.tabs [aria-pressed=true]').focus({preventScroll:true})}}
$('#more').onclick=()=>location.href=urlFor(tab);drawNews()
$('#featured').innerHTML=feature();$('#featured').insertAdjacentHTML('afterend','<section class="wrap adventure"><div><span>히카의 초대장　·　14초</span><h2>마을 한 바퀴, 같이 갈까?</h2><p>3D 마을에서 수확부터 장터까지 도장 네 개를 모으고<br>나만의 서상마을 기념 엽서를 만들어 보세요.</p>'+actions(go('island','3D 마을 탐험 '+icon('arrow-right'),'action'),go('card','엽서 만들기','external'))+'</div><video class="localfilm" preload="none" aria-label="히카의 14초 초대장" controls playsinline poster="assets/cover.webp" src="assets/hello.mp4"></video></section>');wireFilm();wireTour()
}

const params=new URLSearchParams(location.search)
const current=params.get('page')||(location.pathname.endsWith('/board.html')?'notice':'')
const onFile=location.protocol==='file:'
const channel='https://www.youtube.com/@ksadi3696/videos'
const filmURL=f=>'https://www.youtube.com/watch?v='+f[0]
function clip(f,mini=false){
 const [id,t,n,d,p]=f
 const face=`<span class="screen">${pic(p)}<b>${d}</b><i>${icon('play')}</i></span>`
 return mini?go('film-'+id,face+'<strong>'+t+'</strong>','tile'):`<div class="player">${onFile?ext(filmURL(f),face+'<span class="sr">'+t+' 유튜브에서 재생</span>','preview'):'<button class="preview" data-video="'+id+'" aria-label="'+t+' 재생">'+face+'</button>'}</div>
 <div class="clipTitle"><div><strong>${t}</strong><p>${n}</p></div>${ext(filmURL(f),'YouTube','ytlink')}</div>`
}
function wireFilm(){
 all('[data-video]').forEach(b=>b.onclick=()=>{
 const f=films.find(a=>a[0]===b.dataset.video)
 b.parentNode.innerHTML=`<iframe title="${f[1]}" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen src="https://www.youtube-nocookie.com/embed/${f[0]}?autoplay=1&rel=0"></iframe>`
 })
}
function feature(){
 return `<section class="tv"><div class="row heading"><h2><i class="yt">${icon('play')}</i>서상마을 TV</h2>${go('film','영상 6편 보기 '+icon('arrow-right'),'out')}</div>${clip(films[0])}<div class="filmstrip">${films.slice(1,4).map(f=>clip(f,true)).join('')}</div></section>
 <section class="tour"><div class="row heading"><h2>히카와 농장 산책</h2>${go('tour','농장 기록 '+icon('arrow-right'),'out')}</div><div id="walk"></div></section>`
}
function wireTour(){
 let place=0
 const stage=$('#walk')
 if(!stage)return
 const paint=()=>{
 const [date,title,,photo,n,i]=diary[place]
 stage.innerHTML=`<div class="walkPhoto">${pic(photo,title)}<span>농장 일지 &nbsp; 0${place+1} / 05</span><div class="guide" aria-hidden="true"></div></div>
 <div class="trail">${diary.map((d,j)=>`<button aria-pressed="${j===place}" data-step="${j}">${d[2]}</button>`).join('')}</div>
 <div class="journal" aria-live="polite"><time>${date}</time><h3>${title}</h3><p>${n}</p></div><div class="row footwalk">${ext(press[i].url,press[i].label+' 기사','out')}
 ${place===4?go('card','기념 엽서 만들기 '+icon('arrow-right'),'action'):'<button class="action" data-step="'+(place+1)+'">다음 이야기 '+icon('arrow-right')+'</button>'}</div>`
 }
 stage.onclick=e=>{const b=e.target.closest('[data-step]');if(b){place=+b.dataset.step;paint();stage.querySelector('[aria-pressed=true]').focus({preventScroll:true});if(stage.getBoundingClientRect().top<0)stage.scrollIntoView({block:'start'})}}
 paint()
}
function photos(limit=album.length,g='전체'){
 return album.map(([n,t,c],i)=>g==='전체'||c===g?go('photo-'+i,pic(n,t)+'<span>'+t+'</span>'):'').filter(Boolean).slice(0,limit).join('')
}
function galleryPage(){
 const g=params.get('filter')||'전체'
 return '<div class="chips">'+['전체','밭과 수확','가공과 먹거리'].map(c=>`<a href="?page=photos&filter=${encodeURIComponent(c)}" class="${c===g?'active':''}">${c}</a>`).join('')+'</div><div class="gallery">'+photos(album.length,g)+'</div>'+para('농장 사진과 함께 가공 설비, 요리 연출 사진을 담았습니다.')+actions(jump('card'))
}
function viewer(i){
 const [p,t,g,d]=album[i],len=album.length
 return `<div class="photoView">${pic(p,t,'full')}</div><h3>${t}</h3>${para(d)}<div class="actions viewer">${go('photo-'+(i+len-1)%len,icon('chevron-left')+'이전 사진')}${go('photos','목록 '+(i+1)+' / '+len)}${go('photo-'+(i+1)%len,'다음 사진'+icon('chevron-right'))}</div>`+actions(jump(g==='밭과 수확'?'tour':'recipe'),jump('card'))
}
function filmPage(id){
 const f=films.find(f=>f[0]===id)||films[0]
 return clip(f)+actions(jump("movie"),ext(channel,'한국아열대농업개발원 채널'),jump('farm'))+'<h3>다른 영상</h3><div class="filmstrip">'+films.filter(x=>x!==f).map(x=>clip(x,true)).join('')+'</div>'
}
function cardPage(){
 return `<div class="station"><canvas id="postcard" width="1440" height="1080" aria-label="서상마을 기념 엽서 미리보기"></canvas><div><h3>어떤 풍경을 보낼까요?</h3><div class="chips">${['마을길','수확하는 날','장터'].map((s,i)=>`<button data-scene="${i}">${s}</button>`).join('')}</div>
 <label>엽서에 담을 한 줄<input id="greeting" maxlength="32" value="우리 함께 서상마을에 가요!" autocomplete="off"></label>
 <div class="actions"><button class="action" id="download" disabled>엽서 저장</button><button class="external" id="send" hidden>공유하기</button></div>
 ${para('그림은 서상마을을 상상해 그린 풍경입니다. 작성한 문구는 기기에서만 사용됩니다.')}</div></div>`
}
async function wireCard(){
 const c=$('#postcard');if(!c)return
 let index=0;const ctx=c.getContext('2d'),dl=$('#download'),sh=$('#send')
 const img=[0,1,2].map(i=>{const m=new Image();m.src=path('hero'+i);return m})
 await Promise.all([document.fonts.load('50px J'),document.fonts.load('700 42px P'),...img.map(m=>m.decode())])
 const paint=()=>{
 const m=img[index],w=m.naturalWidth,h=m.naturalHeight,scale=Math.max(1344/w,740/h)
 ctx.fillStyle='#fffcf2';ctx.fillRect(0,0,1440,1080)
 ctx.drawImage(m,w-1344/scale,(h-740/scale)*.42,1344/scale,740/scale,48,48,1344,740)
 ctx.fillStyle='#0f7051';ctx.font='46px J';ctx.fillText('거제 서상마을   ·   '+['마을길','수확하는 날','장터'][index],69,878)
 ctx.fillStyle='#193c34';ctx.font='700 60px P';ctx.fillText($('#greeting').value,68,985,1120)
 ctx.save();ctx.translate(1290,922);ctx.rotate(-.22);ctx.strokeStyle=ctx.fillStyle='#ba4b31';ctx.lineWidth=5
 for(const r of [91,79]){ctx.beginPath();ctx.arc(0,0,r,0,2*Math.PI);ctx.stroke()}
 ctx.font='38px J';ctx.textAlign='center';ctx.fillText('서상',0,-6);ctx.fillText('西上',0,41);ctx.restore()
 all('[data-scene]').forEach((b,i)=>b.classList.toggle('active',i===index))
 }
 const blob=()=>new Promise(resolve=>c.toBlob(resolve,'image/png'))
 const name='거제-서상마을-엽서.png'
 all('[data-scene]').forEach(b=>b.onclick=()=>{index=Number(b.dataset.scene);paint()})
 $('#greeting').oninput=paint;paint()
 try{const sample=await blob();if(!sample)throw Error()
 dl.disabled=false;dl.onclick=async()=>{let a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(await blob());a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6000)}
 if(navigator.canShare?.({files:[new File([sample],name,{type:'image/png'})]})){sh.hidden=false;sh.onclick=async()=>{try{await navigator.share({files:[new File([await blob()],name,{type:'image/png'})],title:'거제 서상마을',text:'히카와 함께하는 서상마을 산책 '+(onFile?'':new URL('index.html',location).href)})}catch(e){if(e.name!=='AbortError')notify('엽서를 저장한 뒤 공유해 주세요.')}}}
 }catch{dl.textContent='웹 서버에서 저장 가능'}
}


function itemKey(k,i){return k+'-'+(list(k)[i].id||i)}
function boardList(k){
 const rows=list(k),scope=['title','text'].includes(params.get('scope'))?params.get('scope'):'all'
 const q=(params.get('q')||'').trim(),size=Number(params.get('size'))===10?10:5
 const matches=rows.map((o,i)=>({o,i})).filter(({o})=>(scope==='all'?o.title+' '+o.text+' '+o.label:o[scope]).toLowerCase().includes(q.toLowerCase()))
 const count=Math.max(1,Math.ceil(matches.length/size)),num=Math.min(Math.max(parseInt(params.get('num'))||1,1),count)
 const opt=(x,y,a)=>`<option value="${x}" ${x===a?'selected':''}>${y}</option>`
 const link=i=>urlFor(k)+'&scope='+scope+'&q='+encodeURIComponent(q)+'&size='+size+'&num='+i
 const paging=(p,txt)=>`<a href="${link(p)}" ${p===num?'aria-current="page"':''}>${txt}</a>`
 return `<form class="filter" action="board.html"><input type="hidden" name="page" value="${k}">
 <select aria-label="목록 수" name="size">${opt(5,'5개씩',size)+opt(10,'10개씩',size)}</select>
 <select aria-label="검색 조건" name="scope">${opt('all','제목 + 내용',scope)+opt('title','제목',scope)+opt('text','내용',scope)}</select>
 <input aria-label="검색어" placeholder="검색어를 입력하세요" name="q" value="${esc(q)}"><button class="action">${icon('search')}검색</button></form>
 <div class="row count"><span>총 <b>${matches.length}</b>건 &nbsp; ${num} / ${count} 페이지</span>${q?go(k,'검색 초기화'):''}${k==='board'?go('write',icon('pencil')+' 글쓰기','action'):''}</div>
 <table class="board"><caption class="sr">${pages[k]} 목록</caption><thead><tr><th>번호</th><th>제목</th><th>${k==='press'?'언론사':'구분'}</th><th>등록일</th></tr></thead><tbody>
 ${matches.slice((num-1)*size,num*size).map(({o,i})=>`<tr><td>${rows.length-i}</td><td><a href="${urlFor(itemKey(k,i))+'&from='+encodeURIComponent(link(num).split('?')[1])}">${esc(o.title)}</a></td><td>${esc(o.label)}</td><td>${esc(o.date)}</td></tr>`).join('')}</tbody></table>
 ${matches.length?'':info('해당하는 글이 없습니다. 다른 검색어로 찾아보세요.')}
 <nav class="pager" aria-label="게시판 페이지">${num>1?paging(num-1,'이전'):''}${Array.from({length:count},(_,i)=>paging(i+1,i+1)).join('')}${num<count?paging(num+1,'다음'):''}</nav>
 ${info(k==='board'?'시험 운영 중입니다. 예시 글과 현재 브라우저에 작성한 글만 표시됩니다.':k==='press'?'지역 언론 자료를 바탕으로 정리한 소식입니다. 각 글에서 기사 원문을 열 수 있습니다.':'공지와 게시일은 홈페이지 시안을 위한 예시입니다.')}`
}
function boardView(k,id){
 const rows=list(k),i=rows.findIndex((o,j)=>String(o.id||j)===id),o=rows[i]
 if(!o)return missing()
 const from=new URLSearchParams(params.get('from')||'')
 from.set('page',k)
 const adjacent=(label,j)=>rows[j]?go(itemKey(k,j),'<b>'+label+'</b>'+esc(rows[j].title),'adjacent'):''
 return `<article class="story"><h2>${esc(o.title)}</h2><p>${esc(o.label)} &nbsp; | &nbsp; ${esc(o.date)}${k==='press'?'':o.id?' · 이 브라우저에 저장됨':' · 예시 글'}</p>
 ${para(esc(o.text))}${actions(o.url?ext(o.url,'기사 원문 읽기')+jump('tour'):o.link?jump(o.link):'')}</article>
 ${adjacent('이전 글',i-1)}${adjacent('다음 글',i+1)}
 <div class="actions"><a class="action" href="board.html?${from}">목록으로</a>${o.id?go('edit-'+o.id,'수정','external')+go('remove-'+o.id,'삭제','external'):''}</div>`
}
function edit(mode,id){
 const o=user.find(o=>String(o.id)===id)
 if(mode!=='write'&&!o)return missing()
 return info('시험 게시판입니다. 글은 이 브라우저에만 저장됩니다. 개인정보는 입력하지 마세요.')+
 `<form id="postform">${mode==='remove'?'<h3>'+esc(o.title)+'</h3><p>이 글을 삭제할까요? 삭제 후에는 되돌릴 수 없습니다.</p>':`<label>제목<input name="title" maxlength="65" value="${esc(o?.title||'')}" required></label><label>내용<textarea name="text" maxlength="2500" required>${esc(o?.text||'')}</textarea></label>`}
 <p role="alert"></p><div class="actions"><button class="action">${mode==='remove'?'삭제하기':'저장하기'}</button>${go(id?'board-'+id:'board','취소','external')}</div></form>`
}
function wirePost(mode,id){
 const f=$('#postform');if(!f)return
 f.onsubmit=e=>{
 e.preventDefault();const d=new FormData(f),title=d.get('title')?.trim(),text=d.get('text')?.trim(),err=f.querySelector('[role=alert]')
 if(mode!=='remove'&&(!title||!text)){err.textContent='제목과 내용을 입력하세요.';return}
 const next=read('posts',[]),n=next.findIndex(x=>String(x.id)===id)
 if(mode!=='write'&&n<0){err.textContent='이미 삭제된 글입니다.';return}
 let dest='board'
 if(mode==='remove')next.splice(n,1)
 else if(mode==='edit'){Object.assign(next[n],{title,text});dest+='-'+id}
 else{const item={title,text,date:new Date().toLocaleDateString('sv-SE').replaceAll('-','.'),label:'내 글',id:Date.now()};next.unshift(item);dest+='-'+item.id}
 if(save('posts',next))location.replace(urlFor(dest));else err.textContent='브라우저의 저장 설정을 확인해 주세요.'
 }
}
function missing(){return para('요청한 내용을 찾을 수 없습니다.')+actions(jump('menu'))}
function renderPage(){
 const [k,...tail]=current.split('-'),id=tail.join('-'),i=Number(id)
 const group=k==='photo'?'photos':['edit','remove','write'].includes(k)?'board':k
 const side=nav.find(a=>a.slice(1).includes(group))||['이용 안내','menu','search','sources']
 const title=k==='market'&&productByKey(id)?productByKey(id).name:Object.hasOwn(pages,k)?pages[k]:k==='photo'?'서상마을 갤러리':'페이지 안내'
 let body
 if(k==='archive')body=archivePage()
 else if(k==='mag')body=!id?magPage():editions[i]?issueBody(i):missing()
 else if(k==='recipe')body=!id?recipeGrid():kitchen[i]?cooking(i):missing()
 else if(k==='paths')body=pathPage()
 else if(k==='shelf')body=shelfPage()
 else if(k==='faq')body=faqPage()
 else if(k==='quiz')body='<div id="quizBox"></div>'
 else if(cats.includes(k))body=id?boardView(k,id):boardList(k)
 else if(['write','edit','remove'].includes(k))body=edit(k,id)
 else if(k==='film')body=filmPage(id)
 else if(k==='photos')body=galleryPage()
 else if(k==='photo'&&album[i])body=viewer(i)
 else if(k==='card')body=cardPage()

 else if(k==='market')body=marketPage(id)
 else if(k==='tour')body='<div id="walk"></div>'+actions(jump('farm'),jump('press'),jump('film'))
 else if(Object.hasOwn(blocks,k))body=blocks[k]()
 else body=missing()
 if(k==='farm'||k==='village'){
 body+=`<div class="numbers"><div><b>1,200평</b>공동농장 면적</div><div><b>20여 농가</b>첫 수확에 참여</div><div><b>약 1톤</b>첫해 수확량</div></div>`+para('2026년 공동농장 기록 · '+ext(press.find(x=>x.url.includes('310733')).url,'새거제신문','out'))+actions(jump('tour'),jump('card'))
 }
 if(k==='village')body+='<h3>1915년부터 이어진 마을 이름</h3>'+para('유계리는 1915년 서항·서대·서상·동리 네 구로 나뉘었습니다. 서상 아래의 큰 마을은 서대라 불렸습니다. 마을의 위아래를 이름에서 읽을 수 있습니다.')
 
 document.title=title+' | 거제 서상마을'
 $('#landing')?.remove()
 const inside=$('#inside');inside.hidden=false
 inside.innerHTML=`<div class="subhead"><div class="wrap"><div>${go('','홈')}　›　${side[0]}　›　${title}<h1>${side[0]}</h1></div>${pic('buddy')}</div></div>
 <div class="wrap innergrid"><aside><h2>${side[0]}</h2>${side.slice(1).map(n=>go(n,pages[n]+icon('chevron-right'),group===n?'selected':'')).join('')}</aside>
 <section id="content"><div class="row contentHead"><h2>${title}</h2><button id="copylink">${icon('arrow-up-right')}주소 복사</button></div>${body}</section></div>`
 
 $('#copylink').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);notify(onFile?'이 PC의 파일 주소를 복사했습니다.':'페이지 주소를 복사했습니다.')}catch{notify('주소창에서 복사해 주세요.')}}
 if($('#query')){$('#query').oninput=search;search();$('#query').focus({preventScroll:true})}
 if(k==='island'){
 const loadScript=src=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.onload=resolve;s.onerror=reject;s.src=src;document.head.append(s)})
 loadScript('assets/three.min.js').catch(()=>{}).then(()=>loadScript('island.js'))
 }
 wirePost(k,id);wireTour();wireFilm();wireCard();if(k==='market')wireMarket()
}
catalogue()
if(hero&&!current)landing()
if(current)renderPage()
window.addEventListener('pageshow',e=>{if(e.persisted&&(!current||items.has(current)||boardKeys.includes(current.split('-')[0])))location.reload()})


// 히카의 포즈는 포인터의 속도와 위치, 주변 콘텐츠에 따라 바뀝니다.
const buddy=$('#buddy'),toggle=$('#follow')
let follow=read('follow',!motion.matches),x=0,y=0,tx=0,ty=0,raf=0,rest=0,clickEnd=0,facing=1
function setFollow(){
 toggle.setAttribute('aria-checked',follow)
 buddy.hidden=true;clearTimeout(rest);cancelAnimationFrame(raf);raf=0
}
setFollow()
toggle.onclick=()=>{follow=!follow;save('follow',follow);setFollow();notify(follow?'히카가 마우스를 따라다녀요':'히카가 잠시 쉬어요')}
function fly(now){
 const dx=tx-x,dy=ty-y,dist=Math.hypot(dx,dy)
 x+=dx*.16;y+=dy*.16
 if(Math.abs(dx)>5)facing=Math.sign(dx)
 const pose=now<clickEnd?'jump':dist>6?'walk':buddy.dataset.aim
 buddy.dataset.pose=pose
 buddy.style.transform=`translate3d(${x}px,${y}px,0) scaleX(${pose==='walk'?facing:1})`
 raf=dist>.5||now<clickEnd?requestAnimationFrame(fly):0
}
function travel(e){
 if(!follow||e.pointerType!=='mouse')return
 if(e.target.closest('#land,.scenerySwitch,.control,.marketBody,.mallKinds,video,iframe,input,textarea,#quizBox,.dish,#shopping,#reader,.book,.choices')){setFollow();return}
 tx=e.clientX+(e.clientX>innerWidth-92?-83:15);ty=e.clientY+(e.clientY>innerHeight-92?-83:11)
 if(buddy.hidden){x=tx;y=ty;buddy.hidden=false}
 buddy.dataset.aim=e.target.closest('.products,.walkPhoto,.market,.marketBody')?'basket':e.target.closest('a,button,select')?'point':'happy'
 clearTimeout(rest);rest=setTimeout(()=>{buddy.dataset.pose='sleep'},3800)
 if(!raf)raf=requestAnimationFrame(fly)
}
document.addEventListener('pointermove',travel)
document.addEventListener('pointerdown',e=>{
 if(!follow||e.pointerType!=='mouse')return
 clickEnd=performance.now()+580;travel(e)
 if(motion.matches||buddy.hidden)return
 for(let i=0;i<5;i++){
 const leaf=document.createElement('i');leaf.className='sprinkle';leaf.style.left=e.clientX+'px';leaf.style.top=e.clientY+'px';document.body.appendChild(leaf)
 leaf.animate([{transform:'scale(.4)'},{transform:`translate(${(i-2)*18}px,${-20-Math.random()*38}px) rotate(${i*65}deg)`,opacity:0}],{duration:600,easing:'ease-out'}).onfinish=()=>leaf.remove()
 }
})
document.documentElement.onmouseleave=setFollow
window.onblur=setFollow
window.addEventListener("scroll",setFollow,{passive:true})


enrich()
