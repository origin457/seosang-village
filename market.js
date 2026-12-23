const catalogAnchor='#w202612175011f3ee386f7'
const mallHome='https://kkk33.muv.kr/'
// buyUrl에는 직영몰에서 공개한 해당 품목의 상품 상세 주소만 넣습니다.
// 비워 두면 예시 상품으로 표시하고 구매 버튼을 직영몰의 해당 분류로 연결합니다.
const products=[
 {key:'fresh',name:'히카마 생과',pic:'fresh',category:'생과류',page:22,buyUrl:'',
  note:'껍질 속에 숨은 아삭하고 시원한 한입',
  story:'황갈색 껍질을 벗기면 배처럼 물기가 많은 흰 속살이 나와요. 도톰하게 잘라 그대로 맛보거나 가늘게 채 썰어 샐러드에 넣어 보세요.',
  related:['recipe-0','채소 샐러드 만들기'],film:'ycHQvFOb0FQ',filmName:'손질과 보관 영상'},
 {key:'dried',name:'건히카마',pic:'dried',category:'건조물',page:23,buyUrl:'',
  note:'히카마를 얇게 썰어 말린 소박한 간식',
  story:'얇게 썬 히카마를 말리면 하얀 조각의 가장자리가 살짝 말려요. 간식으로 즐길 건조물과 차로 우려 마실 제품은 용도가 다르니 포장에 적힌 이용 방법을 확인해 주세요.',
  related:['recipe-7','볶은 건히카마차 우리기'],film:'-tqqCzvK3e8',filmName:'밭에서 식탁까지 영상'},
 {key:'jelly',name:'히카마 콜라겐 젤리스틱',pic:'jelly',category:'젤리스틱',page:25,buyUrl:'',
  note:'한 포씩 간편하게 즐기는 거제 히카마',
  story:'거제 하청 히카마를 한 포에 담은 젤리스틱이에요. 선물용 세트를 찾으신다면 단품 상자와 구분해 상품명과 세트 안의 상자 수, 한 상자에 든 포 수를 확인해 주세요.',
  related:['mag-4','마을의 가공 이야기'],film:'ZeVpKswK_v0',filmName:'선물 세트 소개 영상'}
]
products.push(
 {key:'tea',name:'볶은 히카마차',category:'차류',pic:'dishes4',page:24,buyUrl:'',
 note:'따뜻하게 우려도, 얼음을 넣어도 좋은 한 잔',story:'말린 히카마를 볶아 차로 즐기는 방법이에요. 따뜻하게 우린 차에 얼음을 더해 보세요. 차의 종류와 포장 단위는 직영몰에서 확인하세요.',related:['recipe-7','시원한 건히카마차 만들기']},
 {key:'powder',name:'히카마 분말',category:'분말/가루',pic:'mall-icons',page:26,buyUrl:'',
 note:'고운 가루로 만나는 히카마',story:'히카마를 말려 가루로 만든 형태예요. 요거트나 반죽에 조금씩 섞어 쓸 수 있어요. 원물 비율과 이용 방법은 제품 표시를 확인해 주세요.',related:['mag-4','농산물 가공 이야기']},
 {key:'juice',name:'유자 착즙액',category:'농축액/착즙',pic:'mall-icons',page:27,buyUrl:'',
 note:'유자 향으로 채우는 상큼한 시간',story:'서상마을 공동작업장에서는 히카마와 함께 유자도 손질해요. 유자를 짜낸 원액은 물이나 탄산수에 더해 음료로 즐길 수 있어요. 농축액과 착즙액은 제품마다 희석 비율이 달라요.',related:['archive','공동작업장의 시작']},
 {key:'jam',name:'딸기잼',category:'쨈류',pic:'mall-icons',page:28,buyUrl:'',
 note:'빵 한 조각에 더하는 과일의 달콤함',story:'아침에 구운 식빵이나 담백한 요거트에 한 숟갈 곁들여 보세요. 이 이미지는 잼 종류를 소개하는 예시예요. 과일 종류와 원산지는 실제 상품 설명에서 확인해 주세요.',related:['recipe','요리교실 둘러보기']},
 {key:'seed',name:'히카마 종자와 모종',category:'종자/모종',pic:'seeds',page:29,buyUrl:'',
 note:'한 알의 씨앗에서 시작되는 농사',story:'밭에 심을 씨앗이나 어린 모종을 찾는 분을 위한 코너예요. 파종 전 재배 환경과 시기를 확인하세요. 종자와 모종은 재배용입니다.',related:['mag-6','밭 관찰 노트'],film:'XnGfkZf1EUE',filmName:'농부의 재배 이야기'}
)
function shopArt(p){
 const xy=['0% 0%','100% 0%','33.333% 0%','66.667% 0%','0% 100%','33.333% 100%','66.667% 100%','100% 100%'][p.page-22]
 return '<i class="shopArt" aria-hidden="true" style="background-position:'+xy+'"></i>'
}
function shopCategories(selected){
 return '<nav class="mallKinds" aria-label="직영몰 상품 분류">'+[...products].sort((a,b)=>a.page-b.page).map(p=>'<a '+(p===selected?'aria-current="page" ':'')+'href="'+urlFor('market-'+p.key)+'">'+shopArt(p)+p.category+'</a>').join('')+'</nav>'
}
const productByKey=key=>products.find(p=>p.key===key)
function purchaseUrl(p){
 if(!p.buyUrl)return ''
 try{
 const u=new URL(p.buyUrl)
 return u.origin===new URL(mallHome).origin&&!u.username&&!u.password&&u.pathname!=='/'&&(!/^\/\d+\/?$/.test(u.pathname)||/^\d+$/.test(u.searchParams.get('idx')||''))?u.href:''
 }catch{return ''}
}
function productsHtml(){
 return products.slice(0,3).map(p=>go('market-'+p.key,`${pic(p.pic)}<div><h3>${p.name}</h3><p>${p.note}</p><span>${purchaseUrl(p)?'상품 보기':'샘플 상품 보기'} ${icon('arrow-right')}</span></div>`)).join('')
}
function marketPage(key){
 if(!key)return `<div class="marketBody">
 <p class="bodytext">궁금한 품목을 선택해 보세요. 샘플 상품은 구매 시 직영몰의 해당 분류로 연결됩니다.</p>${shopCategories()}<h3>거제 히카마 만나기</h3>
 <div class="products">${productsHtml()}</div>
 <a class="shopGate" href="${mallHome}" target="_blank" rel="noopener">
 <div><small>한국아열대농업개발원 직영몰</small><strong>거제의 맛을 한곳에서</strong>
 <span>쇼핑몰로 이동하기 ${icon('arrow-up-right')}</span></div></a>
 ${shopInfo()}</div>`
 const p=productByKey(key)
 if(!p)return missing()
 const direct=purchaseUrl(p),url=direct||mallHome+p.page
 return `<div class="marketBody">
 ${shopCategories(p)}
 <article class="productIntro">
 ${p.pic==='mall-icons'?shopArt(p):pic(p.pic,p.name+' 연출 이미지')}
 <div><small>${direct?'직영몰':'샘플 상품'}　/　${p.category}</small><h3>${p.note}</h3><p>${p.story}</p>
 <div class="orderRow">
 ${ext(url,'구매하기','action')}
 <button type="button" id="viewSale" aria-controls="mallPanel" aria-expanded="false" class="external">${direct?'상품 상세 보기':'판매 목록 보기'} ↓</button>
 </div>${direct?'':'<div class="sampleInfo">샘플입니다. 구매하기를 누르면 직영몰의 ‘'+p.category+'’ 분류가 새 창으로 열립니다.</div>'}</div></article>
 <div class="foodLinks">${p.film?go('film-'+p.film,icon('play')+p.filmName):''}${go(p.related[0],p.related[1]+icon('chevron-right'))}</div>
 <section id="mallPanel" hidden aria-label="직영몰 상품"><div class="saleTitle"><strong>직영몰 · ${direct?p.name:p.category}</strong>${ext(url,'새 창으로 열기','out')}</div>
 <p>목록이 비어 있으면 현재 공개된 상품이 없는 상태예요. 로그인과 결제는 직영몰 새 창을 이용해 주세요.</p>
 <div id="frameBox"></div>
 <button type="button" class="closeSale">접기 ↑</button></section>
 ${shopInfo()}<div class="actions">${go('market','전체 특산물','external')}${ext(mallHome,'직영몰 바로가기')}</div></div>`
}
function shopInfo(){
 return `<div class="shopInfo"><div><strong>상품 구성 · 주문 문의</strong><small>직영몰 고객센터　09:00 ~ 18:00 · 공휴일 휴무</small></div><a href="tel:0556333696">055-633-3696</a></div>`
}
function wireMarket(){
 const button=$('#viewSale'), panel=$('#mallPanel')
 if(!button)return
 const p=productByKey(current.slice(7)),direct=purchaseUrl(p),original=button.innerText
 function openSale(open){
 panel.hidden=!open
 button.setAttribute('aria-expanded',String(open))
 button.textContent=open?'직영몰 접기 ↑':original
 if(open&&!$('#frameBox iframe')){
 const frame=document.createElement('iframe')
 frame.title='한국아열대농업개발원 직영몰 '+p.category
 frame.referrerPolicy='strict-origin-when-cross-origin'
 const box=$('#frameBox')
 box.setAttribute('aria-busy','true')
 frame.onload=()=>box.setAttribute('aria-busy','false')
 frame.src=direct||mallHome+p.page+catalogAnchor
 box.append(frame)
 }
 const target=open?panel:button
 if(!open)button.focus({preventScroll:true})
 target.scrollIntoView({block:open?'start':'center',behavior:motion.matches?'instant':'smooth'})
 }
 button.onclick=()=>openSale(panel.hidden)
 $('.closeSale').onclick=()=>openSale(false)
}
