// 정적 주소로 열리는 콘텐츠. 사용자 기록은 지금 사용하는 브라우저에만 보관합니다.
const number2=n=>String(n).padStart(2,'0')
const bookmarkIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4.5z"/></svg>'
const items=new Map()
function catalogue(){
 for(const [key,name] of Object.entries(pages))if(!['write','edit','remove','menu','search','shelf'].includes(key))items.set(key,[name,'메뉴','buddy'])
 products.forEach(p=>items.set('market-'+p.key,[p.name,'특산물',p.pic]))
 editions.forEach((e,i)=>items.set('mag-'+i,[e[1].replace('\n',' '),'카드뉴스',e[2]]))
 kitchen.forEach((r,i)=>items.set('recipe-'+i,[r[0],'요리',r[1]]))
 films.forEach(([id,t,,,img])=>items.set('film-'+id,[t,'영상',img]))
 album.forEach(([img,t],i)=>items.set('photo-'+i,[t,'갤러리',img]))
 press.forEach((a,i)=>items.set('press-'+i,[a.title,'언론보도','magazine4']))
}
function saved(){return read('keep',[]).filter(k=>items.has(k))}
function keepButton(k){
 const has=saved().includes(k)
 return `<button class="keep" data-keep="${k}" aria-pressed="${has}">${bookmarkIcon}${has?'저장됨':'저장'}</button>`
}
function shelfLine(k,removable){
 const [t,g,p]=items.get(k)
 return `<div class="pickLine">${go(k,pic(p)+'<div><small>'+g+'</small><strong>'+t+'</strong></div>')}${removable?keepButton(k):''}</div>`
}
function record(){
 if(!items.has(current))return
 save('visits',[current,...read('visits',[]).filter(k=>k!==current&&items.has(k))].slice(0,12))
}
function shelfPage(){
 let keep=saved(),recent=read('visits',[]).filter(k=>items.has(k))
 return `<p class="hint">이 브라우저에서 저장한 내용이에요. 다른 기기에는 표시되지 않습니다.</p>
 <div class="shelfTitle"><h3>담아 둔 콘텐츠 · ${keep.length}</h3>${go('mag','카드뉴스 둘러보기 →','out')}</div>
 <div id="library">${keep.map(k=>shelfLine(k,true)).join('')||info('내용이 마음에 들면 제목 옆의 저장 버튼을 눌러 보세요.')}</div>
 <section id="shopping"></section><div class="shelfTitle"><h3>최근 본 페이지</h3>${recent.length?'<button data-recent>기록 지우기</button>':''}</div>
 <div class="pickGrid">${recent.map(k=>shelfLine(k,false)).join('')||info('새로 열어 본 페이지가 여기에 표시됩니다.')}</div>`
}
function book(i){
 const [cat,title,n,color,ground]=editions[i]
 return go('mag-'+i,`<article style="--tone:${color};--sheet:${ground}"><div class="bookName"><div><span>${cat}</span><b>VOL. ${number2(i+1)}</b></div><strong>${title}</strong></div><div class="bookImg">${pic(n)}<span>5장 &nbsp; ↗</span></div></article>`,'book')
}
function magHome(){
 return `<section id="magHome"><div class="wrap">
 <div class="magBar"><div><div class="kicker">${icon('sprout')} 히카와 읽는 카드뉴스</div><h2>서상마을 매거진</h2></div>
 <div class="magControls"><button data-shift="-1" aria-label="앞쪽 카드뉴스">${icon('chevron-left')}</button><button data-shift="1" aria-label="뒤쪽 카드뉴스">${icon('chevron-right')}</button>${go('mag','전체 보기 '+icon('arrow-right'),'out')}</div></div>
 <div class="bookRail">${editions.map((_,i)=>book(i)).join('')}</div>
 <div class="miniNav">${[['paths','취향별 길잡이','어디부터 볼까요?','magazine0'],['recipe','오늘의 요리','인원에 맞춰 준비해요','dishes2'],['quiz','히카와 퀴즈','열두 문제에 도전해요','magazine5'],['faq','자주 묻는 질문','방문과 구매 안내','magazine4']].map(([k,t,d,n])=>go(k,pic(n)+'<div><b>'+t+'</b><small>'+d+'</small></div>'+icon('chevron-right'))).join('')}</div></div></section>`
}
function chooser(id,choices,active){
 return `<div class="choices">${choices.map(t=>`<button data-filter="${id}" aria-pressed="${active===t}">${t}</button>`).join('')}</div>`
}
function magPage(){
 return chooser('books',['전체',...new Set(editions.map(e=>e[0]))],'전체')+'<div class="bookGrid" id="books">'+editions.map((_,i)=>book(i)).join('')+'</div>'
}
function issueBody(i){
 return `<div id="reader" data-issue="${i}"></div><div class="shelfTitle"><h3>이어 읽기</h3>${go('mag','전체 목록 →','out')}</div><div class="pickGrid">${[(i+1)%editions.length,(i+2)%editions.length].map(j=>shelfLine('mag-'+j,false)).join('')}</div>`
}
// 같은 좌표를 HTML 레이어와 PNG 출력 양쪽에서 사용합니다.
function cardPlan(i,j){
 const [category,headline,n,color,bg,,,slides]=editions[i]
 const [photo,title,text]=j?slides[j-1]:[n,headline,'']
 const layers=[],measure=document.createElement('canvas').getContext('2d')
 const picture=(src,x,y,w,h,rad=30)=>layers.push({src,x,y,w,h,rad})
 const label=(line,x,y,size,ink,font='P',weight=700)=>layers.push({line,x,y,size,ink,font,weight})
 function lines(str,x,y,width,size,ink,font='P',weight=600,step=1.42){
 measure.font=weight+' '+size+'px '+font
 let count=0
 for(const part of str.split('\n')){
 let line=''
 for(const word of part.split(' ')){
 const next=(line?line+' ':'')+word
 if(line&&measure.measureText(next).width>width){label(line,x,y+count++*size*step,size,ink,font,weight);line=word}else line=next
 }
 label(line,x,y+count++*size*step,size,ink,font,weight)
 }
 }
 label('서상마을  /  '+category,72,62,38,color)
 label('VOL. '+number2(i+1),833,62,36,color)
 if(!j){
 lines(title,68,154,955,101,color,'J',400,1.08)
 picture(photo,64,415,952,797,46)
 }else if(j===2){
 picture(photo,66,152,948,460)
 lines(title,70,659,940,68,color,'J',400,1.08)
 lines(text,72,837,930,42,'#253b36')
 }else if(j===3&&i!==0&&i!==5){
 lines(title,68,155,936,68,color,'J',400,1.08)
 picture(photo,66,346,428,824)
 lines(text,537,362,470,40,'#253b36','P',600,1.47)
 }else{
 lines(title,68,148,940,68,color,'J',400,1.08)
 picture(photo,68,328,944,475)
 lines(text,72,846,932,42,'#253b36')
 }
 label('거제시 하청면   ·   서상마을',70,1250,33,color)
 label(number2(j+1)+' / 05',850,1250,34,color)
 return {layers,bg,color,photo,title,text}
}
function makeSlide(i,j){
 const {layers,bg,color}=cardPlan(i,j)
 const pos=(x,y)=>'left:'+x/10.8+'%;top:'+y/13.5+'%;'
 return `<div class="sheetArt" style="--sheet:${bg};--tone:${color}">${layers.map(l=>l.src?`<img alt="" src="${path(l.src)}" style="${pos(l.x,l.y)}width:${l.w/10.8}%;height:${l.h/13.5}%;border-radius:${l.rad/10.8}cqw">`:`<span style="${pos(l.x,l.y)}font:${l.weight} ${l.size/10.8}cqw/1.16 ${l.font};color:${l.ink}">${l.line}</span>`).join('')}</div>`
}
async function outputSlide(i,j){
 const {layers,bg}=cardPlan(i,j),c=document.createElement('canvas'),ctx=c.getContext('2d')
 c.width=1080;c.height=1350;ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1350)
 const bgImage=new Image();bgImage.src='assets/paper.svg';await bgImage.decode();ctx.drawImage(bgImage,0,0,1080,1350)
 for(const l of layers){
 if(l.src){const m=new Image();m.src=path(l.src);await m.decode()
 const z=Math.max(l.w/m.width,l.h/m.height)
 ctx.save();ctx.beginPath();ctx.roundRect(l.x,l.y,l.w,l.h,l.rad);ctx.clip()
 ctx.drawImage(m,l.x+(l.w-m.width*z)/2,l.y+(l.h-m.height*z)/2,m.width*z,m.height*z);ctx.restore()
 }else{ctx.font=l.weight+' '+l.size+'px '+l.font;ctx.fillStyle=l.ink;ctx.textBaseline='middle';ctx.fillText(l.line,l.x,l.y+l.size*.58)}
 }
 return c
}
function wireReader(i){
 const root=$('#reader'),ed=editions[i]
 let j=Math.max(0,Math.min(4,(Number.parseInt(params.get('slide'))||1)-1))
 function paint(){
 const a=ed[7][j-1],credit=ed[6],dest=ed[5]
 const url=new URL(location.href);url.searchParams.set('slide',j+1);history.replaceState(null,'',url)
 root.innerHTML=`<div class="sheetFrame" aria-hidden="true">${makeSlide(i,j)}</div><div class="sheetCopy"><div class="kicker">VOL. ${number2(i+1)}　/　${ed[0]}</div><div aria-live="polite"><h3>${a?a[1]:ed[1].replace('\n',' ')}</h3><p>${a?a[2]:ed[7].map(s=>s[1]).join('　·　')}</p></div>
 <div class="sheetPips">${[0,1,2,3,4].map(n=>`<button data-slide="${n}" aria-pressed="${n===j}" aria-label="${n+1}장">${n+1}</button>`).join('')}</div>
 <div class="paging"><button class="external" data-slide="${j-1}" ${!j?'disabled':''}>‹ 이전</button>${j===4?go(dest,'이어서 보기 →','action'):'<button class="action" data-slide="'+(j+1)+'">다음 장 ›</button>'}</div>
 <div class="savebar"><button id="saveArt">이 장 저장 ↓</button><button id="shareArt">공유하기 ↗</button></div>
 <small>참고 자료　${ext(credit[1],credit[0],'out')}</small>
 ${i===1&&j===2?ext('https://www.gibnews.kr/news/articleView.html?idxno=61360','수확 봉사 보도','out'):''}
 ${i===4&&j===4?ext('https://www.saegeoje.com/news/articleView.html?idxno=311246','부산 박람회 보도','out'):''}
 </div>`
 $('#saveArt').onclick=async()=>{try{const num=j,c=await outputSlide(i,num),a=document.createElement('a');a.download='서상마을-'+number2(i+1)+'-'+number2(num+1)+'.png';a.href=c.toDataURL('image/png');a.click()}catch{notify('웹에서 열어 저장해 주세요.')}}
 $('#shareArt').onclick=async()=>{try{if(navigator.share)await navigator.share({title:ed[1].replace('\n',' '),url:location.href});else $('#copylink').click()}catch(e){if(e.name!=='AbortError')$('#copylink').click()}}
 }
 function move(n,focus=false){if(n>=0&&n<5){j=n;paint();if(focus)root.querySelector('[aria-pressed=true]').focus({preventScroll:true})}}
 root.onclick=e=>{const b=e.target.closest('button[data-slide]');if(b)move(+b.dataset.slide,true)}
 let start
 root.ontouchstart=e=>{if(e.target.closest('.sheetFrame'))start=e.changedTouches[0]}
 root.ontouchend=e=>{if(!start)return;const end=e.changedTouches[0],d=end.clientX-start.clientX;if(Math.abs(d)>45&&Math.abs(d)>Math.abs(end.clientY-start.clientY))move(j-Math.sign(d));start=null}
 document.addEventListener('keydown',e=>{if(!e.altKey&&!e.target.closest('input,textarea')&&['ArrowLeft','ArrowRight'].includes(e.key))move(j+(e.key==='ArrowRight'?1:-1),true)})
 paint()
 Promise.all([document.fonts.load('400 80px J'),document.fonts.load('600 40px P')]).then(()=>{const f=root.querySelector('.sheetFrame');f.innerHTML=makeSlide(i,j)})
}


function recipeGrid(){
 return '<p class="hint">오늘은 무엇을 만들어 볼까요? 시간과 재료로 골라 보세요.</p>'+chooser('plates',['전체','샐러드','반찬','한 끼','음료','15분 이내'],'전체')+
 '<label class="ingredientSearch">재료로 찾기<input type="search" id="ingredient" placeholder="여러 재료는 쉼표로 구분해요. 예) 사과, 오이"></label><div id="plates" class="plateGrid"></div>'+actions(jump('shelf'),go('film-FtL0j8gmXVM','요리 영상','external'))
}
function loadPlates(){
 const q=$('#ingredient').value.trim(),f=$('[data-filter=plates][aria-pressed=true]').textContent
 $('#plates').innerHTML=kitchen.map(([t,n,g,m,d,s],i)=>(f==='전체'||f===g||f==='15분 이내'&&m<=15)&&q.split(/[,\s]+/).every(word=>(s+t).includes(word))?go('recipe-'+i,`${pic(n)}<div><small>${g}　·　약 ${m}분</small><strong>${t}</strong><p>${d}</p></div>`,'plate'):'').join('')||info('해당하는 요리가 없어요. 다른 재료나 분류를 선택해 보세요.')
}
function ingredients(i,serves){
 return kitchen[i][5].split('|').map(s=>{const [n,q,u]=s.split(' ');return [n.replace('볶은건히카마차','볶은 건히카마차').replace('다진마늘','다진 마늘'),Math.round(q*serves*500)/1000,u]})
}
function cooking(i){
 const [t,n,g,m,d,s,steps,tip]=kitchen[i]
 return `<article class="dish"><div class="dishHead">${pic(n,t)}<div><small>${g}　/　약 ${m}분</small><h3>${t}</h3><p>${d}</p><div class="actions"><button class="action" id="addList">장보기 목록에 담기</button><button id="printDish" class="external">인쇄</button></div></div></div>
 <div class="shelfTitle"><h3>준비할 재료</h3><div class="portion"><button aria-label="인원 줄이기" data-delta="-1">−</button><strong id="serving" aria-live="polite"></strong><button aria-label="인원 늘리기" data-delta="1">+</button></div></div>
 <div class="measurements"></div><p class="hint">${i!==7?'히카마는 씻어 껍질을 벗긴 뿌리 기준입니다. ':''}계량은 참고용이며 양념은 입맛에 맞게 조절하세요.</p>
 <h3>만드는 순서</h3><div class="steps">${steps.split('|').map((t,i)=>`<label><input type="checkbox"><span>${i+1}</span>${t}</label>`).join('')}</div>
 ${info('히카의 팁　'+tip)}<small>${i>2?'AI로 만든 요리 예시 이미지':'요리 연출 이미지'} · 조리 시간은 예상치입니다.</small></article>
 ${actions(jump('recipe'),jump('shelf'),jump('market'))}`
}
function wireCook(i){
 let n=Number(read('basket',{})[i])||2
 function paint(){
 $('#serving').textContent=n+'인분'
 all('[data-delta]').forEach(b=>b.disabled=n+(+b.dataset.delta)<1||n+(+b.dataset.delta)>12)
 $('.measurements').innerHTML=ingredients(i,n).map(([a,q,u])=>`<div>${a}<strong>${q}${u}</strong></div>`).join('')
 }
 all('[data-delta]').forEach(b=>b.onclick=()=>{n+=Number(b.dataset.delta);paint()});paint()
 $('#printDish').onclick=()=>window.print()
 $('#addList').onclick=()=>{const basket=read('basket',{});basket[i]=n
 if(save('basket',basket)){save('checked',[]);notify(n+'인분으로 장보기 목록을 갱신했어요.');$('#addList').outerHTML=go('shelf','장보기 목록 보기 →','action');all('[data-delta]').forEach(b=>b.onclick=()=>{n+=Number(b.dataset.delta);paint();basket[i]=n;save('basket',basket);save('checked',[])})}else notify('브라우저의 저장 설정을 확인하세요.')}
}
function shopping(){
 const basket=read('basket',{}),keys=Object.keys(basket).filter(k=>kitchen[k]),sum=new Map()
 keys.forEach(k=>ingredients(k,basket[k]).forEach(([n,q,u])=>{const key=n+' '+u;sum.set(key,(sum.get(key)||0)+q)}))
 const rows=[...sum].map(([k,v])=>{const [n,u]=k.split(/ (?=[^ ]+$)/);return n+' '+v+u})
 const el=$('#shopping')
 el.innerHTML='<div class="shelfTitle"><h3>장보기 목록</h3>'+go('recipe','요리 더 담기 →','out')+'</div>'+(keys.length?
 '<div class="selections">'+keys.map(k=>`<div>${go('recipe-'+k,kitchen[k][0]+' · '+basket[k]+'인분')} <button aria-label="${kitchen[k][0]} 빼기" data-drop="${k}">×</button></div>`).join('')+'</div><div class="shopping">'+rows.map(t=>`<label><input type="checkbox" value="${t}" ${read('checked',[]).includes(t)?'checked':''}><span>${t}</span></label>`).join('')+'</div>'+actions('<button class="action" id="copyList">남은 재료 복사</button>','<button id="saveList" class="external">목록 파일 저장</button>'):info('요리법에서 인원수를 정하고 재료를 담아 보세요. 같은 재료는 단위별로 합산합니다.'))
 el.onchange=()=>save('checked',all('.shopping input:checked').map(b=>b.value))
 el.onclick=async e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.drop){delete basket[b.dataset.drop];save('basket',basket);shopping()}
 if(b.id==='copyList'){const txt=all('.shopping input:not(:checked)').map(b=>b.value).join('\n');if(!txt)return notify('준비가 끝났어요!');try{await navigator.clipboard.writeText(txt);notify('남은 재료를 복사했어요.')}catch{notify('목록 파일 저장을 이용해 주세요.')}}
 if(b.id==='saveList'){const a=document.createElement('a');a.download='서상마을-장보기.txt';a.href=URL.createObjectURL(new Blob(['\ufeff'+all('.shopping input').map(x=>(x.checked?'[완료] ':'[ ] ')+x.value).join('\r\n')],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
 }
}
const routes=[
 ['처음 오셨다면','magazine0','마을 이름의 뜻을 알아보고 히카의 안내를 따라가요.',['movie','mag-0','archive','island','card']],
 ['아이와 함께라면','magazine5','캐릭터를 찾고, 농사를 관찰하고, 퀴즈까지 풀어 보세요.',['family','mag-6','quiz','card']],
 ['농사가 궁금하다면','magazine1','농부가 들려주는 재배 방법부터 첫 수확과 가공까지.',['farm','film-XnGfkZf1EUE','tour','mag-4']],
 ['오늘 한 끼를 찾는다면','magazine3','손질법을 익히고, 요리를 골라 장보기 목록을 만들어요.',['film-ycHQvFOb0FQ','mag-3','recipe','shelf']],
 ['마을 방문 전이라면','magazine2','방문 예절과 길 찾기, 사전 확인 사항을 알아보세요.',['visit','directions','faq','notice']]]
function pathPage(){
 return '<p class="hint">다섯 가지 온라인 코스 중 관심 있는 주제를 골라 보세요. 방문한 페이지는 체크 표시가 남아요.</p>'+routes.map(([t,n,d,links],i)=>`<div class="pathway">${pic(n)}<div><small>코스 ${number2(i+1)}</small><h3>${t}</h3><p>${d}</p><div class="pathBtns">${links.map((k,j)=>go(k,(read('trailLog',[]).includes(k)?'✓ ':j+1+'. ')+(items.get(k)?.[0]||pages[k]))).join('')}</div></div></div>`).join('')
}
function quizStart(){
 let index=0,total=0,missed=[],order=quizzes.map((_,i)=>i),box=$('#quizBox')
 const next=()=>{
 const [q,options,answer,d,key]=quizzes[order[index]]
 box.innerHTML=`<div class="quizBar"><strong>문제 ${index+1} / ${order.length}</strong><span>정답 ${total}개</span></div><progress value="${index+1}" max="${order.length}"></progress><h3>${q}</h3><div class="answers">${options.map((a,i)=>`<button data-answer="${i}"><b>${i+1}</b>${a}</button>`).join('')}</div><div id="solution" aria-live="polite"></div>`
 if(index||order.length!==quizzes.length)box.scrollIntoView({block:'nearest',behavior:'instant'})
 all('[data-answer]').forEach((b,i)=>b.onclick=()=>{
 all('[data-answer]').forEach((v,j)=>{v.disabled=true;if(j===answer)v.classList.add('right')})
 if(i===answer)total++;else{missed.push(order[index]);b.classList.add('wrong')}
 $('#solution').innerHTML=`<strong>${i===answer?'정답이에요!':'정답은 ‘'+options[answer]+'’이에요.'}</strong><p>${d}</p><button class="action" id="nextQuiz">${index+1===order.length?'결과 보기':'다음 문제'} →</button>`
 $('.quizBar span').textContent='정답 '+total+'개'
 $('#nextQuiz').focus({preventScroll:true});$('#solution').scrollIntoView({block:'nearest',behavior:'instant'})
 $('#nextQuiz').onclick=()=>{if(++index<order.length)next();else finish()}
 })
 }
 function finish(){
 if(order.length===quizzes.length)save('best',Math.max(total,read('best',0)))
 box.innerHTML=`${pic('buddy')}<h3>${order.length}문제 중 ${total}개 정답!</h3><p>전체 도전 최고 점수　${read('best',0)} / 12</p>
 ${missed.map(k=>{const [q,o,a,d,link]=quizzes[k];return `<details><summary>${q}</summary><p>${d}</p>${go(link,'관련 이야기 →','out')}</details>`}).join('')}
 <div class="actions">${missed.length?'<button id="again" class="action">틀린 문제만 풀기</button>':''}<button class="external" id="restart">처음부터 도전</button>${jump('card')}</div>`
 box.scrollIntoView({block:'start',behavior:'instant'})
 if($('#again'))$('#again').onclick=()=>{order=missed;index=total=0;missed=[];next()}
 $('#restart').onclick=quizStart
 }
 next()
}
function faqPage(){
 return chooser('questions',['전체','방문','먹거리','이용'],'전체')+'<input type="search" aria-label="질문 검색" placeholder="예) 주차, 예약, 배송" id="ask"><div id="questions"></div>'
}
function filterFaq(){
 const group=$('[data-filter=questions][aria-pressed=true]').textContent,q=$('#ask').value.trim()
 $('#questions').innerHTML=helpItems.map(([c,t,d,k],i)=>(group==='전체'||c===group)&&(t+d).includes(q)?`<details ${current==='faq-'+i?'open':''}><summary><b>${c}</b>${t}</summary><p>${d}</p>${go(k,items.get(k)?.[0]||pages[k]||'관련 페이지','out')}</details>`:'').join('')||info('검색 결과가 없어요. 다른 질문을 찾아보세요.')
}


function enrich(){
 const b=document.createElement('a')
 b.className='stash';b.href=urlFor('shelf');b.setAttribute('aria-label','내 보관함');b.title='내 보관함';b.innerHTML=bookmarkIcon+'<span>'+saved().length+'</span>'
 $('.tools').prepend(b)
 if(!current&&$('#featured')){
 $('#featured').insertAdjacentHTML('beforebegin',magHome())
 const r=$('.bookRail')
 function bounds(){const first=$('[data-shift="-1"]'),last=$('[data-shift="1"]');first.disabled=r.scrollLeft<=1;last.disabled=r.scrollLeft+r.clientWidth>=r.scrollWidth-2}
 all('[data-shift]').forEach(x=>x.onclick=()=>r.scrollBy({left:+x.dataset.shift*($('.book').getBoundingClientRect().width+20),behavior:motion.matches?'instant':'smooth'}))
 r.addEventListener('scroll',bounds);new ResizeObserver(bounds).observe(r);bounds()
 }
 if(current&&items.has(current)){
 record()
 $('.contentHead').insertAdjacentHTML('beforeend',keepButton(current))
 if(current.startsWith('recipe-')||current.startsWith('mag-'))document.title=items.get(current)[0]+' | 거제 서상마을'
 }
 if(routes.some(r=>r[3].includes(current)))save('trailLog',[...new Set([...read('trailLog',[]),current])])
 if($('#years'))drawYears('전체')
 if($('#reader'))wireReader(+$('#reader').dataset.issue)
 if($('#ingredient')){$('#ingredient').oninput=loadPlates;loadPlates()}
 if($('.dish'))wireCook(+current.split('-')[1])
 if($('#shopping'))shopping()
 if($('#quizBox'))quizStart()
 if($('#ask')){$('#ask').oninput=filterFaq;filterFaq();$('#questions details[open]')?.scrollIntoView({block:'center'})}
 document.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return
 const {keep,filter}=btn.dataset
 if(keep){
 const keys=saved(),next=keys.includes(keep)?keys.filter(k=>k!==keep):[keep,...keys]
 if(!save('keep',next))return notify('저장 공간을 확인해 주세요.')
 if(current==='shelf'){btn.closest('.pickLine').remove();$('.shelfTitle h3').textContent='담아 둔 콘텐츠 · '+next.length;if(!next.length)$('#library').innerHTML=info('제목 옆의 저장 버튼을 눌러 보세요.')}
 else btn.outerHTML=keepButton(keep)
 $('.stash span').textContent=next.length;notify(next.includes(keep)?'내 보관함에 담았어요.':'보관함에서 뺐어요.')
 }
 if(btn.hasAttribute('data-recent')){save('visits',[]);save('trailLog',[]);location.reload()}
 if(filter){
 all('[data-filter="'+filter+'"]').forEach(el=>el.setAttribute('aria-pressed',el===btn))
 if(filter==='books')$('#books').innerHTML=editions.map((e,i)=>e[0]===btn.textContent||btn.textContent==='전체'?book(i):'').join('')
 if(filter==='years')drawYears(btn.textContent)
 if(filter==='plates')loadPlates()
 if(filter==='questions')filterFaq()
 }
 })
}


// 지명 자료와 농장 일지를 함께 볼 수 있는 마을 연표
function historyParts(){
 return [
 ['유계리의 옛 지명','유계천에 버드나무를 심다','지명','magazine0','앵산에서 흘러내리는 냇가에 버드나무를 심었습니다. 버드나무를 뜻하는 유(柳)와 시내를 뜻하는 계(溪)가 유계리 이름에 담겼습니다.',-1,'mag-0'],
 ['골짜기 이름','돌배나무가 있던 배나무골','지명','magazine5','서상마을 연샛골 남쪽에 있던 골짜기를 배나무골이라 불렀습니다. 그곳에 자라던 돌배나무가 이름으로 남았습니다.',-1,'village'],
 ['1915년','물길을 따라 갈라진 네 마을','지명','hero0','유계리를 서항·서대·서상·동리 네 구로 나누었습니다. 개울의 서쪽 윗마을은 서상, 그 아래 큰 마을은 서대, 동쪽 마을은 동리, 북쪽 바닷가 마을은 서항입니다.',-1,'directions'],
 ...diary.map((d,i)=>[...d,['film-XnGfkZf1EUE','photo-1','mag-4','mag-1','film-ZeVpKswK_v0'][i]])]
}
function archivePage(){
 return '<p class="hint">물길을 따라 붙은 마을 이름부터 주민들이 함께 거둔 첫 히카마까지, 기록 속의 서상마을을 만나 보세요.</p>'+chooser('years',['전체','지명','2026년 농사','장터와 박람회'],'전체')+'<div id="years"></div>'
}
function drawYears(f){
 $('#years').innerHTML=historyParts().map(([date,t,g,n,d,ref,k],i)=>{
 if(f!=='전체'&&f!==(i<3?'지명':i<6?'2026년 농사':'장터와 박람회'))return ''
 return `<article class="event"><div><b>${date}</b><h3>${t}</h3><p>${d}</p><div>${go(k,items.get(k)[0]+' →','out')}${ref<0?ext(originUrl,'거제시 지명 자료','out'):go('press-'+ref,'관련 보도 ↗','out')}</div></div>${pic(n)}</article>`
 }).join('')
}
